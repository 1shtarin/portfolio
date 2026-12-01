
import { sitePath } from '../../lib/site-path';

export const galleries = [
  {
    id: 'design', channel: '01', title: 'Design', shortTitle: 'Design',
    description: 'Graphics, branding, interfaces, and digital experiences.',
    media: [
      { id: 'graphic-composition', type: 'image', src: sitePath('/hero.jpg'), width: 735, height: 511, alt: 'Layered monochrome character graphic with electric blue and magenta accents', title: 'Graphic composition', description: 'Layered imagery, sharp typography, and electric blue accents.' },
      { id: 'halftone-study', type: 'image', src: sitePath('/cloud.jpg'), width: 1024, height: 579, alt: 'Blue halftone clouds against a white sky', title: 'Halftone texture', description: 'A blue-and-white texture exploring repetition, contrast, and printed detail.' },
      { id: 'pixel-landscape', type: 'image', src: sitePath('/homebound-background.jpg'), width: 735, height: 459, alt: 'Pixel-art desktop landscape with green hills and a blue sky', title: 'Pixel landscape', description: 'A nostalgic desktop landscape of rolling hills and a blue sky.' },
      { id: 'homebound-cover', type: 'image', src: sitePath('/homebound-background.jpg'), width: 735, height: 459, alt: 'Retro desktop landscape used as the Homebound project cover', title: 'Homebound · cover visual', description: 'Cover artwork for Homebound, a personal safety app and companion device.' },
      { id: 'taime-cover', type: 'image', src: sitePath('/cloud.jpg'), width: 1024, height: 579, alt: 'Blue halftone cloud graphic used as the T(AI)ME project cover', title: 'T(AI)ME · cover visual', description: 'Cover artwork for T(AI)ME, an AI environmental-impact tracker.' },
      { id: 'interface-reference', type: 'image', src: sitePath('/hero.jpg'), width: 735, height: 511, alt: 'Graphic composition with layered interface elements', title: 'Interface reference', description: 'Layered panels and graphic navigation details from the current homepage artwork.' },
    ],
  },
  {
    id: 'illustration', channel: '02', title: 'Illustration', shortTitle: 'Illustration',
    description: 'Characters, environments, and visual experiments for clients and personal projects.',
    media: [
      { id: 'character-reference', type: 'image', src: sitePath('/hero.jpg'), width: 735, height: 511, alt: 'White illustrated character surrounded by angular graphic elements', title: 'Character & composition', description: 'Character illustration and layered graphic elements from the homepage artwork.' },
      { id: 'environment-reference', type: 'image', src: sitePath('/homebound-background.jpg'), width: 735, height: 459, alt: 'Pixel-art green hills beneath a bright blue sky', title: 'Environment & colour', description: 'A pixel landscape with bright colours and a nostalgic desktop atmosphere.' },
      { id: 'texture-reference', type: 'image', src: sitePath('/cloud.jpg'), width: 1024, height: 579, alt: 'Clouds rendered in a fine blue halftone pattern', title: 'Texture & atmosphere', description: 'Texture and atmosphere from a blue halftone image.' },
    ],
  },
  {
    id: 'miscellaneous', channel: '03', title: 'Miscellaneous', shortTitle: 'Miscellaneous',
    description: 'Architecture, 3D scenes, and other visual experiments.',
    media: [
      { id: 'loki', type: 'image', src: sitePath('/loki.png'), width: 1600, height: 2500, alt: 'A cat on the stairs of a richly textured 3D streetscape', title: 'Loki', description: 'A 3D streetscape with weathered buildings, narrow steps, and a small feline inhabitant.' },
      { id: 'floor-plan', type: 'image', src: sitePath('/floorplan-page-1.png'), width: 2200, height: 2432, alt: 'Architectural floor plan showing the arrangement of rooms, stairs, and dimensions', title: 'Floor plan', description: 'An architectural floor-plan drawing, with room layouts, dimensions, and circulation.' },
    ],
  },
];
