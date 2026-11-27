import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  TECHNICAL_DOMAINS,
  EXPERIENCE_ENTRIES,
  LEADERSHIP_ENTRIES,
  ORG_LOGOS,
  SITE_PROFILE,
} from '../data/siteContent';
import {
  countCapabilitiesByDepth,
  filterDomainsByDepth,
  filterJournalEntries,
  parseJournalMarkdown,
  resolveActiveProject,
} from './contentFilters';

test('observability domain includes ELK stack and never lists Loki', () => {
  const obs = TECHNICAL_DOMAINS.find((d) => d.id === 'observability');
  assert.ok(obs, 'Observability domain must exist');
  const joined = obs.items.map((i) => i.name.toLowerCase()).join(' ');
  assert.ok(joined.includes('elasticsearch'));
  assert.ok(joined.includes('logstash'));
  assert.ok(joined.includes('kibana'));
  assert.ok(joined.includes('prometheus'));
  assert.ok(joined.includes('grafana'));
  assert.equal(joined.includes('loki'), false, 'Loki must never be listed in Observability');
});

test('additional technical skills from Part 3A are present', () => {
  const allSkills = TECHNICAL_DOMAINS.flatMap((d) => d.items.map((i) => i.name));
  assert.ok(allSkills.some((s) => s.includes('Proxmox')));
  assert.ok(allSkills.some((s) => s.includes('pfSense')));
  assert.ok(allSkills.some((s) => s.includes('GitLab CI/CD')));
});

test('filterDomainsByDepth filters accurately and counts match totals', () => {
  const counts = countCapabilitiesByDepth(TECHNICAL_DOMAINS);
  assert.equal(counts.all, counts['hands-on'] + counts.researched + counts.conceptual);

  const handsOnDomains = filterDomainsByDepth(TECHNICAL_DOMAINS, 'hands-on');
  const handsOnCount = handsOnDomains.reduce((sum, d) => sum + d.items.length, 0);
  assert.equal(handsOnCount, counts['hands-on']);

  const researchedDomains = filterDomainsByDepth(TECHNICAL_DOMAINS, 'researched');
  for (const domain of researchedDomains) {
    for (const item of domain.items) {
      assert.equal(item.depth, 'researched');
    }
  }
});

test('selected work remains abstract without org names or exact implementation leaks', () => {
  const allProjectText = PROJECTS.map((p) => `${p.title} ${p.signal} ${p.summary}`).join(' ').toLowerCase();
  assert.equal(allProjectText.includes('gurzu'), false);
  assert.equal(allProjectText.includes('xrandr'), false);
  assert.equal(allProjectText.includes('raspberry pi'), false);
  assert.equal(allProjectText.includes('sqlite'), false);
  assert.equal(allProjectText.includes('alpine.js'), false);
  assert.equal(allProjectText.includes('baserow'), false);

  const resolved = resolveActiveProject(PROJECTS, 'venue-operations-platform');
  assert.equal(resolved.id, 'venue-operations-platform');

  const fallback = resolveActiveProject(PROJECTS, 'non-existent-id');
  assert.equal(fallback.id, PROJECTS[0].id);
});

test('leadership omits uncertain 3000+ figure and contact details are wired', () => {
  const nextEntry = LEADERSHIP_ENTRIES.find((e) => e.id === 'next-ncit');
  assert.ok(nextEntry);
  assert.equal(nextEntry.summary.includes('3,000'), false);
  assert.equal(nextEntry.summary.includes('3000'), false);

  assert.equal(SITE_PROFILE.contact.email, 'atulkayastha1@gmail.com');
  assert.equal(SITE_PROFILE.contact.whatsapp.href, 'https://wa.me/9779824105411');
  assert.equal(SITE_PROFILE.contact.linkedin.href, 'https://www.linkedin.com/in/atulkayastha');
});

test('parseJournalMarkdown extracts frontmatter and ignores drafts', () => {
  const published = parseJournalMarkdown(
    'epoxy-vip-notes',
    `---
title: "Virtual IP Routing Notes in OpenStack Epoxy"
date: "2026-11-20"
category: "OpenStack"
summary: "Notes on keeping VIP failover clean across controller nodes."
---

Body paragraph here.`,
  );

  assert.ok(published);
  assert.equal(published.slug, 'epoxy-vip-notes');
  assert.equal(published.category, 'OpenStack');
  assert.equal(published.body, 'Body paragraph here.');

  const draft = parseJournalMarkdown(
    'wip-note',
    `---
title: "Draft Note"
date: "2026-11-26"
category: "Linux"
draft: true
---
Unfinished draft.`,
  );
  assert.equal(draft, null);
});

test('filterJournalEntries filters by category and sorts newest first', () => {
  const sample = [
    {
      slug: 'older',
      title: 'Older Linux Note',
      date: '2026-01-10',
      category: 'Linux' as const,
      summary: 'Old',
      body: 'Old',
    },
    {
      slug: 'newer',
      title: 'Newer Linux Note',
      date: '2026-09-12',
      category: 'Linux' as const,
      summary: 'New',
      body: 'New',
    },
    {
      slug: 'net',
      title: 'VLAN Note',
      date: '2026-05-01',
      category: 'Networking' as const,
      summary: 'Net',
      body: 'Net',
    },
  ];

  const all = filterJournalEntries(sample, 'All');
  assert.deepEqual(
    all.map((e) => e.slug),
    ['newer', 'net', 'older'],
  );

  const linuxOnly = filterJournalEntries(sample, 'Linux');
  assert.deepEqual(
    linuxOnly.map((e) => e.slug),
    ['newer', 'older'],
  );
});

test('all required experience, leadership, and local organization logos are present', () => {
  const orgs = EXPERIENCE_ENTRIES.map((e) => e.organization);
  assert.ok(orgs.some((o) => o.includes('Canonical')));
  assert.ok(orgs.some((o) => o.includes('NepalCloud')));
  assert.ok(orgs.includes('Canopyˣ'));
  assert.equal(orgs.some((o) => o.toLowerCase().includes('mandap events')), false);
  assert.ok(orgs.some((o) => o.includes('Gurzu')));
  assert.ok(orgs.some((o) => o.includes('Star Hospital')));

  const allDomainText = TECHNICAL_DOMAINS.flatMap((d) => d.items.map((i) => i.name))
    .join(' ')
    .toLowerCase();
  assert.equal(allDomainText.includes('terraform'), false);
  assert.equal(allDomainText.includes('idrac'), false);
  assert.equal(allDomainText.includes('cimc'), false);

  assert.equal(LEADERSHIP_ENTRIES.length, 2);
  assert.equal(ORG_LOGOS.length, 5);
  for (const logo of ORG_LOGOS) {
    assert.ok(logo.src.startsWith('/logos/'), `Logo ${logo.id} must be stored locally under /logos/`);
  }
});
