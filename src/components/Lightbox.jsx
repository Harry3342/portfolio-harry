import React, { useCallback, useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Download, Share2, X } from 'lucide-react';

const Lightbox = ({ images = [], startIndex = 0, onClose }) => {
  const [index, setIndex] = useState(startIndex);
  const [shareMessage, setShareMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIndex(startIndex);
  }, [startIndex]);

  const next = useCallback(() => {
    if (images.length === 0) return;
    setIndex(i => (i + 1) % images.length);
  }, [images.length]);

  const prev = useCallback(() => {
    if (images.length === 0) return;
    setIndex(i => (i - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!images || images.length === 0) return undefined;

    function handleKey(e) {
      if (e.key === 'Escape') onClose && onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [images, next, prev, onClose]);

  useEffect(() => {
    if (!shareMessage) return undefined;
    const timer = setTimeout(() => {
      setShareMessage('');
      setCopied(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, [shareMessage]);

  if (!images || images.length === 0) return null;

  const cur = images[index] || images[0];

  const handleShare = async () => {
    const absoluteUrl = new URL(cur.src, window.location.origin).href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: cur.caption || 'Portfolio Image',
          text: cur.alt || cur.caption || '',
          url: absoluteUrl,
        });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(absoluteUrl);
        setCopied(true);
        setShareMessage('Link copied to clipboard');
        return;
      }
      setShareMessage('Share is not supported in this browser');
    } catch {
      setShareMessage('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={cur.caption || 'Image preview'}
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        <div className="mb-4 flex w-full items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
              <span>{`${index + 1} / ${images.length}`}</span>
              {cur.category && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{cur.category}</span>
                </>
              )}
            </div>
            {cur.caption && (
              <h3 className="mt-1 truncate text-base font-semibold tracking-tight text-white sm:text-lg">
                {cur.caption}
              </h3>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            aria-label="Close preview"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center gap-3 sm:gap-5">
          {images.length > 1 && (
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:h-12 sm:w-12"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <div className="flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-slate-900/60 p-2 sm:p-3">
            <img
              src={cur.src}
              alt={cur.alt || cur.caption || 'Preview image'}
              referrerPolicy="no-referrer"
              className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={next}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:h-12 sm:w-12"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        <div className="mt-4 flex w-full flex-col items-center gap-3 text-center">
          {cur.alt && cur.alt !== cur.caption && (
            <p className="max-w-2xl text-sm text-slate-300">{cur.alt}</p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={cur.src}
              download
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
            >
              <Download size={16} />
              Download
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap shrink-0"
            >
              {copied ? <Check size={16} /> : <Share2 size={16} />}
              {copied ? 'Copied' : 'Share'}
            </button>
          </div>

          {shareMessage && (
            <p className="text-xs font-medium text-sky-300" role="status">
              {shareMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
