# Hearth

<p align="center">
  <img src="https://raw.githubusercontent.com/keysim86/ha-hearth/main/custom_components/hearth/brand/icon@2x.png" alt="Hearth" width="110"/>
</p>

[![Release](https://img.shields.io/github/v/release/keysim86/ha-hearth?style=flat-square&include_prereleases)](https://github.com/keysim86/ha-hearth/releases/latest)
[![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg?style=flat-square)](https://github.com/keysim86/ha-hearth)
[![HA](https://img.shields.io/badge/Home%20Assistant-2026.10%2B-blue?style=flat-square)](https://www.home-assistant.io/)
[![License](https://img.shields.io/github/license/keysim86/ha-hearth.svg?style=flat-square)](LICENSE)

> Panel Home Assistant dla całego domu: **Dom**, **Zakupy**, **Klimat**, **Przełączniki**, **Energia**, **Kocioł**, **Liczniki**, **Sieć**,
> **Kamery**, **Auta**, **Roboty**, **Proxmox**, **Zdrowie**, **AGD**, **Agent** i **Alerty** — każdą zakładkę włączasz i ustawiasz w kolejności w opcjach.
> Pokoje budują się same z **obszarów HA**, zużycie z **panelu Energia** HA — bez list encji w YAML-u.

![Klimat — styl Kafelki](assets/kafelki.png)

## Zakładki

| Zakładka | Zawartość |
|-------|-----------|
| 🏠 **Dom** | Domownicy (zdjęcie, gdzie są i od kiedy, odległość, bateria telefonu, kroki; kliknięcie = mapa) · bramy i garaże z przyciskiem i czasem otwarcia · skrzynka pocztowa · odpady z kalendarza (tylko frakcje z terminem, przełączniki frakcji) · szambo (napełnienie z wodomierza i termin zamówienia wywozu; administrator otwiera dotknięciem pulpit integracji) · pogoda: prognoza ECMWF 14 dni, radar opadów RainViewer, Windy |
| 🛒 **Zakupy** | Karta PAYBACK (punkty, stan automatu, „Aktywuj”) z oknem listy kuponów i przejściem do sklepu · obok niej karta Lidl Plus (aktywne kupony, czekające na start, stan automatu, „Aktywuj”, „Zaloguj ↗”) z oknem listy kuponów · karta Moja Biedronka (wydatki w miesiącu, ostatni paragon) · na kartach logo marki, „Karta” — kod do zeskanowania przy kasie (EAN-13 / QR / GS1-128, liczony w panelu) i „Paragony” — e-paragony Lidla i Biedronki po miesiącach, z pozycjami, rabatami i wyszukiwaniem produktu · lista zakupów z Bring! (kafelki z ikonami w działach, kliknięcie = kupione, ostatnio kupione, dodawanie z podpowiedziami, katalog Bring!, kilka list) |
| 🌡️ **Klimat** | Na zewnątrz (temperatura, ciśnienie z trendem, słońce i światło, CAQI, PM2,5/PM10 wg GIOŚ) · pasek domu · pokoje: temperatura i cel, wykres 24 h, oś dnia, wentylatory i osuszacze · po kliknięciu ustawienia pokoju (profile −/+, godziny nocy i wieczoru, automatyka, termometr i okna/drzwi do wyboru, obecność i osoby, blokada rodzicielska głowicy, osuszacz, wentylator, pomocniki obszaru: progi −/+ i przełączniki) |
| 📦 **Przesyłki** | Zakupy → Przesyłki: paczki z integracji Polish Shipment Tracking (InPost, DPD, GLS, DHL, ORLEN Paczka, Pocztex, Allegro, UPS) od najpilniejszych, z punktem odbioru, kodem odbioru albo PIN-em, odświeżaniem, ukrywaniem i śledzeniem po numerze, a dla DPD planowany termin (i nowy po przełożeniu) oraz przycisk do strony paczki w DPD · sprawy „do odbioru”, „kurier w drodze”, „problem” w Wymaga uwagi · kafelek na Teraz; wykrywane same |
| ⚡ **Energia** | Moc całkowita z wykresem 24 h · fazy L1–L3 z kontrolą napięcia · zużycie dziś i w miesiącu ze źródeł panelu Energia, z podziałem na strefy i kosztem · 30 dni i 14 miesięcy w strefach (z tym samym miesiącem rok wcześniej), z etykietami i podpowiedzią · ranking odbiorników (moc teraz, kWh dziś) · strona *Gaz*: dziś, miesiąc, 30 dni, 14 miesięcy ze średnią temperaturą na zewnątrz, lata |
| 🔥 **Kocioł** | *Kocioł i ciepła woda*: czy grzeje, ciepła woda (gotowa / podgrzewa się), ciśnienie z podpowiedzią, program na teraz, zewnątrz, gaz dziś · ostatnie 30 dni: gaz na dobę w kWh i czas pracy palnika (min), po obiegach · termostaty ogrzewania i ciepłej wody (tryby, presety, −/+, Quick Veto przez ebusd, „Podgrzej teraz”, „Cyrkulacja teraz”) · *Program tygodnia* (administrator): harmonogramy ogrzewania, ciepłej wody i cyrkulacji ze sterownika (ebusd) z edycją · *Serwis* (administrator): płomień, zapłon, pompa, grzanie ciepłej wody, pompa cyrkulacyjna, moc palnika, wentylator, ciśnienie, krzywa, zasilanie, powrót, zewnątrz, ciepła woda z wykresem 24 h (z mocą palnika pod liniami), nastawy (−/+ i listy wyboru), histereza głowic termostatycznych, nastawy instalatorskie (zmiana po potwierdzeniu) |
| 🔌 **Przełączniki** | Światła, gniazdka i wentylatory według pokoi (obszary HA), czas włączenia, moc, wyszukiwarka |
| 🌐 **Sieć** | Prędkość internetu z wykresem, łącza z dostępnością i przerwami, aktualizacje, porty i PoE |
| 📹 **Kamery** | Podglądy co 5 s, kliknięcie = obraz na żywo, stan rejestratora i magazynu |
| 🚗 **Auta** · 🤖 **Roboty** | Paliwo, zasięg, przebieg, akumulator, zamek, mapa · kosiarki i odkurzacze: stan, bateria, mapa, przyciski |
| 🖥️ **Proxmox** | Węzeł, magazyny, maszyny i kontenery (CPU, RAM, dysk) z uruchamianiem i restartem · realny RAM maszyn z czujnika `sensor.<maszyna>_ram_zajeta` (z wnętrza systemu), gdy jest — Proxmox podaje dla VM pamięć przydzieloną · **Aktualizacje**: co czeka na instalację na serwerze i maszynach, „Sprawdź”, „Aktualizuj bez restartu” i „Aktualizuj z restartem” (po potwierdzeniu). Sekcja pojawia się, gdy usługa po stronie serwera (np. przez MQTT) wystawia `sensor.<nazwa>_aktualizacje` i przyciski `button.<nazwa>_aktualizacje_sprawdz` / `_instaluj` / `_instaluj_restart`; atrybuty czujnika: `maszyny` `[{nazwa, liczba, pakiety, blad}]`, `restart`, `praca`, `sprawdzono`, `komunikat` |
| ❤️ **Zdrowie** | Osoby z ustawień integracji · waga: start, zmiana, tempo, BMI z paskiem, cele z prognozą, bilanse miesięczne i tygodniowe, historia z trendem 7 dni · skład ciała (tłuszcz wg progów ACE, masa beztłuszczowa, mięśnie, woda) · aktywność: kroki i kalorie dziś i w 7–90 dniach · ciśnienie: wartości, średnie z pomiarów, historia 90 dni, raport do druku / PDF · pomiary obwodów (profil, bilans, historia) · siatki centylowe WHO dla dzieci · wpis obwodów do pomocników |
| 🧊 **AGD** | Karta na urządzenie, wykrywana po integracji · lodówka (Home Connect): temperatury chłodziarki i zamrażarki z −/+, drzwi, alarmy, tryby (urlopowy i szabatowy z potwierdzeniem), światło; zasilania nie da się stąd wyłączyć · zmywarka (hOn): czas do końca i godzina zakończenia, program, sól, nabłyszczacz, błąd, cykle; konserwacja (filtr, ramiona, pielęgnacja z licznikiem cykli i przyciskiem „Zrobione”, zapas tabletek), gdy są pomocniki `sensor.<zmywarka>_cykli_od_*` · uzdatniacz (EcoWater): sól w % i na ile dni, woda dziś i średnio, przepływ, zapas do regeneracji, ostatnia regeneracja · frytkownica (Tuya Local): czas do końca, temperatura i czas z −/+, start/stop, zasilanie · pralki i suszarki z gniazdka z pomiarem (opcja): stan, czas od startu, energia cyklu, pasek pracy 24 h · inne urządzenia tych integracji: odczyty |
| 🔔 **Alerty** · 🤖 **Agent** | Reguły z licznikiem na zakładce · dowolna strona w ramce |
| 📟 **Liczniki** | Dowolne encje pogrupowane według urządzeń (licznik, sprzedawca, zmiękczacz, zmywarka…) · liczniki narastające z zużyciem dziś i w miesiącu · pomiary z wykresem 24 h · stany drzwi, soli i daty po polsku |

<table><tr>
<td><img src="assets/dom.png" alt="Teraz — Wymaga uwagi, domownicy, bramy, pogoda"/></td>
<td><img src="assets/energia.png" alt="Zużycie — prąd"/></td>
</tr><tr>
<td><img src="assets/kociol.png" alt="Ciepło — kocioł i ciepła woda"/></td>
<td><img src="assets/liczniki.png" alt="Zużycie — liczniki"/></td>
</tr><tr>
<td><img src="assets/zdrowie.png" alt="Zdrowie — waga"/></td>
<td><img src="assets/zdrowie-cisnienie.png" alt="Zdrowie — ciśnienie"/></td>
</tr></table>

### Trzy style kart pokoi

Styl domyślny wybierasz w opcjach integracji, a każde urządzenie (telefon, tablet, komputer) może mieć własny —
**Ustawienia panelu** (koło zębate w prawym górnym rogu).

Panel ma **8 sekcji**: Teraz, Zakupy, Ciepło, Urządzenia, Kamery, Zużycie, Moje zdrowie i Technika (tylko administrator). Na komputerze są w kolumnie po lewej, na telefonie w dolnym pasku z przyciskiem *Więcej*; dawne zakładki są podzakładkami sekcji, a ich adresy `/hearth/<zakładka>` działają jak dotąd.

**Wygląd Neon** (opcja *Wygląd*, domyślnie *Klasyczny*): ciemne szkło, świecące kolory i nocne niebo z gwiazdami i zorzą w tle, na wszystkich zakładkach. Każde urządzenie może wybrać inny wygląd w **Ustawieniach panelu**, a przy neonie także efekty ruchu: automatycznie (pełne na dużym ekranie, spokojnie na telefonie), pełne albo spokojnie. Przy systemowym „ogranicz ruch” animacje są zawsze wyłączone.

W wyglądzie Neon tło to **żywe niebo**: noc z gwiazdami i zorzą, świt i zmierzch, dzień (ze słońca `sun.sun`) oraz pogoda — deszcz, ulewa, burza, śnieg, mgła, chmury — z encji pogody z opcji, a bez niej z bieżących warunków Open-Meteo; ruch tylko z włączonymi efektami. Zakładka Dom zaczyna się od **Żywego domu**: przekroju domu z pięter i obszarów HA, w którym widać temperaturę pokoi (kolor), światło w oknach, grzanie, otwarte okna, pracę kotła (dym z komina), pobór prądu, garaże i domowników. Przełącznik nad domem zmienia kolor i liczbę pokoi z temperatury na **wilgotność** (sucho ≤ 35%, norma 40–60%, wilgotno ≥ 65%; pokój bez czujnika szary), a kropla przy pokoju znaczy, że jest za wilgotno (pełna, niebieska) albo za sucho (pusta, piaskowa) bez przerwy od ponad 2 h — łazienka po prysznicu jej nie zapala. Pod nim (w obu wyglądach) lista **Wymaga uwagi**: alerty, otwarte bramy i okna przy grzaniu, głowice bez kontaktu, odpady i poczta — z akcją w jednym dotknięciu i odkładaniem do jutra; odłożenie albo „zrobione” działa od razu na wszystkich urządzeniach i kontach. Bez pięter w HA dom pokazuje pokoje z ogrzewaniem na jednej kondygnacji — pełny układ pojawi się po przypisaniu obszarów do pięter (Ustawienia → Obszary, etykiety i strefy).

<table><tr>
<td><img src="assets/neon-dom.png" alt="Wygląd Neon — Żywy dom i Wymaga uwagi"/></td>
<td width="260"><img src="assets/neon-telefon.png" alt="Wygląd Neon na telefonie — pokoje jako pierścienie"/></td>
</tr></table>

| Kafelki (domyślny) | Lista | Pokrętła |
|---|---|---|
| Łuk 16–28 °C, wykres 24 h, oś dnia, urządzenia | Wiersz na pokój, skala z celem i pomiarem — najgęstszy, na komputer | Kolorowe karty jak termostat, − / + na karcie — na telefon i tablet |

![Lista](assets/lista.png)

<p align="center"><img src="assets/pokretla.png" alt="Pokrętła" width="330"/></p>

## Instalacja

1. HACS → ⋮ → **Niestandardowe repozytoria** → `https://github.com/keysim86/ha-hearth`, typ **Integracja**.
2. Znajdź **Hearth** w HACS i pobierz.
3. Uruchom ponownie Home Assistanta.
4. **Ustawienia → Urządzenia i usługi → Dodaj integrację → Hearth.** Panel pojawi się w menu bocznym.

Przy dodawaniu Hearth sam podpowiada czujniki „na zewnątrz” (po nazwach typu *outdoor*, *zewn*, *air monitor*).
Resztę ustawiasz w **Konfiguruj** przy integracji.

## Jak powstają pokoje

Pokój to **obszar HA z termostatem** (encja `climate.*`). Do pokoju trafiają encje z tego obszaru — przypisane
wprost albo przez urządzenie:

| Element | Reguła |
|---|---|
| Termometr | czujnik temperatury z osobnego urządzenia, najlepiej tego z wilgotnością; bez niego — czujnik głowicy (albo wybrany w pomocniku pokoju, patrz *Profile ogrzewania*) |
| Wilgotność | czujnik wilgotności z tego samego urządzenia co termometr |
| Okna i drzwi | `binary_sensor` klasy *window / door / opening* z małego urządzenia (kontaktron), więc drzwi zmywarki się nie liczą (albo lista z pomocnika pokoju) |
| Zawór, bateria | czujniki urządzenia głowicy (zawór tylko w %) |
| Osuszacz | `humidifier` klasy *dehumidifier*; moc i energia z tego samego urządzenia (np. gniazdka) |
| Wentylator | encje `fan.*`, przełączniki z „wentylator” / „fan” w nazwie albo wskazane w opcjach |
| Automatyka urządzeń | `input_number` i `input_boolean` przypisane do obszaru (poza profilami ogrzewania), np. progi wentylatora, „wymuś osuszacz” |

Coś trafiło nie tam? **Pomiń encje** w opcjach. Chcesz inne pokoje albo inną kolejność? **Pokoje (obszary)**.

## Opcje

Puste pole albo lista = panel wykrywa sam. Wpisujesz tylko wyjątki.

| Sekcja | Pola | Bez ustawień |
|---|---|---|
| **Wygląd** | wygląd (Klasyczny albo Neon), styl kart, kolor wiodący (gotowy, kolor motywu HA albo `#rrggbb`), zakładki, nazwa i ikona w menu, tylko dla administratorów, użytkownicy bez dostępu, dzieci (profil Dziecko) | Klasyczny, wszystkie zakładki, kafelki, kolor Żar |
| **Na zewnątrz** | temperatura, wilgotność, ciśnienie, światło, PM2,5, PM10, indeks powietrza i jego poziom | podpowiedź przy dodaniu integracji |
| **Pasek domu** | obecność domowników, strefa taryfy | — |
| **Zakładka Dom** | osoby, osoby prywatne (tylko właściciel HA), bramy, skrzynka pocztowa (+ bateria), kalendarz odpadów albo czujniki, przełączniki frakcji, pogoda (encja) | osoby z telefonem, rolety klasy brama/garaż/drzwi, kalendarz Waste Collection Schedule, pomocniki z „odpad/waste”, encje `sensor.payback_<konto>_*` (automat PAYBACK przez MQTT), encje `sensor.lidl_<konto>_*` (automat Lidl Plus przez MQTT), encje `sensor.biedronka_<konto>_*` (automat Moja Biedronka przez MQTT), encje `sensor.szambo_napelnienie` i `sensor.szambo_zamowiony_wywoz` (integracja Szambo), pomocniki `input_boolean.<brama>_zostaw_otwarta`, logotypy `image.<automat>_<konto>_logo`, listy `todo.*` integracji Bring!, Open-Meteo |
| **Zakładka Energia** | moc całkowita, moc i napięcie faz, odbiorniki | zużycie, koszty i odbiorniki z panelu Energia |
| **Kocioł** | termostaty ogrzewania i CWU, stan albo płomień + zapotrzebowanie na CWU, zapłon, pompa, moc, wentylator, zasilanie (+ cel), powrót, ciśnienie, krzywa, zewnątrz (+ średnia), ciepła woda (+ cel), gaz, współczynnik konwersji gazu (kWh/m³), liczniki czasu pracy palnika (po jednym na obieg), nastawy (`number` / `select`) · ebusd: temat strefy do Quick Veto, tryb specjalny, koniec Veto | gaz z panelu Energia; kWh z m³ tylko ze współczynnikiem; bez tematu ebusd zwykła nastawa |
| **Zakładka Liczniki** | encje liczników (grupowane według urządzeń) | woda i gaz z panelu Energia |
| **AGD** | pominięte urządzenia (Home Connect, hOn, EcoWater, Tuya Local), pralki, suszarki i inne z gniazdka (moc, energia, flaga cyklu, energia na starcie) | wszystkie wykryte, bez sprzętu z gniazdka |
| **Pokoje** | obszary i ich kolejność, prefiks pomocników ogrzewania, wentylatory, pominięte encje | każdy obszar z termostatem, alfabetycznie |

### Zdrowie — osoby

Osoby zakładki **Zdrowie** to podwpisy integracji: **Ustawienia → Urządzenia i usługi → Hearth → Dodaj osobę**
(zmiana: ⋮ przy osobie → Zmień dane osoby). Wymagane są tylko imię, płeć i czujnik wagi (kg, ze statystykami);
każda kolejna sekcja włącza swoją podstronę:

| Sekcja | Pola | Podstrona |
|---|---|---|
| **Osoba** | imię, osoba HA (zdjęcie), płeć, data urodzenia, waga, wzrost (encja w cm albo w m z telefonu, albo stały), waga i data startu, dni historii | Waga |
| **Skład ciała** | tkanka tłuszczowa %, masa tłuszczu, masa beztłuszczowa, tkanka beztłuszczowa, mięśnie szkieletowe, kości, woda, przemiana podstawowa | Skład ciała |
| **Aktywność** | kroki i kalorie dziś (liczniki zerowane o północy), cele | Aktywność |
| **Ciśnienie** | skurczowe, rozkurczowe, tętno, kategoria, imię i nazwisko oraz ciśnieniomierz do raportu, pominięte pomiary | Ciśnienie |
| **Pomiary ciała** | obwody: szyja, klatka, brzuch, talia, biodra, udo, łydka, biceps | Pomiary |
| **Wprowadź dane** | włącznik podstrony, pomocniki `input_number` obwodów (reszta danych przychodzi z telefonów i wagi) | Wprowadź dane |
| **Cele i siatki** | cele wagowe (nazwa, waga, termin, kolor), siatki centylowe WHO 2007 (2–18 lat, potrzebna data urodzenia) | Waga, Siatki |

Panel liczy wszystko ze statystyk rekordera (waga dzień po dniu, średnie, odczyty ciśnienia z minimum i maksimum
godziny). Kategorie BMI, tkanki tłuszczowej i ciśnienia służą tylko do kolorów — panel nie stawia diagnoz.

Kto widzi które osoby: administrator HA — wszystkie; dorosły — siebie (osoba HA przypisana do jego konta), dzieci
i osoby bez wskazanej osoby HA; dziecko (opcja **Dzieci**) — tylko siebie.

### Dostęp i konta

Konfigurację panelu Home Assistant wysyła każdemu zalogowanemu kontu, dlatego nie ma w niej adresu Asystenta
(zwykle z sekretem) ani osób Zdrowia. Panel pobiera je z `/api/hearth/me`, a integracja sprawdza konto po swojej
stronie:

| Konto | Asystent | Zdrowie |
|---|---|---|
| administrator HA | tak | wszystkie osoby |
| dorosły (każde inne) | tak | swoja osoba, dzieci, osoby bez osoby HA |
| dziecko (osoba z opcji **Dzieci**) | nie | tylko swoja osoba |
| użytkownik bez dostępu | nie | nic — panel pokazuje „brak dostępu” |

Konto dziecka widzi w panelu sekcje Teraz, Zakupy (sama lista), **Mój pokój**, **Światła** i Moje zdrowie. Pokój dziecka
to obszar HA z **etykietą o imieniu dziecka** (Ustawienia → Obszary → pokój → Etykiety, np. „Kuba”; pasuje też
identyfikator osoby, `person.kuba` → `kuba`). Światła: lampy w całym domu i wszystko w swoim pokoju.

**Klasy ryzyka akcji.** Światła i wentylatory działają od razu. Gniazdka po wyłączeniu pokazują „Cofnij” (6 s).
Przytrzymania (0,9 s, z paskiem postępu) wymagają: przełączniki sprzętów AGD, auta i kotła, gniazdka lodówek,
zamrażarek, kotła, studni i akwarium (po nazwie), pralka, zmywarka i suszarka w trakcie pracy, otwarcie zamka auta
oraz otwarcie bramy przez dziecko albo dorosłego poza domem. Przełączniki infrastruktury (porty routera, PoE, serwer)
widzi tylko administrator.

Stany encji HA są dostępne dla każdego zalogowanego konta (to zasada Home Assistanta), więc ukrycie w panelu daje
porządek i dyskrecję, a nie ochronę danych przed właścicielem konta.

### Brama bez automatycznego zamykania (opcjonalnie)

Gdy bramę zamyka po czasie automatyzacja HA, dodaj pomocnik nazwany według rolety: dla `cover.brama_wjazdowa` to
`input_boolean.brama_wjazdowa_zostaw_otwarta`. Kafelek bramy dostaje wtedy przycisk **Otwórz i zostaw otwartą**, a przy
otwartej bramie **Nie zamykaj automatycznie** / **Przywróć automatyczne zamykanie**. Panel tylko przełącza pomocnik,
resztę robią automatyzacje: zamykająca musi mieć warunek „pomocnik wyłączony”, a druga powinna wyłączać pomocnik po
zamknięciu bramy (inaczej następne zwykłe otwarcie też nie zamknie się samo).

### Profile ogrzewania (opcjonalnie)

Gdy ogrzewanie pokoi prowadzą pomocniki, panel pokazuje profile, plan dnia i „dlaczego taki cel”. Wystarczy
**prefiks** w opcjach (np. `ogrzewanie`) i pomocniki nazwane według obszaru:

| Pomocnik | Znaczenie |
|---|---|
| `input_number.<prefiks>_<obszar>_komfort` / `_eko` / `_wieczor` | temperatury: w domu, noc i poza domem, wieczór |
| `input_datetime.<prefiks>_<obszar>_noc_od` / `_noc_do` | godziny nocy |
| `input_datetime.<prefiks>_<obszar>_wieczor_od` / `_wieczor_do` | godziny wieczoru (np. łazienka) |
| `binary_sensor.<prefiks>_<obszar>_komfort` / `_wieczor` | który profil działa teraz |
| `input_boolean.<prefiks>_<obszar>_automatyka` | przełącznik automatyki |
| `input_text.<prefiks>_<obszar>_czujnik` | czujnik temperatury pokoju (encja; pusto = pomiar głowicy) — zastępuje wykrywanie z obszaru |
| `input_text.<prefiks>_<obszar>_okna` | czujniki okien i drzwi wyłączające grzanie, po przecinku — zastępuje wykrywanie z obszaru |
| `input_boolean.<prefiks>_<obszar>_obecnosc` | czy obecność wpływa na temperaturę |
| `input_text.<prefiks>_<obszar>_osoby` | osoby (`person.*`) sprawdzane przy obecności, po przecinku |
| `binary_sensor.<prefiks>_<obszar>_ktos_w_domu` | ktoś z wybranych osób w domu (do opisu stanu) |

Każdy z nich jest opcjonalny. Gdy są, w ustawieniach pokoju da się je zmienić w miejscu: termometr z listy
(pogrupowanej według obszarów), okna i drzwi do dodania i usunięcia, przełącznik obecności i osoby do zaznaczenia,
godziny nocy i wieczoru. Panel tylko zapisuje pomocniki — logikę (okno → wyłączenie, obecność, temperatura
z czujnika) robią Twoje automatyzacje, które je czytają.

Blokada przycisków głowicy (`switch` / `lock` z „child_lock” w identyfikatorze na urządzeniu termostatu) i źródło
temperatury głowicy (`select` z „temperature_sensor_select”, np. SONOFF TRVZB) są wykrywane same.

Bez pomocników panel steruje samym termostatem (−/+ zmienia nastawę głowicy).

## Rozwój

```bash
npm ci
npm run typecheck
npm run build          # wynik: custom_components/hearth/www/hearth-panel.js (commitowany — HACS go instaluje)
pip install -r requirements_test.txt && pytest   # Python 3.14
```

**Podgląd bez Home Assistanta:** `dev/index.html` ładuje zbudowany panel z atrapą `hass` z migawki
`dev/snapshot.json` (stany, rejestry, historia) i opcji `dev/options.json` — oba pliki poza repozytorium.
`python3 -m http.server` w katalogu repo, potem `/dev/?style=tiles|list|dials&dark=0|1`.

**Wersje:** [SemVer](https://semver.org/lang/pl/), tagi `vX.Y.Z`. Zmiany trafiają na bieżąco do `CHANGELOG.md`
w sekcji `[Unreleased]`; przy wydaniu wersja zmienia się w `manifest.json` i `package.json`, a opis wydania powstaje
z CHANGELOG. Panel wypisuje swoją wersję w konsoli przeglądarki (`HEARTH vX.Y.Z`).

## Licencja

[MIT](LICENSE)

Czcionki (Archivo, Atkinson Hyperlegible, Bricolage Grotesque, JetBrains Mono) są dołączone do integracji
w `custom_components/hearth/www/fonts/` — panel nie łączy się z Google Fonts. Licencja czcionek: SIL Open Font
License 1.1, teksty w plikach `OFL-*.txt` obok czcionek.
