import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Image as ImageIcon, Layers } from 'lucide-react';
import { projectsData, designAssets } from '../data/sampleData';
import Lightbox from '../components/Lightbox';

import desktopUIImg from '../images/desktop-ui-showcase.webp';
import taskManagerImg from '../images/task management.webp';
import weatherImg from '../images/Weather Dashboard.webp';
import whackAMoleImg from '../images/whack a mole.webp';
import rpsDesignSystemImg from '../images/rps_design_system.webp';
import designSystemImg from '../images/design-system-showcase.webp';
import logo1 from '../images/logo1.webp';
import logo2 from '../images/logo2.webp';
import logo3 from '../images/logo3.webp';
import portfolio1 from '../images/portfolio-logo1.webp';
import portfolio2 from '../images/portfolio-logo2.webp';
import portfolio3 from '../images/portfolio-logo3.webp';
import harryImg from '../images/harry.webp';
import harryProfileImg from '../images/Harryprofile.webp';
import retroLogImg from '../images/retro log.webp';
import retroLogoImg from '../images/retro-logo.webp';
import banking1Img from '../images/banking (1).webp';
import banking2Img from '../images/banking (2).webp';
import banking3Img from '../images/banking (3).webp';
import banking4Img from '../images/banking (4).webp';
import banking5Img from '../images/banking (5).webp';
import banking6Img from '../images/banking (6).webp';
import banking7Img from '../images/banking (7).webp';

const PROJECT_ORDER = [5, 1, 2, 6, 3, 4];

const PROJECT_MEDIA_MAP = {
  1: desktopUIImg,
  2: taskManagerImg,
  3: rpsDesignSystemImg,
  4: whackAMoleImg,
  5: banking1Img,
  6: weatherImg,
};

const PROJECT_META_MAP = {
  1: {
    group: 'Web Apps',
    kind: 'Web App',
    demo: 'https://retro-tech-mart-f63fav77j-harry-47a4.vercel.app/',
    summary:
      'A full-stack storefront with product discovery, cart workflows, and responsive desktop-to-mobile shopping interfaces built on React, Node.js, and MongoDB.',
  },
  2: {
    group: 'Web Apps',
    kind: 'Web App',
    demo: 'https://task-manager-app-two-delta.vercel.app/',
    summary:
      'A collaborative task tracker with real-time updates, status organization, and a fast Firebase-backed workflow styled with Tailwind CSS.',
  },
  3: {
    group: 'Mobile',
    kind: 'Android App',
    summary:
      'A native Android game developed in Kotlin using Jetpack Compose, XML layouts, and Material 3 components with a cohesive visual system.',
  },
  4: {
    group: 'Mobile',
    kind: 'Android App',
    summary:
      'An interactive Kotlin Android game featuring ViewModel and LiveData state handling, ObjectAnimator and Tween animations, SharedPreferences high scores, and JUnit/Espresso tests.',
  },
  5: {
    group: 'Web Apps',
    kind: 'Web App',
    demo: 'https://horizon-bank-app-six.vercel.app/',
    summary:
      'A modern banking platform combining real-time account dashboards, secure transfers, and linked bank accounts with Next.js 14, TypeScript, Appwrite, Plaid, and Dwolla.',
  },
  6: {
    group: 'Web Apps',
    kind: 'Web App',
    summary:
      'A location-based forecasting dashboard displaying real-time weather conditions and interactive charts powered by REST APIs and Chart.js.',
  },
};

const DESIGN_IMAGE_MAP = {
  'logo1.png': logo1,
  'logo2.png': logo2,
  'logo3.png': logo3,
  'portfolio-logo1.png': portfolio1,
  'portfolio-logo2.png': portfolio2,
  'portfolio-logo3.png': portfolio3,
  'harry.png': harryImg,
  'Harryprofile.png': harryProfileImg,
  'retro log.png': retroLogImg,
  'retro-logo.png': retroLogoImg,
};

