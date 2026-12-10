import type { ProjectSeedEditorState } from '@/seeds/interfaces/projectSeedData';

export const automatisationOfProductionSystemsWithUsageOfAgvContentPl: ProjectSeedEditorState =
  {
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
              text: 'Systemu automatyzacji transportu integrującego autonomiczny pojazd AGV (Automated Guided Vehicle) z wieloma stanowiskami operatorskimi. Rozwiązanie umożliwia automatyczne zgłaszanie zapotrzebowania na podzespoły, zarządzanie kolejką zamówień oraz realizację zadań transportowych pomiędzy magazynem a stanowiskami produkcyjnymi. System oparto na rozproszonej architekturze sterowników PLC Siemens SIMATIC S7-1200, komunikujących się bezprzewodowo poprzez sieć Wi-Fi z wykorzystaniem protokołu ModBus TCP/IP. Oprogramowanie obejmuje przetwarzanie danych z czytników kodów kreskowych, algorytmy zarządzania zamówieniami, sterowanie ruchem pojazdu, obsługę komunikacji sieciowej oraz wizualizację procesu za pomocą interfejsów HMI.',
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
              text: 'Architektura systemu i przepływ danych',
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
              text: 'System zaprojektowano w architekturze rozproszonej, w której poszczególne stanowiska operatorskie realizują niezależne zadania związane z rejestracją i obsługą zamówień, natomiast centralną jednostką zarządzającą jest sterownik PLC zainstalowany na pojeździe AGV. Prototyp obejmuje dwa stanowiska operatorskie oraz jeden pojazd transportowy. Każda stacja wyposażona jest we własny sterownik PLC, czytnik kodów kreskowych oraz panel operatorski HMI. Taki podział odpowiedzialności pozwala na niezależne przetwarzanie danych na poszczególnych stanowiskach i centralizację logiki zarządzania transportem po stronie pojazdu.',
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
              text: 'Przepływ danych rozpoczyna się od zeskanowania kodu kreskowego identyfikującego określony podzespół lub polecenie transportowe. Sterownik stanowiska interpretuje otrzymane dane, przygotowuje odpowiedni rozkaz i udostępnia go operatorowi do zatwierdzenia. Po akceptacji zamówienie zostaje przekazane do sterownika AGV, gdzie trafia do wspólnej kolejki zadań. Centralny sterownik odpowiada za przetwarzanie otrzymanych poleceń, wybór kolejnego zadania, określenie docelowej stacji oraz nadzorowanie przebiegu transportu. Informacje o aktualnym stanie realizacji są następnie przekazywane zwrotnie do stanowisk operatorskich, umożliwiając bieżące monitorowanie procesu.',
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
              text: 'Logika sterowania i zarządzanie zamówieniami',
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
              text: 'Kluczowym elementem oprogramowania jest logika przetwarzania zamówień zaimplementowana w sterownikach PLC. Obejmuje ona dekodowanie poleceń, walidację danych wejściowych, kolejkowanie zadań, ich segregację oraz synchronizację realizacji pomiędzy wieloma stanowiskami. Każde zamówienie posiada przypisany identyfikator oraz informacje określające jego rodzaj i stację docelową. Zastosowano mechanizm kolejkowania umożliwiający obsługę wielu oczekujących zgłoszeń, ich aktualizację, indywidualne wycofywanie oraz anulowanie całej kolejki. Dodatkowo zaimplementowano algorytm sortowania zamówień oraz mechanizm przydzielania zezwoleń na rozpoczęcie kolejnych etapów transportu, zapobiegający niekontrolowanemu wykonywaniu poleceń.',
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
              text: 'Oprogramowanie pojazdu AGV realizuje również logikę sterowania ruchem, obejmującą obsługę silników krokowych, wykonywanie zaprogramowanych tras dojazdowych do poszczególnych stacji oraz powrót do magazynu. Weryfikacja położenia pojazdu odbywa się z wykorzystaniem systemu detekcji magnesów umieszczonych na trasie przejazdu. Dla każdej stacji zdefiniowano indywidualną sekwencję przejazdu, a przebieg zadania jest kontrolowany przez zestaw sygnałów sterujących i zwrotnych. Oprogramowanie uwzględnia także ręczne sterowanie pojazdem, status zasilania oraz obsługę sygnalizacji świetlnej.',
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
              text: 'Komunikacja sieciowa i integracja sterowników',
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
              text: 'Do wymiany danych pomiędzy sterownikami zastosowano protokół ModBus TCP/IP działający w modelu klient-serwer. Sterownik pojazdu AGV pełni funkcję serwera i udostępnia wspólny obszar rejestrów przeznaczony do wymiany informacji. Sterowniki stanowisk operatorskich działają jako klienci, cyklicznie odczytując i zapisując dane dotyczące zamówień oraz statusów ich realizacji. Warstwę fizyczną komunikacji oparto na sieci Wi-Fi, wykorzystując routery i bezprzewodowe punkty dostępowe połączone ze sterownikami za pomocą interfejsów Ethernet.',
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
              text: 'Implementacja komunikacji obejmuje konfigurację połączeń TCP/IP, adresowanie urządzeń, zarządzanie obszarami pamięci, przygotowywanie pakietów danych oraz obsługę operacji odczytu i zapisu rejestrów ModBus. Szczególną uwagę poświęcono możliwości jednoczesnej obsługi wielu klientów przez centralny sterownik AGV. Każde stanowisko posiada niezależną konfigurację połączenia, co pozwala na równoległą wymianę danych bez konieczności bezpośredniego komunikowania się sterowników poszczególnych stacji. Dodatkowo zaimplementowano mechanizm LifeBit umożliwiający kontrolę dostępności urządzeń i wykrywanie utraty komunikacji.',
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
              text: 'Interfejs operatorski i przetwarzanie kodów kreskowych',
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
              text: 'Każde stanowisko wyposażono w interfejs HMI umożliwiający obsługę procesu bez konieczności bezpośredniej ingerencji w oprogramowanie sterownika. Warstwa prezentacji obejmuje ekran zarządzania zamówieniami, podgląd kolejki zadań, informacje o aktualnie realizowanym transporcie oraz mapę pozycji pojazdu AGV. Operator może zatwierdzać lub wycofywać pojedyncze polecenia, anulować wszystkie oczekujące zamówienia, a także kontrolować ich status i przebieg realizacji. Interfejs udostępnia również informacje diagnostyczne, w tym stan połączeń ze sterownikami PLC oraz komunikaty o błędach.',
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
              text: 'Integrację czytników kodów kreskowych Datalogic QuickScan Lite zrealizowano poprzez interfejs szeregowy RS232 i moduły komunikacyjne sterowników PLC. Oprogramowanie odpowiada za odbiór danych, konwersję ciągu znaków, weryfikację jego długości i struktury oraz identyfikację rodzaju polecenia. Zastosowano kodowanie Code 128, a rozpoznawanie rozkazów oparto na analizie określonych znaków identyfikacyjnych i numerów artykułów. W przypadku nieprawidłowego formatu lub nierozpoznanego kodu system generuje odpowiedni komunikat, umożliwiając operatorowi podjęcie decyzji o dalszym przetwarzaniu danych. Zaimplementowano również obsługę bufora czytnika, automatyczne czyszczenie niezatwierdzonych danych oraz możliwość ręcznego przypisania definicji nieznanemu kodowi.',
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
              text: 'Bezpieczeństwo i diagnostyka',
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
              text: 'W oprogramowaniu uwzględniono mechanizmy kontroli poprawności danych oraz nadzoru nad stanem komunikacji i realizacją zadań. Obsługa błędów została podzielona na grupy odpowiadające poszczególnym obszarom funkcjonalnym systemu, w tym komunikacji ModBus, przetwarzaniu kodów kreskowych oraz sterowaniu stacjami i pojazdem. W przypadku wykrycia nieprawidłowości generowane są sygnały alarmowe i komunikaty prezentowane na panelach operatorskich. Dodatkowo wykorzystanie sygnałów LifeBit pozwala na bieżące monitorowanie dostępności poszczególnych sterowników i wykrywanie problemów z transmisją danych. Zastosowanie tych mechanizmów zwiększa przewidywalność działania systemu i ułatwia diagnostykę podczas eksploatacji oraz testowania rozwiązania.',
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

export const automatisationOfProductionSystemsWithUsageOfAgvContentEn: ProjectSeedEditorState =
  {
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
              text: 'An automated transport system integrating an autonomous AGV (Automated Guided Vehicle) with multiple operator stations. The solution enables automatic component demand requests, order queue management, and execution of transport tasks between the warehouse and production stations. The system is based on a distributed architecture of Siemens SIMATIC S7-1200 PLC controllers, communicating wirelessly over a Wi-Fi network using the ModBus TCP/IP protocol. The software includes barcode reader data processing, order management algorithms, vehicle motion control, network communication handling, and process visualization through HMI interfaces.',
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
              text: 'System Architecture and Data Flow',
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
              text: 'The system was designed using a distributed architecture in which individual operator stations perform independent tasks related to order registration and processing, while the central management unit is a PLC controller installed on the AGV vehicle. The prototype consists of two operator stations and one transport vehicle. Each station is equipped with its own PLC controller, barcode reader, and HMI operator panel. This division of responsibilities allows independent data processing at individual stations while centralizing transport management logic on the vehicle side.',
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
              text: 'The data flow begins with scanning a barcode identifying a specific component or transport request. The station controller interprets the received data, prepares the appropriate command, and presents it to the operator for approval. Once approved, the order is transmitted to the AGV controller, where it is added to the shared task queue. The central controller is responsible for processing incoming commands, selecting the next task, determining the destination station, and supervising the transport process. Information about the current execution status is then sent back to the operator stations, enabling continuous process monitoring.',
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
              text: 'Control Logic and Order Management',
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
              text: 'A key component of the software is the order processing logic implemented in the PLC controllers. It includes command decoding, input data validation, task queuing, sorting, and synchronization of execution across multiple stations. Each order is assigned a unique identifier and contains information specifying its type and destination station. A queuing mechanism was implemented to handle multiple pending requests, allowing them to be updated, individually withdrawn, or entirely cancelled. Additionally, an order sorting algorithm and a mechanism for granting permissions to initiate subsequent transport stages were developed to prevent uncontrolled command execution.',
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
              text: 'The AGV vehicle software also implements motion control logic, including stepper motor operation, execution of programmed routes to individual stations, and return to the warehouse. Vehicle positioning is verified using a detection system based on magnets placed along the route. An individual movement sequence is defined for each station, while task execution is controlled through a set of control and feedback signals. The software also supports manual vehicle control, power supply status monitoring, and indicator light management.',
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
              text: 'Network Communication and PLC Integration',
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
              text: 'The ModBus TCP/IP protocol, operating in a client-server model, was used for data exchange between controllers. The AGV vehicle controller acts as the server and provides a shared register area for information exchange. Operator station controllers operate as clients, periodically reading and writing data related to orders and their execution statuses. The physical communication layer is based on a Wi-Fi network, using routers and wireless access points connected to the controllers through Ethernet interfaces.',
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
              text: 'The communication implementation includes TCP/IP connection configuration, device addressing, memory area management, data packet preparation, and handling of ModBus register read and write operations. Particular attention was given to enabling simultaneous communication with multiple clients through the central AGV controller. Each station has an independent connection configuration, allowing parallel data exchange without requiring direct communication between the controllers of individual stations. Additionally, a LifeBit mechanism was implemented to monitor device availability and detect communication loss.',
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
              text: 'Operator Interface and Barcode Processing',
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
              text: 'Each station is equipped with an HMI interface that enables process operation without requiring direct intervention in the controller software. The presentation layer includes an order management screen, task queue overview, information about the currently executed transport task, and an AGV vehicle position map. The operator can approve or withdraw individual commands, cancel all pending orders, and monitor their status and execution progress. The interface also provides diagnostic information, including PLC controller connection status and error messages.',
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
              text: 'The integration of Datalogic QuickScan Lite barcode readers was implemented through an RS232 serial interface and PLC communication modules. The software is responsible for receiving data, converting character strings, validating their length and structure, and identifying the command type. Code 128 encoding was used, with command recognition based on the analysis of specific identification characters and article numbers. If an invalid format or unrecognized code is detected, the system generates an appropriate notification, allowing the operator to decide how to proceed with data processing. Barcode reader buffer management, automatic clearing of unapproved data, and the ability to manually assign definitions to unknown codes were also implemented.',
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
              text: 'Safety and Diagnostics',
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
              text: 'The software incorporates mechanisms for validating data integrity and monitoring communication status and task execution. Error handling is divided into groups corresponding to individual functional areas of the system, including ModBus communication, barcode processing, and station and vehicle control. When an irregularity is detected, alarm signals and notifications are generated and displayed on the operator panels. Additionally, the use of LifeBit signals enables continuous monitoring of individual controller availability and detection of data transmission issues. These mechanisms improve system predictability and facilitate diagnostics during operation and solution testing.',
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
