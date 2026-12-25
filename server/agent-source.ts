import type { AgentContentSource, AgentListEntry } from 'nuxt-agent-discovery'
import { filmGroups } from '#shared/films'
import { collection, details, galleries, type ProjectImage } from '#shared/images'
import { abstract, appDescription, appName, citation, libraryUrl, projectUrl, reportDescription, reportPdf, reportTitle, reportUrl, researchGroup, subtitle } from '#shared/project'
import { bowlStacking, pickupResults, rehearsal, trainingSummary } from '#shared/research'

const resources = [
  `- [Interactive project page](${projectUrl})`,
  `- [Asset library](${libraryUrl})`,
  `- [Report and abstract](${reportUrl})`,
  `- [Technical report (PDF, 4.5 MB)](${reportPdf})`,
  `- [High-resolution report (PDF, 51 MB)](${projectUrl}assets/TheOmniUSD.pdf)`,
  `- [BibTeX](${reportUrl}TheOmniUSD.bib)`,
  '- [Project repository](https://github.com/TheOpenReality/TheOmniUSD)',
].join('\n')

const demonstrations = filmGroups.map(group => [
  `### ${group.name}`,
  group.note,
  group.films.map(({ id, title, label, cues }) => {
    const times = cues.map(([seconds, name]) => `${name} (${seconds}s)`).join(', ')
    const video = `[${title} · ${label}](${projectUrl}assets/demos/${id}.mp4)`
    return times ? `- ${video} — ${times}` : `- ${video}`
  }).join('\n'),
].join('\n\n'))

const results = [
  '| Evaluation | Control | With TheOmniUSD |',
  '| --- | ---: | ---: |',
  ...pickupResults.map(({ policy, subscript, task, scores }) => {
    const columns = scores.map(({ rate, count }) => `${rate} (${count})`)
    return `| ${policy}${subscript} · ${task} | ${columns.join(' | ')} |`
  }),
].join('\n')

function images(items: ProjectImage[]) {
  return items.map(({ alt, id }) => `- [${alt}](${projectUrl}assets/${id}.webp)`).join('\n')
}

const pages = [
  {
    route: '/',
    section: 'Research',
    title: appName,
    description: appDescription,
    markdown: [
      `# ${appName}`,
      `> ${subtitle}`,
      ...abstract,
      resources,
      images([collection]),
      '## Applications',
      ...demonstrations,
      '## Articulated assets',
      `[Headphones](${projectUrl}materials/media/headphones.mp4) have 20 mm sliders and 90° ear cup swivels. The [record player](${projectUrl}materials/media/record-player.mp4) lid opens 100° and the raised tonearm turns 36°.`,
      images(details),
      '## Learning from simulation',
      `[Matched training examples](${projectUrl}materials/media/paired-pickup.mp4) show a [chess clock](${projectUrl}assets/videos/clock.mp4) and a [toy ferry](${projectUrl}assets/videos/ferry.mp4) in the same layout. ${trainingSummary}`,
      '### Pickup success',
      results,
      `Each row combines three training seeds. The π0.5 control trained on RoboDojo alone. The ACT control repeated the YCB data during pretraining. [Evaluation details](${reportPdf}#page=7)`,
      bowlStacking,
      '### Rehearsing on a different appliance',
      `JustRUA and Open-RUA used rehearsals on one microwave to operate three other models with fixed policy weights. ${rehearsal} [Video](${projectUrl}assets/videos/microwave.mp4) · [Full comparison](${reportPdf}#page=8)`,
      '## Scene composition',
      ...galleries.map(group => `### ${group.name}\n\n${images(group.images)}`),
    ].join('\n\n'),
  },
  {
    route: '/report',
    section: 'Research',
    title: reportTitle,
    description: reportDescription,
    markdown: [
      `# ${reportTitle}`,
      `${researchGroup} · Technical report · December 2026`,
      '## Abstract',
      ...abstract,
      resources,
      '## Citation',
      ['```bibtex', citation, '```'].join('\n'),
    ].join('\n\n'),
  },
] satisfies AgentListEntry[]

export default {
  async list(selector) {
    return selector ? null : pages
  },
  async get(route) {
    return pages.find(page => page.route === route) ?? null
  },
} satisfies AgentContentSource
