/* Club data. Facts from __ SOURR Sports Club.fig; the weekly fixtures, the
   community links and the purpose copy were supplied by the club. */

const WEEKLY = [
  { kind: "Run",  day: "Dienstag",  dow: 2, time: "18:00", title: "Weekly Run",
    detail: "Easy 5 km · so schnell, wie du kannst", place: "Le-Puy-Straße 15, 59872 Meschede", photo: "photo-run-feet.jpg" },
  { kind: "Ride", day: "Donnerstag", dow: 4, time: "17:30", title: "Weekly Ride",
    detail: "Rollrunde durchs Sauerland · Tempo nach Gefühl", place: "Le-Puy-Straße 15, 59872 Meschede", photo: "photo-bike.jpg" },
];

/* iso = the day it happens; the site only ever renders what is still ahead.
   Dates and names as supplied by the club; start times and rewards for the newer
   entries are placeholders — confirm before publishing. */
const EVENTS = [
  { iso: "2026-07-19", start: "10:00", kind: "Ride", name: "80km Easy Ride", km: "80 km", dur: 5,
    place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede", reward: "Mit Coffee Stop auf der Strecke", photo: "photo-riders.jpg" },
  { iso: "2026-07-26", start: "10:00", kind: "Run",  name: "Run x friends of tea", km: "5 km", dur: 2,
    place: "Y Social Media GmbH, Le-Puy-Straße 15, 59872 Meschede", reward: "Free Matcha & Ice Tea For All of You", photo: "photo-pack.jpg" },
  { iso: "2026-08-09", start: "10:00", kind: "Ride", name: "100km Easy Ride", km: "100 km", dur: 6,
    place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede", reward: "Langer Sonntag, langsames Tempo", photo: "photo-road.jpg" },
  { iso: "2026-08-30", start: "10:00", kind: "Run",  name: "Summer Run", km: "5 km", dur: 2,
    place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede", reward: "Kalte Getränke im Anschluss", photo: "photo-group-run.jpg" },
  { iso: "2026-09-03", start: "09:00", kind: "Ride", name: "Sauerlandrundfahrt", km: "03.09. – 06.09.", dur: 8,
    place: "Start: Meschede", reward: "Vier Tage, ein Rudel", photo: "photo-riders.jpg" },
  { iso: "2026-09-20", start: "10:00", kind: "Run",  name: "Trail Run", km: "Trail", dur: 3,
    place: "Treffpunkt wird in der Community bekannt gegeben", reward: "Hoch, runter, dreckige Schuhe", photo: "photo-trail.jpg" },
  { iso: "2026-10-04", start: "18:00", kind: "Ride", name: "Summer Closing", km: "Ride & Social Run", dur: 5,
    place: "Meschede", reward: "Letzte lange Runde des Sommers", photo: "photo-bike.jpg" },
  { iso: "2026-10-24", start: "10:00", kind: "Run",  name: "Oktober Run", km: "5 km", dur: 2,
    place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede", reward: "Mit Käffchen im Anschluss", photo: "photo-run-feet.jpg" },
  { iso: "2026-12-24", start: "10:00", kind: "Run",  name: "Christmas Home Run", km: "5 km", dur: 3, feature: true,
    place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede", reward: "Heiligabend, kurze Hose optional, Glühwein danach", photo: "photo-group-run.jpg" },
];

const PURPOSE = {
  claim: { text: "Wir laufen nicht\nweg. Wir laufen", accent: "los." },
  body: [
    "SOURR ist ein Run & Ride Club aus Meschede. Zweimal die Woche, das ganze Jahr, bei jedem Wetter.",
    "Kein Verein, kein Beitrag, keine Bestzeit. Wer auftaucht, gehört dazu — beim ersten Mal genauso wie beim fünfzigsten.",
  ],
  pillars: [
    { k: "01", h: "Dein Tempo", p: "Wir laufen so schnell, wie du kannst. Immer. Niemand geht allein nach Hause, wir sammeln ein und laufen zurück." },
    { k: "02", h: "Kein Beitrag", p: "Keine Anmeldung, keine Mitgliedschaft. Schuhe an, Rad raus, da sein." },
    { k: "03", h: "Community First", p: "Der Kilometer ist der Anlass. Die Leute daneben sind der Grund, warum du nächste Woche wiederkommst." },
  ],
};

const QUOTE = { accent: "people.", by: "SOURR Sport Club" };

const HIGHLIGHTS = [
  { photo: "photo-road.jpg", kicker: "Dienstag, 18:00", text: "Fünf Kilometer,\ndie den ganzen Tag", accent: "retten." },
  { photo: "photo-riders.jpg", kicker: "Donnerstag, 17:30", text: "Rollen bis die\nSonne weg ist.", accent: null },
];

/* First-timer guide — the questions everyone asks in the WhatsApp group before
   their first Dienstag. */
const FIRSTTIME = {
  claim: { text: "Dein erstes Mal.\nIn vier", accent: "Schritten." },
  steps: [
    { k: "01", h: "Einfach auftauchen", p: "Zehn Minuten vorher an der Le-Puy-Straße 15. Kein Anmelden, keine Liste, kein Beitrag. Sag einfach Hallo." },
    { k: "02", h: "Sag, wie schnell du magst", p: "Wir teilen uns in Gruppen auf. Es gibt immer eine, die langsamer läuft als du denkst — und die wartet." },
    { k: "03", h: "Fünf Kilometer, das war’s", p: "Dienstag laufen wir 5 km, Donnerstag rollen wir. Wer früher abbiegen will, biegt früher ab. Niemand rechnet nach." },
    { k: "04", h: "Danach bleiben", p: "Der beste Teil kommt nach dem letzten Kilometer. Genau deshalb kommen die Leute wieder." },
  ],
  faq: [
    { q: "Ich bin zu langsam.", a: "Bist du nicht. Wir laufen so schnell, wie du kannst — das ist keine Floskel, das ist die Regel." },
    { q: "Brauche ich Ausrüstung?", a: "Schuhe. Beim Ride ein funktionierendes Rad und einen Helm. Sonst nichts." },
    { q: "Was kostet das?", a: "Nichts. SOURR ist kein Verein und hat keine Mitgliedschaft." },
    { q: "Und bei Regen?", a: "Dann laufen wir bei Regen. Abgesagt wird nur bei Gewitter oder Eis." },
  ],
};

const STATEMENTS = [{ text: "Running feels\nbetter", accent: "together." }];

const LINKS = {
  whatsapp: { label: "WhatsApp Community", href: "#", note: "Alle Treffpunkte, kurzfristige Änderungen, Fotos danach." },
  strava:   { label: "Strava Club",        href: "#", note: "Strecken, Kilometer, die Runde vom Dienstag." },
};

const NAV = [
  { id: "purpose", label: "Club" },
  { id: "weekly", label: "Weekly" },
  { id: "events", label: "Termine" },
  { id: "first", label: "Erstes Mal" },
  { id: "join", label: "Mitmachen" },
];

const MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const DAYS = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

/* ---------------- dates ---------------- */

function at(iso, hhmm) {
  const parts = hhmm.split(":");
  const d = new Date(iso + "T00:00:00");
  d.setHours(Number(parts[0]), Number(parts[1]), 0, 0);
  return d;
}

function upcomingEvents(now) {
  const t = new Date(now || Date.now());
  t.setHours(0, 0, 0, 0);
  const cut = t.getTime();
  return EVENTS.filter((e) => at(e.iso, e.start).getTime() >= cut).sort((a, b) => a.iso.localeCompare(b.iso));
}

function formatDay(iso) {
  const d = new Date(iso + "T00:00:00");
  return { day: String(d.getDate()).padStart(2, "0"), month: MONTHS[d.getMonth()], weekday: DAYS[d.getDay()], year: d.getFullYear() };
}

/** Next occurrence of a weekly fixture, counted from `from`. */
function nextWeekly(w, from) {
  const d = new Date(from);
  const parts = w.time.split(":");
  const delta = (w.dow - d.getDay() + 7) % 7;
  const candidate = new Date(d);
  candidate.setDate(d.getDate() + delta);
  candidate.setHours(Number(parts[0]), Number(parts[1]), 0, 0);
  if (candidate.getTime() <= d.getTime()) candidate.setDate(candidate.getDate() + 7);
  return candidate;
}

/** The single next thing on the calendar — weekly fixture or special event. */
function nextSession(now) {
  const from = new Date(now || Date.now());
  const options = WEEKLY.map((w) => ({
    when: nextWeekly(w, from), kind: w.kind, name: w.title, sub: w.day + " · " + w.time + " Uhr", place: w.place,
  }));
  upcomingEvents(from).forEach((e) => {
    const when = at(e.iso, e.start);
    if (when.getTime() > from.getTime()) {
      const f = formatDay(e.iso);
      options.push({
        when: when, kind: e.kind, name: e.name,
        sub: f.weekday + ", " + f.day + ". " + f.month + " · " + e.start + " Uhr", place: e.place,
      });
    }
  });
  options.sort((a, b) => a.when.getTime() - b.when.getTime());
  return options[0];
}

Object.assign(window, {
  WEEKLY, EVENTS, PURPOSE, QUOTE, HIGHLIGHTS, FIRSTTIME, STATEMENTS, LINKS, NAV, MONTHS, DAYS,
  at, upcomingEvents, formatDay, nextWeekly, nextSession,
});
