# Polityka Prywatności

**SweepTrack Pro** — aplikacja do śledzenia GPS dla pasjonatów poszukiwania metali

Data wejścia w życie: 12 maja 2026 r. · Ostatnia aktualizacja: 15 listopada 2026 r.

Operator: Coc Lorand-Adrian P.F.A., działający pod nazwą handlową „Loriba"

CUI: 41299288 · Reg. F24/646/2019

Strona internetowa: sweeptrack.pro

---

## 1. Wstęp

Niniejsza Polityka Prywatności wyjaśnia, w jaki sposób SweepTrack Pro („Aplikacja") oraz strona internetowa sweeptrack.pro („Strona Internetowa") gromadzą, wykorzystują, przechowują i chronią dane użytkownika. Zobowiązujemy się do ochrony prywatności i zapewnienia przejrzystości naszych praktyk dotyczących danych.

Aplikacja została zaprojektowana w oparciu o **architekturę kładącą nacisk na prywatność (privacy-first)**: zapisane dane poszukiwawcze — sesje, znaleziska, wpisy sejfu — są przechowywane lokalnie na urządzeniu użytkownika, nie sprzedajemy ich i nie wykorzystujemy do profilowania. Niektóre dane opuszczają urządzenie wyłącznie w celu realizacji funkcji inicjowanych przez użytkownika opisanych w Sekcjach 3.2, 3.3 i 3.5: funkcje API w czasie rzeczywistym, opcjonalna kopia zapasowa, opcjonalna diagnostyka, opcjonalna opinia zwrotna oraz — jeśli zdecydujesz się utworzyć grupę lub do niej dołączyć — opcjonalne udostępnianie lokalizacji na żywo w Grupie na Żywo, które jest głównym celem funkcji Radar. Strona Internetowa działa oddzielnie i ma własne praktyki dotyczące danych, opisane w Sekcji 4.

## 2. Administrator danych

Dla celów Ogólnego Rozporządzenia o Ochronie Danych UE (GDPR) oraz rumuńskiego prawa o ochronie danych (ustawa 190/2018), administratorem danych jest:

**Coc Lorand-Adrian P.F.A.** (działający jako Loriba)  
CUI: 41299288 · Reg. F24/646/2019  
E-mail: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)

## 3. Dane, które gromadzimy (Aplikacja Android)

### 3.1 Dane przechowywane lokalnie na urządzeniu użytkownika

Następujące dane są tworzone przez użytkownika i przechowywane **wyłącznie na urządzeniu użytkownika**. Nigdy nie mamy dostępu do tych danych, chyba że użytkownik udostępni je w sposób wyraźny.

**Dane lokalizacji i sesji:**

- Współrzędne GPS (szerokość, długość geograficzna) podczas aktywnych sesji śledzenia
- Wartości prędkości, wysokości, kursu i dokładności z czujników urządzenia
- Metadane sesji: nazwa, data, czas rozpoczęcia/zakończenia, czas trwania, dystans, tagi
- Współrzędne trasy ze znacznikami czasu
- Nazwy lokalizacji (uzyskane przez geokodowanie odwrotne)

**Zapisy znalezisk i odkryć:**

- Typ znaleziska (Skarb, Złoto, Moneta, Relikt, Biżuteria, Śmieci, Nieposortowane/Szybki zrzut)
- Lokalizacja znaleziska (współrzędne GPS w momencie rejestracji)
- Opcjonalne metadane: nazwa, notatki, głębokość, szacowana wartość, waga
- Załączniki multimedialne: zdjęcia, nagrania dźwiękowe oraz nagrania wideo

**Dane sejfu pozwoleń:**

- Nazwy i lokalizacje miejsc
- Nazwiska właścicieli gruntów i informacje kontaktowe
- Numery pozwoleń, daty wydania, daty wygaśnięcia
- Współrzędne granic miejsca (wielokąt)
- Podpisy cyfrowe (format SVG)
- Niestandardowe tagi i notatki

**Punkty trasy (Waypoints):** Znaczniki na mapie umieszczone przez użytkownika — współrzędne, nazwa, kategoria oraz opcjonalne notatki.

**Inne dane lokalne:** Ustawienia wstępne detektora (wybrany przez Ciebie detektor, nazwa i Twoje własne notatki), nakładki map (obrazy map, które importujesz, oraz sposób ich dopasowania), pakiety map offline (pobrane przez Ciebie kafelki map), preferencje aplikacji (motyw, jednostki, język, ustawienia mapy) oraz migawki pogodowe powiązane z sesjami.

### 3.2 Dane przetwarzane tymczasowo (nieprzechowywane)

Następujące dane są wysyłane do interfejsów API stron trzecich w celu zapewnienia funkcjonalności w czasie rzeczywistym i **nie są przechowywane przez nas ani przez te usługi poza okresem natychmiastowego żądania**:

