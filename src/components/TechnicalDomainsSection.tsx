import { TECHNICAL_DOMAINS } from '../data/siteContent';

export function TechnicalDomainsSection() {
  return (
    <section
      id="domains"
      aria-labelledby="domains-heading"
      className="mx-auto max-w-[920px] px-6 py-16 sm:px-10 sm:py-20"
    >
      <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <h2
            id="domains-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Domains
          </h2>
          <p className="mt-2 text-[14px] italic leading-[1.6] text-[var(--text-muted)]">
            Core systems capabilities and active areas of exploration.
          </p>
        </div>

        <div className="md:col-span-9">
          <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
            {TECHNICAL_DOMAINS.map((domain) => (
              <div key={domain.id}>
                <h3 className="text-[16.5px] font-medium text-[var(--text-primary)]">
                  {domain.title}
                </h3>
                <p className="mt-1 text-[14.5px] italic leading-[1.55] text-[var(--text-muted)]">
                  {domain.focus}
                </p>
                <p className="mt-2.5 text-[15.5px] leading-[1.72] text-[var(--text-secondary)]">
                  {domain.items.map((item, idx) => (
                    <span key={item.name}>
                      <span
                        className={
                          item.depth !== 'hands-on' ? 'italic text-[var(--text-muted)]' : undefined
                        }
                      >
                        {item.name}
                      </span>
                      {idx < domain.items.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-[14px] italic text-[var(--text-muted)]">
            Italicized topics represent ongoing lab research and architectural study.
          </p>
        </div>
      </div>
    </section>
  );
}
