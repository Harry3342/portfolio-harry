import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Dribbble,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Mail,
  Monitor,
  PenTool,
  Smartphone,
} from 'lucide-react';
import { blogData } from '../data/sampleData';

import profileImg from '../images/harry.webp';
import banking1Img from '../images/banking (1).webp';
import desktopUIImg from '../images/desktop-ui-showcase.webp';
import taskManagerImg from '../images/task management.webp';
import rpsDesignSystemImg from '../images/rps_design_system.webp';

const HIGHLIGHTS = [
  { value: '5+ yrs', label: 'Web & Mobile Engineering' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '3', label: 'Disciplines · Code, UI/UX, Brand' },
];

const SHOWCASE_PROJECTS = [
  {
    id: 'banking',
    title: 'Horizon Banking App',
    kind: 'Web App',
    description:
      'Modern banking dashboard with account aggregation, secure transfers, and card management built with Next.js 14, TypeScript, Appwrite, Plaid, and Dwolla.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Plaid'],
    image: banking1Img,
    demo: 'https://horizon-bank-app-six.vercel.app/',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Platform',
    kind: 'Web App',
    description:
      'Full-stack storefront with product discovery, cart flows, and a retro-inspired desktop shopping interface.',
    stack: ['React', 'Node.js', 'MongoDB'],
    image: desktopUIImg,
    demo: 'https://retro-tech-mart-f63fav77j-harry-47a4.vercel.app/',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'tasks',
    title: 'Task Management App',
    kind: 'Web App',
    description:
      'Real-time collaborative task tracker with board workflows and Firebase synchronization.',
    stack: ['React', 'Firebase', 'Tailwind CSS'],
    image: taskManagerImg,
    demo: 'https://task-manager-app-two-delta.vercel.app/',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'rps',
    title: 'Rock Paper Scissors',
    kind: 'Android App & Design System',
    description:
      'Native Kotlin Android game pairing Jetpack Compose, XML, and Material 3 with a documented mobile design system.',
    stack: ['Android', 'Kotlin', 'Jetpack Compose', 'Material 3'],
    image: rpsDesignSystemImg,
    demo: '',
    spanClass: 'lg:col-span-7',
  },
];

const CAPABILITIES = [
  {
    index: '01',
    title: 'Frontend & Web Apps',
    description:
      'Fast, accessible React, Next.js, and TypeScript interfaces engineered for clarity across desktop and mobile screens.',
    icon: Monitor,
  },
  {
    index: '02',
    title: 'UI/UX & Design Systems',
    description:
      'Wireframes, interactive prototypes, reusable component libraries, and cohesive visual identity systems.',
    icon: PenTool,
  },
  {
    index: '03',
    title: 'Mobile & Full-Stack',
    description:
      'Native Kotlin Android apps alongside Node.js APIs, Firebase, MongoDB, and PostgreSQL integrations.',
    icon: Smartphone,
  },
];

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/Harry3342',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/harry-rodgers-03b8b1222/',
    icon: Linkedin,
  },
  {
    label: 'Dribbble',
    href: 'https://dribbble.com/harry_Owino',
    icon: Dribbble,
  },
  {
    label: 'Email',
    href: 'mailto:harrynjoga@gmail.com',
    icon: Mail,
  },
];

const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const MediaImage = ({ src, alt, className = '', eager = false }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-sky-50 text-slate-600 dark:from-slate-800 dark:to-slate-900 dark:text-slate-300 ${className}`}
      >
        <Layers size={24} className="text-sky-600 dark:text-sky-400" />
        <span className="px-4 text-center text-sm font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const Home = () => {
  const latestPosts = [...blogData]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-transparent">
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="apple-section overflow-hidden px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
                Full-Stack Developer · UI/UX Designer
              </p>

              <h1
                className="mt-3 text-4xl font-semibold tracking-[-0.055em] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Harry Owino Njoga
              </h1>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                I design and engineer fast, thoughtful web and mobile products—from clean interfaces and design systems to full-stack applications people enjoy using.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/projects"
                  className="apple-button-primary px-6 py-3 text-sm whitespace-nowrap shrink-0"
                >
                  View Selected Work
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="apple-button-secondary px-6 py-3 text-sm whitespace-nowrap shrink-0"
                >
                  Get in Touch
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 dark:text-slate-300 dark:hover:text-sky-400 whitespace-nowrap shrink-0"
                    aria-label={label}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto h-80 w-full max-w-md overflow-hidden rounded-2xl bg-slate-100 sm:h-96 lg:h-full lg:min-h-[380px] lg:max-w-none dark:bg-slate-800">
                <MediaImage
                  src={profileImg}
                  alt="Harry Owino Njoga"
                  eager
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-8 lg:grid-cols-4 dark:border-slate-700/70">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-semibold tracking-[-0.03em] text-slate-900 tabular-nums dark:text-white sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.045em] text-slate-900 dark:text-white sm:text-4xl">
                Selected Work
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                Recent web apps, native Android builds, and interface systems.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
            >
              All Projects &amp; Design
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {SHOWCASE_PROJECTS.map((project) => (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white/65 transition duration-200 hover:-translate-y-0.5 hover:border-sky-300/70 hover:shadow-md dark:border-slate-700/60 dark:bg-slate-900/65 dark:hover:border-sky-500/40 ${project.spanClass}`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                  <MediaImage
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                    {project.kind}
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
                      >
                        <ExternalLink size={15} />
                        Live Demo
                      </a>
                    )}
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0"
                    >
                      View Case Study
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.045em] text-slate-900 dark:text-white sm:text-4xl">
                What I Do
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                Bridging interface craft and dependable full-stack engineering.
              </p>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
            >
              Skills &amp; Experience
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {CAPABILITIES.map(({ index, title, description, icon: Icon }) => (
              <div
                key={title}
                className="border-t border-slate-200/80 pt-6 dark:border-slate-700/70"
              >
                <div className="flex items-center justify-between text-xs font-medium tabular-nums">
                  <span className="text-sky-600 dark:text-sky-400">{index}</span>
                  <Icon size={18} className="text-slate-500 dark:text-slate-400" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.045em] text-slate-900 dark:text-white sm:text-4xl">
                Latest Writing
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                Notes and tutorials on React, CSS architecture, and performance.
              </p>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
            >
              Read All Articles
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="divide-y divide-slate-200/80 dark:divide-slate-700/60">
            {latestPosts.map((post) => {
              const rowClass =
                'group flex flex-col justify-between gap-3 py-5 transition sm:flex-row sm:items-center sm:gap-6';

              const inner = (
                <>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="font-medium text-sky-600 dark:text-sky-400">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.025em] text-slate-900 transition group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400 sm:text-xl">
                      {post.title}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition group-hover:translate-x-0.5 group-hover:text-sky-600 dark:text-slate-300 dark:group-hover:text-sky-400 whitespace-nowrap shrink-0">
                    {post.url ? 'Substack' : 'Read Note'}
                    <ArrowUpRight size={16} />
                  </span>
                </>
              );

              return post.url ? (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowClass}
                >
                  {inner}
                </a>
              ) : (
                <Link key={post.id} to="/blog" className={rowClass}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900 px-6 py-12 text-center shadow-xl sm:px-10 sm:py-16 dark:border-slate-700/70 dark:bg-slate-900/95">
          <h2
            className="mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Have a project in mind? Let&apos;s build it.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Available for web apps, mobile interfaces, design systems, and product collaborations.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
            >
              Contact Me
              <ArrowRight size={16} />
            </Link>
            <a
              href="mailto:harrynjoga@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-slate-600 px-7 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
            >
              <Mail size={16} />
              harrynjoga@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;