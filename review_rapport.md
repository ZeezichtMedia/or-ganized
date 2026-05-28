# Review van het ORganized-platform

**Voor:** Loes Franse (Lumenus B.V.)
**Door:** Agensea
**Datum:** April 2026

---

## Samenvatting voor jou

Loes, dit is wat we hebben gevonden in het kort: het ORganized-platform dat FrisBEE voor je heeft gebouwd staat er grotendeels, maar het is in de huidige staat **niet klaar om aan betalende klanten te geven**. Er zitten een aantal fouten in die tijdens de eerste proefsessies vrijwel zeker tot frustratie zullen leiden, en die fouten raken precies de plek waar het gevoeligst is: het moment waarop een nieuwe gebruiker beslist of hij of zij wil betalen.

Het goede nieuws: de twee zwaarste problemen die we hebben gevonden mag je redelijkerwijs als reparatie onder garantie neerleggen bij FrisBEE, niet als meerwerk. Je hoeft hier dus niet voor bij te betalen. Dit rapport geeft je de bewijslast om dat gesprek met FrisBEE in te gaan.

Onder die bevindingen ligt een grotere vraag, en die behandelen we in hoofdstuk 5: de manier waarop het platform is gebouwd voelt aan als die van vier jaar geleden, en dat heeft gevolgen voor wat je in de komende jaren met het product kunt en wilt.

---

## Wat we hebben gedaan

We hebben ORganized van buitenaf bekeken zoals een echte gebruiker dat zou doen. We hebben ingelogd in alle vijf de rollen die het platform kent (voorzitter, OR-lid, een tweede OR-lid, bestuurder, en organisatie-beheerder). We hebben de volledige flow van een adviesaanvraag doorlopen, de reglement-generator uitgeprobeerd, geprobeerd of we tussentijds een concept konden bewaren, en het platform op een mobiele telefoon getest. Daarnaast hebben we gekeken of de beheeromgeving (de "frontoffice" waarin jij gebruikers aanmaakt) goed beveiligd is.

Het uitgangspunt was telkens: zou een echte OR-bestuurder, voorzitter of secretaris hier doorheen kunnen zonder vast te lopen?

---

## 1. Komt het overeen met wat is afgesproken?

In de offerte van FrisBEE staan een aantal kern-functies opgesomd waarvoor een vast aantal uren is begroot. We zijn nagegaan of die functies daadwerkelijk in het opgeleverde platform zitten en of ze werken zoals je mag verwachten.

### 1.1 De Instemmingsaanvraag (Art. 27)
**Status: aanwezig en gebouwd**

Deze module was onderdeel van de offerte (32 begrote uren). We kunnen bevestigen dat hij daadwerkelijk is ingebouwd in het bestuurder-dashboard, onder de tegel *"Doe een nieuw instemmingsverzoek aan de OR"*. Hier was eerder twijfel over, en die kunnen we wegnemen: de module bestaat.

Wel met een belangrijke kanttekening: deze module heeft last van precies dezelfde opslagfouten als de adviesaanvraag (zie hoofdstuk 2). De **bouwuren** zijn dus geleverd, maar de **werking** moet meebewegen met de verbeteringen die voor de adviesaanvraag nodig zijn.

### 1.2 De heen-en-weer tussen bestuurder en OR
**Status: aanwezig, maar verkeerd ingericht**

Dit is het hart van het platform: de bestuurder doet een aanvraag, de OR reageert, er wordt overlegd, samengevat, en uiteindelijk gestemd. In de praktijk verloopt zo'n proces zelden netjes lineair: er gaat een vraag tussendoor, een aanvulling, een korte reactie, een tweede ronde. Dat is hoe medezeggenschap werkt, en dat weet jij beter dan wie ook.

Het platform is echter gebouwd alsof het een papieren formulier is dat in één keer van boven naar beneden moet worden ingevuld. Een OR-lid kan pas iets toevoegen als de vorige stap helemaal "groen" staat. De voorzitter kan pas samenvatten als alle voorgaande stappen volledig afgerond zijn. Daardoor zien gebruikers voortdurend de melding *"Nog niet beschikbaar"*, zonder dat duidelijk is wie er nu eigenlijk aan zet is.

