import type { ProjectSeedData } from '../interfaces/projectSeedData';

import { controllingAgvUsingGestureRecognitionAndVoiceAnalysisContentEn } from './projects/controllingAgvUsingGestureRecognitionAndVoiceAnalysis';
import { controllingAgvUsingGestureRecognitionAndVoiceAnalysisContentPl } from './projects/controllingAgvUsingGestureRecognitionAndVoiceAnalysis';
import { automatisationOfProductionSystemsWithUsageOfAgvContentEn } from './projects/automatisationOfProductionSystemsWithUsageOfAgv';
import { automatisationOfProductionSystemsWithUsageOfAgvContentPl } from './projects/automatisationOfProductionSystemsWithUsageOfAgv';
import { curriculumVitaeGeneratorContentEn } from './projects/curriculumVitaeGenerator';
import { curriculumVitaeGeneratorContentPl } from './projects/curriculumVitaeGenerator';
import { fullStackNurseryWebAppContentEn } from './projects/fullStackNurseryWebApp';
import { fullStackNurseryWebAppContentPl } from './projects/fullStackNurseryWebApp';
import { portfolioApplicationContentEn } from './projects/portfolioApplication';
import { portfolioApplicationContentPl } from './projects/portfolioApplication';
import { binderApplicationContentEn } from './projects/binderApplication';
import { binderApplicationContentPl } from './projects/binderApplication';
import { invoiceGeneratorV1ContentEn } from './projects/invoiceGeneratorV1';
import { invoiceGeneratorV1ContentPl } from './projects/invoiceGeneratorV1';
import { findingPathAiContentEn } from './projects/findingPathAi';
import { findingPathAiContentPl } from './projects/findingPathAi';
import { amaranthusAgvContentEn } from './projects/amaranthusAgv';
import { amaranthusAgvContentPl } from './projects/amaranthusAgv';
import { ProjectSlug } from './projectSlug';
import { LinkKey } from './linkKey';

