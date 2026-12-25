import { useHead, useSeoMeta } from '#app'
import { useSchemaOrg } from '#imports'
import {
  abstract, appDescription, appName, bibtexUrl, libraryUrl, projectUrl, publicationDate,
  reportDescription, reportPdf, reportTitle, reportUrl, researchGroup, subtitle,
} from '#shared/project'

const keywords = ['OpenUSD', 'articulated 3D assets', 'robot learning', 'physics simulation', 'animation', 'industrial design']
const image = `${projectUrl}assets/collection.webp`
const fullAbstract = abstract.join(' ')
const organization = {
  '@type': 'Organization',
  '@id': `${projectUrl}#organization`,
  'name': researchGroup,
  'alternateName': 'TheOpenReality',
  'url': 'https://github.com/TheOpenReality',
  'logo': `${projectUrl}assets/logo.webp`,
}
const dataset = {
  '@type': 'Dataset',
  '@id': `${projectUrl}#dataset`,
  'name': appName,
  'description': fullAbstract,
  'url': projectUrl,
  'sameAs': libraryUrl,
  'creator': { '@id': organization['@id'] },
  'citation': reportUrl,
  'image': image,
  'keywords': keywords,
}
const article = {
  '@type': 'ScholarlyArticle',
  '@id': `${reportUrl}#article`,
  'url': reportUrl,
  'name': reportTitle,
  'headline': reportTitle,
  'genre': 'Technical report',
  'abstract': fullAbstract,
  'datePublished': publicationDate,
  'inLanguage': 'en',
  'isAccessibleForFree': true,
  'author': { '@id': organization['@id'] },
  'publisher': { '@id': organization['@id'] },
  'about': { '@id': dataset['@id'] },
  'image': image,
  'encoding': { '@type': 'MediaObject', 'encodingFormat': 'application/pdf', 'contentUrl': reportPdf },
}

export function useAcademicSeo(page: 'dataset' | 'report') {
  const isReport = page === 'report'
  const title = isReport ? reportTitle : `${appName} · ${subtitle}`
  const description = isReport ? reportDescription : appDescription

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogType: isReport ? 'article' : 'website',
    ogDescription: description,
    ogImage: image,
    ogImageAlt: 'A selection of 45 TheOmniUSD models',
    twitterCard: 'summary_large_image',
  })

  useHead({
    meta: [
      { name: 'citation_title', content: reportTitle },
      { name: 'citation_author', content: researchGroup },
      { name: 'citation_publication_date', content: publicationDate.replace('-', '/') },
      { name: 'citation_technical_report_institution', content: researchGroup },
      { name: 'citation_language', content: 'en' },
      { name: 'citation_keywords', content: keywords.join(', ') },
      { name: 'citation_abstract_html_url', content: reportUrl },
      { name: 'citation_pdf_url', content: reportPdf },
    ],
    link: [
      { rel: 'alternate', type: 'text/markdown', href: `${projectUrl}raw/${isReport ? 'report' : 'index'}.md`, title },
      { rel: 'alternate', type: 'application/x-bibtex', href: bibtexUrl, title: 'BibTeX' },
      { rel: 'alternate', type: 'application/pdf', href: reportPdf, title: reportTitle },
    ],
  })

  useSchemaOrg([
    organization,
    dataset,
    article,
    {
      '@type': 'WebPage',
      '@id': isReport ? reportUrl : projectUrl,
      'name': title,
      'mainEntity': { '@id': isReport ? article['@id'] : dataset['@id'] },
    },
  ])
}
