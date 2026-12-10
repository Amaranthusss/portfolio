import type { ProjectSeedEditorState } from '@/seeds/interfaces/projectSeedData';

export const amaranthusAgvContentPl: ProjectSeedEditorState = {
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
            text: 'Autorski, autonomiczny pojazd AGV zaprojektowany, jako komponent systemu smart home. Zakres projektu obejmuje zaprojektowanie i wykonanie platformy wyposażonej w napęd na cztery koła typu Mecanum; wykonanie układu elektrycznego, w tym płyty głównej; wykonanie oprogramowania opartego o ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'TypeScript ',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'w ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Node.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' oraz ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'React.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '; zbudowanie warstwy diagnostyczno-badawczej, przygotowanie dokumentacji oraz przeprowadzenie szeregu badań pod kątem optymalizacji.',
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
            text: 'Formalna praca magisterska koncentruje się przede wszystkim na analizie porównawczej metod sterowania, optymalizacji poboru energii oraz modelowaniu rozładowania akumulatorów, sam projekt w całości obejmował znacznie szerszy zakres: od obliczeń mechanicznych i modelowania 3D, przez zaprojektowanie własnej płyty głównej PCB, aż po budowę warstw aplikacyjnych, panelu operatorskiego WWW i algorytmów rejestracji tras. Całość powstała na styku mechatroniki i inżynierii oprogramowania — z perspektywy dzisiejszej ścieżki zawodowej w TypeScript/JavaScript i full-stack webdevie stanowi to przykład pełnego cyklu inżynieryjnego, w którym oprogramowanie integruje warstwę sprzętową, komunikację sieciową w czasie rzeczywistym oraz interfejs użytkownika.',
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
            text: 'Architektura mechaniczna i napęd czterokołowy Mecanum',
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
            text: 'Warstwa mechaniczna została zaprojektowana pod kątem pracy w ograniczonych przestrzeniach mieszkalnych i domowych, gdzie kluczowe są manewrowość, wysoki moment obrotowy oraz rozsądne koszty wykonania. Na podstawie analizy oporów ruchu (toczenia, wzniesienia, bezwładności oraz oporów aerodynamicznych przy założonych prędkościach i warunkach pracy) wyznaczono minimalny wymagany moment na kołach, a następnie dobrano cztery silniki krokowe ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'JK57HS56-2804-01',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' w standardzie NEMA23 (1,26 Nm momentu utrzymującego) współpracujące z jednostopniowymi przekładniami zębatymi o przełożeniu 114:30 (współczynnik 3,8), zwiększającymi moment na każdym napędzie do 4,79 Nm. Zastosowanie czterech niezależnych napędów z kołami Mecanum (średnica 100 mm) miało umożliwić ruchy wielokierunkowe bez konieczności zmiany orientacji samych kół.',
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
            text: 'Cały układ napędowy oraz podzespoły konstrukcyjne zaprojektowano w ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Autodesk Fusion 360',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', co pozwoliło zweryfikować kolizje, wyznaczyć środek ciężkości platformy niezbędny do równań kinematyki oraz dobrać materiały i złącza. Wały napędowe i napędzane ze stali nierdzewnej osadzono w oprawach z łożyskami kulkowymi oraz igiełkowymi, połączono z silnikami sprzęgłami elastycznymi i zabezpieczono przed poślizgiem kołkami oraz klejem anaerobowym do metali, a część elementów (m.in. uchwyty NEMA23, huby, dystanse oraz koła Mecanum z prętami z włókna węglowego w rolkach) wykonano w druku 3D z PLA. W praktycznych testach technologicznych ujawniły się jednak ograniczenia takich kół na śliskich panelach podłogowych oraz odkształcenia wydruków, przez co koła zachowywały się zbliżanie do tradycyjnych, co jasno pokazuje jak warstwa fizyczna i tolerancje wykonawcze wpływają na zachowanie całego systemu.',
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
            text: 'Elektronika pokładowa, zasilanie 12V i diagnostyka FDI',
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
            text: 'Warstwa elektroniczna integruje komputer jednopłytkowy ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Raspberry Pi 2 B+',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' z mikrokontrolerem ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Arduino Mega 2560',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', czterema sterownikami silników krokowych ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'TB6600',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', dwoma modułami skanerów bezpieczeństwa (silnik krokowy 28BYJ-48 z układem ULN2003 oraz ultradźwiękowy czujnik odległości HC-SR04), enkoderami na osiach, czujnikiem temperatury i wilgotności DHT11, czujnikiem natężenia prądu, dzielnikiem napięcia oraz układami oświetlenia i chłodzenia. Aby ograniczyć gabaryty i uporządkować połączenia (w tym wyprowadzenia na złącza RJ45 dla lewej i prawej strony napędów, D-Sub 15 dla modułów skanerów i enkoderów, złącza IDC oraz rezerwy sygnałowe), zaprojektowano autorską płytę główną w ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Autodesk Eagle',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' — przechodząc od wstępnego prototypu dwustronnego (19 × 19 cm) do zwartej płytki czterowarstwowej z wydzielonymi klasami szerokości ścieżek dla sygnałów, średnich i wysokich prądów oraz zoptymalizowanym autoroutingiem.',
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
            text: 'Cały pojazd zasilany jest z bezpiecznego napięcia 12 V DC (dwa akumulatory żelowe VRLA AGM 6 V / 14 Ah), z przetwornicami step-down na 5 V oraz 3,3 V, konwerterami poziomów logicznych pomiędzy logiką 3,3 V Raspberry Pi a 5 V sterowników TB6600 oraz sterowanym przez PWM aktywnym chłodzeniem z tranzystorami MOSFET. System diagnostyczny zaprojektowano zgodnie z podejściem ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'FDI (Failure, Detection, Isolation)',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' oraz podziałem na moduły dziedziczące po wspólnej klasie bazowej (',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Module',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '), co pozwala wykrywać i izolować usterki mniej krytycznych podzespołów (np. oświetlenia czy światła hamowania) bez całkowitego unieruchamiania platformy, przy jednoczesnym informowaniu operatora. Czujniki napięcia i prądu umożliwiają bieżącą analizę spadków napięć, szacowanie stanu naładowania (SOC) oraz ostrzeganie przed zbyt głębokim rozładowaniem akumulatorów żelowych.',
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
            text: 'Oprogramowanie w JavaScript / Node.js, React i komunikacja czasu rzeczywistego',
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
            text: 'Z perspektywy inżynierii oprogramowania projekt stanowi aplikację rozproszoną działającą na systemie ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Debian (Linux)',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', w której rdzeń logiki, obsługa sprzętu oraz warstwa webowa zostały zbudowane w ekosystemie ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'JavaScript / Node.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' (z wykorzystaniem m.in. ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Express',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'Handlebars',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'Socket.io',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', biblioteki ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Johnny-Five.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' do obsługi peryferiów/pinów oraz front-endu w ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'React.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '). Zastosowanie paradygmatu obiektowego i drzewiastej struktury modułów (obejmującej m.in. serwery WWW/WebSocket, obsługę czujników, skanerów, osi napędowych oraz podsystemów diagnostycznych) pozwoliło uporządkować kod, uniknąć duplikacji oraz łatwo wyłączać lub podmieniać poszczególne moduły.',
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
            text: 'Robot udostępnia w sieci lokalnej responsywny panel operatorski w przeglądarce (kompatybilny z komputerami, tabletami i smartfonami), oferujący sterowanie z użyciem klawiatury, myszy oraz komend głosowych, podgląd wizyjny z kamery ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'OV5647',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' (obsługiwany przez MotionEye, z optymalizacją rozdzielczości i wstrzymywaniem przetwarzania przy statycznym obrazie) oraz wizualizację parametrów pracy. Komunikacja pomiędzy warstwą front-endową, a back-endem/pojazdem opiera się na żądaniach HTTP oraz transmisji ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'WebSocket / Socket.io',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' dla danych wymagających krótszego czasu reakcji; testy wydajnościowe i diagnostyczne wykazały m.in. wzrost obciążenia CPU Raspberry Pi przy aktywnym odświeżaniu obrazu kamery oraz opóźnienia komunikacji sięgające w skrajnych próbkach ok. 1,2 s, co bezpośrednio uwzględniono w zasadach bezpiecznego sterowania i uczenia tras.',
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
            text: 'Sterowanie, algorytmy uczenia tras i badania energetyczne',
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
            text: 'W projekcie opracowano i przeanalizowano dwa podejścia do sterowania: sterowanie absolutne (bazujące na zadawaniu prędkości i manewrów, wspierane odczytem z enkoderów oraz funkcją gładkiego rozruchu, która wyraźnie ograniczyła narastanie błędu powtarzalności na panelach, wykładzinie i kafelkach) oraz pełny opis kinematyki odwrotnej pojazdu z kołami Mecanum i skanerami przestrzennymi do sterowania relatywnego. Równolegle zrealizowano dwa algorytmy zapamiętywania i odtwarzania tras w trybie ręcznego prowadzenia: metodę próbkowania czasowego (przetestowaną najpierw w środowisku PLC Siemens w języku SCL, a następnie w ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'JavaScript',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' na docelowym robocie) oraz zoptymalizowany algorytm detekcji zmian nastaw PWM z kompresją i dekompresją danych, który rejestruje kluczowe punkty przejścia i powtórzenia, redukując zużycie pamięci i zapewniając powtarzalne odtwarzanie manewrów.',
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
            text: 'Istotną częścią badań była analiza zużycia energii elektrycznej przy różnych częstotliwościach sygnałów PWM sterujących napędami (w konfiguracji 8 mikrokroków, czyli 1600 impulsów na obrót silnika). Pomiary napięcia i natężenia prądu zarówno bez obciążenia, jak i na podłożu wykazały, że najkorzystniejszy pobór prądu i stabilne spadki napięć występują w zakresie ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '2000 Hz – 4000 Hz',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', a na ich podstawie zbudowano model matematyczny rozładowania akumulatorów w ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'MATLAB / Simulink',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. Badania uwidoczniły również kluczowe zjawisko fizyczne dla sterowników prądowych silników krokowych: wraz ze spadkiem napięcia rozładowującego się akumulatora rośnie natężenie prądu pobieranego ze źródła, co w symulacji przy pełnym rozładowaniu (do 11,24 V) przy pracy czterech napędów na 4 kHz prowadziło do prądów rzędu 28 A i uzasadniało wczesne sygnalizowanie konieczności ładowania.',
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

