import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    title: 'Rey – Software Developer',
    description:
      'Rey is a software developer and digitalisation consultant at Region Nordjylland, building internal tools and automation in C#/.NET. See projects, skills, experience and education.',
    jobTitle: 'Software Developer',
    ogImageAlt: 'Rey – Software Developer',
  },
  nav: {
    home: 'Home',
    cv: 'Resume (Danish)',
    contact: 'Contact me',
    factOfTheDay: 'Fact of the day!',
    languageToggleLabel: 'Choose language',
    languageNames: { da: 'Dansk', en: 'English' },
  },
  home: {
    aboutHeading: 'A bit about me',
    bio: 'Digitalisation consultant at Region Nordjylland (the North Denmark Region). I build internal tools and automation in C#/.NET, ASP.NET Core and SQL Server – solutions that take manual steps out of administrative workflows and connect systems through API integrations. I hold a bachelor\'s in software development and an AP degree in computer science from UCN, with an exchange semester at Cal State Fullerton. On the side I do web development in Next.js/TypeScript and add-on development in Lua.',
  },
  skills: {
    heading: 'Skills',
    groups: [
      {
        label: 'Languages',
        items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'Lua', 'SQL', 'Java', 'C'],
      },
      {
        label: 'Frameworks',
        items: ['.NET', 'ASP.NET Core', 'Next.js', 'React', 'Node.js', 'Tailwind CSS', 'Unity'],
      },
      {
        label: 'Data & tools',
        items: ['SQL Server', 'Docker', 'Git', 'Azure DevOps', 'NumPy'],
      },
      {
        label: 'Areas',
        items: [
          'API design & integration',
          'Process automation',
          'Systems integration',
          'Microservices',
          'LLM evaluation & prompt design',
          'DevOps',
          'CI/CD pipelines',
          'Software testing',
          'Logging',
          'UML',
        ],
      },
      {
        label: 'Ways of working',
        items: ['Agile / Scrum', 'Code review', 'Pair programming', 'TDD'],
      },
    ],
  },
  projects: {
    heading: 'Projects',
    roleLabel: 'My role',
    items: {
      portfolio: {
        title: 'Portfolio Website',
        description:
          'Personal, bilingual portfolio built with Next.js, TypeScript and Tailwind CSS.',
        highlight:
          'Danish and English versions, each with its own URL, hreflang and metadata, so both languages can be indexed by search engines.',
      },
      milos: {
        title: "Milo's Whisker Wonders",
        description:
          'A game built in Unity as a team project for the Software Engineering course at Cal State Fullerton. Playable on itch.io.',
        role: 'Gameplay programmer – the game mechanics in C#.',
        highlight:
          'Shipped as a playable, published game within one semester as a team.',
      },
      mandelbrot: {
        title: 'Mandelbrot Visualizer',
        description:
          'Interactive Mandelbrot explorer built in Python for Hackathon #32 in Aalborg: zoom with the mouse wheel, pan, switch palettes and save PNGs.',
        highlight:
          'Challenge: smooth real-time zooming. Solved with a Numba-compiled, multi-core kernel (NumPy as fallback), adaptive iteration counts and a half-resolution preview while zooming.',
      },
      wowNames: {
        title: 'World of Warcraft NPC name database',
        description:
          'A C# command-line tool that translates a list of English NPC names into 9 languages from large SQL dumps of two versions of the game and generates a ready-to-use Lua table.',
        highlight:
          'All 2,486 names in the list were matched. Normalisation and fuzzy matching catch spelling variants, and when a name exists under several IDs the one with the most translations is chosen and the case is logged to a CSV for review.',
      },
    },
  },
  timeline: {
    experience: {
      title: 'Work experience',
      items: [
        {
        title: 'Digitalisation Consultant',
        company: 'Region Nordjylland',
        period: 'Jan. 2026 – Present',
        description: [
          'Developing and maintaining internal applications and automation solutions using C#, .NET, ASP.NET Core and SQL Server',
          'Designing and implementing solutions that streamline administrative workflows and reduce manual processes',
          'Working with API integrations, database systems and process automation to improve efficiency across the organisation',
          ],
        },
        {
          title: 'Lua Intern',
          company: 'RestedXP',
          period: 'Jul. 2025 – Oct. 2025',
          description: [
            'Developed features and scripts for automating and setting up leveling flows',
            'Contributed to debugging and improving the user experience',
          ],
        },
        {
          title: 'Software Consultant',
          company: 'Outlier.ai',
          period: 'Mar. 2025 – Oct. 2025',
          description: [
            'Evaluating generative AI and LLM output, code review and co-developing production-ready code',
            'Contributed to dataset and prompt design to improve model quality',
          ],
        },
        {
          title: 'Intern',
          company: 'Plain',
          location: 'Aalborg',
          period: 'Feb. 2023 – May 2023',
          description: [
            'Automating insurance processes in an InsurTech platform',
            'Developed and documented workflows that reduced manual work',
            'Worked in an agile development team',
          ],
        },
        {
          title: 'Youth Employee',
          company: 'IKEA',
          location: 'Aalborg',
          period: 'Mar. 2017 – Nov. 2019',
          description: [
            'Customer service and operations in a busy environment',
            'Developed strong communication and collaboration skills',
          ],
        },
      ],
    },
    education: {
      title: 'Education',
      items: [
        {
          title: "Bachelor's in Software Development",
          company: 'UCN',
          location: 'Aalborg',
          period: 'Sep. 2024 – Jan. 2026 · Completed',
          description: [
            'Software design, microservices, database architecture, systems integration and agile project management',
          ],
        },
        {
          title: 'Exchange Semester',
          company: 'California State University',
          location: 'Fullerton (USA)',
          period: 'Jun. 2023 – Dec. 2023',
          description: [
            'Courses in Python, Software Engineering, Professional Ethics and Databases',
            'Focus on teamwork and technical communication',
          ],
        },
        {
          title: 'AP Degree in Computer Science (Datamatiker)',
          company: 'UCN',
          location: 'Aalborg',
          period: 'Sep. 2022 – Jul. 2024',
          description: [
            'Hands-on software development, object-oriented programming, API design and project work in agile teams',
          ],
        },
        {
          title: 'Software Engineering',
          company: 'Aalborg University',
          period: 'Sep. 2020 – Jul. 2022',
          description: [
            'Early focus on systems modelling, requirements specification and software architecture',
          ],
        },
        {
          title: 'Gametech',
          company: 'Aalborg Tekniske Gymnasium',
          period: 'Jul. 2017 – Jun. 2020',
          description: [
            'Game development, digital design and hands-on applied programming',
          ],
        },
      ],
    },
  },
  contact: {
    heading: 'Contact me',
    intro: "Send me a message here and I'll get back to you by email as soon as I can.",
    name: 'Name',
    email: 'Your email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending …',
    sent: "Thanks for your message! I'll get back to you as soon as I can.",
    invalid: 'Please fill in your name, a valid email and a message.',
    failed: 'The message could not be sent. Please email me directly at',
  },
  footer: {
    license: 'MIT Licensed',
  },
  notFound: {
    heading: '404 – Page not found',
    body: 'The page you are looking for does not exist.',
  },
}