- Twoja pozycja, zaokrąglona do trzech miejsc po przecinku (około 100 m), wysyłana do Open-Meteo dla prognozy pogody i wskaźnika warunków
- Punkty trasy sesji (dokładne współrzędne) wysyłane do usługi wysokości Open-Meteo, tylko gdy otworzysz profil wysokości tej sesji
- Współrzędne przekształcane na nazwy miejsc za pośrednictwem systemowego geokodera Androida (na większości urządzeń dostarczanego przez Google Play Services) do geokodowania odwrotnego — środek trasy sesji lub środek pomiaru, używane do oznaczenia ich nazwą miejsca
- Nazwy miejsc wpisywane przez Ciebie w wyszukiwarce, wysyłane do tego samego systemowego geokodera (Google), aby znaleźć je na mapie
- Identyfikatory stacji pływów wysyłane do NOAA dla prognoz pływów (stacje przybrzeżne w USA); lista stacji jest pobierana bez żadnej lokalizacji
- Żądania kafelków mapy (które ujawniają przybliżony obszar mapy, który przeglądasz lub pobierasz) wysyłane do: USGS The National Map, w przypadku pakietów map offline, które pobierasz w Stanach Zjednoczonych; Esri/ArcGIS, w przypadku warstwy historycznej mapy topograficznej USA oraz zdjęcia satelitarnego w generowanym przez Ciebie liście zezwolenia; oraz — w przypadku rumuńskiej historycznej nakładki „Stara Mapa" — buforującego serwera proxy, który obsługujemy w Cloudflare i który pobiera kafelki z geo-spatial.org (eHarta). Pobrane pakiety map offline są przechowywane na Twoim urządzeniu. Domyślna baza map Google jest objęta sekcją Google Maps SDK w Sekcji 3.3

### 3.3 Dane przetwarzane przez usługi stron trzecich

