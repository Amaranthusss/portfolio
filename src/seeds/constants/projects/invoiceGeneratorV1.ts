import type { ProjectSeedEditorState } from '../../interfaces/projectSeedData';

export const invoiceGeneratorV1ContentPl: ProjectSeedEditorState = {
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
            text: 'Generator Faktur to aplikacja webowa służąca do generowania faktur oraz protokołów robót w formie plików PDF. System pozwala niezależnym kontrahentom i małym firmom na automatyzację dokumentacji finansowej, zaczynając od rejestracji klientów przez generowanie faktur z automatycznym obliczaniem podatku VAT, aż po wysyłanie dokumentów e-mailem i analizę przychodu. Aplikacja działa całkowicie w przeglądarce i na serwerze (nie wymaga instalacji dodatkowych programów). Wszystkie dane przechowywane są w bazie danych SQLite osadzonej w aplikacji, co zapewnia niezależność od zewnętrznych usług. Głównym celem była automatyzacja zadań powtarzających się dla przedsiębiorców: zamiast ręcznie wypełniać szablony Word czy Excel, użytkownik wybiera klienta z listy, podaje usługi, ustawia parametry faktury i klikając przycisk, otrzymuje gotowy PDF. System zajmuje się wszystkim pozostałym - obliczeniami podatkowych, formatowaniem, archiwizacją.',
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
            text: 'Moduły Aplikacji',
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
            text: 'Aplikacja podzielona jest na cztery główne moduły funkcjonalne. ',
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
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Moduł Strona Główna ',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: '- generowanie faktur - tutaj użytkownik tworzy nowe faktury, interfejs zawiera dwa główne obszary: formularz danych faktury oraz podgląd gotowej faktury PDF. Formularz danych składa się z paska konfiguracji (pola numeru faktury, daty, terminu płatności, metody płatności); tabeli listy klientów; oraz tabeli z możliwością definiowania usług / towarów wprowadzając nazwę oraz kwotę NETTO.',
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
                text: 'Moduł Ustawienia ',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: '- ustawienia danych firmy - nazwa, drugi egzemplarz nazwy (podnazwa), adres, miasto, numer telefonu, NIP, numer konta bankowego, nazwa banku. Dane te przechowywane są w tabeli w bazie danych i dołączane są do każdej faktury, jako dane wystawcy.',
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
                text: 'Moduł Archiwum ',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: '- czytanie archiwalnych faktur i analityka - pokazuje strukturę przechowywanych faktur pogrupowaną po latach i miesiącach. Użytkownik może wybrać zakres dat i wyrenderować wykres przychodu. Aplikacja ładuje archiwalny PDF, ekstrahuje kwoty i daty, oraz aggreguje je do wykresu słupkowego lub liniowego.',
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
            value: 4,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Moduł Błędu',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' - obsługa błędów - jeśli coś pójdzie nie tak (np. brak połączenia z serwerem, zły format danych), aplikacja wyświetla komunikat błędu zamiast poprzyznawania się wyświetlić czarny ekran.',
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
        textFormat: 1,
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
            text: 'Architektura Aplikacji',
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
            text: 'Front-end napisany w React.js odpowiada za szybkie, responsywne generowanie interfejsu użytkownika z zaawansowanymi komponentami. Back-end napisany w Nest.js zapewnia niezawodny serwer REST API do obsługi danych, archiwizacji plików PDF oraz integracji z usługą Gmail. Komunikacja pomiędzy oboma warstwami odbywa się przez REST API. Front-end wysyła żądania HTTP, back-end przetwarza je i zwraca dane w formacie JSON. Jest to standardowy, sprawdzony wzorzec architektoniczny używany w przemyśle.',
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
            text: 'Aplikacja operuje na trzech warstwach: warstwie prezentacji (front-end), warstwie logiki biznesowej i API (back-end) oraz warstwie danych (SQLite). Wszystkie napisane są w TypeScript, dzięki czemu kod jest silnie typowany, zmniejszając przy tym liczbę błędów.',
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
            text: 'Front-end - React.js',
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
            text: 'Generator faktur oparty jest o biblioteki takie jak: DevExtreme, PDFMake oraz menadżer stanów Redux Toolkit.',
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
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'DevExtreme dostarcza gotowe komponenty takie jak DataGrid, Chart, edytory formularzy oraz wiele innych. DataGrid jest tutaj kluczowym komponentem - wyświetla listę klientów z możliwością sortowania, filtrowania i szybkiego wyboru. Chart z DevExtreme renderuje wykresy przychodu w module Archiwum. Edytory formularzy automatycznie walidują dane wejściowe.',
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
                text: "Redux Toolkit to biblioteka do zarządzania stanem aplikacji w React'u. Zamiast przekazywać dane poprzez props w głąb hierarchii komponentów, komponenty mogą bezpośrednio wysyłać żądania do Redux store i subskrybować na zmiany stanu.",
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
                text: 'Generowanie PDF odbywa się po stronie klienta przy użyciu biblioteki PDFMake i jsPDF AutoTable. Użytkownik wypełnia dane faktury, klika przycisk i PDF renderuje się w przeglądarce - bez wysyłania żadnych danych na serwer. To rozwiązanie jest szybkie i bezpieczne, szczególnie jeśli dane zawierają wrażliwe informacje finansowe.',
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
        format: 'left',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Back-end - Nest.js',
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
            text: 'Back-end aplikacji to serwer Node.js napisany w frameworku Nest.js. Framework Nest.js to architektonicznie uporządkowany framework do budowania skalowalnych aplikacji server-side. Inspirowany Angular, wymusza modularną, dekodyowaną strukturę kodu, co ułatwia testowanie i utrzymanie. Back-end został podzielony na moduły: Clients (zarządzanie rejestrem klientów), FirmData (dane własnej firmy), Invoices (obsługa faktur i archiwum) oraz Emails (wysyłanie e-maili). Każdy moduł zawiera kontroler obsługujący endpointy HTTP, serwis zawierający logikę biznesową, oraz entity (definicje tabel bazy danych).',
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
            text: 'Integacja z Gmail realizowana jest przez moduł Emails. Używa biblioteki Nodemailer, która jest standardem do wysyłania e-maili z aplikacji Node.js. Nodemailer łączy się z serwerem SMTP Gmail, loguje się przy użyciu danych przechowywanych w zmiennych środowiskowych i wysyła e-mail z wiadomością oraz PDF w załączniku. Hasło do konta Gmail nie jest przechowywane w bazie danych, tylko w zmiennej środowiskowej serwera, co jest bezpieczniejsze.',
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
            text: 'Baza Danych - SQLite',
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
            text: 'Generator faktur korzysta z SQLite, czyli bazy danych SQL osadzonej w pliku. SQLite nie wymaga osobnego serwera bazy danych jak PostgreSQL czy MySQL, dane przechowywane są w pliku na dysku serwera. Czyli jest to idealny wybór dla aplikacji o tej skali (małej). Schemat bazy danych zawiera trzy główne tabele: dane własnej firmy; rejestr klientów z ich danymi do faktury; oraz archiwum faktur. Synchronizacja schematu bazy danych z definicjami entity w TypeORM odbywa się automatycznie w trybie development - jeśli dodasz nowe pole do entity, TypeORM automatycznie doda kolumnę do tabeli. W produkcji synchronizacja jest wyłączona, aby zapobiec nieumyślnym zmianom schematu. Jest to standard w Nest.js i TypeORM.',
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
            text: 'Przepływ Danych: Praktyczne Scenariusze',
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
            text: 'Scenariusz pierwszy:',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' użytkownik generuje fakturę. Otwiera aplikację, front-end pobiera listę klientów z back-endu (GET /clients). Back-end wysyła listę z bazy danych. Front-end wyświetla ją w tabeli. Użytkownik wybiera klienta z tabeli - Redux store zapamiętuje wybrany rekord. Następnie użytkownik wypełnia formularz z usługami (nazwy i ceny netto), data faktury, termin płatności, itp. Front-end korzysta z danych w Redux store w czasie rzeczywistym - w tym z wcześniej pobranych danych firmy oraz danych wybranego klienta. Każda zmiana uruchamia PDFMake, który na bieżąco oblicza podatek VAT (23%), sumę brutto, formatuje dane i renderuje PDF. Finalnie użytkownik pobiera plik.',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
        textStyle: '',
        textFormat: 1,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Scenariusz drugi:',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: " wysyłanie faktury e-mailem. Front-end wysyła żądanie POST do back-endu z danymi (klient, rok, miesiąc, nazwa pliku PDF). Back-end znajduje plik PDF na dysku, otwiera go, konfiguruje Nodemailer, łączy się z Gmail'em, przygotowuje wiadomość e-mail z załączonym plikiem PDF i wysyła. Front-end otrzymuje potwierdzenie powodzenia.",
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
        textStyle: '',
        textFormat: 1,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Scenariusz trzeci:',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' archiwum i analityka. Użytkownik przechodzi do modułu Archiwum. Front-end wysyła GET /invoices/findAll - backend wówczas skanuje folder invoices/ i odczytuje strukturę lat i miesięcy, następnie dla każdego PDF ekstrahuje tekst przy użyciu biblioteki PDFjs-dist. Z tekstu wydobywa kwotę brutto i datę. Front-end pobiera dane, agreguje je po miesiącach i latach, i renderuje wykres Chart z DevExtreme pokazujący przychód w ujęciu czasowym.',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
        textStyle: '',
        textFormat: 1,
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
            text: 'Narzędzia',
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
            text: 'Obie warstwy (front-end i back-end) napisane są w TypeScript. Konwencje formatowania kodu ujednolicone są przez Prettier - narzędzie do automatycznego formatowania kodu. Back-end dodatkowo korzysta z ESLint - narzędzia do sprawdzania błędów w kodzie. ESLint z pluginem Prettier Integration automatycznie formatuje kod podczas lintingu, co pozwala na jednolity styl bez ręcznego formatowania. Front-end używa domyślnej konfiguracji ESLint z react-app presetem. Strukturalnie kod opiera się na DTO (Data Transfer Objects) - klasy reprezentujące strukturę danych przesyłane między front-endem, a back-endem. Każdy endpoint back-endu definiuje swoje DTO, np. ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'CreateClientDto',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. Frontend zna strukturę DTO i wysyła obiekty kompatybilne ze schematem. TypeScript dodatkowo waliduje te struktury.',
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
            text: 'Wdrażanie: Docker Compose',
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
            text: 'Aby uprościć setup aplikacji, cała infrastruktura zdefiniowana jest w Docker Compose - narzędziu do definiowania i uruchamiania wielu kontenerów Docker. Plik `docker-compose.dev.yml` definiuje dwa serwisy: frontend i backend. Front-end uruchamia się w kontenerze z React dev serverem. Natomiast back-end uruchamia się w oddzielnym kontenerze z Nest.js. Oba kontenery mają zmapowane wolumeny, czyli katalogi lokalne są synchronizowane z katalogami wewnątrz kontenera. To pozwala na edycję kodu na lokalnej maszynie i natychmiastowe widzenie zmian w kontenerach. Uruchomienie całej aplikacji sprowadza się do jednej komendy: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'npm run dev',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '.',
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

export const invoiceGeneratorV1ContentEn: ProjectSeedEditorState = {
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
            text: 'Invoice Generator is a web application designed to generate invoices and work reports in PDF format. The system allows independent contractors and small businesses to automate their financial documentation, starting with client registration, through invoice generation with automatic VAT calculation, and ending with sending documents via email and revenue analysis. The application runs entirely in the browser and on the server (no additional software installation is required). All data is stored in an SQLite database embedded in the application, ensuring independence from external services. The main goal was to automate repetitive tasks for entrepreneurs: instead of manually filling out Word or Excel templates, the user selects a client from a list, enters services, configures invoice parameters, and receives a ready-to-use PDF by clicking a button. The system handles everything else – tax calculations, formatting, and archiving.',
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
            text: 'Application Modules',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'The application is divided into four main functional modules.',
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
                text: 'Home Page Module – Invoice Generation',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – this is where the user creates new invoices. The interface contains two main areas: an invoice details form and a preview of the generated PDF invoice. The details form consists of a configuration bar (invoice number, date, payment due date, and payment method fields); a table containing the client list; and a table allowing the user to define services / products by entering their names and NET amounts.',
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
                text: 'Settings Module – Company Details',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: " – company name, second name instance (subtitle), address, city, phone number, Tax Identification Number (NIP), bank account number, and bank name. This data is stored in a database table and attached to every invoice as the issuer's details.",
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
                text: 'Archive Module – Viewing Archived Invoices and Analytics',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – displays the structure of stored invoices grouped by years and months. The user can select a date range and render a revenue chart. The application loads archived PDFs, extracts amounts and dates, and aggregates them into a bar or line chart.',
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
            value: 4,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Error Module – Error Handling',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – if something goes wrong (e.g. no connection to the server or an incorrect data format), the application displays an error message instead of unexpectedly showing a black screen.',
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
        textFormat: 1,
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
            text: 'Application Architecture',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'The front-end, written in React.js, is responsible for quickly and responsively generating the user interface using advanced components. The back-end, written in Nest.js, provides a reliable REST API server for data handling, PDF file archiving, and integration with the Gmail service. Communication between the two layers takes place through a REST API. The front-end sends HTTP requests, the back-end processes them and returns data in JSON format. This is a standard, well-established architectural pattern used in the industry.',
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
            text: 'The application operates across three layers: the presentation layer (front-end), the business logic and API layer (back-end), and the data layer (SQLite). All of them are written in TypeScript, making the code strongly typed and reducing the number of errors.',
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
            text: 'Front-end – React.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'Invoice Generator is based on libraries such as DevExtreme, PDFMake, and the Redux Toolkit state management library.',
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
                text: 'DevExtreme',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: " provides ready-made components such as DataGrid, Chart, form editors, and many others. DataGrid is a key component here – it displays the client list and allows sorting, filtering, and quick selection. DevExtreme's Chart renders revenue charts in the Archive module. Form editors automatically validate input data.",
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
                text: 'Redux Toolkit',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' is a library for managing application state in React. Instead of passing data through props deep into the component hierarchy, components can directly dispatch actions to the Redux store and subscribe to state changes.',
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
                text: 'PDF generation',
                type: 'text',
                style: '',
                detail: 0,
                format: 1,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' takes place on the client side using the PDFMake and jsPDF AutoTable libraries. The user fills in the invoice details, clicks a button, and the PDF is rendered in the browser – without sending any data to the server. This solution is fast and secure, especially when the data contains sensitive financial information.',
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
        textFormat: 1,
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
            text: 'Back-end – Nest.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: "The application's back-end is a Node.js server written using the Nest.js framework. Nest.js is an architecturally structured framework for building scalable server-side applications. Inspired by Angular, it enforces a modular, well-organized code structure, making testing and maintenance easier. The back-end has been divided into modules: Clients (client registry management), FirmData (company details), Invoices (invoice handling and archiving), and Emails (email sending). Each module contains a controller responsible for handling HTTP endpoints, a service containing business logic, and an entity (database table definitions).",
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
            text: 'Integration with Gmail is implemented through the Emails module. It uses the Nodemailer library, which is the standard for sending emails from Node.js applications. Nodemailer connects to the Gmail SMTP server, logs in using credentials stored in environment variables, and sends an email with a message and a PDF attachment. The Gmail account password is not stored in the database, but in a server environment variable, which is more secure.',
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
            text: 'Database – SQLite',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: "Invoice Generator uses SQLite, an SQL database embedded in a file. SQLite does not require a separate database server like PostgreSQL or MySQL; data is stored in a file on the server's disk. This makes it an ideal choice for an application of this (small) scale. The database schema contains three main tables: company details; a client registry containing their invoice details; and an invoice archive. Synchronization of the database schema with the TypeORM entity definitions takes place automatically in development mode – if you add a new field to an entity, TypeORM automatically adds a column to the table. In production, synchronization is disabled to prevent unintended schema changes. This is standard practice in Nest.js and TypeORM.",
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
            text: 'Data Flow: Practical Scenarios',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'Scenario One: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: "The user generates an invoice. They open the application, and the front-end retrieves the client list from the back-end (GET /clients). The back-end sends the list from the database. The front-end displays it in a table. The user selects a client from the table – the Redux store remembers the selected record. Next, the user fills in the form with services (names and net prices), invoice date, payment due date, etc. The front-end uses the data in the Redux store in real time – including previously retrieved company details and the selected client's details. Every change triggers PDFMake, which continuously calculates VAT (23%), the gross total, formats the data, and renders the PDF. Finally, the user downloads the file.",
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
        textStyle: '',
        textFormat: 1,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Scenario Two:',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' Sending an invoice via email. The front-end sends a POST request to the back-end with the data (client, year, month, PDF filename). The back-end locates the PDF file on disk, opens it, configures Nodemailer, connects to Gmail, prepares an email with the PDF file attached, and sends it. The front-end receives confirmation of success.',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
        textStyle: '',
        textFormat: 1,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Scenario Three:',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' Archive and analytics. The user navigates to the Archive module. The front-end sends GET /invoices/findAll – the back-end then scans the invoices/ folder and reads the structure of years and months. Next, for each PDF, it extracts text using the PDFjs-dist library. The gross amount and date are extracted from the text. The front-end retrieves the data, aggregates it by months and years, and renders a Chart from DevExtreme showing revenue over time.',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },
        ],
        direction: null,
        textStyle: '',
        textFormat: 1,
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
            text: 'Toolset',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'Both layers (front-end and back-end) are written in TypeScript. Code formatting conventions are standardized using Prettier – a tool for automatic code formatting. The back-end additionally uses ESLint – a tool for checking code errors. ESLint with the Prettier Integration plugin automatically formats the code during linting, ensuring a consistent style without manual formatting. The front-end uses the default ESLint configuration with the react-app preset. Structurally, the code is based on DTOs (Data Transfer Objects) – classes representing the structure of data transferred between the front-end and the back-end. Each back-end endpoint defines its own DTO, e.g. ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'CreateClientDto',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. The front-end knows the DTO structure and sends objects compatible with the schema. TypeScript additionally validates these structures.',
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
            text: 'Deployment – Docker Compose',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'To simplify the application setup, the entire infrastructure is defined in Docker Compose – a tool for defining and running multiple Docker containers. The ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'docker-compose.dev.yml',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' file defines two services: frontend and backend. The front-end runs in a container with the React development server. The back-end runs in a separate container with Nest.js. Both containers have mapped volumes, meaning that local directories are synchronized with directories inside the containers. This allows code to be edited on the local machine and changes to be immediately visible inside the containers. Running the entire application comes down to a single command: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'npm run dev',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '.',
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
