import { SITE_PROFILE } from '../data/siteContent';
import { CanopyxWordmark } from './CanopyxWordmark';

export function ContactFooter() {
  const { contact } = SITE_PROFILE;

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto max-w-[920px] px-6 py-16 sm:px-10 sm:py-20"
      >
        <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <h2
              id="contact-heading"
              className="text-[15px] font-medium text-[var(--text-muted)]"
            >
              Contact
            </h2>
          </div>

          <div className="md:col-span-9">
            <p className="max-w-[56ch] text-[17px] leading-[1.72] text-[var(--text-secondary)]">
              Got a broken system, an infrastructure decision you want a second pair of eyes on, or
              a role where calm troubleshooting matters? Reach out directly—I am always happy to dig
              in and help you find a solution.
            </p>

            <div className="mt-7 flex flex-wrap items-baseline gap-x-6 gap-y-3 text-[15.5px]">
              <a href={`mailto:${contact.email}`} className="quiet-link">
                {contact.email}
              </a>
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link"
              >
                {contact.whatsapp.label}
              </a>
              <a
                href={contact.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link"
              >
                {contact.linkedin.label}
              </a>
              <a
                href={contact.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link"
              >
                {contact.github.label}
              </a>
              <a
                href={contact.canopyx.href}
                target="_blank"
                rel="noopener noreferrer"
                className="quiet-link"
              >
                <CanopyxWordmark />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-[920px] px-6 pt-4 pb-12 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-[14px] text-[var(--text-muted)]">
          <span>
            {SITE_PROFILE.name} · {SITE_PROFILE.domain}
          </span>
          <a
            href="#top"
            className="transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