**Waarom dit erg is:** het systeem dwingt een werkwijze af die niet matcht met hoe medezeggenschap in de praktijk gaat. Voor een OR die het platform voor het eerst probeert is dit verwarrend, en op het moment dat ze vastlopen krijgen ze geen uitleg waarom. In veel eerste proefsessies zal dit het punt zijn waarop iemand denkt: *"dit werkt niet voor ons"*.

### 1.3 E-mailmeldingen
**Status: niet te controleren van buitenaf**

De offerte belooft dat betrokkenen een e-mail krijgen bij elke statuswijziging. Tijdens onze tests zagen we in het platform zelf nergens een logboek of bevestiging waaruit blijkt dat dit gebeurt. We konden van buitenaf dus niet vaststellen of deze meldingen daadwerkelijk worden verstuurd.

Dit is iets wat we **expliciet bij FrisBEE moeten neerleggen**. Een goede vraag aan ze is: *"Hoe kunnen wij controleren dat deze mails ook echt vertrekken, en wat is jullie garantie dat ze aankomen?"* Voor een platform waarin termijnen wettelijk vastliggen, is mailbezorging niet iets om aan te nemen. Het moet aantoonbaar zijn.

---

## 2. De twee belangrijkste fouten

Voor het gesprek met FrisBEE hebben we de twee zwaarste problemen stap voor stap nagedaan, zodat ze niet wegredeneerbaar zijn. Beide vallen wat ons betreft onder reparatie en zouden niet als meerwerk gefactureerd mogen worden.

### 2.1 "Opslaan als concept" werkt niet (bestuurder)

**Wat we hebben gedaan:** ingelogd als bestuurder → nieuwe adviesaanvraag gestart → bij Titel "Bug Repro Test" ingevuld → in stap 1 wat tekst getypt → op "Opslaan als concept" geklikt.

**Wat er gebeurt:** niets zichtbaars, en niets opgeslagen.

**Waarom dit gebeurt (in gewone woorden):** de knop "Opslaan als concept" is door de bouwer per ongeluk gekoppeld aan dezelfde controle als de knop "Definitief versturen". Die controle eist dat álle 8 stappen volledig zijn ingevuld. Zolang dat niet zo is, doet "Opslaan als concept" in stilte helemaal niks. Er verschijnt geen foutmelding, geen waarschuwing, geen popup. Het enige wat de gebruiker ziet is dat het webadres bovenin even verspringt, een teken dat de meeste mensen niet opvalt. Drukt de gebruiker daarna op F5 of sluit het tabblad, dan is alles weg.

**Waarom dit een ontwerpfout is, geen functie:** een "concept opslaan"-knop bestaat *juist* voor mensen die hun werk nog niet klaar hebben. In de huidige vorm is de functie onbruikbaar. Bestuurders kunnen hun aanvraag dus niet in twee sessies afmaken, en dat is precies wat een bestuurder met een drukke agenda altijd zal willen.

**Wat het zou moeten doen:** de knop slaat op wat er staat, ook als nog niet alles is ingevuld. En idealiter een korte waarschuwing als de gebruiker de pagina probeert te verlaten met niet-opgeslagen wijzigingen.

### 2.2 De OR-reglementgenerator levert kapotte documenten op (voorzitter)

We hebben als voorzitter geprobeerd een rechtsgeldig OR-reglement te genereren voor een testorganisatie ('SUPERTEST_BV') met een zittingsduur van 3 jaar. De PDF die eruit kwam bevat fouten die bij echte gebruikers genant zouden zijn:

- **Lege plekken in plaats van ingevulde namen.** De titel op pagina 1 luidde letterlijk: `REGLEMENT ONDERNEMINGSRAAD #ONDERNEMINGNAAM#`. Op meerdere plekken in het document staan vergelijkbare tekens, zoals `#onafgebrokenindeor#`, op plekken waar gewoon een woord of getal hoort te staan. De naam van de organisatie is dus nergens daadwerkelijk ingevuld.
- **Verdwenen getallen.** Ondanks dat we netjes "3 jaar" hebben gekozen, staat er in de uiteindelijke tekst: *"De leden treden om de tegelijk af"*. Het cijfer is uit de zin gevallen.
- **Logo's van een andere klant.** De PDF-opmaak bevat op meerdere plekken de woorden 'Recreatheek' en 'Animatheque' in koppen en logo's. Dat zijn andere projecten van FrisBEE, en hun naam staat per ongeluk in jouw output.

