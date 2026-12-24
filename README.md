# Quizclub-website: een oefenproject

> **Dit project is bewust slecht gemaakt.** Het is een oefening voor het opleidingsonderdeel *AI in Programming* aan de Erasmushogeschool Brussel. Gebruik het niet als voorbeeld van goede code.

## Waarvoor dient deze repository?

Wie programmeert, begint zelden met een lege map. Meestal neem je een project over van iemand anders: met fouten, zonder tests, met uitleg die niet meer klopt. In deze oefening leer je zo'n project overnemen, en het klaarmaken voor een collega en voor een agent.

Daarom ontbreekt er veel, en staat er veel fout. Dat is de bedoeling. Er zijn geen tests. Alle code staat in één bestand. Er zitten fouten in de berekeningen en in de veiligheid. De uitleg van de vorige beheerder klopt niet meer. Wat er precies mis is, zoek je zelf: dat is de oefening.

Alle namen, scores en codes in dit project zijn verzonnen.

## Hoe gebruik je deze repository?

1. Maak een **fork** naar je eigen GitHub-account.
2. Werk in je fork, en volg de oefeningen van module 8 op Canvas.
3. Lever de URL van je fork in.

Stuur geen pull requests naar deze repository. Je werk blijft in je eigen fork.

---

# Website van de quizclub

De website toont de resultaten van de laatste quizavond, biedt een overzicht van
het archief en maakt het mogelijk om de resultaten per speler te bekijken.

## Starten

1. Installeer de afhankelijkheden:

   ```bash
   npm install
   ```

2. Maak een lokaal configuratiebestand:

   ```bash
   copy .env.example .env
   ```

3. Vul in `.env` achter `SITE_CODE=` de clubcode in. Houd `.env` lokaal en deel hem niet.

4. Start de server:

   ```bash
   node --env-file=.env app.js
   ```

5. Open in je browser:

   ```text
   http://localhost:3000
   ```

## Tests uitvoeren

Voer vanuit de hoofdmap van het project het volgende commando uit:

```bash
node tests/test.js
```

Het commando toont per controle of de berekening lukt. Het eindigt met een
foutstatus als een of meerdere controles mislukken.

## Bestand met de quizgegevens

De resultaten van de laatste quizavond staan in `data/scores.json`.

De gegevens van het archief staan in `uitslagen.csv`. Deze bestanden worden
doorgezocht door `app.js`; de berekeningen staan in `stats.js`.

## Regels van de quiz

- Er zijn 2 rondes.
- Elke ronde krijgt een score van 0 tot en met 20 punten.
- Het totaalscore is de som van ronde 1 en ronde 2.
- Een speler is geslaagd bij een totaalscore van minstens 20 punten.
- De gemiddelde score is de som van alle totaalscores gedeeld door het aantal spelers.
- Een gemiste ronde telt als 0 punten.
- De medailles zijn:
  - Goud vanaf 35 punten.
  - Zilver vanaf 30 punten.
  - Brons vanaf 25 punten.
- De winnaar heeft de hoogste totaalscore.
- Bij een gelijke totaalscore wint de speler met de hoogste score in ronde 2.
- Als ook ronde 2 gelijk is, wint de eerste speler in de lijst.
- een pagine die toont de avond waar de meeste medialles verdient zijn, als meerdere avonden de hoogste verdiende medialles dan is de eerste avond in orde getoont

## Pagina's

- `/` toont de resultaten van de laatste quizavond.
- `/archief` toont het overzicht van alle quizavonden.
- `/speler?naam=<naam>` toont de resultaten van een speler.
- `/avond-meeste-medailles` toont de eerste quizavond met het hoogste aantal verdiende medailles.
- `/admin/publiceer` toont de pagina voor het publiceren van een uitslag.

## AI gebruik

AI is tot nu toe gebruikt voor het herschrijven en verduidelijken van deze
projectdocumentatie. AI-aanbevelingen moeten door een ontwikkelaar gecontroleerd
worden voordat ze in de applicatie worden toegepast.
AI heeft een feature aangemaakt voor een pagina die de avond met de meeste verdiente medialles toont.