export const projects: ProjectSeedData[] = [
  {
    slug: ProjectSlug.InvoiceGeneratorV1,
    category: 'IT',
    startDate: '2021-11-12T12:00:00.000Z',
    endDate: '2023-03-15T12:00:00.000Z',
    thumbnail: 'project-banners/invoice-generator-preview.png',

    skills: [
      'DevExtremeReact',
      'CRA',
      'NestJS',
      'DB',
      'Git',
      'ReactJS',
      'Docker',
      'ORM',
      'TS',
      'TypeORM',
      'SQLite',
      'Redux',
      'PdfMake',
    ],

    coreSkills: ['ReactJS', 'NestJS', 'SQLite', 'DevExtremeReact', 'PdfMake'],

    links: [LinkKey.InvoiceGeneratorV1Github],

    translations: {
      pl: {
        name: 'Generator Faktur',
        content: invoiceGeneratorV1ContentPl,
        description:
          'Aplikacja webowa służąca do generowania faktur oraz protokołów robót w formie plików PDF. System pozwala na automatyzację dokumentacji finansowej. Użytkownik wybiera klienta z listy, wprowadza dane usługi, konfiguruje parametry faktury i otrzymuje gotowy PDF. System sam zajmuje się wszystkim pozostałym - formatowaniem, archiwizacją, analizą finansów oraz ma możliwość przesłania faktury do klienta drogą e-mailową. Wszystkie dane przechowywane są w bazie danych SQLite.',
      },

      en: {
        name: 'Invoice Generator',
        content: invoiceGeneratorV1ContentEn,
        description:
          'A web application for generating invoices and work protocols in PDF format. The system automates financial documentation. The user selects a client from the list, enters service data, configures invoice parameters, and receives a ready PDF. The system handles everything else - formatting, archiving, financial analysis, and has the ability to send the invoice to the client via email. All data is stored in a SQLite database.',
      },
    },
  },

  {
    slug: ProjectSlug.AmaranthusAgv,
    category: 'Mechatronics',
    startDate: '2019-12-07T12:00:00.000Z',
    endDate: '2021-07-18T12:00:00.000Z',
    thumbnail: 'project-banners/amaranthus-agv.png',

    skills: [
      'AGV',
      'Documentation',
      'ExpressJS',
      'JS',
      'CRA',
      'Bootstrap',
      'ReactJS',
      'SASS',
      'WS',
      'LAD',
      'SCL',
      'Git',
      'STL',
      'PLCProgramming',
      'NodeJS',
      'J5',
      'Fusion360',
      'Eagle',
      'Print3D',
      'Linux',
      'TiaPortal',
      'LabView',
    ],

    coreSkills: ['AGV', 'ReactJS', 'ExpressJS', 'J5'],

    links: [LinkKey.AmaranthusAgvGithub],

    translations: {
      pl: {
        name: `Autonomiczny pojazd AGV “Amaranthus”`,
        content: amaranthusAgvContentPl,
        description:
          'Autorski, autonomiczny pojazd AGV zaprojektowany jako komponent systemu smart home. Zakres projektu obejmuje zaprojektowanie platformy, wykonanie oprogramowania, przygotowanie dokumentacji oraz przeprowadzenie szeregu badań pod kątem optymalizacji. Robot posiada m.in. systemy bezpieczeństwa, zapamiętywania i odtwarzania tras oraz matematyczny model rozładowania akumulatorów.',
      },

      en: {
        name: 'Automated Guided Vehicle “Amaranthus”',
        content: amaranthusAgvContentEn,
        description:
          'An autonomous AGV vehicle designed as a component of a smart home system. The project scope includes platform design, software development, documentation preparation, and a series of optimization studies. The robot features safety systems, route memory and playback, and a mathematical battery discharge model.',
      },
    },
  },

  {
    slug: ProjectSlug.PortfolioApplication,
    category: 'IT',
    startDate: '2026-07-01T12:00:00.000Z',
    isCurrent: true,
    thumbnail: 'project-banners/portfolio-preview.png',

    skills: [
      'ReactJS',
      'NextJS',
      'PostgreSQL',
      'PayloadCMS',
      'TS',
      'DB',
      'Drizzle',
      'ORM',
      'SASS',
      'Git',
    ],

    coreSkills: ['NextJS', 'PostgreSQL', 'PayloadCMS'],

    links: [LinkKey.PortfolioApplicationGithub],

    translations: {
      pl: {
        name: `Aplikacja Portfolio`,
        content: portfolioApplicationContentPl,
        description:
          'Aplikacja full-stack stworzona w celu prezentacji mojego doświadczenia zawodowego i kompetencji jako Senior Full-stack TypeScript Developer. Dane przechowywane są w bazie danych i zarządzane za pomocą systemu CMS. Zawartość strony jest powiązana metadanymi (umiejętności), które pozwalają na wyszukiwanie relacji pomiędzy treściami. Pliki statyczne przechowywane są w usłudze Vercel Blob.',
      },

      en: {
        name: 'Portfolio Application',
        content: portfolioApplicationContentEn,
        description:
          'A full-stack personal portfolio built with Next.js, React, Payload CMS, and PostgreSQL. Developed entirely from scratch without external libraries, including a fully integrated CMS and database-driven content. It showcases my experience, education, courses, certifications, and projects, with contact information and a functional contact form. The application achieves 100/100 Lighthouse scores across all categories.',
      },
    },
  },

  {
    slug: ProjectSlug.FindingPathAi,
    category: 'IT',
    startDate: '2023-05-16T12:00:00.000Z',
    endDate: '2023-05-16T12:00:00.000Z',
    thumbnail: 'project-banners/finding-path-ai-preview.jpg',

    skills: ['AI', 'TS', 'ReactJS', 'NextJS', 'YukaJS', 'ThreeJS'],

    coreSkills: ['NextJS', 'YukaJS', 'ThreeJS'],

    links: [LinkKey.FindingPathAiGithub],

    translations: {
      pl: {
        name: 'AI Wyszukiwania Ścieżek',
        content: findingPathAiContentPl,
        description:
          'Interaktywny silnik 3D działający w przeglądarce, integrujący renderowanie grafiki Three.js z systemem sztucznej inteligencji do autonomicznego wyszukiwania ścieżek. Użytkownik steruje pojazdem w przestrzeni 3D, który inteligentnie nawiguje po terenie, wyznaczając optymalną trasę przy użyciu siatki nawigacyjnej (nav mesh) i algorytmów biblioteki Yuka.js. Projekt zbudowany na Next.js demonstruje zaawansowaną integrację popularnych bibliotek 3D oraz sztucznej inteligencji w ekosystemie web.',
      },

      en: {
        name: 'Finding Path AI',
        content: findingPathAiContentEn,
        description:
          'An interactive 3D engine running in the browser, integrating Three.js graphics rendering with an AI system for autonomous pathfinding. The user controls a vehicle in a 3D space, which intelligently navigates the terrain, determining the optimal route using a navigation mesh and Yuka.js algorithms. The project, built on Next.js, demonstrates advanced integration of popular 3D libraries and artificial intelligence within the web ecosystem.',
      },
    },
  },

  {
    slug: ProjectSlug.CurriculumVitaeGenerator,
    category: 'IT',
    startDate: '2025-01-17T12:00:00.000Z',
    endDate: '2025-11-09T12:00:00.000Z',
    thumbnail: 'project-banners/cv-generator-preview.png',

    skills: ['AntDReact', 'TS', 'ReactJS', 'Vite', 'Zustand', 'PdfMake', 'Git'],

    coreSkills: ['AntDReact', 'PdfMake', 'Zustand'],

    links: [
      LinkKey.CurriculumVitaeGenerator,
      LinkKey.CurriculumVitaeGeneratorGithub,
    ],

    translations: {
      pl: {
        name: 'Generator Curriculum Vitae',
        content: curriculumVitaeGeneratorContentPl,
        description:
          'Aplikacja webowa stworzona do generowania spersonalizowanych CV zgodnych z formatką w formie pliku PDF. Wbudowany podgląd odświeżany jest w czasie rzeczywistym na podstawie formularza, który zawiera kluczowe dane wejściowe do stworzenia porządnego CV. Aplikacja daje możliwość zapisu stanu offline, nie zbierając przy tym żadnych danych osobowych.',
      },

      en: {
        name: 'Curriculum Vitae Generator',
        content: curriculumVitaeGeneratorContentEn,
        description:
          'A web application for creating and generating personalized CVs as downloadable PDF files. It features a real-time PDF preview, customizable colors and layouts, and local configuration storage, allowing users to safely save and continue their work without storing any personal data.',
      },
    },
  },

  {
    slug: ProjectSlug.FullStackNurseryWebApp,
    category: 'IT',
    startDate: '2025-03-24T12:00:00.000Z',
    endDate: '2025-06-18T12:00:00.000Z',
    thumbnail: 'project-banners/full-stack-nursery-web-app.png',

    skills: [
      'AntDReact',
      'Leaflet',
      'TS',
      'ReactJS',
      'Vite',
      'SanityCMS',
      'ExpressJS',
      'SalesSupport',
      'Git',
    ],

    coreSkills: ['ReactJS', 'AntDReact', 'SanityCMS'],

    links: [LinkKey.NurseryWebAppBuild],

    translations: {
      pl: {
        name: 'Full-stack Aplikacja Internetowa Żłobka',
        content: fullStackNurseryWebAppContentPl,
        description:
          'Aplikacja typu full-stack zbudowana na zlecenie żłobka w oparciu o React.js, Express.js oraz Sanity CMS. Stworzona z myślą o SEO, optymalizacji, responsywności. Zawiera formularz kontaktowy oparty o protokół SMTP. Wszystkie dane strony są w pełni edytowalne w panelu CMS.',
      },

      en: {
        name: 'Full-Stack Nursery Web Application',
        content: fullStackNurseryWebAppContentEn,
        description:
          'Full-stack web application built with React, TypeScript, Express.js, and Sanity CMS. Developed independently, including frontend, backend API, CMS integration, deployment, and system configuration, with a focus on performance, accessibility, SEO, and responsive design.',
      },
    },
  },

  {
    slug: ProjectSlug.BinderApplication,
    category: 'IT',
    startDate: '2017-09-05',
    endDate: '2017-10-02',
    thumbnail: 'project-banners/binder-ad.jpg',

    skills: ['MMF2Dev'],

    coreSkills: ['MMF2Dev'],

    translations: {
      pl: {
        name: 'Aplikacja “Binder”',
        content: binderApplicationContentPl,
        description:
          'Lekka aplikacja desktopowa służąca do automatyzacji powtarzalnych procesów. Umożliwia zapis i odtwarzanie działań wykonywanych za pomocą klawiatury i myszy. Rejestruje dokładne współrzędne kursora oraz typ i moment naciśnięcia klawiszy. Dodatkowo posiada możliwość ustawienia opóźnień, pętli sekwencji, operacji na schowku oraz wywołania podstawowych funkcjonalności systemu Windows. Sekwencje zapisywane są offline do pliku tekstowego.',
      },

      en: {
        name: '“Binder” Application',
        content: binderApplicationContentEn,
        description:
          'A lightweight desktop automation application for recording and replaying keyboard and mouse actions. It captures precise mouse coordinates, keyboard input, configurable delays, loops, clipboard operations, and window controls, while providing an editable text-based automation format. Designed to automate repetitive workflows and execute predefined sequences reliably, with a simple and flexible command system that can be extended to support various use cases.',
      },
    },
  },

  {
    slug: ProjectSlug.ControllingAgvUsingGestureRecognitionAndVoiceAnalysis,
    category: 'Education',
    startDate: '2020-05-20',
    endDate: '2021-02-17',
    thumbnail:
      'project-banners/controlling-agv-using-gesture-recognition-and-voice-analysis-ad.jpg',

    skills: ['Python', 'AGV', 'LabView', 'Git', 'Documentation', 'AI'],

    coreSkills: ['AI', 'AGV', 'Python'],

    links: [LinkKey.UsingGestureRecognitionForAgvControlPublication],

    translations: {
      pl: {
        name: 'Sterowanie AGV za pomocą gestów oraz przetwarzania mowy',
        content: controllingAgvUsingGestureRecognitionAndVoiceAnalysisContentPl,
        description:
          'Inteligentny system sterowania pojazdem AGV umożliwiający bezdotykową interakcję za pomocą gestów 2D i 3D oraz komend głosowych. Wykorzystuje algorytmy przetwarzania obrazu i sygnału dźwiękowego, uczenie maszynowe oraz sieci neuronowe do rozpoznawania i klasyfikacji poleceń operatora. System integruje niezależne moduły wizyjne, głosowe i sterujące, zapewniając ich komunikację oraz przekładanie rozpoznanych poleceń na ruch pojazdu, z uwzględnieniem regulacji prędkości silników i obsługi panelu operatorskiego.',
      },

      en: {
        name: 'Controlling an AGV using gesture recognition and voice analysis',
        content: controllingAgvUsingGestureRecognitionAndVoiceAnalysisContentEn,
        description:
          'An intelligent AGV control system enabling touchless interaction using 2D and 3D gestures as well as voice commands. It utilizes image and audio signal processing algorithms, machine learning, and neural networks to recognize and classify operator commands. The system integrates independent vision, voice, and control modules, ensuring their communication and translating recognized commands into vehicle movement, including motor speed regulation and operator panel handling.',
      },
    },
  },

  {
    slug: ProjectSlug.AutomatisationOfProductionSystemsWithUsageOfAgv,
    category: 'Education',
    startDate: '2018-09-01',
    endDate: '2020-01-23',
    thumbnail:
      'project-banners/automatisation-of-production-systems-with-usage-of-agv-banner.jpg',

    skills: [
      'AGV',
      'ModbusProtocol',
      'CommunicationTCPIP',
      'Documentation',
      'TiaPortal',
      'SCL',
      'STL',
      'LAD',
    ],

    coreSkills: ['AGV', 'TiaPortal'],

    links: [
      LinkKey.AutomatisationOfProductionSystemsWithUsageOfAgvRelatedExperience,
    ],

    translations: {
      pl: {
        name: 'System automatyzacji linii produkcyjnych z wykorzystaniem AGV',
        content: automatisationOfProductionSystemsWithUsageOfAgvContentPl,
        description:
          'Automatyczny system zarządzania transportem w środowisku produkcyjnym, integrujący stanowiska operatorskie z autonomicznym pojazdem AGV. Rozwiązanie umożliwia składanie, kolejkowanie i zarządzanie zamówieniami podzespołów za pomocą czytników kodów kreskowych oraz paneli operatorskich HMI. Komunikacja pomiędzy rozproszonymi sterownikami PLC realizowana jest bezprzewodowo poprzez sieć Wi-Fi z wykorzystaniem protokołu ModBus TCP/IP. System zapewnia automatyczne przydzielanie zadań transportowych, nadzorowanie ich realizacji, obsługę błędów oraz wizualizację aktualnego statusu i położenia pojazdu.',
      },

      en: {
        name: 'Automatisation of production systems with usage of AGV',
        content: automatisationOfProductionSystemsWithUsageOfAgvContentEn,
        description:
          'An automatic transport management system in a production environment, integrating operator stations with an autonomous AGV vehicle. The solution enables the submission, queuing, and management of component orders using barcode readers and HMI operator panels. Communication between distributed PLC controllers is carried out wirelessly via a Wi-Fi network using the ModBus TCP/IP protocol. The system ensures automatic assignment of transport tasks, monitoring their execution, handling errors, and visualizing the current status and position of the vehicle.',
      },
    },
  },
];
