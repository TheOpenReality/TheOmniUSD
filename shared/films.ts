// The narrated project film is independent of the short, silent demo playlists.
export const projectFilm = {
  video: 'assets/film/theomniusd-v12.mp4',
  poster: 'assets/film/theomniusd-v12.webp',
  subtitles: 'assets/film/theomniusd-v12.zh.vtt',
  duration: '2:31',
  chapters: [
    { start: 0, title: 'Overview' },
    { start: 12, title: 'Moving parts' },
    { start: 53, title: 'Production' },
    { start: 64, title: 'Agent tools' },
    { start: 83, title: 'Robot learning' },
    { start: 99, title: 'VLA' },
    { start: 105, title: 'WAM' },
    { start: 121, title: 'RUA' },
    { start: 139, title: 'Results' },
  ],
} as const

export const showcaseFilm = {
  video: 'assets/film/showcase.mp4',
  poster: 'assets/film/showcase.webp',
  subtitles: 'assets/film/showcase.en.vtt',
  duration: '1:19',
  chapters: [
    { start: 0, title: 'Collection' },
    { start: 15, title: 'Moving parts' },
    { start: 21, title: 'Specification' },
    { start: 30, title: 'Drawer test' },
    { start: 42, title: 'Three engines' },
    { start: 53, title: 'Search' },
    { start: 61, title: 'Finish' },
    { start: 66, title: 'Battery' },
  ],
} as const

export const featuredFilms = [
  {
    kind: 'showcase', id: 'showcase-film', title: 'Asset showcase', film: showcaseFilm,
    still: 'assets/film/showcase-preview.webp', preview: 'assets/film/showcase-intro.mp4',
    question: 'What makes an asset sim-ready?',
    description: 'Check how far a drawer slides, compare three physics engines, and change a drill’s finish with a prompt.',
  },
  {
    kind: 'research', id: 'project-film', title: 'Research video', film: projectFilm,
    still: 'assets/videos/microwave.webp', preview: 'assets/film/research-intro.mp4',
    question: 'What can robots learn in simulation?',
    description: 'See how we collect demonstrations and test robot policies on grasping, bowl stacking, and microwave operation.',
  },
] as const

export type FeaturedFilm = typeof featuredFilms[number]
export type FeatureKind = FeaturedFilm['kind']

export interface Film {
  id: string
  title: string
  label: string
  preview?: string
  cues: [seconds: number, label: string][]
}

interface FilmGroup {
  name: string
  note: string
  films: Film[]
  showTitles?: boolean
}

export function filmTitle(film: Film) {
  return `${film.title} · ${film.label}`
}

const assemblyCues: Film['cues'] = [
  [0, 'Assembled'],
  [1.8, 'Separating'],
  [4, 'Exploded'],
  [6.5, 'Returning'],
]

