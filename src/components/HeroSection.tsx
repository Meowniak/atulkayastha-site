import { SITE_PROFILE } from '../data/siteContent';
import { renderTextWithCanopyx } from './CanopyxWordmark';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[920px] px-6 pt-12 pb-16 sm:px-10 sm:pt-18 sm:pb-22"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <p className="pt-2 text-[14px] text-[var(--text-muted)]">
            {SITE_PROFILE.location}
          </p>
        </div>

        <div className="md:col-span-9">
          <h1
            id="hero-heading"
            className="max-w-[22ch] text-[clamp(2rem,3.6vw,2.85rem)] font-medium leading-[1.16] tracking-[-0.02em] text-[var(--text-primary)]"
          >
            {SITE_PROFILE.openingHeadline}
          </h1>

          <div className="mt-8 space-y-5 text-[17px] leading-[1.74] text-[var(--text-secondary)]">
            {SITE_PROFILE.introParagraphs.map((paragraph, idx) => (
              <p key={idx} className="max-w-[60ch]">
                {renderTextWithCanopyx(paragraph)}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15.5px]">
            <a href="#contact" className="quiet-link">
              Bring me a problem
            </a>
            <a
              href={SITE_PROFILE.contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              LinkedIn
            </a>
            <a
              href={SITE_PROFILE.contact.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="quiet-link"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
