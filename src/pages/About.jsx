import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Code,
  Compass,
  Download,
  Gauge,
  Monitor,
  Palette,
  PenTool,
  Server,
  Smartphone,
  Users,
  Wrench,
} from 'lucide-react';
import {
  SiDocker,
  SiFirebase,
  SiGit,
  SiJest,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
  SiWebpack,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import ihub3Img from '../images/ihub 3.webp';
import ihub5Img from '../images/ihub 5.webp';
import resumePdf from '../images/Harry CV (1).pdf';

const PROFICIENCY_DATA = [
  {
    label: 'Frontend',
    percentage: 78,
    description: 'Strong front-end development with React, Tailwind, and modern UI patterns.',
    colorClass: 'text-sky-500',
    icon: Monitor,
  },
  {
    label: 'UI/UX',
    percentage: 88,
    description: 'User-focused interface design, accessibility, and strong visual polish.',
    colorClass: 'text-fuchsia-500',
    icon: PenTool,
  },
  {
    label: 'Backend',
    percentage: 45,
    description: 'Still improving server-side skills with Node.js, databases, and APIs.',
    colorClass: 'text-emerald-500',
    icon: Server,
  },
  {
    label: 'Tools',
    percentage: 72,
    description: 'Comfortable with Git, Docker, VS Code, workflows, and automation.',
    colorClass: 'text-amber-500',
    icon: Wrench,
  },
];

const SKILL_GROUPS = [
  {
    category: 'Frontend',
    subtitle: 'Interfaces & client architecture',
    icon: Monitor,
    accentClass: 'text-sky-600 dark:text-sky-400',
    items: [
      { name: 'React', icon: SiReact, colorClass: 'text-[#087ea4] dark:text-[#61dafb]' },
      { name: 'TypeScript', icon: SiTypescript, colorClass: 'text-[#3178c6] dark:text-[#60a5fa]' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, colorClass: 'text-[#0284c7] dark:text-[#38bdf8]' },
      { name: 'Next.js', icon: SiNextdotjs, colorClass: 'text-slate-900 dark:text-white' },
      { name: 'Vue.js', icon: SiVuedotjs, colorClass: 'text-[#33a06f] dark:text-[#42b883]' },
    ],
  },
  {
    category: 'Backend',
    subtitle: 'APIs, runtimes & databases',
    icon: Server,
    accentClass: 'text-emerald-600 dark:text-emerald-400',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, colorClass: 'text-[#3c873a] dark:text-[#68a063]' },
      { name: 'Python', icon: SiPython, colorClass: 'text-[#3776ab] dark:text-[#60a5fa]' },
      { name: 'MongoDB', icon: SiMongodb, colorClass: 'text-[#16a34a] dark:text-[#4ade80]' },
      { name: 'PostgreSQL', icon: SiPostgresql, colorClass: 'text-[#336791] dark:text-[#60a5fa]' },
      { name: 'Firebase', icon: SiFirebase, colorClass: 'text-[#d97706] dark:text-[#fbbf24]' },
    ],
  },
  {
    category: 'Tools',
    subtitle: 'Workflow, containers & testing',
    icon: Wrench,
    accentClass: 'text-amber-600 dark:text-amber-400',
    items: [
      { name: 'Git', icon: SiGit, colorClass: 'text-[#f05032] dark:text-[#fb7185]' },
      { name: 'Docker', icon: SiDocker, colorClass: 'text-[#2496ed] dark:text-[#38bdf8]' },
      { name: 'VS Code', icon: VscVscode, colorClass: 'text-[#007acc] dark:text-[#38bdf8]' },
      { name: 'Webpack', icon: SiWebpack, colorClass: 'text-[#1c78c0] dark:text-[#8dd6f9]' },
      { name: 'Jest', icon: SiJest, colorClass: 'text-[#c21325] dark:text-[#f87171]' },
    ],
  },
  {
    category: 'Design & Craft',
    subtitle: 'Usability, layout & speed',
    icon: Compass,
    accentClass: 'text-fuchsia-600 dark:text-fuchsia-400',
    items: [
      { name: 'Web Design', icon: Palette, colorClass: 'text-fuchsia-600 dark:text-fuchsia-400' },
      { name: 'UI/UX', icon: PenTool, colorClass: 'text-violet-600 dark:text-violet-400' },
      { name: 'Responsive Design', icon: Smartphone, colorClass: 'text-sky-600 dark:text-sky-400' },
      { name: 'Performance Optimization', icon: Gauge, colorClass: 'text-emerald-600 dark:text-emerald-400' },
    ],
  },
];

const STATS = [
  { icon: Award, value: '50+', label: 'Projects Completed' },
  { icon: Users, value: '30+', label: 'Happy Clients' },
  { icon: Code, value: '100K+', label: 'Lines of Code' },
  { icon: Award, value: '5+', label: 'Years Experience' },
];

