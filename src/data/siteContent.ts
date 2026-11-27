export type TechDepth = 'hands-on' | 'researched' | 'conceptual';

export interface TechCapability {
  name: string;
  depth: TechDepth;
}

export interface TechnicalDomain {
  id: string;
  title: string;
  focus: string;
  items: TechCapability[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  teaser: string;
  details: string[];
  link?: { label: string; href: string };
}

export interface LeadershipEntry {
  id: string;
  organization: string;
  role: string;
  timeframe: string;
  summary: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  signal: string;
  summary: string;
  link?: { label: string; href: string };
}

export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  category: JournalCategory;
  summary: string;
  body: string;
}

export type JournalCategory =
  | 'Linux'
  | 'OpenStack'
  | 'Kubernetes'
  | 'Networking'
  | 'Cloud Infrastructure'
  | 'Automation'
  | 'Observability'
  | 'Experiments'
  | 'Personal Notes';

export interface PhotoSlot {
  id: string;
  imageSrc?: string;
  caption?: string;
}

export interface OrgLogo {
  id: string;
  name: string;
  src: string;
  heightClass: string;
  wordmarkLabel?: string;
}

export const ORG_LOGOS: OrgLogo[] = [
  {
    id: 'canonical',
    name: 'Canonical',
    src: '/logos/canonical.svg',
    heightClass: 'h-[23px] sm:h-[25px]',
  },
  {
    id: 'canopyx',
    name: 'Canopyˣ',
    src: '/logos/canopyx.svg',
    heightClass: 'h-[30px] sm:h-[33px]',
  },
  {
    id: 'nepalcloud',
    name: 'NepalCloud',
    src: '/logos/nepalcloud.png',
    heightClass: 'h-[26px] sm:h-[28px]',
  },
  {
    id: 'gurzu',
    name: 'Gurzu Inc.',
    src: '/logos/gurzu.png',
    heightClass: 'h-[25px] w-[25px] sm:h-[27px] sm:w-[27px]',
    wordmarkLabel: 'Gurzu',
  },
  {
    id: 'star-hospital',
    name: 'Star Hospital Ltd.',
    src: '/logos/star-hospital.png',
    heightClass: 'h-[31px] sm:h-[34px]',
  },
];

