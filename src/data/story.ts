import type {
  StorySceneSpec,
  DimensionItem,
  LeadershipStage,
  TechDomain,
  FutureVector
} from './types'

/**
 * Astra Visual Story & Piecewise Scroll Pacing specification
 * Connects the 8 chapters across continuous 3D camera trajectories and atmosphere shifts.
 */
export const STORY_SCENES: StorySceneSpec[] = [
  {
    id: 'scene-01',
    index: '01',
    shortLabel: 'Intro',
    title: 'The Introduction',
    visualStory:
      'Deep obsidian void opens with a calibrated glass aperture framing Joshua’s portrait. Scrolling initiates a smooth forward camera glide into the digital environment.',
    websiteCopy:
      'JOSHUA OCHOLI — Technology. Leadership. Creativity. Building What’s Next.',
    scrollRangeLabel: '0% – 12% • Opening Hold & Push-In'
  },
  {
    id: 'scene-02',
    index: '02',
    shortLabel: 'Beyond',
    title: 'Beyond the Code',
    visualStory:
      'A 7-node orbital constellation shifts focus across interconnected disciplines as the visitor scrolls or selects each dimension.',
    websiteCopy:
      'Software engineering, AI, entrepreneurship, music production, creative experimentation, and cybersecurity.',
    scrollRangeLabel: '12% – 25% • Constellation Focus'
  },
  {
    id: 'scene-03',
    index: '03',
    shortLabel: 'Builder',
    title: 'The Builder',
    visualStory:
      'GSAP ScrollTrigger pins the desktop exhibition stage and scrubs a horizontal showcase across verified products, reflowing vertically on mobile.',
    websiteCopy:
      'ThriftLink, EduPulse LMS, Delverse Technologies, AI Vocal Studio, Blockchain Voting Platform, and production builds.',
    scrollRangeLabel: '25% – 52% • Pinned Horizontal Gallery'
  },
  {
    id: 'scene-04',
    index: '04',
    shortLabel: 'Leader',
    title: 'Leadership & Entrepreneurship',
    visualStory:
      'Architectural wireframe monoliths assemble alongside Joshua’s Delverse CTO portrait, tracing how raw ideas become durable systems.',
    websiteCopy:
      'CTO & Lead Frontend Developer at Delverse Technologies; Founder & Lead Engineer at ThriftLink.',
    scrollRangeLabel: '52% – 64% • Blueprint Assembly'
  },
  {
    id: 'scene-05',
    index: '05',
    shortLabel: 'Stack',
    title: 'The Technologist',
    visualStory:
      'Camera rotates into an ordered spatial telemetry plane where visitors inspect technical layers and real-world engineering workflows.',
    websiteCopy:
      'React, Next.js, TypeScript, JavaScript, Tailwind CSS, Supabase, PostgreSQL, Node.js, and API integration.',
    scrollRangeLabel: '64% – 75% • Spatial Matrix'
  },
  {
    id: 'scene-06',
    index: '06',
    shortLabel: 'Studio',
    title: 'The Creative Side',
    visualStory:
      'Atmosphere shifts from cool titanium into warm copper and studio amber with a Web Audio API sound-reactive frequency sculpture.',
    websiteCopy:
      'Munchild (badboi Abaga) — FL Studio, BandLab, vocal layering, sound design, and AI-assisted audio.',
    scrollRangeLabel: '75% – 88% • Studio Atmosphere Shift'
  },
  {
    id: 'scene-07',
    index: '07',
    shortLabel: 'Ahead',
    title: 'The Journey Ahead',
    visualStory:
      'Warm lighting recedes into calm vector horizons pointing toward ongoing exploration across emerging technologies.',
    websiteCopy:
      'Exploring artificial intelligence, cybersecurity, automation, digital products, and creative engineering.',
    scrollRangeLabel: '88% – 94% • Horizon Glide'
  },
  {
    id: 'scene-08',
    index: '08',
    shortLabel: 'Connect',
    title: "Let's Connect",
    visualStory:
      'The 3D space settles into deliberate stillness with clean negative space around direct contact actions.',
    websiteCopy: 'Have Something Interesting in Mind? Let’s build something meaningful.',
    scrollRangeLabel: '94% – 100% • Resolution Hold'
  }
]

