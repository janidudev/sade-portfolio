import { EditorialImage } from '../components/editorial-image';
import { Arrow } from '../components/editorial';
import { CreativityCarousel } from '../components/creativity-carousel';
import { Gallery } from '../components/gallery';
import { EnquiryForm } from '../components/enquiry-form';
import { PoetrySelection } from '../components/poetry-selection';
import { poemStanzas, previewPoems } from '../lib/content';
import { artistProfile, poetrySampleNote, theatreProject } from '../lib/landing';
import { instagram } from '../lib/site';

const creativeWork = [
  { title: 'Writing & Poetry', roles: 'Creative writing and poetry', image: 'writing-poetry', mark: '✎', href: '#written-word' },
  { title: 'Theatre & Performance', roles: 'Theatre writing, spoken word and community performance', image: 'theatre-performance', mark: '◈', href: '#performance' },
  { title: 'Community & Culture', roles: 'Community development, cultural awareness training, family support and company leadership', image: 'community-culture', mark: '✦', href: '#community' },
];

// Native widths of the largest shipped files (descriptors must match for correct selection).
const full: Record<string, { m?: number; d?: number }> = { community: { m: 820 }, performance: { m: 941, d: 1920 } };

function Artwork({ section, priority = false }: { section: string; priority?: boolean }) {
  const treatment = ['hero', 'about', 'performance'].includes(section) ? '-soft' : '';
  const artwork = `/images/${section}/${section}`;
  const mobile = `${artwork}-mobile${treatment}`;
  const desktop = `${artwork}-desktop${treatment}`;
  return (
    <picture className="section-art">
      {/* The native picture selects a single art-directed source before its request. */}
      <source media="(max-width: 700px)" sizes="100vw"
        srcSet={`${mobile}-480.webp 480w, ${mobile}-780.webp 780w, ${mobile}.webp ${full[section]?.m ?? 941}w`} />
      <source sizes="100vw"
        srcSet={`${desktop}-1280.webp 1280w, ${desktop}.webp ${full[section]?.d ?? 1672}w`} />
      <img src={`${desktop}.webp`} alt=""
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'auto' : 'async'} />
    </picture>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="chapter-label">{children}</p>;
}