**Google Maps SDK:** Lokalizacja urządzenia jest przetwarzana przez Google Maps do wyświetlania mapy. Podlega [Polityce Prywatności Google](https://policies.google.com/privacy).

**Google Sign-In i Google Drive (opcjonalnie):** Jeśli włączysz kopię zapasową Google Drive, adres e-mail konta Google jest przechowywany lokalnie w celu identyfikacji uwierzytelnionego konta. Dane kopii zapasowej są przesyłane do Twojego własnego konta Google Drive. Nie mamy dostępu do Twojego Google Drive.

**RevenueCat (Zakup Pro):** Aby zweryfikować i przywrócić Twój jednorazowy zakup Pro dokonany przez Google Play, Aplikacja identyfikuje się w RevenueCat za pomocą identyfikatora Android ID Twojego urządzenia dla tej aplikacji, poprzedzonego prefiksem `device:`. Aplikacja wyświetla go na ekranie SweepTrack Pro jako **ID pomocy** (dotknij, aby skopiować), aby można było nam go podać. Pozostaje taki sam po ponownej instalacji Aplikacji lub wyczyszczeniu jej danych, a zmienia się po przywróceniu telefonu do ustawień fabrycznych. Nie jest to Twoje imię, adres e-mail ani konto Google. Jeśli telefon nie udostępnia Android ID, zamiast niego używany jest losowy identyfikator wygenerowany przez RevenueCat. Podlega [Polityce Prywatności RevenueCat](https://www.revenuecat.com/privacy).

**Miesięczna liczba darmowych sesji (Firebase Realtime Database):** Dopóki korzystasz z wersji darmowej, każda rozpoczęta przez Ciebie sesja zwiększa o jeden licznik bieżącego miesiąca, przechowywany w naszej bazie Firebase Realtime Database pod tym samym Android ID. Licznik to jedna liczba na miesiąc: bez lokalizacji, bez godzin, bez treści. Utrzymuje on miesięczny limit sesji wersji darmowej po wyczyszczeniu danych Aplikacji. W wersji Pro nic nie jest zapisywane. Aby połączyć się z tą bazą, Aplikacja loguje się przez Firebase Anonymous Authentication (patrz Sekcja 3.5). Aby usunąć licznik, napisz do nas e-mail, podając swoje ID pomocy.

**Firebase Analytics i Crashlytics (Opcjonalnie — domyślnie wyłączone):** Dwa SDK Google Firebase są zintegrowane z Aplikacją, ale **oba pozostają nieaktywne, dopóki nie wyrazisz wyraźnej zgody** — poprzez prośbę o zgodę przy pierwszym uruchomieniu lub w menu **Ustawienia → Diagnostyka**. Dopóki nie wyrazisz zgody, żadne zdarzenia nie są wysyłane i żadne raporty awarii nie są przesyłane. Możesz wycofać zgodę w dowolnym momencie; cofnięcie zaczyna obowiązywać od następnego zdarzenia. Wersje deweloperskie nigdy nie aktywują Crashlytics.

Gdy są włączone:

- **Firebase Analytics** rejestruje dziewięć zagregowanych nazw zdarzeń z nieidentyfikującymi parametrami: `session_started`, `session_ended`, `find_logged`, `paywall_shown`, `premium_purchased`, `feature_gated`, `share_card_generated`, `preset_added`, `overlay_saved`. Zawartość zdarzeń **nigdy nie obejmuje** współrzędnych GPS, adresów, nazw znalezisk, zdjęć, nagrań audio, danych sejfu ani żadnych innych informacji umożliwiających identyfikację osób — wyłącznie liczniki, czasy trwania, odległości, typy znalezisk (sama kategoria) oraz identyfikatory funkcji. Zdarzenie `find_logged` zgłasza typ jako ogólną kategorię (`valuable`, `find`, `trash`, `unsorted` lub `other` dla każdego nierozpoznanego typu) zamiast konkretnego typu znaleziska, dzięki czemu zagregowany panel nie może wywnioskować rozkładu wartościowych przedmiotów rejestrowanych przez indywidualnego użytkownika.
- **Firebase Crashlytics** przesyła ślady stosu awarii wraz z modelem urządzenia, wersją systemu operacyjnego i wersją aplikacji, aby pomóc nam diagnozować błędy. Zanim jakakolwiek awaria lub błąd niekrytyczny zostanie przesłany do Crashlytics, Aplikacja **usuwa z komunikatu wyjątku podciągi w kształcie współrzędnych** (np. wzorce `lat=`/`lon=`, liczby dziesiętne ze znakiem z trzema lub większą liczbą cyfr po przecinku), tak aby pozycje GPS przechowywane w zmiennych lokalnych nie mogły przeciec przez raportowanie błędów. Ramki stosu (klasa, metoda, linia) są zachowywane do grupowania; wartości czasu wykonania nie. Procesowy handler nieprzechwyconych wyjątków stosuje to samo czyszczenie do krytycznych awarii rejestrowanych automatycznie przez SDK.

Obie usługi podlegają [Polityce Prywatności Google](https://policies.google.com/privacy) oraz [informacjom o prywatności i bezpieczeństwie Firebase](https://firebase.google.com/support/privacy).

**Opinia zwrotna w aplikacji (opcjonalnie):** Jeśli wyślesz opinię za pośrednictwem formularza opinii w Aplikacji, Aplikacja przesyła wprowadzone przez Ciebie informacje — Twoją wiadomość, wybraną kategorię oraz to, czy jest to zgłoszenie błędu, czy propozycja funkcji — wraz z modelem urządzenia, wersją Androida, wersją aplikacji oraz ustawieniami językowymi, a także, **wyłącznie jeśli zdecydujesz się go podać, Twój adres e-mail**, do funkcji Supabase Edge Function, którą obsługujemy, abyśmy mogli przeczytać Twoją opinię i na nią odpowiedzieć. Nic nie jest wysyłane, dopóki nie prześlesz formularza. Supabase, Inc. działa jako nasz podmiot przetwarzający dane (region UE). Podlega [Polityce Prywatności Supabase](https://supabase.com/privacy).

### 3.4 Dane, których Aplikacja NIE gromadzi

- **Aplikacja** nie gromadzi Twojego imienia ani numeru telefonu. Identyfikatory, których używa, to identyfikator urządzenia opisany przy RevenueCat (będący też kluczem miesięcznej liczby darmowych sesji), anonimowy identyfikator Firebase zaplecza Radar oraz adres e-mail tylko wtedy, gdy podasz go, przesyłając opinię w aplikacji (patrz Sekcje 3.3 i 3.5)
- **Aplikacja** nie wykorzystuje analiz ani raportowania błędów, chyba że wyrazisz wyraźną zgodę (patrz sekcja Firebase powyżej; domyślnie wyłączone i odwoływalne w dowolnym momencie w menu Ustawienia → Diagnostyka)
- **Aplikacja** nie wykorzystuje frameworków reklamowych ani identyfikatorów reklamowych
- **Aplikacja** nie śledzi wzorców użytkowania ani wykorzystania funkcji, z wyjątkiem miesięcznej liczby sesji rozpoczętych w wersji darmowej (Sekcja 3.3) oraz, tylko jeśli wyrazisz zgodę, zdarzeń analitycznych wymienionych powyżej
- **Aplikacja** nie tworzy profili użytkowników ani odcisków behawioralnych
- **Aplikacja** nie sprzedaje, nie wynajmuje ani nie wymienia Twoich danych i udostępnia je wyłącznie tam, gdzie sam to zainicjujesz: wywołania API w czasie rzeczywistym z Sekcji 3.2, opcjonalna kopia zapasowa Google Drive, dobrowolna diagnostyka Firebase, opcjonalne udostępnianie lokalizacji w Grupie na Żywo (Sekcja 3.5) oraz opinia, którą zdecydujesz się przesłać (Sekcja 3.3)
- **Aplikacja** nie obsługuje serwerów, które przechowują Twoje zapisane dane poszukiwawcze (sesje, znaleziska, wpisy sejfu) — z jednym wyjątkiem, który kontrolujesz: opcjonalna funkcja Grupy na Żywo (Sekcja 3.5) udostępnia Twoją lokalizację na żywo grupie, którą tworzysz lub do której dołączasz, za pośrednictwem Firebase Realtime Database firmy Google, podczas gdy jesteś w tej grupie. Poza Grupą na Żywo jedyną treścią, która trafia na serwer przez nas obsługiwany, jest opinia, którą zdecydujesz się przesłać (Sekcja 3.3)

Praktyki dotyczące danych Strony Internetowej są omówione oddzielnie w Sekcji 4.

### 3.5 Udostępnianie lokalizacji w Grupie na Żywo (opcjonalne — funkcja Radar)

SweepTrack Pro zawiera **Radar**, funkcję pozycjonowania grupy na żywo dostępną za pomocą przycisku RADAR na głównej mapie. Pozostaje ona wyłączona, dopóki nie **utworzysz grupy lub do niej nie dołączysz**. Tworzenie (hostowanie) grupy jest funkcją Pro; dołączanie do grupy jest bezpłatne. Podczas gdy jesteś w grupie, następujące dane są przesyłane do **Firebase Realtime Database** firmy Google i udostępniane w czasie rzeczywistym pozostałym członkom tej samej grupy:

- **Twoja nazwa wyświetlana** — nazwa, którą wybierasz; nie musi to być Twoje prawdziwe imię.
- **Twoja dokładna lokalizacja** — szerokość i długość geograficzna GPS wraz z dokładnością i kursem, aktualizowana podczas gdy jesteś w grupie (mniej więcej co 30 sekund oraz co kilka sekund podczas SOS).
- **Twój status** — online, wstrzymany lub nieruchomy oraz to, czy uruchomiłeś **SOS** (w tym Twoja lokalizacja w tym momencie).
- **Poziom baterii Twojego urządzenia, kolor i ikona znacznika na mapie** oraz wszelkie **pinezki**, które udostępniasz (ich typ — kopanie, znalezisko, punkt zbiórki lub zagrożenie — oraz opcjonalna nazwa), **szybkie wiadomości**, które wysyłasz (gotowe frazy, takie jak „Już idę"), lub **punkt bazowy**, który ustawiasz, każdy oznaczony Twoją nazwą wyświetlaną oraz, w przypadku pinezek i bazy, ich współrzędnymi.

**Kto może to zobaczyć:** wyłącznie członkowie grupy. Każdy, kto ma kod dołączenia grupy lub kod QR, może dołączyć i zobaczyć mapę na żywo, więc udostępniaj kod tylko osobom, z którymi zamierzasz dzielić się swoją lokalizacją. Dostęp jest egzekwowany przez reguły bezpieczeństwa po stronie serwera; osoba musi dołączyć do grupy (stając się sama widoczna), zanim będzie mogła odczytać pozycje.

**Uwierzytelnianie:** zaplecze grupy korzysta z **Firebase Anonymous Authentication** — losowego identyfikatora dla Twojej instalacji aplikacji, niepowiązanego z Twoim imieniem, adresem e-mail, numerem telefonu ani kontem Google.

**Jak długo są przechowywane:** dane lokalizacji grupy są przejściowe. Grupa **wygasa** 12 godzin po jej utworzeniu, po czym przestaje przyjmować nowe pozycje i nie można już do niej dołączyć. Opuszczenie grupy natychmiast usuwa Twój wpis członka, a grupa jest usuwana, gdy opuszcza ją jej ostatni członek. Jeśli grupa zostanie porzucona bez opuszczenia jej przez kogokolwiek, ostatnie pozycje udostępnione przed wygaśnięciem pozostają przechowywane w wygasłej grupie do czasu jej usunięcia. Nie prowadzimy długoterminowej historii Twoich przemieszczeń na naszych serwerach i możesz zażądać usunięcia w dowolnym momencie (Sekcja 18).

Samodzielna, bezpłatna aplikacja towarzysząca ma własne, pełniejsze ujawnienie w [Polityce Prywatności SweepTrack Radar](https://sweeptrack.pro/privacy-radar).

## 4. Praktyki dotyczące danych Strony Internetowej (sweeptrack.pro)

Niniejsza sekcja obejmuje praktyki dotyczące danych specyficzne dla naszej strony internetowej sweeptrack.pro. Aplikacja Android opisana w Sekcjach 3 oraz 5–18 działa niezależnie i nie współdzieli infrastruktury ze Stroną Internetową.

### 4.1 Gromadzenie adresów e-mail dla listy oczekujących

Gdy wysyłasz swój adres e-mail za pośrednictwem formularza zapisu na Stronie Internetowej, gromadzimy:

- **Adres e-mail**, który podasz
- **Znacznik czasu** zapisu
- **Adres IP** (przejściowy) — używany do ograniczania częstotliwości; nieprzechowywany poza czasem trwania żądania

**Cel:** Powiadomienie Cię, gdy SweepTrack Pro zostanie uruchomione w Google Play oraz wysyłanie okazjonalnych aktualizacji o produkcie. Nie będziemy używać Twojego adresu e-mail do żadnych innych celów, nie udostępnimy go ani nie sprzedamy.

**Podstawa prawna (GDPR):** Zgoda (Art. 6(1)(a)) — udzielona przy wysłaniu formularza.

**Przechowywanie:** Adresy e-mail są przechowywane w bazie danych Supabase Postgres hostowanej w UE (region Irlandia). Supabase, Inc. działa jako nasz podmiot przetwarzający dane zgodnie z ich standardową Umową o Przetwarzaniu Danych.

**Dostarczanie e-maili:** E-maile wychodzące są wysyłane za pośrednictwem Resend, Inc. (region UE, Irlandia), działającego jako nasz podmiot przetwarzający usługi e-mail zgodnie z ich standardową Umową o Przetwarzaniu Danych.

**Okres przechowywania:** Do momentu wypisania się lub 12 miesięcy po publicznym uruchomieniu SweepTrack Pro w Google Play, w zależności od tego, co nastąpi wcześniej.

**Wypisanie się:** Odpowiedz „remove" na dowolny e-mail, który wyślemy, lub użyj linku List-Unsubscribe, który Twój klient pocztowy wyświetla (Gmail i Outlook pokazują go obok adresu Od).

**Twoje prawa:** Dostęp, sprostowanie, usunięcie, ograniczenie, przenoszenie i prawo do wycofania zgody. Wyślij e-mail na adres [support@sweeptrack.pro](mailto:support@sweeptrack.pro), aby skorzystać z któregokolwiek z tych praw.

### 4.2 Analityka Strony Internetowej

Strona Internetowa korzysta z:

- **Vercel Analytics** — analiza przyjazna prywatności, która nie używa plików cookie i nie przechowuje indywidualnych adresów IP. Mierzy tylko zagregowane wyświetlenia stron.
- **Vercel Speed Insights** — pomiar Core Web Vitals (czas ładowania strony, przesunięcie układu, opóźnienia interakcji) na zasadzie zagregowanej.

Oba narzędzia są obsługiwane przez Vercel Inc. i podlegają [Polityce Prywatności Vercel](https://vercel.com/legal/privacy-policy). Nie gromadzą informacji osobistych i nie tworzą profili użytkowników.

### 4.3 Pliki cookie

Strona Internetowa nie ustawia plików cookie pierwszej strony do śledzenia, reklamy lub profilowania. Vercel Analytics jest bezcookie z założenia. Preferencja językowa, jeśli ją zmienisz, jest przechowywana w `localStorage` Twojej przeglądarki (nie jest to plik cookie) i jest odczytywalna tylko przez Twoją przeglądarkę.

### 4.4 Hosting i logi serwera

Strona Internetowa jest hostowana przez Vercel Inc. Vercel może automatycznie rejestrować standardowe metadane żądań (adres IP, user agent, ścieżkę żądania, znacznik czasu) w celach operacyjnych, wydajnościowych i bezpieczeństwa. Te logi są przechowywane zgodnie ze standardowymi politykami Vercel i nie są używane przez nas do śledzenia ani profilowania osób.

### 4.5 Twoje prawa dla danych Strony Internetowej

Te same prawa GDPR, UK GDPR, australijskie, kanadyjskie, CCPA, LGPD i NZ Privacy Act opisane w Sekcji 10 mają zastosowanie również do danych zebranych przez Stronę Internetową. Aby skorzystać z dowolnego prawa w odniesieniu do Twojego adresu e-mail z listy oczekujących, skontaktuj się z [support@sweeptrack.pro](mailto:support@sweeptrack.pro). Odpowiemy w ciągu 30 dni.

## 5. Podstawa prawna przetwarzania (GDPR)

- **Dane GPS/sesji, zapisy znalezisk, wpisy sejfu:** Zgoda (Art. 6(1)(a)) — aktywnie inicjujesz te działania
- **Wywołania API (pogoda, geokodowanie, kafelki mapy):** Prawnie uzasadniony interes (Art. 6(1)(f)) — niezbędne dla podstawowej funkcjonalności
- **Kopia zapasowa Google Drive:** Zgoda (Art. 6(1)(a)) — aktywujesz i uwierzytelniasz wyraźnie
- **Weryfikacja zakupu Pro:** Wykonanie umowy (Art. 6(1)(b)) — niezbędne do świadczenia opłaconych przez Ciebie funkcji
- **Firebase Analytics i Crashlytics (opcjonalnie):** Zgoda (Art. 6(1)(a)) — aktywowane poprzez prośbę przy pierwszym uruchomieniu lub w Ustawieniach, odwoływalne w dowolnym momencie
- **Udostępnianie lokalizacji w Grupie na Żywo (opcjonalnie):** Zgoda (Art. 6(1)(a)) — aktywnie tworzysz grupę lub do niej dołączasz, przy czym podczas aktywnego udostępniania wyświetlane jest powiadomienie pierwszoplanowe; cofasz zgodę, opuszczając grupę lub zamykając tę funkcję
- **Opinia zwrotna w aplikacji (opcjonalnie):** Zgoda (Art. 6(1)(a)) — wysyłana wyłącznie wtedy, gdy prześlesz formularz opinii
- **E-mail listy oczekujących (Strona Internetowa):** Zgoda (Art. 6(1)(a)) — patrz Sekcja 4.1

Możesz wycofać zgodę w dowolnym momencie, zatrzymując odpowiednią aktywność, odinstalowując Aplikację lub wypisując się z e-maili Strony Internetowej.

## 6. Jak wykorzystujemy Twoje dane

Niemal całe przetwarzanie danych Aplikacji odbywa się **lokalnie na Twoim urządzeniu**. Używamy danych Aplikacji do zapewnienia funkcji Aplikacji: wyświetlanie mapy, śledzenie sesji, rejestrowanie znalezisk, zarządzanie pozwoleniami, dane pogodowe/pływów, eksporty, kopie zapasowe i weryfikacja zakupu Pro. Dane opuszczają Twoje urządzenie wyłącznie w celu realizacji funkcji inicjowanych przez użytkownika opisanych w Sekcjach 3.2 i 3.3 (API w czasie rzeczywistym, opcjonalna kopia zapasowa, opcjonalna diagnostyka, opcjonalna opinia zwrotna).

Dane Strony Internetowej (Twój adres e-mail z listy oczekujących) są używane tylko do wysyłania komunikatów dotyczących premiery i przed premierą, jak opisano w Sekcji 4.

## 7. Przechowywanie i bezpieczeństwo danych

**Dane Aplikacji:**

- Dane sesji i znalezisk są przechowywane w bazie danych Room (SQLite) w odizolowanej prywatnej pamięci Aplikacji na Twoim urządzeniu — chronione przez model izolacji aplikacji Androida i szyfrowanie danych użytkownika urządzenia w spoczynku
- Na obsługiwanych urządzeniach wrażliwe preferencje oraz dane Sejfu Pozwoleń wykorzystują EncryptedSharedPreferences (AES-256) Androida wsparte przez Android Keystore. Jeśli Keystore lub EncryptedSharedPreferences jest niedostępny na danym urządzeniu, Aplikacja przełącza się na prywatną (odizolowaną) pamięć aplikacji i wyświetla trwałe ostrzeżenie w aplikacji, że dane te nie są osobno szyfrowane na tym urządzeniu
- Pliki multimedialne są przechowywane w prywatnej pamięci wewnętrznej Aplikacji, niedostępnej dla innych aplikacji
- Kopia zapasowa w chmurze Androida jest **wyłączona** (`android:allowBackup="false"`), aby zapobiec niezamierzonemu ujawnieniu danych
- Kopie zapasowe Google Drive są przesyłane przez HTTPS/TLS i przechowywane wyłącznie na Twoim własnym koncie. Możesz opcjonalnie zabezpieczyć kopię zapasową hasłem, które szyfruje archiwum (AES-256-GCM) na Twoim urządzeniu przed przesłaniem, tak aby nie można było go odczytać bez Twojego hasła
- Opcjonalna opinia zwrotna, którą przesyłasz, jest przekazywana przez HTTPS/TLS do funkcji Supabase Edge Function (region UE)

Dla Aplikacji nie obsługujemy serwerów, które przechowują Twoje zapisane dane poszukiwawcze. Jedynym wyjątkiem jest opcjonalna funkcja Grupy na Żywo (Sekcja 3.5), która przechowuje przejściowe, automatycznie wygasające dane lokalizacji grupy w Firebase firmy Google, podczas gdy jesteś w grupie.

**Dane Strony Internetowej:** E-maile listy oczekujących są przechowywane w bazie danych Supabase Postgres hostowanej w UE (Irlandia). Połączenia są szyfrowane (TLS). Dostęp jest ograniczony wyłącznie do celów administracyjnych. E-mail wychodzący jest wysyłany przez Resend (UE, Irlandia) za pośrednictwem TLS. Patrz Sekcja 4.

## 8. Okres przechowywania danych

**Dane Aplikacji:** Dane lokalne są przechowywane, dopóki nie zdecydujesz się ich usunąć. Możesz usunąć poszczególne elementy w Aplikacji, wyczyścić wszystkie dane za pośrednictwem ustawień Androida lub odinstalować Aplikację. Kopie zapasowe Google Drive pozostają, dopóki nie usuniesz ich ręcznie ze swojego konta.

**Dane Strony Internetowej:** E-maile listy oczekujących są przechowywane do momentu wypisania się lub 12 miesięcy po publicznym uruchomieniu, w zależności od tego, co nastąpi wcześniej. Następnie adresy są usuwane z bazy danych Supabase.

## 9. Udostępnianie i ujawnianie danych

Nie sprzedajemy, nie wynajmujemy ani nie wymieniamy Twoich danych osobowych. Możesz wybrać udostępnienie danych Aplikacji poprzez eksporty (GPX, KML, CSV, JSON), karty udostępniania sesji, kopię zapasową Google Drive lub udostępnianie lokalizacji na żywo w grupie Radar (Sekcja 3.5) — wszystkie inicjowane przez użytkownika. Jeśli prześlesz opinię w aplikacji, jest ona przetwarzana w naszym imieniu przez Supabase (patrz Sekcja 3.3). Dane listy oczekujących Strony Internetowej są przetwarzane wyłącznie przez naszych wskazanych podmiotów przetwarzających (Supabase, Resend) w celach opisanych w Sekcji 4.

## 10. Twoje prawa (GDPR i międzynarodowe)

### Prawa GDPR (Mieszkańcy UE/EOG)

- **Dostęp** — Twoje dane Aplikacji są w pełni dostępne na Twoim urządzeniu; dla danych Strony Internetowej wyślij e-mail na adres [support@sweeptrack.pro](mailto:support@sweeptrack.pro)
- **Sprostowanie** — edytuj wszystkie rekordy bezpośrednio w Aplikacji lub wyślij nam e-mail w celu korekty danych Strony Internetowej
- **Usunięcie** — usuń poprzez usunięcie w aplikacji lub odinstalowanie; dla danych Strony Internetowej wypisz się lub wyślij nam e-mail
- **Ograniczenie** — kontroluj całe przetwarzanie, uruchamiając/zatrzymując funkcje
- **Przenoszenie danych** — eksportuj dane Aplikacji przez GPX, KML, CSV, JSON
- **Sprzeciw** — zatrzymaj dowolną funkcję w dowolnym momencie
- **Wycofanie zgody** — w dowolnym momencie bez wpływu na wcześniejsze przetwarzanie

### Wielka Brytania (UK GDPR)

Twoje prawa zgodnie z UK GDPR i ustawą o ochronie danych z 2018 r. są równoważne z powyższymi prawami GDPR. Możesz skontaktować się z [ICO](https://ico.org.uk).

### Australia (Privacy Act 1988)

Masz prawa zgodnie z Australian Privacy Principles (APPs), w tym dostęp i sprostowanie. Możesz skontaktować się z [OAIC](https://www.oaic.gov.au).

### Kanada (PIPEDA)

Masz prawa zgodnie z PIPEDA i obowiązującym prowincjonalnym ustawodawstwem dotyczącym prywatności, w tym dostęp, sprostowanie i wycofanie zgody. Możesz skontaktować się z [Biurem Komisarza ds. Prywatności Kanady](https://www.priv.gc.ca).

### Mieszkańcy Kalifornii (CCPA/CPRA)

**Nie** sprzedajemy ani nie udostępniamy żadnych informacji osobistych. Nie używamy danych do reklamy behawioralnej między kontekstami. Masz prawa do wiedzy, usunięcia, ograniczenia wykorzystania wrażliwych danych i niedyskryminacji.

### Mieszkańcy Brazylii (LGPD)

Mają zastosowanie równoważne prawa zgodnie z Lei Geral de Proteção de Dados. Możesz skontaktować się z [ANPD](https://www.gov.br/anpd).

### Nowa Zelandia (Privacy Act 2020)

Masz prawa zgodnie z Privacy Act 2020, w tym dostęp i sprostowanie. Możesz skontaktować się z [Komisarzem ds. Prywatności NZ](https://www.privacy.org.nz).

### Inne jurysdykcje

Niezależnie od lokalizacji masz pełną kontrolę nad swoimi danymi. Tam, gdzie prawo lokalne przyznaje dodatkowe prawa dotyczące prywatności, których nie można zrzec się w drodze umowy, te prawa mają zastosowanie.

## 11. Prywatność dzieci

Ani Aplikacja, ani Strona Internetowa nie są skierowane do dzieci poniżej 18 roku życia. Docelowym użytkownikiem Aplikacji jest dorosły poszukiwacz z wykrywaczem metali; wiele funkcji (sejf na pozwolenia, umowy z właścicielami gruntów, podpisy cyfrowe, zakupy) wymaga w większości jurysdykcji statusu prawnego osoby dorosłej. Świadomie nie gromadzimy informacji osobistych od dzieci poniżej 18 roku życia. Jeśli uważasz, że dziecko korzystało z Aplikacji lub Strony Internetowej, możesz usunąć jego dane, czyszcząc dane Aplikacji, odinstalowując lub wypisując się z listy oczekujących.

## 12. Wyjaśnienie uprawnień (Aplikacja)

- **ACCESS_FINE_LOCATION** — GPS do śledzenia trasy podczas sesji oraz, gdy jesteś w grupie Radar, do udostępniania Twojej pozycji tej grupie
- **ACCESS_COARSE_LOCATION** — przybliżona lokalizacja zastępcza, gdy precyzyjny GPS jest niedostępny
- **FOREGROUND_SERVICE / FOREGROUND_SERVICE_LOCATION** — utrzymanie działającego trackera GPS jako usługi pierwszoplanowej, aby śledzenie (oraz udostępnianie przez Radar, gdy jesteś w grupie) było kontynuowane przy wyłączonym ekranie
- **CAMERA** — robienie zdjęć i nagrywanie filmów dla rejestrowania znalezisk oraz skanowanie kodu QR grupy Radar
- **RECORD_AUDIO** — nagrywanie notatek audio dla znalezisk
- **READ/WRITE_CALENDAR** — zapisuje przypomnienia o wygaśnięciu pozwoleń sejfu w lokalnym kalendarzu Twojego urządzenia. Jeśli masz włączoną synchronizację z kalendarzem w chmurze w Androidzie (na przykład synchronizację Google Calendar), te przypomnienia zostaną zsynchronizowane z Twoim kontem wraz z resztą kalendarza — synchronizacja ta jest kontrolowana przez ustawienia Androida, a nie przez Aplikację
- **INTERNET** — pogoda, geokodowanie, pływy, mapy i pobieranie map offline, zakup Pro, Radar, kopia zapasowa Google Drive oraz opcjonalna diagnostyka i opinia zwrotna
- **ACCESS_NETWORK_STATE** — wykrywanie stanu offline przed wykonaniem połączeń sieciowych
- **REQUEST_IGNORE_BATTERY_OPTIMIZATIONS** — prośba do Androida, aby nie zatrzymywał trackera GPS podczas długich sesji ani udostępniania przez Radar przy wyłączonym ekranie. Android wyświetla własne zapytanie, a Ty możesz odmówić
- **POST_NOTIFICATIONS** — powiadomienie o śledzeniu GPS i alerty strażnika perymetru
- **VIBRATE** — alerty granicy strażnika perymetru oraz reakcja haptyczna Aplikacji na dotyk
- **com.android.vending.BILLING** — jednorazowy zakup Pro przez Google Play
- **WAKE_LOCK** — deklarowane przez biblioteki używane przez Aplikację (Google Play Services, Firebase, systemowy harmonogram zadań w tle Androida) do dokończenia krótkich zadań w tle
- **USE_BIOMETRIC / USE_FINGERPRINT** — deklarowane przez bibliotekę dołączoną do Aplikacji; sama Aplikacja nigdy nie prosi o Twój odcisk palca ani twarz
- **ACCESS_ADSERVICES_ATTRIBUTION** — deklarowane przez bibliotekę Firebase Analytics firmy Google; Aplikacja nie wyświetla reklam, a uprawnienie do identyfikatora reklamowego (AD_ID) zostało z Aplikacji usunięte
- **Install referrer (BIND_GET_INSTALL_REFERRER_SERVICE)** i **READ_GSERVICES** — deklarowane przez biblioteki Google używane przez Aplikację (Firebase, Google Play Services)

Możesz cofnąć dowolne uprawnienie w dowolnym momencie za pośrednictwem ustawień Androida.

## 13. Pliki cookie i śledzenie

**Aplikacja** nie wykorzystuje plików cookie, web beacons, znaczników pikselowych, odcisków palców urządzenia ani żadnych innych technologii śledzenia. **Strona Internetowa** nie ustawia plików cookie pierwszej strony; patrz Sekcja 4.3, aby uzyskać pełne ujawnienie plików cookie Strony Internetowej.

## 14. Międzynarodowe transfery danych

**Dane Aplikacji:** Ponieważ wszystkie dane poszukiwawcze są przechowywane lokalnie na Twoim urządzeniu, nie odbywają się międzynarodowe transfery danych pod naszą kontrolą. Wywołania API stron trzecich (Sekcja 3.2), opcjonalna kopia zapasowa Google Drive, opcjonalna diagnostyka Firebase, opcjonalne udostępnianie lokalizacji w Grupie na Żywo (Sekcja 3.5, za pośrednictwem Firebase firmy Google) oraz opcjonalna opinia zwrotna mogą być przetwarzane w jurysdykcjach, w których te usługi działają.

**Dane Strony Internetowej:** E-maile listy oczekujących są przechowywane w UE (Irlandia) przez Supabase i przetwarzane przez Resend (UE, Irlandia). Jeśli uzyskujesz dostęp do Strony Internetowej spoza UE, Twój e-mail jest przesyłany do UE w celu przetwarzania.

## 15. Powiadomienie o naruszeniu danych

**Aplikacja:** Twoje zapisane dane poszukiwawcze są przechowywane na Twoim urządzeniu, a nie na serwerach, które obsługujemy, więc nie są narażone przez naruszenie naszej infrastruktury. Jedynym wyjątkiem jest opcjonalna funkcja Grupy na Żywo (Sekcja 3.5): podczas gdy jesteś w grupie, Twoja lokalizacja na żywo jest przechowywana przejściowo w Firebase firmy Google, z dostępem ograniczonym przez reguły po stronie serwera do członków tej grupy. Jeśli dowiemy się o luce w Aplikacji, wydamy aktualizację i powiadomimy użytkowników za pośrednictwem Aplikacji lub strony internetowej. Opcjonalna opinia zwrotna, którą przesyłasz, jest przechowywana przez naszego podmiot przetwarzający Supabase zgodnie z jego własnymi protokołami powiadamiania o naruszeniach.

**Strona Internetowa:** Nasi podmiotowie przetwarzający (Supabase, Resend) utrzymują własne protokoły powiadamiania o naruszeniach. W mało prawdopodobnym przypadku naruszenia wpływającego na Twój adres e-mail z listy oczekujących powiadomimy Cię oraz odpowiedni organ nadzorczy (ANSPDCP) w ciągu 72 godzin, zgodnie z wymaganiami GDPR.

## 16. Zmiany w tej polityce

Możemy aktualizować niniejszą Politykę Prywatności, aby odzwierciedlić zmiany funkcjonalności lub obowiązujących przepisów. Data „Ostatnia aktualizacja" zostanie zaktualizowana. Istotne zmiany będą komunikowane za pośrednictwem Aplikacji lub strony internetowej.

## 17. Polityki prywatności stron trzecich

- [Google (Maps, Drive, Sign-In, systemowy geokoder)](https://policies.google.com/privacy)
- [Firebase (Analytics i Crashlytics — tylko za zgodą)](https://firebase.google.com/support/privacy)
- [RevenueCat](https://www.revenuecat.com/privacy)
- [Open-Meteo](https://open-meteo.com/en/terms)
- [USGS The National Map](https://www.usgs.gov/privacy-policies) (pobieranie map offline w Stanach Zjednoczonych)
- [Esri/ArcGIS](https://www.esri.com/en-us/privacy/overview)
- [eHarta / geo-spatial.org](https://www.geo-spatial.org)
- [Cloudflare](https://www.cloudflare.com/privacypolicy/) (serwer proxy kafelków map historycznych)
- [NOAA](https://www.noaa.gov/privacy-policy)
- [Vercel](https://vercel.com/legal/privacy-policy) (Hosting Strony Internetowej + analityka)
- [Supabase](https://supabase.com/privacy) (Baza danych Strony Internetowej + opinia zwrotna w aplikacji)
- [Resend](https://resend.com/legal/privacy-policy) (E-mail Strony Internetowej)

## 18. Skontaktuj się z nami

**Coc Lorand-Adrian P.F.A.** (działający jako Loriba)  
CUI: 41299288 · Reg. F24/646/2019  
E-mail: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)  
Strona internetowa: [https://sweeptrack.pro](https://sweeptrack.pro)

W sprawie zapytań związanych z GDPR możesz również skontaktować się z ANSPDCP (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal) pod adresem [dataprotection.ro](https://www.dataprotection.ro).

---

Niniejsza Polityka Prywatności obowiązuje od 12 maja 2026 r. i ma zastosowanie do wszystkich wersji SweepTrack Pro.
