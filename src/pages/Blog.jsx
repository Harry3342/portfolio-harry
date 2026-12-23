import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { blogData } from '../data/sampleData';

const formatPostDate = (dateString) =>
  new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const estimateReadTime = (post) => {
  const text = `${post.excerpt || ''} ${post.content || ''}`.trim();
  const words = text ? text.split(/\s+/).length : 0;
  return `${Math.max(3, Math.round(words / 22))} min read`;
};

const ArticleCover = ({ post, featured = false }) => {
  const [failed, setFailed] = useState(false);

  if (!post.image || failed) {
    return (
      <div
        className={`flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 p-6 text-white sm:p-8 ${
          featured ? 'min-h-[320px] lg:min-h-[420px]' : 'aspect-[4/5]'
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-medium text-sky-200">
          <BookOpen size={15} />
          <span>{post.category}</span>
        </div>

        <div>
          <p className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-3xl">
            {post.title}
          </p>
          <p className="mt-3 text-xs text-slate-300 tabular-nums">
            {`${formatPostDate(post.date)} · ${estimateReadTime(post)}`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-neutral-950 ${
        featured ? 'aspect-[4/5] max-h-[480px] lg:aspect-[9/14]' : 'aspect-[4/5]'
      }`}
    >
      <img
        src={post.image}
        alt={post.title}
        loading={featured ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
};

const ArticleModal = ({ post, onClose }) => {
  useEffect(() => {
    if (!post) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200/20 bg-white p-6 shadow-2xl sm:p-8 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span className="font-medium text-sky-600 dark:text-sky-400">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{formatPostDate(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{estimateReadTime(post)}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Close article preview"
          >
            <X size={18} />
          </button>
        </div>

        <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-3xl">
          {post.title}
        </h2>

        <p className="mt-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {post.excerpt}
        </p>

        {post.content && (
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {post.content}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Full essay coming soon on Substack.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="apple-button-secondary px-5 py-2 text-sm whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const orderedPosts = useMemo(
    () => [...blogData].sort((a, b) => new Date(b.date) - new Date(a.date)),
    []
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(orderedPosts.map((post) => post.category).filter(Boolean)));
    return ['All', ...unique];
  }, [orderedPosts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return orderedPosts;
    return orderedPosts.filter((post) => post.category === selectedCategory);
  }, [orderedPosts, selectedCategory]);

  const featuredPost =
    selectedCategory === 'All'
      ? filteredPosts.find((post) => post.image) || filteredPosts[0]
      : filteredPosts[0];

  const remainingPosts = filteredPosts.filter((post) => post.id !== featuredPost?.id);

  return (
    <div className="min-h-screen bg-transparent">
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="apple-section px-6 py-8 sm:px-10 sm:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-600 dark:text-sky-400">Writing</p>
              <h1
                className="mt-2 text-4xl font-semibold tracking-[-0.05em] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Articles &amp; Notes
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Practical guides and notes on modern web development, UI engineering, and performance.
              </p>
            </div>

            <div className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              {`${orderedPosts.length} Articles · ${categories.length - 1} Topics`}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-700/70">
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-white/60 p-1 backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/60"
              role="tablist"
              aria-label="Filter articles by topic"
            >
              {categories.map((category) => {
                const count =
                  category === 'All'
                    ? orderedPosts.length
                    : orderedPosts.filter((post) => post.category === category).length;
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition whitespace-nowrap shrink-0 sm:text-sm ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                    }`}
                  >
                    {`${category} (${count})`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {featuredPost && (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <article className="apple-section group overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="overflow-hidden rounded-2xl lg:col-span-5">
                <ArticleCover post={featuredPost} featured />
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums sm:text-sm">
                  <span className="text-sky-600 dark:text-sky-400">Featured Article</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatPostDate(featuredPost.date)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{estimateReadTime(featuredPost)}</span>
                </div>

                <h2
                  className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {featuredPost.title}
                </h2>

                <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {featuredPost.url ? (
                    <a
                      href={featuredPost.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-button-primary px-6 py-2.5 text-sm whitespace-nowrap shrink-0"
                    >
                      Read on Substack
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActivePost(featuredPost)}
                      className="apple-button-primary px-6 py-2.5 text-sm whitespace-nowrap shrink-0"
                    >
                      Read Preview
                      <ArrowUpRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {remainingPosts.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold tracking-[-0.04em] text-slate-900 dark:text-white sm:text-3xl">
              More Articles
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums sm:text-sm">
              {`${remainingPosts.length} ${remainingPosts.length === 1 ? 'post' : 'posts'}`}
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {remainingPosts.map((post) => (
              <article
                key={post.id}
                id={`post-${post.id}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white/65 shadow-sm backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700/60 dark:bg-slate-900/70"
              >
                <div className="overflow-hidden border-b border-slate-200/70 dark:border-slate-800">
                  <ArticleCover post={post} />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="font-medium text-sky-600 dark:text-sky-400">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatPostDate(post.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{estimateReadTime(post)}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-slate-900 dark:text-white sm:text-2xl">
                    {post.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {post.excerpt}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800">
                    {post.url ? (
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
                      >
                        Read on Substack
                        <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap shrink-0"
                      >
                        Read Preview
                        <ArrowUpRight size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {filteredPosts.length === 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
          <div className="apple-section px-6 py-12 text-center">
            <p className="text-base text-slate-600 dark:text-slate-300">
              No articles match this topic yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="apple-button-secondary mt-5 px-5 py-2 text-sm"
            >
              Show all articles
            </button>
          </div>
        </section>
      )}

      {activePost && (
        <ArticleModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </div>
  );
};

export default Blog;