export default function Home() {
  const readings = previewPoems();
  const featured = readings.find((entry) => entry.featured) ?? readings[0];

  return (
    <div className="landing" id="home" tabIndex={-1}>
      <section className="hero-portrait portrait-panel" aria-labelledby="hero-title">
        <Artwork section="hero" priority />
        <div className="shell portrait-inner">
          <div className="hero-editorial">
            <SectionLabel>Poet · Writer · Performer · Community advocate</SectionLabel>
            <h1 id="hero-title">Stories for People, Performance &amp; <em>Change</em></h1>
            <p>Folasade Fasoyiro brings poetry, performance and community work together through storytelling.</p>
            <div className="landing-actions">
              <a className="pill pill-primary" href="#work">Explore my work <Arrow /></a>
              <a className="pill pill-outline" href="#about">About Sade</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-portrait portrait-panel" aria-labelledby="about-title">
        <Artwork section="about" />
        <div className="shell portrait-inner">
          <div className="portrait-copy">
            <SectionLabel>About</SectionLabel>
            <h2 id="about-title">Meet the woman behind <em>the words.</em></h2>
            <p>I’m Folasade Fasoyiro, a writer, poet and performer. My writing explores how culture and everyday experiences shape our sense of belonging.</p>
            <p>Community work with migrant families in Sunderland informs the stories I bring to the page and the stage.</p>
            <p className="editorial-note">Proposed biography for client review.</p>
            <a className="pill pill-primary" href="#work">Explore my creative world <Arrow /></a>
          </div>
        </div>
      </section>

      <section id="work" className="creative-section editorial-section" aria-labelledby="work-title">
        <Artwork section="creativity" />
        <div className="shell">
          <SectionLabel>Professional identity</SectionLabel>
          <div className="creative-heading">
            <h2 id="work-title">A World of <em>Creativity.</em></h2>
            <p>Writing, theatre and community work give me different ways to tell stories and make space for others to share theirs.</p>
          </div>
          <CreativityCarousel titles={creativeWork.map(({ title }) => title)}>
            {creativeWork.map(({ title, roles, image, mark, href }) => (
              <li className="creative-card" key={title}>
                <a href={href}>
                  <picture>
                    <source media="(max-width: 700px)" srcSet={`/images/creativity/${image}-mobile.webp`} />
                    <img src={`/images/creativity/${image}-desktop.webp`} alt="" loading="lazy" decoding="async" />
                  </picture>
                  <div className="creative-card-copy">
                    <span aria-hidden="true" className="creative-mark">{mark}</span>
                    <h3>{title}</h3>
                    <p>{roles}</p>
                  </div>
                </a>
              </li>
            ))}
          </CreativityCarousel>
        </div>
      </section>

      <section id="written-word" className="poetry-section editorial-section" aria-labelledby="poetry-title">
        <div className="shell poetry-layout">
          <header>
            <SectionLabel>The Written Word</SectionLabel>
            <h2 id="poetry-title">The Written <em>Word.</em></h2>
            <p>Poetry about identity, belonging and the weight of everyday moments.</p>
            <p className="editorial-note">{poetrySampleNote}</p>
          </header>
          {featured && <PoetrySelection title={featured.title} excerpt={featured.excerpt} stanzas={poemStanzas(featured.body)} />}
        </div>
      </section>

      <section id="performance" className="performance-section" aria-labelledby="performance-title">
        <div className="performance-portrait portrait-panel">
          <Artwork section="performance" />
          <div className="shell portrait-inner">
            <div className="portrait-copy">
              <SectionLabel>Stage &amp; screen</SectionLabel>
              <h2 id="performance-title">Beyond the <em>Page.</em></h2>
              <p className="section-subtitle">Stage, theatre &amp; creative projects.</p>
              <p>Stories take on a different life when they’re spoken aloud, performed together or shaped with a community.</p>
              <ul className="performance-fields" aria-label="Performance disciplines">
                <li>Theatre</li><li>Performance</li><li>Spoken word</li><li>Creative collaborations</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="shell project-row">
          <div className="recording-placeholder">
            <EditorialImage name="stage-curtain" alt="" sizes="(max-width: 700px) 90vw, 33vw" />
            <p>Performance reel <small>Approved recording pending</small></p>
          </div>
          <article>
            <p className="chapter-label">Community storytelling</p>
            <h3>Dear Sunderland</h3>
            <p>A storytelling project by Unfolding Theatre with performances by local artists and community contributors.</p>
            <a href={theatreProject} className="text-link" rel="noreferrer">View project <Arrow /></a>
          </article>
          <article>
            <p className="chapter-label">Theatre writing</p>
            <h3>Stripped</h3>
            <p>Folasade’s first solo script for theatre received a development reading at ArtyParti’s Sunderland Scratch.</p>
            <a href={artistProfile} className="text-link" rel="noreferrer">View artist profile <Arrow /></a>
          </article>
        </div>
      </section>

      <section id="community" className="community-portrait portrait-panel" aria-labelledby="community-title">
        <Artwork section="community" />
        <div className="shell portrait-inner">
          <div className="community-copy">
            <SectionLabel>Community &amp; impact</SectionLabel>
            <h2 id="community-title">Culture, Community <em>&amp; Impact</em></h2>
            <p className="section-subtitle">Advocacy and recognition.</p>
            <p>Folasade’s community work includes family support, cultural awareness training and initiatives that help migrant families build connections in Sunderland.</p>
            <ul className="community-fields">
              <li>Family support</li><li>Cultural awareness</li><li>Community development</li><li>Professional leadership</li>
            </ul>
            <p className="community-recognition">ArtyParti’s artist profile records her 2025 Voluntary &amp; Community Action Sunderland award for voluntary contributions.</p>
            <a className="text-link" href={artistProfile} rel="noreferrer">Recognition and community work <Arrow /></a>
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery-section editorial-section" aria-labelledby="gallery-title">
        <div className="shell">
          <header>
            <SectionLabel>Visual journal</SectionLabel>
            <h2 id="gallery-title">A World Beyond <em>Words.</em></h2>
            <p className="editorial-note">Sample photographs from credited stock photographers. Client photographs are pending.</p>
          </header>
          <Gallery />
        </div>
      </section>

      <section id="collaborate" className="enquiry-section editorial-section" aria-labelledby="enquiry-title">
        <div className="shell enquiry-layout">
          <div>
            <SectionLabel>Contact</SectionLabel>
            <h2 id="enquiry-title" className="composed-heading"><span>Let’s create</span> <span>something</span> <em>meaningful.</em></h2>
            <p>Whether it’s a creative collaboration, a literary project or a conversation that could make a difference, I’d love to hear from you.</p>
            <a className="text-link" href={instagram} rel="noreferrer">Find Sade on Instagram <span aria-hidden="true">↗</span></a>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </div>
  );
}
