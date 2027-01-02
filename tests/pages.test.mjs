import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, sep } from 'node:path'
import test from 'node:test'
import { extractText, getDocumentProxy } from 'unpdf'
import { collection, details, galleries, imageGroup } from '../shared/images.ts'
import { featuredFilms, films, previews, projectFilm, showcaseFilm, trainingFilms } from '../shared/films.ts'
import { abstract, authors, citation, institutions, libraryUrl, materialEditing, projectUrl, publicationDate, reportFiles, reportPdf, reportPdfSize, reportTitle, reportUrl, researchGroup } from '../shared/project.ts'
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
    assert.match(html, /<body\b[^>]*class="[^"]*\bsite-body\b/)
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

test('the material editor and agent resources link to the current plugin and installation guide', () => {
  const editor = read('index.html').split('id="material-editor"')[1].split('</section>')[0]
  assert.ok(editor.includes(materialEditing))
  assert.ok(read('index.md').includes(materialEditing))
  assert.ok(read('index.md').includes(`${projectUrl}#material-editor`))
  for (const url of ['https://github.com/TheOpenReality/omniusd-plugins', 'https://omniusd.theopenreality.com/get-started.md']) {
    assert.ok(editor.includes(`href="${url}"`), url)
    for (const file of ['index.md', 'report.md', 'llms.txt', 'llms-full.txt'])
      assert.ok(read(file).includes(`](${url})`), `${file} is missing ${url}`)
  }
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
      citation_publication_date: publicationDate.replace('-', '/'),
      citation_technical_report_institution: researchGroup,
      citation_pdf_url: reportPdf,
      citation_abstract_html_url: reportUrl,
    })) {
      assert.ok(head.includes(`name="${name}" content="${content}"`), name)
    }
    const listed = [...head.matchAll(/name="citation_author" content="([^"]+)"/g)].map(match => match[1])
    assert.deepEqual(listed, authors.map(author => author.name))
    const keys = [...head.matchAll(/data-hid="(report-author-\d+)"/g)].map(match => match[1])
    assert.equal(new Set(keys).size, authors.length)
    const script = html.match(/<script [^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)
    const graph = JSON.parse(script[1])['@graph']
    const byType = type => graph.find(node => node['@type'] === type)
    const article = byType('ScholarlyArticle')
    assert.equal(byType('WebPage').mainEntity['@id'], byType(entity)['@id'])
    assert.equal(byType('Dataset').sameAs, libraryUrl)
    assert.equal(article.publisher['@id'], byType('Organization')['@id'])
    assert.deepEqual(article.author.map(person => person.name), authors.map(author => author.name))
    for (const [index, author] of authors.entries()) {
      const person = article.author[index]
      assert.equal(person['@type'], 'Person')
      if (author.name === 'Chong Su') {
        assert.equal(Object.hasOwn(person, 'affiliation'), false)
        assert.deepEqual(author.affiliations, [])
        continue
      }
      const affiliations = [person.affiliation].flat().map(affiliation => affiliation.name)
      assert.deepEqual(affiliations, author.affiliations.map(id => institutions[id - 1]))
    }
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

test('project pages and citation files keep both brand names intact', () => {
  assert.equal(researchGroup, 'TheOpenReality Research')
  assert.ok(reportTitle.startsWith('TheOmniUSD:'))
  const outputs = [
    ...pages.flatMap(({ file, markdown }) => [file, markdown]),
    reportFiles.bibtex, 'llms.txt', 'llms-full.txt', 'manifest.webmanifest', 'ASSET-LICENSE.md',
  ]
  for (const file of outputs) {
    const text = read(file).replace(/<[^>]+>/g, '')
    assert.doesNotMatch(text, /The\s+(?:Open\s*Reality|Omni\s*USD)|The(?:Open\s+Reality|Omni\s+USD)/i, file)
    assert.ok(text.includes(researchGroup), file)
  }
})

test('bylines, Markdown and citation list the same authors in publication order', () => {
  const names = authors.map(author => author.name)
  assert.ok(names.length && new Set(names).size === names.length)
  const authorField = citation.match(/author = [{]([^}]+)[}]/)?.[1]
  assert.deepEqual(authorField?.split(/\s+and\s+/), names)
  for (const { file, markdown } of pages) {
    const html = read(file)
    const byline = html.split('aria-label="Report authors"')[1].split('</ol>')[0]
    const actual = [...byline.matchAll(/<li\b[^>]*><span\b[^>]*>([^<]+)<\/span>(?:<sup[^>]*>([0-9,]+)<\/sup>|<!--[^>]*-->)?<\/li>/g)]
    assert.deepEqual(actual.map(m => [m[1], m[2] ?? '']), authors.map(a => [a.name, a.affiliations.join(',')]))
    assert.ok(!actual[2][0].includes('<sup') && !actual[2][0].includes('title='))
    const text = read(markdown)
    assert.match(text, /\| Chong Su \| *\|/)
    for (const institution of institutions) {
      assert.ok(html.includes(institution), institution)
      assert.ok(text.includes(institution), institution)
    }
    for (const name of names)
      assert.ok(text.includes(name), name)
  }
})

