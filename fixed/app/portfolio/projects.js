import { sitePath } from '../../lib/site-path';

// Keep related pieces together and preserve the requested editorial order.
const image = (id, width, height, alt, description) => ({
  id, src: sitePath(`/portfolio/${id}.webp`), width, height, alt, description,
});

export const projects = [
  {
    id: 'homebound', title: 'HomeBound Demo', shortTitle: 'HomeBound', layout: 'homebound',
    category: 'UI/UX · Front-end development', pieces: [],
  },
  {
    id: 'utmun', title: 'Logo Set for UTMUN.ORG', shortTitle: 'UTMUN', layout: 'identity', url: 'http://utmun.org',
    pieces: [
      image('1utmunbrandshowcase', 1515, 940, 'UTMUN website showcasing the committee logos', '30+ logos designed and brought to life for the University of Toronto Model United Nations Conference. (Figma, Adobe Illustrator, Adobe Photoshop, Procreate)'),
      image('1utmunbrandlogos', 2290, 2600, 'The complete set of UTMUN committee logos'),
    ],
  },
  {
    id: 'courtyard', title: 'Wooden Courtyard', shortTitle: 'Courtyard', layout: 'environment',
    pieces: [
      image('1garden1', 1500, 1000, 'Wooden courtyard render with a central tree and stone garden', 'Courtyard render and model, inspired by contemporary Chinese courtyards. (Blender)'),
      image('1garden2', 754, 505, 'Blender viewport showing the courtyard setup', 'Behind the scenes of the setup'),
    ],
  },
  {
    id: 'keycap', title: 'Exploded Keycap Animation', shortTitle: 'Keycap',
    pieces: [{ id: '0keycap', src: sitePath('/portfolio/0keycap.gif'), width: 598, height: 1078, alt: 'Exploded keycap animation', description: 'Exploded keycap modelled and animated in Blender (Blender)' }],
  },
  {
    id: 'guitar-shop', title: 'Guitar Shop', shortTitle: 'Guitar Shop', layout: 'drawing',
    pieces: [
      image('3guitarshop1', 1734, 2600, 'Digital drawing of a guitar store', '2D projection of a 3D model, inspired by a local guitar store. (Rhino, Adobe Illustrator)'),
      image('3guitarshop2', 631, 614, 'Rhino model of the guitar store instruments and equipment', '3D model created in Rhino used to project the digital drawing'),
      image('3guitarshop3', 2352, 2600, 'Guitar shop plans and projected elevations'),
    ],
  },
  {
    id: 'tmun', title: 'Branding for Toronto Model United Nations', shortTitle: 'TMUN',
    pieces: [image('2tmunbrand', 2600, 2074, 'Toronto Model United Nations branding and signage', 'Miscellaneous branding and signage for Toronto Model United Nations Conference (Procreate, Photoshop)')],
  },
  {
    id: 'grocery', title: 'Grocery Store', shortTitle: 'Grocery Store',
    pieces: [image('2gamemodel', 1080, 1080, 'Game inspired grocery store model', 'Game inspired grocery store model (Blender)')],
  },
  {
    id: 'pedal', title: 'Exploded Guitar Pedal', shortTitle: 'Guitar Pedal',
    pieces: [image('4pedal', 1733, 2600, 'Isometric exploded drawing of a guitar pedal', 'Guitar pedal modelled in Rhino and projected isometrically to 2D plane (Rhino + Adobe Photoshop)')],
  },
  {
    id: 'band', title: 'Logo Set for WYND', shortTitle: 'Band Logo set',
    pieces: [image('3bandbrand', 2600, 1425, 'WYND band wordmarks and monograms', 'Logo designs for a band (Photoshop)')],
  },
];