export const filmGroups: [FilmGroup, ...FilmGroup[]] = [
  {
    name: 'Robotics',
    showTitles: true,
    note: 'The first four clips show scripted interactions in PhysX. The X5 stacks bowls in MuJoCo. The air fryer clip shows the third trial of Smooth v1, the one success in five trials.',
    films: [
      { id: 'g1', title: 'Unitree G1', label: 'Piano keys', preview: 'Robot simulation', cues: [[1.6, 'C3 contact']] },
      { id: 'drawer', title: 'Google Robot', label: 'Tool drawer', cues: [] },
      { id: 'aloha', title: 'ALOHA', label: 'Microwave', cues: [] },
      { id: 'server', title: 'UR10e', label: 'Drive carrier', cues: [] },
      { id: 'bowls', title: 'ARX X5', label: 'Bowl stacking', cues: [[13.48, 'Stacked bowls']] },
      {
        id: 'fryer',
        title: 'RL + π₀.₅',
        label: 'Air fryer',
        cues: [
          [0, 'Open'],
          [1.765, 'Transfer'],
          [20, 'Close'],
        ],
      },
    ],
  },
  {
    name: 'Games & animation',
    note: 'The full videos pair each rendered scene with its Blender rig. The nine animations after the piano include 44 input cues. Select a cue to inspect the corresponding frame.',
    films: [
      { id: 'motion00', title: 'Animation', label: 'Piano', preview: 'Character animation', cues: [[10.1875, 'Frame 245']] },
      {
        id: 'motion01',
        title: 'Animation',
        label: 'Keyboard',
        cues: [
          [0.89583, 'H'],
          [1.39583, 'E'],
          [1.85417, 'L'],
          [2.1875, 'L'],
          [2.64583, 'O'],
          [3.39583, 'Space'],
          [4.0625, 'O'],
          [4.52083, 'R'],
          [5.0625, 'B'],
          [5.5625, 'I'],
          [6.0625, 'T'],
          [7.35417, 'Enter'],
        ],
      },
      {
        id: 'motion02',
        title: 'Animation',
        label: 'Camera',
        cues: [
          [2.10417, 'Focus 1'],
          [2.97917, 'Shutter 1'],
          [3.39583, 'Advance 1'],
          [4.22917, 'Focus 2'],
          [5.10417, 'Shutter 2'],
          [5.52083, 'Advance 2'],
          [6.35417, 'Focus 3'],
          [7.22917, 'Shutter 3'],
          [7.64583, 'Advance 3'],
        ],
      },
      {
        id: 'motion03',
        title: 'Animation',
        label: 'Espresso machine',
        cues: [
          [1.35417, 'Lock'],
          [3.14583, 'Brew'],
          [7.97917, 'Stop'],
        ],
      },
      {
        id: 'motion04',
        title: 'Animation',
        label: 'Toaster',
        cues: [
          [0.52083, 'Insert'],
          [2.77083, 'Lower'],
          [6.5625, 'Release'],
        ],
      },
      {
        id: 'motion05',
        title: 'Animation',
        label: 'Printer',
        cues: [
          [1.02083, 'Print'],
          [4.0625, 'Collect'],
          [6.35417, 'Shred'],
        ],
      },
      {
        id: 'motion06',
        title: 'Animation',
        label: 'Spot welder',
        cues: [
          [0.89583, 'Start'],
          [2.35417, 'Weld 1'],
          [4.1875, 'Weld 2'],
          [6.02083, 'Weld 3'],
          [7.97917, 'Power off'],
        ],
      },
      {
        id: 'motion07',
        title: 'Animation',
        label: 'Washing machine',
        cues: [
          [0.1875, 'Load'],
          [3.27083, 'Close'],
          [6.14583, 'Start'],
        ],
      },
      {
        id: 'motion08',
        title: 'Animation',
        label: 'Wheelbarrow',
        cues: [
          [1.02083, 'Lift'],
          [2.8125, 'Push'],
          [5.64583, 'Lower'],
        ],
      },
      {
        id: 'motion09',
        title: 'Animation',
        label: 'Luggage',
        cues: [
          [1.0625, 'Extend'],
          [2.9375, 'Walk'],
          [6.1875, 'Scan'],
        ],
      },
    ],
  },
  {
    name: 'Industrial design',
    note: 'Each eight-second clip keeps the intact product in view as the second copy separates into groups and reassembles.',
    films: [
      { id: 'cad01', title: 'Assembly', label: 'Grand piano', preview: 'Industrial design', cues: assemblyCues },
      { id: 'cad02', title: 'Assembly', label: 'Blender', cues: assemblyCues },
      { id: 'cad03', title: 'Assembly', label: 'Coffee grinder', cues: assemblyCues },
      { id: 'cad04', title: 'Assembly', label: 'Record player', cues: assemblyCues },
      { id: 'cad05', title: 'Assembly', label: 'Air purifier', cues: assemblyCues },
      { id: 'cad06', title: 'Assembly', label: 'Folding bicycle', cues: assemblyCues },
      { id: 'cad07', title: 'Assembly', label: 'Pruning shears', cues: assemblyCues },
      { id: 'cad08', title: 'Assembly', label: 'Bathroom scale', cues: assemblyCues },
      { id: 'cad09', title: 'Assembly', label: 'Can opener', cues: assemblyCues },
      { id: 'cad10', title: 'Assembly', label: 'Monitor', cues: assemblyCues },
    ],
  },
]

export const films = filmGroups.flatMap(group => group.films)
export const previews = films.filter(film => film.preview)

export const trainingFilms: Film[] = [
  { id: 'clock', title: 'Training demonstration', label: 'Chess clock', cues: [] },
  { id: 'ferry', title: 'Training demonstration', label: 'Toy ferry', cues: [] },
]
