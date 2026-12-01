'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BackButton() {
  const path = usePathname();
  if (path === '/') return null;
  const isProjectDetail = path.startsWith('/projects/');
  return (
    <Link href={isProjectDetail ? '/projects' : '/'} className="back" aria-label={isProjectDetail ? 'Back to projects' : 'Back to home'}>
      <span>{isProjectDetail ? 'Back' : 'Home'}</span>
    </Link>
  );
}
