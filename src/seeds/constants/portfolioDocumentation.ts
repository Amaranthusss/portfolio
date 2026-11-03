import type { PortfolioDocumentationDTO } from '@/models/portfolioDocumentationDto';
import type { Locale } from '@/i18n/locale';

export const portfolioDocumentation: {
  [locale in Locale]: PortfolioDocumentationDTO;
} = {
  pl: {
    title: 'Opis aplikacji Portfolio',

    description: {
      root: {
        type: 'root',
        format: '',
        indent: 0,
        version: 1,

        children: [
          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Strona ta to coś więcej niż zwyczajne portfolio - to w pełni autorska, produkcyjna aplikacja typu full-stack stworzona z myślą o prezentacji mojego doświadczenia zawodowego jako Senior Full-stack TypeScript Developera. Zbudowana w oparciu o React, TypeScript, Next.js, PostgreSQL i Payload CMS. Zawiera opisy doświadczenia zawodowego, wykształcenia, listę certyfikatów, projektów i publikacji.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Wszystkie dane te skonstruowane są jako struktury bazodanowe i połączone są za pomocą jednolitego systemu metadanych (zestawu umiejętności). Dzięki czemu można eksplorować całe portfolio poprzez zależności. Zdefiniowane profile umiejętności pomijają potrzebę każdorazowego, ręcznego określania zestawu technologii pod kątem danego stanowiska zawodowego.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Aplikacja została zaprojektowana z naciskiem na wydajność, dostępność, łatwość utrzymania oraz skalowalność. Jest w pełni responsywna, niezależnie od rozmiaru, typu i orientacji ekranu. Dodatkowo spełnia standard zestawu zasad dostępności WCAG. Wydajność i jakość techniczna są weryfikowane za pomocą Lighthouse, gdzie aplikacja osiąga 100/100 punktów w każdej z ocen Performance, Accessibility, Best Practices i SEO. ',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: "Front-end korzysta z Next.js, React Compiler, a wprowadzone mechanizmy cache'owania i automatycznej rewalidacji współpracują z danymi definiowanymi w Payload CMS, zapewniając maksymalnie wysoką wydajność i zawsze aktualne treści.",
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Przyjęto założenia w formie dodatkowego wyzwania 😊:',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            tag: 'ul',
            type: 'list',
            start: 1,
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                type: 'listitem',
                value: 1,
                checked: false,
                format: 'left',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Ograniczone użycie bibliotek do minimum',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: '- wygląd oraz mechanizmy wszystkich komponentów są autorskie',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 2,
                checked: false,
                format: 'left',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Utrzymane standardy prowadzenia kodu',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: '- kod jest w 100% typowany, jednolicie formatowany oraz generyczny',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 3,
                checked: false,
                format: 'left',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Kod pisany przez człowieka',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: '- aplikacja nie jest kolejnym rezultatem vibe codingu',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },
                ],
                direction: null,
              },
            ],
            listType: 'bullet',
            direction: null,
            textFormat: 1,
          },
        ],
        direction: null,
      },
    },
  },

  en: {
    title: 'The Portfolio Application Description',

    description: {
      root: {
        type: 'root',
        format: '',
        indent: 0,
        version: 1,

        children: [
          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'This website is more than just an ordinary portfolio - it is a fully custom-built, production-ready full-stack application designed to showcase my professional experience as a Senior Full-stack TypeScript Developer. Built with React, TypeScript, Next.js, PostgreSQL, and Payload CMS. It includes descriptions of my professional experience, education, a list of certifications, projects, and publications.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'All this data is structured as database entities and interconnected through a unified metadata system (a set of skills). This makes it possible to explore the entire portfolio through its relationships. Predefined skill profiles eliminate the need to manually specify a set of technologies for each professional position.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'The application was designed with a strong focus on performance, accessibility, maintainability, and scalability. It is fully responsive, regardless of screen size, type, or orientation. Additionally, it complies with WCAG accessibility standards. Performance and technical quality are verified using Lighthouse, where the application achieves a score of 100/100 in each category: Performance, Accessibility, Best Practices, and SEO.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'The front end is built with Next.js and React Compiler. The implemented caching and automatic revalidation mechanisms work together with data managed in Payload CMS, ensuring the highest possible performance and always up-to-date content.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            type: 'paragraph',
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'The following principles were adopted as an additional challenge 😊:',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
            textStyle: '',
            textFormat: 0,
          },

          {
            tag: 'ul',
            type: 'list',
            start: 1,
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                type: 'listitem',
                value: 1,
                checked: false,
                format: 'justify',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Minimal use of libraries',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: '- The appearance and functionality of all components are custom-built',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 2,
                checked: false,
                format: 'justify',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Maintained coding standards',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: '- ',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: 'The code is 100% typed, consistently formatted, and generic',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                type: 'listitem',
                value: 3,
                checked: false,
                format: 'justify',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Human-written code',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    mode: 'normal',
                    text: '- The application is not just another result of vibe coding',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },

                  {
                    type: 'linebreak',
                    version: 1,
                  },
                ],
                direction: null,
              },
            ],
            listType: 'bullet',
            direction: null,
            textFormat: 1,
          },
        ],
        direction: null,
      },
    },
  },
};
