import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import { Language, PortfolioContent, Project, VideoItem, portfolio } from './portfolio';

function App() {
  const [language, setLanguage] = React.useState<Language>('en');
  const content = portfolio[language];

  return (
    <main>
      <Header content={content} language={language} onLanguageChange={setLanguage} />
      <Hero content={content} />
      <ProjectCarousel content={content} />
      <Videos content={content} />
      <Cooperation content={content} />
      <Certificates content={content} />
      <Contact content={content} />
    </main>
  );
}

function Header({
  content,
  language,
  onLanguageChange,
}: {
  content: PortfolioContent;
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [activeSection, setActiveSection] = React.useState('top');
  const navItems = [
    { id: 'projects', label: content.nav.projects },
    { id: 'videos', label: content.nav.videos },
    { id: 'cooperation', label: content.nav.cooperation },
    { id: 'certificates', label: content.nav.certificates },
    { id: 'contact', label: content.nav.contact },
  ];

  React.useEffect(() => {
    const sections = ['top', ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.08, 0.2, 0.4, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [content]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Go to top">
        <span className="brand-mark">AV</span>
        <span>
          <strong>{content.name}</strong>
          <small>{content.brandSubtitle}</small>
        </span>
      </a>
      <div className="header-controls">
        <nav aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              className={activeSection === item.id ? 'active' : ''}
              href={`#${item.id}`}
              key={item.id}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="language-toggle" aria-label="Language switcher">
          {(['en', 'ru'] as Language[]).map((item) => (
            <button
              aria-pressed={language === item}
              className={language === item ? 'active' : ''}
              key={item}
              onClick={() => onLanguageChange(item)}
              type="button"
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function Hero({ content }: { content: PortfolioContent }) {
  return (
    <section id="top" className="hero compact">
      <div className="hero-copy">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <h1>{content.hero.headline}</h1>
        <p className="lead">{content.hero.summary}</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">{content.hero.primaryAction}</a>
          <a className="button secondary" href="#contact">{content.hero.secondaryAction}</a>
        </div>
      </div>
      <div className="quick-panel" aria-label="Expertise summary">
        {content.hero.highlights.map((item) => (
          <div key={item.text}>
            <span className="highlight-icon">
              <img src={item.icon} alt="" />
            </span>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCarousel({ content }: { content: PortfolioContent }) {
  const [activeProjectIndex, setActiveProjectIndex] = React.useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = React.useState(0);
  const [photoWindowStart, setPhotoWindowStart] = React.useState(0);
  const projectStageRef = React.useRef<HTMLElement | null>(null);
  const activeProject = content.projects[activeProjectIndex];
  const activePhoto = activeProject.gallery[activePhotoIndex] ?? activeProject.image;

  React.useEffect(() => {
    setActiveProjectIndex(0);
    setActivePhotoIndex(0);
    setPhotoWindowStart(0);
  }, [content]);

  function scrollToProjectStage() {
    window.requestAnimationFrame(() => {
      const projectStage = projectStageRef.current;

      if (!projectStage) {
        return;
      }

      const stickyHeader = document.querySelector<HTMLElement>('.site-header');
      const headerOffset = stickyHeader?.offsetHeight ?? 0;
      const targetTop = projectStage.getBoundingClientRect().top + window.scrollY - headerOffset - 16;

      window.scrollTo({
        behavior: 'smooth',
        top: Math.max(targetTop, 0),
      });
    });
  }

  function selectProject(index: number) {
    setActiveProjectIndex(index);
    setActivePhotoIndex(0);
    setPhotoWindowStart(0);
    scrollToProjectStage();
  }

  return (
    <section id="projects" className="section project-showcase">
      <div className="showcase-heading">
        <div>
          <p className="eyebrow">{content.projectsHeading.eyebrow}</p>
          <h2>{content.projectsHeading.title}</h2>
          <p>{content.projectsHeading.description}</p>
        </div>
      </div>
      <div className="project-tabs" aria-label="Project selector">
        {content.projects.map((project, index) => (
          <button
            aria-pressed={activeProjectIndex === index}
            className={activeProjectIndex === index ? 'active' : ''}
            key={project.title}
            onClick={() => selectProject(index)}
            type="button"
          >
            <img src={project.image} alt="" />
            <span>{project.title}</span>
          </button>
        ))}
      </div>
      <ProjectStage
        activePhoto={activePhoto}
        activePhotoIndex={activePhotoIndex}
        photoWindowStart={photoWindowStart}
        project={activeProject}
        projectStageRef={projectStageRef}
        setActivePhotoIndex={setActivePhotoIndex}
        setPhotoWindowStart={setPhotoWindowStart}
      />
    </section>
  );
}

function ProjectStage({
  activePhoto,
  activePhotoIndex,
  photoWindowStart,
  project,
  projectStageRef,
  setActivePhotoIndex,
  setPhotoWindowStart,
}: {
  activePhoto: string;
  activePhotoIndex: number;
  photoWindowStart: number;
  project: Project;
  projectStageRef: React.RefObject<HTMLElement | null>;
  setActivePhotoIndex: (index: number) => void;
  setPhotoWindowStart: (index: number) => void;
}) {
  const visiblePhotoIndexes = getVisiblePhotoIndexes(project.gallery.length, photoWindowStart);
  const canSlide = project.gallery.length > 1;

  function shiftPhotos(direction: 1 | -1) {
    const nextStart = (photoWindowStart + direction + project.gallery.length) % project.gallery.length;
    setPhotoWindowStart(nextStart);
    setActivePhotoIndex(nextStart);
  }

  return (
    <article className="project-stage" ref={projectStageRef}>
      <div className="active-photo">
        <img src={activePhoto} alt={`${project.title} selected work`} />
      </div>
      <div className="project-details">
        <p className="project-type">{project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.body}</p>
        <div className="photo-carousel">
          <button
            aria-label="Previous photos"
            className="photo-arrow"
            disabled={!canSlide}
            onClick={() => shiftPhotos(-1)}
            type="button"
          >
            ‹
          </button>
          <div className="photo-strip" aria-label={`${project.title} photos`}>
            {visiblePhotoIndexes.map((index) => {
              const image = project.gallery[index];
              return (
                <button
                  aria-pressed={activePhotoIndex === index}
                  className={activePhotoIndex === index ? 'active' : ''}
                  key={image}
                  onClick={() => setActivePhotoIndex(index)}
                  type="button"
                >
                  <img src={image} alt={`${project.title} photo ${index + 1}`} loading="lazy" />
                </button>
              );
            })}
          </div>
          <button
            aria-label="Next photos"
            className="photo-arrow"
            disabled={!canSlide}
            onClick={() => shiftPhotos(1)}
            type="button"
          >
            ›
          </button>
        </div>
      </div>
    </article>
  );
}

function getVisiblePhotoIndexes(total: number, start: number) {
  return Array.from({ length: Math.min(3, total) }, (_, offset) => (start + offset) % total);
}

function Videos({ content }: { content: PortfolioContent }) {
  return (
    <section id="videos" className="section video-section">
      <div className="showcase-heading">
        <div>
          <p className="eyebrow">{content.videosHeading.eyebrow}</p>
          <h2>{content.videosHeading.title}</h2>
          <p>{content.videosHeading.description}</p>
        </div>
      </div>
      <div className="video-layout">
        {content.videos.map((video) => (
          <VideoFrame actionLabel={content.videosHeading.openAction} key={video.src} video={video} />
        ))}
      </div>
    </section>
  );
}

function VideoFrame({ actionLabel, video }: { actionLabel: string; video: VideoItem }) {
  return (
    <article className={`video-card ${video.type}`}>
      <div className="video-frame">
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          src={video.src}
          title={video.title}
        />
      </div>
      <a className="video-open" href={video.href} rel="noreferrer" target="_blank">
        {actionLabel}
      </a>
    </article>
  );
}

function Cooperation({ content }: { content: PortfolioContent }) {
  return (
    <section id="cooperation" className="section cooperation-section">
      <div className="section-heading">
        <p className="eyebrow">{content.cooperationHeading.eyebrow}</p>
        <h2>{content.cooperationHeading.title}</h2>
      </div>
      <div className="cooperation-grid">
        {content.cooperation.map((item, index) => (
          <article className="cooperation-card" key={item.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Certificates({ content }: { content: PortfolioContent }) {
  const [selectedCertificate, setSelectedCertificate] = React.useState<PortfolioContent['certificates'][number] | null>(
    null,
  );

  React.useEffect(() => {
    if (!selectedCertificate) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedCertificate(null);
      }
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedCertificate]);

  return (
    <section id="certificates" className="section certificate-section">
      <div className="section-heading compact-heading">
        <p className="eyebrow">{content.certificatesHeading.eyebrow}</p>
        <h2>{content.certificatesHeading.title}</h2>
        <p>{content.cv.description}</p>
        <a className="button secondary" href="/cv/resume.pdf" download>{content.cv.action}</a>
      </div>
      <div className="certificate-grid">
        {content.certificates.map((certificate, index) => (
          <article className="certificate" key={`${certificate.title}-${index}`}>
            <button className="certificate-open" onClick={() => setSelectedCertificate(certificate)} type="button">
              <span className="certificate-preview">
                <img src={certificate.image} alt={certificate.title} loading="lazy" />
              </span>
              <span className="certificate-title">{certificate.title}</span>
              <span className="certificate-issuer">{certificate.issuer}</span>
            </button>
          </article>
        ))}
      </div>
      {selectedCertificate && (
        <div
          aria-label={selectedCertificate.title}
          aria-modal="true"
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
          role="dialog"
        >
          <div className="certificate-modal-content" onClick={(event) => event.stopPropagation()}>
            <button
              aria-label="Close certificate preview"
              className="certificate-close"
              onClick={() => setSelectedCertificate(null)}
              type="button"
            >
              ×
            </button>
            <img src={selectedCertificate.image} alt={selectedCertificate.title} />
            <div>
              <h3>{selectedCertificate.title}</h3>
              <p>{selectedCertificate.issuer}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Contact({ content }: { content: PortfolioContent }) {
  return (
    <footer id="contact" className="contact">
      <div>
        <p className="eyebrow">{content.nav.contact}</p>
        <h2>{content.contact.title}</h2>
        <p>{content.contact.description}</p>
      </div>
      <address className="contact-list">
        <a href={content.contact.telegramHref} rel="noreferrer" target="_blank">
          <span className="contact-icon telegram">TG</span>
          <span>{content.contact.telegram}</span>
        </a>
        <a href={content.contact.emailHref}>
          <span className="contact-icon mail">EM</span>
          <span>{content.contact.email}</span>
        </a>
        <a href={content.contact.phoneHref}>
          <span className="contact-icon phone">TEL</span>
          <span>{content.contact.phone}</span>
        </a>
      </address>
    </footer>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
