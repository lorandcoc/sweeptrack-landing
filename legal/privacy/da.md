# Privatlivspolitik

**SweepTrack Pro** — GPS-sporingsapplikation til metaldetektering

Ikrafttrædelsesdato: 12. maj 2026 · Sidst opdateret: 15. november 2026

Drives af: Coc Lorand-Adrian P.F.A., der handler som "Loriba"

CUI: 41299288 · Reg. F24/646/2019

Website: sweeptrack.pro

---

## 1. Introduktion

Denne privatlivspolitik forklarer, hvordan SweepTrack Pro ("Appen") og websitet sweeptrack.pro ("Websitet") indsamler, bruger, gemmer og beskytter dine oplysninger. Vi er forpligtede til at beskytte dit privatliv og sikre gennemsigtighed omkring vores datapraksis.

Appen er designet med en **arkitektur, hvor privatlivet kommer først**: Dine gemte detekteringsdata — sessioner, fund, boksindgange — gemmes lokalt på din enhed, vi sælger dem ikke, og vi bruger dem ikke til at profilere dig. Nogle data forlader kun din enhed til de brugerinitierede funktioner, der er beskrevet i Afsnit 3.2, 3.3 og 3.5: realtids-API-funktioner, valgfri sikkerhedskopiering, valgfri diagnostik, valgfri feedback og — hvis du vælger at oprette eller deltage i en gruppe — den valgfrie deling af live-placering i en gruppe, som er hele formålet med Radar-funktionen. Websitet drives separat og har sin egen datapraksis, beskrevet i Afsnit 4.

## 2. Dataansvarlig

I forbindelse med EU's generelle forordning om databeskyttelse (GDPR) og den rumænske databeskyttelseslov (lov 190/2018) er den dataansvarlige:

**Coc Lorand-Adrian P.F.A.** (der handler som Loriba)  
CUI: 41299288 · Reg. F24/646/2019  
E-mail: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)

## 3. Data vi indsamler (Android-app)

### 3.1 Data, der gemmes lokalt på din enhed

Følgende data oprettes af dig og gemmes **udelukkende på din enhed**. Vi har aldrig adgang til disse data, medmindre du udtrykkeligt deler dem.

**Lokations- og sessionsdata:**

- GPS-koordinater (breddegrad, længdegrad) under aktive sporingssessioner
- Hastighed, højde, kurs og nøjagtighedsværdier fra enhedens sensorer
- Sessionsmetadata: navn, dato, start-/sluttid, varighed, distance, tags
- Rutekoordinater med tidsstempler
- Stednavne (opnået via omvendt geokodning)

**Fund- og opdagelsesregistreringer:**

- Type af fund (Skat, Guld, Mønt, Relikvie, Smykke, Affald, Usorteret/Hurtig placering)
- Fundsted (GPS-koordinater på registreringstidspunktet)
- Valgfri metadata: navn, noter, dybde, anslået værdi, vægt
- Mediefiler: fotografier, lydoptagelser og videooptagelser

**Data fra tilladelsesboksen:**

- Stedsnavne og -placeringer
- Grundejeres navne og kontaktoplysninger
- Tilladelsesnumre, udstedelsesdatoer, udløbsdatoer
- Stedgrænsekoordinater (polygon)
- Digitale signaturer (SVG-format)
- Brugerdefinerede tags og noter

**Vejpunkter:** Brugerplacerede kortmarkører — koordinater, navn, kategori og valgfri noter.

**Andre lokale data:** Detektor-forudindstillinger (den detektor, du har valgt, et navn og dine egne noter), kortoverlays (kortbilleder, du importerer, og hvordan du har justeret dem), offline-kortpakker (kortfliser, du har downloadet), app-præferencer (tema, enheder, sprog, kortindstillinger) og vejr-øjebliksbilleder knyttet til sessioner.

### 3.2 Data, der behandles midlertidigt (gemmes ikke)

Følgende data sendes til tredjeparts API'er for realtidsfunktionalitet og **gemmes ikke af os eller af disse tjenester ud over den umiddelbare anmodning**:

- Din position, afrundet til tre decimaler (cirka 100 m), sendt til Open-Meteo for vejrudsigten og forholdsindekset
- Punkterne i en sessions rute (præcise koordinater) sendt til Open-Meteos højdetjeneste, kun når du åbner sessionens højdeprofil
- Koordinater omdannet til stednavne via Androids platforms-geokoder (leveret af Google Play Services på de fleste enheder) til omvendt geokodning — midten af en sessions rute eller centrum af en måling, bruges til at mærke den med et stednavn
- Stednavne, du skriver i en søgning, sendt til den samme platforms-geokoder (Google) for at finde dem på kortet
- Tidevands-station-ID'er sendt til NOAA for tidevandsudsigter (amerikanske kyststationer); listen over stationer downloades uden nogen placering
- Kortfliseanmodninger (som afslører det omtrentlige område af kortet, du ser på eller downloader) sendt til: USGS The National Map, for de offline-kortpakker, du downloader i USA; Esri/ArcGIS, for det amerikanske historiske topografiske kortlag og for satellitbilledet på et tilladelsesbrev, du genererer; og — for det rumænske historiske "Gammelt kort"-overlay — en caching-proxy, vi driver på Cloudflare, der henter fliser fra geo-spatial.org (eHarta). Downloadede offline-kortpakker gemmes på din enhed. Standard Google-kortbaggrunden er dækket under Google Maps SDK i Afsnit 3.3

### 3.3 Data behandlet af tredjepartstjenester