**Waarom dit een groot probleem is:** dit is een document dat een OR-voorzitter uitprint en aan een bestuurder of HR-afdeling overhandigt. Het is de eerste keer dat het platform iets tastbaars oplevert. Als wat eruit komt onleesbaar is of een vreemde bedrijfsnaam bevat, dan is het vertrouwen in het hele product weg. En bij een gratis instapmodule is dat juist het moment waarop iemand zou moeten besluiten *"ja, hier wil ik voor betalen"*.

---

## 3. Wat wél goed werkt

Het is belangrijk om eerlijk te zijn over wat er staat. Een aantal dingen werken naar behoren:

- **De huisstijl op desktop oogt netjes.** Kleuren, logo en herkenbaarheid kloppen.
- **Inloggen en rollen werken correct.** Iedere rol komt op het juiste dashboard uit.
- **Het organisatie-dashboard** (waarmee een beheerder gebruikers en rollen aanmaakt) werkt bovendien wél netjes op een mobiele telefoon. Dat is een opvallende uitzondering; alle andere dashboards doen dat niet.
- **De beveiliging van de beheeromgeving (`/frontoffice`) is in orde.** We hebben geprobeerd om met foutieve wachtwoordcombinaties binnen te komen. Dat werd correct geweigerd zonder dat het systeem omviel. De "wachtwoord vergeten"-functie werkte ook zoals het hoort.
- **De Instemmingsmodule bestaat.** Daar was eerder onduidelijkheid over, maar hij zit gewoon op het bestuurder-dashboard.

Met andere woorden: het fundament en de beveiliging staan. De problemen zitten niet in *of* er functies zijn, maar in hoe ze zich gedragen op het moment dat een echte gebruiker er iets mee wil doen.

---

## 4. Wat er voor lancering moet gebeuren

### Voor alles: een juridische check die nog niet is gedaan

Een belangrijke kanttekening bij alles wat in dit rapport staat: wij hebben het platform getoetst op **werking en gebruikerservaring**, niet op **juridische conformiteit**. Voor een tool die wettelijke WOR-procedures digitaliseert is dat laatste geen formaliteit, maar een harde voorwaarde voor lancering. Voordat je betalende klanten aansluit, moet voor elk kernproces worden nagegaan of de digitale uitvoering voldoet aan wat de wet eist:

- **Termijnen.** De WOR schrijft vaste termijnen voor (bijvoorbeeld de periode waarbinnen een OR advies moet geven). Bewaakt het platform die termijnen, en zijn ze achteraf controleerbaar?
- **Vormvereisten.** Een adviesaanvraag, een reactie daarop en een uiteindelijk besluit moeten aantoonbaar schriftelijk en op vastgestelde wijze zijn uitgewisseld. Heeft de digitale versie daarvoor voldoende bewijswaarde?
- **Stemming en besluitvorming.** Als OR-leden formeel stemmen in het platform, is de digitale registratie daarvan juridisch houdbaar als er later een geschil ontstaat?
- **Bewaartermijnen en archivering.** Hoe lang worden documenten en besluiten bewaard, en voldoet dat aan zowel de wettelijke bewaartermijnen als aan de AVG?
- **AVG / privacy.** OR-stukken bevatten bijna altijd gevoelige informatie over personen, reorganisaties of arbeidsvoorwaarden. Is er een verwerkersovereenkomst met FrisBEE? Waar staat de data (in de EU)? Hoe is een datalek-procedure geregeld? Wie heeft toegang?
- **Reglementgenerator-output.** Deze module produceert een document dat in de praktijk als juridisch stuk gebruikt wordt. Ook nádat de technische fouten uit hoofdstuk 2 zijn hersteld, moet een WOR-jurist of ambtelijk secretaris bevestigen dat de gegenereerde tekst inhoudelijk klopt met de huidige wetgeving.

**Wat wij hier aanraden:** laat een WOR-jurist of een ambtelijk secretaris met ervaring in digitale medezeggenschap een korte juridische toets uitvoeren, óf laat FrisBEE schriftelijk bevestigen op welke juridische normen het platform is gebouwd en welke toets daarop heeft plaatsgevonden. Zonder dit antwoord is geen enkele lanceringsdatum verstandig, hoe goed de software op gebruikersniveau verder ook werkt. Dit hoort bovendien niet bij Agensea's expertise. Wij zouden hier dus geen uren op maken, maar kunnen je wel helpen bij het formuleren van de juiste vragen aan FrisBEE.

