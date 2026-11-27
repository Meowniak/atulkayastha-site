import { useState } from 'react';
import { EXPERIENCE_ENTRIES, ORG_LOGOS } from '../data/siteContent';
import { renderTextWithCanopyx } from './CanopyxWordmark';

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[920px] px-6 py-16 sm:px-10 sm:py-20"
    >
      <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <h2
            id="work-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Work
          </h2>
          <p className="mt-2 text-[14px] italic leading-[1.6] text-[var(--text-muted)]">
            Organizations &amp; ventures.
          </p>
        </div>

        <div className="md:col-span-9">
          {/* Quiet monochrome organization logo strip */}
          <div
            aria-label="Organizations worked with"
            className="mb-9 flex flex-wrap items-center gap-x-8 gap-y-5 border-b border-[var(--border-hairline)] pb-8"
          >
            {ORG_LOGOS.map((org) => (
              <div
                key={org.id}
                title={org.name}
                className="org-logo-item inline-flex items-center gap-2 select-none"
              >
                <img
                  src={org.src}
                  alt={org.name}
                  loading="lazy"
                  decoding="async"
                  className={`org-logo-mono w-auto object-contain ${org.heightClass}`}
                />
                {org.wordmarkLabel && (
                  <span className="text-[15px] font-medium tracking-[-0.01em] text-[var(--text-muted)] transition-colors duration-180 group-hover:text-[var(--text-primary)]">
                    {org.wordmarkLabel}
                  </span>
                )}
              </div>
            ))}
          </div>

          <ol className="divide-y divide-[var(--border-hairline)]">
            {EXPERIENCE_ENTRIES.map((entry) => {
              const isOpen = expandedId === entry.id;
              return (
                <li key={entry.id} className="py-5 first:pt-0">
                  <button
                    type="button"
                    onClick={() => toggle(entry.id)}
                    aria-expanded={isOpen}
                    aria-controls={`work-detail-${entry.id}`}
                    className="group flex w-full flex-col gap-1.5 text-left"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[17.5px] font-medium text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                        {renderTextWithCanopyx(entry.organization)}
                        <span className="font-normal text-[var(--text-muted)]">
                          {' '}
                          · {entry.role}
                        </span>
                      </span>
                      <span className="text-[14px] text-[var(--text-muted)] tabular-nums shrink-0">
                        {entry.period}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <p className="max-w-[56ch] text-[15.5px] leading-[1.65] text-[var(--text-secondary)]">
                        {entry.teaser}
                      </p>
                      <span
                        aria-hidden="true"
                        className="text-[14px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)] shrink-0"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`work-detail-${entry.id}`}
                      className="mt-4 space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-[15px] leading-[1.68] text-[var(--text-secondary)]"
                    >
                      {entry.details.map((line, idx) => (
                        <p key={idx} className="max-w-[58ch]">
                          {renderTextWithCanopyx(line)}
                        </p>
                      ))}
                      {entry.link && (
                        <p className="pt-1">
                          <a
                            href={entry.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="quiet-link text-[14.5px]"
                          >
                            {entry.link.label}
                          </a>
                        </p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
