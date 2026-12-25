export interface ProjectImage {
  id: string
  alt: string
  caption?: string
}

export const collection: ProjectImage = {
  id: 'collection',
  alt: 'A selection of 45 models at different scales, from a miniature clock to a motor home',
  caption: '45 assets from the collection, shown at different scales.',
}

export const details: ProjectImage[] = [
  { id: 'paper/joint-3', alt: 'Headband slider and swivel joint', caption: 'Slider and swivel joint' },
  { id: 'paper/joint-6', alt: 'Tonearm and stylus' },
  { id: 'joint-9', alt: 'Mixer pan knobs and mute buttons', caption: 'Pan and mute controls' },
]

interface Gallery {
  name: string
  images: ProjectImage[]
}

export const galleries: [Gallery, ...Gallery[]] = [
  {
    name: 'Rooms',
    images: [
      { id: 'scene-1', alt: 'Robotics lab' },
      { id: 'scene-4', alt: 'Animation studio' },
      { id: 'scene-7', alt: 'Industrial workshop' },
    ],
  },
  {
    name: 'Tabletops',
    images: [
      { id: 'scene-2', alt: 'Coffee station' },
      { id: 'scene-3', alt: 'Breakfast preparation' },
      { id: 'scene-10', alt: 'Kitchen appliances' },
      { id: 'scene-5', alt: 'Computer workstation' },
      { id: 'scene-8', alt: 'Mechanism bench' },
      { id: 'scene-9', alt: 'Creative desk' },
      { id: 'scene-6', alt: 'Record player' },
      { id: 'scene-11', alt: 'Storage boxes' },
      { id: 'scene-12', alt: 'Tabletop game' },
    ],
  },
  {
    name: 'Robots',
    images: [
      { id: 'robot-1', alt: 'Unitree G1 at the piano' },
      { id: 'robot-3', alt: 'ALOHA turning a dial' },
      { id: 'robot-4', alt: 'UR10e inserting a drive carrier' },
    ],
  },
  {
    name: 'Design',
    images: [
      { id: 'cad-1', alt: 'Folding bicycle' },
      { id: 'cad-2', alt: 'Frame separation' },
      { id: 'cad-3', alt: 'Exploded assembly' },
    ],
  },
]

const imageGroups = [details, ...galleries.map(gallery => gallery.images)]

export function imageGroup(image: ProjectImage) {
  return imageGroups.find(group => group.some(item => item.id === image.id)) ?? [image]
}