### De herstelpunten

Op basis van bovenstaande zijn er zes herstelpunten die we voor lancering bij FrisBEE op tafel zouden leggen. De eerste twee zouden wat ons betreft onder reparatie moeten vallen (de bouw heeft niet geleverd wat redelijkerwijs verwacht mag worden), de volgende drie zijn eerder afronding van zaken die simpelweg niet af zijn, en het laatste punt is een realistische reservering voor kleine dingen die pas aan het licht komen zodra er aan het platform wordt gewerkt. Geen van zessen is meerwerk in onze ogen.

| # | Wat | Onze inschatting |
|---|---|---|
| 1 | "Opslaan als concept" laten doen wat de naam belooft, en een waarschuwing toevoegen als de gebruiker de pagina verlaat met niet-opgeslagen werk | 4-6 uur |
| 2 | De mobiele weergave van álle gebruikers-dashboards opnieuw opbouwen voor schermen kleiner dan een tablet | 4-6 uur |
| 3 | De heen-en-weer tussen bestuurder en OR flexibel maken: "Nog niet beschikbaar" eruit, mensen kunnen tussendoor reageren | 12-18 uur |
| 4 | De reglementgenerator opschonen: de lege plekken correct invullen, de Recreatheek- en Animatheque-resten verwijderen | 3-5 uur |
| 5 | Tekstfouten herstellen ("Nee adviesaanvragen Gevonden", "New adviesaanvraag", "Toon voilledig") en korte uitleg bij elke tegel toevoegen | 2 uur |
| 6 | Reservering voor overige kinderziektes die tijdens het herstelwerk aan het licht komen en die wij in onze buitenshuis-test niet hebben kunnen vinden | 5-8 uur |

**Totaal: 30 tot 45 uur** ontwikkeltijd. Bij een normale FrisBEE-capaciteit komt dat neer op ongeveer **2 tot 3 weken doorlooptijd**, afhankelijk van hoe ze het inplannen.

> **Over punt 6.** Onze test is uitgevoerd van buitenaf, als gebruiker, zonder toegang tot de broncode en zonder echte productiedata. Dat betekent dat een aantal kleine fouten per definitie buiten beeld blijven, denk aan specifieke combinaties van rollen, edge cases met lange teksten, of fouten die alleen optreden bij echte gebruikersdata. Het is realistisch en eerlijk om hier vooraf een kleine reservering voor te maken, zodat FrisBEE niet tijdens het herstelwerk ineens een nieuwe offerte hoeft te sturen als er iets bijkomt.

> **Belangrijk om te weten:** de uren in de tabel hierboven zijn **onze inschatting**, niet die van FrisBEE. Het is goed mogelijk dat zij zelf op een ander aantal uitkomen. De getallen geven je een richtlijn waarmee je kunt herkennen of een offerte van FrisBEE in de juiste orde van grootte ligt, of dat er sprake is van onredelijk meerwerk.

---

## 5. De grotere vraag: repareren of opnieuw bouwen?

Bovenstaande herstelpunten brengen het platform op het niveau van *werkend*. Maar er is een tweede vraag die je in de komende maanden onder ogen moet zien, en die gaat niet over fouten. Die gaat over **generatie**.

### Wat we zien

Het platform is gebouwd volgens de manier van werken van ongeveer 2020-2021. Dat zit in kleine dingen die samen een groot verschil maken: elke klik laadt de hele pagina opnieuw (in plaats van soepel door te schuiven zoals in moderne webapps), knoppen en formulieren zien er per scherm net iets anders uit, en er is weinig visuele terugkoppeling als het systeem iets aan het doen is: geen laad-animatie, geen "even geduld"-melding, geen bevestiging dat een actie geslaagd is. De gebruiker raadt voortdurend of er iets gebeurt.

Voor je doelgroep is dit belangrijker dan het lijkt. Een bestuurder die voor het eerst inlogt, vergelijkt ORganized onbewust met de tools die hij dagelijks gebruikt: zijn bank-app, Microsoft 365, Mollie, misschien Notion of Teams. Bij €1.000 per jaar wordt die vergelijking ook bewust gemaakt. Een omgeving die *"doet denken aan een ouder portaal"* verliest niet op functionaliteit, maar op vertrouwen. En bij een freemium-model, waarin mensen eerst gratis mogen rondkijken voordat ze besluiten te betalen, is vertrouwen letterlijk wat je verkoopt.

