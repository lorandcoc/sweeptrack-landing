# Adatvédelmi szabályzat

**SweepTrack Pro** — GPS nyomkövető alkalmazás fémkeresőzéshez

Hatálybalépés napja: 2026. május 12. · Utolsó frissítés: 2026. november 15.

Üzemeltető: Coc Lorand-Adrian P.F.A., kereskedelmi neve: "Loriba"

CUI: 41299288 · Reg. F24/646/2019

Weboldal: sweeptrack.pro

---

## 1. Bevezetés

Ez az Adatvédelmi szabályzat elmagyarázza, hogyan gyűjti, használja, tárolja és védi az Ön adatait a SweepTrack Pro („Alkalmazás") és a sweeptrack.pro weboldal („Weboldal"). Elkötelezettek vagyunk az Ön adatainak védelme és az adatkezelési gyakorlatunk átláthatósága mellett.

Az Alkalmazás **adatvédelem-központú architektúrával** készült: az Ön elmentett keresési adatai — munkamenetek, találatok, kasszabejegyzések — helyben, az Ön eszközén tárolódnak, ezeket nem értékesítjük, és nem használjuk profilalkotásra. Bizonyos adatok kizárólag a 3.2., 3.3. és 3.5. szakaszban leírt, az Ön által kezdeményezett funkciók céljából hagyják el az eszközét: valós idejű API-funkciók, opcionális biztonsági mentés, opcionális diagnosztika, opcionális visszajelzés, valamint — ha Ön úgy dönt, hogy csoportot hoz létre vagy csatlakozik hozzá — az opcionális Live Group helymegosztás, amely a Radar funkció teljes célja. A Weboldal külön működik, és saját adatkezelési gyakorlattal rendelkezik, amelyet a 4. szakasz ismertet.

## 2. Adatkezelő

Az EU általános adatvédelmi rendelete (GDPR) és a román adatvédelmi törvény (190/2018. sz. törvény) értelmében az adatkezelő:

**Coc Lorand-Adrian P.F.A.** (kereskedelmi neve: Loriba)
CUI: 41299288 · Reg. F24/646/2019
E-mail: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)

## 3. Gyűjtött adatok (Android-alkalmazás)

### 3.1 Helyben, az Ön eszközén tárolt adatok

Az alábbi adatokat Ön hozza létre és **kizárólag az Ön eszközén** tárolódnak. Soha nem férünk hozzá ezekhez az adatokhoz, hacsak Ön kifejezetten meg nem osztja.

**Helymeghatározási és munkamenet-adatok:**

- GPS-koordináták (szélesség, hosszúság) az aktív nyomkövető munkamenetek során
- Sebesség, magasság, irány és pontossági értékek az eszköz érzékelőiből
- Munkamenet-metaadatok: név, dátum, kezdő-/befejezési idő, időtartam, távolság, címkék
- Útvonal-koordináták időbélyegekkel
- Helynevek (fordított geokódolással szerzett)

**Találati és felfedezési rekordok:**

- Találat típusa (Kincs, Arany, Érme, Relikvia, Ékszer, Hulladék, Besorolatlan/Gyors mentés)
- Találat helye (GPS-koordináták a rögzítés időpontjában)
- Opcionális metaadatok: név, jegyzetek, mélység, becsült érték, súly
- Médiamellékletek: fényképek, hangfelvételek és videófelvételek

**Engedélykassza adatai:**

- Helyszínek nevei és helyei
- Földtulajdonosok nevei és kapcsolattartási információi
- Engedélyszámok, kiállítási dátumok, lejárati dátumok
- Helyszín-határkoordináták (poligon)
- Digitális aláírások (SVG formátum)
- Egyéni címkék és jegyzetek

**Útpontok:** A felhasználó által elhelyezett térképjelölők — koordináták, név, kategória és opcionális jegyzetek.

**Egyéb helyi adatok:** Detektor-előbeállítások (az Ön által választott detektor, egy név és az Ön saját jegyzetei), térkép-rávetítések (az Ön által importált térképképek és azok illesztése), offline térképcsomagok (az Ön által letöltött térképcsempék), alkalmazási beállítások (téma, mértékegységek, nyelv, térképbeállítások) és a munkamenetekhez kapcsolódó időjárás-pillanatképek.

### 3.2 Ideiglenesen feldolgozott adatok (nem tárolt)

A következő adatokat valós idejű funkcionalitás céljából harmadik féltől származó API-kra küldjük, és **mi vagy ezek a szolgáltatások nem tároljuk a közvetlen kérésen túl**:

- Az Ön pozíciója három tizedesjegyre kerekítve (kb. 100 m) az Open-Meteo-hoz az időjárás-előrejelzéshez és a körülményindexhez
- Egy munkamenet útvonalának pontjai (pontos koordináták) az Open-Meteo magassági szolgáltatásához, kizárólag akkor, ha megnyitja az adott munkamenet magassági profilját
- Koordináták helynevekké való feloldása az Android platform geokódolóján keresztül (a legtöbb eszközön a Google Play Services biztosítja) fordított geokódolás céljából — egy munkamenet útvonalának közepe vagy egy mérés középpontja, hogy azt helynévvel lássuk el
- Az Ön által egy keresésbe beírt helynevek ugyanahhoz a platform-geokódolóhoz (Google), hogy megtaláljuk őket a térképen
- Árapály állomás azonosítók a NOAA-nak árapály-előrejelzésekhez (egyesült államokbeli tengerparti állomások); az állomások listája mindenféle helyadat nélkül töltődik le
- Térképcsempe-kérések (amelyek felfedik az Ön által megtekintett vagy letöltött térképterület hozzávetőleges helyét) a következőknek küldve: USGS The National Map, az Ön által az Egyesült Államokban letöltött offline térképcsomagokhoz; Esri/ArcGIS, az USA történelmi topográfiai térképrétegéhez és az Ön által készített engedélylevél műholdképéhez; valamint — a román történelmi „Régi térkép" rétegnél — egy általunk a Cloudflare-en üzemeltetett gyorsítótárazó proxy, amely a geo-spatial.org-ról (eHarta) tölti le a csempéket. A letöltött offline térképcsomagok az Ön eszközén tárolódnak. Az alapértelmezett Google térképalapot a 3.3. szakaszban szereplő Google Maps SDK fedi le

### 3.3 Harmadik fél szolgáltatásai által feldolgozott adatok

