export function getTot(p) {
  let r1 = p.r1 == null ? 0 : p.r1;
  let r2 = p.r2 == null ? 0 : p.r2;
  return r1 + r2;
}

export function medaille(t) {
  if (t >= 35) {
    return 'goud';
  } else if (t >= 30) {
    return 'zilver';
  } else if (t >= 25) {
    return 'brons';
  }
  return '';
}

export function winnaar(lijst) {
  let w = lijst[0];
  for (let i = 0; i < lijst.length; i++) {
    let x = getTot(lijst[i]);
    let wTotaal = getTot(w);
    let r2 = lijst[i].r2 == null ? 0 : lijst[i].r2;
    let wR2 = w.r2 == null ? 0 : w.r2;
    if (x > wTotaal || (x == wTotaal && r2 > wR2)) {
      w = lijst[i];
    }
  }
  return w;
}

export function aantalGeslaagden(lijst) {
  let geslaagd = 0;
  for (let i = 0; i < lijst.length; i++) {
    let t = getTot(lijst[i]);
    if (t >= 20) geslaagd++;
  }
  return geslaagd;
}

export function gemiddelde(lijst) {
  let s = 0;
  for (let i = 0; i < lijst.length; i++) {
    s = s + getTot(lijst[i]);
  }
  return s / lijst.length;
}

export function avondMetMeesteMedailles(lijst) {
  let avonden = {};

  for (let i = 0; i < lijst.length; i++) {
    let spel = lijst[i];
    if (!avonden[spel.datum]) {
      avonden[spel.datum] = { datum: spel.datum, aantal: 0, spelers: [] };
    }
    if (medaille(getTot(spel)) != '') {
      avonden[spel.datum].aantal++;
      avonden[spel.datum].spelers.push(spel);
    }
  }

  let beste = { datum: null, aantal: 0, spelers: [] };
  let gevonden = false;
  let datums = Object.keys(avonden);
  for (let i = 0; i < datums.length; i++) {
    let avond = avonden[datums[i]];
    if (!gevonden || avond.aantal > beste.aantal) {
      beste = avond;
      gevonden = true;
    }
  }
  return beste;
}