test('each affiliation pairs the report mark with the matching full name', () => {
  for (const { file } of pages) {
    const list = read(file).split('aria-label="Institutions"')[1].split('</ol>')[0]
    const rows = list.match(/<li\b[^>]*>.*?<\/li>/gs)
    assert.equal(rows.length, institutions.length)
    for (const [i, name] of institutions.entries()) {
      const identifier = name === 'EPFL' ? 14 : i + 1
      const ext = name === 'Massachusetts Institute of Technology' ? 'svg' : 'png'
      const mark = `assets/affiliations/${String(identifier).padStart(2, '0')}.${ext}`
      checkFile(mark)
      assert.ok(rows[i].includes(`src="${base}${mark}"`), name)
      assert.ok(rows[i].includes(`>${name}</span>`), name)
    }
  }
})

test('the top byline includes the institution marks and only the two main repositories', () => {
  const html = read('index.html')
  const header = html.split('</header>')[0]
  const learning = html.split('id="learning"')[1].split('</section>')[0]
  assert.equal((html.match(/id="authors"/g) ?? []).length, 1)
  const start = header.indexOf('id="authors"')
  const list = header.indexOf('aria-label="Institutions"')
  assert.ok(start > header.indexOf('<h1') && list > start && list < header.indexOf('id="piano"'))
  const marks = html.match(/assets\/affiliations\/\d+\.(?:png|svg)/g) ?? []
  assert.equal(marks.length, institutions.length)
  assert.equal(institutions[12], 'EPFL')
  assert.equal(marks[12], 'assets/affiliations/14.png')
  for (const repo of ['TheOmniUSD', 'omniusd-plugins']) {
    const url = `https://github.com/TheOpenReality/${repo}`
    assert.ok(header.includes(`href="${url}"`))
    assert.ok(read('index.md').includes(`](${url})`))
  }
  const physical = 'https://github.com/TheOpenReality/omniusd-physical-intelligence'
  assert.ok(!header.includes(physical) && learning.includes(`href="${physical}"`))
  assert.ok(read('index.md').includes(`](${physical})`))
})

test('highlighting preserves the exact BibTeX text on both pages', () => {
  for (const { file } of pages) {
    const markup = read(file).match(/id="bibtex".*?<pre\b[^>]*>(.*?)<\/pre>/s)?.[1]
    assert.equal(markup?.replace(/<[^>]+>/g, ''), citation, file)
  }
})

