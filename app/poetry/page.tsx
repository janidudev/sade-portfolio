import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow, PageIntro } from '../../components/editorial';
import { previewPoems } from '../../lib/content';
import { poetrySampleNote } from '../../lib/landing';

export const metadata: Metadata = { title: 'Poetry', description: 'Browse the reading sample in the Words by Sade design preview.' };

export default function Poetry() {
  const poems = previewPoems();
  return (
    <div className="shell inside-page">
      <PageIntro label="The library" title="Poetry">
        <p>{poetrySampleNote}</p>
      </PageIntro>
      <section aria-labelledby="entries-title" className="library">
        <h2 id="entries-title" className="eyebrow">Preview entries</h2>
        {poems.length ? (
          <ul className="library-list">
            {poems.map((poem) => (
              <li key={poem.slug}>
                <Link href={'/poetry/' + poem.slug} className="library-entry">
                  <div><span className="eyebrow">{poem.category}</span><h3>{poem.title}</h3>{poem.excerpt && <p>{poem.excerpt}</p>}</div>
                  <span className="entry-arrow"><Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p>No reading samples are available.</p>}
      </section>
    </div>
  );
}