Dit is geen kritiek op FrisBEE. Zij hebben binnen hun eigen manier van bouwen (het WebMan-systeem dat ze al jaren gebruiken) geleverd wat haalbaar is. Het is een observatie over de tijd waarin we leven: de markt waarin jij nu lanceert is in vier jaar wezenlijk veranderd, en gebruikers verwachten in 2026 simpelweg meer.

### Twee routes vooruit

**Route A: repareren bij FrisBEE, alleen onder drie voorwaarden.** Laat FrisBEE de herstelpunten uit hoofdstuk 4 oppakken (30-45 uur). Op papier is dit de snelste weg naar een werkend platform. Maar deze route is alleen verstandig als aan drie voorwaarden is voldaan:

1. **De herstelpunten vallen nog binnen de oplevergarantie.** Dat wil zeggen: FrisBEE voert ze uit zonder nieuwe factuur. Als er een nieuwe offerte tegenover zou moeten staan, zijn dezelfde uren bij een moderne bouwwijze vrijwel altijd effectiever besteed.
2. **Je hebt nog vertrouwen in FrisBEE als samenwerkingspartner voor de komende jaren.** Niet alleen in de kwaliteit van het werk, maar ook in het tempo, de bereikbaarheid en de communicatie. Zonder dat vertrouwen verlengt elke reparatieronde alleen maar een situatie die je later alsnog moet oplossen.
3. **Contractueel is helder dat je de code en het project desgewenst later kunt overdragen aan een andere partij.** Een "exit-afspraak", zodat je niet vast komt te zitten als de samenwerking op termijn toch wringt.

Als één van deze drie voorwaarden niet klopt, is Route B ineens niet langer een dure omweg maar rationeel de goedkopere keuze. Iedere uur die je nu investeert in een bouwwijze die je over een jaar toch wilt verlaten, is een uur die je beter meteen in een nieuwe basis had kunnen steken.

**Route B: parallel verkennen of een moderne herbouw zinvol is.** Onze inschatting is dat een functioneel gelijkwaardig platform met de huidige bouwwijzen (moderne webtechnieken gecombineerd met AI-ondersteund ontwikkelen zoals wij dat intern toepassen) in **40 tot 60 uur** ontwikkeltijd te bouwen is, tegenover de 216 uur uit de FrisBEE-offerte. Dat klinkt als een uitspraak die te mooi is om waar te zijn, en daarom willen we hem niet zonder uitleg laten staan: het verschil zit niet in dat wij sneller typen, maar in dat een groot deel van het traditionele bouwwerk (formuliercontroles, knoppen, de koppeling tussen opslag en weergave) in moderne bouwwijzen niet meer met de hand geschreven hoeft te worden. We lichten de aannames graag toe in een vervolggesprek.

Het grootste voordeel van route B is dat je platform dan **echt toekomstbestendig** is. Een moderne basis groeit mee met je ambities: extra modules, een mobiele app, koppelingen met andere systemen, internationale uitrol. Dat zijn dan stappen van één tot enkele dagen per stuk, niet ieder een apart offertegesprek. Je bouwt niet over twee jaar opnieuw tegen hetzelfde plafond aan.

### Ons advies

Beantwoord eerst de drie voorwaarden hierboven (garantie, vertrouwen, exit-afspraak). Als alle drie groen staan, is Route A inderdaad de verstandige volgorde: repareren, lanceren, inkomsten opbouwen, en ondertussen rustig Route B verkennen voor later. Als één van de drie niet klopt, zou je Route B juist niet moeten uitstellen. Dan is Route B geen dure vlucht naar voren, maar simpelweg de route waarop je geld rendement oplevert in plaats van wegstroomt.

Wat wij hoe dan ook aanraden: begin het gesprek met FrisBEE **nú**, met hoofdstuk 5 in de hand. De manier waarop zij op dit rapport reageren (inhoudelijk, qua tempo en qua bereidheid om reparatie als reparatie te erkennen in plaats van als meerwerk) geeft je meteen het antwoord op voorwaarde 2.

---

## 6. Hoe wij verder kunnen helpen

