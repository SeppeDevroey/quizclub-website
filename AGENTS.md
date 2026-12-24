# AGENTS.md
Dit is de Node.js-website van de Quizclub: scores, archief en medailles.
De quizregels staan in README.md onder "Regels van de quiz".
De server staat in app.js, berekeningen in stats.js en bestanden voor de website in public/.
De laatste quizgegevens staan in data/scores.json; het archiefbestand is uitslagen.csv in de hoofdmap, niet in data/.
Start met `npm install`, kopieer `.env.example` naar `.env` en voer `node --env-file=.env app.js` uit.
Open daarna http://localhost:3000.
Voer tests uit met `node tests/test.js`.
Wijzig geen persoonlijke gegevens, vermeld nooit geheimen en gebruik voor levering geen `NOTES.txt`-codes.
Wijzig bestaande score-, archief- en configuratiegegevens alleen als dat expliciet gevraagd is.
