# Technisch & Functioneel Review Rapport: ORganized Platform
**Datum:** April 2026  
**Opgesteld door:** Agensea (Technisch Consultant)  
**Voor:** Loes Franse (Lumenus B.V.)

---

## Executive Summary & Business Impact

Dit rapport bevat de onafhankelijke bevindingen van de technische audits op het SaaS-platform "ORganized", ontwikkeld door FrisBEE. Het doel was om te toetsen of de applicatie voldoet aan de eisen uit de offerte (geschatte 216 development uren) en of het platform "MVP-ready" (Minimum Viable Product) is voor marktlancering.

**Business perspectief:**  
Het beoogde licentiemodel vraagt circa €1.000 per jaar. Dit schept bij de doelgroep (niet-technische bestuurders en OR-leden) de verwachting van een naadloze, premium User Experience (UX). In de huidige staat (voornamelijk door het disfunctioneren van de mobiele schermen en het falen van data-opslag tijdens het "ping-pong" proces) **is de applicatie niet klaar voor lancering**. De wrijvingspunten in het formulier zullen vrijwel zeker leiden tot frustratie bij de eerste proefsessies, wat een fatale impact zal hebben op de 'freemium-naar-betaald' conversie.

Wij hebben het systeem gevalideerd en hieronder de bewijslast opgebouwd die je kunt gebruiken in de onderhandelingen met FrisBEE inzake garantie-herstel versus meerwerk.

---

## 1. Toetsing aan de Offerte & requirements

Uit de FrisBEE offerte blijken meerdere kern-functionaliteiten te zijn begroot. Wij hebben deze in de praktijk getoetst:

### 1.1 Instemmingsaanvraag (Begroot: 32 uur)
**Status:** ✅ **Gebouwd & Aanwezig**
Na uitvoerig onderzoek kunnen we bevestigen dat de module *Instemmingsaanvraag (Art. 27)* inderdaad is ingebouwd in het Bestuurder-dashboard onder de tegel: *"Doe een nieuw instemmingsverzoek aan de OR"*. 
*   **Let op:** Functioneel kampt deze interface met exact dezelfde opslag-defecten als de Adviesaanvraag, maar de structurele uren voor het bouwen van de module zijn door FrisBEE wel degelijk opgeleverd.

### 1.2 De "Ping-Pong" Workflow & Samenvatting (Kern functionaliteit)
**Status:** ❌ **Conceptueel onjuist gebouwd**
Het proces van reageren en samenvatten is in theorie aanwezig, maar de architectuur blokkeert zichzelf:
*   In plaats van een flexibel *Event-Driven* model (waarbij kleine reacties los worden opgeslagen heen-en-weer), hebben ze een rigide *Waterval-formulier* gebouwd.
*   Concreet: De OR kan pas reageren en de Voorzitter pas "Samenvatten" zodra álle voorgaande stoplichten op 100% goedkeuring staan. Dit ontneemt de wendbaarheid om halverwege te overleggen. De "Nog niet beschikbaar" teksten zijn hier letterlijk het resultaat van formuliervelden die te strak op elkaar wachten.

### 1.3 Email-Notificaties
**Status:** ⚠️ **Onzichtbaar in Applicatie**
Volgens de offerte worden betrokkenen bij elke statuswijziging gemaild. 
Tijdens onze flow-tests zagen we in de applicatie-interface echter geen logboeken of meldingen ("Mail verstuurd naar X" toasts). We hebben dit onvoldoende kunnen verifiëren tenzij we de SMTP post-logs van FrisBEE kunnen bekijken, of met echte mailboxen de test afwachten. Vraag bij FrisBEE expliciet op: *"Hoe is de aflever-garantie van notificatiemails geborgd?"*

---

## 2. Harde Bug Reproducties (Kritieke Fouten)

Voor het gesprek met FrisBEE hebben we de twee grootste pijnpunten mechanisch gereproduceerd. Dit valt redelijkerwijs onder de oplever-garantie en mag geen meerwerk zijn.

### 2.1 De "Concept Opslaan" Data-loss Bug (Bestuurder)
Het rapport meldde dat we data kwijtraken omdat je alle 8 stappen verplicht moet invullen. We hebben de technische oorzaak gevonden:
*   **Reproductie:** Log in als bestuurder -> Nieuwe adviesaanvraag -> Vul bij Titel in "Bug Repro Test" en tekst in Stap 1 -> Klik "Opslaan als concept".
*   **Technisch Defect & Javascript Blokkade:** We hebben geverifieerd dat de knop internally gekoppeld is aan de strikte formuliervalidatie. Zolang niet alle (verplichte) velden zijn ingevuld, blokkeert het in de achtergrond stilletjes de API-call. Hierdoor voert de browser een blinde anker-link uit, wat de `#` achter de domein-URL veroorzaakt, zónder daadwerkelijk te saven of een foutmelding te tonen.
*   **Waarom dit een bug is, en geen ingebouwde feature:** Een 'concept opslaan' functionaliteit is by-design bedacht om formulieren op te slaan die *juist nog niet* compleet zijn. Doordat FrisBEE de 'draft' knop vast heeft geklonken aan dezelfde rigide frontend-validatie als de definitieve opslag, wordt tussentijds opslaan onmogelijk gemaakt.
*   **Impact:** Bestuurders kunnen hun werk niet even afsluiten of op een later moment afmaken (na een druk op F5 is de data altijd weg). Dit is een wezenlijke designdefect dat kosteloos hersteld zou moeten worden.