### Belangrijk vooraf: hoe wij met jouw budget omgaan

Voordat we ook maar iets over uren en kosten zeggen, is dit wat we aan jou willen beloven over hoe we met je budget omgaan. Niet als verkoopverhaal, maar als afspraak:

1. **Jij bepaalt vooraf hoeveel uur we investeren.** Zeg je "één uur", dan is het één uur. Niet twee, niet drie, en zeker niet acht. Wij zullen nooit uit onszelf méér uren maken dan met jou afgesproken.
2. **Geen achteraf-rekeningen voor "onvoorziene tijd".** Als tijdens het werk blijkt dat iets meer tijd kost dan gedacht, melden we dat vooraf en vragen we jou expliciet om toestemming. Zonder jouw "ja" schrijven wij geen uur extra.
3. **Voordat er iets wordt afgesloten, gaan we eerst samen zitten.** Dat gesprek is kosteloos. Daar bespreken we wat voor jou op dit moment zinvol is, wat het zou kosten, en wat jij er zelf in wilt investeren. Pas als je dan "ja" zegt, starten we met uren maken.
4. **Je kunt op elk moment stoppen, zonder nadelige gevolgen.** Geen doorlopende contracten, geen opzegtermijnen, geen verborgen verplichtingen.

Met andere woorden: jij zit aan het stuur, wij doen alleen wat jij van ons vraagt, en er komen geen verrassingen op de factuur.

### Waar wij je mee kunnen helpen

Je hebt nu de inhoudelijke onderbouwing om met FrisBEE in gesprek te gaan. Wij kunnen je daarin op een paar manieren ondersteunen, puur naar wat jij zelf nodig vindt. Alle onderstaande uren zijn indicaties om je een richting te geven; pas na ons gesprek samen leggen we vast wat je daadwerkelijk van ons afneemt.

1. **Voorbereiding en begeleiding van het gesprek met FrisBEE.** We helpen je de bevindingen op tafel te leggen op een manier die geen relatieschade oplevert maar wel resultaat afdwingt. *Indicatie: 2-3 uur.*
2. **Hertest na elke oplevering door FrisBEE.** Iedere keer dat zij melden "klaar", controleren wij of het ook echt klaar is, vóórdat hun factuur akkoord gaat. *Indicatie: 2-3 uur per ronde.*
3. **Schetsen van hoe de verbeterde werkvolgorde eruit zou kunnen zien.** Geen code, maar visuele schetsen die FrisBEE als richtlijn kan gebruiken voor de heen-en-weer flow. *Indicatie: 4-6 uur.*
4. **Strategisch advies over de langere termijn.** Een gesprek over de keuze tussen route A en B, AI-mogelijkheden, en wat dat zou betekenen voor je business plan. *Indicatie: 2-4 uur.*

Ons uurtarief is €95 (excl. btw).

### Onze rol: adviseur, geen vervanger

Voor alle duidelijkheid: wij willen **uitdrukkelijk geen vervanging van FrisBEE zijn**. De samenwerking met FrisBEE is en blijft van jou, en wij doen niets wat die samenwerking onnodig onder druk zet. Wij zitten naast je, niet in de plaats van FrisBEE.

Alleen als jij op termijn zelf zou besluiten dat je met een andere partij verder wilt (om welke reden dan ook), willen we graag met je meedenken over hoe die stap er technisch uit zou zien. Maar dat is jouw beslissing, niet een richting waar wij op aansturen.

---

## Woordenlijst

| Term | Wat het betekent |
|---|---|
| **MVP** | "Minimum Viable Product", de minimale versie waarmee je naar de markt kunt. Wij gebruiken het als synoniem voor "klaar voor lancering". |
| **Freemium** | Het verdienmodel waarbij een deel van het product gratis is en betalende gebruikers extra functies krijgen. |
| **WebMan** | De naam van het systeem waarop FrisBEE jouw platform heeft gebouwd. Het is hun eigen ontwerp en wordt alleen door hen onderhouden. |
| **Frontoffice** | Het beheerportaal waarin jij als eigenaar gebruikers, organisaties en instellingen kunt aanpassen. |
| **Reparatie vs. meerwerk** | Reparatie = herstel van iets dat de bouwer al had moeten leveren, kosteloos. Meerwerk = nieuwe wensen of uitbreidingen die je extra betaalt. |
