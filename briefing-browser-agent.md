# Briefing: Functionele & Technische Review ORganized Platform

## Context

Je bent een technische consultant die de SaaS-applicatie "ORganized" reviewt voor een klant (Loes Franse, eigenaar Lumenus B.V.). ORganized is een webapplicatie voor Nederlandse ondernemingsraden (works councils) die helpt bij het doorlopen van wettelijke procedures uit de Wet op de Ondernemingsraden (WOR).

De app is gebouwd door FrisBEE (een webbureau uit Vlissingen) met PHP, jQuery, en hun eigen CMS "WebMan". Het doel van deze review is bepalen of de applicatie klaar is als MVP (Minimum Viable Product) en wat er verbeterd moet worden.

---

## Inloggen

### Platform (klantversie)
**URL:** http://www.or-ganized.nl/platform/?first_key=3752AC11-EFE8-47C7-BF94-72627E01A0B8&second_key=DD92F606-E2AA-4574-BF73-B20C8D32A81C

Bij het beginscherm hoef je GEEN emailadres in te vullen. Er staan knoppen bovenaan waarmee je als een bepaalde rol kunt inloggen. Test alle rollen:

| Knop | Email (achterliggend) | Rol |
|---|---|---|
| Inloggen als voorzitter | voorzitter@frisbee.nl | Voorzitter van de OR |
| Inloggen als or | or@frisbee.nl | OR-lid |
| Inloggen als or john | john@frisbee.nl | OR-lid (2e lid, om ping-pong te testen) |
| Inloggen als bestuurder | manager@frisbee.nl | Bestuurder (directie) |
| Inloggen als organisatie | organisatie@frisbee.nl | Organisatie-admin |

### Admin/Frontoffice (beheerversie)
**URL:** https://www.or-ganized.nl/frontoffice
**Login:** loesfranse@lumenus.nu (wachtwoord onbekend, mogelijk kun je hier niet in)

### WebMan backend
**URL:** https://www.or-ganized.nl/beheer/
(Waarschijnlijk niet toegankelijk, maar documenteer wat je ziet)

---

## Wat je moet testen en documenteren

### FASE 1: Eerste indruk per rol

Log in als **elke rol** en documenteer per rol:
1. Wat zie je op het dashboard/homescreen?
2. Welke menu-items/navigatie is beschikbaar?
3. Welke tegels/modules/knoppen zijn zichtbaar?
4. Welke acties kun je ondernemen?
5. Is duidelijk wat je als gebruiker moet doen? (onboarding/uitleg)
6. Maak een screenshot van elke pagina die je bezoekt

### FASE 2: Adviesaanvraag workflow (art. 25 WOR) — DE BELANGRIJKSTE TEST

Dit is de kernfunctionaliteit. De adviesaanvraag is een "ping-pong" proces tussen bestuurder en OR. Het bestaat uit 8 stappen volgens de WOR:

1. **Besluit in voorbereiding (art 24)** — Bestuurder deelt idee met OR
2. **Adviesplichtige onderwerpen (art 25.1)** — Check of besluit adviesplichtig is
3. **Voorgenomen besluiten (art 25.2)** — Bestuurder dient formeel voorgenomen besluit in
4. **Inhoud adviesaanvraag (art 25.3)** — Check of aanvraag compleet is (beweegredenen, gevolgen, maatregelen, termijn)
5. **Adviesprocedure (art 25.4)** — OR-leden geven individueel hun oordeel
6. **Bestuursbesluit (art 25.5)** — Bestuurder formuleert definitief besluit
7. **Opschortingstermijn (art 25.6)** — Als OR-advies niet wordt overgenomen
8. **Beroepsrecht (art 26)** — OR kan in beroep gaan

**Test als bestuurder:**
- Start een nieuwe adviesaanvraag
- Vul alle velden in bij elke stap
- Test of je tussentijds kunt opslaan (BEKENDE BUG: als je "concept opslaan" drukt, raak je alle progressie kwijt omdat je eerst alle stappen moet invullen — documenteer dit exact)
- Probeer een adviesaanvraag te uploaden (PDF)
- Kijk of je de voortgang kunt zien

**Test als OR-lid (voorzitter + or-lid):**
- Kun je een binnenkomende adviesaanvraag zien?
- Kun je input geven per stap?
- Kun je zorgen/vragen noteren?
- Kun je aangeven of je een gesprek wilt?
- Worden individuele reacties verzameld?
- Is er een samenvatting-functie?
- Kun je akkoord geven op een samenvatting?

**Test het ping-pong proces:**
- Bestuurder dient aanvraag in → krijgt OR een melding?
- OR geeft reactie → kan bestuurder dit zien?
- Bestuurder beantwoordt vragen → komt dit terug bij OR?
- Werkt de voorwaardelijke flow? (stap 2 pas beschikbaar na stap 1, etc.)

### FASE 3: Instemmingsaanvraag workflow (art. 27 WOR)

Vergelijkbaar met adviesaanvraag maar voor instemming. Test:
- Is deze module aanwezig en werkend?
- Wat zijn de verschillen met de adviesaanvraag?
- Werkt de flow end-to-end?

### FASE 4: Reglement Generator

- Is er een reglement generator beschikbaar?
- Kun je bedrijfsgegevens invullen?
- Worden variabelen correct vervangen in het template?
- Kun je het resultaat downloaden/exporteren?
- Kwaliteit van de output?

### FASE 5: Overige modules

