import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow, Mark } from '../../../components/editorial';
import { poemStanzas, previewPoems } from '../../../lib/content';
import { poetrySampleNote } from '../../../lib/landing';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return previewPoems().map(({ slug }) => ({ slug }));
}

async function getPoem(params: Props['params']) {
  const { slug } = await params;
  const poem = previewPoems().find((entry) => entry.slug === slug);
  if (!poem) notFound();
  return poem;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const poem = await getPoem(params);
  return { title: poem.title, description: poem.excerpt };
}

export default async function ReadingPage({ params }: Props) {
  const poem = await getPoem(params);
  return (
    <div className="shell inside-page">
      <Link className="text-link back-link" href="/poetry"><Arrow direction="left" /> Back to the library</Link>
      <article className="reading">
        <header className="page-intro reading-head">
          <p className="eyebrow"><Mark /> {poem.category}</p>
          <h1>{poem.title}</h1>
          {poem.slug === 'reading-sample' && <p className="intro-copy">{poetrySampleNote}</p>}
        </header>
        <div className="verse">
          {poemStanzas(poem.body).map((stanza, index) => <p key={index}>{stanza}</p>)}
        </div>
        <div className="reading-end" aria-hidden="true"><Mark /></div>
      </article>
    </div>
  );
}
