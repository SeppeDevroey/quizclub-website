# Website van de quizclub

website voor de quizclub. toont de scores van de laatste quizavond en het archief van alle avonden.

## starten

```
npm install
cp .env.example .env
```

zet daarna de code van de club in .env, achter SITE_CODE= (de code staat in NOTES.txt). start dan de server:

```
node --env-file=.env app.js
```

ga dan naar http://localhost:8080

## regels van de quiz

- 2 rondes, elke ronde 0 tot en met 20 punten
- totaal = ronde 1 + ronde 2
- geslaagd met een totaal van minstens 20
- gemiddelde = alle totalen samen, gedeeld door het aantal spelers
- een gemiste ronde telt als 0
- medailles: goud vanaf 35, zilver vanaf 30, brons vanaf 25
- winnaar = hoogste totaal. bij een gelijk totaal wint de hoogste score in ronde 2. is dat ook gelijk, dan de eerste in de lijst

## publiceren

ga naar /admin/publiceer, dan gaat de uitslag naar de website van de club. de code staat in .env.

## todo

zie NOTES.txt
