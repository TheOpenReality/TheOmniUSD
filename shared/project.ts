export const appName = 'TheOmniUSD'
export const subtitle = 'A Comprehensive Dataset of Sim-Ready 3D Assets'
export const appDescription = 'The Open Reality Research presents articulated OpenUSD assets for robot learning, animation and industrial design.'
export const researchGroup = 'The Open Reality Research'
export const libraryUrl = 'https://omniusd.theopenreality.com/'
export const projectUrl = 'https://theopenreality.github.io/TheOmniUSD/'

export const reportTitle = `${appName}: ${subtitle}`
export const reportDescription = 'Technical report by The Open Reality Research on designing, simulating, and evaluating articulated OpenUSD assets for robotics, animation, and CAD.'
export const reportUrl = `${projectUrl}report/`
export const reportPdf = `${reportUrl}TheOmniUSD.pdf`
const reportRevision = '20261226-1'
export const reportFiles = {
  pdf: `report/TheOmniUSD.pdf?v=${reportRevision}`,
  original: `assets/TheOmniUSD.pdf?v=${reportRevision}`,
  bibtex: 'report/TheOmniUSD.bib',
}
export const bibtexUrl = projectUrl + reportFiles.bibtex
export const publicationDate = '2026-12'
const published = new Date(publicationDate)
const year = published.getUTCFullYear()
const month = published.toLocaleString('en', { month: 'long', timeZone: 'UTC' })
export const publicationLabel = `${month} ${year}`

export const abstract = [
  'TheOmniUSD is a library of editable 3D assets for physics simulation. Our modeling plan covers 100,000 structural variants across 15,072 object types and 10 top-level categories. These include household appliances, furniture, consumer electronics, industrial machinery, vehicles, and scientific instruments.',
  'Each OpenUSD model describes how its parts fit together, which parts can move, and how far they can travel. We build the geometry, materials, collision shapes, and joints from a written specification and test the intended interactions in simulation. The report describes how we use these assets to collect robot demonstrations, animate individual parts in response to player input, and inspect assemblies for industrial design and CAD.',
]

export const citation = `@techreport{theomniusd${year},
  title = {{${appName}}: ${subtitle}},
  author = {{${researchGroup}}},
  institution = {${researchGroup}},
  year = {${year}},
  month = ${month.slice(0, 3).toLowerCase()}
}`