**Google Maps SDK:** Az eszköz helyét a Google Maps dolgozza fel a térkép megjelenítéséhez. Vonatkozik rá a [Google Adatvédelmi szabályzata](https://policies.google.com/privacy).

**Google Sign-In és Google Drive (opcionális):** Ha engedélyezi a Google Drive biztonsági mentését, a Google-fiókja e-mail-címét helyben tároljuk a hitelesített fiók azonosításához. A biztonsági mentési adatok az Ön saját Google Drive-fiókjába töltődnek fel. Nincs hozzáférésünk az Ön Google Drive-jához.

**RevenueCat (Pro-vásárlás):** A Google Play-en keresztül végrehajtott egyszeri Pro-vásárlásának ellenőrzéséhez és visszaállításához az Alkalmazás az Ön eszközének erre az alkalmazásra vonatkozó Android-azonosítójával azonosítja magát a RevenueCat felé, `device:` előtaggal. Az Alkalmazás ezt a SweepTrack Pro képernyőn **Támogatási azonosító** néven jeleníti meg (koppintson a másoláshoz), hogy megadhassa nekünk. Változatlan marad, ha újratelepíti az Alkalmazást vagy törli az adatait, és megváltozik, ha a telefont visszaállítják a gyári beállításokra. Nem az Ön neve, e-mail-címe vagy Google-fiókja. Ha a telefon nem ad Android-azonosítót, helyette a RevenueCat által véletlenszerűen generált azonosítót használjuk. Vonatkozik rá a [RevenueCat Adatvédelmi szabályzata](https://www.revenuecat.com/privacy).

**Az ingyenes munkamenetek havi száma (Firebase Realtime Database):** Amíg az ingyenes verziót használja, minden elindított munkamenet eggyel növeli az aktuális hónap számlálóját, amelyet a Firebase Realtime Database adatbázisunkban tárolunk ugyanazon Android-azonosító alatt. A számláló havonta egyetlen szám: nincs benne hely, időpont vagy tartalom. Ez tartja érvényben az ingyenes verzió havi munkamenet-korlátját, ha az Alkalmazás adatait törlik. Pro esetén semmi sem kerül rögzítésre. Az adatbázis eléréséhez az Alkalmazás Firebase Anonymous Authentication segítségével jelentkezik be (lásd a 3.5. szakaszt). Ha szeretné a számlálót töröltetni, írjon nekünk e-mailt a Támogatási azonosítójával.

**Firebase Analytics és Crashlytics (Opcionális — alapértelmezetten letiltva):** Két Google Firebase SDK be van építve az Alkalmazásba, de **mindkettő inaktív marad mindaddig, amíg Ön kifejezetten hozzá nem járul** — vagy az első indításkor megjelenő hozzájárulási kérdés, vagy a **Beállítások → Diagnosztika** menüpont segítségével. A hozzájárulás megadásáig egyetlen esemény sem kerül elküldésre, és nem töltődik fel összeomlási jelentés sem. A hozzájárulását bármikor visszavonhatja; a visszavonás a következő eseménytől lép hatályba. A hibakeresési buildek soha nem aktiválják a Crashlytics-et.

Aktiválás esetén:

- **A Firebase Analytics** kilenc aggregált eseménynevet naplóz nem-azonosító paraméterekkel: `session_started`, `session_ended`, `find_logged`, `paywall_shown`, `premium_purchased`, `feature_gated`, `share_card_generated`, `preset_added`, `overlay_saved`. Az események tartalma **soha** nem tartalmaz GPS-koordinátákat, címeket, találati neveket, fényképeket, hangfelvételeket, kasszaadatokat vagy más személyazonosításra alkalmas információkat — kizárólag számlálókat, időtartamokat, távolságokat, találati típust (csak a kategóriát) és funkciók azonosítóit. A `find_logged` esemény a típust durva kategóriaként jelenti (`valuable`, `find`, `trash`, `unsorted`, vagy `other` bármely fel nem ismert típus esetén) a konkrét találati típus helyett, így az aggregált irányítópult nem tudja kikövetkeztetni az egyes felhasználók által rögzített értékek megoszlását.
- **A Firebase Crashlytics** feltölti az összeomlási stack trace-eket az eszköz modelljével, az operációs rendszer verziójával és az alkalmazás verziójával együtt, hogy segítsen a hibák diagnosztizálásában. Mielőtt bármilyen összeomlás vagy nem-fatális hiba továbbításra kerülne a Crashlytics felé, az Alkalmazás **eltávolítja a koordináta-formájú részstringeket a kivételüzenetből** (pl. `lat=`/`lon=` minták, három vagy több tizedesjeggyel rendelkező előjeles tizedes számok), így a helyi változókban tárolt GPS-pozíciók nem szivároghatnak ki a hibajelentésen keresztül. A stack-keretek (osztály, metódus, sor) megőrződnek a csoportosításhoz; a futásidejű értékek nem. Egy folyamatszintű elkapott-kivétel kezelő ugyanezt a tisztítást alkalmazza az SDK által automatikusan elkapott fatális összeomlásokra is.

Mindkét szolgáltatásra a [Google Adatvédelmi szabályzata](https://policies.google.com/privacy) és a [Firebase adatvédelmi és biztonsági tájékoztatója](https://firebase.google.com/support/privacy) vonatkozik.

**Alkalmazáson belüli visszajelzés (opcionális):** Ha az Alkalmazás visszajelzési űrlapján keresztül küld visszajelzést, az Alkalmazás továbbítja az Ön által megadott információkat — az üzenetét, a kiválasztott kategóriát, valamint azt, hogy hibajelentésről vagy funkcióötletről van-e szó — az eszköze modelljével, az Android verziójával, az alkalmazás verziójával és a nyelvi beállításával együtt, valamint **kizárólag akkor, ha úgy dönt, hogy megadja, az e-mail-címét** egy általunk üzemeltetett Supabase Edge Functionnek, hogy elolvashassuk és válaszolhassunk. Semmi sem kerül elküldésre, hacsak Ön be nem küldi az űrlapot. A Supabase, Inc. adatfeldolgozónkként jár el (EU-régió). Vonatkozik rá a [Supabase Adatvédelmi szabályzata](https://supabase.com/privacy).

### 3.4 Adatok, amelyeket az Alkalmazás NEM gyűjt

- **Az Alkalmazás** nem gyűjti az Ön nevét vagy telefonszámát. Az általa használt azonosítók: a RevenueCat résznél leírt eszközazonosító (amely az ingyenes munkamenetek havi számának kulcsa is), a Radar háttérrendszer anonim Firebase-azonosítója, valamint egy e-mail-cím, de csak ha Ön megad egyet az alkalmazáson belüli visszajelzés beküldésekor (lásd a 3.3. és 3.5. szakaszt)
- **Az Alkalmazás** nem használ analitikát vagy hibajelentést, hacsak Ön kifejezetten hozzá nem járul (lásd a fenti Firebase szakaszt; alapértelmezetten letiltva, bármikor visszavonható a Beállítások → Diagnosztika menüpontban)
- **Az Alkalmazás** nem használ reklámkeretrendszereket vagy reklámazonosítókat
- **Az Alkalmazás** nem követi a használati mintákat vagy a funkciók használatát, kivéve az ingyenes verzióban elindított munkamenetek havi számát (3.3. szakasz) és – csak ha Ön hozzájárul – a fent felsorolt elemzési eseményeket
- **Az Alkalmazás** nem hoz létre felhasználói profilokat vagy viselkedési ujjlenyomatokat
- **Az Alkalmazás** nem értékesíti, nem béreli ki és nem cseréli ki az adatait, és csak ott osztja meg, ahol Ön kezdeményezi: a 3.2. szakaszban szereplő valós idejű API-hívások, az opcionális Google Drive biztonsági mentés, az opt-in Firebase diagnosztika, az opcionális Live Group helymegosztás (3.5. szakasz), valamint az Ön által beküldeni választott visszajelzés (3.3. szakasz)
- **Az Alkalmazás** nem üzemeltet olyan szervereket, amelyek tárolják az Ön elmentett keresési adatait (munkamenetek, találatok, kasszabejegyzések) — egyetlen kivétellel, amelyet Ön kontrollál: az opcionális Live Group funkció (3.5. szakasz), amely az Ön élő helyzetét megosztja egy Ön által létrehozott vagy megnyitott csoporttal, a Google Firebase Realtime Database-én keresztül, amíg Ön abban a csoportban van. A Live Group funkción kívül az egyetlen tartalom, amely egy általunk üzemeltetett szerverre eljut, az Ön által beküldeni választott visszajelzés (3.3. szakasz)

A Weboldal adatkezelési gyakorlatát külön a 4. szakasz ismerteti.

### 3.5 Live Group helymegosztás (opcionális — a Radar funkció)

A SweepTrack Pro tartalmazza a **Radart**, egy élő csoportos helymeghatározási funkciót, amely a kezdőtérkép RADAR gombjáról érhető el. Ez kikapcsolva marad, hacsak Ön nem **hoz létre csoportot vagy nem csatlakozik hozzá**. Egy csoport létrehozása (házigazdaként) Pro funkció; egy csoporthoz való csatlakozás ingyenes. Amíg Ön egy csoportban van, a következők kerülnek továbbításra a Google **Firebase Realtime Database**-ébe, és válnak valós időben láthatóvá ugyanazon csoport többi tagja számára:

- **Az Ön megjelenített neve** — egy Ön által választott név; nem kell a valódi nevének lennie.
- **Az Ön pontos helye** — GPS-szélesség és -hosszúság pontossággal és iránnyal, amely frissül, amíg Ön a csoportban van (kb. 30 másodpercenként, és néhány másodpercenként egy SOS során).
- **Az Ön állapota** — online, szüneteltetett vagy mozdulatlan, valamint hogy elindított-e **SOS**-t (beleértve az adott pillanatbeli helyét is).
- **Az Ön eszközének akkumulátorszintje, térképjelölőjének színe és ikonja**, valamint bármely Ön által megosztott **pin** (típusa — ásás, találat, találkozási pont vagy veszély — és egy opcionális név), Ön által küldött **gyorsüzenet** (előre megadott kifejezések, például „Úton vagyok") vagy Ön által beállított **bázispont**, mindegyik az Ön megjelenített nevével, a pinek és a bázis esetében pedig azok koordinátáival ellátva.

**Ki láthatja:** kizárólag a csoport tagjai. Bárki, aki rendelkezik a csoport csatlakozási kódjával vagy QR-kódjával, csatlakozhat és láthatja az élő térképet, ezért csak olyan emberekkel ossza meg a kódot, akikkel meg kívánja osztani a helyzetét. A hozzáférést szerveroldali biztonsági szabályok érvényesítik; egy személynek csatlakoznia kell a csoporthoz (ezáltal maga is láthatóvá válva), mielőtt olvashatná a pozíciókat.

**Hitelesítés:** a csoport háttérrendszere a **Firebase Anonymous Authentication**-t használja — egy véletlenszerű azonosítót az Ön alkalmazástelepítéséhez, amely nem kapcsolódik az Ön nevéhez, e-mail-címéhez, telefonszámához vagy Google-fiókjához.

**Meddig őrizzük:** a csoport helymeghatározási adatai átmenetiek. Egy csoport a létrehozása után 12 órával **lejár**, ezt követően nem fogad több pozíciót, és nem lehet többé csatlakozni hozzá. Egy csoportból való kilépés azonnal törli az Ön tagsági bejegyzését, és a csoport törlődik, amikor az utolsó tagja kilép. Ha egy csoportot úgy hagynak magára, hogy senki sem lép ki, a lejárat előtt megosztott utolsó pozíciók a lejárt csoportban maradnak tárolva, amíg az törlődik. Nem őrzünk hosszú távú előzményt az Ön mozgásairól a szervereinken, és Ön bármikor kérheti a törlést (18. szakasz).

Az önálló, ingyenes kísérőalkalmazásnak saját, részletesebb tájékoztatója van a [SweepTrack Radar Adatvédelmi szabályzatában](https://sweeptrack.pro/privacy-radar).

## 4. A Weboldal adatkezelési gyakorlata (sweeptrack.pro)

Ez a szakasz a sweeptrack.pro weboldalunkra specifikus adatkezelési gyakorlatot ismerteti. A 3. és 5–18. szakaszban leírt Android-alkalmazás függetlenül működik, és nem osztozik infrastruktúrán a Weboldallal.

### 4.1 E-mail-cím gyűjtése a várólistához

Amikor elküldi az e-mail-címét a Weboldalon található jelentkezési űrlapon keresztül, a következőket gyűjtjük:

- **E-mail-cím**, amelyet megad
- **Időbélyeg** a regisztrációhoz
- **IP-cím** (átmeneti) — sebességkorlátozáshoz használjuk; a kérés időtartamán túl nem tároljuk

**Cél:** Értesíteni Önt, amikor a SweepTrack Pro elindul a Google Play-en, és alkalmanként frissítéseket küldeni a termékről. Nem fogjuk az Ön e-mail-címét más célokra felhasználni, nem osztjuk meg, és nem adjuk el.

**Jogalap (GDPR):** Hozzájárulás (6. cikk (1) bekezdés a) pont) — megadva az űrlap elküldésekor.

**Tárolás:** Az e-mail-címeket az EU-ban (Írország régió) tárolt Supabase Postgres adatbázisban tároljuk. A Supabase, Inc. adatfeldolgozóként jár el a standard adatfeldolgozási megállapodásuk alapján.

**E-mail kézbesítés:** A kimenő e-maileket a Resend, Inc. (EU-régió, Írország) küldi, amely az e-mail-szolgáltatási adatfeldolgozónkként jár el a standard adatfeldolgozási megállapodásuk alapján.

**Megőrzés:** Amíg le nem iratkozik, vagy 12 hónappal a SweepTrack Pro Google Play-en történő nyilvános bevezetése után, amelyik előbb bekövetkezik.

**Leiratkozás:** Válaszoljon „remove" üzenettel bármely általunk küldött e-mailre, vagy használja az e-mail-kliense által megjelenített List-Unsubscribe linket (a Gmail és az Outlook a Feladó cím mellett jeleníti meg).

**Az Ön jogai:** Hozzáférés, helyesbítés, törlés, korlátozás, hordozhatóság és a hozzájárulás visszavonásának joga. Küldjön e-mailt a [support@sweeptrack.pro](mailto:support@sweeptrack.pro) címre bármely jog gyakorlásához.

### 4.2 Weboldal-elemzés

A Weboldal a következőket használja:

- **Vercel Analytics** — adatvédelmet tiszteletben tartó elemzések, amelyek nem használnak cookie-kat, és nem tárolnak egyedi IP-címeket. Csak az aggregált oldalmegtekintéseket mérik.
- **Vercel Speed Insights** — Core Web Vitals mérés (oldal betöltési ideje, elrendezési eltolódás, interakciós késleltetések) aggregált alapon.

Mindkét eszközt a Vercel Inc. üzemelteti, és a [Vercel Adatvédelmi szabályzata](https://vercel.com/legal/privacy-policy) vonatkozik rájuk. Nem gyűjtenek személyazonosításra alkalmas információkat, és nem hoznak létre felhasználói profilokat.

### 4.3 Cookie-k

A Weboldal nem állít be elsődleges fél cookie-kat követéshez, hirdetéshez vagy profilozáshoz. A Vercel Analytics tervezésénél fogva cookie-mentes. Egy nyelvi preferencia, ha módosítja, a böngészőjének `localStorage`-jában tárolódik (nem cookie), és csak a saját böngészője olvashatja.

### 4.4 Tárhelyszolgáltatás és szerverlogok

A Weboldalt a Vercel Inc. üzemelteti. A Vercel automatikusan naplózhatja a standard kérési metaadatokat (IP-cím, user agent, kérési útvonal, időbélyeg) működési, teljesítmény- és biztonsági célokból. Ezeket a naplókat a Vercel standard szabályzatai szerint őrzik, és nem használjuk őket egyének nyomon követésére vagy profilozására.

### 4.5 Az Ön jogai a Weboldal-adatok tekintetében

Ugyanazok a GDPR, UK GDPR, ausztrál, kanadai, CCPA, LGPD és NZ Privacy Act jogok, amelyeket a 10. szakasz ismertet, egyformán vonatkoznak a Weboldal által gyűjtött adataira. Bármely jog gyakorlásához a várólista e-mail-címével kapcsolatban vegye fel a kapcsolatot a [support@sweeptrack.pro](mailto:support@sweeptrack.pro) címen. 30 napon belül válaszolunk.

## 5. Az adatkezelés jogalapja (GDPR)

- **GPS-/munkamenet-adatok, találati rekordok, kasszabejegyzések:** Hozzájárulás (6. cikk (1) bekezdés a) pont) — Ön aktívan kezdeményezi ezeket a műveleteket
- **API-hívások (időjárás, geokódolás, térképcsempék):** Jogos érdek (6. cikk (1) bekezdés f) pont) — szükséges az alapfunkciókhoz
- **Google Drive biztonsági mentés:** Hozzájárulás (6. cikk (1) bekezdés a) pont) — kifejezetten engedélyezi és hitelesíti
- **A Pro-vásárlás ellenőrzése:** Szerződés teljesítése (6. cikk (1) bekezdés b) pont) — szükséges azon funkciók biztosításához, amelyekért Ön fizetett
- **Firebase Analytics és Crashlytics (opcionális):** Hozzájárulás (6. cikk (1) bekezdés a) pont) — az első indításkor megjelenő kérdésen vagy a Beállításokon keresztül aktiválva, bármikor visszavonható
- **Live Group helymegosztás (opcionális):** Hozzájárulás (6. cikk (1) bekezdés a) pont) — Ön aktívan létrehoz egy csoportot vagy csatlakozik hozzá, a megosztás aktív állapota alatt előtérben megjelenő értesítéssel; a hozzájárulás a csoportból való kilépéssel vagy a funkció bezárásával vonható vissza
- **Alkalmazáson belüli visszajelzés (opcionális):** Hozzájárulás (6. cikk (1) bekezdés a) pont) — csak akkor kerül elküldésre, ha Ön beküldi a visszajelzési űrlapot
- **Várólista e-mail (Weboldal):** Hozzájárulás (6. cikk (1) bekezdés a) pont) — lásd a 4.1. szakaszt

