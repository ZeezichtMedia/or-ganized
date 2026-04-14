# Bronnen & Documentatie: ORganized Project

Overzicht van alle documenten en bronnen die we hebben ontvangen en gebruikt.

---

## Van Loes ontvangen

### 1. Business Plan ORganized (februari 2025)
- **Type:** PDF, 27 pagina's
- **Status:** VERTROUWELIJK
- **Inhoud:** Missie/visie, marktanalyse (12.000 OR's, 85.000 leden), product roadmap 2027-2031, SWOT-analyse, 6 buyer persona's, marketing plan (4P's, customer journey), financieel plan (EUR 120K omzet in 2026, groeiend naar EUR 1.9M in 2032), toekomstvisie (AI, community, internationale uitrol)
- **Let op:** Bevat verouderde jaartallen (plan is een paar jaar oud), maar ambities zijn ongewijzigd

### 2. FrisBEE Offerte (202403.06v2, mei 2024)
- **Type:** PDF, 7 pagina's
- **Inhoud:** Technische beschrijving van het te bouwen platform, ureninschatting per onderdeel, hosting/licentiekosten
- **Key cijfers:**
  - Grafische vormgeving: 24 uur
  - CSS/HTML: 16 uur
  - PHP programmeren: 120 uur
  - Database: 24 uur
  - Testen: 16 uur
  - Uitleg + overleg: 16 uur
  - **Totaal basis: 216 uur**
  - Optie instemmingsmodule: 32 uur
  - Hosting: EUR 500/jaar + EUR 35 domeinregistratie
  - Licentie WebMan: EUR 550 of EUR 1.375/jaar (afhankelijk van variant)
- **Betalingsvoorwaarden:** 50% voorschot, 50% na oplevering. Tot 10% overschrijding is acceptabel.

### 3. Voorbeeld Adviesaanvraag (geanonimiseerd)
- **Type:** PDF-achtig document, ~11 pagina's
- **Inhoud:** Echte adviesaanvraag over splitsing afdeling Vastgoed & Wonen bij fictieve woningcorporatie "WoonMaat" in "Lindehaven aan Zee"
- **Nut:** Toont hoe een adviesaanvraag er in de praktijk uitziet (IST/SOLL organogrammen, functielijsten, planning, WOR-verwijzing). Dit is wat een bestuurder in de app zou moeten kunnen invoeren.

### 4. Platform toegang
- **Platform URL:** `http://www.or-ganized.nl/platform/?first_key=3752AC11-EFE8-47C7-BF94-72627E01A0B8&second_key=DD92F606-E2AA-4574-BF73-B20C8D32A81C`
- **Demo-accounts:** Knoppen bovenaan de loginpagina (voorzitter, OR-lid, OR-lid John, bestuurder, organisatie)
- **Admin/frontoffice:** `https://www.or-ganized.nl/frontoffice` (login: loesfranse@lumenus.nu, wachtwoord onbekend)
- **WebMan backend:** `https://www.or-ganized.nl/beheer/` (niet toegankelijk voor ons)

---

## Zelf onderzocht

### 5. Technische analyse platform
- robots.txt geanalyseerd (directories: /beheer/, /ontwikkeling/, /classes_default/, /PHPExcel/, /Mollie/, /Frisbee/, /FrisbeeGen/)
- WebMan 2026 geidentificeerd als CMS via /beheer/ loginpagina
- Login-mechanisme: jQuery noConflict, loginAs() functie met hardcoded demo-emails
- Homepage or-ganized.nl: "Binnenkort beschikbaar"

### 6. Geautomatiseerde browser-tests
- Uitgevoerd via Playwright browser-agent
- Alle 5 rollen doorgetest
- Adviesaanvraag-flow, reglement generator, instemmingsaanvraag, mobiele responsiveness
- Screenshots en recordings gemaakt (gelogd in agent workspace)

### 7. Referentie: iBabs
- Door Loes zelf genoemd als inspiratie
- Vergaderplatform voor besturen/raden
- Benchmark voor UX-niveau waar ORganized naartoe moet

---

## Onze deliverables

| Bestand | Beschrijving |
|---|---|
| `index.html` | Klant-rapport, 16 pagina's in Agensea-stijl |
| `review_rapport.md` | Ruwe technische bevindingen browser-tests |
| `briefing-browser-agent.md` | Opdracht voor geautomatiseerde browser-tester |
| `BRIEFING-TEAM.md` | Interne teambriefing (dit project) |
| `MAILVERKEER.md` | Chronologisch mailverkeer met Loes |
| `BRONNEN.md` | Dit document |