export const amaranthusAgvContentEn: ProjectSeedEditorState = {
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
            text: 'An original autonomous AGV vehicle designed as a component of a smart home system. The project scope includes designing and building a platform equipped with a four-wheel Mecanum drive system; developing the electrical system, including a custom mainboard; implementing software based on ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'TypeScript, Node.js, and React.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '; building a diagnostic and research layer; preparing technical documentation; and conducting a series of optimization studies.',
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
            text: "The formal master's thesis focuses primarily on the comparative analysis of control methods, power consumption optimization, and battery discharge modeling. However, the project itself covered a much broader scope: from mechanical calculations and 3D modeling, through the design of a custom PCB mainboard, to the development of application layers, a web-based operator interface, and route recording algorithms. The entire solution was developed at the intersection of mechatronics and software engineering. From the perspective of a current career path in TypeScript/JavaScript and full-stack web development, it represents a complete engineering lifecycle in which software integrates the hardware layer, real-time network communication, and user interface.",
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
            text: 'Mechanical Architecture and Four-Wheel Mecanum Drive',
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
            text: 'The mechanical layer was designed for operation in confined residential and domestic spaces, where maneuverability, high torque, and reasonable manufacturing costs are essential. Based on an analysis of motion resistance (rolling resistance, gradient resistance, inertia, and aerodynamic drag under assumed speeds and operating conditions), the minimum required wheel torque was determined. Four ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'JK57HS56-2804-01',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' NEMA23 stepper motors (1.26 Nm holding torque) were then selected, working with single-stage gear transmissions with a 114:30 ratio (3.8:1), increasing the torque of each drive to 4.79 Nm. The use of four independent drives with 100 mm diameter Mecanum wheels was intended to enable multidirectional movement without changing the orientation of the wheels themselves.',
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
            text: 'The entire drive system and structural components were designed in ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Autodesk Fusion 360',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ", allowing collision verification, determination of the platform's center of gravity required for kinematic equations, and selection of materials and connectors. Stainless steel drive and driven shafts were mounted in housings with ball and needle bearings, connected to the motors using flexible couplings, and secured against slippage with pins and anaerobic metal adhesive. Some components, including NEMA23 mounts, hubs, spacers, and Mecanum wheels with carbon fiber rods in their rollers, were manufactured using PLA 3D printing. However, practical technology tests revealed the limitations of these wheels on slippery laminate flooring, as well as deformation of the printed components, causing the wheels to behave more like conventional wheels. This clearly demonstrated how the physical layer and manufacturing tolerances affect the behavior of the entire system.",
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
            text: 'Onboard Electronics, 12V Power Supply, and FDI Diagnostics',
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
            text: 'The electronic layer integrates a ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Raspberry Pi 2 B+',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' single-board computer with an ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Arduino Mega 2560',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' microcontroller, four ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'TB6600',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' stepper motor drivers, two safety scanner modules (a 28BYJ-48 stepper motor with a ULN2003 driver and an HC-SR04 ultrasonic distance sensor), shaft encoders, a DHT11 temperature and humidity sensor, a current sensor, a voltage divider, and lighting and cooling systems. To reduce the overall dimensions and organize the connections (including RJ45 connectors for the left and right drive sides, D-Sub 15 connectors for scanner and encoder modules, IDC connectors, and spare signal lines), a custom mainboard was designed in ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Autodesk Eagle',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. The design evolved from an initial double-sided prototype (19 × 19 cm) into a compact four-layer PCB with dedicated trace width classes for signal, medium-current, and high-current paths, as well as optimized autorouting.',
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
            text: "The entire vehicle is powered by a safe 12 V DC supply (two 6 V / 14 Ah VRLA AGM gel batteries), with step-down converters providing 5 V and 3.3 V, logic level converters between the Raspberry Pi's 3.3 V logic and the TB6600 drivers' 5 V logic, and PWM-controlled active cooling using MOSFET transistors. The diagnostic system was designed according to the ",
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'FDI (Failure, Detection, Isolation)',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' approach and a modular architecture based on modules inheriting from a common base class (',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Module',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
            version: 1,
          },

          {
            mode: 'normal',
            text: '). This allows faults in less critical components (e.g. lighting or brake lights) to be detected and isolated without completely disabling the platform, while simultaneously notifying the operator. Voltage and current sensors enable continuous analysis of voltage drops, estimation of the state of charge (SOC), and warnings against excessive discharge of the gel batteries.',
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
            text: 'JavaScript / Node.js Software, React, and Real-Time Communication',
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
            text: 'From a software engineering perspective, the project represents a distributed application running on ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Debian (Linux)',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', with its core logic, hardware handling, and web layer built within the ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'JavaScript / Node.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' ecosystem (using, among others, ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Express',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'Handlebars',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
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
            text: 'Socket.io',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', the ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Johnny-Five.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' library for peripheral and pin handling, and a ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'React.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' front end). The use of object-oriented programming and a hierarchical module structure (including web/WebSocket servers, sensor handling, scanners, drive axes, and diagnostic subsystems) made it possible to organize the codebase, avoid duplication, and easily disable or replace individual modules.',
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
            text: 'The robot provides a responsive operator interface accessible through a web browser on the local network, compatible with computers, tablets, and smartphones. It offers control using a keyboard, mouse, and voice commands, a live camera feed from an ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'OV5647',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' camera (handled by MotionEye, with resolution optimization and processing suspension when the image remains static), and real-time visualization of operating parameters. Communication between the front-end and the back-end/vehicle is based on HTTP requests and ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'WebSocket / Socket.io',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' transmission for data requiring lower response times. Performance and diagnostic tests revealed, among other things, increased Raspberry Pi CPU load when actively refreshing the camera feed and communication delays reaching approximately 1.2 seconds in extreme samples. These findings were directly incorporated into the safety rules for vehicle control and route learning.',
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
            text: 'Control Methods, Route Learning Algorithms, and Energy Consumption Studies',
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
            text: 'Two control approaches were developed and analyzed as part of the project: absolute control (based on specifying speeds and maneuvers, supported by encoder readings and a smooth startup function, which significantly reduced the accumulation of repeatability errors on laminate flooring, carpets, and tiles) and a complete inverse kinematics model of the Mecanum-wheeled vehicle with spatial scanners for relative control. In parallel, two algorithms for recording and replaying routes in manual driving mode were implemented: a time-based sampling method (initially tested in the Siemens PLC environment using SCL, and subsequently implemented in ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'JavaScript',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' on the target robot) and an optimized algorithm for detecting changes in PWM settings, incorporating data compression and decompression. The latter records key transition points and repetitions, reducing memory consumption while ensuring repeatable maneuver execution.',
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
            text: 'An important part of the research involved analyzing electrical energy consumption at different frequencies of PWM signals controlling the drives (using an 8-microstep configuration, equivalent to 1,600 pulses per motor revolution). Voltage and current measurements, both under no-load conditions and during operation on a surface, showed that the most favorable current consumption and stable voltage drops occurred within the ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '2,000 Hz – 4,000 Hz',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' range. Based on these results, a mathematical battery discharge model was developed in ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'MATLAB / Simulink',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. The research also revealed an important physical phenomenon characteristic of current-controlled stepper motor drivers: as the battery voltage decreases during discharge, the current drawn from the power source increases. In simulations involving full discharge (down to 11.24 V) with all four drives operating at 4 kHz, this resulted in currents of approximately 28 A, justifying the need for early battery charging notifications.',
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