export const BEYOND_DIMENSIONS: DimensionItem[] = [
  {
    id: 'engineering',
    index: '01',
    title: 'Software Engineering',
    subtitle: 'Resilient systems from interface to persistence',
    narrative:
      'Architecting component systems, type-safe APIs, and high-throughput web applications where performance budgets and maintainability are first-class constraints.',
    signal: 'React • Next.js • TypeScript • Node.js',
    anchors: ['Delverse Technologies', 'ThriftLink', 'EduPulse LMS']
  },
  {
    id: 'innovation',
    index: '02',
    title: 'Technology & Innovation',
    subtitle: 'Solving local friction with practical tools',
    narrative:
      'Looking past hype cycles toward software that solves concrete problems — from verified peer-to-peer commerce in Nigeria to transparent digital workflows.',
    signal: 'Product Strategy • Web Systems • Real-World UX',
    anchors: ['ThriftLink Discovery Wall', 'Verifiable Workflows']
  },
  {
    id: 'ai',
    index: '03',
    title: 'Artificial Intelligence',
    subtitle: 'Natural-language interfaces and intelligent workflows',
    narrative:
      'Exploring how machine intelligence simplifies complex creative and operational interfaces — translating human intent directly into DSP and productivity tooling.',
    signal: 'AI-Assisted Audio • Applied Exploration',
    anchors: ['AI Vocal Studio', 'Workflow Automation']
  },
  {
    id: 'entrepreneurship',
    index: '04',
    title: 'Entrepreneurship',
    subtitle: 'Taking ideas from whiteboards to live users',
    narrative:
      'Thinking beyond tickets and pull requests: validating user trust problems, scoping lean MVPs, and owning product outcomes from conception to production.',
    signal: 'Founder Mindset • Product Execution',
    anchors: ['Founder, ThriftLink', 'CTO, Delverse Tech']
  },
  {
    id: 'music',
    index: '05',
    title: 'Music & Audio Production',
    subtitle: 'Crafting emotion through sound as Munchild',
    narrative:
      'Writing, recording, layering vocals, and shaping sonic textures across Afrobeats, alternative, and electronic instrumentation — treating studio craft with the same precision as code.',
    signal: 'FL Studio • BandLab • Vocal Layering',
    anchors: ['Munchild / badboi Abaga', 'Original Releases']
  },
  {
    id: 'experimentation',
    index: '06',
    title: 'Creative Experimentation',
    subtitle: 'Interactive web visuals, motion, and sonic prototypes',
    narrative:
      'Testing Web Audio nodes, 3D spatial interfaces, visual art direction, and expressive storytelling that bridge technical discipline with artistic taste.',
    signal: 'WebGL • Web Audio API • Motion Craft',
    anchors: ['Interactive Lab', 'Visual Direction']
  },
  {
    id: 'cybersecurity',
    index: '07',
    title: 'Cybersecurity',
    subtitle: 'Security-first thinking rooted in formal study',
    narrative:
      'Grounded in a B.Tech in Cybersecurity Science (FUT Minna), bringing threat awareness, Row Level Security discipline, and verifiable integrity into modern web products.',
    signal: 'B.Tech Cybersecurity Science • RLS • Auditability',
    anchors: ['FUT Minna 2025', 'EduPulse RLS', 'Blockchain Voting']
  }
]