test('the report exposes the full abstract, BibTeX and a searchable PDF under 5 MB', async () => {
  const body = read('report/index.html').split('<article>')[1].split('</article>')[0]
  for (const paragraph of abstract)
    assert.ok(body.includes(paragraph))
  assert.equal(read('report/TheOmniUSD.bib').trim(), citation)
  assert.ok(statSync(join(root, 'report/TheOmniUSD.pdf')).size < 5_000_000)
  assert.equal(reportPdfSize, `${(statSync(join(root, 'report/TheOmniUSD.pdf')).size / 1e6).toFixed(1)} MB`)
  assert.ok(body.includes(reportPdfSize))
  const original = await pdfPages('assets/TheOmniUSD.pdf')
  const compact = await pdfPages('report/TheOmniUSD.pdf')
  assert.ok(compact[0].includes(reportTitle) && compact[0].includes(researchGroup))
  for (const { name } of authors)
    assert.ok(compact[0].includes(name), name)
  assert.equal(original.length, 17)
  assert.match(compact.join(' '), /TheOmniUSD\s+Tools\s+for\s+AI\s+Agents/)
  assert.match(compact[7], /Open-RUA.*1\/9.*7\/9.*JustRUA.*1\/9.*3\/9/s)
  assert.match(compact[15], /Open-RUA.*1\/9.*7\/9.*JustRUA.*1\/9.*3\/9/s)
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

test('the RUA section and agent summaries report the same matched trials', () => {
  const section = read('index.html').split('id="rua"')[1].split('</section>')[0]
  assert.match(section, /microwave\.mp4/)
  assert.match(section, /With own notes/)
  const rows = [...section.matchAll(/<tr[^>]*>(.*?)<\/tr>/gs)].slice(1)
  assert.deepEqual(rows.map(row => row[1].replace(/<[^>]*>/g, '').replace(/\s/g, '')), ['Open-RUA1/97/9', 'JustRUA1/93/9'])
  for (const file of ['index.md', 'llms-full.txt']) {
    assert.ok(read(file).includes('| Open-RUA | 1/9 | 7/9 |'))
    assert.ok(read(file).includes('| JustRUA | 1/9 | 3/9 |'))
  }
})

test('the web app opens under the project path and leaves videos and PDFs on demand', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'))
  assert.equal(manifest.scope, base)
  assert.equal(manifest.start_url, base)
  const worker = read('sw.js')
  assert.doesNotMatch(worker, /\.(?:pdf|mp4)\b/i)
  assert.match(worker, /url:"report\/"/)
  for (const { file } of pages)
    assert.ok(worker.includes(`url:"${file.replace('index.html', '_payload.json')}"`))
})

test('the full project film is linked from the hero and loads only on request', () => {
  const hero = read('index.html').split('</header>')[0]
  assert.ok(hero.includes(`href="${base}${projectFilm.video}"`))
  assert.ok(hero.includes(projectFilm.duration))
  assert.ok(!hero.includes(`src="${base}${projectFilm.video}"`))
  for (const file of [projectFilm.video, projectFilm.poster, projectFilm.subtitles])
    checkFile(file)
  assert.ok(read(projectFilm.subtitles).startsWith('WEBVTT'))
  assert.ok(read('index.md').includes(projectUrl + projectFilm.video))
})

test('the homepage pairs the asset showcase with the project overview in the same order at both entry points', () => {
  const html = read('index.html')
  const hero = html.split('</header>')[0]
  const pair = html.split('id="showcase"')[1].split('</section>')[0]
  assert.deepEqual(featuredFilms.map(item => item.film), [showcaseFilm, projectFilm])
  let previous = -1
  let previousHeading = -1
  for (const { id, film, still, preview, heading } of featuredFilms) {
    const position = hero.indexOf(`id="${id}"`)
    const headingPosition = pair.indexOf(heading)
    assert.ok(position > previous && headingPosition > previousHeading)
    previous = position
    previousHeading = headingPosition
    assert.ok(hero.includes(`href="${base}${film.video}"`))
    assert.ok(pair.includes(`src="${base}${still}"`))
    assert.ok(!html.includes(`src="${base}${film.video}"`))
    checkFile(still)
    checkFile(preview)
  }
  assert.ok(pair.includes('View 45 assets') && pair.includes('Read the technical report'))
  assert.ok(pair.includes(`href="${base}${reportFiles.original}"`))
  for (const label of ['Asset showcase', 'Project overview'])
    assert.ok(hero.includes(label) && pair.includes(label) && read('index.md').includes(label))
  assert.ok(html.includes('id="policy-results"'))
})

test('the asset showcase has English captions, all three examples and an on-demand film', () => {
  const html = read('index.html')
  assert.ok(html.includes('id="showcase"') && html.includes('id="workflow"'))
  assert.ok(html.includes(showcaseFilm.duration))
  assert.ok(!html.includes(`src="${base}${showcaseFilm.video}"`))
  for (const file of [showcaseFilm.video, showcaseFilm.poster, showcaseFilm.subtitles, 'assets/film/showcase-intro.mp4'])
    checkFile(file)
  for (const id of ['drawer', 'engines', 'drill']) {
    const name = `assets/film/showcase-${id}`
    assert.ok(html.includes(`src="${base}${name}.webp"`))
    checkFile(`${name}.mp4`)
  }
  assert.ok(read(showcaseFilm.subtitles).startsWith('WEBVTT'))
  for (const file of [showcaseFilm.video, showcaseFilm.subtitles])
    assert.ok(read('index.md').includes(projectUrl + file))
})

test('the homepage starts on the middle preview with all piano keys and videos on demand', () => {
  const html = read('index.html')
  const header = html.split('</header>')[0]
  const cards = [...header.matchAll(/<button\b([^>]*?)data-open="([^"]+)"/g)]
  assert.deepEqual(cards.map(card => card[2]), previews.map(film => film.id))
  assert.deepEqual(cards.filter(card => /\bchosen\b/.test(card[1])).map(card => card[2]), ['motion00'])
  const keys = header.match(/<i\b[^>]*\bpiano-key\b[^>]*>/g) ?? []
  assert.equal(keys.length, 52)
  assert.equal(keys.filter(key => /\bblack\b/.test(key)).length, 36)
  const css = [...files].filter(file => file.endsWith('.css')).map(read).join('')
  assert.match(css, /\.black::?after\b/)
  assert.match(css, /\.piano-key\.lit\{[^}]*background-color:[^;}]*#5379ef/)
  assert.match(css, /\.piano-key\.lit::?after\{[^}]*background-color:[^;}]*#2043bb/)
  assert.match(css, /\.site-body\{[^}]*font-family:/)
  const videos = html.match(/<video\b[^>]*>/g) ?? []
  assert.equal(videos.length, previews.length + 4)
  const controls = html.match(/<button\b[^>]*\bvideo-toggle\b[^>]*>/g) ?? []
  assert.equal(controls.length, 4)
  for (const control of controls)
    assert.match(control, /aria-label="Play [^"]+"/)
  for (const video of videos) {
    assert.match(video, /preload="none"/)
    assert.doesNotMatch(video, /\s(?:autoplay|controls)(?=[\s=>])/)
  }
})

test('expanded images follow the thumbnail order within their own group', () => {
  assert.deepEqual(imageGroup(collection), [collection])
  for (const group of [details, ...galleries.map(gallery => gallery.images)]) {
    for (const image of group) {
      assert.deepEqual(imageGroup({ ...image }), group, image.id)
      checkFile(`assets/${image.id}.webp`)
    }
  }
})

test('all video tabs have their media in the published site', () => {
  assert.equal(new Set(films.map(film => film.id)).size, films.length)
  for (const { id } of films) {
    checkFile(`assets/demos/${id}.mp4`)
    checkFile(`assets/demos/${id}.webp`)
  }
  for (const { id } of trainingFilms) {
    checkFile(`assets/videos/${id}.mp4`)
    checkFile(`assets/videos/${id}.webp`)
  }
})