export const SITE_PROFILE = {
  name: 'Atul Kayastha',
  domain: 'atulkayastha.com.np',
  location: 'Nepal',
  openingHeadline: 'Bring me the tangled problem. I will help you find the way through.',
  introParagraphs: [
    "I'm Atul Kayastha—a problem solver who has been the person people call for tech support since a young age. Today I work as a Cloud Support Engineer at Canonical, diagnosing complex Linux, private cloud, and open-source infrastructure escalations where clear root cause analysis matters most.",
    'Previously, I spent roughly three years remotely at NepalCloud operating Linux and OpenStack IaaS environments and leading technical R&D, after moving up through infrastructure engineering at Gurzu and IT supervision at Star Hospital. Alongside that, I co-founded Canopyˣ to help teams think clearly about server and network architecture.',
    'Whether you are running critical systems, hiring for resilient engineering teams, or stuck on a stubborn technical puzzle—I keep this page intentionally concise. Reach out and let us talk through what you are trying to solve.',
  ],
  beyondHeadline: 'Not everything needs to run in a terminal.',
  beyondParagraphs: [
    'Away from infrastructure, I spend time hiking, travelling to unfamiliar places, and paying attention to how different cultures live and work. Photography gives me a quiet excuse to slow down and notice light, places, and small ordinary details.',
    'I also enjoy reading philosophy, occasionally getting lost in existential questions with no neat root cause, and tinkering with small side ideas outside work simply to see where they go.',
  ],
  languages: [
    { name: 'Nepali', proficiency: 'native' },
    { name: 'English', proficiency: 'fluent' },
    { name: 'Hindi', proficiency: 'fluent' },
  ],
  contact: {
    email: 'atulkayastha1@gmail.com',
    whatsapp: {
      label: 'WhatsApp (+977 982-4105411)',
      href: 'https://wa.me/9779824105411',
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/atulkayastha',
    },
    github: {
      label: 'GitHub',
      href: 'https://github.com/Meowniak',
    },
    canopyx: {
      label: 'Canopyˣ',
      href: 'https://canopyx.mandap.com.np/',
    },
  },
} as const;

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Selected', href: '#projects' },
  { label: 'Domains', href: '#domains' },
  { label: 'Notes', href: '#notes' },
] as const;

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'canonical',
    organization: 'Canonical',
    role: 'Cloud Support Engineer',
    period: 'Present',
    teaser:
      'Owning complex Linux and open-source cloud escalations—isolating root causes and restoring stability for enterprise environments.',
    details: [
      'Investigating multi-layered failures across Linux systems, networking, storage, and open-source cloud stacks under real operational expectations.',
      'Partnering directly with customers and engineering peers to turn ambiguous incidents into clear root cause analysis and lasting resolutions.',
    ],
  },
  {
    id: 'canopyx',
    organization: 'Canopyˣ',
    role: 'Co-founder',
    period: 'Early-stage',
    teaser:
      'Translating business constraints into resilient, maintainable server, network, and cloud architecture.',
    details: [
      'Advising on infrastructure planning, capacity trade-offs, and network design without unnecessary complexity.',
      'Built on candid technical guidance and practical reliability rather than over-engineered pitches.',
    ],
    link: {
      label: 'canopyx.mandap.com.np',
      href: 'https://canopyx.mandap.com.np/',
    },
  },
  {
    id: 'nepalcloud',
    organization: 'NepalCloud',
    role: 'Cloud & Linux Infrastructure',
    period: '~3 years · Remote',
    teaser:
      'Operated Linux and OpenStack IaaS infrastructure remotely while driving automation and cloud-native R&D.',
    details: [
      'Maintained production Linux systems, OpenStack private cloud services, virtualization, and configuration management across distributed remote operations.',
      'Led exploratory R&D into container orchestration, software-defined networking, and workflow automation to strengthen platform reliability.',
    ],
  },
  {
    id: 'gurzu',
    organization: 'Gurzu Inc.',
    role: 'Infrastructure Engineer',
    period: 'Sep 2022 – Mar 2023',
    teaser:
      'Promoted from IT Administration to run on-prem infrastructure, build internal tooling, and align IT priorities with leadership.',
    details: [
      'Administered on-premise servers and built internal operational tools that removed recurring friction for engineering and staff.',
      'Acted as the bridge between technical requirements and executive administration during infrastructure and budgeting decisions.',
    ],
  },
  {
    id: 'star-hospital',
    organization: 'Star Hospital Ltd.',
    role: 'IT Supervisor',
    period: 'Nov 2020 – Sep 2021',
    teaser:
      'Led the hospital IT team and stood up mission-critical field systems at Tribhuvan International Airport for COVID-19 testing.',
    details: [
      'Directed daily healthcare IT operations, team coordination, and rapid incident response in a zero-tolerance clinical setting.',
      'Deployed and supported high-throughput on-site IT infrastructure at TIA Airport during national COVID-19 screening operations.',
    ],
  },
];

