import type { ProjectSeedEditorState } from '../../interfaces/projectSeedData';

export const fullStackNurseryWebAppContentPl: ProjectSeedEditorState = {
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
            text: 'Aplikacja stanowi kompletne rozwiązanie e-commerce/informacyjne dla placówki opieki dziennej, łącząc nowoczesne technologie front-endu (React.js, Vite, Zustand, Ant Design) z elastycznym systemem CMS (Sanity) i niezawodnym back-endem (Express.js, Nodemailer). Silny nacisk na optymalizację SEO, wydajność oraz responsywność przekłada się na wysokie wyniki w audytach jakości i bardzo dobre pozycjonowanie. Wdrożenie rozwiązania daje właścicielowi żłobka pełną kontrolę nad treścią strony bez konieczności angażowania developerów w zmianę każdego szczegółu.',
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
        format: '',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Architektura Projektu',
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
            text: 'Aplikacja zbudowana została w architekturze trójwarstwowej: front-end, back-end oraz headless CMS. Podział ten umożliwia niezależne rozwijanie poszczególnych warstw oraz łatwą edycję treści bez konieczności wdrażania zmian w kodzie produkcyjnym. Front-end, implementowany w React.js, komunikuje się bezpośrednio z systemem CMS Sanity poprzez REST API, a wszelkie operacje wymagające przetwarzania na serwerze (w szczególności wysyłanie wiadomości e-mail z formularzy) trafiają do back-end API opartego na Express.js.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Warstwa Front-end',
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
            text: 'Front-end aplikacji został zbudowany z wykorzystaniem React.js wraz z TypeScript. Narzędziem budowania jest Vite. Architektura front-endu opiera się na modułowych komponentach organizowanych hierarchicznie: wspólne komponenty, komponenty layoutu oraz moduły powiązane z poszczególnymi sekcjami strony.',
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
            text: 'Zarządzanie stanem aplikacji realizowane jest za pomocą Zustand - lekkiej biblioteki do zarządzania globalnymi stanami. Do pobierania i cachowania danych z API zastosowano React Query (@tanstack/react-query), co pozwala na efektywne zarządzanie żądaniami asynchronicznymi i redukcję niepotrzebnych zapytań do serwera. Interfejs użytkownika implementowany jest z wykorzystaniem Ant Design - kompleksowej biblioteki komponentów UI opartej na design systemie, zapewniającej spójność wizualną i dostępność.',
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
            text: 'Front-end zawiera bogatą funkcjonalność polegającą na renderowaniu zawartości z CMS (artykuły, galerie, harmonogramy dnia itd.) oraz obsługę formularzy aplikacyjnych z walidacją po stronie klienta. Dane osobowe z formularzy przesyłane są do back-endu zaszyfrowane przy użyciu klucza publicznego, a deszyfrowanie odbywa się wyłącznie po stronie serwera.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Warstwa Back-end',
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
            text: 'Back-end implementowany jest w Express.js wraz z TypeScript, działając na Node.js. Zadaniem tego API jest obsługa wysyłania wiadomości e-mail z formularzy zgłoszeniowych. Komunikacja z front-endem zabezpieczona jest konfiguracją CORS, a dane przychodzące poddawane są deszyfrowaniu przy użyciu klucza prywatnego przechowywanego wyłącznie na serwerze.',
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
            text: 'Dane z formularza walidowane są po stronie serwera przy użyciu bibliotek class-transformer i class-validator, co zapewnia bezpieczeństwo i spójność. Wysyłanie e-maili realizowane jest poprzez Nodemailer, skonfigurowany dla rzeczywistego serwera SMTP z autentykacją. Każda wiadomość zawiera sformatowany HTML z danymi opartymi o dane uzupełnionego formularza.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Panel Administracyjny CMS - Sanity',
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
            text: 'System CMS oparty jest na Sanity Clean Content Studio - platformie headless CMS umożliwiającej strukturalne zarządzanie zawartością bez konieczności dostępu do kodu źródłowego. Interfejs edytora dostosowany jest do warunków lokalnych - zainstalowano polską lokalizację Sanity, dzięki czemu personel żłobka pracuje w naturalnym dla siebie języku.',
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
            text: 'Schemat zawartości obejmuje 16 typów dokumentów odpowiadających poszczególnym sekcjom strony: informacje o żłobku (wizja, zespół), harmonogramy dnia, opisy posiłków, listę opłat, program edukacyjny, kalendarz dni wolnych, dokumenty, galeria zdjęć, aktualności, FAQ, oraz dane formularza zgłoszeniowego. Każdy typ dokumentu posiada typowane pola zawierające tekst, obrazy, bloki tekstu sformatowanego (Portable Text), geograficzne dane lokalizacji oraz relacje do innych dokumentów.',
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
            text: 'Pełna edytowalność zawartości oznacza, że właściciel strony może niezależnie aktualizować niemal każdy element interfejsu - od tekstu stron, poprzez zdjęcia w galerii, harmonogramy i opłaty, do wiadomości na głównej stronie. Zmiany wprowadzone w CMS natychmiast odzwierciedlają się w aplikacji front-endu dzięki integracji z Sanity Client API.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Optymalizacja Wydajności i SEO',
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
            text: 'Aplikacja zbudowana została z naciskiem na optymalizację wydajności i widoczność w wyszukiwarkach. Vite automatycznie dzieli kod na części (chunks), co pozwala na progresywne ładowanie zasobów. W konfiguracji buildu zastosowano zaawansowany splitting, izolujący biblioteki zewnętrzne do osobnych plików. Front-end renderowany jest jako Single Page Application, lecz z pełnym wsparciem dla Server-Side Rendering przygotowanym na potrzeby SEO (metatagi, structured data).',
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
            text: 'Wyniki audytów Lighthouse potwierdzają wysoką jakość implementacji: wyniki SEO mieszczą się konsekwentnie na poziomie maksymalnym, co przełożyło się na bardzo wysokie pozycjonowanie w wyszukiwarce Google zaraz po wdrożeniu. Responsywność aplikacji zapewnia prawidłowy wyświetlanie na urządzeniach o różnych rozmiarach ekranu, od mobilnych po desktopowe, przy zachowaniu wydajności.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Wdrożenie Aplikacji',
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
            text: 'Aplikacja wdrożona została na platformie cyber_Folks, usługodawcy zapewniającego zarówno hosting dla Node.js (na którym uruchomiony jest back-end API), jak i dostęp do serwera SMTP skonfigurowanego z autentykacją. Front-end aplikacji dostępny jest na dedykowanej domenie, podczas gdy API działające na osobnym porcie obsługuje żądania POST z szyfrowanymi danymi formularzami.',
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
            text: 'Proces deploymentu CMS (Sanity) realizowany jest poprzez komendy build i deploy wbudowane w CLI Sanity, które kompilują studio i wdrażają je na serwach Sanity. Front-end budowany jest przy pomocy Vite, generując optymalizowany bundle produkcyjny, a back-end kompilowany jest z TypeScript do JavaScriptu i testowany lokalnie przed wdrożeniem.',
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
    ],
    direction: null,
  },
};

