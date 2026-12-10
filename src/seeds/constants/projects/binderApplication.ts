import type { ProjectSeedEditorState } from '../../interfaces/projectSeedData';

export const binderApplicationContentPl: ProjectSeedEditorState = {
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
            text: 'Lekka aplikacja desktopowa służąca do automatyzacji powtarzalnych procesów. Umożliwia zapis i odtwarzanie działań wykonywanych za pomocą klawiatury i myszy. Rejestruje dokładne współrzędne kursora oraz typ i moment naciśnięcia klawiszy. Dodatkowo posiada możliwość ustawienia opóźnień, pętli sekwencji, operacji na schowku oraz wywołania podstawowych funkcjonalności systemu Windows (np. zminimalizuj wszystkie okna lub otwórz okienko Start). Sekwencje zapisywane są offline do pliku tekstowego. Koordynaty myszy stanowią odrębne pliki. ',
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
            text: 'Dodatkowo aplikacja posiada konfigurację prędkości działania - dostępny jest nastaw dla prędkości wykonywania każdego kroku w sekwencji oraz prędkość przenoszenia myszy po koordynatach. Kursor może przemieszczać się stopniowo, symulując użytkownika, ale zarówno może skokowo.',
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
            text: 'Język kodowania dla Binder',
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
                text: 'Cyfry oraz litery zgodnie z klawiaturą.',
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
                text: '[]',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' - debugger programu (należy na starcie zastosować)',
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
                text: '#P',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – przemieszczenie myszy na kolejną współrzędną',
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
                text: '#C',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – lewy przycisk myszy',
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
            value: 5,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#D',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – podwójny przycisk lewej myszy',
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
            value: 6,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#L',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – nieskończona pętla programu',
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
            value: 7,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#RS',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – generacja losowych wyrazów w schowku',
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
            value: 8,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#W',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – pusty krok',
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
            value: 9,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#W10',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – 10 pustych kroków',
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
            value: 10,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S1',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – schowek nr 1',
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
            value: 11,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S2',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – schowek nr 2',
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
            value: 12,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S3',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – schowek nr 3',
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
            value: 13,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S4',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – schowek nr 4',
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
            value: 14,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S5',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – schowek nr 5',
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
            value: 15,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#@D',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – zminimalizuj wszystkie aplikacje',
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
            value: 16,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#Enter',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – utworzenie akapitu',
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
            value: 17,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '@',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' - WINKEY',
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
            value: 18,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '+',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' - SHIFT',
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
            value: 19,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '^',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' - CTRL',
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
            value: 20,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '%',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' - ALT',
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
        textFormat: 16,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'przykład kombinacji: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '^v – CTRL+V => Wklej ze schowka',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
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
            text: 'Przykładowe scenariusze',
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
        tag: 'ol',
        type: 'list',
        start: 1,
        format: '',
        indent: 0,
        version: 1,

        children: [
          {
            type: 'listitem',
            value: 1,
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Automatyzacja obsługi skanera ',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },

              {
                mode: 'normal',
                text: '[] #P #C #P #C',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                type: 'linebreak',
                version: 1,
              },

              {
                mode: 'normal',
                text: '- pozwala na pominięcie konieczności przeklikiwania się przez okienka skanera, żeby wykonać skan dokumentów',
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
            format: '',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: 'Automatyzacja logowania do konta w grze ',
                type: 'text',
                style: '',
                detail: 0,
                format: 0,
                version: 1,
              },

              {
                mode: 'normal',
                text: '[] @ #W #W D:\\Gry\\...\\*exe #P #W #C #W10 #W #W LOGIN #P #C PASSWORD #P #C #P #C',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                type: 'linebreak',
                version: 1,
              },

              {
                mode: 'normal',
                text: '- pozwala na odpalenie dowolnej gry z paska Windows, a następnie przejść przez cały proces powtarzalnego logowania',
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
        listType: 'number',
        direction: null,
      },
    ],
    direction: null,
  },
};

export const binderApplicationContentEn: ProjectSeedEditorState = {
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
            text: 'A lightweight desktop application designed to automate repetitive processes. It allows users to record and replay actions performed using the keyboard and mouse. It records the exact cursor coordinates, as well as the type and timing of keystrokes. Additionally, it provides the ability to configure delays, sequence loops, clipboard operations, and invoke basic Windows system functions (e.g. minimize all windows or open the Start menu). Sequences are saved offline in a text file. Mouse coordinates are stored in separate files.',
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
            text: 'Additionally, the application provides execution speed configuration – settings are available for the execution speed of each step in the sequence and the speed at which the mouse moves between coordinates. The cursor can move gradually, simulating user behavior, or jump directly between coordinates.',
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
            text: 'Coding Language for Binder',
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
                text: 'Numbers and letters according to the keyboard layout.',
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
                text: '– program debugger (must be used at startup)',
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
                text: '#P',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – move the mouse to the next coordinate',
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
                text: '#C',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – left mouse button click',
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
            value: 5,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#D',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – double left mouse button click',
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
            value: 6,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#L',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – infinite program loop',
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
            value: 7,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#RS',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – generate random words in the clipboard',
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
            value: 8,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#W',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – empty step',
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
            value: 9,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#W10',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – 10 empty steps',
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
            value: 10,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S1',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – clipboard slot 1',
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
            value: 11,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S2',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – clipboard slot 2',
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
            value: 12,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S3',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – clipboard slot 3',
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
            value: 13,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S4',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – clipboard slot 4',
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
            value: 14,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#S5',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – clipboard slot 5',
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
            value: 15,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#@D',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – minimize all applications',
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
            value: 16,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '#Enter',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – insert a paragraph break',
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
            value: 17,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '@',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – WINKEY',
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
            value: 18,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '+',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – SHIFT',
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
            value: 19,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '^',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – CTRL',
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
            value: 20,
            format: 'justify',
            indent: 0,
            version: 1,

            children: [
              {
                mode: 'normal',
                text: '%',
                type: 'text',
                style: '',
                detail: 0,
                format: 16,
                version: 1,
              },

              {
                mode: 'normal',
                text: ' – ALT',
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
        textFormat: 16,
      },

      {
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: 'Example of a key combination: ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '^v – CTRL+V => Paste from clipboard',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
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
            text: 'Example Scenarios',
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
            text: '1. ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Automating scanner operation',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '[] #P #C #P #C',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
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
                text: 'Eliminates the need to manually navigate through scanner dialog windows to scan documents.',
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
        type: 'paragraph',
        format: 'justify',
        indent: 0,
        version: 1,

        children: [
          {
            mode: 'normal',
            text: '2. ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: 'Automating game account login',
            type: 'text',
            style: '',
            detail: 0,
            format: 1,
            version: 1,
          },

          {
            mode: 'normal',
            text: ' ',
            type: 'text',
            style: '',
            detail: 0,
            format: 0,
            version: 1,
          },

          {
            mode: 'normal',
            text: '[] @ #W #W D:\\Gry\\...\\*exe #P #W #C #W10 #W #W LOGIN #P #C PASSWORD #P #C #P #C',
            type: 'text',
            style: '',
            detail: 0,
            format: 16,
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
                text: 'Allows users to launch any game from the Windows taskbar and then proceed through the entire repetitive login process.',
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
    ],
    direction: null,
  },
};
