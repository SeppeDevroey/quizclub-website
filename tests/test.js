import {
  getTot,
  medaille,
  winnaar,
  aantalGeslaagden,
  gemiddelde,
  avondMetMeesteMedailles
} from '../stats.js';

let fouten = 0;
let totaal = 0;

function check(naam, verwacht, werkelijk) {
  totaal++;
  if (werkelijk === verwacht) {
    console.log('OK - ' + naam);
  } else {
    console.log('FOUT - ' + naam + ': verwacht ' + JSON.stringify(verwacht) +
      ', gekregen ' + JSON.stringify(werkelijk));
    fouten++;
  }
}

check('totaal van twee rondes', 31, getTot({ r1: 14, r2: 17 }));

check('gemiste ronde telt als 0', 18, getTot({ r1: 18, r2: 0 }));

check('medaille goud vanaf 35', 'goud', medaille(35));
check('medaille goud boven 35', 'goud', medaille(36));
check('medaille zilver vanaf 30', 'zilver', medaille(30));
check('medaille brons vanaf 25', 'brons', medaille(25));
check('geen medaille onder 25', '', medaille(24));

check('aantal geslaagden vanaf 20', 2,
  aantalGeslaagden([
    { r1: 10, r2: 10 },
    { r1: 14, r2: 5 },
    { r1: 20, r2: 1 },
    { r1: 19, r2: 0 }
  ]));

const gelijkeTotaalLijst = [
  { naam: 'Eerste', r1: 16, r2: 14 },
  { naam: 'Hoogste ronde 2', r1: 15, r2: 15 }
];
check('gelijk totaal wint hoogste ronde 2',
  gelijkeTotaalLijst[1],
  winnaar(gelijkeTotaalLijst));

check('gemiddelde van drie spelers', 30,
  gemiddelde([
    { r1: 10, r2: 10 },
    { r1: 15, r2: 15 },
    { r1: 20, r2: 20 }
  ]));

const medailleAvonden = [
  { datum: '2025-01-10', naam: 'A', r1: 20, r2: 20 },
  { datum: '2025-01-10', naam: 'B', r1: 15, r2: 15 },
  { datum: '2025-01-10', naam: 'C', r1: 10, r2: 10 },
  { datum: '2025-02-14', naam: 'D', r1: 18, r2: 17 },
  { datum: '2025-02-14', naam: 'E', r1: 12, r2: 12 },
  { datum: '2025-03-21', naam: 'F', r1: 20, r2: 5 },
  { datum: '2025-03-21', naam: 'G', r1: 10, r2: 10 }
];

const besteMedailleAvond = avondMetMeesteMedailles(medailleAvonden);
check('datum van avond met de meeste medailles', '2025-01-10', besteMedailleAvond.datum);
check('aantal medailles van winnende avond', 2, besteMedailleAvond.aantal);

const gelijkeMedailleAvonden = [
  { datum: '2025-01-10', naam: 'A', r1: 20, r2: 16 },
  { datum: '2025-02-14', naam: 'B', r1: 15, r2: 20 }
];
check('eerste avond bij gelijke medailletelling',
  gelijkeMedailleAvonden[0].datum,
  avondMetMeesteMedailles(gelijkeMedailleAvonden).datum);

check('gemiste ronde telt niet als medaille', '',
  medaille(getTot({ r1: null, r2: 24 })));

console.log(totaal + ' tests uitgevoerd, ' + (totaal - fouten) + ' OK, ' + fouten + ' FOUT');

if (fouten > 0) {
  process.exitCode = 1;
}
