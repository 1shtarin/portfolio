import Link from 'next/link';
import ScrambleText from '../../components/ScrambleText';
import { sitePath } from '../../lib/site-path';
import { projects } from './projects';
import styles from './projects.module.css';
export const metadata = { title: 'Projects — Kaixin Elliot Zhou' };

export default function Projects({ embedded = false }) {
  const Tag = embedded ? 'section' : 'main';
  return (
    <Tag id={embedded ? 'projects' : undefined} className="page projects">
      <ScrambleText as={embedded ? 'h2' : 'h1'} className="display" data-parallax="-0.08">Projects</ScrambleText>
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title} className="cell" data-character-cover data-parallax="0.035">
            <Link href={`/projects/${p.slug}`} className={styles.tvFrame} aria-label={`Read about ${p.title}`}>
              <div className={styles.topTrim} aria-hidden="true"><span>● ● ●</span></div>
              <div className={styles.bezel}>
                <div className={`thumb ${styles.cover}`}>
                  {p.featured ? (
                    <div className="homebound-cover">
                      <img src={sitePath('/homebound-background.jpg')} alt="" />
                      <strong>Homebound</strong>
                      <span className="homebound-cover__event">[ Hack The Valley 11 Winner ]</span>
                    </div>
                  ) : (
                    <div className="homebound-cover">
                      <img src={p.image} alt="" />
                      <strong>{p.title}</strong>
                    </div>
                  )}
                </div>
              </div>
              <div className={styles.bottomTrim} aria-hidden="true">
                <span className={styles.powerLight} />
                <span className={styles.openPrompt}>View project <span>↗</span></span>
                <span className={styles.speaker} />
              </div>
            </Link>
            <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
            <p className="body">{p.text}</p>
            <p className="project-stack">{p.tags.join(', ')}</p>
          </article>
        ))}
      </div>
    </Tag>
  );
}