export const LEADERSHIP_ENTRIES: LeadershipEntry[] = [
  {
    id: 'next-ncit',
    organization: 'NEXT (NCIT Expo on Technology)',
    role: 'Event Coordinator',
    timeframe: '2019',
    summary:
      'Coordinated the first three-day national technology expo at NCIT, delivered over six months by a core team of ten.',
  },
  {
    id: 'nosk',
    organization: 'NOSK (Nepal Open Source Klub)',
    role: 'Executive Manager',
    timeframe: 'Two years',
    summary:
      'Led Software Freedom Day for two consecutive years and helped grow Nepal’s local open-source student community.',
  },
];

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    id: 'linux-systems',
    title: 'Linux & Systems Engineering',
    focus: 'Root cause analysis, kernel-to-service diagnostics, and production stability.',
    items: [
      { name: 'Ubuntu & Debian Systems', depth: 'hands-on' },
      { name: 'Root Cause Analysis', depth: 'hands-on' },
      { name: 'Incident Triage & Escalation', depth: 'hands-on' },
      { name: 'Systemd & Storage Diagnostics', depth: 'hands-on' },
      { name: 'Bare-Metal & Out-of-Band Operations', depth: 'hands-on' },
    ],
  },
  {
    id: 'cloud-infrastructure',
    title: 'Private Cloud & Virtualization',
    focus: 'Resilient IaaS operations, cluster lifecycle, and multi-tenant isolation.',
    items: [
      { name: 'OpenStack IaaS', depth: 'hands-on' },
      { name: 'Kolla-Ansible', depth: 'hands-on' },
      { name: 'Proxmox VE', depth: 'hands-on' },
      { name: 'KVM Hypervisor Architecture', depth: 'hands-on' },
      { name: 'High Availability & Security Groups', depth: 'hands-on' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking & Edge Security',
    focus: 'Packet-path troubleshooting, overlay fabrics, and perimeter control.',
    items: [
      { name: 'Linux Network Stack', depth: 'hands-on' },
      { name: 'pfSense Routing & Firewalls', depth: 'hands-on' },
      { name: 'VLAN & VXLAN Segmentation', depth: 'hands-on' },
      { name: 'Cloud & Container Networking', depth: 'researched' },
      { name: 'Software-Defined Networking & Load Balancing', depth: 'conceptual' },
    ],
  },
  {
    id: 'containers-cloud-native',
    title: 'Containers & Cloud-Native',
    focus: 'Cluster operations, kernel datapaths, and multi-cluster topologies.',
    items: [
      { name: 'Kubernetes Operations', depth: 'hands-on' },
      { name: 'Cilium & eBPF Datapaths', depth: 'researched' },
      { name: 'LoxiLB Bare-Metal Load Balancing', depth: 'researched' },
      { name: 'Rancher & Gardener Control Planes', depth: 'researched' },
    ],
  },
  {
    id: 'automation-delivery',
    title: 'Automation & Delivery',
    focus: 'Eliminating operational toil through repeatable configuration and pipelines.',
    items: [
      { name: 'Ansible Configuration Management', depth: 'hands-on' },
      { name: 'GitLab CI/CD', depth: 'hands-on' },
      { name: 'Event-Driven Workflow Orchestration', depth: 'hands-on' },
      { name: 'Internal Operational Tooling', depth: 'hands-on' },
    ],
  },
  {
    id: 'observability',
    title: 'Observability & Reliability',
    focus: 'Telemetry, centralized log pipelines, and durable incident learnings.',
    items: [
      { name: 'Prometheus & Grafana', depth: 'hands-on' },
      { name: 'ELK Stack (Elasticsearch, Logstash, Kibana)', depth: 'hands-on' },
      { name: 'Post-Incident Analysis & Runbooks', depth: 'hands-on' },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'private-cloud-lab',
    title: 'Private Cloud & Failure Engineering Lab',
    signal: 'OpenStack · High Availability · Network Isolation',
    summary:
      'A multi-node private cloud environment kept intentionally close to bare metal—built to isolate control, compute, and storage failure domains, trace packet paths, and rehearse recovery under pressure.',
  },
  {
    id: 'field-hardware-diagnostics',
    title: 'Field Systems Troubleshooting & Upstream Fixes',
    signal: 'Edge Linux · Root Cause Analysis · Product Feedback',
    summary:
      'Stepping into live client rollouts to diagnose hardware and display anomalies that never surfaced in staging—stabilizing on-site deployments and turning field patches into permanent release fixes.',
  },
  {
    id: 'venue-operations-platform',
    title: 'Spatial Booking & Operations Workflow',
    signal: 'Full-Stack Delivery · Operational Waste Reduction · Change Adoption',
    summary:
      'Replaced phone-heavy venue coordination with an interactive spatial booking flow and internal kitchen routing—cutting manual friction and waste while guiding skeptical stakeholders through adoption.',
  },
  {
    id: 'event-driven-publishing',
    title: 'Stateful Content & Publishing Automation',
    signal: 'Workflow Orchestration · Deduplication · Reliability',
    summary:
      'Designed an unattended, stateful ingestion pipeline that deduplicates overlapping feeds, handles enrichment, and publishes cleanly across channels without repetitive manual intervention.',
  },
  {
    id: 'cloud-native-datapaths',
    title: 'Cloud-Native Datapath & Multi-Cluster Research',
    signal: 'Kubernetes · Kernel Networking · Bare-Metal Load Balancing',
    summary:
      'Ongoing architectural investigation into kernel-level container networking, bare-metal load balancing, and multi-cluster management outside managed hyperscaler abstractions.',
  },
  {
    id: 'independent-advisory',
    title: 'Pragmatic Infrastructure Advisory',
    signal: 'Architecture · Server & Network Design',
    summary:
      'Working with early-stage teams to plan clean server, network, and cloud foundations—trading hype for systems that stay understandable years later.',
    link: {
      label: 'Canopyˣ',
      href: 'https://canopyx.mandap.com.np/',
    },
  },
];

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Linux',
  'OpenStack',
  'Kubernetes',
  'Networking',
  'Cloud Infrastructure',
  'Automation',
  'Observability',
  'Experiments',
  'Personal Notes',
];

// Add local paths (e.g. '/photos/trail.webp') and captions whenever ready.
export const BEYOND_PHOTO_SLOTS: PhotoSlot[] = [];
