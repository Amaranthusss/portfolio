import type { ProjectSeedEditorState } from '../../interfaces/projectSeedData';

export const portfolioApplicationContentPl: ProjectSeedEditorState = {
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
            text: 'Strona ta to coś więcej niż zwyczajna wizytówka - to w pełni autorska, produkcyjna aplikacja typu full-stack stworzona z myślą o prezentacji mojego doświadczenia zawodowego jako ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Senior Full-stack TypeScript Developera',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. Dane przechowywane są w bazie i zarządzane przez CMS. Wspólnym elementem modelów są umiejętności: można przypisać je do projektów, etapów doświadczenia i edukacji, certyfikatów oraz publikacji, a następnie wykorzystać do wyszukiwania powiązanych treści.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Założenia projektowe',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },

      {
        tag: 'ul',
        type: 'list',
        start: 1,
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            type: 'listitem',
            value: 1,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Ograniczone użycie bibliotek do minimum - wygląd oraz mechanizmy wszystkich komponentów są autorskie',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },

          {
            type: 'listitem',
            value: 2,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Utrzymane standardy prowadzenia kodu - kod jest w 100% typowany, jednolicie formatowany oraz generyczny',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },

          {
            type: 'listitem',
            value: 3,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Kod pisany przez człowieka - aplikacja nie jest kolejnym rezultatem vibe codingu',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },
        ],
        listType: 'bullet',
        direction: null,
      },

      {
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Architektura aplikacji',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Aplikacja została zbudowana w oparciu o Next.js, React.js, TypeScript, PostgreSQL oraz Payload CMS. Next.js odpowiada za routing oraz renderowanie stron, a komponenty klienckie obsługują interaktywne części interfejsu, takie jak wyszukiwarka i ustawienia wyglądu. W konfiguracji projektu włączony jest React Compiler. Warstwa serwerowa pobiera dane przez API Payload CMS. Dokumenty zwracane przez CMS są następnie mapowane do modeli wykorzystywanych przez aplikację. Pozwala to oddzielić strukturę danych edytowanych w panelu administracyjnym od danych przekazywanych komponentom (DTO). Payload CMS udostępnia panel administracyjny oraz API. Dane są przechowywane w PostgreSQL, natomiast pliki multimedialne obsługuje integracja z Vercel Blob.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Zarządzanie treścią',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Payload CMS oparty o edytor Lexical pozwala na modyfikacje zawartości strony z poziomu panelu administracyjnego. Oprócz standardowego formatowania tekstu opisy mogą zawierać zarejestrowane bloki renderowane przez komponenty React. Dzięki temu treść i elementy interaktywne można łączyć w jednym artykule, bez umieszczania całej jego zawartości w kodzie komponentu. Interfejs i model treści obsługują język polski oraz angielski. Za lokalizację interfejsu odpowiada next-intl, natomiast tłumaczenia danych są przechowywane w Payload CMS. Poszczególne wersje językowe treści są uzupełniane niezależnie.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Buforowanie i aktualizacja danych',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Serwisy pobierające dane wykorzystują mechanizmy buforowania Next.js. Wpisy pamięci podręcznej są oznaczane tagami zależnymi m.in. od rodzaju danych, języka lub identyfikatora projektu. Zmiany wprowadzane w Payload uruchamiają odpowiednie mechanizmy rewalidacji. Dzięki temu aplikacja może korzystać z buforowanych danych, a po edycji treści oznaczyć powiązane wpisy do odświeżenia. Dostępny jest również zabezpieczony endpoint do rewalidacji układu strony.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Model danych i wyszukiwanie',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Umiejętności pełnią funkcję wspólnych metadanych - ta sama umiejętność może być powiązana z wieloma elementami portfolio, bez konieczności definiowania jej nazwy i opisu oddzielnie w każdej sekcji. Wyszukiwarka przyjmuje wybrany zestaw umiejętności i przeszukuje kilka kolekcji jednocześnie. Wyniki są grupowane według rodzaju treści: doświadczenia, edukacji, certyfikatów, projektów i publikacji. Do wyników trafiają pozycje powiązane z co najmniej jedną z wybranych umiejętności. Aby nie wybierać każdej technologii ręcznie, przygotowano profile odpowiadające wybranym obszarom pracy, np. front-end lub back-end. Wybranie profilu zaznacza przypisane do niego umiejętności. Zestaw można dowolnie modyfikować.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Formularz kontaktowy',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },

      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Formularz kontaktowy składa się z części klienckiej oraz endpointu API odpowiedzialnego za przetworzenie zgłoszenia i wysłanie wiadomości e-mail. Przed wysłaniem dane formularza są walidowane w przeglądarce. Poprawne zgłoszenie trafia jako żądanie JSON do endpointu aplikacji, który ponownie sprawdza strukturę danych, rodzaj zgłoszenia, długość pól oraz format adresu e-mail. Po walidacji endpoint przygotowuje wiadomość HTML i przekazuje ją do usługi Resend. Klucz API oraz adres odbiorcy są pobierane z konfiguracji środowiska i nie są udostępniane przeglądarce.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Wydajność, dostępność i SEO',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Interfejs został przygotowany z myślą o różnych rozmiarach ekranów. Użytkownik może zmienić motyw, kontrast oraz rozmiar tekstu. W pomiarze Lighthouse aplikacja uzyskała 100 punktów w każdej z kategorii: Performance, Accessibility, Best Practices i SEO.',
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
        type: 'block',

        fields: {
          id: '6b17f73bb7c02c7df1aad4d6',
          blockName: '',
          blockType: 'portfolioLighthouseCategories',
        },
        format: '',
        version: 2,
      },

      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,

        children: [],
        direction: null,
        textStyle: '',
        textFormat: 0,
      },
    ],
    direction: null,
  },
};

