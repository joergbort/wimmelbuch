'use strict';
// ---------- Bilder und Suchlisten ----------
const EINFACH = ['Dackel', 'Katze', 'Hund', 'Fahrrad', 'Ball', 'Wassermelonen', 'Kürbis', 'Gießkanne', 'Rettungsring', 'Krebs', 'Uhr', 'Ente', 'Bananen', 'Akkordeon', 'Erdbeertorte', 'Luftballon', 'Regenschirm', 'Eimer mit Fischen', 'Baguettes im Korb'];
const MITTEL = ['Dackel', 'Kaktus', 'Koffer', 'Staffelei', 'Kinderwagen', 'Huhn', 'Tafel', 'Schmetterling', 'Roller', 'Heißluftballon', 'Krake', 'Seestern', 'Hut mit Münzen', 'Wetterhahn', 'Waage', 'Fass', 'Honig', 'Donuts', 'Teddybär', 'Ananas', 'Hase', 'Fotoapparat', 'Schlüssel'];
const SCHWER = ['Igel', 'Maus', 'Marienkäfer', 'Handschuh', 'Schlüssel', 'Drachen', 'Straßenkreide', 'Milchkanne', 'Spatz', 'Biene', 'Seestern', 'Geldbörse', 'Marmelade', 'Camembert', 'Schubkarre mit Gemüse', 'Wetterhahn', 'Teddybär', 'Krake', 'Muffins', 'Garnelen', 'Lupe', 'Hase', 'Fotoapparat', 'Honig', 'Hut mit Münzen', 'Gugelhupf'];
const FLUG_EINFACH = ['Doppeldecker', 'Hubschrauber', 'Luftschiff', 'Tower', 'Feuerwehrauto', 'Tankwagen', 'Windsack', 'Fluggasttreppe', 'Ritter', 'Pinguin', 'Giraffe', 'Papagei', 'Gitarre', 'Surfbrett', 'Skier', 'Cellokasten', 'Teddybär', 'Getränkeautomat', 'Globus', 'Schwimmring', 'Dinosaurier', 'Gartenzwerg', 'Kaktus', 'Kaffeemaschine', 'Erdbeertorte', 'Milchshake', 'Bauklötze', 'Wasserspender'];
const FLUG_MITTEL = ['Fallschirmspringer', 'Luftballon', 'Radarschüssel', 'Astronautin', 'Fernglas', 'Schlitten', 'Kuckucksuhr', 'Schildkröte', 'Goldfisch', 'Wecker', 'Trompete', 'Angel', 'Taucherbrille', 'Schwimmflossen', 'Fußball', 'Koala', 'Papierflieger', 'Regenschirm', 'Sandeimer', 'Quietscheente', 'Spielzeugauto', 'Banane', 'Schwert', 'Kaktus', 'Globus', 'Gartenzwerg', 'Papagei', 'Teekanne', 'Donut', 'Unterhose', 'Socke', 'Skier'];
const FLUG_SCHWER = ['Reisepass', 'Schraubenschlüssel', 'Spinne', 'Marienkäfer', 'Schnecke', 'Frosch', 'Hamster', 'Maus', 'Hase', 'Ufo', 'Flipflop', 'Schnuller', 'Zahnbürste', 'Seestern', 'Handy', 'Postkarte', 'Kamm', 'Ring', 'Lebkuchenmann', 'Taschenlampe', 'Schneekugel', 'Krone', 'Zauberstab', 'Sonnencreme', 'Tennisschläger', 'Laptop', 'Wecker', 'Quietscheente', 'Papierflieger', 'Schildkröte', 'Donut', 'Teekanne', 'Socke', 'Unterhose', 'Spielzeugauto', 'Banane', 'Koala', 'Kuckucksuhr', 'Trompete', 'Fernglas'];
const ZOO_EINFACH = ['Heißluftballon', 'Riesenrad', 'Dinosaurier', 'Storch', 'Eule', 'Staffelei', 'Regenschirm', 'Kamel', 'Giraffe mit Schal', 'Löwe mit Lockenwicklern', 'Tiger', 'Eisbär', 'Robbe mit Ball', 'Gorilla', 'Affe mit Mütze', 'Orang-Utan', 'Tukan', 'Koala', 'Känguru', 'Honigtopf', 'Pinguin mit Fliege', 'Pfau', 'Eichhörnchen', 'Riesenschildkröte', 'Krokodil', 'Lokomotive', 'Pony', 'Lama', 'Huhn', 'Schubkarre'];
const ZOO_MITTEL = ['Vogel Strauß', 'Blumenhut', 'Pinsel', 'Spiegel', 'Elefantenbaby', 'Esel', 'Drachen', 'Möwe', 'Wollknäuel', 'Boxhandschuh', 'Badebürste', 'Pinguin mit Sonnenbrille', 'Pinguin mit Zylinder', 'Robbe mit Taucherbrille', 'Schwimmring', 'Affe mit Fotoapparat', 'Affe auf der Schaukel', 'Schlange', 'Papagei mit Brille', 'Zeitung', 'Fernglas', 'Eintrittskarte', 'Kinderwagen', 'Zahnbürste', 'Zahnpasta', 'Eisturm', 'Waschbär', 'Lupe', 'Dackel', 'Sandburg', 'Sandeimer', 'Schwein auf der Wippe', 'Karotten', 'Stethoskop', 'Quietscheente'];
const ZOO_SCHWER = ['Marienkäfer', 'Raupe', 'Schnecke', 'Schmetterling', 'Fieberthermometer', 'Handschuh', 'Schlüssel', 'Ei', 'Schlittschuh', 'Muschel', 'Taschenlampe', 'Socke', 'Igel', 'Maus', 'Frosch', 'Libelle', 'Spatz', 'Fledermaus', 'Ufo', 'Papierflieger', 'Krone', 'Krake', 'Seestern', 'Goldfisch', 'Teddybär', 'Feder', 'Wecker', 'Ukulele', 'Schnuller', 'Schneekugel', 'Lutscher', 'Angel', 'Milchflasche', 'Kamm', 'Stethoskop', 'Quietscheente', 'Lupe', 'Fernglas', 'Karotten', 'Eintrittskarte', 'Zahnpasta', 'Wollknäuel'];
const WEIH_EINFACH = ['Weihnachtsmann', 'Yeti', 'Eisbär', 'Pinguin', 'Iglu', 'Kirche', 'Schneepflug', 'Heißluftballon', 'Mond', 'Lebkuchenhaus', 'Schaukelpferd', 'Nussknacker', 'Schneeballkatapult', 'Adventskranz', 'Schneemann mit Sonnenbrille', 'Schneemann mit Zylinder', 'Rentier mit Schal', 'Eule', 'Akkordeon', 'Regenschirm', 'Bratpfanne', 'Trompete', 'Trommel', 'Robbe', 'Fuchs', 'Spielzeugeisenbahn', 'Katze', 'Hund'];
const WEIH_MITTEL = ['Schwan aus Eis', 'Schneemann im Kopfstand', 'Rentier mit roter Nase', 'Rentier auf Schlittschuhen', 'Rentier am Fallschirm', 'Eichhörnchen', 'Igel', 'Schneehase', 'Schornsteinfeger', 'Schiedsrichter', 'Zuckerstange', 'Teddybär', 'Luftballon', 'Briefkasten', 'Vogelhaus', 'Tennisschläger', 'Surfbrett', 'Schwimmring', 'Hantel', 'Gießkanne', 'Kaktus', 'Banane', 'Strohstern', 'Quietscheente', 'Socke', 'Geige', 'Fernglas', 'Adventskalender', 'Mistelzweig', 'Fotoapparat', 'Thermoskanne', 'Zauberstab'];
const WEIH_SCHWER = ['Fisch', 'Puck', 'Nudelholz', 'Ausstechform', 'Brezel', 'Schlüssel', 'Schnuller', 'Lebkuchenherz', 'Tannenzapfen', 'Lupe', 'Taschenlampe', 'Triangel', 'Skibrille', 'Wecker', 'Schneekugel', 'Marienkäfer', 'Papierflieger', 'Ufo', 'Postkarte', 'Handy', 'Maus', 'Rotkehlchen', 'Lebkuchenmann', 'Lutscher', 'Zuckerwatte', 'Hockeyschläger', 'Nikolausstiefel', 'Angel', 'Spieluhr', 'Banane', 'Quietscheente', 'Strohstern', 'Fernglas', 'Mistelzweig', 'Thermoskanne', 'Hantel', 'Zauberstab', 'Eichhörnchen', 'Socke', 'Vogelhaus'];
const HOF_EINFACH = ['Traktor', 'Mähdrescher', 'Windmühle', 'Vogelscheuche', 'Storch', 'Doppeldecker', 'Heißluftballon', 'Drachen', 'Esel', 'Ziege auf dem Silo', 'Schwein am Steuer', 'Schwein in der Badewanne', 'Schwein mit Gurkenmaske', 'Kuh im Schlafzimmer', 'Kuh mit Blumenkranz', 'Kuh mit Sonnenbrille', 'Schaf mit Lockenwicklern', 'Schaf im Ringelpulli', 'Tanzende Ziege', 'Brunnen', 'Fahrrad', 'Schubkarre', 'Floß', 'Dackel', 'Fuchs', 'Waschbär', 'Maulwurf', 'Bär', 'Riesenrübe', 'Kürbis', 'Gießkanne'];
const HOF_MITTEL = ['Huhn am Fallschirm', 'Huhn mit Gummistiefeln', 'Ente mit Taucherbrille', 'Schwein mit Schwimmring', 'Frosch mit Krone', 'Kalb mit Schnuller', 'Hase mit Karotte', 'Eule', 'Eichhörnchen', 'Igel', 'Wetterhahn', 'Vogelhaus', 'Laterne', 'Wollknäuel', 'Gartenzwerg', 'Kuchen', 'Luftballon', 'Fernglas', 'Fotoapparat', 'Landkarte', 'Stoppschild', 'Fußball', 'Roller', 'Steckenpferd', 'Regenschirm', 'Nudelholz', 'Angel', 'Ananas', 'Socke', 'Sonnencreme', 'Thermoskanne', 'Trompete', 'Milchkanne'];
const HOF_SCHWER = ['Ufo', 'Papierflieger', 'Fledermaus', 'Schmetterling', 'Hufeisen', 'Hammer', 'Handy', 'Teddybär', 'Pinsel', 'Libelle', 'Flaschenpost', 'Goldfisch', 'Seestern', 'Specht', 'Lupe', 'Raupe', 'Marienkäfer', 'Schnecke', 'Schlüssel', 'Kleeblatt', 'Kamm', 'Maus', 'Schere', 'Wecker', 'Donut', 'Zahnbürste', 'Feder', 'Buntes Ei', 'Pilz', 'Spinne', 'Taschenlampe', 'Handschuh', 'Ring', 'Brezel', 'Spielzeugauto', 'Muschel', 'Würfel', 'Banane', 'Lutscher', 'Postkarte', 'Eichhörnchen'];
const SCHULE_EINFACH = ['Schulbus', 'Turmuhr', 'Schulglocke', 'Rakete', 'Skelett', 'Roboter', 'Vulkan', 'Klavier', 'Harfe', 'Trommel', 'Trompete', 'Cello', 'Xylophon', 'Gespenst', 'Katze', 'Hund', 'Hamster', 'Hase', 'Eichhörnchen', 'Ente', 'Globus', 'Regenschirm', 'Staffelei', 'Trampolin', 'Pudding', 'Kochtopf', 'Torte', 'Vogelscheuche', 'Riesenrübe', 'Fußball', 'Pokal', 'Einrad', 'Schultüte', 'Schubkarre', 'Bienenkorb'];
const SCHULE_MITTEL = ['Dackel', 'Triangel', 'Geige', 'Drachen', 'Drohne', 'Luftballon', 'Truhe', 'Zauberstab', 'Handpuppe', 'Palette', 'Glühbirne', 'Dinosaurierschädel', 'Mikroskop', 'Bücherwurm', 'Magnet', 'Bratpfanne', 'Pfannkuchen', 'Ananas', 'Abakus', 'Landkarte', 'Ranzen mit Dinosaurier', 'Hula-Hoop-Reifen', 'Sprungkasten', 'Basketballkorb', 'Goldfisch', 'Kaktus', 'Kuckucksuhr', 'Schachbrett', 'Vogelhaus', 'Igel', 'Maulwurf', 'Megafon', 'Fernrohr', 'Skateboard', 'Schildkröte', 'Besen', 'Teddybär'];
const SCHULE_SCHWER = ['Metronom', 'Blockflöte', 'Fledermaus', 'Spinne', 'Maske', 'Ufo', 'Papierflieger', 'Unterhose', 'Eule', 'Federball', 'Socke', 'Schlüssel', 'Maus', 'Kompass', 'Klebestift', 'Schere', 'Reagenzglas', 'Frosch', 'Fieberthermometer', 'Lupe', 'Schneekugel', 'Marienkäfer', 'Stoppuhr', 'Medaille', 'Lineal', 'Geodreieck', 'Zirkel', 'Radiergummi', 'Anspitzer', 'Donut', 'Schneebesen', 'Wecker', 'Schachfigur', 'Rote Karte', 'Schnecke', 'Biene', 'Jojo', 'Schnuller', 'Papierschiff', 'Lutscher', 'Würfel', 'Spielkarte', 'Zahnbürste', 'Zeugnis', 'Brezel', 'Spielzeugauto'];
const BILDER = [
  { id: 'wochenmarkt', titel: 'Wochenmarkt', b: 2400, h: 1800, suche: { 1: EINFACH, 2: MITTEL, 3: SCHWER } },
  { id: 'flughafen', titel: 'Flughafen', b: 2400, h: 1800, suche: { 1: FLUG_EINFACH, 2: FLUG_MITTEL, 3: FLUG_SCHWER } },
  { id: 'zoo', titel: 'Zoo', b: 2400, h: 1800, suche: { 1: ZOO_EINFACH, 2: ZOO_MITTEL, 3: ZOO_SCHWER } },
  { id: 'weihnachten', titel: 'Weihnachten', b: 2400, h: 1800, suche: { 1: WEIH_EINFACH, 2: WEIH_MITTEL, 3: WEIH_SCHWER } },
  { id: 'bauernhof', titel: 'Bauernhof', b: 2400, h: 1800, suche: { 1: HOF_EINFACH, 2: HOF_MITTEL, 3: HOF_SCHWER } },
  { id: 'schule', titel: 'Schule', b: 2400, h: 1800, suche: { 1: SCHULE_EINFACH, 2: SCHULE_MITTEL, 3: SCHULE_SCHWER } },
];
const STUFEN = [{ nr: 1, name: 'Einfach', anzahl: 5 }, { nr: 2, name: 'Mittel', anzahl: 7 }, { nr: 3, name: 'Fortgeschritten', anzahl: 10 }];

