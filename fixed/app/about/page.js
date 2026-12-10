import ScrambleText from '../../components/ScrambleText';
import { sitePath } from '../../lib/site-path';
export const metadata = { title: 'About — Kaixin Elliot Zhou' };

const contacts = [
  ['Email', 'zhoukxe@gmail.com', 'mailto:zhoukxe@gmail.com'],
  ['Phone', '+1 (647) 879-2046', 'tel:+16478792046'],
  ['LinkedIn', 'linkedin.com/in/kaixin-elliot-zhou', 'https://www.linkedin.com/in/kaixin-elliot-zhou-34b4072a1/'],
  ['GitHub', 'github.com/1shtarin', 'https://github.com/1shtarin'],
];

export default function About({ embedded = false }) {
  const Tag = embedded ? 'section' : 'main';
  const contactList = (
    <ul className="contacts" data-character-cover>
      {contacts.map(([k, v, href]) => (
        <li key={k}>
          <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            <small>{k}</small>
            <span>{v}</span>
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <Tag id={embedded ? 'about' : undefined} className="page about">
      <div className="about-particles" aria-hidden="true">
        <span className="about-particle about-particle--one">+</span>
        <span className="about-particle about-particle--two" />
        <span className="about-particle about-particle--three">+</span>
        <span className="about-particle about-particle--four" />
        <span className="about-particle about-particle--five">+</span>
        <span className="about-particle about-particle--six" />
      </div>
      <div className="headshot" data-character-cover data-parallax="0.1">
        <img src={sitePath('/IMG_1114.jpeg')} alt="Kaixin" width={2161} height={2679} />
      </div>
      <section className="about-copy" data-character-cover data-parallax="-0.025">
        <p className="body">Oh , Hey !</p>
        <ScrambleText as={embedded ? 'h2' : 'h1'} className="display">I’m Kaixin (˶&gt;⩊&lt;˶)</ScrambleText>
        <p className="body">
          I’m a student at the University of Toronto, pursuing my Bachelors of Art in Architectural
          Studies, with a minor in computer science! I began studying traditional illustration and
          doing studio practice when I was 8 years old, where I fell in love with visual arts. I've
          brought my passion to many other aspects of my life, which you can check out on the rest of this website :)
        </p>
        <p className="body about-skill">
          <strong>Design &amp; Creative:</strong> Adobe Photoshop, Adobe Illustrator, Figma, Procreate,
          Canva, Rhino3D + Grasshopper, Blender
        </p>
        <p className="body about-skill">
          <strong>Frameworks &amp; Libraries:</strong> React, <a href="https://nextjs.org">Next.js</a>,{' '}
          <a href="https://nodejs.org">Node.js</a>, React Native, Expo
        </p>
        <p className="body about-skill">
          <strong>Languages:</strong> HTML, CSS, JavaScript, Typescript
        </p>
        <p className="body">Contact me below !</p>
        {!embedded && contactList}
      </section>
      {embedded && contactList}
    </Tag>
  );
}