export const portfolioApplicationContentEn: ProjectSeedEditorState = {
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
            text: 'This website is more than a simple online profile - it is a fully custom-built, production full-stack application designed to showcase my professional experience as a ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
          {
            mode: 'normal',
            text: 'Senior Full-stack TypeScript Developer',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },
          {
            mode: 'normal',
            text: '. Data is stored in a database and managed through a CMS. Skills are a common element across the data models: they can be assigned to projects, stages of professional experience and education, certifications, and publications, and then used to search for related content.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Design Principles',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },
      {
        tag: 'ul',
        type: 'list',
        start: 1,
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            type: 'listitem',
            value: 1,
            format: 'justify',
            indent: 0,
            version: 1,
            children: [
              {
                mode: 'normal',
                text: 'Minimal use of external libraries - the appearance and behavior of all components are custom-built.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },
          {
            type: 'listitem',
            value: 2,
            format: 'justify',
            indent: 0,
            version: 1,
            children: [
              {
                mode: 'normal',
                text: 'Consistent coding standards - the code is fully typed, consistently formatted, and generic.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },
          {
            type: 'listitem',
            value: 3,
            format: 'justify',
            indent: 0,
            version: 1,
            children: [
              {
                mode: 'normal',
                text: 'Human-written code - the application is not another product of vibe coding.',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },
            ],
            direction: null,
          },
        ],
        listType: 'bullet',
        direction: null,
      },
      {
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Application Architecture',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },
      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'The application is built with Next.js, React.js, TypeScript, PostgreSQL, and Payload CMS. Next.js handles routing and page rendering, while client-side components provide interactive features such as search and appearance settings. React Compiler is enabled in the project configuration. The server layer retrieves data through the Payload CMS API. Documents returned by the CMS are then mapped to models used by the application. This separates the data structures edited in the admin panel from the data passed to components as DTOs. Payload CMS provides the admin panel and API. Data is stored in PostgreSQL, while media files are handled through the Vercel Blob integration.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Content Management',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },
      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Payload CMS, together with the Lexical editor, allows website content to be modified through the admin panel. In addition to standard text formatting, descriptions can contain registered blocks rendered by React components. This makes it possible to combine content and interactive elements in a single article without placing the entire article in component code. The interface and content model support Polish and English. Interface localization is handled by next-intl, while content translations are stored in Payload CMS. Each language version is maintained independently.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Caching and Data Updates',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },
      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Data-fetching services use Next.js caching mechanisms. Cache entries are assigned tags based on factors such as data type, language, or project identifier. Changes made in Payload trigger the appropriate revalidation mechanisms. This allows the application to use cached data while marking related entries for refresh after content is edited. A protected endpoint is also available for revalidating the page layout.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Data Model and Search',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },
      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Skills serve as shared metadata - the same skill can be linked to multiple portfolio items without defining its name and description separately in each section. The search feature accepts a selected set of skills and searches several collections at once. Results are grouped by content type: experience, education, certifications, projects, and publications. Results include items associated with at least one of the selected skills. To avoid selecting each technology manually, predefined profiles represent areas of work such as front-end or back-end development. Selecting a profile selects its associated skills, and the set can be modified freely.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Contact Form',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },
      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'The contact form consists of a client-side interface and an API endpoint responsible for processing the request and sending an email. Before submission, the form data is validated in the browser. A valid submission is sent as a JSON request to the application endpoint, which checks the data structure, request type, field lengths, and email address format again. After validation, the endpoint prepares an HTML email and passes it to Resend. The API key and recipient address are read from the environment configuration and are not exposed to the browser.',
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
        tag: 'h2',
        type: 'heading',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'Performance, Accessibility, and SEO',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
      },
      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,
        children: [
          {
            mode: 'normal',
            text: 'The interface is designed for a range of screen sizes. Users can change the theme, contrast, and text size. In a Lighthouse audit, the application scored 100 points in each category: Performance, Accessibility, Best Practices, and SEO.',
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
        type: 'block',
        fields: {
          id: '6b1809e6b7c02c7df1aad4d8',
          blockName: '',
          blockType: 'portfolioLighthouseCategories',
        },
        format: '',
        version: 2,
      },
      {
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        children: [],
        direction: null,
        textStyle: '',
        textFormat: 0,
      },
    ],
    direction: null,
  },
};
