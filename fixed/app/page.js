import Link from 'next/link';
import HomeBackground from '../components/HomeBackground';
import HomeName from '../components/HomeName';
import HomeStage from '../components/HomeStage';

const corners = [
  { href: '/about', label: 'About', pos: 'tl' },
  { href: '/portfolio', label: 'Portfolio', pos: 'tr' },
  { href: '/projects', label: 'Projects', pos: 'bl' },
  { href: '/experience', label: 'Experience', pos: 'br' },
];

export default function Home() {
  return (
    <HomeStage>
      <HomeBackground />
      <HomeName />
      {corners.map((c) => (
        <Link key={c.href} href={c.href} className={`corner ${c.pos}`}>
          <span>{c.label}</span>
        </Link>
      ))}
    </HomeStage>
  );
}
