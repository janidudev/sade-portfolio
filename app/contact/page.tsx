import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '../../components/editorial';
import { instagram } from '../../lib/site';

export const metadata: Metadata = { title: 'Contact', description: 'A demonstration of the intended collaboration enquiry page.' };

export default function Contact() {
  return (
    <div className="shell inside-page">
      <PageIntro label="Collaborations & enquiries" title="Get in touch">
        <p>This is a demonstration. The fields are disabled.</p>
      </PageIntro>
      <div className="contact-layout">
        <fieldset disabled className="form-preview" aria-label="Enquiry form preview">
          <label htmlFor="name">Name</label><input id="name" type="text" placeholder="Your name" />
          <label htmlFor="email">Email</label><input id="email" type="email" placeholder="Your email address" />
          <label htmlFor="subject">Subject</label><input id="subject" type="text" placeholder="What’s your enquiry about?" />
          <label htmlFor="message">Message</label><textarea id="message" rows={5} placeholder="Your message" />
          <button className="button" type="button" disabled>Send enquiry</button>
        </fieldset>
        <aside className="contact-aside">
          <a className="text-link" href={instagram} rel="noreferrer">Find Folasade on Instagram <span aria-hidden="true">↗</span></a>
          <Link className="text-link" href="/privacy">Preview privacy notice</Link>
        </aside>
      </div>
    </div>
  );
}