const $ = s => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const HAKEN = '<svg class="haken" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#4c9a48" stroke="#4a2c3a" stroke-width="3"/><path d="M12 21l6 6 11-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FARBEN = [['#e2453c', '#ffcb3d'], ['#3f8fd2', '#fff6e6'], ['#5fae54', '#ff8fb1'], ['#8d6fd1', '#ffcb3d'], ['#ff8a3d', '#fff6e6']];
const geschenk = i => {
  const [a, b] = FARBEN[i % FARBEN.length];
  return `<svg viewBox="0 0 60 60" stroke="#4a2c3a" stroke-width="2.6" stroke-linejoin="round"><path d="M30 21C20 4 8 10 15 18Q19 22 30 21C40 4 52 10 45 18Q41 22 30 21Z" fill="${b}"/><path d="M12 29H48V52H12Z" fill="${a}"/><path d="M8 20H52V30H8Z" fill="${a}"/><path d="M25 20H35V52H25Z" fill="${b}"/></svg>`;
};

const lies = (k, sonst) => { try { return JSON.parse(localStorage.getItem(k)) ?? sonst; } catch { return sonst; } };
const merke = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* privates Surfen */ } };

// ---------- Töne ----------
let audio, tonAn = lies('ton', true);
function wecken() {
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state !== 'running') audio.resume();
}
function klang(freq, ab, dauer, laut = .2, form = 'triangle') {
  if (!tonAn || !audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + ab;
  o.type = form; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + dauer);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dauer);
}
// Geschenk öffnen: leises, weiches "Blubb" ohne Rauschen
function puffklang() {
  if (!tonAn || !audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = 'sine';
  o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(520, t + .16);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .04); g.gain.exponentialRampToValueAtTime(.001, t + .24);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .25);
}
const erfolg = () => [523, 659, 784, 1047].forEach((f, i) => klang(f, i * .09, .45));
const daneben = () => klang(210, 0, .18, .12, 'sine');
const fanfare = () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => klang(f, .3 + i * .14, .5));
function sprich(text) {
  if (!tonAn || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE'; u.rate = .9;
  speechSynthesis.speak(u);
}

// ---------- Seiten ----------
let motiv, stufe;
function seite(id) {
  for (const s of document.querySelectorAll('body > section')) s.hidden = s.id !== id;
  if (id !== 'spiel') { lupeWeg(); window.speechSynthesis?.cancel(); lauf++; }
  if (id === 'stufen') stufenZeigen();
  if (id === 'code') codeZeigen();
  if (id === 'einstellungen') lupenwahlZeigen();
}
for (const b of BILDER) {
  const k = document.createElement('button');
  k.className = 'kachel';
  k.innerHTML = '<span></span>';
  k.append(b.titel);
  if (b.id) {
    k.firstChild.style.backgroundImage = `url(bilder/${b.id}.jpg)`;
    k.onclick = () => { motiv = b; seite('stufen'); };
  } else { k.disabled = true; k.firstChild.textContent = 'Kommt bald'; }
  $('#kacheln').append(k);
}
function stufenZeigen() {
  $('#stufentitel').textContent = motiv.titel;
  const geschafft = lies('geschafft', {});
  $('#stufenwahl').replaceChildren(...STUFEN.map(s => {
    const b = document.createElement('button');
    b.className = 'stufe';
    b.innerHTML = `<div class="bild">${Array.from({ length: s.anzahl }, (_, i) => geschenk(i)).join('')}</div>${s.name}${geschafft[motiv.id + s.nr] ? HAKEN : ''}`;
    b.onclick = () => { stufe = s; spielen(); };
    return b;
  }));
}
$('#los').onclick = () => seite('auswahl');

// ---------- Einstellungen (Zugang: vier Zahlen aufsteigend antippen) ----------
const LUPENZEITEN = [10, 15, 20, 25, 30];              // Sekunden
let lupeNach = lies('lupeNach', 30);
if (!LUPENZEITEN.includes(lupeNach)) lupeNach = 30;
$('#zahnrad').onclick = () => seite('code');
function codeZeigen() {
  const zahlen = new Set(), steigt = l => l.every((z, i) => !i || z > l[i - 1]);
  while (zahlen.size < 4) { zahlen.add(1 + Math.floor(Math.random() * 99)); if (zahlen.size === 4 && steigt([...zahlen])) zahlen.clear(); }
  const richtig = [...zahlen].sort((a, b) => a - b);
  let falsch = false;
  $('#zahlen').replaceChildren(...[...zahlen].map(z => {
    const b = document.createElement('button');
    b.className = 'zahl'; b.textContent = z;
    b.onclick = () => {
      if (falsch || b.disabled) return;
      if (z !== richtig[0]) {                          // falsch: neue Zahlen, damit Probieren nichts bringt
        falsch = true; daneben(); wackeln($('#zahlen'));
        const alt = $('#zahlen').firstChild;
        setTimeout(() => { if (!$('#code').hidden && $('#zahlen').firstChild === alt) codeZeigen(); }, 450);
        return;
      }
      richtig.shift(); b.disabled = true;
      if (!richtig.length) seite('einstellungen');
    };
    return b;
  }));
}
function lupenwahlZeigen() {
  $('#lupenwahl').replaceChildren(...LUPENZEITEN.map(s => {
    const b = document.createElement('button');
    b.className = 'zahl'; b.textContent = s;
    b.setAttribute('aria-label', `${s} Sekunden`); b.setAttribute('aria-pressed', s === lupeNach);
    b.onclick = () => { lupeNach = s; merke('lupeNach', s); lupenwahlZeigen(); };
    return b;
  }));
}
document.querySelectorAll('.zurueck').forEach(b => b.onclick = () => seite(b.dataset.ziel));
document.addEventListener('pointerup', wecken, true);
document.addEventListener('click', wecken);
const tonZeigen = () => $('#ton').setAttribute('aria-pressed', tonAn);
$('#ton').onclick = () => { tonAn = !tonAn; merke('ton', tonAn); tonZeigen(); if (!tonAn) window.speechSynthesis?.cancel(); };
tonZeigen();

// ---------- Bild: Zoomen und Verschieben ----------
const flaeche = $('#flaeche'), RAND = .25, FUSS = 150;
let svg, geladen, k = 1, x = 0, y = 0, fest = { k: 1, x: 0, y: 0 }, uhr, takt;
const breite = () => flaeche.clientWidth, hoehe = () => flaeche.clientHeight;
const ganz = () => Math.min(breite() / motiv.b, (hoehe() - FUSS) / motiv.h);
const klemm = v => Math.min(Math.max(v, ganz()), ganz() * 10);
function begrenzen() {
  k = klemm(k);
  const w = motiv.b * k, h = motiv.h * k, frei = hoehe() - FUSS;
  x = w <= breite() ? (breite() - w) / 2 : Math.min(0, Math.max(breite() - w, x));
  y = h <= frei ? (frei - h) / 2 : Math.min(0, Math.max(frei - h, y));
}
// Während der Geste nur verschieben (flüssig), danach neu und scharf zeichnen.
function zeigen(sofort) {
  begrenzen();
  cancelAnimationFrame(takt);
  takt = requestAnimationFrame(() => {
    const f = k / fest.k, rx = breite() * RAND, ry = hoehe() * RAND;
    svg.style.transform = `translate(${x - (fest.x + rx) * f}px,${y - (fest.y + ry) * f}px) scale(${f})`;
  });
  clearTimeout(uhr);
  uhr = setTimeout(schaerfen, sofort ? 0 : 160);
}
function schaerfen() {
  if (finger.size || !svg || $('#spiel').hidden) return;
  cancelAnimationFrame(takt);
  const w = breite(), h = hoehe(), rx = w * RAND, ry = h * RAND;
  fest = { k, x, y };
  svg.setAttribute('viewBox', `${(-x - rx) / k} ${(-y - ry) / k} ${(w + 2 * rx) / k} ${(h + 2 * ry) / k}`);
  svg.style.width = w + 2 * rx + 'px';
  svg.style.height = h + 2 * ry + 'px';
  svg.style.transform = `translate(${-rx}px,${-ry}px)`;
}
function zoomen(f, mx, my) {
  const neu = klemm(k * f);
  x = mx - (mx - x) * neu / k; y = my - (my - y) * neu / k; k = neu;
  zeigen();
}
const uebersicht = () => { k = ganz(); zeigen(true); };
$('#ganz').onclick = () => { if (svg) uebersicht(); };
addEventListener('resize', () => { if (svg && !$('#spiel').hidden) zeigen(true); });

async function laden() {
  const m = motiv;                                      // wird während des Ladens gewechselt, zählt nur das neueste Bild
  if (geladen === m.id) return;
  $('#meldung').textContent = 'Das Bild wird geladen …';
  const r = await fetch(`bilder/${m.id}.svg`, { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status);
  const text = await r.text();
  if (m !== motiv || geladen === m.id) return;
  svg = document.importNode(new DOMParser().parseFromString(text, 'image/svg+xml').documentElement, true);
  const rahmen = document.createElementNS(NS, 'path');   // verdeckt, was über den Bildrand ragt
  rahmen.setAttribute('d', `M-9000-9000H12000V12000H-9000ZM0 0V${m.h}H${m.b}V0Z`);
  rahmen.setAttribute('fill', '#d6b98f');
  const marken = document.createElementNS(NS, 'g');
  marken.id = 'marken'; marken.setAttribute('pointer-events', 'none');
  svg.append(rahmen, marken);
  flaeche.replaceChildren(svg);
  $('#meldung').textContent = '';
  geladen = m.id;
}

// ---------- Spiel ----------
let ziele = [], dran = 0, offen = false, lauf = 0;     // offen: aktuelles Geschenk ist ausgepackt
const sichtbar = el => { for (let e = el; e && e !== svg; e = e.parentElement) if (+(e.dataset.stufe || 1) > stufe.nr) return false; return true; };
const mitName = name => [...svg.querySelectorAll('.ding')].filter(d => d.dataset.name === name && sichtbar(d));

async function spielen() {
  seite('spiel');
  const nr = ++lauf;
  lupeWeg();
  $('#fertig').hidden = true;
  $('#leiste').replaceChildren(); $('#wort').textContent = '';
  try { await laden(); } catch { $('#meldung').textContent = 'Das Bild konnte nicht geladen werden. Ist der Webserver noch an?'; return; }
  if (nr !== lauf) return;
  svg.dataset.stufe = stufe.nr;
  svg.querySelector('#marken').replaceChildren();
  uebersicht();
  const topf = motiv.suche[stufe.nr].filter(n => mitName(n).length);
  for (let i = topf.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [topf[i], topf[j]] = [topf[j], topf[i]]; }
  ziele = topf.slice(0, stufe.anzahl);
  dran = 0; offen = false;
  $('#leiste').style.setProperty('--n', ziele.length);
  $('#leiste').replaceChildren(...ziele.map((_, i) => {
    const p = document.createElement('button');
    p.className = 'platz'; p.innerHTML = geschenk(i);
    p.setAttribute('aria-label', `Geschenk ${i + 1}`);
    // Direkt auf die Berührung reagieren: "click" fällt kurz nach einem Strich manchmal aus
    p.onpointerup = () => auspacken(i);
    p.onclick = e => { if (e.detail === 0) auspacken(i); };      // nur Tastatur
    return p;
  }));
  platz(0).classList.add('dran');
  $('#spiel').style.setProperty('--leiste', $('#leiste').offsetHeight + 'px');
}
const platz = i => $('#leiste').children[i];
function wackeln(p) { p.classList.remove('nein'); void p.offsetWidth; p.classList.add('nein'); setTimeout(() => p.classList.remove('nein'), 420); }

function auspacken(i) {
  if (i < dran) { sprich(ziele[i]); return; }
  if (i > dran) { wackeln(platz(dran)); return; }
  if (offen) { sprich(ziele[i]); return; }
  offen = true;
  const p = platz(i);
  p.classList.remove('dran'); p.classList.add('sucht');
  p.replaceChildren(vorschau(ziele[i]));
  p.setAttribute('aria-label', ziele[i]);
  for (let a = 0; a < 8; a++) {
    const w = document.createElement('i');
    w.className = 'puff';
    w.style.setProperty('--x', Math.cos(a * Math.PI / 4) * 130 + '%');
    w.style.setProperty('--y', Math.sin(a * Math.PI / 4) * 130 + '%');
    w.onanimationend = () => w.remove();
    p.append(w);
  }
  puffklang();
  $('#wort').textContent = ziele[i];
  sprich(ziele[i]);
  lupeStellen();
}

// ---------- Lupe: Hilfe, wenn das Suchen lange dauert ----------
const LUPE_WIEDER = 15, KREISE = [330, 230, 150];     // Sekunden; Radien im Bild, jedes Mal enger
let lupenuhr, hilfen = 0;
function lupeStellen() {
  lupeWeg();
  hilfen = 0;
  lupenuhr = setTimeout(() => { if (offen) { $('#lupe').hidden = false; klang(880, 0, .35, .06, 'sine'); } }, lupeNach * 1000);
}
function lupeWeg() {
  clearTimeout(lupenuhr);
  $('#lupe').hidden = true;
  svg?.querySelector('#licht')?.remove();
}
// Das am besten sichtbare Exemplar, denn manche stecken halb hinter anderen
function freiestes(name) {
  let bestes, max = -1;
  for (const d of mitName(name)) {
    const r = d.getBoundingClientRect();
    let z = 0;
    for (let i = 1; i < 8; i++) for (let j = 1; j < 8; j++) if (d.contains(document.elementFromPoint(r.x + r.width * i / 8, r.y + r.height * j / 8))) z++;
    if (z > max) { max = z; bestes = d; }
  }
  return bestes;
}
$('#lupe').onclick = () => {
  if (!offen) return;
  const nr = lauf, wer = dran;
  lupeWeg();
  uebersicht();
  setTimeout(() => {                                  // erst wenn wieder das ganze Bild zu sehen ist
    if (nr !== lauf || wer !== dran || !offen) return;
    const m = mitte(freiestes(ziele[dran])), r = KREISE[Math.min(hilfen++, KREISE.length - 1)];
    // Absichtlich nicht genau in der Mitte: suchen muss das Kind noch selbst
    const w = Math.random() * 2 * Math.PI, ab = r * (.2 + Math.random() * .3);
    const cx = Math.min(motiv.b - r * .6, Math.max(r * .6, m.x + Math.cos(w) * ab)), cy = Math.min(motiv.h - r * .6, Math.max(r * .6, m.y + Math.sin(w) * ab));
    const g = document.createElementNS(NS, 'g');
    g.id = 'licht';
    g.innerHTML = `<path d="M-9000-9000H12000V12000H-9000ZM${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z" fill="#4a2c3a" fill-opacity=".55" fill-rule="evenodd"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffcb3d" stroke-width="12"/>`;
    svg.querySelector('#marken').prepend(g);
    g.animate?.([{ opacity: 0 }, { opacity: 1 }], 400);
    klang(660, 0, .3, .08, 'sine');
    setTimeout(() => {
      const a = g.isConnected && g.animate?.([{ opacity: 1 }, { opacity: 0 }], 600);
      if (a) a.onfinish = () => g.remove(); else g.remove();
    }, 7000);
    lupenuhr = setTimeout(() => { if (offen) $('#lupe').hidden = false; }, Math.min(LUPE_WIEDER, lupeNach) * 1000);
  }, 250);
};
// Kleines Bild des gesuchten Gegenstands, direkt aus der Zeichnung kopiert
function vorschau(name) {
  const el = mitName(name)[0], r = el.getBBox(), g = el.cloneNode(true), s = document.createElementNS(NS, 'svg');
  g.removeAttribute('transform'); g.removeAttribute('class');
  for (const e of [g, ...g.querySelectorAll('[id]:not(clipPath)')]) e.removeAttribute('id');
  const m = Math.max(r.width, r.height) + 10;
  s.setAttribute('viewBox', `${r.x + r.width / 2 - m / 2} ${r.y + r.height / 2 - m / 2} ${m} ${m}`);
  s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
  s.dataset.stufe = stufe.nr;
  // Schnittmasken der Kopie zeigen auf die Originale im großen Bild
  g.querySelectorAll('clipPath').forEach(c => c.remove());
  s.append(g);
  return s;
}
function dingBei(px, py, name) {
  for (let d = document.elementFromPoint(px, py)?.closest?.('.ding'); d; d = d.parentElement?.closest('.ding'))
    if (d.dataset.name === name) return d;
  return null;
}
// Kinderfinger treffen ungenau: auch knapp daneben zählt
function nahBei(px, py, radien) {
  for (const r of radien) for (let a = 0; a < (r ? 8 : 1); a++) {
    const d = dingBei(px + Math.cos(a * Math.PI / 4) * r, py + Math.sin(a * Math.PI / 4) * r, ziele[dran]);
    if (d) return d;
  }
  return null;
}
function tippen(px, py) {
  if (!offen) { if (platz(dran)) wackeln(platz(dran)); return; }
  const d = nahBei(px, py, [0, 9, 17]);
  if (d) return gefunden(d);
  daneben(); wackeln(platz(dran));
}
function mitte(d) {
  const r = d.getBBox(), m = svg.querySelector('#marken').getCTM().inverse().multiply(d.getCTM());
  return new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(m);
}
function gefunden(d) {
  offen = false;
  lupeWeg();
  erfolg();
  const p = platz(dran), m = mitte(d), g = document.createElementNS(NS, 'g');
  g.setAttribute('transform', `translate(${m.x} ${m.y})`);
  g.innerHTML = '<g><circle r="19" fill="#4c9a48" stroke="#4a2c3a" stroke-width="3.500"/><path d="M-9 1l6 7L9-7" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/></g>';
  svg.querySelector('#marken').append(g);
  g.firstChild.animate?.([{ transform: 'scale(0)' }, { transform: 'scale(2.200)', offset: .55 }, { transform: 'scale(1)' }], { duration: 650, easing: 'ease-out' });
  p.classList.remove('sucht', 'nein'); p.classList.add('gefunden');
  p.insertAdjacentHTML('beforeend', HAKEN);
  $('#wort').textContent = '';
  dran++;
  if (dran < ziele.length) platz(dran).classList.add('dran');
  else { const nr = lauf; setTimeout(() => nr === lauf && fertig(), 1100); }
}
function fertig() {
  const g = lies('geschafft', {});
  g[motiv.id + stufe.nr] = true; merke('geschafft', g);
  const f = $('#fertig');
  f.querySelectorAll('.konfetti').forEach(e => e.remove());
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('i');
    c.className = 'konfetti';
    c.style.cssText = `left:${Math.random() * 100}%;background:${FARBEN[i % 5][i % 2]};animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random()}s`;
    f.append(c);
  }
  f.hidden = false;
  fanfare();
}
$('#nochmal').onclick = spielen;
$('#andere').onclick = () => seite('stufen');

// ---------- Finger und Stift ----------
// Malen (Voreinstellung): Wird etwas gesucht, malt ein Finger oder Stift, zwei Finger verschieben und zoomen.
// Schieben: Ein Finger verschiebt. Ein echter Apple Pencil malt in beiden Fällen. Tippen geht immer.
let malen = lies('malen', true);
const malenZeigen = () => $('#malen').setAttribute('aria-pressed', malen);
$('#malen').onclick = () => { malen = !malen; merke('malen', malen); malenZeigen(); };
malenZeigen();
const finger = new Map(), strich = $('#strich path');
let weg = 0, malt = null;
const malfarbe = '#ff5fa2';
strich.setAttribute('style', `fill:none;stroke:${malfarbe};stroke-width:12;stroke-linecap:round;stroke-linejoin:round;opacity:.65`);
const pfad = p => 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');

flaeche.addEventListener('pointerdown', e => {
  if (!svg) return;
  flaeche.setPointerCapture(e.pointerId);
  if (e.pointerType === 'pen') { finger.clear(); malt = { id: e.pointerId, p: [[e.clientX, e.clientY]] }; return; }
  if (malt) {
    // Handballen ignorieren: ein echter Stift malt, oder der Strich ist schon länger
    if (!malt.finger || malt.weg > 40) return;
    malt = null; strich.removeAttribute('d');         // zweiter Finger kam gleich dazu: verschieben und zoomen
  }
  weg = finger.size ? 99 : 0;
  const p = [e.clientX, e.clientY];
  if (malen && offen && !finger.size) malt = { id: e.pointerId, p: [p], finger: true, weg: 0 };
  finger.set(e.pointerId, p);
});
flaeche.addEventListener('pointermove', e => {
  const neu = [e.clientX, e.clientY];
  if (malt?.id === e.pointerId) {
    const alt = malt.p.at(-1);
    malt.weg += Math.hypot(neu[0] - alt[0], neu[1] - alt[1]);
    malt.p.push(neu); strich.setAttribute('d', pfad(malt.p));
    if (malt.finger) finger.set(e.pointerId, neu);
    return;
  }
  const alt = finger.get(e.pointerId);
  if (!alt) return;
  const andere = [...finger].find(([id]) => id !== e.pointerId)?.[1];
  finger.set(e.pointerId, neu);
  if (!andere) {
    weg += Math.hypot(neu[0] - alt[0], neu[1] - alt[1]);
    if (weg > 8) { x += neu[0] - alt[0]; y += neu[1] - alt[1]; zeigen(); }
  } else if (finger.size === 2) {
    x += (neu[0] - alt[0]) / 2; y += (neu[1] - alt[1]) / 2;
    zoomen(Math.hypot(neu[0] - andere[0], neu[1] - andere[1]) / (Math.hypot(alt[0] - andere[0], alt[1] - andere[1]) || 1), (neu[0] + andere[0]) / 2, (neu[1] + andere[1]) / 2);
  }
});
function loslassen(e) {
  if (malt?.id === e.pointerId) {
    const p = malt.p; malt = null; strich.removeAttribute('d'); finger.delete(e.pointerId);
    if (e.type === 'pointerup') gemalt(p);
    return;
  }
  if (!finger.delete(e.pointerId) || finger.size) return;
  if (weg > 8) zeigen(true);
  else if (e.type === 'pointerup') tippen(e.clientX, e.clientY);
}
flaeche.addEventListener('pointerup', loslassen);
flaeche.addEventListener('pointercancel', loslassen);
flaeche.addEventListener('wheel', e => { e.preventDefault(); if (svg) zoomen(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY); }, { passive: false });
flaeche.addEventListener('touchstart', e => e.preventDefault(), { passive: false });   // keine Lupe, kein Doppeltipp-Zoom
for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, e => e.preventDefault());