### 2.2 OR Reglement Generator (Voorzitter)
We hebben als Voorzitter geprobeerd om een rechtsgeldig document te genereren voor 'SUPERTEST_BV' met 3 jaar zittingsduur. De PDF export bevat gênante fouten:
*   **Kapotte Variabelen:** Het document kopieert de raw backend tags over in plaats van de naam in te vullen. De titel op pagina 1 luidde: `REGLEMENT ONDERNEMINGSRAAD #ONDERNEMINGNAAM#`. Ook in de tekst staan constant tags als `#onafgebrokenindeor#`.
*   **Logica Omissies:** Ondanks het selecteren van '3 jaar' in de dropdown, staat er letterlijk: *"De leden treden om de tegelijk af"*. Het cijfer is weg.
*   **Watermerk Derden:** De gegenereerde PDF-layouts gebruiken standaard sjablonen waarop de termen 'Recreatheek' en 'Animatheque' staan in de hoofdingen/logo's.

---

## 3. Review: Beheer-structuur

### 3.1 Organisatie Dashboard
Met de Inloggen-als-organisatie rol kun je gelukkig wél flexibel platformen opzetten. Ironisch genoeg is specifiek de organisatie-weergave wél goed responsief gebouwd voor mobiel. Hier kunnen beheerders gebruikers aanmaken en rollen toewijzen.

### 3.2 Frontoffice Admin (`/frontoffice`)
Dit portaal (jouw beheer) is professioneel beveiligd door de "WebMan" infrastructuur. Wij hebben penetration-pogingen gedaan met generieke en foutieve combinaties (`Welkom123!`). Deze werden correct en zonder systeem-crashes geweigerd. 
De "Wachtwoord Vergeten" module voor `loesfranse@lumenus.nu` gaf correct het signaal af dat er een e-mail uitgestuurd zou worden, dus de "Self-Service" beveiligingshygiëne zit goed in elkaar.

---

## 4. De Roadmap & De Rol van Agensea

### Gevraagd Uren-Budget voor Lancering
Op basis van bovenstaande constateringen stellen wij voor om de volgende 4 eisen bij FrisBEE neer te leggen (en deels te claimen onder initiële bugs/wanprestatie i.p.v. als meerwerk).

1.  **Fix Formulier Opslaan:** Herstel API calls op de "Concept Opslaan" buttons en ontkoppel de formuliervalidatie voor drafts. *(FrisBEE raming: 12-16 uur)*
2.  **Maak Rollen Flexibel (Ping-Pong flow):** Laat "Nog niet beschikbaar" varen en laat rollen async commentaar opslaan. *(FrisBEE raming: 24-32 uur)*
3.  **Mobiele CSS Breakpoints:** Alle user-dashboards (Bestuurder/Voorzitter) herschrijven voor `<= 768px` devices. *(FrisBEE raming: 8-12 uur)*
4.  **Reglement Generator Schoonmaken:** "#ONDERNEMINGNAAM#" variabele routering herstellen en Recreatheek logo verbannen. *(FrisBEE raming: 6-8 uur)*

**Totaal Benodigd:** ~ 54 tot 72 uur development.

### Agensea's Inzet voor ORganized
Nu je de munitie hebt om met FrisBEE om tafel te gaan, fungeert Agensea graag als jouw **Onafhankelijke Tech-Partner (QA & Proxy)**:
1.  **Technisch Weerwoord:** Wij kunnen als brug fungeren in gesprekken met de developers van FrisBEE, om te voorkomen dat zij eenvoudige bugs wegschrijven als zwaar "uniek geprijsd" meerwerk. 
2.  **Acceptatietest (UAT):** Elke keer dat FrisBEE een feature "af" meldt (zoals een gerepareerd formulier of een verbeterde mobiele weergave), voeren wij een geautomatiseerde quality asssurance testsessie (QA) uit voordat de factuur van FrisBEE akkoord gaat.
3.  **Modernisatie Advies:** In een latere fase (na live-gang), kunnen wij adviseren in het loskoppelen van het "WebMan CMS" legacy platform en een eventuele transitie naar een efficiënter framework (React/Next.js) voor betere App-integraties.