Hozzájárulását bármikor visszavonhatja a vonatkozó tevékenység leállításával, az Alkalmazás eltávolításával vagy a Weboldal e-mailjeinek lemondásával.

## 6. Hogyan használjuk az adatait

Az Alkalmazás szinte minden adatfeldolgozása **az Ön eszközén helyben** történik. Az Alkalmazás adatait az Alkalmazás funkcióinak biztosításához használjuk: térkép megjelenítése, munkamenet-nyomkövetés, találatok rögzítése, engedélykezelés, időjárási/árapály adatok, exportok, biztonsági mentés és a Pro-vásárlás ellenőrzése. Az adatok kizárólag a 3.2. és 3.3. szakaszban leírt, az Ön által kezdeményezett funkciók céljából hagyják el az eszközét (valós idejű API-k, opcionális biztonsági mentés, opcionális diagnosztika, opcionális visszajelzés).

A Weboldal adatait (az Ön várólista e-mail-címét) csak a 4. szakaszban leírt indítási és bevezetés előtti kommunikációk küldéséhez használjuk.

## 7. Adattárolás és biztonság

**Az Alkalmazás adatai:**

- A munkamenet- és találati adatokat Room (SQLite) adatbázisban tároljuk az Ön eszközén, az Alkalmazás elszigetelt, privát tárhelyén — az Android alkalmazás-elszigetelési modellje és az eszköz nyugalmi állapotú felhasználói adatainak titkosítása védi
- A támogatott eszközökön az érzékeny beállítások és az Engedélykassza adatai az Android EncryptedSharedPreferences-ét használják (AES-256), amelyet az Android Keystore támogat. Ha a Keystore vagy az EncryptedSharedPreferences nem érhető el egy eszközön, az Alkalmazás az alkalmazás-privát (elszigetelt) tárhelyre vált vissza, és tartós, alkalmazáson belüli figyelmeztetést jelenít meg arról, hogy ezek az adatok az adott eszközön nincsenek külön titkosítva
- A médiafájlokat az Alkalmazás privát belső tárhelyén tároljuk, más alkalmazások számára hozzáférhetetlenül
- Az Android felhőalapú biztonsági mentése **letiltva** (`android:allowBackup="false"`), hogy megelőzze a nem szándékos adatközzétételt
- A Google Drive biztonsági mentések HTTPS/TLS protokollon keresztül kerülnek továbbításra, és kizárólag az Ön saját fiókjában tárolódnak. Egy biztonsági mentést opcionálisan jelszóval védhet, amely feltöltés előtt az Ön eszközén titkosítja az archívumot (AES-256-GCM), így az a jelszó nélkül nem olvasható
- Az Ön által beküldött opcionális, alkalmazáson belüli visszajelzés HTTPS/TLS protokollon keresztül kerül továbbításra egy Supabase Edge Functionhez (EU-régió)

