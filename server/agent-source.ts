import type { AgentContentSource, AgentListEntry } from 'nuxt-agent-discovery'
import { filmGroups, filmTitle, projectFilm, showcaseFilm } from '#shared/films'
import { collection, details, galleries, type ProjectImage } from '#shared/images'
import {
  abstract, appDescription, appName, authors, bibtexUrl, citation, institutions, libraryUrl, materialEditing, physicalIntelligenceUrl, pluginInstallUrl, pluginUrl,
  projectUrl, publicationLabel, reportDescription, reportFiles, reportPdf, reportPdfSize, reportTitle, reportUrl, repositoryUrl, researchGroup, subtitle,
} from '#shared/project'
import { bowlStacking, figureNote, policyPlots, rehearsal, trainingSummary } from '#shared/research'

const byline = [
  '| Author | Affiliation |',
  '| --- | --- |',
  ...authors.map(({ name, affiliations }) => `| ${name} | ${affiliations.map(id => institutions[id - 1]).join(' · ')} |`),
].join('\n')

const resources = [
  `- [Interactive project page](${projectUrl})`,
  `- [TheOmniUSD on GitHub](${repositoryUrl})`,
  `- [Agent Plugin on GitHub](${pluginUrl})`,
  `- [Asset library](${libraryUrl})`,
  `- [Plugin installation guide](${pluginInstallUrl})`,
  `- [Report and abstract](${reportUrl})`,
  `- [Technical report (PDF, ${reportPdfSize})](${reportPdf})`,
  `- [High-resolution report (PDF, 51 MB)](${projectUrl}${reportFiles.original})`,
  `- [BibTeX](${bibtexUrl})`,
].join('\n')

const demonstrations = filmGroups.map(group => [
  `### ${group.name}`,
  group.note,
  group.films.map((film) => {
    const times = film.cues.map(([seconds, name]) => `${name} (${seconds}s)`).join(', ')
    const video = `[${filmTitle(film)}](${projectUrl}assets/demos/${film.id}.mp4)`
    return times ? `- ${video} — ${times}` : `- ${video}`
  }).join('\n'),
].join('\n\n'))

const results = policyPlots.map(({ policy, subscript, task, caption, legend, groups, reference }) => {
  const columns = legend ?? ['Success rate']
  const table = [
    `| ${caption} | ${columns.join(' | ')} |`,
    `| --- | ${columns.map(() => '---:').join(' | ')} |`,
    ...groups.map(({ label, rates }) => `| ${label} | ${rates.join('% | ')}% |`),
  ].join('\n')
  const lines = [`#### ${policy}${subscript ?? ''} · ${task}`, table]
  if (reference) lines.push(`[Official RoboDojo SR (${reference.rate}%)](${reference.url})`)
  return lines.join('\n\n')
}).join('\n\n')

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
      '## Authors and affiliations',
      byline,
      '## Abstract',
      ...abstract,
      resources,
      `[Watch the project film (${projectFilm.duration})](${projectUrl}${projectFilm.video}) · [Chinese subtitles](${projectUrl}${projectFilm.subtitles})`,
      `[Asset showcase (${showcaseFilm.duration})](${projectUrl}${showcaseFilm.video}) · [English subtitles](${projectUrl}${showcaseFilm.subtitles})`,
      images([collection]),
      '## Applications',
      ...demonstrations,
      '## Articulated assets',
      `[Headphones](${projectUrl}materials/media/headphones.mp4) have 20 mm sliders and 90° ear cup swivels. The [record player](${projectUrl}materials/media/record-player.mp4) lid opens 100° and the raised tonearm turns 36°.`,
      images(details),
      '## TheOmniUSD Tools for AI Agents',
      materialEditing,
      `[Compare microwave finishes](${projectUrl}#material-editor)`,
      '## Learning from simulation',
      `[Matched training examples](${projectUrl}materials/media/paired-pickup.mp4) show a [chess clock](${projectUrl}assets/videos/clock.mp4) and a [toy ferry](${projectUrl}assets/videos/ferry.mp4) in the same layout. ${trainingSummary}`,
      '### Closed-loop task success',
      'Training with TheOmniUSD demonstrations improved pickup success for both π0.5 and ACT across all three training seeds. In a separate experiment with one training seed, we trained the world action model InternW0-Δ to stack three bowls with the ARX X5.',
      results,
      `**Figure 7.** ${figureNote}`,
      bowlStacking,
      `[Physical Intelligence on GitHub](${physicalIntelligenceUrl})`,
      `[Training and evaluation details](${reportPdf}#page=7)`,
      `### ${rehearsal.title}`,
      rehearsal.setup,
      rehearsal.task,
      [
        '| Agent | Task only | With own notes |',
        '| --- | ---: | ---: |',
        ...rehearsal.results.map(row => `| ${row.agent} | ${row.direct} | ${row.notes} |`),
      ].join('\n'),
      rehearsal.finding,
      `[${rehearsal.caption}](${projectUrl}${rehearsal.video}.mp4) · [Results by microwave model](${reportPdf}#page=8)`,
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
      `Technical report published by ${researchGroup} · ${publicationLabel}`,
      '## Authors and affiliations',
      byline,
      '## Abstract',
      ...abstract,
      resources,
      `[Physical Intelligence on GitHub](${physicalIntelligenceUrl})`,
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
