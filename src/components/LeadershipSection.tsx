import { LEADERSHIP_ENTRIES } from '../data/siteContent';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="mx-auto max-w-[920px] px-6 py-16 sm:px-10 sm:py-20"
    >
      <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <h2
            id="leadership-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Leadership &amp; Community
          </h2>
        </div>

        <div className="space-y-7 md:col-span-9">
          <div className="divide-y divide-[var(--border-hairline)]">
            {LEADERSHIP_ENTRIES.map((entry) => (
              <div key={entry.id} className="py-5 first:pt-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[17.5px] font-medium text-[var(--text-primary)]">
                    {entry.organization}
                    <span className="font-normal text-[var(--text-muted)]">
                      {' '}
                      · {entry.role}
                    </span>
                  </h3>
                  <span className="text-[14px] text-[var(--text-muted)] tabular-nums shrink-0">
                    {entry.timeframe}
                  </span>
                </div>
                <p className="mt-2 max-w-[58ch] text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>

          <p className="max-w-[58ch] text-[15px] italic leading-[1.7] text-[var(--text-muted)]">
            Engineering is the core, though a surprising amount of what I enjoy happens in the
            space between systems and people: coordinating teams, organizing events, and translating
            technical choices for non-technical decision-makers.
          </p>
        </div>
      </div>
    </section>
  );
}