Az Alkalmazás esetében nem üzemeltetünk olyan szervereket, amelyek tárolják az Ön elmentett keresési adatait. Az egyetlen kivétel az opcionális Live Group funkció (3.5. szakasz), amely átmeneti, automatikusan lejáró csoport helymeghatározási adatokat tárol a Google Firebase-ében, amíg Ön egy csoportban van.

**A Weboldal adatai:** A várólista e-mailek az EU-ban (Írország) tárolt Supabase Postgres adatbázisban tárolódnak. A kapcsolatok titkosítottak (TLS). A hozzáférés kizárólag adminisztrációs célokra korlátozott. A kimenő e-mail a Resend-en (EU, Írország) keresztül kerül elküldésre TLS-en keresztül. Lásd a 4. szakaszt.

## 8. Adatmegőrzés

**Az Alkalmazás adatai:** A helyi adatokat addig őrizzük meg, amíg Ön úgy nem dönt, hogy törli őket. Egyes elemeket törölhet az Alkalmazáson belül, törölheti az összes adatot az Android-beállításokon keresztül, vagy eltávolíthatja az Alkalmazást. A Google Drive biztonsági mentések addig maradnak fenn, amíg manuálisan nem törli őket a fiókjából.

**A Weboldal adatai:** A várólista e-mailek addig maradnak meg, amíg le nem iratkozik, vagy 12 hónappal a nyilvános bevezetés után, amelyik előbb bekövetkezik. Ezt követően a címeket törlik a Supabase adatbázisból.

