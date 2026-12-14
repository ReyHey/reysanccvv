import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    title: 'Rey – Software Developer',
    description:
      'Rey is a software developer from Denmark. See projects, work experience and education – with experience in Next.js, TypeScript, Python, C# and Lua, among others.',
    jobTitle: 'Software Developer',
    ogImageAlt: 'Rey – Software Developer',
  },
  nav: {
    home: 'Home',
    cv: 'Resume',
    factOfTheDay: 'Fact of the day!',
    languageToggleLabel: 'Choose language',
    languageNames: { da: 'Dansk', en: 'English' },
  },
  home: {
    aboutHeading: 'A bit about me',
    bio: "Hi! My name is Rey and I'm a software developer with a passion for creating innovative solutions. I have experience in web development, mobile apps and cloud computing. Outside of work I love travelling, reading books and exploring new technologies.",
  },
  projects: {
    heading: 'Projects',
    items: {
      portfolio: {
        title: 'Portfolio Website',
        description:
          'Personal portfolio built with Next.js, TypeScript and Tailwind CSS.',
      },
      milos: {
        title: "Milo's Whisker Wonders",
        description:
          'A collaborative project we made as our project for the Software Engineering class at Cal State Fullerton.',
      },
      mandelbrot: {
        title: 'Mandelbrot Visualizer',
        description:
          'A Mandelbrot visualizer built with Python for my most recent hackathon in Aalborg (Hackathon #32).',
      },
      wowNames: {
        title: 'World of Warcraft NPC name generator',
        description:
          'This small project was a script for generating random NPC names for World of Warcraft using large SQL dumps from the game.',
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
        // ====================================================================
        // TODO(Rey): ADD YOUR NEW JOB HERE (and the same entry in da.ts).
        // Copy the format of the entry below, and also fix the period on the
        // previous position if "Present" is no longer right.
        // ====================================================================
        {
          title: 'Lua Developer',
          company: 'RestedXP',
          period: 'Oct. 2025 – Present',
          description: [
            'Developing and shipping addon functionality for World of Warcraft',
            'Working on guide optimisation, performance, UX and quality assurance in an international team',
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
          period: 'Sep. 2024 – Jun. 2026',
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
  footer: {
    license: 'MIT Licensed',
  },
  notFound: {
    heading: '404 – Page not found',
    body: 'The page you are looking for does not exist.',
  },
}
