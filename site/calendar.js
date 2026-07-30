/* SOURR calendar export — builds real .ics files in the browser, no dependency. */

function pad(n) { return String(n).padStart(2, "0"); }

function stamp(d) {
  return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
}

function esc(s) {
  return String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
}

function vevent(o) {
  return [
    "BEGIN:VEVENT",
    "UID:" + o.uid,
    "DTSTAMP:" + stamp(new Date()),
    "DTSTART;TZID=Europe/Berlin:" + stamp(o.start),
    "DTEND;TZID=Europe/Berlin:" + stamp(o.end),
    o.rrule ? "RRULE:" + o.rrule : null,
    "SUMMARY:" + esc(o.summary),
    "LOCATION:" + esc(o.location),
    "DESCRIPTION:" + esc(o.description),
    "END:VEVENT",
  ].filter(Boolean).join("\r\n");
}

function wrapIcs(blocks) {
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SOURR Sport Club//Run and Ride//DE", "CALSCALE:GREGORIAN", "X-WR-CALNAME:SOURR Sport Club"]
    .concat(blocks).concat(["END:VCALENDAR"]).join("\r\n");
}

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function icsForEvent(e) {
  const start = at(e.iso, e.start);
  return wrapIcs([vevent({
    uid: "sourr-" + e.iso + "-" + slug(e.name) + "@sourr.club",
    start: start,
    end: new Date(start.getTime() + (e.dur || 2) * 3600000),
    summary: "SOURR " + e.kind + ": " + e.name,
    location: e.place,
    description: e.km + " · " + e.reward,
  })]);
}

function icsAll() {
  const from = new Date();
  const weekly = WEEKLY.map((w) => {
    const start = nextWeekly(w, from);
    return vevent({
      uid: "sourr-weekly-" + w.dow + "@sourr.club",
      start: start,
      end: new Date(start.getTime() + (w.kind === "Ride" ? 2.5 : 1.5) * 3600000),
      summary: "SOURR " + w.title,
      location: w.place,
      description: w.detail,
      rrule: "FREQ=WEEKLY;BYDAY=" + ["SU", "MO", "TU", "WE", "TH", "FR", "SA"][w.dow],
    });
  });
  const specials = upcomingEvents(from).map((e) => {
    const start = at(e.iso, e.start);
    return vevent({
      uid: "sourr-" + e.iso + "@sourr.club",
      start: start,
      end: new Date(start.getTime() + (e.dur || 2) * 3600000),
      summary: "SOURR " + e.kind + ": " + e.name,
      location: e.place,
      description: e.km + " · " + e.reward,
    });
  });
  return wrapIcs(weekly.concat(specials));
}

function downloadIcs(filename, text) {
  const blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

Object.assign(window, { icsForEvent, icsAll, downloadIcs });
