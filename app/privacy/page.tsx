import type { Metadata } from 'next';
import { PageIntro } from '../../components/editorial';

export const metadata: Metadata = { title: 'Preview Privacy', description: 'Privacy information for the Words by Sade design preview.' };

export default function Privacy() {
  return (
    <div className="shell inside-page">
      <PageIntro label="Design preview" title="Privacy">
        <p>The landing-page enquiry demo checks sample entries in your browser. The separate contact preview uses disabled fields. This site has no submission endpoint and uses no analytics or marketing cookies. Instagram and LinkedIn apply their own privacy terms when you visit them.</p>
      </PageIntro>
    </div>
  );
}
