# Team Briefing: ORganized Project (Lumenus B.V.)

**Datum:** April 2026
**Geschreven door:** Jorian
**Status:** Review afgerond, rapport klaar voor oplevering aan klant

---

## 1. De klant

**Loes Franse** is eigenaar van **Lumenus B.V.** Ze is ambtelijk secretaris en adviseur medezeggenschap. Ze werkt al jaren met ondernemingsraden (OR's) en ziet dagelijks hoe OR's het wiel opnieuw uitvinden. Dat frustreerde haar genoeg om er een product van te maken.

- **Contact:** loesfranse@lumenus.nu / 06-53710328
- **Website:** www.lumenus.nu (doorgelinkt naar www.loesfranse.nl)
- **Persoonlijkheid:** Creatief, gedreven, doorzetter. Geen technisch profiel. Startende ondernemer, budgetbewust. Ze zei letterlijk dat ons uurtarief "vrij pittig" is en dat ze "zenuwachtig zou worden als er van tevoren geen afspraken over gemaakt zijn."
- **Hoe we haar kennen:** Jorian heeft een kennismakingsgesprek gehad op 7 april 2026. Ze heeft ons vervolgens alle documentatie gestuurd.

---

## 2. Het product: ORganized

**Wat het is:** Een SaaS-app (www.or-ganized.nl) voor ondernemingsraden in Nederland. De app digitaliseert de wettelijke procedures uit de WOR (Wet op de Ondernemingsraden).

**Het kernidee:** Als een bestuurder een besluit wil nemen (bijv. afdeling opsplitsen, nieuw beleid invoeren), moet de OR daar formeel advies of instemming over geven. Dit is nu een rommelig proces van Word-documenten, eindeloze mailketens, en vergaderingen. ORganized maakt hier een digitale workflow van: bestuurder dient aanvraag in, OR-leden reageren, er wordt samengevat, er wordt gestemd. Alles gestructureerd en traceerbaar.

**Business model:** Freemium. Gratis modules (reglement generator, startende OR) trekken gebruikers aan. Betaalde modules (adviesaanvraag art. 25, instemmingsaanvraag art. 27) kosten EUR 1.000/jaar per OR.

**De markt:**
- 12.000 ondernemingsraden in Nederland
- 85.000 OR-leden
- 4.000 ambtelijk secretarissen
- **Nul concurrentie.** Er bestaat geen enkele andere software voor OR-specifieke processen.

---

## 3. De huidige developer: FrisBEE

**Wie:** FrisBEE is een webbureau uit Vlissingen, eigenaar Elco Simon. Ze bouwen websites en webapplicaties op hun eigen CMS genaamd "WebMan".

**Wat ze gebouwd hebben:**
- Het hele ORganized platform op WebMan (proprietary PHP CMS)
- Tech stack: PHP, jQuery, MySQL, server-rendered HTML pages
- Offerte: 216 basisuren + 32 optionele uren (instemmingsmodule)

**De relatie:** Loes en Elco werken al samen sinds 2024. Elco staat ook in haar business plan als "samenwerkingspartner". De relatie lijkt goed maar er is een duidelijke kenniskloof: Loes kan technisch niet beoordelen of het werk goed is opgeleverd.

---

## 4. Wat wij hebben gedaan

### Fase 1: Documentatie review
Loes stuurde ons:
- Haar business plan (februari 2025, 27 pagina's)
- De FrisBEE-offerte (7 pagina's, offerte 202403.06v2)
- Een voorbeeld-adviesaanvraag (geanonimiseerd, 11 pagina's)
- Toegang tot het platform (demo-accounts voor alle rollen)
- Toegang tot de admin/frontoffice

### Fase 2: Technische analyse
We hebben het platform van buitenaf geanalyseerd:
- robots.txt lezen (onthult directorystructuur: /Frisbee/, /PHPExcel/, /Mollie/, etc.)
- WebMan 2026 ge-identified als backend CMS via /beheer/
- Login-pagina's geanalyseerd (jQuery noConflict, geen CSRF tokens zichtbaar, hardcoded demo-credentials in client-side JS)
- Homepage (or-ganized.nl) toont "Binnenkort beschikbaar", dus er is geen marketing-landingspagina

### Fase 3: Functionele browser-tests
Via geautomatiseerde browser-tests (Playwright) hebben we het platform als gebruiker doorlopen:
- Ingelogd als alle 5 rollen (voorzitter, OR-lid, OR-lid John, bestuurder, organisatie)
- Adviesaanvraag-flow getest (stappen doorlopen, concept opslaan, etc.)
- Reglement generator volledig doorgelopen met testdata
- Instemmingsaanvraag gelokaliseerd (zit op bestuurder-dashboard)
- Mobiele responsiveness getest
- Frontoffice/admin beveiliging getest (wachtwoord-brute-force, password reset)

---

## 5. De belangrijkste bevindingen

### Showstoppers (platform is NIET MVP-ready)

1. **Concept opslaan werkt niet.**
   De "Opslaan als concept" knop deelt dezelfde JavaScript-validatie als "Definitief versturen". Als niet alle 8 stappen zijn ingevuld, blokkeert het script stilletjes de API-call. De pagina scrollt naar een foutmelding (vandaar de # in de URL), maar veel gebruikers missen dit. Na F5 ben je alles kwijt. Er is ook geen "weet je het zeker?" popup bij het verlaten van de pagina.

2. **Mobiele weergave is kapot.**
   Op schermen <768px klapt de CSS-grid ineen. Teksten als "WELKOM" worden letter voor letter verticaal weergegeven. Onbruikbaar. Ironisch genoeg werkt het organisatie-admin dashboard WEL responsive.

3. **Workflow is te rigide.**
   Het adviesproces is gebouwd als waterval-formulier (stap 1 moet 100% af voor stap 2 ontgrendelt). In de praktijk is het WOR-proces iteratief (ping-pong). OR-leden zien "Nog niet beschikbaar" zonder te weten wie er aan zet is.

4. **Reglement generator output is kapot.**
   Variabelen als #ONDERNEMINGNAAM# blijven onvervangen in de PDF. Rekenlogica faalt ("De leden treden om de tegelijk af" i.p.v. "om de 3 jaar"). PDF bevat logo's van "Recreatheek/Animatheque" (ander FrisBEE-project).

5. **Interface is half Engels.**
   "Nee adviesaanvragen Gevonden" (moet: Geen), "New adviesaanvraag" (half Engels), "Toon voilledig" (typo).

### Wat WEL werkt
- Desktop-weergave oogt netjes, huisstijl is herkenbaar
- Rolgebaseerde authenticatie werkt correct
- Wachtwoord-vergeten flow functioneert
- Admin/frontoffice beveiliging is goed (blokkeert brute-force)
- Instemmingsmodule IS gebouwd (onder "Doe een nieuw instemmingsverzoek aan de OR")
- Organisatie-dashboard werkt inclusief responsive, kan gebruikers/rollen beheren

---

## 6. Strategische situatie

### Vendor lock-in
Het platform draait op WebMan, een proprietary CMS. Loes is voor ELKE aanpassing afhankelijk van FrisBEE. Er is geen open codebase, geen standaard framework, geen API-laag. Dit is werkbaar zolang de relatie goed is, maar het is een plafond voor de ambities (AI-integratie, mobiele app, internationale uitrol).

### De technologie is verouderd
De offerte is uit mei 2024. Het platform is gebouwd op technologie die toen al niet state-of-the-art was. In 2026 met AI-ondersteunde development kun je een betere versie bouwen in minder tijd, op open standaarden, met API-first architectuur.

### Twee routes vooruit
We hebben Loes twee routes voorgelegd:
- **Route A (korte termijn):** Fix de bugs bij FrisBEE (54-72 uur), valideer de markt, en bouw later eventueel om
- **Route B (middellange termijn):** Herbouw op moderne stack (Next.js, Supabase, Tailwind + AI-tooling), vergelijkbare of lagere uren, maar toekomstbestendig

Ons advies: begin met route A (garantie-fixes), maar verken parallel route B.

---

## 7. Ons rapport

Het rapport staat in `index.html` (16 pagina's, Agensea-huisstijl, PDF-ready). Inhoud:

1. Management Samenvatting
2. Context & Scope
3. Functionele Bevindingen (4 pagina's: concept-opslaan bug, waterval-workflow, reglement generator, vertaalproblemen, ontbrekende modules)
4. Technische Architectuur (stack, vendor lock-in, mobiele weergave)
5. Toetsing aan de Offerte (tabel met elke geoffreerde functie vs. status)
6. MVP-Beoordeling (functionaliteitsmatrix + business case impact)
7. Strategische Afweging: Fixen of Herbouwen?
8. Roadmap naar Lancering (5 fixes met ureninschattingen, totaal 54-72 uur FrisBEE)
9. Vervolgstappen, Kostenraming & Samenwerking (inclusief onze uurtabel)

### Kostenraming die we Loes hebben voorgelegd:
| Activiteit | Uren | Kosten |
|---|---|---|
| Voorbereiding + begeleiding gesprek FrisBEE | 2-3 uur | EUR 190-285 |
| QA-hertest per FrisBEE-oplevering | 3-4 uur | EUR 285-380 |
| UX-wireframes voor verbeterde workflow | 6-8 uur | EUR 570-760 |
| Strategisch advies (architectuur, AI, herbouw) | 4-6 uur | EUR 380-570 |

---

## 8. Wat Loes van ons verwacht

Uit haar mails:
1. **Eerste bevindingen** na het lezen van alle info (dit rapport)
2. **Duidelijke kostenraming** van onze consultancy-uren (staat in rapport)
3. **Eerlijk advies** of het product klaar is (nee, met concrete uitleg waarom)
4. Eventueel een **vervolgafspraak** om e.e.a. toe te lichten (ze bood dit zelf aan)

Ze verwacht NIET dat wij het platform herbouwen. Ze verwacht advies. Maar de deur naar meer werk staat open via het "fixen of herbouwen" hoofdstuk en onze positionering als AI-first agency.

---

## 9. Volgende stappen

1. **Rapport sturen naar Loes** met een korte begeleidende mail
2. **Vervolgafspraak plannen** om het rapport door te lopen
3. **Gesprek FrisBEE voorbereiden** als Loes daar hulp bij wil
4. **Route B verkenning** als ze openstaat voor herbouw op moderne stack

---

## 10. Bestanden in deze folder

| Bestand | Wat het is |
|---|---|
| `index.html` | Het klant-rapport (16 pagina's, Agensea-stijl, open in browser) |
| `review_rapport.md` | Ruwe technische bevindingen van de browser-tests |
| `briefing-browser-agent.md` | De opdracht die we aan de geautomatiseerde browser-tester gaven |
| `BRIEFING-TEAM.md` | Dit document |
| `MAILVERKEER.md` | Volledig mailverkeer met Loes |
| `BRONNEN.md` | Overzicht van alle documenten die Loes ons stuurde |
