import type { ProjectSeedEditorState } from '../../interfaces/projectSeedData';

export const findingPathAiContentPl: ProjectSeedEditorState = {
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
            text: 'Projekt stanowi prototyp interaktywnego silnika 3D wbudowanego w przeglądarkę internetową, łączącego technologię renderowania 3D ze sztuczną inteligencją do wyszukiwania ścieżek. Aplikacja demonstruje zaawansowaną integrację bibliotek specjalistycznych w ekosystemie React.js, umożliwiając użytkownikowi sterowanie pojazdem, który autonomicznie wyznacza i podąża optymalną ścieżką do wskazanych celów. Mechanizm nawigacji opiera się na generowanej siatce nawigacyjnej (nav mesh) i algorytmach AI do obliczania najkrótszych tras na dynamicznym terenie.',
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
            text: 'Aplikacja zbudowana jest przy pomocy Next.js, który stanowi warstwę aplikacyjną udostępniającą renderowanie po stronie klienta. Architektura opiera się na komponentowym modelu React.js - każda część interfejsu 3D stanowi osobny komponent (pojazdy, oświetlenie, środowisko i system UI tworzą zmodularyzowaną strukturę). Rdzeń aplikacji obejmuje trzy główne domeny: scenę 3D (obsługiwaną przez Three.js i @react-three/fiber), system zarządzania nawigacją (oparty na kontekście React.js) i logikę AI (delegowaną bibliotece Yuka.js). Dane przepływają między warstwami poprzez React Context API, minimalizując prop drilling i ułatwiając globalny dostęp do EntityManagera - centralnej instancji zarządzającej jednostkami AI.',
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
            text: 'Front-end został zbudowany z wykorzystaniem Next.js (React.js), zapewniając nowoczesne podejście do renderowania komponentów. Warstwa grafiki 3D opiera się na Three.js, która jest obsługiwana przez dwie kluczowe biblioteki: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '@react-three/fiber',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' - React renderer umożliwiający deklaratywne definiowanie scen 3D oraz ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '@react-three/drei',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' zapewniająca gotowe komponenty takie jak OrbitControls i Stage. Efekty postprocesowe (bloom, efekt świetlny) są realizowane poprzez ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '@react-three/postprocessing',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. System AI i pathfindingu zaimplementowany jest w bibliotece ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Yuka.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', dedykowanej do tworzenia game AI, która obsługuje obliczenia nawigacji po siatce nawigacyjnej i wyznaczanie optymalnych ścieżek.',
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
            text: 'Kluczowe komponenty i mechanizmy',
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
            text: 'Scenę 3D tworzą komponenty takie jak Vehicle (pojazd), Lights (system oświetlenia) i Platform (środowisko). Model pojazdu ładowany jest z pliku GLTF i integrowany z systemem AI poprzez mesh ref, umożliwiając sterowanie pozycją i rotacją na podstawie wyznaczonej ścieżki. NavMeshManager pełni rolę providera kontekstu, który w każdej klatce uruchamia update EntityManagera z Yuki.js - odpowiedzialny za symulację ruchu jednostek AI i animację pojazdu. Interakcja z sceną zachodzi poprzez kliknięcie prawym przyciskiem myszy, które wyzwala funkcję moveToPoint. Funkcja ta konwertuje współrzędne myszy na pozycję w świecie 3D, transmituje do systemu wyszukiwania ścieżek Yuki.js, który oblicza trasę przy użyciu nav mesha, a pojazd autonomicznie ją przebywa. Interfejs użytkownika jest renderowany poza sceną 3D, stanowiąc warstwę informacyjną bez wpływu na logikę gry.',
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
            text: 'Narzędzia deweloperskie',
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
            text: 'Projekt w pełni wykorzystuje TypeScript, definiując interfejsy dla propsów komponentów i korzysta z typów z bibliotek takich jak @types/three, @types/yuka i @types/react-dom. ESLint i Prettier zapewniają konsystencję kodu.',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' ',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Modele 3D (pojazd, platforma) pochodzą z zewnętrznych źródeł i konwertowane są do formatu JSX poprzez gltfjsx (narzędzie wspiera odbarczenie scenariusza tworzenia meshów). UPBGE (rozszerzenie Blendera) było wykorzystywane do wygenerowania nav mesh.',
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

export const findingPathAiContentEn: ProjectSeedEditorState = {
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
            text: 'The project is a prototype of an interactive 3D engine embedded in a web browser, combining 3D rendering technology with artificial intelligence for pathfinding. The application demonstrates advanced integration of specialized libraries within the React.js ecosystem, allowing users to control a vehicle that autonomously calculates and follows an optimal path to designated destinations. The navigation mechanism is based on a generated navigation mesh (nav mesh) and AI algorithms for calculating the shortest routes across dynamic terrain.',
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
            text: 'The application is built using Next.js, which provides the application layer and client-side rendering. The architecture follows the React.js component-based model, with each part of the 3D interface implemented as a separate component (vehicles, lighting, environment, and UI system form a modular structure). The application core consists of three main domains: the 3D scene (handled by Three.js and @react-three/fiber), the navigation management system (based on React.js Context), and AI logic (delegated to the Yuka.js library). Data flows between layers through the React Context API, minimizing prop drilling and providing convenient global access to the EntityManager – the central instance responsible for managing AI entities.',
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
            text: 'The front end was built using Next.js (React.js), providing a modern approach to component rendering. The 3D graphics layer is based on Three.js, supported by two key libraries: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '@react-three/fiber',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' – a React renderer enabling declarative definition of 3D scenes, and ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '@react-three/drei',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', which provides ready-made components such as OrbitControls and Stage. Post-processing effects (bloom and lighting effects) are implemented using ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '@react-three/postprocessing',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: '. The AI and pathfinding system is implemented using ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Yuka.js',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ', a library dedicated to game AI development, which handles navigation calculations on the navigation mesh and optimal pathfinding.',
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
            text: 'Key Components and Mechanisms',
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
            text: 'The 3D scene consists of components such as Vehicle (vehicle), Lights (lighting system), and Platform (environment). The vehicle model is loaded from a GLTF file and integrated with the AI system through a mesh ref, enabling its position and rotation to be controlled based on the calculated path. NavMeshManager acts as a context provider, executing an EntityManager update from Yuka.js on every frame, responsible for simulating AI entity movement and animating the vehicle. Interaction with the scene is handled through a right mouse button click, which triggers the moveToPoint function. This function converts mouse coordinates into a position in the 3D world and forwards it to the Yuka.js pathfinding system, which calculates a route using the nav mesh. The vehicle then autonomously follows the calculated path. The user interface is rendered outside the 3D scene, serving as an informational layer without affecting the game logic.',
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
            text: 'Development Tools',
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
            text: 'The project makes extensive use of TypeScript, defining interfaces for component props and utilizing types from libraries such as @types/three, @types/yuka, and @types/react-dom. ESLint and Prettier ensure code consistency. 3D models (vehicle and platform) are sourced externally and converted into JSX format using gltfjsx (a tool that simplifies the process of creating meshes). UPBGE (a Blender extension) was used to generate the navigation mesh.',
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
