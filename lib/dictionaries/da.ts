import type { Dictionary } from './types'

export const da: Dictionary = {
  meta: {
    title: 'Rey – Softwareudvikler',
    description:
      'Rey er softwareudvikler og digitaliseringskonsulent i Region Nordjylland. Bygger interne værktøjer og automatisering i C#/.NET – se projekter, kompetencer, erfaring og uddannelse.',
    jobTitle: 'Softwareudvikler',
    ogImageAlt: 'Rey – Softwareudvikler',
  },
  nav: {
    home: 'Hjem',
    cv: 'CV',
    contact: 'Kontakt mig',
    factOfTheDay: 'Dagens fakta!',
    languageToggleLabel: 'Vælg sprog',
    languageNames: { da: 'Dansk', en: 'English' },
  },
  home: {
    aboutHeading: 'Lidt om mig',
    bio: 'Digitaliseringskonsulent i Region Nordjylland. Jeg bygger interne værktøjer og automatisering i C#/.NET, ASP.NET Core og SQL Server – løsninger, der fjerner manuelle trin fra administrative arbejdsgange og binder systemer sammen via API-integrationer. Jeg har en bachelor i softwareudvikling og er uddannet datamatiker fra UCN, med et udvekslingssemester på Cal State Fullerton. Ved siden af arbejder jeg med webudvikling i Next.js/TypeScript og addon-udvikling i Lua.',
  },
  skills: {
    heading: 'Kompetencer',
    groups: [
      {
        label: 'Sprog',
        items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'Lua', 'SQL', 'Java', 'C'],
      },
      {
        label: 'Frameworks',
        items: ['.NET', 'ASP.NET Core', 'Next.js', 'React', 'Node.js', 'Tailwind CSS', 'Unity'],
      },
      {
        label: 'Data & værktøjer',
        items: ['SQL Server', 'Docker', 'Git', 'Azure DevOps', 'NumPy'],
      },
      {
        label: 'Områder',
        items: [
          'API-design & -integration',
          'Procesautomatisering',
          'Systemintegration',
          'Microservices',
          'LLM-evaluering & prompt design',
          'DevOps',
          'CI/CD-pipelines',
          'Softwaretest',
          'Logging',
          'UML',
        ],
      },
      {
        label: 'Arbejdsform',
        items: ['Agil / Scrum', 'Code review', 'Pair programming', 'TDD'],
      },
    ],
  },
  projects: {
    heading: 'Projekter',
    roleLabel: 'Min rolle',
    items: {
      portfolio: {
        title: 'Portfolio Hjemmeside',
        description:
          'Personlig, tosproget portfolio bygget med Next.js, TypeScript og Tailwind CSS.',
        highlight:
          'Dansk og engelsk version med hver sin URL, hreflang og egne metadata, så begge sprog kan indekseres af søgemaskiner.',
      },
      milos: {
        title: "Milo's Whisker Wonders",
        description:
          'Spil udviklet i Unity som teamprojekt i Software Engineering-faget på Cal State Fullerton. Kan spilles på itch.io.',
        role: 'Gameplay-programmør – spillets mekanikker i C#.',
        highlight:
          'Leveret som et spilbart, udgivet spil inden for et semester i et team.',
      },
      mandelbrot: {
        title: 'Mandelbrot Visualizer',
        description:
          'Interaktiv Mandelbrot-explorer bygget i Python til Hackathon #32 i Aalborg: zoom med musehjulet, pan, skift palet og gem PNG.',
        highlight:
          'Udfordring: flydende zoom i realtid. Løst med en Numba-kompileret, flerkernet kerne (NumPy som fallback), adaptivt antal iterationer og en preview i halv opløsning, mens man zoomer.',
      },
      wowNames: {
        title: 'World of Warcraft NPC-navnedatabase',
        description:
          'Kommandolinjeværktøj i C#, der oversætter en liste af engelske NPC-navne til 9 sprog ud fra store SQL-dumps fra to versioner af spillet og genererer en færdig Lua-tabel.',
        highlight:
          'Alle 2.486 navne i listen blev matchet. Normalisering og fuzzy matching fanger stavevarianter, og når et navn findes under flere ID\'er, vælges det med flest oversættelser, og tilfældet logges i en CSV til gennemgang.',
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
          title: 'Lua-praktikant',
          company: 'RestedXP',
          period: 'Jul. 2025 – Okt. 2025',
          description: [
            'Udviklede funktioner og scripts til automatisering og opsætning af leveling-flows',
            'Bidrog til debugging og forbedring af brugeroplevelsen',
          ],
        },
        {
          title: 'Softwarekonsulent',
          company: 'Outlier.ai',
          period: 'Mar. 2025 – Okt. 2025',
          description: [
            'Evaluering af generativ AI og LLM-output, kodegennemgang og medudvikling af produktionsklar kode',
            'Bidrog til datasæt- og promptdesign for at forbedre modelkvalitet',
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
            'Arbejdede i et agilt udviklingsteam',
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
          period: 'Sep. 2024 – Jan. 2026 · Afsluttet',
          description: [
            'Softwaredesign, microservices, databasearkitektur, systemintegration og agil projektledelse',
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
  contact: {
    heading: 'Kontakt mig',
    intro: 'Skriv en besked her, så svarer jeg på mail hurtigst muligt.',
    name: 'Navn',
    email: 'Din mail',
    message: 'Besked',
    send: 'Send besked',
    sending: 'Sender …',
    sent: 'Tak for din besked! Jeg vender tilbage hurtigst muligt.',
    invalid: 'Udfyld venligst navn, en gyldig mail og en besked.',
    failed: 'Beskeden kunne ikke sendes. Skriv i stedet direkte til',
  },
  footer: {
    license: 'MIT-licenseret',
  },
  notFound: {
    heading: '404 – Siden blev ikke fundet',
    body: 'Siden, du leder efter, findes ikke.',
  },
}
