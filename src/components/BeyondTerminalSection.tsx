import { BEYOND_PHOTO_SLOTS, SITE_PROFILE } from '../data/siteContent';

export function BeyondTerminalSection() {
  const realPhotos = BEYOND_PHOTO_SLOTS.filter((slot) => Boolean(slot.imageSrc));

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-beyond)]"
    >
      <div className="mx-auto max-w-[920px] px-6 py-18 sm:px-10 sm:py-22">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <h2
              id="beyond-heading"
              className="text-[15px] font-medium text-[var(--accent)]"
            >
              Beyond the Terminal
            </h2>
          </div>

          <div className="md:col-span-9">
            <p className="text-[clamp(1.4rem,2.4vw,1.85rem)] font-medium leading-[1.28] tracking-[-0.015em] text-[var(--text-primary)]">
              {SITE_PROFILE.beyondHeadline}
            </p>

            <div className="mt-6 space-y-5 text-[16.5px] leading-[1.74] text-[var(--text-secondary)]">
              {SITE_PROFILE.beyondParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[58ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {realPhotos.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {realPhotos.map((photo) => (
                  <figure key={photo.id} className="space-y-2">
                    <img
                      src={photo.imageSrc}
                      alt={photo.caption ?? 'Personal photograph by Atul Kayastha'}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full rounded-[3px] object-cover"
                      width={640}
                      height={480}
                      loading="lazy"
                    />
                    {photo.caption && (
                      <figcaption className="text-[14px] italic text-[var(--text-muted)]">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <p className="mt-7 text-[14.5px] italic text-[var(--text-muted)]">
                Photographs from recent trails and travels coming soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
