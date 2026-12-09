import type { ProjectSeedEditorState } from '../../interfaces/projectSeedData';

export const curriculumVitaeGeneratorContentPl: ProjectSeedEditorState = {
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
            text: 'Generator CV to aplikacja webowa umożliwiająca szybkie i intuicyjne tworzenie spersonalizowanych dokumentów curriculum vitae w formacie PDF. Użytkownik wypełnia formularz interaktywny, a aplikacja generuje gotowy dokument w czasie rzeczywistym. Kluczową cechą jest brak przechowywania danych - cała logika działa po stronie klienta, a użytkownik może zaoszczędzać konfigurację offline jako plik JSON i ładować ją ponownie. Aplikacja wspiera trzy języki (polski, angielski, niemiecki), oferuje konfigurowalną paletę kolorów i różne warianty layoutu dostosowane do urządzenia użytkownika.',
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
            text: 'Architektura projektu',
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
            text: 'Aplikacja jest czystym front-endem zbudowanym na React.js wraz z TypeScript, gdzie zarządzanie stanem globalnym stanowi fundament całej architektury. Projekt wykorzystuje trzy niezależne magazyny (store) zaimplementowane za pomocą Zustand: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useProfileStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' przechowuje wszystkie dane profilu (imię, nazwisko, doświadczenie, edukacja itd.), ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useColorsStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' zarządza paletą kolorów interfejsu i previewu PDF, oraz ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useFormStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' pośredniczy w komunikacji między formularzem, a magazynem profilu. Każdy ze store wyposażony jest w funkcje sygnalizacyjne (',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'signalProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'triggerSignalProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '), które wyzwalają odświeżenia komponentów abonentów bez konieczności pełnego przesłania danych - to gwarantuje wydajne aktualizacje i eliminuje niepotrzebne renderowania.',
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
            text: 'Struktura komponentów jest zorganizowana wokół jedynego modułu - modułu generatora, który integruje trzy główne części: panel edycji kolorów, formularz z danymi CV oraz podgląd PDF. Moduł ten zawiera logikę przełączania się pomiędzy widokiem desktopowym, a widokiem mobilnym.',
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
            text: 'Generowanie PDF i wygląd dokumentu',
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
            text: 'Generowanie PDF realizuje biblioteka PdfMake, która konstruuje definicję dokumentu, jako strukturę JavaScript zawierającą zawartość, formatowanie, marginesy i style. Każdy element CV generowany jest przez dedykowany hook, który transformuje dane z profilu na format zgodny z PdfMake. Dokument jest zawsze formatowany na rozmiar strony A4, co gwarantuje spójny wygląd niezależnie od przeglądarki. Wygląd CV jest determinowany przez konfigurację kolorów. Wszystkie zmiany są widoczne w rzeczywistym czasie w podglądzie lub w zależności od wybranego trybu odświeżania (przy każdej zmianie / zbiorczo z opóźnieniem przy każdej zmianie / na żądanie).',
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
            text: 'Zapis i wczytywanie profilu',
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
            text: 'Użytkownik może zapisać bieżący stan profilu (wszystkie dane i kolory), jako plik JSON na swoim komputerze. Funkcja ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'saveProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' w ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useProfileStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' zbiera bieżące dane profilu i kolory, opakowuje je w obiekt JSON z metadanymi (timestamp, język), konwertuje na blob i wyzwala pobranie pliku. Natomiast funkcja ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'loadProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' wykonuje odwrotny proces - otwiera okno dialogowe wyboru pliku, czyta JSON, mapuje pola dat z formatu ISO string na obiekty DayJs, waliduje dane i wczytuje je z powrotem do store. Tym sposobem użytkownik może przerwać pracę, zapisać konfigurację offline i wznowić ją w dowolnym momencie bez połączenia z serwerem i bez utraty danych.',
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
            text: 'Zarządzanie stanem i optymalizacje',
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
            text: 'Zarządzanie stanami jest zrealizowane w taki sposób, że zmiany danych w formularzu trafiają bezpośrednio do ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useProfileStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', a komponenty subskrybujące te zmiany otrzymują selektywnie tylko interesujące je części stanu. Dzięki temu każdy komponent renderuje się tylko wtedy, gdy jego dane rzeczywiście się zmienią. Formularz wykrywa każdą zmianę i aktualizuje store, jednocześnie pomijając nadmierne aktualizacje - jeśli zmienia się jedna sekcja, funkcja aktualizuje wyłącznie tę sekcję, omijając pozostałe.',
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
            text: 'Komponent ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Preview',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' jest zoptymalizowany poprzez rozdzielenie logiki generowania PDF na wiele hoków (',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useDocumentDefinition',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useIndex',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useFullName',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useExperience',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' itd.), każdy odpowiada za konkretny fragment dokumentu i subskrybuje tylko te części profilu, którą potrzebuje. Komponent ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Preview',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' sam się nie renderuje ponownie, dopóki dane w subskrybowanej części store się nie zmienią, gwarantuje to, że PDF nie regeneruje się na każde kliknięcie w interfejsie, tylko gdy faktycznie zmienią się dane zawartości.',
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
            text: 'Obsługa języków i lokalizacja',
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
            text: 'Aplikacja wspiera trzy języki: polski, angielski i niemiecki. Tłumaczenia realizowane są poprzez i18next z back-endem HTTP, który ładuje pliki tłumaczeń z publicznego folderu projektu. Każdy język ma odrębny plik JSON zawierający wszystkie klucze i wartości tłumaczeń. TypeScript jest zintegrowany z systemem i18n dzięki skryptowi ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'update-translations-types',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', który generuje typy TypeScript na podstawie pliku referencyjnego wersji angielskiej. Oprócz tekstów, języki wpływają także na formatowanie dat poprzez integrację z DayJs - biblioteka posiada lokale dla każdego wspieranego języka, co automatycznie dostosowuje format daty.',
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
            text: 'Interfejs użytkownika i komponenty',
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
            text: 'Interfejs bazuje na bibliotece Ant Design, która dostarcza gotowe produkcyjnie komponenty. Niestandardowe komponenty to głównie wrappery dla AntDesign. Przykładowo DatePickerFormItem to połączenie DatePicker z Form.Item, które automatycznie obsługuje walidację i inne cechy formularza. Formularz zawiera sekcje do edycji podstawowych danych (imię, nazwisko, email, mobile), doświadczenia zawodowego, edukacji, kwalifikacji, publikacji oraz referencji. Każda sekcja listy (np. doświadczenie, edukacja) zaimplementowana jest, jako komponent draggable list, który pozwala na zmianę kolejności elementów za pomocą myszki lub dotyku realizowaną przez bibliotekę @dnd-kit.',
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
            text: 'Wdrażanie Aplikacji',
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
            text: 'Deployment realizowany jest przez GitHub Actions - workflow deploy.yml jest wyzwalany na każdy push do gałęzi ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'master',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. Workflow buduje projekt, przechowuje cache, a następnie wdraża zawartość folderu buildu bezpośrednio na GitHub Pages przy użyciu akcji actions-gh-pages. Aplikacja jest dostępna publicznie, online pod adresem ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            type: 'autolink',

            fields: {
              url: 'https://amaranthusss.github.io/curriculum-vitae-generator/',
              linkType: 'custom',
              newTab: true,
            },
            format: '',
            indent: 0,
            version: 2,

            children: [
              {
                mode: 'normal',
                text: 'https://amaranthusss.github.io/curriculum-vitae-generator/',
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
            mode: 'normal',
            text: ' bez żadnych dodatkowych kosztów, ani wymagań instalacji po stronie użytkownika.',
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
            text: 'Technologie i biblioteki',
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
            text: 'Stack technologiczny obejmuje React.js jako framework, TypeScript do statycznego typowania, Zustand do zarządzania stanem, AntDesign do komponentów UI, PdfMake do generowania PDF, i18next do localization, DayJs do manipulacji datami, Vite do bundlowania i developerskiego serwera, ESLint i TypeScript do statycznej analizy kodu, oraz SCSS do stylów. Zależności są zarządzane za pomocą Yarn.',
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

export const curriculumVitaeGeneratorContentEn: ProjectSeedEditorState = {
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
            text: "The CV Generator is a web application that enables the quick and intuitive creation of personalized curriculum vitae documents in PDF format. The user fills out an interactive form, and the application generates the finished document in real time. Its key feature is the absence of data storage - all logic runs on the client side, and the user can save the configuration offline as a JSON file and load it again later. The application supports three languages (Polish, English, German), offers a configurable color palette, and provides various layout options adapted to the user's device.",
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
            text: 'The application is a pure front-end solution built with React.js and TypeScript, where global state management forms the foundation of the entire architecture. The project uses three independent stores implemented with Zustand: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useProfileStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' stores all profile data (first name, last name, experience, education, etc.), ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useColorsStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' manages the color palette of the interface and PDF preview, and ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useFormStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' mediates communication between the form and the profile store. Each store is equipped with signaling functions (',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'signalProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'triggerSignalProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '), which trigger updates of subscribed components without requiring the entire data set to be passed - this ensures efficient updates and eliminates unnecessary re-renders.',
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
            text: 'The component structure is organized around a single module - the generator module, which integrates three main parts: the color editing panel, the CV data form, and the PDF preview. This module contains the logic for switching between the desktop view and the mobile view.',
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
            text: 'PDF Generation and Document Appearance',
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
            text: 'PDF generation is handled by the PdfMake library, which constructs the document definition as a JavaScript structure containing content, formatting, margins, and styles. Each CV element is generated by a dedicated hook that transforms profile data into a format compatible with PdfMake. The document is always formatted to A4 page size, ensuring a consistent appearance regardless of the browser. The CV appearance is determined by the color configuration. All changes are visible in real time in the preview, depending on the selected refresh mode (on every change / collectively with a delay after each change / on demand).',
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
            text: 'Saving and Loading Profiles',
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
            text: 'The user can save the current profile state (all data and colors) as a JSON file on their computer. The ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'saveProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' function in ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useProfileStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' collects the current profile data and colors, wraps them in a JSON object with metadata (timestamp, language), converts it into a blob, and triggers the file download. The ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'loadProfile',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' function performs the reverse process - it opens a file selection dialog, reads the JSON file, maps date fields from ISO string format to DayJs objects, validates the data, and loads it back into the store. This allows the user to interrupt their work, save the configuration offline, and resume it at any time without a server connection or data loss.',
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
            text: 'State Management and Optimizations',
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
            text: 'State management is implemented so that changes to form data are sent directly to ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useProfileStore',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', while components subscribing to these changes receive only the specific parts of the state they are interested in. This ensures that each component re-renders only when its data actually changes. The form detects every change and updates the store while avoiding excessive updates - if one section changes, the function updates only that section, leaving the others untouched.',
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
            text: 'The ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Preview',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' component is optimized by splitting the PDF generation logic into multiple hooks (',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useDocumentDefinition',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useIndex',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useFullName',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'useExperience',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', etc.), each responsible for a specific part of the document and subscribing only to the profile data it requires. The ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Preview',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' component itself does not re-render until the data in its subscribed part of the store changes. This ensures that the PDF is not regenerated on every interface click, but only when its content data actually changes.',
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
            text: 'Language Support and Localization',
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
            text: "The application supports three languages: Polish, English, and German. Translations are handled through i18next with an HTTP backend that loads translation files from the project's public folder. Each language has a separate JSON file containing all translation keys and values. TypeScript is integrated with the i18n system through the ",
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'update-translations-types',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' script, which generates TypeScript types based on the English reference file. In addition to text, languages also affect date formatting through integration with DayJs - the library provides locales for each supported language, which automatically adjusts the date format.',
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
            text: 'User Interface and Components',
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
            text: 'The interface is based on the Ant Design library, which provides production-ready components. Custom components are primarily wrappers around Ant Design. For example, DatePickerFormItem combines DatePicker with Form.Item, automatically handling validation and other form features. The form contains sections for editing basic information (first name, last name, email, mobile), professional experience, education, qualifications, publications, and references. Each list section (e.g. experience, education) is implemented as a draggable list component that allows items to be reordered using a mouse or touch input, powered by the @dnd-kit library.',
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
            text: 'Deployment is handled through GitHub Actions - the deploy.yml workflow is triggered on every push to the ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'master',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' branch. The workflow builds the project, stores the cache, and then deploys the contents of the build folder directly to GitHub Pages using the actions-gh-pages action. The application is publicly available online at ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            id: '6b195299df728a8afbf244ad',
            type: 'link',

            fields: {
              url: 'https://amaranthusss.github.io/curriculum-vitae-generator/',
              newTab: true,
              linkType: 'custom',
            },
            format: '',
            indent: 0,
            version: 3,

            children: [
              {
                mode: 'normal',
                text: 'https://amaranthusss.github.io/curriculum-vitae-generator/',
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
            mode: 'normal',
            text: " at no additional cost and without requiring any installation on the user's side.",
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
            text: 'Technologies and Libraries',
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
            text: 'The technology stack includes React.js as the framework, TypeScript for static typing, Zustand for state management, Ant Design for UI components, PdfMake for PDF generation, i18next for localization, DayJs for date manipulation, Vite for bundling and the development server, ESLint and TypeScript for static code analysis, and SCSS for styling. Dependencies are managed using Yarn.',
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
