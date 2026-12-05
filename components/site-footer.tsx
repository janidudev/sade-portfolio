import Link from 'next/link';
import { authorName, instagram, linkedin, nav } from '../lib/site';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link href="/#home" className="wordmark"><span>Words by <i>Sade</i></span></Link>
            <p>Poetry, performance and community storytelling by {authorName}.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {nav.slice(1).map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <div className="footer-actions">
            <Link className="footer-cta" href="/#collaborate">Let’s collaborate <span aria-hidden="true">↗</span></Link>
            <nav className="footer-links" aria-label="Social media">
              <a href={linkedin} rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={instagram} rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Words by Sade</p>
          <p>Design preview by JaniduDev Studio</p>
          <Link href="/privacy">Privacy</Link>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