function gemalt(p) {
  const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
  const l = Math.min(...xs), r = Math.max(...xs), o = Math.min(...ys), u = Math.max(...ys);
  if (Math.max(r - l, u - o) < 10) return tippen(p[0][0], p[0][1]);
  if (!offen) return wackeln(platz(dran) || $('#leiste'));
  // Übermalt: ein guter Teil des Strichs liegt auf dem Gegenstand
  const probe = Array.from({ length: 24 }, (_, i) => p[Math.round(i * (p.length - 1) / 23)]);
  const treffer = probe.map(q => nahBei(q[0], q[1], [0, 10])).filter(Boolean);
  let d = treffer.length >= 8 ? treffer[0] : null;
  // Sehr Kleines trifft ein Finger kaum genau: es reicht, wenn der halbe Strich dicht daneben liegt
  if (!d && Math.max(r - l, u - o) < 90) d = mitName(ziele[dran]).find(e => {
    const b = e.getBoundingClientRect();
    return Math.max(b.width, b.height) < 26 && probe.filter(q => q[0] > b.left - 12 && q[0] < b.right + 12 && q[1] > b.top - 12 && q[1] < b.bottom + 12).length >= 12;
  });
  // Eingekreist: Strich ist etwa geschlossen und der Gegenstand liegt mittendrin
  if (!d && Math.hypot(xs[0] - xs.at(-1), ys[0] - ys.at(-1)) < Math.max(r - l, u - o) * .6)
    d = mitName(ziele[dran]).find(e => {
      const b = e.getBoundingClientRect(), mx = b.x + b.width / 2, my = b.y + b.height / 2;
      return mx > l && mx < r && my > o && my < u && Math.max(r - l, u - o) < Math.max(b.width, b.height, 60) * 3;
    });
  if (!d) { daneben(); wackeln(platz(dran)); return; }
  const z = document.createElementNS(NS, 'path');     // gelungener Strich bleibt im Bild
  z.setAttribute('d', pfad(p.map(q => [(q[0] - x) / k, (q[1] - y) / k])));
  z.setAttribute('style', `fill:none;stroke:${malfarbe};stroke-width:${12 / k};stroke-linecap:round;stroke-linejoin:round;opacity:.45`);
  svg.querySelector('#marken').append(z);
  gefunden(d);
}