const BANKING_GALLERY = [
  {
    src: banking1Img,
    caption: 'Banking App Dashboard',
    alt: 'Banking dashboard screen presenting account balances and quick actions.',
    category: 'UI/UX',
  },
  {
    src: banking2Img,
    caption: 'Account Overview',
    alt: 'Account summary screen for a clean fintech experience.',
    category: 'UI/UX',
  },
  {
    src: banking3Img,
    caption: 'Transaction Flow',
    alt: 'Transaction details and activity view for a modern banking application.',
    category: 'UI/UX',
  },
  {
    src: banking4Img,
    caption: 'Savings Goals',
    alt: 'Savings and finance planning interface for a mobile banking product.',
    category: 'UI/UX',
  },
  {
    src: banking5Img,
    caption: 'Secure Transfer',
    alt: 'Payment and transfer screen designed for clarity and trust.',
    category: 'UI/UX',
  },
  {
    src: banking6Img,
    caption: 'Card Management',
    alt: 'Mobile card management and wallet interface for banking users.',
    category: 'UI/UX',
  },
  {
    src: banking7Img,
    caption: 'Banking Experience',
    alt: 'Final banking UI concept showing a polished mobile finance experience.',
    category: 'UI/UX',
  },
];

const UIUX_GALLERY = [
  {
    src: rpsDesignSystemImg,
    caption: 'Rock Paper Scissors Design System',
    alt: 'Rock Paper Scissors app design system with consistent screens, components, and UI patterns.',
    category: 'UI/UX',
  },
  ...BANKING_GALLERY,
  {
    src: designSystemImg,
    caption: 'Design System & UI Components',
    alt: 'RETRO RENEGADE UI component library and design system showcase.',
    category: 'UI/UX',
  },
  {
    src: desktopUIImg,
    caption: 'Desktop E-Commerce Interface',
    alt: 'RETRO RENEGADE desktop application showcase with 90s retro aesthetic.',
    category: 'UI/UX',
  },
];

const GRAPHIC_GALLERY = designAssets
  .filter(asset => DESIGN_IMAGE_MAP[asset.filename])
  .map(asset => ({
    src: DESIGN_IMAGE_MAP[asset.filename],
    caption: asset.caption,
    alt: asset.description,
    category: 'Graphic Design',
  }));

const ALL_DESIGN_GALLERY = [...UIUX_GALLERY, ...GRAPHIC_GALLERY];

const PROJECT_FILTERS = ['All', 'Web Apps', 'Mobile'];
const DESIGN_FILTERS = ['All Design', 'UI/UX', 'Graphic Design'];

