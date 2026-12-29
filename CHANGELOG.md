# Changelog

Wszystkie istotne zmiany w tym projekcie są opisywane w tym pliku.

Format oparty na [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/),
projekt stosuje [wersjonowanie semantyczne](https://semver.org/lang/pl/).

## [Unreleased]

## [0.38.0] - 2026-12-29

### Dodano
- **Zużycie → Gaz: średnia temperatura na zewnątrz** pod każdym miesiącem i w podpowiedzi, żeby było widać, czy różnica
  w gazie bierze się z pogody. Czujnik wybiera się w opcjach (Kocioł → „Temperatura zewnętrzna do wykresu gazu”); musi
  mieć statystyki długoterminowe w HA. Bez wyboru panel bierze pierwszy z czujników zewnętrznych, który je ma.

### Zmieniono
- **Zużycie → Prąd: 14 miesięcy zamiast 12**, tak samo jak przy gazie: z tym samym miesiącem rok wcześniej i rokiem przy
  powtórzonych miesiącach.

### Naprawiono
- **Linie siatki na wykresach słupkowych** były narysowane wyżej niż wartości na osi (słupek 286 sięgał dopiero linii 250),
  a górna przecinała tytuł.
- **Miesiąc z wyzerowanym licznikiem** (ujemna suma w statystykach) znikał z wykresu miesięcy; teraz jest liczony z dni.

## [0.37.0] - 2026-12-29

### Zmieniono
- **Zużycie → Gaz: 14 miesięcy zamiast 12**: obok bieżącego miesiąca jest na wykresie ten sam miesiąc rok wcześniej
  i jeszcze jeden przed nim. Miesiące, które się powtarzają, mają przy podpisie rok („gru 25”; na telefonie rok jest
  w podpowiedzi po dotknięciu słupka). Miesięcy sprzed początku statystyk w HA wykres nie pokazuje, więc przy krótszej
  historii słupków jest mniej (co najmniej 12), a tytuł podaje ich liczbę.

## [0.36.0] - 2026-12-24

### Dodano
- **Bramy i garaże — „Otwórz i zostaw otwartą”**: otwiera i wstrzymuje automatyczne zamykanie w HA. Przy otwartej bramie
  ten sam przycisk wstrzymuje je albo przywraca, a kafelek pokazuje „Nie zamknie się sama”. Przycisk jest przy bramach
  i garażach z pomocnikiem `input_boolean.<brama>_zostaw_otwarta` (README → Brama bez automatycznego zamykania).
- **Technika → Serwer: aktualizacje**: lista tego, co czeka na instalację na serwerze i maszynach, z przyciskami
  „Sprawdź”, „Aktualizuj bez restartu” i „Aktualizuj z restartem” (oba po potwierdzeniu). Sekcja pojawia się, gdy
  w Home Assistancie są encje `…_aktualizacje` wystawione przez usługę po stronie serwera (opis w README).

## [0.35.0] - 2026-12-23

### Dodano
- **Arkusz pokoju na telefonie — zamykanie gestem**: przeciągnięcie w dół za uchwyt u góry (albo za nazwę pokoju)
  zamyka arkusz, a krótkie pociągnięcie wraca na miejsce. Uchwyt zostaje u góry także po przewinięciu.

### Zmieniono
- **Efekty „Pełne” bez rozmycia szkła** (Neon): karty, dolny pasek i okna nie rozmywają już tła, za to mniej
  prześwitują. Rozmycie nad ruchomym niebem było liczone od nowa w każdej klatce i kosztowało najwięcej ze wszystkich
  efektów. „Spokojnie” i wygląd klasyczny bez zmian.

### Naprawiono
- **„Wstecz” przy otwartym arkuszu pokoju** (gest i przycisk telefonu, przeglądarka) zamyka arkusz, zamiast
  przenosić na poprzednią stronę.

## [0.34.0] - 2026-12-23

### Dodano
- **Wymaga uwagi — „Cofnij”**: po „zrobione” albo „jutro” (gest i przyciski) przez kilka sekund jest dymek, który przywraca
  sprawę.
- **Reakcja na dotyk**: przyciski lekko się ściskają przy naciśnięciu, a karty i wiersze ciemnieją — widać, że dotknięcie
  weszło, zanim HA potwierdzi zmianę.

### Zmieniono
- **Przełączniki**: długa nazwa łamie się na dwie linie zamiast urywać po kilku literach.
- **Efekty „Pełne” lżejsze** (Neon): deszcz i śnieg przesuwają gotowe warstwy zamiast przemalowywać ekran, pulsujące
  znaczniki rozjaśniają warstwę pod spodem, a linia prądu i rury w Żywym domu przemalowują się kilka razy rzadziej.

### Naprawiono
- **Wymaga uwagi — przesuwanie palcem**: karta idzie dokładnie za palcem; stany przysłane przez HA w trakcie gestu nie
  zostawiają jej przesuniętej; gest przerwany przez przeglądarkę albo system niczego nie zatwierdza.
- **Mikroanimacje (Neon z efektami)** — opisane w 0.21.0, ale ich style nie trafiły do wydania: karty wjeżdżają kolejno
  przy zmianie strony, liczby (pasek domu, podsumowanie kotła, licznik spraw) przewijają się przy zmianie wartości,
  a po zamknięciu ostatniej sprawy w *Wymaga uwagi* pojawia się iskra. Tylko przy efektach „Pełne” i bez systemowego
  „ogranicz ruch”.
- **Efekty „Spokojnie”**: zatrzymują też płomyk, poświatę pokręteł, wentylator, bramę w ruchu i automat w toku — dotąd
  ruszały się mimo „bez ruchu”.
- **Systemowe „ogranicz ruch” przy efektach „Pełne”**: deszcz, śnieg, mgła i błyski burzy przestają się ruszać.
- **Ciepło → Pierścienie na telefonie**: długa nazwa pokoju nie rozpycha strony poza ekran.
- **Ciepło → Pokrętła na telefonie**: karta nie zostaje uniesiona po dotknięciu.
- **Odmiana po liczbie**: „2 pracują”, „5 otwartych”, „2 aktywne kupony”.

## [0.33.0] - 2026-12-20

### Dodano
- **Dom → Szambo**: kafelek pod odpadami z napełnieniem zbiornika (liczonym z wodomierza) i terminem zamówienia wywozu —
  pasek z procentem, a gdy zbliża się ostatni termin zamówienia (zapas z ustawień integracji) pomarańczowa ramka,
  po terminie czerwona; po złożeniu zamówienia „zamówione” z terminem wywozu. Administrator dotknięciem otwiera pulpit
  integracji (`/szambo-wywoz`: zamawianie, faktury, historia), pozostali dorośli widzą sam stan, konto dziecka nic.
  Czyta tylko `sensor.szambo_napelnienie` i `sensor.szambo_zamowiony_wywoz` (własna integracja Szambo, bez danych
  osobowych); wykrywany sam, bez opcji i bez restartu HA.

## [0.32.0] - 2026-12-16

### Dodano
- **Przesyłki DPD — termin i strona paczki**: karta paczki pokazuje planowany termin doręczenia, a po przełożeniu
  *Nowy termin* (np. „jutro, czwartek 17.12”). Przycisk *Strona w DPD* pobiera link do strony tej paczki w DPD
  (tam zmienia się termin i miejsce) i otwiera ją drugim dotknięciem; linku nigdzie nie zapisuje. Wymaga wersji
  Polish Shipment Tracking z usługą `get_dpd_management_url` (fork `keysim86`).

### Naprawiono
- **Przesyłki DPD — „Odśwież” na karcie paczki** naciskało przycisk „zarządzaj” integracji (też ma numer paczki):
  paczka się nie odświeżała, a link do jej strony z kodem dostępu trafiał na szynę zdarzeń HA.

## [0.31.0] - 2026-12-07

### Dodano
- **Kocioł → Ostatnie 30 dni**: gaz na dobę w kWh i czas pracy palnika w minutach, warstwowo po obiegach
  (ogrzewanie / ciepła woda), ze średnią z pełnych dni i podpowiedzią (czas także w godzinach). Gaz w m³ zamienia
  się na kWh przez nową opcję *Współczynnik konwersji gazu* (dzienna średnia ze statystyk); źródła w kWh idą
  wprost. Czas pracy z nowej opcji *Czas pracy palnika* — narastające liczniki (min / h / s), po jednym na obieg.
- **Moc palnika na wykresie 24 h** (Kocioł → Serwis): pole pod liniami temperatur na własnej skali 0–100 %,
  wartość w podpowiedzi i w legendzie.

## [0.30.2] - 2026-12-04

### Zmieniono
- **Wszystkie potwierdzenia są w karcie** zamiast w okienku przeglądarki: restart i wyłączanie maszyn,
  aktualizacje i PoE, ukrywanie przesyłki, tryby lodówki, konserwacja zmywarki, frytkownica, koszenie strefy
  i zerowanie liczników robota.

### Naprawiono
- **Wykres liniowy na telefonie** (np. Kocioł → Serwis): opis dołu osi nie nachodzi już na legendę.

## [0.30.1] - 2026-12-04

### Zmieniono
- **Nastawy instalatorskie: potwierdzenie w karcie** (pod zmienianym wierszem, w stylu panelu) zamiast
  okienka przeglądarki.

### Naprawiono
- **Technika → Proxmox: czas działania** węzła, maszyn i kontenerów znowu się wyświetla (czujniki z klasą
  urządzenia `uptime`).

## [0.30.0] - 2026-12-04

### Dodano
- **Ciepło → Kocioł → Serwis: „Nastawy instalatorskie”** — osobna lista ustawień (opcja „Nastawy
  instalatorskie”); każda zmiana wymaga potwierdzenia. Encje `sensor` są pokazywane tylko do odczytu.

## [0.29.0] - 2026-12-04

### Dodano
- **Ciepło → Kocioł: przycisk „Cyrkulacja teraz”** na karcie ciepłej wody, ze stanem pompy (opcja
  „Przycisk Cyrkulacja teraz”: skrypt, `button` albo `input_button`).

## [0.28.0] - 2026-12-04

### Dodano
- **Ciepło → Kocioł → Serwis: pompa cyrkulacyjna ciepłej wody** — nowy wskaźnik „Cyrkulacja” (opcja
  „Pompa cyrkulacyjna CWU”, np. ebusd `bai/StatusCirPump`).

### Zmieniono
- **Wskaźnik „Ciepła woda” pokazuje „grzeje się”** zamiast „potrzebna”. Przy kotle z zasobnikiem w opcji
  „Grzanie ciepłej wody” trzeba wskazać czujnik ładowania zasobnika (`bai/HwcDemand` pozostaje wtedy wyłączony).

### Naprawiono
- **Program tygodnia → Ciepła woda: jedna temperatura zamiast pola przy każdym przedziale.** Sterownik (VRC720) ma
  jedną temperaturę dla całego programu, więc przy różnych wartościach wygrywał ostatnio zapisany przedział.

## [0.27.1] - 2026-12-04

### Naprawiono
- **Ciepło: wykres 24 h także w pokojach bez osobnego czujnika** — gdy temperaturę mierzy sama głowica (kafelki
  i lista), wykres powstaje z historii termostatu (`current_temperature`).

## [0.27.0] - 2026-12-04

### Dodano
- **Ciepło → Kocioł → Serwis: listy wyboru w „Nastawach”** — obok liczb z −/+ można wskazać encje `select` /
  `input_select`, np. wpływ temperatury pokojowej w regulatorze kotła.
- **Ciepło → Kocioł → Serwis: histereza głowic termostatycznych** — każda głowica osobno i przycisk dla wszystkich
  naraz (encje `number.*_temperature_accuracy`, np. Sonoff TRV-ZBT).

## [0.26.0] - 2026-11-30

### Zmieniono
- **Zdrowie → Waga: tempo z ostatnich 3 miesięcy.** Kafelek „Średnie tempo” liczył od startu, więc gdy redukcja
  zwalnia, zawyżał tempo i prognozy wychodziły za wcześnie. Teraz kafelek „Tempo (3 mies.)” pokazuje trend
  (regresja liniowa) pomiarów z ostatnich 90 dni, a tempo od startu jest w podpisie. Z tego tempa liczą się też
  prognozy celów i „Do normy BMI”. Przy krótszej historii (mniej niż 4 tygodnie pomiarów w oknie) zostaje tempo od startu.

## [0.25.2] - 2026-11-28

### Naprawiono
- **Zakupy: produkty Bring! po niemiecku** — „Chiasamen”, „Kidneybohnen” i „Schokoriegel” są teraz po polsku
  (Nasiona chia, Fasola, Czekolada). Aplikacja Bring! zna więcej produktów niż publiczny słownik, z którego korzysta
  integracja HA, więc takie pozycje przychodzą pod niemieckim kluczem. Hearth ma teraz własny słownik dla nich (nazwa i dział po polsku), a dodane z panelu trafiają
  do Bring! pod kluczem produktu. Kafelek bez ikony w Bring! pokazuje literę zamiast pustego pola.

## [0.25.1] - 2026-11-25

### Dodano
- **Styl kart pokoi „Pierścienie”** — dotychczasowa karta wyglądu neon jako zwykły styl do wyboru (w ustawieniach
  panelu i integracji). W wyglądzie klasycznym rysowana jak pokrętła.

### Naprawiono
- **Wybór stylu kart (kafelki / lista / pokrętła) nie działał w wyglądzie neon** — neon zawsze pokazywał pierścienie.
  Styl działa teraz w obu wyglądach; w neonie kafelki, lista i pokrętła mają szkło i poświatę.

## [0.25.0] - 2026-11-25

### Dodano
- **Zużycie → Prąd: strefy z integracji Taryfy prądu.** Opcja „taryfa” może wskazywać encję strefy punktu poboru
  integracji `taryfy_pradu` — pasek stref, „taniej od” i ceny biorą się z jej planu godzinowego, dla dowolnej taryfy
  (G11, G12, G12w, G12as, G13, G13s, G14dynamic). Kolory stref według ceny, od najtańszej; nazwy stref z integracji.
  Dotychczasowy format pakietu YAML (24 znaki n/p/s) nadal działa.
- **Zużycie → Prąd: karta „Porównanie taryf”.** Ranking kosztów za ostatnie 30 dni i 12 miesięcy na rzeczywistym
  zużyciu (z integracji, bez opłaty handlowej), różnica do obecnej oferty i rekomendacja zmiany.

### Zmieniono
- Cena „teraz” w Zużyciu pochodzi z encji ceny punktu poboru integracji, gdy strefa jest z integracji
  (wcześniej zawsze ze źródła sieci w panelu Energia).

## [0.24.1] - 2026-11-18

### Naprawiono
- **Żywy dom: przerywana linia ciepła także w suterenie.** Animowana woda grzewcza (gdy pali się w kotle) biegła
  tylko pod kondygnacjami nad ziemią, a w suterenie jej nie było. Rury biegną teraz też pod pokojami suterenu,
  a pion przedłuża się w dół.

## [0.24.0] - 2026-11-14

### Zmieniono
- **„Wymaga uwagi”: odłożone i zrobione sprawy wspólne dla całego domu** — „Wyjęte”, „Odebrane”, „Wystawione”, przesunięcie w prawo i „Jutro” w dowolnej przeglądarce, przez dowolne konto, chowają sprawę we wszystkich otwartych panelach od razu (dotąd tylko na urządzeniu, na którym kliknięto). Sprawa wraca przy następnym wystąpieniu: nowy cykl zmywarki czy pralki, kolejne otwarcie bramy, nowa poczta; alert albo głowica bez kontaktu — gdy zniknie na co najmniej 5 min i pojawi się znowu. „Pokaż” przywraca odłożone sprawy na wszystkich urządzeniach. Stan trzyma Home Assistant (`.storage/hearth.attention`, wpisy starsze niż 14 dni wypadają same); wcześniejsze wybory z pamięci przeglądarki przenoszą się przy pierwszym otwarciu panelu. Konto z „Bez dostępu” nie czyta ani nie zmienia tego stanu. Nowy kod integracji = restart HA po aktualizacji; do restartu panel działa jak dotąd.

## [0.23.0] - 2026-11-10

### Dodano
- **Auta: paliwo w procentach dla aut podających litry** (np. Renault) — nowa opcja *Pojemność baku* w sekcji Auta i Roboty (lista: lokalizator auta + pojemność w litrach). Karta pokazuje wtedy procent baku z paskiem, a litry zostają dopiskiem obok zasięgu. Bez wpisu — jak dotąd, litry. Nowa opcja = restart HA po aktualizacji.

### Naprawiono
- **Auta: brak zasięgu w Kia** — karta brała pierwszy czujnik zasięgu, a w spalinowej Kia „Zasięg na paliwie” jest stale niedostępny (wartość ma „Całkowity zasięg jazdy”). Teraz kolejność: łączny, na paliwie, na prądzie, reszta po nazwie — i pierwszy z wartością.

## [0.22.2] - 2026-11-05

### Naprawiono
- **Frytkownica (Tuya Local): temperatura, czas i start z karty AGD** — przy programie „Brak” frytkownica ignoruje nastawy i start; jej przyciski same wybierają „Własne ustawienia”. Karta robi teraz to samo: pierwsze − / + albo „Start” ustawia program (frytkownica podstawia swoją temperaturę i czas), kolejne zmieniają nastawy, a „Start” rusza po chwili. Wymaga encji `select.*_program` z profilu Tuya Local (ha-package).

### Zmieniono
- Frytkownica: stany po polsku (ustawianie, gotuje, pauza, otwarta szuflada, potrząśnij koszem, gotowe, podtrzymanie ciepła…) i bieżący program obok stanu; − / + nieaktywne, gdy frytkownica jest wyłączona (zapis by ją wybudził).

## [0.22.1] - 2026-11-05

### Usunięto
- **„Wymaga uwagi” bez kuponów kończących się dziś** (PAYBACK, Lidl Plus) — na prośbę użytkownika; kupony z datą ważności zostają na stronie *Zakupy → Kupony*.

## [0.22.0] - 2026-11-04

Wilgotność w Żywym domu — zbiorczo z 0.22.0-beta.1 (szczegóły niżej). Zmienił się tylko panel: wystarczy odświeżyć go w przeglądarce.

### Dodano
- **Żywy dom: przełącznik *Temperatura | Wilgotność*** nad domem (wybór pamięta urządzenie) — warstwa wilgotności koloruje pokoje (sucho ≤ 35%, 40–60%, wilgotno ≥ 65%) i pokazuje % zamiast stopni; pokój bez czujnika jest szary.
- **Kropla przy pokoju** — za wilgotno (pełna niebieska) albo za sucho (pusta piaskowa) bez przerwy od ponad 2 h, z historii czujnika; krótki skok po prysznicu jej nie zapala.

### Zmieniono
- README: zrzut wyglądu Neon z przełącznikiem warstwy.

## [0.22.0-beta.1] - 2026-11-04

### Dodano
- **Żywy dom: wilgotność w pokojach** — przełącznik *Temperatura | Wilgotność* nad domem (wybór pamięta urządzenie, widoczny, gdy choć jeden pokój ma czujnik wilgotności). Warstwa wilgotności koloruje pokoje (sucho ≤ 35% — piaskowy, 40–60% — miętowy, wilgotno ≥ 65% — niebieski) i pokazuje % zamiast stopni; pokój bez czujnika jest szary. Czujnik: wilgotność pokoju Hearth, a w obszarach bez termostatu — czujnik wilgotności obszaru (bez czujnika zewnętrznego z opcji).
- **Kropla przy pokoju** (obie warstwy) — za wilgotno (≥ 65%, pełna niebieska) albo za sucho (≤ 35%, pusta piaskowa) bez przerwy od ponad 2 h, z historii czujnika; krótki skok po prysznicu jej nie zapala. Objaśnienie obok przełącznika, gdy któraś kropla świeci; opis także dla czytników ekranu.

### Zmieniono
- Na *Teraz* w wyglądzie Neon panel pobiera historię 24 h czujników wilgotności Żywego domu (razem z historią sprzętów z cyklem — jedno zapytanie).
- Podgląd deweloperski: `?damp=demo` pokazuje znaczniki wilgotności.

## [0.21.1] - 2026-11-04

### Naprawiono
- **Siatki liczb bez szarej plamy** — gdy ostatni rząd siatki nie był pełny (np. *Moje zdrowie → Waga*: „Następny cel” i „Spalono tłuszczu” pod sześcioma kafelkami), puste miejsce wypełniał kolor linii. Linie między komórkami rysują teraz obrysy komórek, a puste miejsce ma tło karty — dotyczy wszystkich takich siatek (pasek domu, kocioł, gaz, zdrowie, sieć, kamery) w obu wyglądach; styl Pokrętła bez zmian.

### Zmieniono
- **Podgląd deweloperski (`dev/`)** dorabia dzisiejsze zużycie godzina po godzinie z profilu doby (średnia z ostatnich 7 dni migawki, strefy G13s według sezonu i typu dnia) — migawka powstała tuż po północy i nie ma statystyk godzinowych, więc „Dziś” pokazywało 0,0 kWh. Zrzut *Zużycie → Prąd* w README pokazuje teraz dzisiejsze zużycie i wykres godzinowy.

## [0.21.0] - 2026-11-04

Nowy układ i wygląd panelu — zbiorcze podsumowanie bet 0.21.0-beta.1…25 (szczegóły w ich sekcjach niżej).
Po aktualizacji uruchom ponownie Home Assistanta i odśwież panel w przeglądarce.

### Dodano
- **Wygląd Neon** (opcja *Wygląd*, domyślnie *Klasyczny*) — ciemne szkło, świecące kolory i żywe niebo w tle: pora dnia ze słońca (`sun.sun`) i pogoda z encji pogody albo z Open-Meteo. Wygląd i efekty ruchu można wybrać osobno na każdym urządzeniu (*Ustawienia panelu*); systemowe „ogranicz ruch” zawsze wyłącza animacje.
- **Żywy dom** na *Teraz* (Neon) — przekrój domu z pięter i obszarów HA: temperatura pokoi kolorem, światło w oknach, grzanie, otwarte okna, praca kotła, pobór prądu, garaże ze światłem i domownicy; strych w dachu, piwnica pod ziemią, kliknięcie pokoju otwiera jego ustawienia.
- **Wymaga uwagi** (oba wyglądy) — jedno miejsce na sprawy od najpilniejszych: alerty, otwarte bramy, okna otwarte przy grzaniu, głowice bez kontaktu (z radą: baterie albo zasięg Zigbee), odpady, poczta, koniec prania, suszenia i zmywania, kupony kończące się dziś, przesyłki do odbioru. Akcja jednym dotknięciem, *Jutro*, przesunięcie palcem.
- **Przesyłki** (integracja Polish Shipment Tracking, wykrywana sama) — *Zakupy → Przesyłki* z kodami odbioru, odświeżaniem, ukrywaniem i śledzeniem po numerze; kafelek na *Teraz*.
- **Profil Dziecko** (opcja *Dzieci*) — sekcje Teraz, Zakupy (sama lista), *Mój pokój* (obszary z etykietą o imieniu dziecka), *Światła* i Moje zdrowie; temperaturę zmienia tylko chwilowo.
- **Temperatura chwilowa** — − / + na karcie pokoju zmienia cel na 2 h, z *na stałe* i *wróć do programu* (pomocniki `input_number.<pokój>_chwilowa` i `input_datetime.<pokój>_chwilowa_do`).
- **Ciepło** — pokój jako świecący pierścień (Neon), „osiągnie cel ok. HH:MM”, pokoje w grupach według pięter, na telefonie szczegóły pokoju w arkuszu od dołu.
- **Zużycie → Prąd** — strefy taryfy na dziś z odpowiedzią „taniej od HH:00” (atrybuty `plan_dzis`, `plan_jutro`, `ceny_dzis`, `ceny_jutro` w sensorze strefy) i zużycie dziś godzina po godzinie w kolorach stref.
- **Klasy ryzyka akcji** — od razu (światła), z „Cofnij” (gniazdka), z przytrzymaniem 0,9 s (AGD, auta, kocioł, lodówki, pracujące pralki, zamek auta, brama poza domem), tylko administrator (infrastruktura sieci i serwera).
- **Zakupy** — strony *Kupony* i *Paragony* z przełącznikiem konta, „Pokaż kartę” w nagłówku.
- **Mikroanimacje** (Neon z efektami) — wejście kart, przewijane liczby, „Wszystko ogarnięte!”.

### Zmieniono
- **Nawigacja w 8 sekcjach zamiast 16 zakładek** — Teraz, Zakupy, Ciepło, Urządzenia, Kamery, Zużycie, Moje zdrowie, Technika (tylko administrator); na komputerze kolumna po lewej, na telefonie dolny pasek. Adresy `/hearth/<zakładka>` działają jak dotąd. Agent jako przycisk *Asystent* w nagłówku.
- **Kocioł w trzech stronach** — *Kocioł i ciepła woda* dla wszystkich, *Program tygodnia* i *Serwis* dla administratora; **gaz w Zużyciu** (*Zużycie → Gaz*).
- **Zdrowie według konta** — administrator widzi wszystkich, dorosły siebie i dzieci, dziecko tylko siebie.
- **Zakupy: lista Bring! na początku**, karty przy kasie pod nią.
- **Czcionki dołączone do integracji** zamiast Google Fonts — działają bez internetu.
- **Jedna skala typografii i zaokrągleń, kontrast WCAG AA** w wyglądzie klasycznym.
- README: nowe zrzuty ekranu, także wyglądu Neon i telefonu.

### Bezpieczeństwo
- **Adres Asystenta i osoby Zdrowia poza konfiguracją panelu**, którą HA wysyła każdemu kontu — panel pobiera je z `/api/hearth/me`, gdzie integracja sprawdza rolę konta (także „Użytkownicy bez dostępu”).

### Naprawiono
- Paski bilansów w Zdrowiu, ikony rysujące tylko pierwszy kształt, różne kolory stref na pasku i wykresach, lampki w sprzętach zapalające okno w Żywym domu, nachodzące na siebie długie nazwy pomieszczeń.

## [0.21.0-beta.25] - 2026-11-04

### Zmieniono
- **Jedna skala typografii i zaokrągleń** — 8 rozmiarów tekstu (10–28 px) i 3 rozmiary dużych cyfr zamiast 27 różnych; 4 promienie (4, 8, 12, 16 px) i pigułka zamiast 18.
- **Kontrast WCAG AA w wyglądzie klasycznym** — najsłabszy tekst (osie, podpisy) liczony z koloru tekstu i karty (≥ 4,5:1 w każdym motywie HA; dotąd `--disabled-text-color`, ok. 2:1); temperatury w jasnym motywie ciemniejsze (każdy odcień ≥ 3,6:1, dotąd żółtozielony 2,4:1).

## [0.21.0-beta.24] - 2026-11-04

### Dodano
- **Mikroanimacje (Neon z efektami)** — karty wjeżdżają sprężyście przy zmianie strony (kolejno, z małym opóźnieniem), liczby (moc całkowita, pasek domu, podsumowanie kotła, licznik spraw) przewijają się przy zmianie wartości, a po zamknięciu ostatniej sprawy w *Wymaga uwagi* pojawia się na chwilę iskra „Wszystko ogarnięte!”. Wyłącza je przełącznik efektów na urządzeniu i systemowe „ogranicz ruch”.

## [0.21.0-beta.23] - 2026-11-04

### Zmieniono
- **Zakupy: kupony i paragony jako strony** — *Zakupy → Kupony* (PAYBACK, Lidl Plus) i *Zakupy → Paragony* (Lidl Plus, Moja Biedronka) z przełącznikiem konta zamiast okien nad kartami; przyciski „Kupony” i „Paragony” na kartach oraz „Pokaż” w *Wymaga uwagi* prowadzą na te strony z wybranym kontem. Lista rośnie ze stroną (w oknie przewijała się w ramce).
- **„Pokaż kartę” w nagłówku Zakupów** — kod karty jednym dotknięciem przy kasie; w oknie przełącznik między kartami (ostatni wybór pamiętany na urządzeniu). Historia punktów PAYBACK zostaje w oknie.

### Naprawiono
- Osoba konta szukana po kluczach stanów (stan bez pola `entity_id` nie wywraca panelu).

## [0.21.0-beta.22] - 2026-11-04

### Dodano
- **Zużycie → Prąd: dziś godzina po godzinie** — słupki zużycia z każdej godziny dnia w kolorach stref taryfy (jak pasek stref nad nimi), z legendą; bieżąca godzina wyróżniona.

### Zmieniono
- **Fazy zwinięte do jednego zdania** („najwięcej L2: 520 W · napięcie w normie”); rozwijają się kliknięciem, a same — gdy napięcie którejś fazy wychodzi poza normę.

## [0.21.0-beta.21] - 2026-11-04

### Dodano
- **Ciepło: „osiągnie cel ok. HH:MM”** — przy celu na karcie pokoju (Neon, kafelki, pokrętła) i zdaniem w szczegółach („Przy obecnym tempie osiągnie go ok. 19:20”). Tempo z czujnika pokoju z ostatnich ~75 min, tylko gdy temperatura rośnie co najmniej 0,1 °C/h, a do celu jest najwyżej 6 h.
- **Głowica bez kontaktu mówi, co zrobić** — przy słabej baterii (< 20%) „wymień baterie w głowicy”, inaczej „sprawdź zasięg Zigbee”; na karcie pokoju (Neon), w szczegółach i w *Wymaga uwagi*.
- **Pokoje w grupach według pięter HA** (od najwyższego), gdy pokoje są na co najmniej dwóch piętrach; bez piętra — „Pozostałe”.

### Zmieniono
- **Telefon: szczegóły pokoju w arkuszu od dołu** zamiast w siatce (gdzie odsuwały resztę pokoi poza ekran); Escape, tło albo „Zamknij” zamyka.

## [0.21.0-beta.20] - 2026-11-04

### Dodano
- **Wymaga uwagi: koniec prania, suszenia i zmywania** — pralki, suszarki i inne sprzęty z gniazdka z pomiarem (opcja AGD) oraz zmywarki hOn i sprzęty Home Connect ze stanem programu: „Pralka: pranie skończone — o 14:32 · wyjmij” z przyciskiem „Wyjęte”. Koniec cyklu z historii (praca co najmniej 10 min, koniec w ostatnich 6 h), więc stan po restarcie HA nie wywołuje fałszywej sprawy.
- **Wymaga uwagi: kupony kończące się dziś** — PAYBACK i Lidl Plus: liczba kuponów i kilka nazw, przycisk „Pokaż” otwiera listę kuponów konta.

## [0.21.0-beta.19] - 2026-11-04

### Dodano
- **Klasy ryzyka akcji** — *od razu*: światła i wentylatory; *z cofnięciem*: gniazdka — po wyłączeniu komunikat z „Cofnij” przez 6 s; *z potwierdzeniem przez przytrzymanie* (0,9 s, pasek postępu, wibracja, krótkie dotknięcie podpowiada): przełączniki sprzętów AGD, auta i kotła (Home Connect, hOn, Kia, myVAILLANT, Tuya Local…), gniazdka lodówek, zamrażarek, kotła, studni i akwarium (po nazwie) oraz pralki, zmywarki i suszarki w trakcie pracy (po poborze), otwarcie zamka auta, otwarcie bramy przez dziecko i przez dorosłego poza domem; *tylko administrator*: przełączniki infrastruktury (porty routera, PoE, serwer — Omada, UniFi, Proxmox…) znikają z Przełączników innym kontom, a administrator też je przytrzymuje. Klawiatura: przytrzymanie Enter lub spacji.
- Komunikat na dole ekranu na telefonie nad dolnym paskiem nawigacji.

## [0.21.0-beta.18] - 2026-11-04

### Dodano
- **Przesyłki (integracja Polish Shipment Tracking)** — wykrywane same, bez opcji. *Zakupy → Przesyłki* (`/hearth/zakupy/przesylki`): paczki ze wszystkich kont kurierów (InPost, DPD, GLS, DHL, ORLEN Paczka, Pocztex, Allegro, UPS) od najpilniejszych — do odbioru, wydane do doręczenia, z problemem, w drodze, nadane — z nadawcą, punktem odbioru, kodem odbioru (InPost) albo PIN-em dla kuriera, odświeżaniem jednej albo wszystkich, ukrywaniem (z listą ukrytych i „Przywróć”) i śledzeniem paczki InPost po numerze. *Wymaga uwagi*: paczka do odbioru (z miejscem i kodem), kurier w drodze, problem z doręczeniem. *Teraz*: kafelek przesyłek pod skrzynką pocztową. Profil Dziecko nie widzi przesyłek ani kodów.

## [0.21.0-beta.17] - 2026-11-04

### Dodano
- **Profil Dziecko w panelu** — konto dziecka (opcja „Dzieci”) widzi sekcje *Teraz*, *Zakupy*, *Mój pokój*, *Światła* i *Moje zdrowie*. *Mój pokój* to obszary HA z etykietą o imieniu dziecka (identyfikator osoby albo imię, np. etykieta „Kuba” na pokoju Kuby) — bez paska domu i kotła. *Światła*: lampy w całym domu i wszystkie przełączniki w swoim pokoju (swój pokój pierwszy). *Wymaga uwagi*: tylko swój pokój, poczta i odpady. *Zakupy*: sama lista, bez kart, kuponów i paragonów. Bez etykiety *Mój pokój* podpowiada, co zrobić.
- **Dziecko zmienia temperaturę tylko chwilowo** — w szczegółach swojego pokoju widzi głowicę (blokada rodzicielska tylko do odczytu) i nawiew; program, czujniki, obecność i automatykę ustawia dorosły. Bez przycisku „na stałe” przy temperaturze chwilowej; w Żywym domu otwiera tylko swój pokój; w Ustawieniach panelu bez przełączników frakcji odpadów (wspólnych dla domu).

### Zmieniono
- Na telefonie przy co najwyżej 5 sekcjach (np. profil Dziecko) wszystkie są w dolnym pasku, bez „Więcej”.
- Rola konta liczona w przeglądarce z konfiguracji panelu (opcje „Dzieci” i „Użytkownicy bez dostępu”), zanim odpowie `/api/hearth/me`, i gdy zapytanie zawiedzie (ponowienie po 30 s) — dziecko nie widzi przez chwilę panelu dorosłego.
- Etykieta pokoju dziecka pasuje też nazwą (etykieta przemianowana na imię ma stary identyfikator).

## [0.21.0-beta.16] - 2026-11-04

### Naprawiono
- **Zużycie → Prąd: te same kolory stref na pasku i na wykresach** — wykresy 30 dni i 12 miesięcy brały kolory po kolejności źródeł, więc szczyt był pomarańczowy na pasku, a cyjanowy na wykresie. Teraz kolor wynika z nazwy strefy (noc — fiolet, poza szczytem — morski, szczyt — pomarańcz), a warstwy i legenda idą w kolejności paska.

## [0.21.0-beta.15] - 2026-11-03

### Dodano
- **Żywe niebo (Neon)** — tło idzie za porą dnia ze słońca (`sun.sun`: noc, świt / zmierzch, dzień) i za pogodą: deszcz, ulewa, burza z błyskami, śnieg, deszcz ze śniegiem, mgła, chmury. Pogoda z encji pogody z opcji (sekcja Dom), a bez niej z bieżących warunków Open-Meteo (to samo zapytanie co prognoza). Opady i chmury ruszają się tylko z włączonymi efektami (i bez „ogranicz ruch” w systemie); bez efektów zostaje nieruchomy obraz.
- **Żywy dom: słońce w dzień** — o świcie i zmierzchu nisko i pomarańczowe; księżyc i słońce przygasają za chmurami i w opadach.

### Naprawiono
- Żywy dom: pas ziemi wygaszony na bokach (w dzień nie odcina się prostokątem).

## [0.21.0-beta.14] - 2026-11-03

### Bezpieczeństwo
- **Adres Asystenta i osoby Zdrowia poza konfiguracją panelu** — Home Assistant wysyła ją każdemu zalogowanemu kontu (także dzieciom i kontom „bez dostępu”), a adres Asystenta zwykle zawiera sekret proxy. Panel pobiera je teraz z `/api/hearth/me`, gdzie integracja sprawdza konto: Asystent tylko dla administratora i dorosłych, osoby Zdrowia według roli.

### Dodano
- **Opcja „Dzieci” (Wygląd)** — osoby HA, których konta mają profil Dziecko: bez Asystenta, w Zdrowiu tylko własne dane.

### Zmieniono
- **Zdrowie według konta** — administrator widzi wszystkie osoby, dorosły siebie, dzieci i osoby bez przypisanej osoby HA, dziecko tylko siebie. Zakładka znika, gdy konto nie widzi nikogo.
- **„Użytkownicy bez dostępu” sprawdzani też na serwerze** — takie konto nie dostaje adresu Asystenta ani osób Zdrowia.

### Naprawiono
- Ekran „Brak dostępu” bez pasa tła nad treścią.

## [0.21.0-beta.13] - 2026-11-03

### Zmieniono
- **Czcionki z integracji zamiast Google Fonts** — Archivo, Atkinson Hyperlegible, Bricolage Grotesque i JetBrains Mono (WOFF2, znaki łacińskie z polskimi, razem ok. 380 KB) w `www/fonts/`; panel nie wysyła już zapytań do Google, a czcionki działają bez internetu. Licencja OFL 1.1 obok plików.

## [0.21.0-beta.12] - 2026-11-03

### Zmieniono
- **Ciepło → Kocioł w trzech stronach** — *Kocioł i ciepła woda* dla wszystkich: cztery odpowiedzi (czy kocioł grzeje, czy ciepła woda jest gotowa, czy ciśnienie jest w normie — przy złym ze zdaniem, co zrobić, jaki jest program na teraz), temperatura na zewnątrz i termostaty; *Program tygodnia* (harmonogramy sterownika przez ebusd) i *Serwis* (podzespoły, parametry, temperatury instalacji z wykresem 24 h, nastawy) tylko dla administratora HA. Strony mają własne adresy (`/hearth/kociol/program`, `/hearth/kociol/serwis`); stary adres zakładki prowadzi na stronę główną.
- **Gaz w Zużyciu** — dziś, miesiąc, 30 dni, 12 miesięcy i lata jako *Zużycie → Gaz* (`/hearth/energia/gaz`); na Kotle zostaje „Gaz dziś … ›” z linkiem. Bez zakładki Energia wykresy gazu zostają na Kotle.
- **Ciepła woda: „Podgrzej teraz”** — tryb `boost` termostatu ciepłej wody ma czytelną nazwę.

### Naprawiono
- **Ikony sekcji i „Wymaga uwagi” rysowały tylko pierwszy kształt** (np. Teraz jako sam daszek, Więcej jako jedna kropka) — minifikator zdejmował „/>” z elementów SVG; `npm run typecheck` pilnuje tego skryptem `scripts/check-svg.mjs`.
- **Neon: tło do dołu ekranu** także na krótkich stronach.

## [0.21.0-beta.11] - 2026-11-03

### Naprawiono
- **Zdrowie → Bilanse: wróciły paski miesięczne i tygodniowe** — dolny pasek nawigacji (beta 7) miał tę samą nazwę klasy co pasek bilansu i przejmował jego wygląd.

### Zmieniono
- **Zakupy: lista na początku** — lista Bring! jest pierwsza, karty PAYBACK / Lidl Plus / Moja Biedronka (kody, kupony, paragony) pod nią, w sekcji *Karty przy kasie*.

## [0.21.0-beta.10] - 2026-11-03

### Dodano
- **Strefy taryfy na dziś (Zużycie → Prąd)** — pasek 24 godzin w kolorach stref (noc, poza szczytem, szczyt) z kreską „teraz”, cena bieżącej strefy i odpowiedź „taniej od HH:00” (albo „jutro od…”, „najtańsza strefa”), legenda z cenami. Żywy dom pokazuje „taniej od…” przy przyłączu. Wymaga atrybutów `plan_dzis` / `plan_jutro` / `ceny_dzis` / `ceny_jutro` w sensorze strefy (opcja *Taryfa*); bez nich zostaje sama nazwa strefy.

## [0.21.0-beta.9] - 2026-11-03

### Dodano
- **Temperatura chwilowa** — − / + na karcie pokoju (pierścień w Neon, pokrętła w klasycznym) zmienia cel **na 2 h**, a potem wraca program; karta pokazuje „chwilowo do HH:MM” i przyciski *na stałe* (wpisuje wartość do bieżącego profilu) oraz *wróć do programu*. Wymaga pomocników `input_number.<pokój>_chwilowa` i `input_datetime.<pokój>_chwilowa_do` (pakiet ogrzewania); pokoje bez nich działają jak dotąd. Kafelki pokazują „chwilowo do HH:MM” przy celu.

## [0.21.0-beta.8] - 2026-11-03

### Dodano
- **Neon: pokój jako świecący pierścień (Ciepło → Pokoje)** — jedna karta pokoju w wyglądzie Neon: łuk 14–28 °C w kolorze temperatury (od cyjanu do żaru), kropka celu, „brakuje / ponad celem”, stan pokoju, − / + celu (profil dzień / noc / wieczór albo termostat), wilgotność i urządzenia. Kliknięcie otwiera pełne ustawienia pokoju. Na telefonie dwie karty w rzędzie. Wygląd klasyczny bez zmian (kafelki, lista, pokrętła).

## [0.21.0-beta.7] - 2026-11-03

### Zmieniono
- **Nawigacja w 8 sekcjach zamiast 16 zakładek** — Teraz (Dom, Alerty), Zakupy, Ciepło (Pokoje, Kocioł), Urządzenia (AGD, Światła i gniazdka, Auta, Roboty), Kamery, Zużycie (Prąd, Liczniki), Moje zdrowie, Technika (Serwer, Sieć). Na komputerze sekcje w kolumnie po lewej, na telefonie dolny pasek (Teraz, Zakupy, Ciepło, Urządzenia, Więcej); dawne zakładki to podzakładki pod tytułem. Adresy `/hearth/<zakładka>` bez zmian — linki z powiadomień i zakładki przeglądarki działają. Agent jako przycisk *Asystent* w nagłówku (na telefonie w *Więcej*). Liczniki: sprawy na Teraz, lista zakupów na Zakupach.
- **Technika (Serwer, Sieć) tylko dla administratora HA** — także pod starym adresem.

## [0.21.0-beta.6] - 2026-11-03

### Dodano
- **„Wymaga uwagi” na zakładce Dom (oba wyglądy)** — jedno miejsce na sprawy do załatwienia, od najpilniejszych: reguły z zakładki Alerty, brama / garaż / drzwi otwarte ponad 10 min (*Zamknij*), otwarte okno przy grzaniu i głowica bez kontaktu (*Pokój* otwiera pokój w Klimacie), wywóz odpadów dziś lub jutro (*Wystawione*), poczta w skrzynce (*Odebrane*). *Jutro* odkłada sprawę do 6:00, przesunięcie palcem w prawo chowa ją do następnego razu, w lewo — do jutra; wybór pamięta to urządzenie. Licznik spraw na zakładce Dom.

## [0.21.0-beta.5] - 2026-11-03

### Naprawiono
- **Żywy dom: długie nazwy pomieszczeń nie wchodzą na sąsiednie** — za długa nazwa łamie się na dwie linie (przy spacji najbliżej środka), a w ostateczności jest ściskana do szerokości pokoju.

## [0.21.0-beta.4] - 2026-11-03

### Naprawiono
- **Żywy dom: lampki w sprzętach nie zapalają okna** — światło w lodówce, piekarniku, okapie, zmywarce, pralce itp. (także Home Connect) nie oznacza już, że w pokoju pali się światło.

## [0.21.0-beta.3] - 2026-11-03

### Zmieniono
- **Żywy dom: strych w dachu** — najwyższy poziom HA o nazwie strych / poddasze rysowany jest w trójkącie dachu (okienko w szczycie, nazwa i temperatura), a nie jako osobna kondygnacja.
- **Żywy dom: garaże jako osobny budynek** — bramy garażowe stoją obok domu, oddzielone podjazdem, pod wspólnym dachem.

### Dodano
- **Światło w garażu w Żywym domu** — otwarty garaż z włączonym światłem świeci w środku, zamknięty — okienkami w bramie. Lampy wybierane tak jak przycisk żarówki na kafelku bramy w zakładce Dom.

## [0.21.0-beta.2] - 2026-11-03

### Dodano
- **Żywy dom (wygląd Neon, zakładka Dom)** — przekrój domu na nocnym niebie, zbudowany z pięter i obszarów HA: kolor pokoju odpowiada temperaturze, okno świeci, gdy pali się światło, grzejnik żarzy się, gdy pokój grzeje, a przy otwartym oknie wpada zimne powietrze. Głowica bez kontaktu ma bursztynowy znacznik. Dym z komina = pali się w kotle, czerwone rury = woda grzewcza, fioletowe kropki na przyłączu = pobór prądu (z wartością w kW). Garaże z bram stoją obok domu i świecą na bursztynowo, gdy są otwarte; domownicy w domu stoją przy domu, a poza domem — na drodze. Kliknięcie ogrzewanego pokoju otwiera go w zakładce Klimat. Ruch (dym, przepływy, migotanie) tylko przy pełnych efektach.
- Piętra z HA: obszary z tego samego poziomu stoją obok siebie, poziomy ujemne to piwnica pod ziemią, szersza niższa kondygnacja dostaje własny daszek. Bez pięter w HA dom pokazuje pokoje z ogrzewaniem na jednej kondygnacji, a administrator widzi podpowiedź, jak przypisać piętra.

### Zmieniono
- Listy osób (z prywatnymi dla właściciela) i bram liczone w jednym miejscu dla zakładki Dom i Żywego domu.

## [0.21.0-beta.1] - 2026-11-03

### Dodano
- **Wygląd „Neon” do wyboru** — nowa opcja *Wygląd* w ustawieniach integracji (sekcja Wygląd): *Klasyczny* (domyślny, bez zmian) albo *Neon*. Neon to ciemne szkło, świecące kolory i nocne niebo z gwiazdami i zorzą w tle, na wszystkich zakładkach; jest zawsze ciemny, niezależnie od motywu HA.
- **Wygląd i efekty ruchu na tym urządzeniu** — w *Ustawieniach panelu*: wygląd jak w integracji, Klasyczny albo Neon, a przy neonie efekty ruchu: *Automatycznie* (pełne na dużym ekranie, spokojnie na telefonie), *Pełne* (migoczące gwiazdy, płynąca zorza, pulsujące znaczniki alertów) albo *Spokojnie*. Przy systemowym „ogranicz ruch” animacje są zawsze wyłączone.
- Kolor wiodący **Neon (cyjan)** — domyślny przy wyglądzie Neon, do wyboru także w wyglądzie klasycznym.

## [0.20.0] - 2026-11-01

### Dodano
- **Opcja „Użytkownicy bez dostępu” (sekcja Wygląd)** — wskazani użytkownicy HA (po loginie) nie otworzą panelu Hearth: widzą „Brak dostępu” zamiast kart. Reszta domowników bez zmian. Działa niezależnie od „Tylko dla administratorów”.

## [0.19.0] - 2026-11-01

### Dodano
- **Zakładka Dom: „Osoby prywatne”** — osoby, których kafelki widzi tylko właściciel Home Assistanta (`is_owner`). Pozostali domownicy mają zakładkę Dom bez nich. Ustawiasz w opcjach integracji (sekcja Dom → „Osoby prywatne”). Prywatny kafelek ma małą kłódkę.

## [0.18.0] - 2026-10-30

### Dodano
- **Klimat: znacznik „głowica nie odpowiada”** na karcie pokoju (wszystkie style), gdy termostat od ponad 2 h nie odezwał
  się do Zigbee2MQTT (czujnik „ostatnio widziany” `sensor.<ieee>_last_seen` jego urządzenia — trzeba go włączyć w HA).
  Taka głowica nie dostaje temperatury z czujnika pokoju i reguluje według starego pomiaru; po najechaniu — ile godzin
  milczy i co sprawdzić. Ma pierwszeństwo przed „okno otwarte” i „grzeje”; bez czujnika „ostatnio widziany” nic się nie zmienia

## [0.17.0] - 2026-10-29

### Dodano
- **Zakładka Zakupy** (zaraz po Dom): na górze karty lojalnościowe PAYBACK / Lidl Plus / Moja Biedronka (przeniesione
  z Dom), pod nimi **lista z Bring!** (encje `todo.*` integracji Bring!) w wyglądzie aplikacji Bring!: kafelki z ikonami
  produktów pogrupowane działami (koralowe — do kupienia, kliknięcie = kupione), **Ostatnio kupione** (morskie,
  kliknięcie = z powrotem na listę; 12 pierwszych, „Pokaż wszystkie”), pole **Dodaj** z podpowiedziami („Mleko, 2 l” =
  nazwa i opis; produkt z ostatnio kupionych wraca na listę zamiast dublować), **Katalog Bring!** pod listą (działy,
  kliknięcie = dodaj / usuń z listy; można zwinąć), przełącznik list (np. Dom / Remont), liczba pozycji i ostatnia
  zmiana (kto i kiedy), na zakładce liczba rzeczy do kupienia. Zmiany na żywo z subskrypcji `todo/item/subscribe` —
  to samo widać od razu w aplikacji Bring!
- **Katalog Bring! przez Hearth:** `GET /api/hearth/bring_catalog/<język>` (np. `pl-PL`, tylko dla zalogowanych)
  pobiera katalog z web.getbring.com po stronie HA (serwer Bring! nie przepuszcza zapytań z przeglądarki — CORS)
  i trzyma go dobę; gdy Bring! nie odpowiada, oddaje starszy katalog, a bez niego lista działa bez ikon i działów

### Zmieniono
- **Karty PAYBACK, Lidl Plus i Moja Biedronka są na zakładce Zakupy** zamiast Dom. Migracja ustawień (wpis 1.2)
  dopisuje Zakupy zaraz po Dom w jawnie wybranych zakładkach; bez wyboru zakładka pokazuje się, gdy są listy Bring!
  albo automaty kart. **Wymaga restartu HA** (nowy adres API katalogu)
- **Pasek zakładek ciaśniejszy** (mniejsze odstępy i liczniki), żeby 16 zakładek z licznikami (np. Zakupy i Alerty)
  mieściło się w jednej linii; gdy się nie mieszczą, krawędź paska wygasza się po stronie schowanych zakładek, a kółko
  myszy przewija pasek w bok

## [0.16.0] - 2026-10-26

### Dodano
- **Dom: PAYBACK — podział punktów i historia.** Pod saldem na karcie „X do wykorzystania · Y oczekuje”
  (`sensor.payback_<konto>_punkty_dostepne` / `_punkty_oczekujace` — punkty oczekujące to zablokowane przez partnera,
  np. do końca okresu zwrotu); przycisk **Historia** otwiera okno operacji z payback.pl (`sensor.payback_<konto>_historia`,
  atrybut `historia`): miesiące z sumą naliczeń i odjęć, operacja z partnerem, rodzajem i kwotą, zablokowane z kłódką
  i datą odblokowania, filtr Wszystkie / Oczekujące / Naliczone, wyszukiwanie sklepu

## [0.15.0] - 2026-10-26

### Dodano
- **Kod PDF417** w oknie karty (`format: pdf417`) — Moja Biedronka pokazuje przy kasie PDF417 (`1,<numer karty>,,,0,0`).
  Własny koder (kompakcja bajtowa, korekcja błędów poziomu 2, wiersz 4 moduły) z tablicą wzorców ze specyfikacji
  przepisaną z pdf417gen (MIT); sprawdzony dekoderem na 52 kodach i na zrzucie z przeglądarki
- **Moja Biedronka: przycisk pobrania paragonów i panel automatu** na karcie (jak przy Lidlu)

### Zmieniono
- **Przyciski kart lojalnościowych w jednym wierszu** — „uruchom automat teraz” (Aktywuj kupony / Pobierz paragony)
  i panel automatu są okrągłymi ikonami z podpisem po prawej stronie rzędu, więc Lidl z pięcioma przyciskami nie
  zawija się do drugiej linii; panel automatu jest dostępny zawsze (wcześniej tylko przy stanie wymagającym uwagi),
  a gdy trzeba się zalogować — w jego miejscu wyraźne „Zaloguj ↗”
- **Lidl Plus: kupony wykluczające się** — kupon, którego Lidl nie aktywuje, bo aktywny jest inny z tej samej grupy
  (np. dwa różne „na zakupy za min. 100 zł”), ma na liście status „wyklucza się” zamiast ostrzegawczego „nieaktywny”
- **Moja Biedronka: jedna karta dla kilku kont** — przy więcej niż jednym koncie (`sensor.biedronka_<konto>_stan`)
  zamiast osobnych kart jest jedna z przełącznikiem w prawym górnym rogu (np. „Piotr | Ewa”); domyślnie
  pierwsze konto alfabetycznie, wybór zapamiętywany na urządzeniu. Wydatki, ostatni paragon, stan automatu i okna
  „Karta” / „Paragony” dotyczą wybranego konta; kliknięcie przełącznika nie otwiera okna

## [0.14.0] - 2026-10-25

### Dodano
- **Dom: karta Moja Biedronka** — trzecia karta lojalnościowa obok PAYBACK i Lidl Plus, czerwona w barwach Moja
  Biedronka: wydatki w bieżącym miesiącu (`sensor.biedronka_<konto>_wydatki_w_miesiacu`), ostatni paragon (data
  i kwota), kiedy automat ostatnio sprawdzał konto; przyciski „Karta” i „Paragony”; stan wymagający uwagi
  (trzeba się zalogować — captcha i kod SMS w panelu automatu, błąd) jako żółta plakietka z „Zaloguj ↗”.
  Dla każdego konta z encjami `sensor.biedronka_<konto>_stan` (automat homelab/biedronka przez MQTT)
- **E-paragony (Lidl Plus i Moja Biedronka)** — przycisk „Paragony” otwiera okno z paragonami
  (`sensor.<automat>_<konto>_paragony`, atrybut `paragony`): pogrupowane po miesiącach z sumą, liczbą paragonów
  i rabatami; paragon rozwija się do listy pozycji (ilość × cena, także na wagę, wartość, rabaty jak „Lidl Plus
  kupon −0,90 zł”), pod spodem rabaty razem (w Lidlu z kwotą z Lidl Plus); wyszukiwanie po produkcie pokazuje
  tylko pasujące pozycje i ich sumę („mleko: 11 pozycji w 8 paragonach, razem 87,47 zł”)
- **Logotypy na kartach** — oficjalne logo z encji `image.<automat>_<konto>_logo` (automat pobiera je z serwera
  marki, HA je serwuje — przeglądarka nie odpytuje obcych serwerów, w repozytorium nie ma plików z logo): przed
  nazwą Lidl Plus i Moja Biedronka, a na karcie PAYBACK logo zastępuje napis; bez encji zostaje dawny znak
- **Kody Code 128 i GS1-128** w oknie karty (`format`: `code128` / `gs1-128`, GS1 z FNC1 po znaku startu); własny
  koder sprawdzony dekoderem na 88 kodach
- **Karta bez kodu do narysowania** (format `tekst` albo nieobsługiwany) pokazuje duży numer karty do podania przy kasie

### Zmieniono
- **Karta Lidl Plus** ma przycisk „Paragony” i w opisie wydatki w bieżącym miesiącu („523,40 zł w październiku”;
  bez zakupów w miesiącu — bez tej części)

## [0.13.0] - 2026-10-25

### Dodano
- **Karty PAYBACK i Lidl Plus: kod do zeskanowania przy kasie** — przycisk „Karta” na obu kartach otwiera okno
  z kodem karty na białym tle (także w ciemnym motywie) i numerem pod spodem: PAYBACK jako EAN-13, Lidl Plus jako
  kod QR. Kod liczony jest w panelu (własny koder EAN-13 i QR w `src/barcode.ts`, QR w wersjach 1–6 z korekcją M),
  więc numer karty nie trafia do żadnego zewnętrznego generatora. Dane z encji `sensor.<automat>_<konto>_karta`
  (stan = treść kodu, atrybuty `format`: `ean13` / `qr` i `numer`), publikowanej przez automaty; bez tej encji
  przycisku nie ma

## [0.12.0] - 2026-10-25

### Dodano
- **Dom: karta Lidl Plus** — obok karty PAYBACK, dla każdego konta z encjami `sensor.lidl_<konto>_stan` (automat
  aktywujący kupony Lidl Plus, encje z autodiscovery MQTT): niebieska karta w barwach Lidla z liczbą aktywnych
  kuponów, liczbą kuponów czekających na start i do aktywacji oraz tym, kiedy automat ostatnio sprawdzał konto;
  przyciski „Kupony” (okno z listą) i „Aktywuj” (`button.lidl_<konto>_aktywuj_kupony`, nieaktywny w trakcie
  aktywacji i logowania). Stan wymagający uwagi (trzeba się zalogować, błąd, nie wszystkie kupony) jako żółta
  plakietka i obwódka, z przyciskiem „Zaloguj ↗” / „Panel ↗” do strony automatu (atrybut `panel`). Bez encji Lidla
  karty nie ma
- **Lidl Plus: lista kuponów** — okno z kuponami konta (atrybut `kupony` encji `sensor.lidl_<konto>_kupony`): zdjęcie
  produktu, nazwa, rabat, warunek („przy zakupie 3 szt.”, „Rabat na maks. 2 opak.”), ważność (kończące się dziś
  i jutro wyróżnione, przyszłe jako „od jutra do 28.10”) i stan (aktywny / czeka na start / nieaktywny); filtr
  Wszystkie / W sklepach / Inne sklepy / Online z licznikami i wyszukiwanie po produkcie; kupony sklepu
  internetowego z przyciskiem „Do sklepu ↗”. Najpierw kupony już ważne (od kończących się najwcześniej), potem
  czekające na start; identyczne kupony (ten sam rabat w wielu sklepach) jako jeden wiersz z liczbą. Niewidoczny
  znak U+200E, którym Lidl przeplata teksty, jest usuwany (sam w opisie znaczył „brak opisu”)

### Zmieniono
- **Dom: karty lojalnościowe w osobnym wierszu** — PAYBACK i Lidl Plus stoją obok siebie pod skrzynką pocztową
  i odpadami (wcześniej były w jednej siatce ze skrzynką i druga karta spadała pod spód); na telefonie jedna pod
  drugą. Okno kuponów jest wspólne dla obu automatów

### Naprawiono
- **PAYBACK: „kończy się jutro” w dniu zmiany czasu** — liczba dni do końca kuponu liczona była dzieleniem różnicy
  przez 24 h, więc w dobie 25-godzinnej (koniec czasu letniego) kupon ważny do dzisiejszego wieczora pokazywał się
  jako „kończy się jutro”; teraz liczone są dni kalendarzowe

## [0.11.0] - 2026-10-25

### Dodano
- **AGD: konserwacja zmywarki** — na karcie zmywarki (hOn) sekcja „Konserwacja”: filtr, ramiona spryskujące
  oraz pielęgnacja i odkamienianie z liczbą cykli od ostatniego razu, limitem, datą i paskiem (zielony, od 80%
  pomarańczowy, po limicie czerwony z „zaległe o N cykli”), przycisk „Zrobione” z potwierdzeniem
  (`input_button.press`); zapas tabletek z −/+ i „Wpisz” (okno encji), ostrzeżenie przy ≤ 5 sztukach; nad kartą
  czerwone etykiety zaległych zadań. Sekcja pojawia się, gdy istnieją pomocniki nazwane od encji zmywarki:
  `sensor.<zmywarka>_cykli_od_{filtra,ramion,pielegnacji}` (atrybuty `limit`, `ostatnio`),
  `input_button.<zmywarka>_{filtr,ramiona,pielegnacja}_wykonane`, `input_number.<zmywarka>_tabletki`

### Zmieniono
- **AGD: zmywarka — „Cykli łącznie”** z licznika na żywo `sensor.<zmywarka>_cycles` (suma liczników programów),
  z liczbą programów pielęgnacji pod spodem; bez niego jak dotąd „Total programs” ze statystyk chmury

## [0.10.0] - 2026-10-24

### Dodano
- **PAYBACK: lista kuponów** — okno z aktywnymi kuponami konta (atrybut `kupony` encji `sensor.payback_<konto>_kupony`):
  logo, sklep, korzyść („7x więcej °P”), warunek, ważność (kończące się dziś/jutro wyróżnione), online / w sklepie;
  filtr Wszystkie / Online / W sklepie z licznikami i wyszukiwanie po sklepie; przy kuponach online przycisk
  „Do sklepu ↗” z linkiem takim jak przycisk „Użyj online” na payback.pl (z naliczaniem punktów), bez linku —
  odnośnik do strony PAYBACK; przy kuponach stacjonarnych „pokaż kartę przy kasie”

### Zmieniono
- **Dom: kafelek PAYBACK wygląda jak karta PAYBACK** — granatowo-niebieska karta z napisem PAYBACK i dużą liczbą
  punktów, przyciski „Kupony” (okno z listą) i „Aktywuj”; kliknięcie karty otwiera listę kuponów (bez encji listy —
  historię punktów); stan wymagający uwagi jako żółta plakietka i obwódka — także nowe stany automatu
  `captcha` (logowanie zatrzymała captcha) i `logowanie_nieudane`

## [0.9.0] - 2026-10-24

### Dodano
- **Dom: kafelek PAYBACK** obok skrzynki pocztowej i odpadów — dla każdego konta z encjami
  `sensor.payback_<konto>_stan` (automat aktywujący kupony payback.pl, encje z autodiscovery MQTT): punkty °P,
  liczba aktywnych kuponów i kuponów do aktywacji, kiedy automat ostatnio sprawdzał konto, przycisk „Aktywuj”
  (`button.payback_<konto>_aktywuj_kupony`). Stan wymagający uwagi (wygasła sesja, blokada strony, brak ciasteczek,
  błąd, nie wszystkie kupony) wyróżniony ramką i opisem; w trakcie aktywacji ikona pulsuje, a przycisk jest
  nieaktywny. Kliknięcie ikony otwiera historię punktów. Bez encji PAYBACK kafelka nie ma

## [0.8.0] - 2026-10-16

### Dodano
- **Klimat: konfiguracja pokoju w panelu** — w ustawieniach pokoju blok *Czujniki*: termometr pokoju do wyboru
  z listy (pogrupowanej według obszarów, z bieżącą temperaturą; „Pomiar głowicy” = bez czujnika) i informacja,
  skąd głowica naprawdę bierze temperaturę (czujnik / własny pomiar / czujnik przestał nadawać); okna i drzwi
  wyłączające grzanie ze stanem, do usunięcia (×) i dodania z listy. Zapis do pomocników
  `input_text.<prefiks>_<obszar>_czujnik` i `_okna`
- **Klimat: obecność pokoju** — blok *Obecność*: przełącznik „Uwzględniaj obecność”
  (`input_boolean.<prefiks>_<obszar>_obecnosc`), osoby do zaznaczenia (`input_text.<prefiks>_<obszar>_osoby`)
  z informacją, kto jest w domu, i opis, co teraz z tego wynika
- **Klimat: blokada rodzicielska głowicy** — przełącznik w bloku *Głowica* (encja `switch` / `lock` z „child_lock”
  na urządzeniu termostatu)
- **Klimat: godziny nocy i wieczoru do zmiany** w bloku *Plan dnia* (format 24 h, co 5 minut)

### Zmieniono
- Termometr i okna pokoju z pomocników (gdy są) zamiast wykrywania z obszaru — także czujniki spoza obszaru
- Opisy profili i „dlaczego taki cel” bez obecności, gdy obecność w pokoju jest wyłączona

## [0.7.1] - 2026-10-16

### Zmieniono
- **Klimat: pokoje alfabetycznie** — bez ręcznie wybranych obszarów (opcja *Pokoje (obszary)*) kafelki pokoi
  idą według nazwy obszaru, a nie kolejności dodania obszarów w HA; ręczny wybór nadal ustala kolejność

## [0.7.0] - 2026-10-15

### Dodano
- **AGD: pralki, suszarki i inny sprzęt z gniazdka** — nowa opcja *AGD → Pralki, suszarki i inne z gniazdka*
  (lista: nazwa, rodzaj, czujnik mocy, opcjonalnie energia, flaga „cykl w toku” i licznik energii na starcie
  cyklu); karta na maszynę: pracuje / wolna, w trakcie pracy czas od startu, pobór teraz i energia bieżącego
  cyklu, poza pracą godzina końca ostatniej pracy, pasek pracy z ostatnich 24 h z podziałką; czasy liczone
  z historii mocy, a nie z flagi cyklu (flaga dostaje nowy czas zmiany przy restarcie HA)

## [0.6.0] - 2026-10-15

### Dodano
- **AGD: frytkownica (Tuya Local)** — karta wykrywana po przełącznikach `…_power` i `…_cooking` oraz czujniku
  `…_time_remaining`: w trakcie pracy czas do końca i przybliżona godzina zakończenia, poza pracą stan
  (czuwanie, gotowe…), temperatura i czas gotowania z − / +, przyciski Start / Zatrzymaj i Włącz / Wyłącz
  (wyłączenie w trakcie pracy z potwierdzeniem), usterka
- Opcja **AGD → Pominięte urządzenia** obejmuje też urządzenia z Tuya Local

## [0.5.0] - 2026-10-14

### Dodano
- **Proxmox: realny RAM maszyn wirtualnych** — gdy istnieje czujnik `sensor.<maszyna>_ram_zajeta` (pamięć z wnętrza
  systemu, bez pamięci podręcznej), panel bierze go zamiast wartości z Proxmoxa, która dla VM oznacza pamięć
  przydzieloną procesowi QEMU (98–101% niezależnie od obciążenia); maszyny bez takiego odczytu mają przy „RAM”
  gwiazdkę i podpowiedź, kontenery LXC bez zmian (Proxmox liczy je dobrze)

### Zmieniono
- **Alerty: progi stopniowane na jednej encji** (np. dysk > 80% „uwaga” i > 90% „pilne”) pokazują tylko
  najpoważniejszy aktywny alert zamiast dwóch

## [0.4.0] - 2026-10-14

### Dodano
- **Zakładka AGD** (adres `/hearth/agd`) — karta na urządzenie, wykrywana po integracji, bez list encji:
  - **lodówka (Home Connect)**: temperatury chłodziarki i zamrażarki z − / + (nastawa urządzenia), stan drzwi
    od kiedy, aktywne alarmy (za ciepło w zamrażarce, drzwi otwarte za długo), tryby jako przełączniki (super
    chłodzenie i zamrażanie, eco, świeżość; urlopowy i szabatowy z potwierdzeniem), światło; zasilanie tylko
    do podglądu — lodówki nie da się stąd wyłączyć
  - **zmywarka (hOn)**: w trakcie pracy czas do końca, godzina zakończenia, program i bieżące zużycie wody
    i prądu; poza pracą ostatni program i opóźniony start; sól, nabłyszczacz, kod błędu, drzwi, licznik programów
  - **uzdatniacz wody (EcoWater)**: sól w % z paskiem, na ile dni i do kiedy, rodzaj soli; woda dziś i średnio
    na dzień, przepływ teraz, zapas miękkiej wody do regeneracji; ostatnia regeneracja, wyłączona regeneracja
    jako ostrzeżenie, usunięty kamień
  - pozostałe urządzenia tych integracji: prosta karta z odczytami
- **Opcja AGD → Pominięte urządzenia** — wybór całych urządzeń z Home Connect, hOn i EcoWater do ukrycia

## [0.3.0] - 2026-10-14

### Dodano
- **Automatyka urządzeń w szczegółach pokoju** (zakładka Klimat) — pomocniki `input_number` i `input_boolean`
  przypisane do obszaru pokoju (poza profilami ogrzewania) jako − / + i przełączniki, np. progi wentylatora
  łazienki (włącz / wyłącz przy wilgotności, różnica z zewnątrz, dopracowanie) i „wymuś pracę” osuszacza;
  nazwa pokoju w nawiasie na końcu nazwy pomocnika jest pomijana

## [0.2.0] - 2026-10-14

### Dodano
- **Kolor wiodący** — siedem gotowych kolorów (Żar, Niebieski, Morski, Zielony, Fioletowy, Malinowy, Grafitowy),
  kolor motywu HA albo własny `#rrggbb`; obejmuje przyciski, zaznaczenia, zakładki, przełączniki, wybór osoby
  i obwódki fokusu; kolory stanów (grzanie, otwarta brama, alarmy, serie wykresów) zostają bez zmian; tekst na
  kolorze wiodącym dobierany do jego jasności (biały albo ciemny)
- **Kolor domyślny w opcjach integracji** (Wygląd → Kolor wiodący, lista albo wpisany `#rrggbb`) i **własny wybór
  urządzenia** w Ustawieniach panelu („Jak w integracji”, gotowe kolory, próbnik) — jak przy stylu kart
- **Kolor wiodący także w Agencie** — panel przekazuje stronie w ramce `--accent`, `--accent-soft` i `--on-accent`
  razem z motywem; zmiana koloru albo motywu działa od razu, bez przeładowania rozmowy

## [0.1.0] - 2026-10-14

Pierwsze wydanie: integracja `hearth` z własnym panelem w menu bocznym HA, 14 zakładek.

### Dodano

#### Integracja i opcje
- **Integracja `hearth` z panelem w menu bocznym** — jeden wpis na instalację; panel rejestrowany przez `panel_custom`,
  pliki panelu serwowane z integracji (`/hearth_files`); w adresie pliku wersja i skrót zawartości, więc przeglądarka
  nie weźmie starej wersji z pamięci; po aktualizacji w otwartej karcie bez błędu podwójnej rejestracji `hearth-panel`
- **Opcje w zwijanych sekcjach** — Wygląd, Na zewnątrz, Pasek domu, Dom, Energia, Kocioł, Liczniki, Przełączniki,
  Kamery, Auta i roboty, Proxmox, Sieć, Alerty i Agent, Pokoje; puste pole albo lista = panel wykrywa sam; podpowiedź
  czujników zewnętrznych przy dodawaniu integracji
- **Wybór zakładek i ich kolejności** — kolejność wyboru w polu Zakładki = kolejność w panelu; pierwsza otwiera się
  domyślnie; każda zakładka pod własnym adresem (`/hearth/dom`, `/hearth/klimat`, `/hearth/zdrowie`…)
- **Dowolny czujnik w opcjach** — bez filtra klasy urządzenia, bo czujniki z MQTT (np. ebusd) często jej nie mają
- **Osoby zakładki Zdrowie jako podwpisy integracji** — „Dodaj osobę” / „Zmień dane osoby”, każda z własnymi encjami
  w 7 sekcjach (osoba, skład ciała, aktywność, ciśnienie, pomiary, wpis danych, cele i siatki)
- **Ustawienia panelu na urządzeniu** — własny styl kart pokoi dla telefonu, tabletu czy komputera, przełączniki
  frakcji odpadów, skrót do opcji integracji dla administratora
- **Logo i ikona** w katalogu `brand/` integracji (HA pokazuje je bez wpisu w repozytorium brands)
- Jasny i ciemny motyw z motywu HA, układ na telefon, baner wersji w konsoli przeglądarki

#### Dom
- **Domownicy** — zdjęcie, gdzie i od kiedy, odległość od domu, bateria telefonu z ładowaniem, kroki dziś (najpierw
  `sensor.kroki_<osoba>`); kliknięcie otwiera okno z mapą HA, miejscem, czasem, dokładnością GPS i linkiem do Map Google
- **Bramy i garaże** — Otwórz / Zamknij / Zatrzymaj, czas otwarcia; światło przy bramie, gdy obszar ma dokładnie jedną
  bramę i 1–2 światła
- **Skrzynka pocztowa** z baterią czujnika
- **Odpady** — z kalendarza Waste Collection Schedule albo czujników, kolory pojemników, najbliższe na górze; frakcja
  bez terminu ukryta; przełączniki frakcji (`input_boolean`) działają też w automatyzacjach
- **Pogoda** — prognoza ECMWF na 14 dni z Open-Meteo, radar opadów RainViewer i Windy dla lokalizacji domu

#### Klimat
- **Pokoje z obszarów HA** — pokój to obszar z termostatem; termometr, wilgotność, okna i drzwi (kontaktrony), zawór
  w %, bateria głowicy, osuszacze (moc i energia z gniazdka) i wentylatory dobierane same po obszarze i klasie
- **Trzy style kart** — Kafelki (łuk 16–28 °C, wykres 24 h, oś dnia), Lista (wiersz na pokój, skala z celem
  i pomiarem), Pokrętła (karta w kolorze temperatury, pierścień, − / + na karcie)
- **Na zewnątrz** — temperatura i wilgotność z wykresem, ciśnienie z trendem 3 h, światło i słońce, CAQI z poziomem,
  PM2,5 / PM10 według indeksu GIOŚ
- **Pasek domu** — kocioł, ile pokoi grzeje, okna, tryb domu, ciepła woda, wentylacja, osuszanie, taryfa
- **Ustawienia pokoju po kliknięciu** — dlaczego taki cel, profile −/+ (zapis do pomocników, seria kliknięć = jeden
  zapis), plan dnia, automatyka, dane głowicy, wilgotność wobec celu osuszacza, praca urządzeń w 24 h, energia
  osuszacza, wentylator; bez pomocników −/+ zmienia nastawę termostatu

#### Energia
- Moc całkowita z wykresem 24 h, fazy L1–L3 z kontrolą napięcia (207–253 V)
- Zużycie i koszt dziś i w miesiącu ze źródeł panelu Energia z podziałem na strefy taryfy; 30 dni i 12 miesięcy
  na słupkach (strefy warstwowo)
- Ranking odbiorników (moc teraz, kWh dziś) z panelu Energia albo z opcji; lista pomijanych odbiorników (np. zasilanych
  z UPS-a)

#### Kocioł
- **Prosto z ebusd** — stan z płomienia i zapotrzebowania na ciepłą wodę („Grzeje”, „Grzeje wodę”, „Czuwa”), moc
  palnika, wentylator, ciśnienie z oceną, krzywa; zasilanie, powrót, zewnątrz i ciepła woda z wykresem 24 h
  i podpowiedzią; albo gotowa encja stanu z integracji producenta
- **Termostaty ogrzewania i ciepłej wody** — tryby, presety, −/+; **Quick Veto przez ebusd** (QuickVetoTemp, potem
  SFMode), status „Veto do …” i Zakończ Veto
- **Harmonogramy sterownika (ebusd)** — tydzień ogrzewania, ciepłej wody i cyrkulacji z edycją dnia (do 3 przedziałów,
  temperatura) i zapisem dla dnia, dni roboczych, weekendu albo tygodnia, z odczytem kontrolnym
- **Gaz** — dziś, miesiąc, 30 dni, 12 miesięcy i lata (CO i CWU warstwowo); suwaki ustawień

#### Liczniki
- Dowolne encje pogrupowane według urządzeń; liczniki narastające z zużyciem dziś i w miesiącu ze statystyk, pomiary
  z wykresem 24 h, stany i daty po polsku; bez wyboru: woda i gaz z panelu Energia

#### Przełączniki, Sieć, Kamery, Auta, Roboty, Proxmox
- **Przełączniki** — światła, gniazdka i wentylatory według pokoi, czas włączenia, pobór mocy, wyszukiwarka;
  przełącznik zamieniony na światło (switch_as_x) pokazany raz
- **Sieć** — prędkość internetu z wykresem 24 h, łącza z dostępnością i przerwami, aktualizacje z instalacją, porty
  i PoE według urządzeń
- **Kamery** — podglądy co 5 s, kliknięcie = obraz na żywo, stan rejestratora (dostępność, wersja, kanały, magazyn)
- **Auta** — paliwo, zasięg, przebieg, akumulator, zamek, otwarte drzwi, wiek danych, mapa
- **Roboty** — kosiarki i odkurzacze po polsku: stan, bateria, duża mapa, Teraz / Statystyki, koszenie stref, Stop, moc
  ssania, materiały eksploatacyjne z resetem (z potwierdzeniem)
- **Proxmox** — węzeł, magazyny, maszyny i kontenery z paskami CPU / RAM / dysku, Uruchom / Restart / Wyłącz
  (z potwierdzeniem); dyski maszyn, których Proxmox nie zna, z własnych czujników

#### Zdrowie (przeniesiona karta zdrowia)
- **Przełącznik osób** ze zdjęciem i wagą; podstrona pokazuje się tylko, gdy osoba ma jej encje
- **Waga** — start, aktualnie, łączna zmiana i %, tempo na tydzień, do normy BMI 25 z prognozą, następny cel, spalony
  tłuszcz; bilans miesiąca i tygodnia, średnie z miesiąca; BMI na starcie i teraz na pasku kategorii; postęp celów
  z terminem, potrzebnym tempem i prognozą (osiągnięte zwinięte); bilanse miesięczne i tygodniowe, średnie miesięczne
  wagi i BMI; historia z trendem 7 dni i kreskami celów (od początku, 6 i 3 miesiące, 30, 14, 7 dni)
- **Skład ciała** — tkanka tłuszczowa z kategorią ACE, masy tłuszczu i beztłuszczowa, mięśnie szkieletowe, tkanka
  beztłuszczowa, kości, woda (także % masy ciała), przemiana podstawowa; wykres składu w czasie
- **Aktywność** — kroki i kalorie dziś z paskiem celu (bez wczorajszego wyniku po północy), średnia i maksimum,
  słupki 7 / 14 / 30 / 90 dni w kolorach realizacji celu
- **Ciśnienie** — alert z kategorii albo z wartości, bieżące wartości, czas ostatniego pomiaru, średnie i min/max
  z 30 dni liczone z pomiarów, historia 90 dni z kreskami 120/80, raport do druku / PDF (7–90 dni, kategorie ESH,
  pominięte pomiary)
- **Pomiary** — obwody ze zmianą od poprzedniej sesji mierzenia i od pierwszego pomiaru, sumy, profil na
  „pajęczynie”, bilans miesięczny, historia (kliknięcie kafelka = jeden obwód)
- **Siatki** — wiek, BMI i wzrost dziecka na tle siatek centylowych WHO 2007
- **Wprowadź dane** — obwody ciała do pomocników `input_number`; reszta danych przychodzi z telefonów i wagi (wzrost
  z telefonu w metrach przeliczany na centymetry)

#### Alerty i Agent
- **Alerty** — reguły w opcjach (`< 20`, `== open`, `!= on`…) z licznikiem na zakładce
- **Agent** — dowolna strona w ramce; panel przekazuje jej motyw (jasny / ciemny i kolory HA), więc strona, która go
  odbiera, wygląda jak reszta panelu

#### Wspólne
- **Wykresy słupkowe z osią i podpowiedzią** — podziałka, etykiety nad słupkami (gęste chowane na wąskim ekranie),
  data, suma i rozbicie po najechaniu albo dotknięciu
- **Wykresy liniowe z dowolną osią** — pasma, kreski progów z podpisami bez nachodzenia, podpowiedź
- **Sumy ze statystyk bez ujemnych skoków** — zerowanie licznika (dobowego albo kosztu przy zmianie taryfy) nie
  zaniża zużycia ani kosztu
- **Czytelne nazwy** — bez numerów seryjnych, PPE i identyfikatorów (słowa z 6+ cyframi) oraz prefiksów węzłów
  ESPHome; nazwa urządzenia nie powtarza się w nazwie encji
- Testy (konfiguracja, opcje, osoby, rejestracja panelu); CI: typy i budowanie panelu, pytest, hassfest, HACS;
  wydania z opisem z CHANGELOG

[Unreleased]: https://github.com/keysim86/ha-hearth/compare/v0.16.0...HEAD
[0.16.0]: https://github.com/keysim86/ha-hearth/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/keysim86/ha-hearth/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/keysim86/ha-hearth/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/keysim86/ha-hearth/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/keysim86/ha-hearth/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/keysim86/ha-hearth/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/keysim86/ha-hearth/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/keysim86/ha-hearth/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/keysim86/ha-hearth/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/keysim86/ha-hearth/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/keysim86/ha-hearth/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/keysim86/ha-hearth/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/keysim86/ha-hearth/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/keysim86/ha-hearth/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/keysim86/ha-hearth/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/keysim86/ha-hearth/releases/tag/v0.1.0
