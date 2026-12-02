import type { ExperienceItem, EducationItem } from './types'

export const experience: ExperienceItem[] = [
  {
    id: 'delverse-technologies',
    company: 'Delverse Technologies Limited',
    role: 'CTO & Lead Frontend Developer',
    period: 'September 2025 – Present',
    location: 'Abuja, Nigeria',
    url: 'https://www.delversetech.com/',
    description:
      'Directing technical architecture and leading frontend engineering across client and internal software products. Establishing scalable patterns with React, Next.js, and TypeScript while coordinating engineering execution and delivery quality.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
    current: true
  },
  {
    id: 'thriftlink',
    company: 'ThriftLink',
    role: 'Founder & Lead Engineer',
    period: '2025 – Present',
    location: 'Abuja, Nigeria',
    url: 'https://www.thriftlink.com.ng',
    description:
      'Founded and engineered a discovery platform connecting verified thrift vendors with buyers across Nigeria. Owning end-to-end product direction, system design, vendor verification flows, and mobile-first interface architecture.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Socket.IO'],
    current: true
  }
]

export const education: EducationItem[] = [
  {
    id: 'fut-minna',
    institution: 'Federal University of Technology, Minna',
    degree: 'B.Tech',
    field: 'Cybersecurity Science',
    year: '2025',
    location: 'Minna, Nigeria'
  }
]
