import { sitePath } from '../../lib/site-path';
import { homeboundAssets } from './homebound-assets';
import styles from './portfolio.module.css';

export const homeboundPath = name => sitePath(`/portfolio/homebound/${name}`);

function Asset({ name, alt = '', className = '', eager = false }) {
  const [width, height] = homeboundAssets[name];
  return <img data-reveal className={className} src={homeboundPath(`${name}.webp`)}
    alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function HomeboundCover() {
  return <div className={styles.homeboundCover}>
    <img src={homeboundPath('icon.webp')} width="290" height="305" alt="" />
    <img src={homeboundPath('title.webp')} width="1600" height="208" alt="HomeBound Demo" />
    <span>UI/UX · Front-end development</span>
  </div>;
}

export default function HomeboundShowcase() {
  return <div className={styles.homeboundBoard}>
    <div className={styles.homeboundBackdrop} aria-hidden="true" style={{ backgroundImage: `url("${homeboundPath('background.webp')}")` }} />
    <header className={styles.homeboundIdentity}>
      <Asset name="icon" alt="HomeBound house icon" className={styles.homeboundIcon} eager />
      <h3><Asset name="title" alt="HomeBound Demo" eager /></h3>
      <div className={styles.disciplines}>
        <span data-reveal>UI/UX</span>
        <Asset name="frontend-development" alt="Front-end Development" />
      </div>
    </header>
    <div className={styles.phoneGrid} aria-label="HomeBound app screens">
      <div>
        <Asset name="intro-screen" alt="HomeBound welcome screen with a moonlit house" eager />
        <Asset name="home-screen" alt="Home screen with the time and Check In button" />
      </div>
      <div>
        <Asset name="friends-screen" alt="Friends screen showing nearby friends" />
        <Asset name="map-screen" alt="Map screen with a friend's location and directions" />
      </div>
    </div>
    <div className={styles.homeboundTools}>
      <h4><Asset name="software-title" alt="Softwares" /></h4>
      <div className={styles.softwareIcons}>
        <Asset name="figma" alt="Figma" />
        <Asset name="illustrator" alt="Adobe Illustrator" />
        <Asset name="procreate" alt="Procreate" />
      </div>
      <h4><Asset name="languages-title" alt="Languages & Frameworks" /></h4>
      <div className={styles.languageBadges}>
        <Asset name="react-native" alt="React Native" />
        <Asset name="javascript" alt="JavaScript" />
        <Asset name="typescript" alt="TypeScript" />
      </div>
    </div>
    <figure data-reveal className={styles.demo}>
      <img className={styles.videoFrame} src={homeboundPath('video-frame.webp')} width="1110" height="2278" alt="" loading="lazy" />
      <video data-demo src={homeboundPath('demo.mp4')} poster={homeboundPath('intro-screen.webp')}
        muted loop playsInline controls preload="metadata" aria-label="HomeBound app video demo" />
      <figcaption className="sr-only">HomeBound app interaction demo</figcaption>
    </figure>
    <div className={styles.homeboundSystem}>
      <h4><Asset name="colour-scheme-title" alt="Colour Scheme" /></h4>
      <Asset name="colours-primary" alt="Primary colours: #3C77A9, #164F81, #10244B, #0D1023" />
      <Asset name="colours-secondary" alt="Accent colours: #FFFCE1, #F5DFC0, #5C85E2" className={styles.secondaryColours} />
      <h4 className={styles.typographyTitle}><Asset name="typography-title" alt="Typography" /></h4>
      <Asset name="cal-sans" alt="Cal Sans" className={styles.calSans} />
      <Asset name="dokdo" alt="Dokdo" className={styles.dokdo} />
    </div>
  </div>;
}
