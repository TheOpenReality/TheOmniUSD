import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, sep } from 'node:path'
import test from 'node:test'
import { extractText, getDocumentProxy } from 'unpdf'
import { collection, details, galleries } from '../shared/images.ts'
import { films } from '../shared/films.ts'
import { abstract, citation, libraryUrl, projectUrl, publicationDate, reportFiles, reportPdf, reportTitle, reportUrl, researchGroup } from '../shared/project.ts'
import { policyPlots } from '../shared/research.ts'

const root = '.output/public'
const site = new URL(projectUrl)
const base = process.env.NUXT_APP_BASE_URL || site.pathname
const files = new Set(readdirSync(root, { recursive: true }).map(path => path.split(sep).join('/')))
const pages = [
  { file: 'index.html', canonical: projectUrl, entity: 'Dataset', markdown: 'index.md' },
  { file: 'report/index.html', canonical: reportUrl, entity: 'ScholarlyArticle', markdown: 'report.md' },
]

function read(path) {
  return readFileSync(join(root, path), 'utf8')
}

function checkFile(path) {
  // Check case even when the development filesystem is case-insensitive.
  assert.ok(files.has(path) && statSync(join(root, path)).isFile(), `Missing file: ${path}`)
}

function checkLink(link) {
  if (link.startsWith('#')) return
  const url = new URL(link, site.origin)
  if (url.origin !== site.origin) {
    assert.equal(url.protocol, 'https:')
    return
  }
  assert.ok(url.pathname.startsWith(base), `Wrong project path: ${link}`)
  const path = url.pathname.slice(base.length)
  checkFile(url.pathname.endsWith('/') ? `${path}index.html` : path)
}

test('both static pages link to published files under the Pages path', () => {
  for (const { file } of pages) {
    const html = read(file)
    assert.match(html, /<h1\b/)
    assert.ok(html.includes(`href="${base}${reportFiles.original}"`))
    for (const [, url] of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g))
      checkLink(url)
  }
  checkFile('404.html')
  checkFile('.nojekyll')
  assert.match(read('404.html'), /name="robots" content="noindex/)
  assert.deepEqual([...files].filter(path => path.startsWith('.')).sort(), ['.nojekyll', '.well-known', '.well-known/api-catalog'])
})

