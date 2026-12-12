import Image from "next/image";
import BriocheGallery from "@/components/BriocheGallery";
import ProjectCarousel from "@/components/ProjectCarousel";
import ThemeToggle from "@/components/ThemeToggle";
import { getPortfolioContent } from "@/sanity/content";

export default async function Home() {
  const { settings, projects, briocheCategories, typographyStudies } =
    await getPortfolioContent();

  return (
    <main>
      <header className="site-header page-gutter">
        <a aria-label="Bamba home" className="brand-lockup" href="#home">
          <span className="brand-mark">{settings.brandMark}</span>
          <span className="brand-name">
            {settings.brandNameLine1}<br />{settings.brandNameLine2}
          </span>
        </a>
        <nav aria-label="Main navigation" className="site-nav">
          <a href="#work">{settings.navWork}</a>
          <details className="projects-dropdown">
            <summary className="projects-trigger">
              {settings.navProjects}
              <svg aria-hidden="true" className="projects-chevron" fill="none" viewBox="0 0 12 12">
                <path d="m2 4.5 4 4 4-4" />
              </svg>
            </summary>
            <div className="projects-menu">
              <a href="#work">{settings.menuSelectedWork} <span>01</span></a>
              <a href="#brioche">{settings.menuBrioche} <span>02</span></a>
              <a href="#type">{settings.menuTypography} <span>03</span></a>
            </div>
          </details>
          <a href="#about">{settings.navAbout}</a>
          <a className="nav-contact" href="#brioche">
            {settings.navBrioche} <span aria-hidden="true">↓</span>
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <section aria-labelledby="hero-title" className="hero page-gutter" id="home">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" /> {settings.heroEyebrow}
          </p>
          <h1 className="hero-title" id="hero-title">
            {settings.heroLine1}<br />
            {settings.heroLine2Prefix}{" "}
            <span className="hero-accent">
              <span className="hero-accent__shimmer">{settings.heroAccent}</span>
              <span aria-hidden="true" className="hero-accent__swap">
                {settings.heroAccent.toUpperCase()}
              </span>
            </span>
            <br />
            <span className="hero-tittle">{settings.heroLine3}</span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-intro">{settings.heroIntro}</p>
            <a className="text-link" href="#work">
              {settings.heroLink} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="hero-graphic">
          <div className="graphic-orbit graphic-orbit--outer" />
          <div className="graphic-orbit graphic-orbit--inner" />
          <span className="graphic-spark">✳</span>
          <span className="graphic-number">NO. 001</span>
        </div>
        <span aria-hidden="true" className="hero-index">PORTFOLIO&nbsp; / &nbsp;01</span>
      </section>

      <section aria-label="Design disciplines" className="discipline-strip">
        <div className="discipline-track">
          {[...settings.marqueeItems, ...settings.marqueeItems].map((item, index) => (
            <span className="discipline-item" key={`${item}-${index}`}>
              {index > 0 && <i aria-hidden="true">✳</i>}
              {item}
            </span>
          ))}
        </div>
      </section>

      <section aria-labelledby="work-title" className="work-section page-gutter" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-number">{settings.workEyebrow}</p>
            <h2 className="section-title" id="work-title">
              {settings.workTitleLine1}<br />{settings.workTitleLine2}
            </h2>
          </div>
          <p className="section-aside">{settings.workAside}</p>
        </div>
        <ProjectCarousel
          hint={settings.carouselHint}
          paginationLabel={settings.paginationLabel}
          projects={projects}
        />
      </section>

      <section aria-labelledby="brioche-title" className="brioche-section page-gutter" id="brioche">
        <div className="brioche-copy">
          <p className="eyebrow">{settings.briocheEyebrow}</p>
          <h2 id="brioche-title">
            {settings.briocheTitleLine1}<br />{settings.briocheTitleLine2}
          </h2>
          <p>{settings.briocheDescription}</p>
          <span className="brioche-project-label">{settings.briocheProjectLabel}</span>
        </div>
        <BriocheGallery categories={briocheCategories} />
      </section>

      <section aria-labelledby="type-title" className="type-section page-gutter" id="type">
        <div className="type-heading">
          <div>
            <p className="eyebrow">{settings.typeEyebrow}</p>
            <h2 id="type-title">
              {settings.typeTitleLine1}<br /><span>{settings.typeTitleLine2}</span>
            </h2>
          </div>
          <p>{settings.typeDescription}</p>
        </div>
        <div className="type-grid">
          {typographyStudies.map((study, index) => (
            <div className={`type-art type-art--${index + 1}`} key={`${study.src}-${index}`}>
              <Image alt={study.alt} fill sizes="(max-width: 700px) 90vw, 45vw" src={study.src} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-title" className="about-section page-gutter" id="about">
        <p className="eyebrow">{settings.aboutEyebrow}</p>
        <div className="about-content">
          <h2 id="about-title">
            {settings.aboutTitleLine1}<br />{settings.aboutTitleLine2}
          </h2>
          <div className="about-copy">
            <p>{settings.aboutBody}</p>
            <a className="text-link" href="#home">
              {settings.aboutBackLink} <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
        <div className="about-signoff">
          <span>{settings.aboutSignoffLeft}</span>
          <span className="signoff-symbol">B.</span>
          <span>{settings.aboutSignoffRight}</span>
        </div>
      </section>

      <footer className="site-footer page-gutter">
        <a className="brand-lockup" href="#home">
          <span className="brand-mark">{settings.brandMark}</span>
          <span className="brand-name">
            {settings.brandNameLine1}<br />{settings.brandNameLine2}
          </span>
        </a>
        <p>{settings.footerTagline}</p>
        <a className="footer-link" href="#work">
          {settings.footerSelectedWork} <span aria-hidden="true">↑</span>
        </a>
        <span className="footer-year">© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
