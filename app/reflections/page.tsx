import type { Metadata } from 'next';
import { PageIntro, TextLink } from '../../components/editorial';

export const metadata: Metadata = { title: 'Reflections', description: 'A preview of the Words by Sade reflections index.' };

export default function Reflections() {
  return (
    <div className="shell inside-page">
      <PageIntro label="Long-form writing" title="Reflections">
        <p>Approved reflections will appear here.</p>
      </PageIntro>
      <div className="page-actions"><TextLink href="/poetry">Browse poetry</TextLink></div>
    </div>
  );
}