## 9. Adatmegosztás és nyilvánosságra hozatal

Nem értékesítjük, nem béreljük ki és nem cseréljük ki az Ön személyes adatait. Választhatja az Alkalmazás adatainak megosztását exportokon keresztül (GPX, KML, CSV, JSON), munkamenet-megosztási kártyákon, a Google Drive biztonsági mentésén, vagy egy Radar-csoportban történő élő helymegosztáson keresztül (3.5. szakasz) — mindegyiket a felhasználó kezdeményezi. Ha alkalmazáson belüli visszajelzést küld be, azt a nevünkben a Supabase dolgozza fel (lásd a 3.3. szakaszt). A Weboldal várólista adatait csak a megnevezett adatfeldolgozóink (Supabase, Resend) dolgozzák fel a 4. szakaszban leírt célokra.

## 10. Az Ön jogai (GDPR és nemzetközi)

### GDPR jogok (EU/EGT-lakosok)

- **Hozzáférés** — az Alkalmazás adatai teljes mértékben hozzáférhetők az eszközén; a Weboldal adatainak esetében küldjön e-mailt a [support@sweeptrack.pro](mailto:support@sweeptrack.pro) címre
- **Helyesbítés** — közvetlenül az Alkalmazásban szerkesztheti az összes bejegyzést, vagy küldjön nekünk e-mailt a Weboldal adatainak javításához
- **Törlés** — az alkalmazáson belüli törléssel vagy eltávolítással; a Weboldal adatainak esetében iratkozzon le, vagy küldjön nekünk e-mailt
- **Korlátozás** — vezérelheti az összes feldolgozást a funkciók indításával/leállításával
- **Adathordozhatóság** — exportálja az Alkalmazás adatait GPX, KML, CSV, JSON formátumban
- **Tiltakozás** — bármely funkciót bármikor leállíthat
- **Hozzájárulás visszavonása** — bármikor, anélkül, hogy a korábbi feldolgozást érintené

### Egyesült Királyság (UK GDPR)

