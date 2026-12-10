import type { ProjectSeedEditorState } from '@/seeds/interfaces/projectSeedData';

export const controllingAgvUsingGestureRecognitionAndVoiceAnalysisContentPl: ProjectSeedEditorState =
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
              text: 'Wielomodułowy system sterowania pojazdem AGV (Automated Guided Vehicle), umożliwiający bezdotykową interakcję z operatorem za pomocą gestów dłoni oraz komend głosowych. Rozwiązanie łączyły przetwarzanie obrazu 2D i 3D, rozpoznawanie mowy, algorytmy uczenia maszynowego oraz cyfrowy układ sterowania napędem. Poszczególne komponenty zostały opracowane, jako niezależne moduły programistyczne, komunikujące się z nadrzędną aplikacją sterującą. Całość zintegrowano z fizyczną platformą AGV, zapewniając przetwarzanie poleceń w czasie rzeczywistym, sterowanie silnikami oraz obsługę za pośrednictwem panelu operatorskiego.',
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
              text: 'Architektura systemu i komunikacja między modułami',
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
              text: 'Architekturę rozwiązania oparto na rozdzieleniu odpowiedzialności pomiędzy moduły odpowiedzialne za akwizycję danych, ich przetwarzanie i klasyfikację oraz właściwe sterowanie pojazdem. Dane wejściowe pochodziły z kamer 2D i 3D oraz mikrofonu, a ich przetwarzanie realizowane było na komputerze PC. Każdy z modułów rozpoznawania analizował dane niezależnie, a następnie przekazywał wynik klasyfikacji do nadrzędnej aplikacji zaimplementowanej w środowisku LabVIEW. Aplikacja ta pełniła funkcję centralnego punktu komunikacyjnego i sterującego, odpowiadając za interpretację otrzymanych poleceń oraz przekazywanie odpowiednich sygnałów do platformy AGV.',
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
              text: 'Integrację komponentów zrealizowano z wykorzystaniem komunikacji sieciowej TCP/IP, serwera zaimplementowanego w Pythonie oraz mechanizmów wymiany danych pomiędzy aplikacjami. Przygotowano również rozwiązania umożliwiające równoległą pracę modułów akwizycji i klasyfikacji, dzięki czemu przetwarzanie obrazu i dźwięku nie wymagało wykonywania wszystkich operacji w jednym cyklu programu. Komunikację pomiędzy komputerem sterującym, a platformą AGV przeniesiono z połączenia USB na transmisję bezprzewodową Wi-Fi. Pozwoliło to na oddzielenie warstwy przetwarzania danych od fizycznego układu wykonawczego i stworzenie bardziej elastycznej architektury systemu.',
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
              text: 'Rozpoznawanie gestów dłoni – przetwarzanie obrazu 2D',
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
              text: 'Moduł rozpoznawania gestów 2D odpowiadał za identyfikację poleceń operatora na podstawie obrazu RGB rejestrowanego przez kamerę. Proces obejmował akwizycję obrazu, jego wstępne przetwarzanie, przygotowanie danych wejściowych oraz klasyfikację gestu z wykorzystaniem modeli uczenia maszynowego. W implementacji wykorzystano środowisko Adaptive Vision Studio, biblioteki przetwarzania obrazu oraz język Python. Opracowano i testowano różne metody klasyfikacji, w tym klasyczne algorytmy uczenia maszynowego oraz konwolucyjne sieci neuronowe (CNN).',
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
              text: 'Istotną częścią prac było przygotowanie odpowiednich zbiorów danych uczących, walidacyjnych i testowych, a także porównywanie skuteczności klasyfikatorów w różnych warunkach akwizycji. Badano między innymi wpływ przetwarzania obrazów RGB i konwersji do skali szarości na jakość rozpoznawania. W ramach rozwoju tego komponentu analizowano również możliwość wykorzystania architektur ResNet50 i MobileNetV2 z zastosowaniem uczenia transferowego (Transfer Learning). Pozwoliło to na porównanie podejść klasyfikacyjnych oraz ocenę ich przydatności w zastosowaniu przemysłowym, gdzie zmienne oświetlenie, złożone tło i odległość operatora od kamery mogą istotnie wpływać na jakość detekcji.',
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
              text: 'Rozpoznawanie gestów 3D i analiza map głębi',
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
              text: 'Uzupełnieniem klasycznej wizji komputerowej było rozpoznawanie gestów z wykorzystaniem kamery głębi 3D typu Time-of-Flight (ToF). W przeciwieństwie do standardowej kamery RGB sensor ten dostarczał informacji o odległości obiektów od urządzenia, umożliwiając uzyskanie przestrzennej chmury punktów. Dane te poddawano dalszemu przetwarzaniu, generując monochromatyczne mapy głębi, w których wartości pikseli reprezentowały odległość odpowiadających im punktów od sensora. Tak przygotowane obrazy stanowiły dane wejściowe dla procesu klasyfikacji gestów.',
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
              text: 'Przetwarzanie danych przestrzennych oraz przygotowanie materiału treningowego realizowano w Adaptive Vision Studio z wykorzystaniem dedykowanych filtrów do obsługi skanera 3D. Następnie przygotowano zbiory danych i modele klasyfikujące gesty na podstawie map głębi. Rozwiązanie to pozwalało uwzględnić nie tylko kształt i położenie dłoni w obrazie, ale również jej odległość od kamery. Miało to szczególne znaczenie w sytuacjach, w których w polu widzenia znajdowało się więcej niż jedno potencjalne źródło gestu lub warunki otoczenia utrudniały klasyfikację obrazu RGB.',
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
              text: 'Rozpoznawanie komend głosowych – przetwarzanie sygnałów audio',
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
              text: 'Moduł sterowania głosowego został opracowany w języku Python i wykorzystywał algorytmy cyfrowego przetwarzania sygnałów oraz sieci neuronowe do klasyfikacji krótkich komend operatora. Proces rozpoznawania rozpoczynał się od akwizycji sygnału z mikrofonu i detekcji fragmentu zawierającego wypowiedź. W tym celu zaimplementowano mechanizmy filtracji cyfrowej, podziału sygnału na okna czasowe, analizy energii oraz wyznaczania momentu wystąpienia komendy. Pozwalało to wyodrębnić właściwy fragment nagrania z ciągłego strumienia audio i przygotować go do dalszej analizy.',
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
              text: 'Właściwa klasyfikacja opierała się na ekstrakcji parametrów mel-cepstralnych (MFCC – Mel-Frequency Cepstral Coefficients), które reprezentowały charakterystyczne cechy sygnału mowy w postaci wektora danych o ograniczonej wymiarowości. Tak przygotowane próbki przekazywano do konwolucyjnej sieci neuronowej (CNN), której zadaniem było przypisanie wypowiedzi do odpowiedniej klasy polecenia. Model trenowano i testowano na przygotowanych zbiorach nagrań, uwzględniając między innymi komendy odpowiadające ruchowi pojazdu: jazdę do przodu, zatrzymanie oraz skręt w lewo i prawo. Istotnym elementem implementacji było również odpowiednie przygotowanie danych treningowych i ocena jakości klasyfikacji, tak aby model mógł rozpoznawać polecenia pochodzące od różnych użytkowników.',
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
              text: 'Cyfrowy układ sterowania i integracja z platformą AGV',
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
              text: 'Rozpoznane gesty i komendy głosowe stanowiły dane wejściowe dla nadrzędnego układu sterowania zaimplementowanego w LabVIEW. Na tym poziomie następowała interpretacja poleceń, wybór odpowiedniej metody sterowania oraz przekazanie sygnałów do układu wykonawczego pojazdu. Opracowano panel operatorski umożliwiający wybór sposobu interakcji z platformą i obsługę systemu. Dzięki temu poszczególne metody sterowania mogły współpracować z tym samym układem wykonawczym, bez konieczności modyfikowania logiki sterowania napędem.',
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
              text: 'Równolegle przeprowadzono prace nad samym układem regulacji pojazdu. Obejmowały one analizę istniejącego cyfrowego systemu sterowania, opracowanie modelu platformy AGV oraz modyfikację algorytmu regulacji prędkości kół z uwzględnieniem nieliniowości występujących w układzie. Wykorzystano w tym celu dane pomiarowe pozyskiwane z silników i enkoderów, które pozwalały analizować rzeczywiste zachowanie napędu oraz weryfikować działanie opracowanych rozwiązań. Do modelowania i analizy układu wykorzystywano również środowiska MATLAB i Simulink. Ostatecznie system zintegrowano z platformą za pośrednictwem kontrolera NI myRIO, realizującego komunikację z komputerem sterującym przez Wi-Fi oraz wykonywanie przekazywanych poleceń ruchu.',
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
              text: 'Technologie i zastosowane rozwiązania programistyczne',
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
              text: 'Implementacja systemu wymagała połączenia kilku środowisk programistycznych i technologii, z których każde odpowiadało za określony obszar funkcjonalny. Python stanowił podstawę implementacji modułów przetwarzania danych, algorytmów rozpoznawania oraz komunikacji sieciowej. Wykorzystano go między innymi do obsługi sygnałów audio, ekstrakcji cech, klasyfikacji komend głosowych i integracji komponentów. LabVIEW pełnił rolę nadrzędnego środowiska sterującego, odpowiedzialnego za integrację modułów, komunikację z platformą oraz interfejs operatorski. Adaptive Vision Studio zapewniało środowisko do prototypowania i implementacji algorytmów wizyjnych, przetwarzania danych z kamer oraz trenowania i testowania modeli rozpoznawania gestów.',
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
              text: 'W warstwie algorytmicznej wykorzystano biblioteki OpenCV i TensorFlow, techniki przetwarzania obrazu i sygnałów cyfrowych, klasyczne algorytmy uczenia maszynowego oraz architektury sieci neuronowych, w tym CNN. Projekt obejmował również zagadnienia przygotowania danych, ekstrakcji cech, trenowania modeli, walidacji, testowania i analizy skuteczności klasyfikacji. Istotnym aspektem implementacji była integracja niezależnych komponentów napisanych w różnych środowiskach programistycznych, z wykorzystaniem komunikacji TCP/IP i Wi-Fi. Całość stanowiła przykład wielomodułowego systemu, w którym algorytmy sztucznej inteligencji współpracowały z klasycznym oprogramowaniem sterującym oraz fizycznym układem mechatronicznym.',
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
              text: 'Rezultaty projektu',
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
              text: 'Rezultatem prac był zintegrowany system umożliwiający sterowanie fizyczną platformą AGV za pomocą gestów dłoni i komend głosowych, łączący zagadnienia programowania, przetwarzania danych, sztucznej inteligencji, komunikacji sieciowej i automatyki. Opracowane rozwiązania wizyjne stały się również podstawą do przeprowadzenia badań naukowych dotyczących skuteczności rozpoznawania gestów dłoni w zastosowaniach związanych ze sterowaniem pojazdami autonomicznymi. Wyniki tych prac zostały przedstawione w publikacji naukowej ',
              type: 'text',
              style: '',
              detail: 0,
              format: 0,
              version: 1,
            },

            {
              id: '6b1aad9275a44e3e43d65fc4',
              type: 'link',

              fields: {
                url: '/publications#using-gesture-recognition-for-agv-control-preliminary-research',
                linkType: 'custom',
                newTab: false,
              },
              format: '',
              indent: 0,
              version: 3,

              children: [
                {
                  mode: 'normal',
                  text: '„Zastosowanie rozpoznawania gestów do kontroli AGV: Wstępne badania”',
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
              text: ', opublikowanej w marcu 2023 roku przez MDPI. Publikacja koncentrowała się na wybranym aspekcie projektu - rozpoznawaniu gestów 2D - i stanowiła naukowe rozwinięcie prac nad jednym z komponentów całego systemu.',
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

export const controllingAgvUsingGestureRecognitionAndVoiceAnalysisContentEn: ProjectSeedEditorState =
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
              text: 'A multi-module control system for an AGV (Automated Guided Vehicle), enabling touchless interaction between the operator and the vehicle through hand gestures and voice commands. The solution combined 2D and 3D image processing, speech recognition, machine learning algorithms, and a digital drive control system. Individual components were developed as independent software modules communicating with a central control application. The entire system was integrated with a physical AGV platform, enabling real-time command processing, motor control, and operation through an operator interface.',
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
              text: 'System Architecture and Inter-Module Communication',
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
              text: 'The system architecture was based on separating responsibilities between modules responsible for data acquisition, processing and classification, and actual vehicle control. Input data was collected from 2D and 3D cameras and a microphone, with processing performed on a PC. Each recognition module analyzed the data independently and then forwarded its classification results to a central application implemented in the LabVIEW environment. This application served as the central communication and control point, responsible for interpreting received commands and transmitting the appropriate signals to the AGV platform.',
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
              text: 'Component integration was implemented using TCP/IP network communication, a server developed in Python, and data exchange mechanisms between applications. Solutions were also developed to enable parallel operation of the acquisition and classification modules, allowing image and audio processing without requiring all operations to be performed within a single program cycle. Communication between the control computer and the AGV platform was migrated from a USB connection to wireless Wi-Fi transmission. This made it possible to separate the data processing layer from the physical execution system and create a more flexible system architecture.',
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
              text: 'Hand Gesture Recognition – 2D Image Processing',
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
              text: 'The 2D gesture recognition module was responsible for identifying operator commands based on RGB images captured by a camera. The process involved image acquisition, preprocessing, input data preparation, and gesture classification using machine learning models. The implementation utilized Adaptive Vision Studio, image processing libraries, and Python. Various classification methods were developed and tested, including classical machine learning algorithms and convolutional neural networks (CNNs).',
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
              text: 'An important part of the work involved preparing appropriate training, validation, and test datasets, as well as comparing classifier performance under different acquisition conditions. The impact of RGB image processing and conversion to grayscale on recognition accuracy was also investigated. During the development of this component, the potential use of ResNet50 and MobileNetV2 architectures with Transfer Learning was also analyzed. This enabled a comparison of classification approaches and an assessment of their suitability for industrial applications, where variable lighting conditions, complex backgrounds, and the distance between the operator and the camera can significantly affect detection accuracy.',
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
              text: '3D Gesture Recognition and Depth Map Analysis',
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
              text: 'The conventional computer vision approach was complemented by gesture recognition using a Time-of-Flight (ToF) 3D depth camera. Unlike a standard RGB camera, this sensor provided information about the distance of objects from the device, enabling the generation of a spatial point cloud. This data was further processed to generate monochrome depth maps, in which pixel values represented the distance of corresponding points from the sensor. These prepared images served as input data for the gesture classification process.',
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
              text: 'Spatial data processing and training material preparation were performed in Adaptive Vision Studio using dedicated filters for 3D scanner support. Datasets and gesture classification models based on depth maps were then developed. This approach made it possible to account not only for the shape and position of the hand in the image but also for its distance from the camera. This was particularly important in situations where more than one potential gesture source was present in the field of view or environmental conditions made RGB image classification more difficult.',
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
              text: 'Voice Command Recognition – Audio Signal Processing',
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
              text: 'The voice control module was developed in Python and utilized digital signal processing algorithms and neural networks to classify short operator commands. The recognition process began with microphone signal acquisition and detection of the segment containing speech. For this purpose, digital filtering mechanisms, signal windowing, energy analysis, and command onset detection were implemented. This made it possible to extract the relevant segment from a continuous audio stream and prepare it for further analysis.',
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
              text: 'The actual classification process was based on the extraction of Mel-Frequency Cepstral Coefficients (MFCC), which represented characteristic speech signal features as a low-dimensional data vector. The prepared samples were then fed into a convolutional neural network (CNN), which assigned each utterance to the appropriate command class. The model was trained and tested using prepared audio datasets, including commands corresponding to vehicle movement: moving forward, stopping, and turning left or right. An important part of the implementation also involved preparing training data and evaluating classification accuracy to ensure that the model could recognize commands spoken by different users.',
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
              text: 'Digital Control System and AGV Platform Integration',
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
              text: "Recognized gestures and voice commands served as input data for the central control system implemented in LabVIEW. At this level, commands were interpreted, the appropriate control method was selected, and signals were transmitted to the vehicle's execution system. An operator interface was developed to enable users to select the interaction method and operate the system. This allowed different control methods to work with the same execution system without requiring modifications to the drive control logic.",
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
              text: "In parallel, work was carried out on the vehicle's control system itself. This included analyzing the existing digital control system, developing a mathematical model of the AGV platform, and modifying the wheel speed control algorithm to account for nonlinearities occurring within the system. Measurement data collected from motors and encoders was used to analyze actual drive behavior and verify the performance of the developed solutions. MATLAB and Simulink environments were also used for system modeling and analysis. Ultimately, the system was integrated with the platform through an NI myRIO controller, which handled communication with the control computer over Wi-Fi and execution of transmitted movement commands.",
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
              text: 'Technologies and Software Solutions',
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
              text: 'The system implementation required combining several programming environments and technologies, each responsible for a specific functional area. Python provided the foundation for implementing data processing modules, recognition algorithms, and network communication. It was used, among other things, for audio signal processing, feature extraction, voice command classification, and component integration. LabVIEW served as the central control environment, responsible for module integration, communication with the platform, and the operator interface. Adaptive Vision Studio provided an environment for prototyping and implementing vision algorithms, processing camera data, and training and testing gesture recognition models.',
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
              text: 'At the algorithmic level, OpenCV and TensorFlow libraries were used, along with image and digital signal processing techniques, classical machine learning algorithms, and neural network architectures, including CNNs. The project also covered data preparation, feature extraction, model training, validation, testing, and classification performance analysis. An important aspect of the implementation was the integration of independent components developed in different programming environments using TCP/IP and Wi-Fi communication. The entire system served as an example of a multi-module solution in which artificial intelligence algorithms worked alongside conventional control software and a physical mechatronic system.',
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
              text: 'Project Results',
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
              text: 'The result of the work was an integrated system enabling control of a physical AGV platform using hand gestures and voice commands, combining software development, data processing, artificial intelligence, network communication, and automation. The developed vision-based solutions also provided the foundation for scientific research into the effectiveness of hand gesture recognition in applications involving autonomous vehicle control. The results of this research were presented in the scientific publication ',
              type: 'text',
              style: '',
              detail: 0,
              format: 0,
              version: 1,
            },

            {
              id: '6b1aaf9575a44e3e43d65fc9',
              type: 'link',

              fields: {
                url: '/publications#using-gesture-recognition-for-agv-control-preliminary-research',
                linkType: 'custom',
                newTab: false,
              },
              format: '',
              indent: 0,
              version: 3,

              children: [
                {
                  mode: 'normal',
                  text: '"Application of Gesture Recognition for AGV Control: Preliminary Studies"',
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
              text: ', published by MDPI in March 2023. The publication focused on a selected aspect of the project – 2D gesture recognition – and represented a scientific extension of the work carried out on one of the components of the entire system.',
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