export const fullStackNurseryWebAppContentEn: ProjectSeedEditorState = {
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
            text: 'The application is a complete e-commerce/information solution for a childcare facility, combining modern front-end technologies (React.js, Vite, Zustand, Ant Design) with a flexible CMS (Sanity) and a reliable back-end (Express.js, Nodemailer). A strong focus on SEO optimization, performance, and responsiveness translates into high scores in quality audits and very good search engine rankings. Implementing this solution gives the nursery owner full control over the website content without the need to involve developers in changing every detail.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Project Architecture',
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
            text: 'The application was built using a three-tier architecture: front-end, back-end, and headless CMS. This separation allows each layer to be developed independently and content to be easily edited without requiring changes to the production code. The front-end, implemented in React.js, communicates directly with the Sanity CMS through its REST API, while all operations requiring server-side processing (in particular, sending emails from forms) are handled by the Express.js-based back-end API.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Front-end Layer',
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
            text: "The application's front-end was built using React.js and TypeScript. Vite is used as the build tool. The front-end architecture is based on modular components organized hierarchically: shared components, layout components, and modules associated with individual website sections.",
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
            text: 'Application state management is handled using Zustand - a lightweight global state management library. React Query (@tanstack/react-query) is used for fetching and caching API data, enabling efficient management of asynchronous requests and reducing unnecessary server requests. The user interface is implemented using Ant Design - a comprehensive UI component library based on a design system, ensuring visual consistency and accessibility.',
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
            text: 'The front-end provides extensive functionality for rendering content from the CMS (articles, galleries, daily schedules, etc.) and handling application forms with client-side validation. Personal data submitted through forms is sent to the back-end encrypted using a public key, and decryption takes place exclusively on the server side.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Back-end Layer',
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
            text: 'The back-end is implemented using Express.js and TypeScript, running on Node.js. The purpose of this API is to handle email delivery from application forms. Communication with the front-end is secured through CORS configuration, and incoming data is decrypted using a private key stored exclusively on the server.',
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
            text: 'Form data is validated on the server side using the class-transformer and class-validator libraries, ensuring security and consistency. Emails are sent using Nodemailer, configured to work with a real SMTP server with authentication. Each message contains formatted HTML with data based on the submitted form.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'CMS Administration Panel - Sanity',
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
            text: 'The CMS is based on Sanity Clean Content Studio - a headless CMS platform that enables structured content management without requiring access to the source code. The editor interface is adapted to local requirements - the Polish localization of Sanity has been installed, allowing nursery staff to work in their native language.',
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
            text: 'The content schema includes 16 document types corresponding to individual website sections: nursery information (vision, team), daily schedules, meal descriptions, a fee list, educational program, days off calendar, documents, photo gallery, news, FAQ, and application form data. Each document type contains typed fields supporting text, images, rich text blocks (Portable Text), geographical location data, and relationships with other documents.',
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
            text: 'Full content editability means that the website owner can independently update almost every interface element - from page text, through gallery images, schedules and fees, to messages on the homepage. Changes made in the CMS are immediately reflected in the front-end application thanks to integration with the Sanity Client API.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Performance and SEO Optimization',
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
            text: 'The application was built with a strong focus on performance optimization and search engine visibility. Vite automatically splits the code into chunks, allowing resources to be loaded progressively. Advanced code splitting has been implemented in the build configuration, isolating external libraries into separate files. The front-end is rendered as a Single Page Application, but with full support for Server-Side Rendering prepared for SEO purposes (meta tags, structured data).',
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
            text: "Lighthouse audit results confirm the high quality of the implementation: SEO scores consistently reach the maximum level, resulting in very high Google search rankings shortly after deployment. The application's responsiveness ensures proper display on devices with different screen sizes, from mobile to desktop, while maintaining performance.",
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Application Deployment',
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
            text: "The application was deployed on the cyber_Folks platform, a service provider offering both Node.js hosting (on which the back-end API runs) and access to an SMTP server configured with authentication. The application's front-end is available on a dedicated domain, while the API running on a separate port handles POST requests containing encrypted form data.",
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
            text: "The CMS (Sanity) deployment process is performed using the build and deploy commands built into the Sanity CLI, which compile the studio and deploy it to Sanity's servers. The front-end is built using Vite, generating an optimized production bundle, while the back-end is compiled from TypeScript to JavaScript and tested locally before deployment.",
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
    ],
    direction: null,
  },
};