const CircleSkill = ({ label, percentage, description, colorClass, icon: Icon, index = 0 }) => {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [animatedValue, setAnimatedValue] = useState(0);
  const radius = 48;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      setAnimatedValue(0);
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setAnimatedValue(percentage);
      return undefined;
    }

    let frameId = 0;
    let delayTimer = 0;
    let startTime = 0;
    const duration = 1200;
    const staggerMs = index * 120;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(percentage * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    delayTimer = window.setTimeout(() => {
      frameId = requestAnimationFrame(animate);
    }, staggerMs);

    return () => {
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(frameId);
    };
  }, [inView, percentage, index]);

  const dashOffset = circumference - (animatedValue / 100) * circumference;
  const displayPercent = Math.round(animatedValue);

  return (
    <div ref={containerRef} className="flex flex-col items-center text-center sm:items-start sm:text-left">
      <div className="mb-5 flex w-full items-center justify-center sm:justify-start">
        <svg
          className="skill-ring h-36 w-36"
          viewBox="0 0 120 120"
          role="img"
          aria-label={`${label} skill ${percentage}%`}
        >
          <circle
            cx="60"
            cy="60"
            r={normalizedRadius}
            fill="transparent"
            className="skill-ring__track"
            strokeWidth={stroke}
          />
          <circle
            cx="60"
            cy="60"
            r={normalizedRadius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
            className={`skill-ring__progress ${colorClass}`}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 60 60)"
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dy="0.35em"
            className="fill-slate-900 text-2xl font-semibold tabular-nums dark:fill-white"
          >
            {displayPercent}%
          </text>
        </svg>
      </div>

      <div className="flex items-center gap-2">
        {Icon && <Icon size={17} className={colorClass} aria-hidden="true" />}
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-slate-900 dark:text-white">
          {label}
        </h3>
      </div>

      <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen bg-transparent">
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="apple-section overflow-hidden px-6 py-8 sm:px-10 sm:py-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400">About</p>
              <h1
                className="mt-2 text-4xl font-semibold tracking-[-0.05em] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Full-stack developer focused on clarity &amp; craft
              </h1>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Full Stack Developer · UI/UX Designer · Problem Solver building thoughtful, responsive web and mobile products.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={resumePdf}
                  download="Harry-Rodger-Owino-Njoga-CV.pdf"
                  className="apple-button-primary px-6 py-2.5 text-sm whitespace-nowrap shrink-0"
                >
                  <Download size={16} />
                  Download Resume
                </a>
                <a
                  href="#tools-expertise"
                  className="apple-button-secondary px-6 py-2.5 text-sm whitespace-nowrap shrink-0"
                >
                  Tools &amp; Expertise
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-72 w-full overflow-hidden rounded-2xl bg-slate-100 sm:h-80 lg:h-full lg:min-h-[340px] dark:bg-slate-800">
                <img
                  src={ihub3Img}
                  alt="Harry at iHub"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-8 lg:grid-cols-4 dark:border-slate-700/70">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                  <Icon size={18} aria-hidden="true" />
                  <span className="text-2xl font-semibold tracking-[-0.03em] text-slate-900 tabular-nums dark:text-white sm:text-3xl">
                    {value}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-4xl">
                Who I Am
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                <p>
                  I&apos;m a passionate full-stack developer with 5+ years of experience building web applications.
                  I love turning complex problems into simple, beautiful, and intuitive solutions.
                </p>
                <p>
                  My journey in tech started with a curiosity about how things work, and it has evolved into
                  a career dedicated to creating meaningful digital experiences.
                </p>
                <p>
                  When I&apos;m not coding, you can find me writing blog posts, contributing to open-source projects,
                  or exploring new technologies.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                <img
                  src={ihub5Img}
                  alt="Harry collaborating at iHub"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-4xl">
                Core Proficiency
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                An honest snapshot of where my strongest experience sits across design and engineering.
              </p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROFICIENCY_DATA.map((skill, index) => (
              <CircleSkill key={skill.label} {...skill} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section id="tools-expertise" className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="mb-10">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-4xl">
              Tools &amp; Expertise
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              The languages, frameworks, workflows, and design disciplines I rely on to ship polished products.
            </p>
          </div>

          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {SKILL_GROUPS.map(({ category, subtitle, icon: CategoryIcon, accentClass, items }) => (
              <div
                key={category}
                className="border-t border-slate-200/80 pt-7 dark:border-slate-700/70"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 shadow-sm dark:bg-slate-800/80 ${accentClass}`}>
                    <CategoryIcon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-slate-900 dark:text-white">
                      {category}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {items.map(({ name, icon: ToolIcon, colorClass }) => (
                    <li
                      key={name}
                      className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white/55 px-4 py-3 transition duration-150 hover:border-sky-300/80 hover:bg-white/85 dark:border-slate-700/60 dark:bg-slate-900/55 dark:hover:border-sky-500/50 dark:hover:bg-slate-800/75"
                    >
                      <ToolIcon
                        size={20}
                        className={`shrink-0 ${colorClass}`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-8 sm:flex-row sm:items-center dark:border-slate-700/70">
            <div>
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                Want the full breakdown?
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Download my CV for detailed experience, education, and project history.
              </p>
            </div>
            <a
              href={resumePdf}
              download="Harry-Rodger-Owino-Njoga-CV.pdf"
              className="apple-button-primary px-6 py-2.5 text-sm whitespace-nowrap shrink-0"
            >
              <Download size={16} />
              Download My Resume
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
