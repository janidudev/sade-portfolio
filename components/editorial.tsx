import Link from 'next/link';
import type { ReactNode } from 'react';

export function Arrow({ direction = 'right' }: { direction?: 'left' | 'right' }) {
  return <span aria-hidden="true">{direction === 'left' ? '←' : '→'}</span>;
}

export function Mark() {
  return <span className="mark" aria-hidden="true">✦</span>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<Arrow /></Link>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <header className="page-intro">
      <p className="eyebrow"><Mark /> {label}</p>
      <h1>{title}</h1>
      {children && <div className="intro-copy">{children}</div>}
    </header>
  );
}
