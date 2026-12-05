import type { Metadata } from 'next';
import { PageIntro, TextLink } from '../../components/editorial';

export const metadata: Metadata = { title: 'About', description: 'A preview of the author page for Folasade Fasoyiro.' };

export default function About() {
  return (
    <div className="shell inside-page">
      <PageIntro label="The author" title="Folasade Fasoyiro">
        <p>Biography and author portrait are pending approval.</p>
      </PageIntro>
      <div className="page-actions"><TextLink href="/poetry">Browse poetry</TextLink><TextLink href="/contact">Enquiry preview</TextLink></div>
    </div>
  );
}
