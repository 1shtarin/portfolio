import { notFound } from 'next/navigation';
import ScrambleText from '../../../components/ScrambleText';
import { projects, getProject } from '../projects';
import styles from './project.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const project = getProject((await params).slug);
  return project ? { title: `${project.title} — Kaixin Elliot Zhou`, description: project.text } : {};
}

const sections = [
  ['breakdown', 'Project breakdown'],
  ['contributions', 'Personal contributions'],
  ['technologies', 'Technologies used'],
  ['gallery', 'Project gallery'],
];

export default async function ProjectPage({ params }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <main className={`page ${styles.projectPage}`}>
      <div className={styles.projectInner}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>SELECTED PROJECT</p>
            <ScrambleText as="h1" className={`display ${styles.title}`}>{project.title}</ScrambleText>
            <p className={styles.summary}>{project.text}</p>
            <p className="project-stack">{project.tags.join(', ')}</p>
            <a className={styles.githubLink} href={project.github} target="_blank" rel="noopener noreferrer">
              View project on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.coverArt}>
            <img src={project.image} alt={project.imageAlt} width={project.featured ? 735 : 1024} height={project.featured ? 459 : 579} fetchPriority="high" />
            {project.featured && <span className={styles.event}>[ Hack The Valley 11 Winner ]</span>}
          </div>
        </header>

        <nav className={styles.sectionNav} aria-label="Project sections">
          {sections.map(([id, label], index) => <a key={id} href={`#${id}`}><span>{String(index + 1).padStart(2, '0')}</span>{label}</a>)}
        </nav>

        <section id="breakdown" className={styles.textSection} aria-labelledby="breakdown-title">
          <div className={styles.sectionHeading}><span>01</span><h2 id="breakdown-title">Explanation /<br />project breakdown</h2></div>
          <div className={styles.breakdown}>
            {project.breakdown.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}
          </div>
        </section>

        <section id="contributions" className={styles.textSection} aria-labelledby="contributions-title">
          <div className={styles.sectionHeading}><span>02</span><h2 id="contributions-title">Personal contributions</h2></div>
          <ul className={styles.contributions}>{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        </section>

        <section id="technologies" className={styles.textSection} aria-labelledby="technologies-title">
          <div className={styles.sectionHeading}><span>03</span><h2 id="technologies-title">Technologies used</h2></div>
          <ul className={styles.technologies}>{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>
        </section>

        <section id="gallery" className={styles.gallerySection} aria-labelledby="gallery-title">
          <div className={styles.sectionHeading}><span>04</span><h2 id="gallery-title">Project gallery</h2></div>
          <div className={styles.gallery}>
            {project.gallery.map(media => (
              <figure key={media.src} className={styles.galleryPiece}>
                <div className={`${styles.galleryImage} ${styles[media.treatment] || ''}`}>
                  <img src={media.src} alt={media.alt} width={media.width} height={media.height} loading="lazy" />
                </div>
                <figcaption><h3>{media.title}</h3><p>{media.description}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
