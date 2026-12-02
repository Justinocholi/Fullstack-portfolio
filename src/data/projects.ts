import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'thriftlink',
    title: 'ThriftLink',
    slug: 'thriftlink',
    category: 'Product & Marketplace',
    role: 'Founder & Lead Engineer',
    year: '2025',
    status: 'Live Platform',
    featured: true,
    highlight: true,
    liveUrl: 'https://www.thriftlink.com.ng',
    githubUrl: 'https://github.com/Justinocholi/ThriftLink_Marketplace',
    image: '/work/thriftlink.webp',
    imageAlt: 'ThriftLink marketplace discovery wall and verified vendor interface',
    description:
      'A centralized discovery marketplace connecting independent thrift vendors with shoppers looking to browse verified drops and connect directly.',
    summary:
      'Centralized discovery marketplace connecting verified thrift vendors with buyers.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Socket.IO'],
    challenge:
      'Independent thrift vendors selling through social feeds face fragmented discovery, low trust, and unverified customer inquiries.',
    contribution:
      'Conceived the product, designed the verification and wall discovery workflow, and engineered the client and marketplace experience.',
    solution:
      'Built a fast, mobile-first vendor discovery wall with category filtering, vendor verification tiers, and direct WhatsApp connection flows.',
    architecture:
      'Component-driven React frontend paired with PostgreSQL persistence, real-time Socket.IO messaging hooks, and Capacitor mobile readiness.'
  },
  {
    id: 'edupulse',
    title: 'EduPulse LMS',
    slug: 'edupulse',
    category: 'EdTech & Full-Stack Systems',
    role: 'Software Architect & Full-Stack Engineer',
    year: '2025',
    status: 'Open Source Repository',
    featured: true,
    highlight: true,
    githubUrl: 'https://github.com/Justinocholi/edupulse-lms',
    image: '/work/edupulse-blueprint.svg',
    imageAlt: 'EduPulse LMS Next.js and Supabase Row Level Security architecture schematic',
    description:
      'An enterprise Learning Management System engineered for structured technical curriculums, live cohort tracking, distraction-free lessons, and server-evaluated assessments.',
    summary:
      'Full-stack LMS built with Next.js 14 App Router, TypeScript, and Supabase Row Level Security.',
    technologies: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Recharts'],
    challenge:
      'Online learning platforms often bloat the reading experience while leaving role boundaries, assessment grading, and credential verification loosely enforced.',
    contribution:
      'Architected the end-to-end Next.js App Router codebase, Supabase RLS security schema, student/admin workflows, and Vitest core suite.',
    solution:
      'Engineered isolated Student and Administrator workspaces with a distraction-free lesson player, Zod-validated curriculum builder, server-graded exams, and cryptographic certificate verification.',
    architecture:
      'Next.js 14 App Router, Supabase SSR & PostgreSQL with RLS policies, React Hook Form + Zod validation, Recharts telemetry, and Vitest business logic tests.'
  },
  {
    id: 'delverse-tech',
    title: 'Delverse Technologies',
    slug: 'delverse-tech',
    category: 'Company & Engineering',
    role: 'CTO & Lead Frontend Developer',
    year: '2025',
    status: 'Live Platform',
    featured: true,
    highlight: true,
    liveUrl: 'https://www.delversetech.com/',
    githubUrl: 'https://github.com/Justinocholi/Delverse-Tech',
    image: '/work/delverse-tech.webp',
    imageAlt: 'Delverse Technologies Limited official platform interface',
    description:
      'Official digital headquarters for Delverse Technologies Limited, presenting custom software engineering, consulting, and digital product delivery.',
    summary:
      'Official company presence for Delverse Technologies Limited.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    challenge:
      'Positioning a growing software engineering and technology consultancy with clarity, speed, and international engineering credibility.',
    contribution:
      'Led frontend architecture, responsive interface design, and technical leadership across service and case-study showcases.',
    solution:
      'Delivered a modular, high-contrast web presence featuring structured client sector case studies, fast asset delivery, and accessible interactions.',
    architecture:
      'Modular React and TypeScript component system tuned for clean typography, fast first paint, and responsive multi-sector case navigation.'
  },
  {
    id: 'ai-vocal-studio',
    title: 'AI Vocal Studio',
    slug: 'ai-vocal-studio',
    category: 'Audio & Creative AI',
    role: 'Frontend & Audio Engineer',
    year: '2024',
    status: 'Live Demo',
    featured: true,
    liveUrl: 'https://ai-vocal-studio-kappa.vercel.app/',
    githubUrl: 'https://github.com/Justinocholi/AI-Vocal-Studio',
    image: '/work/ai-vocal-studio.webp',
    imageAlt: 'AI Vocal Studio natural-language vocal mixing interface',
    description:
      'Browser-based vocal processing studio pairing natural-language mixing intent with real-time Web Audio API DSP and instant A/B waveform comparison.',
    summary:
      'Browser vocal mixing and DSP studio bridging music production and web engineering.',
    technologies: ['React', 'TypeScript', 'Web Audio API', 'Vercel'],
    challenge:
      'Complex EQ, compression, and vocal chain controls overwhelm artists who just want to describe how a vocal should feel, without blocking the browser UI thread.',
    contribution:
      'Built the Web Audio DSP chain interface, real-time A/B switching workflow, and responsive audio file dropzone.',
    solution:
      'Decoupled Web Audio API processing nodes from reactive UI controls so vocal enhancement previews stay responsive in the browser.',
    architecture:
      'React + TypeScript interface orchestrating Web Audio API filter, dynamics, and waveform analysis nodes.'
  },
  {
    id: 'blockchain-voting-platform',
    title: 'Blockchain Voting Platform',
    slug: 'blockchain-voting-platform',
    category: 'Security & Web3',
    role: 'Software Engineer',
    year: '2024',
    status: 'Live Demo',
    featured: true,
    liveUrl: 'https://blockchain-voting-platform.vercel.app/',
    githubUrl: 'https://github.com/Justinocholi/Blockchain-voting-platform',
    image: '/work/blockchain-voting.webp',
    imageAlt: 'NaijaVote decentralized verifiable voting interface',
    description:
      'Verifiable voting design study and prototype pairing human-readable ballot verification with tamper-evident ledger recording and live receipt checks.',
    summary:
      'Transparent ballot verification interface combining security rigor with accessible UX.',
    technologies: ['React', 'TypeScript', 'Smart Contracts', 'Web3'],
    challenge:
      'Making cryptographic ballot auditability and tamper-evident workflows approachable for everyday voters.',
    contribution:
      'Designed and built the state-driven accreditation, voting, and receipt verification prototype.',
    solution:
      'Separated accreditation, ballot marking, and public bulletin-board verification into clear, auditable steps with instant cryptographic feedback.'
  },
  {
    id: 'taskflow-nova',
    title: 'TaskFlow Nova',
    slug: 'taskflow-nova',
    category: 'Productivity',
    role: 'Frontend Developer',
    year: '2024',
    status: 'Live Demo',
    featured: false,
    liveUrl: 'https://taskflow-nova.vercel.app/',
    githubUrl: 'https://github.com/justinocholi/taskflow-nova',
    image: '/work/taskflow-nova.webp',
    imageAlt: 'TaskFlow Nova workspace and sprint management interface',
    description:
      'Task management application featuring optimistic UI updates, drag-and-drop organization, and clean workspace state management.',
    summary:
      'Optimistic task workspace with drag-and-drop flows and Supabase backend.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    challenge:
      'Eliminating perceived latency in collaborative sprint boards during rapid task state changes.',
    contribution:
      'Engineered the drag-and-drop board, workspace filtering, and optimistic UI update layer.',
    solution:
      'Paired clean local optimistic state with Supabase persistence for immediate task manipulation.'
  },
  {
    id: 'insightly-analytics',
    title: 'Insightly Analytics Nova',
    slug: 'insightly-analytics',
    category: 'Data Visualization',
    role: 'Frontend Developer',
    year: '2024',
    status: 'Live Demo',
    featured: false,
    liveUrl: 'https://insightly-analytics-nova.vercel.app/',
    githubUrl: 'https://github.com/justinocholi/insightly-analytics',
    image: '/work/insightly-analytics.webp',
    imageAlt: 'Insightly Analytics multi-chart financial and user telemetry dashboard',
    description:
      'Analytics interface with interactive data visualizations, date-range and regional filtering, and responsive metric summaries.',
    summary:
      'Interactive multi-chart analytics dashboard built with D3.js and Recharts.',
    technologies: ['React', 'TypeScript', 'D3.js', 'Recharts'],
    challenge:
      'Presenting multi-dimensional time-series, regional sales, and activity heatmaps clearly across desktop and smaller viewports.',
    contribution:
      'Implemented interactive chart compositions, filter controls, and responsive dashboard grid layouts.',
    solution:
      'Combined D3 scales and Recharts components with synchronized date-range and region filter state.'
  },
  {
    id: 'nova-news-app',
    title: 'Nova News App',
    slug: 'nova-news-app',
    category: 'News & Media',
    role: 'Frontend Developer',
    year: '2024',
    status: 'Live Demo',
    featured: false,
    liveUrl: 'https://nova-newsapp-gamma.vercel.app/',
    githubUrl: 'https://github.com/justinocholi/nova-newsapp',
    image: '/work/nova-news.webp',
    imageAlt: 'Nova News aggregation and offline reading interface',
    description:
      'News aggregation application featuring category filtering, offline service worker caching, and an uncluttered reading experience.',
    summary:
      'Fast category-driven news reader with offline service worker caching.',
    technologies: ['React', 'TypeScript', 'Service Workers'],
    challenge:
      'Keeping editorial reading fast and resilient across unreliable network connections.',
    contribution:
      'Built category filtering, search workflows, and service worker caching layers.',
    solution:
      'Implemented progressive caching via Service Workers alongside a typography-first article feed.'
  }
]
