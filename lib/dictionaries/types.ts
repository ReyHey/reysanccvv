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
    factOfTheDay: string
    languageToggleLabel: string
    languageNames: { da: string; en: string }
  }
  home: {
    aboutHeading: string
    bio: string
  }
  projects: {
    heading: string
    items: Record<ProjectId, { title: string; description: string }>
  }
  timeline: {
    experience: TimelineSection
    education: TimelineSection
  }
  footer: {
    license: string
  }
  notFound: {
    heading: string
    body: string
  }
}
