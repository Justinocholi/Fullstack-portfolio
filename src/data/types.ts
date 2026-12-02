export interface Project {
  id: string
  title: string
  slug: string
  description: string
  summary?: string
  image?: string
  imageAlt?: string
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
  highlight?: boolean
  technologies: string[]
  category: string
  role?: string
  year?: string
  challenge?: string
  solution?: string
  architecture?: string
  contribution?: string
  status?: string
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string
  technologies: string[]
  current?: boolean
  url?: string
}

export interface EducationItem {
  id: string
  institution: string
  degree: string
  field: string
  year: string
  location?: string
}

export interface ProfileData {
  name: string
  role: string
  positioning: string[]
  statement: string
  tagline: string
  location: string
  availability: string
  bioShort: string
  whoIAm: string
  avatarUrl: string
  heroPhotoUrl: string
  leadershipPhotoUrl: string
  altPhotoUrl: string
  skills: {
    frontend: string[]
    backend: string[]
    database: string[]
    other: string[]
  }
  education: EducationItem
  contact: {
    email: string
    whatsapp: string
    github: string
    linkedin: string
    twitter: string
    instagram: string
    youtube: string
  }
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  deliverables: string[]
}

export interface NowData {
  updatedAt: string
  currentFocus: string[]
  readingOrExploring: string[]
  location: string
  status: string
}

export interface NavItem {
  label: string
  path: string
}

export interface AudioTrack {
  title: string
  artist: string
  url: string
  duration: number
  cover?: string
  note?: string
}

export interface YouTubeVideo {
  title: string
  videoId: string
  description: string
}

export interface YouTubePlaylist {
  title: string
  playlistId: string
  videoId: string
  description: string
}

export interface SocialPost {
  platform: 'instagram' | 'linkedin' | 'twitter'
  postId: string
  caption: string
  image: string
  likes: number
  comments: number
  url: string
}

export interface StorySceneSpec {
  id: string
  index: string
  shortLabel: string
  title: string
  visualStory: string
  websiteCopy: string
  scrollRangeLabel: string
}

export interface DimensionItem {
  id: string
  index: string
  title: string
  subtitle: string
  narrative: string
  signal: string
  anchors: string[]
}

export interface LeadershipStage {
  phase: string
  title: string
  detail: string
}

export interface TechDomain {
  id: string
  index: string
  label: string
  summary: string
  stack: string[]
  practiceNote: string
}

export interface FutureVector {
  id: string
  index: string
  area: string
  question: string
  direction: string
  grounding: string
}
