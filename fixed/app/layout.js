import { Space_Grotesk, Press_Start_2P } from 'next/font/google';
import BackButton from '../components/BackButton';
import CursorLens from '../components/CursorLens';
import AsciiParticles from '../components/AsciiParticles';
import HomeIntro from '../components/HomeIntro';
import PageFade from '../components/PageFade';
import ScrollParallax from '../components/ScrollParallax';
import ClickSounds from '../components/ClickSounds';
import BackgroundAudio from '../components/BackgroundAudio';
import './globals.css';
import './scroll-home.css';

const bodyFont = Space_Grotesk({ subsets: ['latin'], variable: '--font', display: 'swap' });
const pixelFont = Press_Start_2P({ weight: '400', subsets: ['latin'], variable: '--font-name', display: 'swap' });

export const metadata = { title: 'Kaixin Elliot Zhou', description: 'Portfolio' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${pixelFont.variable}`}>
      <body>
        <ClickSounds />
        <ScrollParallax />
        <div className="haze" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <CursorLens />
        <AsciiParticles />
        <HomeIntro>
          <BackgroundAudio />
          <PageFade>
            <BackButton />
            {children}
          </PageFade>
        </HomeIntro>
      </body>
    </html>
  );
}