Documenteer of de volgende zaken bestaan in de app:
- Convenant generator
- Startende OR module
- Profiel OR-lid / "ben ik geschikt?" module
- Checklist functionaliteit
- Kennisbank / WOR-uitleg bij elke stap
- "Jip en Janneke" uitleg bij wetsartikelen

---

## Specifieke UX-problemen om te testen

### Kritieke bugs/issues (al bekend):
1. **Concept opslaan verliest data** — Als je bij een stap op "concept opslaan" klikt voordat alle stappen zijn ingevuld, gaat je progressie verloren. Test dit exact: vul stap 1 en 2 in, sla op als concept, ga terug — is je data er nog?
2. **Alle stappen verplicht vóór opslaan** — Check of je echt ALLES moet invullen voordat je kunt opslaan, of dat je per stap kunt opslaan.

### Andere UX-zaken om te checken:
3. Is het duidelijk welke stap actief is en welke al zijn afgerond?
4. Is er een voortgangsindicator (progress bar, stappen-overzicht)?
5. Zijn er bevestigingsmeldingen na acties (opslaan, versturen)?
6. Kun je terug navigeren naar eerdere stappen?
7. Is er een verschil tussen "concept opslaan" en "definitief versturen"?
8. Wat gebeurt er als je halverwege de browser sluit en terugkomt?
9. Is de interface bruikbaar op mobiel/tablet?
10. Zijn foutmeldingen duidelijk en in het Nederlands?
11. Worden email-notificaties verstuurd bij statuswijzigingen? (check in de interface of er iets over mail staat)
12. Is er een overzichtspagina van alle lopende procedures?
13. Kun je als OR-lid zien in welke stap van het proces je zit?
14. Is de WOR-wettekst beschikbaar bij elke stap?
15. Is er een "Jip en Janneke" (eenvoudige) uitleg naast de wettekst?

---

## Technische zaken om te documenteren

Bij elke pagina die je bezoekt:
1. **URL-structuur** — Hoe zijn pagina's georganiseerd?
2. **Laadtijd** — Hoe snel laadt de pagina?
3. **Console errors** — Open de browser console en noteer alle JavaScript errors
4. **Responsive design** — Schaal het venster naar mobiel-formaat, werkt het?
5. **Formulieren** — Welke validatie is er? Client-side, server-side, of beide?
6. **Sessie-handling** — Wat gebeurt er na lang inactief zijn?
7. **Navigatie** — Zijn er dode links of 404-pagina's?
8. **Bestandsuploads** — Kun je documenten uploaden? Welke formaten?
9. **Data export** — Kun je iets downloaden/exporteren (PDF, Word)?

---

## Gewenste output

Lever het volgende op:

### 1. Screenshot-documentatie
Per pagina een screenshot met annotaties van wat werkt en wat niet.

### 2. Functionaliteitsmatrix
Een tabel met:
| Functie | Aanwezig? | Werkend? | MVP-ready? | Opmerkingen |
|---|---|---|---|---|
| Adviesaanvraag starten (bestuurder) | Ja/Nee | Ja/Nee | Ja/Nee | ... |
| ... | | | | |

### 3. Bug-lijst
Genummerde lijst van alle gevonden bugs/issues, per stuk:
- Stappen om te reproduceren
- Verwacht gedrag
- Werkelijk gedrag
- Ernst (kritiek/hoog/medium/laag)

### 4. UX-bevindingen
Lijst van UX-problemen en verbetervoorstellen, geordend op prioriteit.

### 5. MVP-beoordeling
Conclusie: is dit platform klaar om als MVP naar betalende klanten te gaan?
- Wat werkt goed genoeg?
- Wat MOET eerst gefixt worden?
- Wat kan later (nice-to-have)?

---

## Achtergrondinfo: hoe een adviesaanvraag eruitziet in de praktijk

Een bestuurder stuurt zoiets als het volgende naar de OR (voorbeeld: splitsing van een afdeling):

- **Managementsamenvatting** — Korte samenvatting van het voorgenomen besluit
- **Aanleiding en vraagstelling** — Waarom dit besluit genomen wordt
- **Huidige situatie (IST)** — Organogram, huidige bezetting, functies
- **Gewenste situatie (SOLL)** — Nieuw organogram, nieuwe bezetting
- **Onderbouwing** — Link met strategie/koersplan
- **Planning** — Implementatiestappen en tijdlijn
- **Formele verwijzing** — "Conform artikel 25 lid 1 e WOR verzoeken wij de OR advies uit te brengen"

De app moet een bestuurder in staat stellen dit gestructureerd in te voeren, en de OR in staat stellen hier gestructureerd op te reageren.

---

## Vergelijking met de markt

Loes noemde **iBabs** als inspiratie (een vergadertool voor besturen/raden). Check eventueel hoe iBabs eruitziet qua UX om een benchmark te hebben voor wat ORganized zou moeten uitstralen.

---

## Belangrijke context

- De doelgroep (OR-leden) zijn vaak GEEN tech-savvy mensen. Het zijn gewone werknemers die naast hun baan in de OR zitten. De UX moet dus extreem intuïtief zijn.
- De app moet werken als een "stroomschema" — je weet altijd waar je bent in het proces.
- Prijs is EUR 1000/jaar per OR — dat moet de kwaliteit ook uitstralen.
- Er is GEEN concurrentie. Dit product bestaat nog niet. Maar dat betekent ook dat de eerste indruk cruciaal is.
- Loes is een startende ondernemer met beperkt budget. Feedback moet prioritized zijn: wat is kritiek vs. nice-to-have.