const MediaFrame = ({ src, alt, title, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-sky-50 px-6 text-center text-slate-600 dark:from-slate-800 dark:to-slate-900 dark:text-slate-300 ${className}`}
      >
        <Layers size={24} className="text-sky-600 dark:text-sky-400" />
        <span className="text-sm font-medium">{title || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const Projects = () => {
  const [projectFilter, setProjectFilter] = useState('All');
  const [designFilter, setDesignFilter] = useState('All Design');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState([]);

  const builtProjects = useMemo(() => {
    const byId = new Map(projectsData.map(project => [project.id, project]));
    return PROJECT_ORDER
      .map(id => byId.get(id))
      .filter(Boolean)
      .map(project => {
        const meta = PROJECT_META_MAP[project.id] || { group: 'Web Apps', kind: 'Project' };
        return {
          ...project,
          image: PROJECT_MEDIA_MAP[project.id] || project.image,
          group: meta.group,
          kind: meta.kind,
          demoUrl: meta.demo || project.demo || '',
          summary: meta.summary || project.description,
          gallery:
            project.id === 5
              ? BANKING_GALLERY
              : [
                  {
                    src: PROJECT_MEDIA_MAP[project.id] || project.image,
                    caption: project.title,
                    alt: meta.summary || project.description,
                    category: meta.kind,
                  },
                ],
        };
      });
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return builtProjects;
    return builtProjects.filter(project => project.group === projectFilter);
  }, [builtProjects, projectFilter]);

  const filteredDesignItems = useMemo(() => {
    if (designFilter === 'UI/UX') return UIUX_GALLERY;
    if (designFilter === 'Graphic Design') return GRAPHIC_GALLERY;
    return ALL_DESIGN_GALLERY;
  }, [designFilter]);

  const openLightbox = (images, index = 0) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent">
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400">Selected Work</p>
              <h1
                className="mt-2 text-4xl font-semibold tracking-[-0.05em] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Projects &amp; Design
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Full-stack web and mobile applications presented as editorial case studies, paired with a visual gallery of interface systems and brand work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              <span>{`${builtProjects.length} Built Projects`}</span>
              <span aria-hidden="true">·</span>
              <span>{`${UIUX_GALLERY.length} UI/UX Screens`}</span>
              <span aria-hidden="true">·</span>
              <span>{`${GRAPHIC_GALLERY.length} Brand Assets`}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-700/70">
            <a
              href="#built-projects"
              className="apple-button-primary px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
            >
              Built Projects
            </a>
            <a
              href="#design-gallery"
              className="apple-button-secondary px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
            >
              UI &amp; Graphic Design
            </a>
          </div>
        </div>
      </section>

      <section id="built-projects" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-4xl">
              Built Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Web and Android applications with direct links to live previews and source code.
            </p>
          </div>

          <div
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200/80 bg-white/60 p-1 backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60"
            role="tablist"
            aria-label="Filter built projects"
          >
            {PROJECT_FILTERS.map(filter => {
              const count =
                filter === 'All'
                  ? builtProjects.length
                  : builtProjects.filter(project => project.group === filter).length;
              const isActive = projectFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setProjectFilter(filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition whitespace-nowrap shrink-0 sm:text-sm ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                  }`}
                >
                  {`${filter} (${count})`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="apple-section divide-y divide-slate-200/80 px-6 sm:px-10 dark:divide-slate-700/60">
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const orderLabel = String(index + 1).padStart(2, '0');
            const hasMultipleScreens = project.gallery.length > 1;

            return (
              <article
                key={project.id}
                className="grid items-center gap-8 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14"
              >
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <button
                    type="button"
                    onClick={() => openLightbox(project.gallery, 0)}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 dark:bg-slate-800"
                    aria-label={
                      hasMultipleScreens
                        ? `Open ${project.title} gallery (${project.gallery.length} screens)`
                        : `Preview ${project.title}`
                    }
                  >
                    <MediaFrame
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ImageIcon size={15} />
                      {hasMultipleScreens
                        ? `View ${project.gallery.length} screens`
                        : 'Open preview'}
                    </span>
                  </button>
                </div>

                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="text-sky-600 dark:text-sky-400">{orderLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.kind}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {project.summary}
                  </p>

                  <p className="mt-5 text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
                    {project.tags.join(' · ')}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apple-button-primary px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apple-button-secondary px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    )}
                    {hasMultipleScreens && (
                      <button
                        type="button"
                        onClick={() => openLightbox(project.gallery, 0)}
                        className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-sky-600 transition hover:text-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
                      >
                        Gallery
                        <ArrowUpRight size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="design-gallery" className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-4xl">
              UI &amp; Graphic Design
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              A masonry archive of interface systems, mobile banking flows, and brand marks. Select any piece to view full size, download, or share.
            </p>
          </div>

          <div
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200/80 bg-white/60 p-1 backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60"
            role="tablist"
            aria-label="Filter design gallery"
          >
            {DESIGN_FILTERS.map(filter => {
              const count =
                filter === 'All Design'
                  ? ALL_DESIGN_GALLERY.length
                  : filter === 'UI/UX'
                    ? UIUX_GALLERY.length
                    : GRAPHIC_GALLERY.length;
              const isActive = designFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setDesignFilter(filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition whitespace-nowrap shrink-0 sm:text-sm ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                  }`}
                >
                  {`${filter} (${count})`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredDesignItems.map((item, idx) => (
            <figure
              key={`${item.category}-${item.caption}-${idx}`}
              className="break-inside-avoid overflow-hidden rounded-2xl border border-slate-200/70 bg-white/65 shadow-sm backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700/60 dark:bg-slate-900/70"
            >
              <button
                type="button"
                onClick={() => openLightbox(filteredDesignItems, idx)}
                className="group relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-500"
                aria-label={`Open ${item.caption}`}
              >
                <MediaFrame
                  src={item.src}
                  alt={item.alt}
                  title={item.caption}
                  className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="text-xs font-medium text-sky-200">{item.category}</p>
                  <p className="mt-1 text-sm font-semibold leading-snug">{item.caption}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-200">{item.alt}</p>
                </div>
              </button>

              <figcaption className="flex items-baseline justify-between gap-3 px-4 py-3">
                <span className="truncate text-sm font-medium text-slate-900 dark:text-white">
                  {item.caption}
                </span>
                <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {lightboxOpen && (
        <Lightbox
          images={lightboxImages}
          startIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
};

export default Projects;