import type {
  JournalCategory,
  JournalEntry,
  ProjectEntry,
  TechDepth,
  TechnicalDomain,
} from '../data/siteContent';

export type DepthFilter = 'all' | TechDepth;

/**
 * Filter technical domains by engineering depth while preserving domain order.
 * Domains with zero matching capabilities are omitted from the filtered view.
 */
export function filterDomainsByDepth(
  domains: readonly TechnicalDomain[],
  depth: DepthFilter,
): TechnicalDomain[] {
  if (depth === 'all') {
    return domains.map((domain) => ({ ...domain, items: [...domain.items] }));
  }

  return domains
    .map((domain) => ({
      ...domain,
      items: domain.items.filter((item) => item.depth === depth),
    }))
    .filter((domain) => domain.items.length > 0);
}

/**
 * Count capabilities across all technical domains by depth level.
 */
export function countCapabilitiesByDepth(
  domains: readonly TechnicalDomain[],
): Record<DepthFilter, number> {
  const counts: Record<DepthFilter, number> = {
    all: 0,
    'hands-on': 0,
    researched: 0,
    conceptual: 0,
  };

  for (const domain of domains) {
    for (const item of domain.items) {
      counts.all += 1;
      counts[item.depth] += 1;
    }
  }

  return counts;
}

/**
 * Parse a Markdown file with simple YAML frontmatter into a typed JournalEntry.
 * Returns null if the entry is marked `draft: true` or lacks required fields.
 */
export function parseJournalMarkdown(slug: string, rawMarkdown: string): JournalEntry | null {
  const normalized = rawMarkdown.replace(/\r\n/g, '\n').trim();
  const frontmatterMatch = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!frontmatterMatch) {
    return null;
  }

  const [, rawMeta, body] = frontmatterMatch;
  const meta: Record<string, string> = {};

  for (const line of rawMeta.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const value = line
      .slice(colonIdx + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    if (key) {
      meta[key] = value;
    }
  }

  if (meta.draft === 'true') {
    return null;
  }

  if (!meta.title || !meta.date || !meta.category) {
    return null;
  }

  return {
    slug,
    title: meta.title,
    date: meta.date,
    category: meta.category as JournalCategory,
    summary: meta.summary ?? '',
    body: body.trim(),
  };
}

/**
 * Filter journal entries by category ('All' returns every published entry sorted newest-first).
 */
export function filterJournalEntries(
  entries: readonly JournalEntry[],
  category: 'All' | JournalCategory,
): JournalEntry[] {
  const filtered =
    category === 'All'
      ? [...entries]
      : entries.filter((entry) => entry.category === category);

  return filtered.sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Safely resolve a selected project by ID, falling back to the first project.
 */
export function resolveActiveProject(
  projects: readonly ProjectEntry[],
  selectedId: string,
): ProjectEntry {
  return projects.find((project) => project.id === selectedId) ?? projects[0];
}
