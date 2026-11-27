import { PROJECTS } from '../data/siteContent';
import { renderTextWithCanopyx } from './CanopyxWordmark';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[920px] px-6 py-16 sm:px-10 sm:py-20"
    >
      <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <h2
            id="projects-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Selected work
          </h2>
          <p className="mt-2 text-[14px] italic leading-[1.6] text-[var(--text-muted)]">
            A glimpse of the problems I like solving. Ask me for the architecture behind any of them.
          </p>
        </div>

        <div className="md:col-span-9">
          <ol className="divide-y divide-[var(--border-hairline)]">
            {PROJECTS.map((project) => (
              <li key={project.id} className="py-5 first:pt-0">
                <h3 className="text-[18px] font-medium text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-[13.5px] text-[var(--text-muted)]">
                  {project.signal}
                </p>

                <p className="mt-2.5 max-w-[58ch] text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                {project.link && (
                  <p className="mt-2.5">
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quiet-link text-[14px]"
                    >
                      {renderTextWithCanopyx(project.link.label)}
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ol>

          <p className="mt-7 text-[15px] italic text-[var(--text-muted)]">
            Details stay light in public by design—
            <a href="#contact" className="quiet-link not-italic text-[var(--text-primary)]">
              start a conversation
            </a>{' '}
            if you want to unpack the trade-offs, tooling, or war stories.
          </p>
        </div>
      </div>
    </section>
  );
}
