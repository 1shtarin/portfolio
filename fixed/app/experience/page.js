import ScrambleText from '../../components/ScrambleText';
import { sitePath } from '../../lib/site-path';
export const metadata = { title: 'Experience | Kaixin Elliot Zhou' };


const experiences = [
  { title: 'Marketing and Communications Intern', years: 'June 2026 - August 2026', company: 'HICOOL', location: 'Shunyi, Beijing', bullets: [
    "Designed graphics in Adobe Photoshop for the company's blog posts and social media channels, supporting marketing efforts for Hicool’s annual Global Entrepreneurship Summit that draws attendees from 160+ countries across 6 continents",
    "Collaborated with a team to analyze marketing data and craft social media campaigns ",
        "Worked in a team to film interviews and advertisements promoting the summit",
  ] },
  { title: 'Assistant-Secretary-General of Design & Branding', years: 'June 2026 - Present', company: 'University of Toronto Model United Nations', location: 'Toronto, Ontario', bullets: [
  "Designed conference signage in Figma, Adobe Illustrator, and Adobe Photoshop",
  
  ] },
  { title: 'Under-Secretary-General of Media', years: 'June 2025 - March 2026', company: 'Toronto Model United Nations', location: 'Toronto, Ontario', bullets: [
    "Managed the Toronto Model United Nation’s social media accounts, as well as designed promotional and branding materials, including graphics, logos, videos, banners, and signage",
  ] },
];

export default function Experience({ embedded = false }) {
  const Tag = embedded ? 'section' : 'main';
  return (
    <Tag id={embedded ? 'experience' : undefined} className="page experience" data-character-cover>
       <div className="about-particles" aria-hidden="true">
        <span className="about-particle about-particle--one">+</span>
        <span className="about-particle about-particle--two" />
        <span className="about-particle about-particle--three">+</span>
        <span className="about-particle about-particle--four" />
        <span className="about-particle about-particle--five">+</span>
        <span className="about-particle about-particle--six" />
        <span className="about-particle about-particle--five">+</span>
        </div>
      <header className="experience-header">
        <ScrambleText as={embedded ? 'h2' : 'h1'} className="display">Experience</ScrambleText>
        <p className="experience-intro">Various relevant professional and volunteer experiences</p>
      </header>
      <div className="experience-list">
        {experiences.map(({ title, years, company, location, bullets }, index) => (
          <section className="experience-entry" key={title} aria-labelledby={`experience-${index}`}>
            <span className="experience-number" aria-hidden="true">0{index + 1}</span>
            <div>
              <h2 className="experience-role" id={`experience-${index}`}>
                <strong>{title}</strong>{' '}
                <span className="experience-years">({years})</span>
              </h2>
              <p className="experience-company">
                <strong>{company}</strong>
                <span>{location}</span>
              </p>
              <ul className="body experience-details">
                {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <div className="experience-footer">
        <a className="resume-link" href={sitePath('/resume.pdf')} target="_blank" rel="noreferrer">View resume PDF</a>
      </div>
    </Tag>
  );
}
