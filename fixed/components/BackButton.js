'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BackButton() {
  const path = usePathname();
  if (path === '/') return null;
  return (
    <Link href="/" className="back" aria-label="Back to home">
      <span>Home</span>
    </Link>
  );
}
