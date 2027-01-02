export const appName = 'TheOmniUSD'
export const subtitle = 'A Comprehensive Dataset of Sim-Ready 3D Assets'
export const researchGroup = 'TheOpenReality Research'
export const appDescription = `${researchGroup} presents articulated OpenUSD assets for robot learning, animation and industrial design.`
export const libraryUrl = 'https://omniusd.theopenreality.com/'
export const repositoryUrl = 'https://github.com/TheOpenReality/TheOmniUSD'
export const physicalIntelligenceUrl = 'https://github.com/TheOpenReality/omniusd-physical-intelligence'
export const pluginUrl = 'https://github.com/TheOpenReality/omniusd-plugins'
export const pluginInstallUrl = `${libraryUrl}get-started.md`
export const materialEditing = 'Ask an AI agent to change the color, metallic finish or roughness of individual parts. The plugin saves your edits locally in a separate OpenUSD layer.'
export const projectUrl = 'https://theopenreality.github.io/TheOmniUSD/'

export const reportTitle = `${appName}: ${subtitle}`
export const reportDescription = `${researchGroup} published this report on designing, simulating, and evaluating articulated OpenUSD assets for robotics, animation, and CAD.`
export const reportUrl = `${projectUrl}report/`
export const reportPdf = `${reportUrl}TheOmniUSD.pdf`
const reportRevision = '20270102-1'
export const reportPdfSize = '3.9 MB'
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

// Publication order and one-based institution IDs match the report's authors.tex.
export const authors = [
  { name: 'Yuxuan Cong', affiliations: [2] },
  { name: 'Rongmao Yan', affiliations: [1] },
  { name: 'Chong Su', affiliations: [] },
  { name: 'Zhuoyue Peng', affiliations: [1] },
  { name: 'Yuhu Guo', affiliations: [3] },
  { name: 'RenJie Zhou', affiliations: [2] },
  { name: 'Zihan Hong', affiliations: [2] },
  { name: 'Junjue Liao', affiliations: [2] },
  { name: 'Yongyan Xu', affiliations: [2] },
  { name: 'Yuhong Mo', affiliations: [4] },
  { name: 'Caoliwen Wang', affiliations: [5] },
  { name: 'Zhiyang Dou', affiliations: [6] },
  { name: 'Runyi Yang', affiliations: [7] },
  { name: 'Hanxiao Jiang', affiliations: [8] },
  { name: 'Chenghao Qian', affiliations: [9, 10] },
  { name: 'Yiming Li', affiliations: [13] },
  { name: 'Lingdong Kong', affiliations: [11] },
  { name: 'Guangming Wang', affiliations: [12, 10] },
  { name: 'Olaf Wysocki', affiliations: [10] },
  { name: 'Peter Yichen Chen', affiliations: [5] },
  { name: 'Fangcheng Zhong', affiliations: [1, 2] },
]

export const institutions = [
  'TheOpenReality',
  'Peking University',
  'The University of Manchester',
  'Carnegie Mellon University',
  'University of British Columbia',
  'Massachusetts Institute of Technology',
  'INSAIT, Sofia University',
  'Columbia University',
  'University of Leeds',
  'University of Cambridge',
  'National University of Singapore',
  'University of Galway',
  'EPFL',
]

export function institutionMark(id: number) {
  if (id === 6) return 'assets/affiliations/06.svg'
  // EPFL has affiliation 13, but icon 13 was already used.
  const icon = id === 13 ? 14 : id
  return `assets/affiliations/${String(icon).padStart(2, '0')}.png`
}

export const abstract = [
  'TheOmniUSD is a library of editable 3D assets for physics simulation. Our modeling plan covers 100,000 structural variants across 15,072 object types and 10 top-level categories. These include household appliances, furniture, consumer electronics, industrial machinery, vehicles, and scientific instruments.',
  'Each OpenUSD model describes how its parts fit together, which parts can move, and how far they can travel. We build the geometry, materials, collision shapes, and joints from a written specification and test the intended interactions in simulation. The report describes how we use these assets to collect robot demonstrations, animate individual parts in response to player input, and inspect assemblies for industrial design and CAD.',
]

const authorLines: string[] = []
for (let i = 0; i < authors.length; i += 4)
  authorLines.push(authors.slice(i, i + 4).map(author => author.name).join(' and '))

export const citation = `@techreport{theomniusd${year},
  title = {{${appName}}: ${subtitle}},
  author = {${authorLines.join(' and\n    ')}},
  institution = {${researchGroup}},
  year = {${year}},
  month = ${month.slice(0, 3).toLowerCase()}
}`
