
import { sitePath } from '../../lib/site-path';

export const projects = [
  {
    slug: 'homebound',
    title: 'Homebound',
    github: 'https://github.com/Mystanile/htvaura',
    text: 'A personal safety mobile app and companion device for those who are unable to reach out for help themselves.',
    tags: ['UI/UX', 'Typescript/Javascript'],
    featured: true,
    image: sitePath('/homebound-background.jpg'),
    imageAlt: 'Pixel-art green hills beneath a blue sky, used as the Homebound project cover',
    breakdown: [
      { title: 'A check-in that can reach someone', text: 'Homebound pairs a mobile app with a companion band. A person can start a night, choose trusted contacts, and set check-ins or a time to be home. The app and band ask whether they are okay; an unanswered check-in starts an alert.' },
      { title: 'A clear path from alert to response', text: 'Alerts move through groups of trusted contacts until someone takes responsibility. That person can use location guidance and a ping to help find their friend. A discreet duress response also lets someone request help without changing the visible confirmation.' },
      { title: 'App, server, and companion device', text: 'The React Native app handles the interface, a Python and FastAPI server manages check-in timing and alert escalation, and an Arduino band communicates with the phone over Bluetooth Low Energy.' },
    ],
    contributions: [
      'Refined the React Native interface with pixel-art button frames, check-in states, and consistent form styling.',
      'Added background parallax and staggered section entrances, with reduced-motion support.',
      'Built visual feedback for button presses and refined the loading and connection experience.',
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'JavaScript', 'React Native Reanimated', 'Python', 'FastAPI', 'C++', 'Arduino UNO R4 WiFi', 'Bluetooth Low Energy'],
    gallery: [
      { src: sitePath('/projects/homebound-grass.png'), width: 736, height: 1308, alt: 'Soft green pixel-art grass background from Homebound', title: 'App environment', description: 'The grass artwork used behind the app’s screens and scrolling interface.', treatment: 'portrait' },
      { src: sitePath('/projects/homebound-house.png'), width: 100, height: 120, alt: 'Pixel-art house with a lit window and chimney smoke', title: 'Loading artwork', description: 'A house sprite from the app’s loading sequence.', treatment: 'pixel' },
      { src: sitePath('/projects/homebound-check-in.png'), width: 195, height: 61, alt: 'Beige pixel-art frame used for the check-in button', title: 'Check-in button artwork', description: 'The button frame used for the main check-in interaction.', treatment: 'pixel' },
    ],
  },
  {
    slug: 'taime',
    title: 'T(AI)ME',
    github: 'https://github.com/SP1CYham/jamhacksProject2026AIweb',
    text: 'A carbon footprint style tracker app that calculates how much of an impact your personal AI usage has had on the environment.',
    tags: ['HTML/CSS', 'Typescript/Javascript', 'UI/UX'],
    image: sitePath('/cloud.jpg'),
    imageAlt: 'Blue halftone clouds against a white sky, used as the T(AI)ME project cover',
    breakdown: [
      { title: 'Start with everyday AI habits', text: 'T(AI)ME uses a questionnaire to explore how someone uses AI: how often they send prompts, which model tiers they use, their common tasks, conversation length, and whether they generate text or images.' },
      { title: 'Turn usage into understandable estimates', text: 'The results bring together estimated time saved, electricity use, carbon emissions, and water use. Everyday comparisons help visitors put the calculated figures in context.' },
      { title: 'A visual journey through the results', text: 'The React and TypeScript frontend moves from interactive questions into a scrolling results page, combining illustrations, animated totals, and changing backgrounds to guide the story.' },
    ],
    contributions: [
      'Refined the React and TypeScript page layout, including the main content width and spacing.',
      'Worked on the on-screen copy and presentation of the results to support the page’s visual narrative.',
    ],
    technologies: ['HTML', 'CSS', 'TypeScript', 'JavaScript', 'React', 'Vite', 'Canvas Confetti'],
    gallery: [
      { src: sitePath('/projects/taime-title.png'), width: 1000, height: 750, alt: 'Clock graphic asking how much time AI saves', title: 'Opening graphic', description: 'Clock imagery framing the project’s question about time saved through AI.', treatment: 'blue' },
      { src: sitePath('/projects/taime-water.png'), width: 500, height: 500, alt: 'Blue fish wearing a yellow hard hat', title: 'Water illustration', description: 'Artwork from the project’s environmental visual language.' },
      { src: sitePath('/projects/taime-electricity.png'), width: 500, height: 500, alt: 'Blue stopwatch surrounded by plugs and yellow lightning bolts', title: 'Energy illustration', description: 'A graphic connecting electricity use with the time-saving theme.' },
    ],
  },
];

export const getProject = slug => projects.find(project => project.slug === slug);
