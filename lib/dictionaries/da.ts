import type { Dictionary } from './types'

export const da: Dictionary = {
  meta: {
    title: 'Rey – Softwareudvikler',
    description:
      'Rey er en softwareudvikler fra Danmark. Se projekter, erhvervserfaring og uddannelse – med erfaring i bl.a. C#  Next.js, TypeScript, Python,og Lua.',
    jobTitle: 'Softwareudvikler',
    ogImageAlt: 'Rey – Softwareudvikler',
  },
  nav: {
    home: 'Hjem',
    cv: 'CV',
    factOfTheDay: 'Dagens fakta!',
    languageToggleLabel: 'Vælg sprog',
    languageNames: { da: 'Dansk', en: 'English' },
  },
  home: {
    aboutHeading: 'Lidt om mig',
    bio: 'Hej! Mit navn er Rey og jeg er en softwareudvikler med en passion for at skabe innovative løsninger. Jeg har erfaring inden for webudvikling, mobilapps og cloud computing. Udover mit arbejde elsker jeg at rejse, læse bøger og udforske nye teknologier.',
  },
  projects: {
    heading: 'Projekter',
    items: {
      portfolio: {
        title: 'Portfolio Hjemmeside',
        description:
          'Personlig portfolio bygget med Next.js, TypeScript og Tailwind CSS.',
      },
      milos: {
        title: "Milo's Whisker Wonders",
        description:
          'Samarbejdsprojekt vi lavede som vores projekt til Software Engineering-klassen på Cal State Fullerton.',
      },
      mandelbrot: {
        title: 'Mandelbrot Visualizer',
        description:
          'En Mandelbrot-visualizer bygget med Python til mit seneste hackathon i Aalborg (Hackathon #32).',
      },
      wowNames: {
        title: 'World of Warcraft NPC navnegenerator',
        description:
          'Dette lille projekt var et script til at generere tilfældige NPC-navne til World of Warcraft ved hjælp af store SQL dumps fra spillet.',
      },
    },
  },
  timeline: {
    experience: {
      title: 'Erhvervserfaring',
      items: [
        {
          title: 'Digitaliseringskonsulent',
          company: 'Region Nordjylland',
          period: 'Jan. 2026 – Nu',
          description: [
            'Udvikling og vedligeholdelse af interne applikationer og automatiseringsløsninger med C#, .NET, ASP.NET Core og SQL Server',
            'Design og implementering af løsninger, der effektiviserer administrative arbejdsgange og reducerer manuelle processer',
            'Arbejde med API-integrationer, databasesystemer og procesautomatisering for at forbedre effektiviteten på tværs af organisationen',
          ],
        },
        {
          title: 'Lua Udvikler',
          company: 'RestedXP',
          period: 'Okt. 2025 – Nu',
          description: [
            'Udvikling og levering af addon-funktionalitet til World of Warcraft',
            'Arbejder med guideoptimering, performance, UX og kvalitetssikring i et internationalt team',
          ],
        },
        {
          title: 'Lua Praktikant',
          company: 'RestedXP',
          period: 'Jul. 2025 – Okt. 2025',
          description: [
            'Udviklede funktioner og scripts til automatisering og opsætning af leveling-flows',
            'Bidrog til debugging og forbedring af brugeroplevelsen',
          ],
        },
        {
          title: 'Software Konsulent',
          company: 'Outlier.ai',
          period: 'Mar. 2025 – Okt. 2025',
          description: [
            'Evaluering af generativ AI og LLM-output, kodegennemgang og medudvikling af produktionsklar kode',
            'Bidrog til dataset- og promptdesign for at forbedre modelkvalitet',
          ],
        },
        {
          title: 'Praktikant',
          company: 'Plain',
          location: 'Aalborg',
          period: 'Feb. 2023 – Maj 2023',
          description: [
            'Automatisering af forsikringsprocesser i en InsurTech-platform',
            'Udviklede og dokumenterede workflows, der reducerede manuelt arbejde',
            'Arbejdede i et agil udviklingsteam',
          ],
        },
        {
          title: 'Ungarbejder',
          company: 'IKEA',
          location: 'Aalborg',
          period: 'Mar. 2017 – Nov. 2019',
          description: [
            'Kundeservice og drift i et travlt miljø',
            'Udviklede stærke kommunikations- og samarbejdsevner',
          ],
        },
      ],
    },
    education: {
      title: 'Uddannelse',
      items: [
        {
          title: 'Bachelor i Softwareudvikling',
          company: 'UCN',
          location: 'Aalborg',
          period: 'Sep. 2024 – Jun. 2026',
          description: [
            'Softwaredesign, mikroservices, databasearkitektur, systemintegration og agil projektledelse',
          ],
        },
        {
          title: 'Udvekslingssemester',
          company: 'California State University',
          location: 'Fullerton (USA)',
          period: 'Jun. 2023 – Dec. 2023',
          description: [
            'Kurser i Python, Software Engineering, Professionel Etik og Databaser',
            'Fokus på teamwork og teknisk kommunikation',
          ],
        },
        {
          title: 'Datamatiker',
          company: 'UCN',
          location: 'Aalborg',
          period: 'Sep. 2022 – Jul. 2024',
          description: [
            'Praktisk softwareudvikling, objektorienteret programmering, API-design og projektarbejde i agile teams',
          ],
        },
        {
          title: 'Software Engineering',
          company: 'Aalborg Universitet',
          period: 'Sep. 2020 – Jul. 2022',
          description: [
            'Tidligt fokus på systemmodellering, kravspecifikation og softwarearkitektur',
          ],
        },
        {
          title: 'Gametech',
          company: 'Aalborg Tekniske Gymnasium',
          period: 'Jul. 2017 – Jun. 2020',
          description: [
            'Spiludvikling, digitalt design og praktisk anvendt programmering',
          ],
        },
      ],
    },
  },
  footer: {
    license: 'MIT-licenseret',
  },
  notFound: {
    heading: '404 – Siden blev ikke fundet',
    body: 'Siden, du leder efter, findes ikke.',
  },
}
