import Image from "next/image";
import BriocheGallery from "@/components/BriocheGallery";
import ProjectCarousel from "@/components/ProjectCarousel";
import ThemeToggle from "@/components/ThemeToggle";

const typographyStudies = [
  {
    src: "/work/yesterday-today-tomorrow.png",
    alt: "Typography artwork crossing out Yesterday and Tomorrow to emphasize Today",
  },
  {
    src: "/work/from-other-point-of-view.png",
    alt: "Upside-down white typography on a black background",
  },
  {
    src: "/work/today-artboard.png",
    alt: "Black typography on a white background reading Yesterday, Now, Tomorrow",
  },
  {
    src: "/work/fets-luck.png",
    alt: "Yellow typography on a charcoal background reading Fet's Luck",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header page-gutter">
        <a aria-label="Bamba home" className="brand-lockup" href="#home">
          <span className="brand-mark">B.</span>
          <span className="brand-name">BAMBA<br />VISUAL DESIGN</span>
        </a>
        <nav aria-label="Main navigation" className="site-nav">
          <a href="#work">Work</a>
          <details className="projects-dropdown">
            <summary className="projects-trigger">
              Projects
              <svg aria-hidden="true" className="projects-chevron" fill="none" viewBox="0 0 12 12">
                <path d="m2 4.5 4 4 4-4" />
              </svg>
            </summary>
            <div className="projects-menu">
              <a href="#work">Selected work <span>01</span></a>
              <a href="#brioche">Brioche <span>02</span></a>
              <a href="#type">Typography <span>03</span></a>
            </div>
          </details>
          <a href="#about">About</a>
          <a className="nav-contact" href="#brioche">
            Brioche work <span aria-hidden="true">↓</span>
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <section aria-labelledby="hero-title" className="hero page-gutter" id="home">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" /> Independent graphic designer
          </p>
          <h1 className="hero-title" id="hero-title">
            Good ideas<br />
            deserve <span className="hero-accent">good</span><br />
            <span className="hero-accent">design.</span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-intro">
              Thoughtful visuals for brands with something to say.
            </p>
            <a className="text-link" href="#work">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="hero-graphic">
          <div className="graphic-orbit graphic-orbit--outer" />
          <div className="graphic-orbit graphic-orbit--inner" />
          <span className="graphic-spark">✳</span>
          <span className="graphic-word">IDEAS<br />IN MOTION</span>
          <span className="graphic-number">NO. 001</span>
        </div>
        <span aria-hidden="true" className="hero-index">PORTFOLIO&nbsp; / &nbsp;01</span>
      </section>

      <section aria-label="Design disciplines" className="discipline-strip">
        <div className="discipline-track">
          <span>Visual identity</span><i>✳</i><span>Campaigns</span><i>✳</i>
          <span>Typography</span><i>✳</i><span>Good ideas, made visible</span><i>✳</i>
          <span>Visual identity</span><i>✳</i><span>Campaigns</span><i>✳</i>
          <span>Typography</span><i>✳</i><span>Good ideas, made visible</span><i>✳</i>
        </div>
      </section>

      <section aria-labelledby="work-title" className="work-section page-gutter" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-number">01 / THE WORK</p>
            <h2 className="section-title" id="work-title">A few things<br />made with feeling.</h2>
          </div>
          <p className="section-aside">
            A selection of campaign, identity, apparel, and type-led work.
            Use the arrows to move through the collection.
          </p>
        </div>
        <ProjectCarousel />
      </section>

      <section aria-labelledby="brioche-title" className="brioche-section page-gutter" id="brioche">
        <div className="brioche-copy">
          <p className="eyebrow">02 / A little hospitality</p>
          <h2 id="brioche-title">A seat at<br />the table.</h2>
          <p>
            Social campaign and menu design for Brioche. Browse each category
            and page right here.
          </p>
          <span className="brioche-project-label">BRIOCHE&nbsp; / &nbsp;CAMPAIGN + MENU</span>
        </div>
        <BriocheGallery />
      </section>

      <section aria-labelledby="type-title" className="type-section page-gutter" id="type">
        <div className="type-heading">
          <div>
            <p className="eyebrow">In between the briefs</p>
            <h2 id="type-title">Type, with<br /><span>a little attitude.</span></h2>
          </div>
          <p>
            A few self-initiated experiments. Because sometimes a good typeface
            and a good thought are all you need.
          </p>
        </div>
        <div className="type-grid">
          {typographyStudies.map((study, index) => (
            <div className={`type-art type-art--${index + 1}`} key={study.src}>
              <Image alt={study.alt} fill sizes="(max-width: 700px) 90vw, 45vw" src={study.src} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-title" className="about-section page-gutter" id="about">
        <p className="eyebrow">03 / A LITTLE ABOUT</p>
        <div className="about-content">
          <h2 id="about-title">Clear ideas.<br />Distinct voice.</h2>
          <div className="about-copy">
            <p>
              I’m a graphic designer drawn to work that feels clear, considered,
              and a little unexpected. From a tiny logo to a full campaign, I
              like finding the one idea that makes a design feel unmistakably
              itself.
            </p>
            <a className="text-link" href="#home">
              Back to the top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
        <div className="about-signoff">
          <span>MADE WITH INTENTION</span>
          <span className="signoff-symbol">B.</span>
          <span>AND A LITTLE PLAY</span>
        </div>
      </section>

      <footer className="site-footer page-gutter">
        <a className="brand-lockup" href="#home">
          <span className="brand-mark">B.</span>
          <span className="brand-name">BAMBA<br />VISUAL DESIGN</span>
        </a>
        <p>Good ideas deserve good design.</p>
        <a className="footer-link" href="#work">Selected work <span aria-hidden="true">↑</span></a>
        <span className="footer-year">© 2026</span>
      </footer>
    </main>
  );
}
