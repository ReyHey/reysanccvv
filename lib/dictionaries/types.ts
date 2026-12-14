export type ProjectId = 'portfolio' | 'milos' | 'mandelbrot' | 'wowNames'

export interface TimelineItem {
  title: string
  company?: string
  location?: string
  period: string
  description: string[]
}

export interface TimelineSection {
  title: string
  items: TimelineItem[]
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface ProjectText {
  title: string
  description: string
  /** One concrete result or challenge from the project. */
  highlight: string
  /** The author's own role, for team projects. */
  role?: string
}

export interface Dictionary {
  meta: {
    title: string
    description: string
    jobTitle: string
    ogImageAlt: string
  }
  nav: {
    home: string
    cv: string
    contact: string
    factOfTheDay: string
    languageToggleLabel: string
    languageNames: { da: string; en: string }
  }
  home: {
    aboutHeading: string
    bio: string
  }
  skills: {
    heading: string
    groups: SkillGroup[]
  }
  projects: {
    heading: string
    roleLabel: string
    items: Record<ProjectId, ProjectText>
  }
  timeline: {
    experience: TimelineSection
    education: TimelineSection
  }
  contact: {
    heading: string
    intro: string
    name: string
    email: string
    message: string
    send: string
    sending: string
    sent: string
    invalid: string
    failed: string
  }
  footer: {
    license: string
  }
  notFound: {
    heading: string
    body: string
  }
}