**Google Maps SDK:** Din enheds placering behandles af Google Maps til kortvisning. Underlagt [Googles privatlivspolitik](https://policies.google.com/privacy).

**Google Sign-In og Google Drive (valgfrit):** Hvis du aktiverer Google Drive-sikkerhedskopiering, gemmes din Google-kontos e-mailadresse lokalt for at identificere den autentificerede konto. Sikkerhedskopieringsdata uploades til din egen Google Drive-konto. Vi har ikke adgang til din Google Drive.

**RevenueCat (Pro-køb):** For at verificere og gendanne dit engangskøb af Pro foretaget via Google Play identificerer Appen sig over for RevenueCat med din enheds Android-id for denne app, med præfikset `device:`. Appen viser det på SweepTrack Pro-skærmen som **Support-id** (tryk for at kopiere), så du kan oplyse det til os. Det forbliver det samme, når du geninstallerer Appen eller rydder dens data, og ændres, når telefonen nulstilles til fabriksindstillingerne. Det er ikke dit navn, din e-mailadresse eller din Google-konto. Hvis telefonen ikke stiller et Android-id til rådighed, bruges i stedet et tilfældigt id genereret af RevenueCat. Underlagt [RevenueCats privatlivspolitik](https://www.revenuecat.com/privacy).

**Månedlig optælling af gratis sessioner (Firebase Realtime Database):** Så længe du bruger den gratis version, lægger hver session, du starter, én til en tæller for den aktuelle måned, som opbevares i vores Firebase Realtime Database under det samme Android-id. Tælleren er ét tal pr. måned: ingen placering, ingen tidspunkter, intet indhold. Den holder den gratis versions månedlige sessionsgrænse på plads, når Appens data ryddes. Med Pro skrives der intet. For at nå databasen logger Appen ind med Firebase Anonymous Authentication (se Afsnit 3.5). Hvis du vil have tælleren slettet, så send os en e-mail med dit Support-id.

**Firebase Analytics og Crashlytics (Valgfrit — deaktiveret som standard):** To Google Firebase-SDK'er er integreret i Appen, men **begge forbliver inaktive, indtil du udtrykkeligt giver samtykke** — enten via samtykkeprompten ved første opstart eller i **Indstillinger → Diagnostik**. Indtil du giver samtykke, sendes der ingen hændelser, og der uploades ingen nedbrudsrapporter. Du kan til enhver tid tilbagekalde samtykket; tilbagekaldelsen træder i kraft fra næste hændelse. Debug-builds aktiverer aldrig Crashlytics.

Når de er aktiveret:

- **Firebase Analytics** logger ni aggregerede hændelsesnavne med ikke-identificerende parametre: `session_started`, `session_ended`, `find_logged`, `paywall_shown`, `premium_purchased`, `feature_gated`, `share_card_generated`, `preset_added`, `overlay_saved`. Hændelsernes indhold indeholder **aldrig** GPS-koordinater, adresser, fundnavne, fotos, lydoptagelser, boksdata eller andre personligt identificerbare oplysninger — kun tællere, varigheder, afstande, fundtype (kun kategorien) og funktionsidentifikatorer. Hændelsen `find_logged` rapporterer typen som en grov kategori (`valuable`, `find`, `trash`, `unsorted` eller `other` for enhver ukendt type) frem for den specifikke fundtype, så det aggregerede dashboard ikke kan udlede fordelingen af værdigenstande, en individuel bruger registrerer.
- **Firebase Crashlytics** uploader stack-spor fra nedbrud sammen med enhedsmodel, operativsystemets version og appens version for at hjælpe os med at diagnosticere fejl. Før et nedbrud eller en ikke-fatal fejl videresendes til Crashlytics, **fjerner Appen koordinatformede delstrenge fra undtagelsesbeskeden** (f.eks. `lat=`/`lon=`-mønstre, fortegnsbestemte decimaltal med tre eller flere decimaler), så GPS-positioner gemt i lokale variable ikke kan lække via fejlrapportering. Stack-rammer (klasse, metode, linje) bevares til gruppering; runtime-værdier ikke. En procesbred handler for ufangede undtagelser anvender den samme scrubning på fatale nedbrud, der opfanges automatisk af SDK'et.

Begge tjenester er underlagt [Googles privatlivspolitik](https://policies.google.com/privacy) og [Firebases privatlivs- og sikkerhedsoplysninger](https://firebase.google.com/support/privacy).

**Feedback i appen (valgfrit):** Hvis du sender feedback via Appens feedbackformular, overfører Appen de oplysninger, du indtaster — din besked, den valgte kategori og hvorvidt det er en fejlrapport eller en funktionsidé — sammen med din enhedsmodel, Android-version, appens version og sprog, og **kun hvis du vælger at angive den, din e-mailadresse**, til en Supabase Edge Function, vi driver, så vi kan læse og besvare den. Der sendes intet, medmindre du indsender formularen. Supabase, Inc. fungerer som vores databehandler (EU-regionen). Underlagt [Supabases privatlivspolitik](https://supabase.com/privacy).

### 3.4 Data, som Appen IKKE indsamler

- **Appen** indsamler ikke dit navn eller telefonnummer. De identifikatorer, den bruger, er det enheds-id, der er beskrevet under RevenueCat (som også er nøglen til den månedlige optælling af gratis sessioner), det anonyme Firebase-id for Radar-backend'en og en e-mailadresse, kun hvis du indtaster en, når du indsender feedback i appen (se Afsnit 3.3 og 3.5)
- **Appen** bruger ikke analyse eller fejlrapportering, medmindre du udtrykkeligt giver samtykke (se Firebase-afsnittet ovenfor; deaktiveret som standard og kan til enhver tid tilbagekaldes i Indstillinger → Diagnostik)
- **Appen** bruger ikke annonceframeworks eller reklame-identifikatorer
- **Appen** sporer ikke brugsmønstre eller funktionsanvendelse, bortset fra det månedlige antal sessioner startet i den gratis version (Afsnit 3.3) og, kun hvis du giver samtykke, de analysehændelser, der er nævnt ovenfor
- **Appen** opretter ikke brugerprofiler eller adfærdsmæssige fingeraftryk
- **Appen** sælger, udlejer eller bytter ikke dine data og deler dem kun, hvor du selv iværksætter det: realtids-API-opkaldene i Afsnit 3.2, valgfri Google Drive-sikkerhedskopiering, opt-in Firebase-diagnostik, valgfri deling af live-placering i en gruppe (Afsnit 3.5) og feedback, du vælger at indsende (Afsnit 3.3)
- **Appen** driver ingen servere, der gemmer dine gemte detekteringsdata (sessioner, fund, boksindgange) — med én undtagelse, du kontrollerer: den valgfrie live-gruppe-funktion (Afsnit 3.5) deler din live-placering med en gruppe, du opretter eller deltager i, via Googles Firebase Realtime Database, mens du er i den gruppe. Bortset fra live-gruppe er det eneste indhold, der når en server, vi driver, feedback, du vælger at indsende (Afsnit 3.3)

Websitets datapraksis dækkes separat i Afsnit 4.

### 3.5 Deling af live-placering i en gruppe (valgfrit — Radar-funktionen)

SweepTrack Pro indeholder **Radar**, en funktion til live-gruppepositionering, som åbnes fra RADAR-knappen på hjemmekortet. Den forbliver slået fra, medmindre du **opretter eller deltager i en gruppe**. At oprette (være vært for) en gruppe er en Pro-funktion; at deltage i en gruppe er gratis. Mens du er i en gruppe, overføres følgende til Googles **Firebase Realtime Database** og gøres synligt i realtid for de øvrige medlemmer af netop den gruppe:

- **Dit visningsnavn** — et navn, du vælger; det behøver ikke være dit rigtige navn.
- **Din præcise placering** — GPS-breddegrad og -længdegrad med nøjagtighed og kurs, opdateret mens du er i gruppen (cirka hvert 30. sekund, og hvert par sekunder under en SOS).
- **Din status** — online, på pause eller stationær, og hvorvidt du har udløst en **SOS** (inklusive din placering på det tidspunkt).
- **Din enheds batteriniveau, kortmarkørfarve og -ikon** samt eventuelle **pins**, du deler (deres type — grav her, fund, mødested eller fare — og et valgfrit navn), **hurtigbeskeder**, du sender (faste sætninger som "Jeg er på vej"), eller **basepunkt**, du sætter, hver mærket med dit visningsnavn og, for pins og basen, deres koordinater.

**Hvem kan se det:** kun medlemmer af gruppen. Enhver med gruppens deltagelseskode eller QR kan deltage og se live-kortet, så del kun en kode med personer, du har til hensigt at dele din placering med. Adgang håndhæves af serverside-sikkerhedsregler; en person skal deltage i gruppen (og blive synlig selv) før vedkommende kan læse positioner.

**Autentificering:** gruppens backend bruger **Firebase Anonymous Authentication** — en tilfældig identifikator for din app-installation, ikke knyttet til dit navn, din e-mail, dit telefonnummer eller din Google-konto.

**Hvor længe det opbevares:** gruppens placeringsdata er forbigående. En gruppe **udløber** 12 timer efter, at den er oprettet, hvorefter den holder op med at acceptere nye positioner og ikke længere kan tilgås. At forlade en gruppe sletter din medlemsindgang med det samme, og gruppen slettes, når dens sidste medlem forlader den. Hvis en gruppe forlades uden at nogen aktivt forlader den, forbliver de sidste positioner, der blev delt før udløb, gemt i den udløbne gruppe, indtil den slettes. Vi opbevarer ingen langsigtet historik over dine bevægelser på vores servere, og du kan til enhver tid anmode om sletning (Afsnit 18).

Den selvstændige gratis følgeapp har sin egen, mere udførlige oplysning i [SweepTrack Radar Privatlivspolitik](https://sweeptrack.pro/privacy-radar).

## 4. Websitets datapraksis (sweeptrack.pro)

Dette afsnit dækker datapraksis, der er specifik for vores website sweeptrack.pro. Android-appen beskrevet i Afsnit 3 og 5-18 fungerer uafhængigt og deler ikke infrastruktur med Websitet.

### 4.1 E-mail-indsamling til ventelisten

Når du indsender din e-mailadresse via en tilmeldingsformular på Websitet, indsamler vi:

- **E-mailadresse**, du angiver
- **Tidsstempel** for tilmelding
- **IP-adresse** (midlertidig) — bruges til hastighedsbegrænsning; gemmes ikke ud over forespørgslens varighed

**Formål:** At underrette dig, når SweepTrack Pro lanceres på Google Play, og sende lejlighedsvise opdateringer om produktet. Vi vil ikke bruge din e-mail til andre formål, ikke dele den og ikke sælge den.

**Retsgrundlag (GDPR):** Samtykke (Art. 6(1)(a)) — afgivet, når du indsender formularen.

**Opbevaring:** E-mailadresser opbevares i en Supabase Postgres-database hostet i EU (Irland-regionen). Supabase, Inc. fungerer som vores databehandler i henhold til deres standard databehandleraftale.

**E-mailafsendelse:** Udgående e-mails sendes via Resend, Inc. (EU-regionen, Irland), der fungerer som vores e-mailtjeneste-databehandler i henhold til deres standard databehandleraftale.

**Opbevaringstid:** Indtil du afmelder dig, eller 12 måneder efter den offentlige lancering af SweepTrack Pro på Google Play, alt efter hvad der indtræffer først.

**Afmelding:** Svar "remove" på enhver e-mail, vi sender, eller brug List-Unsubscribe-linket, som din e-mailklient viser (Gmail og Outlook viser det ved siden af Fra-adressen).

**Dine rettigheder:** Adgang, berigtigelse, sletning, begrænsning, portabilitet og ret til at tilbagekalde samtykke. Send en e-mail til [support@sweeptrack.pro](mailto:support@sweeptrack.pro) for at udøve en af disse.

### 4.2 Website-analyse

Websitet bruger:

- **Vercel Analytics** — privatlivsvenlig analyse, der ikke bruger cookies og ikke gemmer individuelle IP-adresser. Måler kun aggregerede sidevisninger.
- **Vercel Speed Insights** — Core Web Vitals-måling (sideindlæsningstid, layoutforskydning, interaktionsforsinkelser) på aggregeret grundlag.

Begge værktøjer drives af Vercel Inc. og er underlagt [Vercels privatlivspolitik](https://vercel.com/legal/privacy-policy). De indsamler ikke personligt identificerbare oplysninger og opretter ikke brugerprofiler.

### 4.3 Cookies

Websitet sætter ingen førsteparts-cookies til sporing, reklame eller profilering. Vercel Analytics er cookieløst af design. En sprogpræference, hvis du ændrer den, gemmes i din browsers `localStorage` (ikke en cookie) og kan kun læses af din egen browser.

### 4.4 Hosting og serverlogfiler

Websitet er hostet af Vercel Inc. Vercel kan automatisk logge standard forespørgselsmetadata (IP-adresse, user agent, forespørgselssti, tidsstempel) til operationelle, præstations- og sikkerhedsformål. Disse logfiler opbevares i henhold til Vercels standardpolitik og bruges ikke af os til sporing eller profilering af enkeltpersoner.

### 4.5 Dine rettigheder for Website-data

De samme GDPR, UK GDPR, australske, canadiske, CCPA, LGPD og NZ Privacy Act-rettigheder beskrevet i Afsnit 10 gælder ligeledes for dine data indsamlet af Websitet. For at udøve enhver rettighed vedrørende din venteliste-e-mail, kontakt [support@sweeptrack.pro](mailto:support@sweeptrack.pro). Vi svarer inden for 30 dage.

## 5. Retsgrundlag for behandling (GDPR)

- **GPS-/sessionsdata, fundregistreringer, boksindgange:** Samtykke (Art. 6(1)(a)) — du iværksætter aktivt disse handlinger
- **API-opkald (vejr, geokodning, kortfliser):** Legitim interesse (Art. 6(1)(f)) — nødvendigt for grundlæggende funktionalitet
- **Google Drive-sikkerhedskopiering:** Samtykke (Art. 6(1)(a)) — du aktiverer og autentificerer udtrykkeligt
- **Verifikation af Pro-køb:** Kontraktopfyldelse (Art. 6(1)(b)) — nødvendigt for at levere de funktioner, du har betalt for
- **Firebase Analytics og Crashlytics (valgfrit):** Samtykke (Art. 6(1)(a)) — aktiveret via prompten ved første opstart eller i Indstillinger, kan til enhver tid tilbagekaldes
- **Deling af live-placering i en gruppe (valgfrit):** Samtykke (Art. 6(1)(a)) — du opretter eller deltager aktivt i en gruppe, med en forgrundsnotifikation vist mens delingen er aktiv; træk tilbage ved at forlade gruppen eller lukke funktionen
- **Feedback i appen (valgfrit):** Samtykke (Art. 6(1)(a)) — sendes kun, når du indsender feedbackformularen
- **Venteliste-e-mail (Website):** Samtykke (Art. 6(1)(a)) — se Afsnit 4.1

Du kan til enhver tid tilbagekalde samtykke ved at stoppe den relevante aktivitet, afinstallere Appen eller afmelde dig fra Websitets e-mails.

## 6. Sådan bruger vi dine data

Næsten al databehandling i Appen sker **lokalt på din enhed**. Vi bruger app-data til at levere Appens funktioner: kortvisning, sessionssporing, fundregistrering, tilladelseshåndtering, vejr-/tidevandsdata, eksport, sikkerhedskopiering og verifikation af Pro-køb. Data forlader kun din enhed til de brugerinitierede funktioner i Afsnit 3.2 og 3.3 (realtids-API'er, valgfri sikkerhedskopiering, valgfri diagnostik, valgfri feedback).

Website-data (din venteliste-e-mail) bruges kun til at sende lancerings- og før-lanceringsmeddelelser beskrevet i Afsnit 4.

## 7. Dataopbevaring og sikkerhed

**App-data:**

- Sessions- og funddata gemmes i en Room-database (SQLite) i Appens sandboxede private lagring på din enhed — beskyttet af Androids app-isolationsmodel og enhedens kryptering af brugerdata i hvile
- På understøttede enheder bruger følsomme præferencer og data fra tilladelsesboksen Androids EncryptedSharedPreferences (AES-256) understøttet af Android Keystore. Hvis Keystore eller EncryptedSharedPreferences ikke er tilgængeligt på en enhed, falder Appen tilbage til app-privat (sandboxet) lagring og viser en vedvarende advarsel i appen om, at disse data ikke er separat krypteret på den enhed
- Mediefiler gemmes i Appens private interne lager, utilgængeligt for andre apps
- Android-cloudsikkerhedskopiering er **deaktiveret** (`android:allowBackup="false"`) for at forhindre utilsigtet dataeksponering
- Google Drive-sikkerhedskopier overføres over HTTPS/TLS og gemmes udelukkende på din egen konto. Du kan valgfrit beskytte en sikkerhedskopi med en adgangssætning, som krypterer arkivet (AES-256-GCM) på din enhed før upload, så det ikke kan læses uden din adgangssætning
- Valgfri feedback i appen, du indsender, overføres over HTTPS/TLS til en Supabase Edge Function (EU-regionen)

For Appen driver vi ingen servere, der gemmer dine gemte detekteringsdata. Den ene undtagelse er den valgfrie live-gruppe-funktion (Afsnit 3.5), som opbevarer forbigående, automatisk udløbende gruppe-placeringsdata i Googles Firebase, mens du er i en gruppe.

**Website-data:** Venteliste-e-mails opbevares i en Supabase Postgres-database hostet i EU (Irland). Forbindelser er krypterede (TLS). Adgang er begrænset til administrative formål. Udgående e-mail sendes via Resend (EU, Irland) over TLS. Se Afsnit 4.

## 8. Dataopbevaring

**App-data:** Lokale data opbevares, indtil du vælger at slette dem. Du kan slette individuelle elementer i Appen, rydde alle data via Android-indstillinger eller afinstallere Appen. Google Drive-sikkerhedskopier består, indtil du manuelt sletter dem fra din konto.

**Website-data:** Venteliste-e-mails opbevares, indtil du afmelder dig eller 12 måneder efter den offentlige lancering, alt efter hvad der indtræffer først. Derefter slettes adresserne fra Supabase-databasen.

## 9. Datadeling og videregivelse

Vi sælger, udlejer eller bytter ikke dine personlige data. Du kan vælge at dele app-data gennem eksport (GPX, KML, CSV, JSON), sessionsdelingskort, Google Drive-sikkerhedskopiering eller deling af live-placering i en Radar-gruppe (Afsnit 3.5) — alle initieret af brugeren. Hvis du indsender feedback i appen, behandles den på vores vegne af Supabase (se Afsnit 3.3). Websitets venteliste-data behandles kun af vores navngivne databehandlere (Supabase, Resend) til de formål, der er beskrevet i Afsnit 4.

## 10. Dine rettigheder (GDPR og internationalt)

### GDPR-rettigheder (EU/EØS-beboere)

- **Adgang** — dine app-data er fuldt tilgængelige på din enhed; for Website-data, send e-mail til [support@sweeptrack.pro](mailto:support@sweeptrack.pro)
- **Berigtigelse** — rediger alle poster direkte i Appen, eller send os en e-mail for at rette Website-data
- **Sletning** — slet via in-app-sletning eller afinstallation; for Website-data, afmeld dig eller send os en e-mail
- **Begrænsning** — kontroller al behandling ved at starte/stoppe funktioner
- **Dataportabilitet** — eksporter app-data via GPX, KML, CSV, JSON
- **Indsigelse** — stop enhver funktion til enhver tid
- **Tilbagekaldelse af samtykke** — til enhver tid uden at påvirke tidligere behandling

### Storbritannien (UK GDPR)

Dine rettigheder i henhold til UK GDPR og Data Protection Act 2018 svarer til GDPR-rettighederne ovenfor. Du kan kontakte [ICO](https://ico.org.uk).

### Australien (Privacy Act 1988)

Du har rettigheder i henhold til Australian Privacy Principles (APPs), inklusive adgang og rettelse. Du kan kontakte [OAIC](https://www.oaic.gov.au).

### Canada (PIPEDA)

Du har rettigheder i henhold til PIPEDA og gældende provinsielle privatlivslovgivning, inklusive adgang, rettelse og tilbagekaldelse af samtykke. Du kan kontakte [Office of the Privacy Commissioner of Canada](https://www.priv.gc.ca).

### Californiske beboere (CCPA/CPRA)

Vi sælger eller deler **ikke** personlige oplysninger. Vi bruger ikke data til kontekstoverskridende adfærdsreklame. Du har ret til at vide, slette, begrænse brugen af følsomme data og ikke-diskrimination.

### Brasilianske beboere (LGPD)

Tilsvarende rettigheder i henhold til Lei Geral de Proteção de Dados gælder. Du kan kontakte [ANPD](https://www.gov.br/anpd).

### New Zealand (Privacy Act 2020)

Du har rettigheder i henhold til Privacy Act 2020, inklusive adgang og rettelse. Du kan kontakte [NZ Privacy Commissioner](https://www.privacy.org.nz).

### Andre jurisdiktioner

Uanset din placering har du fuld kontrol over dine data. Hvor lokal lov giver yderligere privatlivsrettigheder, der ikke kan frafaldes ved kontrakt, gælder disse rettigheder.

## 11. Børns privatliv

Hverken Appen eller Websitet er rettet mod børn under 18 år. Appens tilsigtede bruger er en voksen detektorist; mange funktioner (tilladelsesboks, aftaler med grundejere, digitale underskrifter, køb) kræver i de fleste jurisdiktioner voksen retsstatus. Vi indsamler ikke bevidst personlige oplysninger fra børn under 18 år. Hvis du tror, at et barn har brugt Appen eller Websitet, kan du slette deres data ved at rydde app-data, afinstallere eller afmelde dig ventelisten.

## 12. Tilladelser forklaret (App)

- **ACCESS_FINE_LOCATION** — GPS til rute-sporing under sessioner og, mens du er i en Radar-gruppe, til at dele din position med den gruppe
- **ACCESS_COARSE_LOCATION** — omtrentlig placering som reserve, når præcis GPS ikke er tilgængelig
- **FOREGROUND_SERVICE / FOREGROUND_SERVICE_LOCATION** — holder GPS-sporeren kørende som en forgrundstjeneste, så sporing (og Radar-deling, mens du er i en gruppe) fortsætter med skærmen slukket
- **CAMERA** — tage billeder og videoer til fundregistrering og scanne en Radar-gruppes QR-kode
- **RECORD_AUDIO** — optage lydnoter til fund
- **READ/WRITE_CALENDAR** — skriver påmindelser om udløb af tilladelser fra boksen i din enheds lokale kalender. Hvis du har aktiveret synkronisering med en cloud-kalender i Android (for eksempel Google Calendar-synkronisering), synkroniseres disse påmindelser til din konto sammen med resten af din kalender — den synkronisering styres af dine Android-indstillinger, ikke af Appen
- **INTERNET** — vejr, geokodning, tidevand, kort og download af offline-kort, Pro-købet, Radar, Google Drive-sikkerhedskopiering samt valgfri diagnostik og feedback
- **ACCESS_NETWORK_STATE** — registrere offline-tilstand, før der foretages netværkskald
- **REQUEST_IGNORE_BATTERY_OPTIMIZATIONS** — bede Android om ikke at stoppe GPS-sporeren under lange sessioner eller Radar-deling, mens skærmen er slukket. Android viser sin egen forespørgsel, og du kan sige nej
- **POST_NOTIFICATIONS** — GPS-sporingsnotifikationen og perimeter-vagtens alarmer
- **VIBRATE** — perimeter-vagt grænsealarmer og Appens berøringsfeedback
- **com.android.vending.BILLING** — engangskøbet af Pro via Google Play
- **WAKE_LOCK** — erklæret af biblioteker, som Appen bruger (Google Play Services, Firebase, Androids planlægger til baggrundsarbejde), for at afslutte korte baggrundsopgaver
- **USE_BIOMETRIC / USE_FINGERPRINT** — erklæret af et bibliotek, som Appen indeholder; Appen selv beder aldrig om dit fingeraftryk eller dit ansigt
- **ACCESS_ADSERVICES_ATTRIBUTION** — erklæret af Googles Firebase Analytics-bibliotek; Appen viser ingen reklamer, og tilladelsen til annonce-id'et (AD_ID) er fjernet fra Appen
- **Install referrer (BIND_GET_INSTALL_REFERRER_SERVICE)** og **READ_GSERVICES** — erklæret af Google-biblioteker, som Appen bruger (Firebase, Google Play Services)

Du kan til enhver tid tilbagekalde enhver tilladelse via Android-indstillinger.

## 13. Cookies og sporing

**Appen** bruger ikke cookies, web-beacons, pixel-tags, enheds-fingeraftryk eller andre sporingsteknologier. **Websitet** sætter ingen førsteparts-cookies; se Afsnit 4.3 for fuld Website-cookie-oplysning.

## 14. Internationale dataoverførsler

**App-data:** Da alle detekteringsdata gemmes lokalt på din enhed, foregår ingen internationale dataoverførsler under vores kontrol. API-opkald til tredjeparter (Afsnit 3.2), valgfri Google Drive-sikkerhedskopiering, valgfri Firebase-diagnostik, valgfri deling af live-placering i en gruppe (Afsnit 3.5, via Googles Firebase) og valgfri feedback kan behandles i de jurisdiktioner, hvor disse tjenester opererer.

**Website-data:** Venteliste-e-mails gemmes i EU (Irland) af Supabase og behandles af Resend (EU, Irland). Hvis du tilgår Websitet uden for EU, overføres din e-mail til EU til behandling.

## 15. Underretning om databrud

**App:** Dine gemte detekteringsdata gemmes på din enhed, ikke på servere, vi driver, så de eksponeres ikke af et brud på vores infrastruktur. Den ene undtagelse er den valgfrie live-gruppe-funktion (Afsnit 3.5): mens du er i en gruppe, opbevares din live-placering forbigående i Googles Firebase, adgangsbegrænset af serverside-regler til medlemmer af den gruppe. Hvis vi bliver bekendt med en sårbarhed i Appen, udsender vi en opdatering og underretter brugerne via Appen eller websitet. Valgfri feedback, du indsender, opbevares af vores databehandler Supabase under dennes egne protokoller for brudunderretning.

**Website:** Vores databehandlere (Supabase, Resend) opretholder deres egne protokoller for brudunderretning. I det usandsynlige tilfælde af et brud, der påvirker din venteliste-e-mail, underretter vi dig og den relevante tilsynsmyndighed (ANSPDCP) inden for 72 timer som krævet af GDPR.

## 16. Ændringer af denne politik

Vi kan opdatere denne privatlivspolitik for at afspejle ændringer i funktionalitet eller gældende love. Datoen "Sidst opdateret" vil blive revideret. Væsentlige ændringer vil blive kommunikeret via Appen eller websitet.

## 17. Tredjeparts-privatlivspolitikker

- [Google (Maps, Drive, Sign-In, platforms-geokoder)](https://policies.google.com/privacy)
- [Firebase (Analytics og Crashlytics — kun opt-in)](https://firebase.google.com/support/privacy)
- [RevenueCat](https://www.revenuecat.com/privacy)
- [Open-Meteo](https://open-meteo.com/en/terms)
- [USGS The National Map](https://www.usgs.gov/privacy-policies) (download af offline-kort i USA)
- [Esri/ArcGIS](https://www.esri.com/en-us/privacy/overview)
- [eHarta / geo-spatial.org](https://www.geo-spatial.org)
- [Cloudflare](https://www.cloudflare.com/privacypolicy/) (proxy til historiske kortfliser)
- [NOAA](https://www.noaa.gov/privacy-policy)
- [Vercel](https://vercel.com/legal/privacy-policy) (Website-hosting + analyse)
- [Supabase](https://supabase.com/privacy) (Website-database + feedback i appen)
- [Resend](https://resend.com/legal/privacy-policy) (Website-e-mail)

## 18. Kontakt os

**Coc Lorand-Adrian P.F.A.** (der handler som Loriba)  
CUI: 41299288 · Reg. F24/646/2019  
E-mail: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)  
Website: [https://sweeptrack.pro](https://sweeptrack.pro)

For GDPR-relaterede forespørgsler kan du også kontakte ANSPDCP (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal) på [dataprotection.ro](https://www.dataprotection.ro).

---

Denne privatlivspolitik træder i kraft den 12. maj 2026 og gælder for alle versioner af SweepTrack Pro.