A UK GDPR és a 2018-as Adatvédelmi törvény szerinti jogai egyenértékűek a fenti GDPR jogokkal. Kapcsolatba léphet az [ICO-val](https://ico.org.uk).

### Ausztrália (Privacy Act 1988)

Az Australian Privacy Principles (APP) szerinti jogai vannak, beleértve a hozzáférést és a helyesbítést. Kapcsolatba léphet az [OAIC-val](https://www.oaic.gov.au).

### Kanada (PIPEDA)

A PIPEDA és az alkalmazandó tartományi adatvédelmi jogszabályok szerinti jogai vannak, beleértve a hozzáférést, a helyesbítést és a hozzájárulás visszavonását. Kapcsolatba léphet [Kanada Adatvédelmi Biztosának Hivatalával](https://www.priv.gc.ca).

### Kaliforniai lakosok (CCPA/CPRA)

**Nem** értékesítünk vagy osztunk meg semmilyen személyes információt. Nem használjuk az adatokat kontextusközi viselkedési reklámozásra. Joga van tudni, törölni, korlátozni az érzékeny adatok felhasználását és a megkülönböztetésmentességhez.

### Brazil lakosok (LGPD)

Egyenértékű jogok érvényesek a Lei Geral de Proteção de Dados szerint. Kapcsolatba léphet az [ANPD-vel](https://www.gov.br/anpd).

### Új-Zéland (Privacy Act 2020)

A Privacy Act 2020 szerinti jogai vannak, beleértve a hozzáférést és a helyesbítést. Kapcsolatba léphet az [NZ Adatvédelmi Biztossal](https://www.privacy.org.nz).

### Egyéb joghatóságok

Tartózkodási helyétől függetlenül teljes körű ellenőrzéssel rendelkezik adatai felett. Ahol a helyi törvény olyan további adatvédelmi jogokat biztosít, amelyekről szerződéssel nem lehet lemondani, ezek a jogok érvényesek.

## 11. Gyermekek adatvédelme

Sem az Alkalmazás, sem a Weboldal nem 18 év alatti gyermekek számára készült. Az Alkalmazás célzott felhasználója egy felnőtt fémkeresőző; számos funkció (engedély-széf, földtulajdonosi megállapodások, digitális aláírások, vásárlások) a legtöbb joghatóságban felnőtt jogi státuszt igényel. Tudatosan nem gyűjtünk személyes adatokat 18 év alatti gyermekektől. Ha úgy gondolja, hogy egy gyermek használta az Alkalmazást vagy a Weboldalt, törölheti annak adatait az Alkalmazás adatainak törlésével, eltávolításával vagy a várólistáról való leiratkozással.

## 12. Engedélyek magyarázata (Alkalmazás)

- **ACCESS_FINE_LOCATION** — GPS a munkamenetek alatti útvonal-nyomkövetéshez, valamint, amíg Ön egy Radar-csoportban van, a pozíciója megosztásához az adott csoporttal
- **ACCESS_COARSE_LOCATION** — hozzávetőleges helymeghatározás tartalékként, amikor a pontos GPS nem érhető el
- **FOREGROUND_SERVICE / FOREGROUND_SERVICE_LOCATION** — a GPS-nyomkövetőt előtérben futó szolgáltatásként tartja működésben, hogy a nyomkövetés (és a Radar-megosztás, amíg Ön egy csoportban van) kikapcsolt képernyővel is folytatódjon
- **CAMERA** — fotók és videók készítése a találatok rögzítéséhez, valamint egy Radar-csoport QR-kódjának beolvasása
- **RECORD_AUDIO** — hangjegyzetek rögzítése a találatokhoz
- **READ/WRITE_CALENDAR** — a kassza engedélyeinek lejárati emlékeztetőit írja az eszköz helyi naptárába. Ha az Android-eszközén engedélyezte a felhőalapú naptárszinkronizálást (például Google Calendar-szinkronizálást), ezek az emlékeztetők a naptár többi részével együtt szinkronizálódnak a fiókjába — ezt a szinkronizálást az Android-beállítások vezérlik, nem pedig az Alkalmazás
- **INTERNET** — időjárás, geokódolás, árapályok, térképek és offline térképletöltések, a Pro-vásárlás, Radar, Google Drive biztonsági mentés, valamint opcionális diagnosztika és visszajelzés
- **ACCESS_NETWORK_STATE** — az offline állapot észlelése, mielőtt hálózati kéréseket indítana
- **REQUEST_IGNORE_BATTERY_OPTIMIZATIONS** — arra kéri az Androidot, hogy ne állítsa le a GPS-nyomkövetőt a hosszú munkamenetek során, illetve a Radar-megosztást kikapcsolt képernyő mellett. Az Android saját kérdést jelenít meg, amelyet Ön elutasíthat
- **POST_NOTIFICATIONS** — a GPS-nyomkövetési értesítés és a perimeter-őrség riasztásai
- **VIBRATE** — perimeter-őrség határriasztásai és az Alkalmazás érintésre adott rezgő visszajelzése
- **com.android.vending.BILLING** — az egyszeri Pro-vásárlás a Google Play-en keresztül
- **WAKE_LOCK** — az Alkalmazás által használt könyvtárak deklarálják (Google Play Services, Firebase, az Android háttérfeladat-ütemezője) rövid háttérfeladatok befejezéséhez
- **USE_BIOMETRIC / USE_FINGERPRINT** — az Alkalmazásban található egyik könyvtár deklarálja; maga az Alkalmazás soha nem kéri az Ön ujjlenyomatát vagy arcát
- **ACCESS_ADSERVICES_ATTRIBUTION** — a Google Firebase Analytics könyvtára deklarálja; az Alkalmazás nem jelenít meg hirdetéseket, és a hirdetésazonosító-engedély (AD_ID) el van távolítva az Alkalmazásból
- **Install referrer (BIND_GET_INSTALL_REFERRER_SERVICE)** és **READ_GSERVICES** — az Alkalmazás által használt Google-könyvtárak deklarálják (Firebase, Google Play Services)

Bármely engedélyt bármikor visszavonhatja az Android-beállításokon keresztül.

## 13. Cookie-k és nyomon követés

**Az Alkalmazás** nem használ cookie-kat, web beacon-okat, pixel címkéket, eszköz-ujjlenyomatozást vagy bármely más nyomon követési technológiát. **A Weboldal** nem állít be elsődleges fél cookie-kat; lásd a 4.3. szakaszt a Weboldal cookie-ira vonatkozó teljes közzétételért.

## 14. Nemzetközi adattovábbítások

**Az Alkalmazás adatai:** Mivel az összes keresési adatot helyben tároljuk az eszközén, az ellenőrzésünk alatt nem történik nemzetközi adattovábbítás. A harmadik felekhez intézett API-hívások (3.2. szakasz), az opcionális Google Drive biztonsági mentés, az opcionális Firebase diagnosztika, az opcionális Live Group helymegosztás (3.5. szakasz, a Google Firebase-én keresztül) és az opcionális visszajelzés feldolgozhatók azokban a joghatóságokban, ahol ezek a szolgáltatások működnek.

**A Weboldal adatai:** A várólista e-mailek az EU-ban (Írország) tárolódnak a Supabase által, és a Resend (EU, Írország) dolgozza fel. Ha az EU-n kívülről éri el a Weboldalt, az e-mail-címét feldolgozás céljából az EU-ba továbbítjuk.

## 15. Adatvédelmi incidens értesítése

**Alkalmazás:** Az Ön elmentett keresési adatai az eszközén tárolódnak, nem az általunk üzemeltetett szervereken, így azokat nem teszi ki egy, az infrastruktúránkat érintő incidens. Az egyetlen kivétel az opcionális Live Group funkció (3.5. szakasz): amíg Ön egy csoportban van, az élő helyzete átmenetileg a Google Firebase-ében tárolódik, amelyet szerveroldali szabályok az adott csoport tagjaira korlátoznak. Ha tudomásunkra jut egy sebezhetőség az Alkalmazásban, frissítést adunk ki, és értesítjük a felhasználókat az Alkalmazáson vagy a weboldalon keresztül. Az Ön által beküldött opcionális visszajelzést adatfeldolgozónk, a Supabase tárolja, saját incidens-értesítési protokolljai szerint.

**Weboldal:** Adatfeldolgozóink (Supabase, Resend) saját incidens-értesítési protokollokat tartanak fenn. Az Ön várólista e-mail-címét érintő incidens valószínűtlen esetén Önt és az illetékes felügyeleti hatóságot (ANSPDCP) a GDPR követelményeinek megfelelően 72 órán belül értesítjük.

## 16. A jelen szabályzat módosításai

Frissíthetjük ezt az Adatvédelmi szabályzatot a funkcionalitás vagy az alkalmazandó jogszabályok változásainak tükrözésére. Az „Utolsó frissítés" dátum felülvizsgálatra kerül. A lényeges változásokról az Alkalmazáson vagy a weboldalon keresztül értesítjük.

## 17. Harmadik felek adatvédelmi szabályzatai

- [Google (Maps, Drive, Sign-In, platform geokódoló)](https://policies.google.com/privacy)
- [Firebase (Analytics és Crashlytics — csak opt-in)](https://firebase.google.com/support/privacy)
- [RevenueCat](https://www.revenuecat.com/privacy)
- [Open-Meteo](https://open-meteo.com/en/terms)
- [USGS The National Map](https://www.usgs.gov/privacy-policies) (offline térképletöltések az Egyesült Államokban)
- [Esri/ArcGIS](https://www.esri.com/en-us/privacy/overview)
- [eHarta / geo-spatial.org](https://www.geo-spatial.org)
- [Cloudflare](https://www.cloudflare.com/privacypolicy/) (történelmi térkép csempeproxy)
- [NOAA](https://www.noaa.gov/privacy-policy)
- [Vercel](https://vercel.com/legal/privacy-policy) (Weboldal-tárhelyszolgáltatás + elemzés)
- [Supabase](https://supabase.com/privacy) (Weboldal-adatbázis + alkalmazáson belüli visszajelzés)
- [Resend](https://resend.com/legal/privacy-policy) (Weboldal-e-mail)

## 18. Kapcsolatfelvétel

**Coc Lorand-Adrian P.F.A.** (kereskedelmi neve: Loriba)
CUI: 41299288 · Reg. F24/646/2019
E-mail: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)
Weboldal: [https://sweeptrack.pro](https://sweeptrack.pro)

A GDPR-rel kapcsolatos megkeresések esetén kapcsolatba léphet az ANSPDCP-vel (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal) a [dataprotection.ro](https://www.dataprotection.ro) címen.

---

Ez az Adatvédelmi szabályzat 2026. május 12-én lép hatályba, és a SweepTrack Pro minden verziójára vonatkozik.
