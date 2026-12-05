import { PageIntro, TextLink } from '../components/editorial';

export default function NotFound() {
  return (
    <div className="shell inside-page">
      <PageIntro label="Page not found" title="A missing page">
        <p>This page is unavailable in the preview.</p>
      </PageIntro>
      <div className="page-actions"><TextLink href="/">Return home</TextLink><TextLink href="/poetry">Browse poetry</TextLink></div>
    </div>
  );
}