export const LEADERSHIP_STAGES: LeadershipStage[] = [
  {
    phase: '01 / Problem Framing',
    title: 'Identify Real Friction Before Writing Code',
    detail:
      'Every product begins by mapping user trust gaps and business constraints — whether helping thrift buyers trust independent vendors on ThriftLink or structuring clear LMS boundaries in EduPulse.'
  },
  {
    phase: '02 / Technical Architecture',
    title: 'Design Clean, Maintainable Foundations',
    detail:
      'Establishing strict TypeScript contracts, token-based UI architecture, and security-aware data models so teams can iterate confidently without fragile rewrites.'
  },
  {
    phase: '03 / Team Collaboration & Delivery',
    title: 'Align Engineering With Product Outcomes',
    detail:
      'Coordinating frontend standards, code quality, and delivery execution across client and internal builds at Delverse Technologies Limited.'
  },
  {
    phase: '04 / Continuous Evolution',
    title: 'Ship, Measure, and Refine',
    detail:
      'Treating launch as step one — improving performance budgets, accessibility, and real-world usability based on live product behavior.'
  }
]

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: 'interface',
    index: '01',
    label: 'Interface & Motion Engineering',
    summary:
      'Component systems, responsive architecture, and hardware-accelerated motion built with strict type safety and WCAG awareness.',
    stack: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vue.js', 'Framer Motion'],
    practiceNote:
      'Strong focus on clean state boundaries, predictable rendering, and smooth responsiveness across desktop and mobile.'
  },
  {
    id: 'backend',
    index: '02',
    label: 'Backend, Data & API Integration',
    summary:
      'Connecting client applications cleanly to relational databases, real-time messaging, and REST/API ecosystems.',
    stack: ['Node.js', 'Express', 'Supabase', 'PostgreSQL', 'API Integration', 'Socket.IO'],
    practiceNote:
      'Designing type-safe schemas, Row Level Security policies, and resilient client-server synchronization.'
  },
  {
    id: 'security',
    index: '03',
    label: 'Security & Systems Discipline',
    summary:
      'Formal training in Cybersecurity Science applied directly to authentication flows, access policies, and verifiable workflows.',
    stack: ['Cybersecurity Science', 'Supabase RLS', 'Zod Validation', 'Service Workers', 'Vitest'],
    practiceNote:
      'Grounded in B.Tech Cybersecurity Science (Federal University of Technology, Minna).'
  },
  {
    id: 'creative-tech',
    index: '04',
    label: 'Creative & Audio Technology',
    summary:
      'Extending web browsers beyond static pages into real-time Web Audio DSP, spatial 3D scenes, and expressive tools.',
    stack: ['Web Audio API', 'Three.js / R3F', 'GSAP ScrollTrigger', 'Python'],
    practiceNote:
      'Bridging music production instincts with real-time audio visualization and interactive storytelling.'
  }
]

export const CREATIVE_PROFILE = {
  aliases: ['Munchild', 'badboi Abaga'],
  dawTools: ['FL Studio', 'BandLab'],
  disciplines: [
    'Vocal Production',
    'Audio Engineering',
    'Vocal Layering',
    'Sound Design',
    'Music Creation',
    'AI-Assisted Audio Workflows'
  ],
  narrative:
    'Outside software architecture, music is where emotion, rhythm, and technical obsession meet. Creating under the identity Munchild (also known as badboi Abaga), I use FL Studio and BandLab to experiment with vocal layering, sonic texture, sound design, and AI-assisted audio workflows.',
  bridgeNote:
    'That dual life directly shapes my engineering work — inspiring projects like AI Vocal Studio and sharpening how I think about timing, pacing, and atmosphere in digital experiences.'
}

export const FUTURE_VECTORS: FutureVector[] = [
  {
    id: 'ai-systems',
    index: '01',
    area: 'Artificial Intelligence',
    question: 'How can AI feel like an intuitive collaborator rather than a noisy widget?',
    direction:
      'Exploring applied AI interfaces, natural-language creative tools, and practical developer/audio workflows.',
    grounding: 'Active curiosity building on AI Vocal Studio'
  },
  {
    id: 'cybersecurity',
    index: '02',
    area: 'Cybersecurity',
    question: 'How do we bake security guarantees directly into fast product UX?',
    direction:
      'Deepening practical application of network defense principles, secure auth models, and verifiable data integrity.',
    grounding: 'Rooted in B.Tech Cybersecurity Science'
  },
  {
    id: 'automation',
    index: '03',
    area: 'Automation',
    question: 'Where can repetitive operational friction quietly disappear?',
    direction:
      'Exploring Python scripting, automated quality verification, and structured workflow pipelines.',
    grounding: 'Ongoing engineering R&D'
  },
  {
    id: 'future-products',
    index: '04',
    area: 'Digital Products & Creative Engineering',
    question: 'What happens when product engineering carries the craft of interactive art?',
    direction:
      'Continuing to explore spatial web graphics, audio-visual systems, and human-centered software products.',
    grounding: 'Evolving across Delverse Tech & independent builds'
  }
]
