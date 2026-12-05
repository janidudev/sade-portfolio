import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow, PageIntro } from '../../components/editorial';
import { previewPoems } from '../../lib/content';

export const metadata: Metadata = { title: 'Poetry', description: 'Browse the reading sample in the Words by Sade design preview.' };

export default function Poetry() {
  const poems = previewPoems();
  return (
    <div className="shell inside-page">
      <PageIntro label="The library" title="Poetry">
        <p>Explore the sample reading page while Folasade’s poetry awaits approval.</p>
      </PageIntro>
      <section aria-labelledby="entries-title" className="library">
        <h2 id="entries-title" className="eyebrow">Preview entries · {poems.length}</h2>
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