test('scholarly metadata, canonical URLs and sitemap agree before hydration', () => {
  const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  assert.deepEqual(locations.sort(), pages.map(page => page.canonical).sort())
  for (const { file, canonical, entity } of pages) {
    const html = read(file)
    const head = html.split('</head>')[0]
    assert.ok(head.includes(`rel="canonical" href="${canonical}"`))
    assert.ok(head.includes(`property="og:url" content="${canonical}"`))
    assert.match(head, /name="robots" content="index, follow/)
    for (const [name, content] of Object.entries({
      citation_title: reportTitle,
      citation_author: researchGroup,
      citation_publication_date: publicationDate.replace('-', '/'),
      citation_technical_report_institution: researchGroup,
      citation_pdf_url: reportPdf,
      citation_abstract_html_url: reportUrl,
    })) {
      assert.ok(head.includes(`name="${name}" content="${content}"`), name)
    }
    const script = html.match(/<script [^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)
    const graph = JSON.parse(script[1])['@graph']
    const byType = type => graph.find(node => node['@type'] === type)
    const article = byType('ScholarlyArticle')
    assert.equal(byType('WebPage').mainEntity['@id'], byType(entity)['@id'])
    assert.equal(byType('Dataset').sameAs, libraryUrl)
    assert.equal(article.author['@id'], byType('Organization')['@id'])
    assert.equal(article.headline, reportTitle)
    assert.equal(article.encoding.contentUrl, reportPdf)
    assert.equal(article.abstract, abstract.join(' '))
  }
})

async function pdfPages(path) {
  const bytes = new Uint8Array(readFileSync(join(root, path)))
  const pdf = await getDocumentProxy(bytes, { verbosity: 0 })
  try {
    return (await extractText(pdf)).text
  }
  finally {
    await pdf.loadingTask.destroy()
  }
}

test('the report exposes the full abstract, BibTeX and a searchable PDF under 5 MB', async () => {
  const body = read('report/index.html').split('<article>')[1].split('</article>')[0]
  for (const paragraph of abstract)
    assert.ok(body.includes(paragraph))
  assert.equal(read('report/TheOmniUSD.bib').trim(), citation)
  assert.ok(statSync(join(root, 'report/TheOmniUSD.pdf')).size < 5_000_000)
  const original = await pdfPages('assets/TheOmniUSD.pdf')
  const compact = await pdfPages('report/TheOmniUSD.pdf')
  assert.ok(compact[0].includes(reportTitle) && compact[0].includes(researchGroup))
  assert.match(compact.at(-1), /References/)
  assert.deepEqual(compact, original)
})

test('agent discovery links resolve to static Markdown, the paper and all demonstrations', () => {
  const index = read('llms.txt')
  const full = read('llms-full.txt')
  const sitemap = read('sitemap.md')
  const [catalog] = JSON.parse(read('.well-known/api-catalog')).linkset
  assert.equal(catalog.anchor, projectUrl)
  assert.ok(index.includes(reportPdf) && index.includes(libraryUrl))
  assert.ok(full.includes(citation))
  assert.doesNotMatch(sitemap, /Accept: text\/markdown/)
  for (const key of ['service-desc', 'service-doc']) {
    for (const { href } of catalog[key]) checkLink(href)
  }
  for (const name of ['llms.txt', 'llms-full.txt'])
    assert.ok(catalog['service-desc'].some(entry => entry.href === projectUrl + name))
  for (const { file, canonical, markdown } of pages) {
    const raw = `${projectUrl}raw/${markdown}`
    const head = read(file).split('</head>')[0]
    assert.ok(head.includes(`type="text/markdown" href="${raw}"`))
    assert.ok(head.includes(`href="${base}llms.txt"`))
    assert.ok(head.includes(`href="${base}.well-known/api-catalog"`))
    assert.ok(index.includes(raw) && sitemap.includes(raw))
    assert.ok(catalog['service-doc'].some(entry => entry.href === raw))
    assert.equal(read(markdown), read(`raw/${markdown}`))
    assert.ok(read(markdown).includes(`canonical_url: "${canonical}"`))
  }
  for (const document of [index, full, sitemap, read('index.md'), read('report.md')]) {
    assert.doesNotMatch(document, /<!doctype|localhost|127\.0\.0\.1|\.agents\//i)
    for (const [, url] of document.matchAll(/\]\(([^)]+)\)/g)) checkLink(url)
  }
  const lines = full.split('\n')
  for (const { id, cues } of films) {
    const line = lines.find(value => value.includes(`${projectUrl}assets/demos/${id}.mp4`))
    assert.ok(line, id)
    for (const [seconds, label] of cues)
      assert.ok(line.includes(`${label} (${seconds}s)`))
  }
  for (const image of [collection, ...details, ...galleries.flatMap(group => group.images)])
    assert.ok(full.includes(`[${image.alt}](${projectUrl}assets/${image.id}.webp)`))
})

test('Figure 7 publishes the same local rates and official references on the web and in Markdown', () => {
  const html = read('index.html')
  const charts = html.split('id="policy-results"')[1].split('class="reverse pair')[0]
  const markdown = read('index.md')
  assert.ok(html.includes(`href="${base}assets/fonts/inter-greek.woff2"`))
  assert.ok(charts.includes(`href="${base}${reportFiles.original}#page=7"`))
  assert.ok(html.includes(`href="${base}${reportFiles.original}#page=8"`))
  assert.ok(read('report/index.html').includes(`href="${base}${reportFiles.pdf}"`))
  for (const { task, reference, groups } of policyPlots) {
    assert.ok(charts.includes(task) && markdown.includes(task))
    if (reference) {
      assert.ok(charts.includes(reference.url.replaceAll('&', '&amp;')))
      assert.ok(markdown.includes(reference.url))
    }
    for (const { label, rates } of groups) {
      assert.ok(charts.includes(label))
      assert.ok(markdown.includes(`| ${label} | ${rates.join('% | ')}% |`))
      for (const rate of rates) assert.ok(charts.includes(`${rate}%`))
    }
  }
})

test('the web app opens under the project path and leaves videos and PDFs on demand', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'))
  assert.equal(manifest.scope, base)
  assert.equal(manifest.start_url, base)
  const worker = read('sw.js')
  assert.doesNotMatch(worker, /\.(?:pdf|mp4)\b/i)
  assert.match(worker, /url:"report\/"/)
})

test('all video and scene tabs have their media in the published site', () => {
  assert.equal(new Set(films.map(film => film.id)).size, films.length)
  for (const { id } of films) {
    checkFile(`assets/demos/${id}.mp4`)
    checkFile(`assets/demos/${id}.webp`)
  }
  for (const { images } of galleries) {
    for (const { id } of images)
      checkFile(`assets/${id}.webp`)
  }
})
