const { Wordmark, LineArt } = window.SOURRDesignSystem_260bc3;
const A = "../assets";

/* Fluid versions of the design system's type steps. The meta step floors at 19px
   so every orange pairing stays "large bold text" under SC 1.4.3. */
const T = {
  hero:  { fontSize: "clamp(40px,7.6vw,120px)", lineHeight: 0.86, letterSpacing: "0em" },
  title: { fontSize: "clamp(32px,4.8vw,80px)",  lineHeight: 1,    letterSpacing: "-0.03em" },
  lead:  { fontSize: "clamp(22px,2.9vw,60px)",  lineHeight: 1.06, letterSpacing: "-0.03em" },
  meta:  { fontSize: "clamp(19px,1.55vw,30px)", lineHeight: 1.2,  letterSpacing: "-0.03em" },
  stat:  { fontSize: "clamp(22px,2.6vw,40px)",  lineHeight: 1,    letterSpacing: "0em" },
};
const CAPS = { textTransform: "uppercase", fontFamily: "var(--font-display)", fontWeight: 700 };
/* Running copy stays in the brand face but drops the all-caps: long uppercase
   paragraphs are measurably harder to read (WCAG 3.1.5 / readability). */
const BODY = { fontFamily: "var(--font-display)", fontWeight: 700, textTransform: "none", letterSpacing: "-0.01em", lineHeight: 1.45 };
const EASE = "cubic-bezier(.16,1,.3,1)";

/* ---------------- primitives ---------------- */

function Head({ as = "h2", step = "title", tone = "black", text, accent, id, style }) {
  const Tag = as;
  return (
    <Tag id={id} style={{ margin: 0, whiteSpace: "pre-line", color: tone === "white" ? "var(--sourr-white)" : "var(--sourr-black)", ...CAPS, ...T[step], ...style }}>
      {text}
      {accent ? (
        <React.Fragment>
          {text ? " " : null}
          {/* The word space lives outside the span: DynaPuff's own space glyph is
              narrow and the -0.07em tracking would eat it entirely. */}
          <span style={{ fontFamily: "var(--font-accent)", letterSpacing: "-0.07em", marginLeft: "0.14em" }}>{accent}</span>
        </React.Fragment>
      ) : null}
    </Tag>
  );
}

function Eyebrow({ children }) {
  return <p style={{ margin: "0 0 clamp(16px,2vw,28px)", color: "var(--sourr-orange)", ...CAPS, ...T.meta }}>{children}</p>;
}

/** Scroll reveal as progressive enhancement: visible by default, hidden only once
    an IntersectionObserver has actually reported the element off-screen. */
function Reveal({ children, delay = 0, as = "div", className = "", style }) {
  const ref = React.useRef(null);
  const [state, setState] = React.useState("open");
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver !== "function") return;
    let done = false;
    const io = new IntersectionObserver((es) => {
      if (done) return;
      if (es[0].isIntersecting) { done = true; setState("in"); io.disconnect(); }
      else setState("armed");
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    const failsafe = setTimeout(() => { if (!done) { done = true; setState("in"); io.disconnect(); } }, 900);
    return () => { clearTimeout(failsafe); io.disconnect(); };
  }, []);
  const Tag = as;
  const cls = state === "open" ? className : ("reveal " + (state === "in" ? "in " : "") + className).trim();
  return <Tag ref={ref} className={cls || undefined} style={{ transitionDelay: delay + "ms", ...style }}>{children}</Tag>;
}

function Cta({ children, href = "#join", onClick, tone = "orange", block, type }) {
  const orange = tone === "orange";
  const common = {
    display: block ? "block" : "inline-block", textAlign: "center", whiteSpace: "nowrap", cursor: "pointer",
    padding: "clamp(12px,1.4vw,18px) clamp(18px,2.4vw,34px)", border: orange ? 0 : "2px solid currentColor",
    background: orange ? "var(--sourr-orange)" : "transparent", borderRadius: 0,
    color: orange ? "var(--sourr-white)" : "inherit", textDecoration: "none",
    transition: "background 280ms " + EASE + ", color 280ms " + EASE + ", transform 280ms " + EASE, ...CAPS, ...T.meta,
  };
  const on = (e) => { e.currentTarget.style.background = orange ? "var(--sourr-black)" : "var(--sourr-orange)"; e.currentTarget.style.color = "var(--sourr-white)"; e.currentTarget.style.transform = "translateY(-2px)"; };
  const off = (e) => { e.currentTarget.style.background = orange ? "var(--sourr-orange)" : "transparent"; e.currentTarget.style.color = orange ? "var(--sourr-white)" : "inherit"; e.currentTarget.style.transform = "none"; };
  if (type === "button") return <button type="button" onClick={onClick} style={{ ...common, minHeight: 44 }} onMouseEnter={on} onMouseLeave={off}>{children}</button>;
  return <a href={href} onClick={onClick} style={common} onMouseEnter={on} onMouseLeave={off}>{children}</a>;
}

function Kind({ children, tone = "orange" }) {
  return (
    <span style={{ display: "inline-block", padding: "4px 10px", background: tone === "orange" ? "var(--sourr-orange)" : "var(--sourr-white)", color: tone === "orange" ? "var(--sourr-white)" : "var(--sourr-black)", ...CAPS, ...T.meta, lineHeight: 1.1 }}>
      {children}
    </span>
  );
}

function Band({ text, fill = "orange", motion, style }) {
  const run = Array.from({ length: 12 }, () => text).join(" · ") + " · ";
  return (
    <div aria-hidden="true" style={{
      position: "absolute", left: "-20%", top: "50%", width: "140%", height: "clamp(46px,5vw,75px)",
      background: fill === "orange" ? "var(--sourr-orange)" : "var(--sourr-black)",
      transform: "translateY(-50%) rotate(var(--marquee-tilt))", display: "flex", alignItems: "center", overflow: "hidden", ...style,
    }}>
      <div className="marquee-track" style={{
        display: "flex", whiteSpace: "nowrap", color: "var(--sourr-white)",
        animation: motion ? "sourr-marquee var(--marquee-speed) linear infinite" : "none",
        fontSize: "clamp(20px,2.2vw,40px)", lineHeight: 1, ...CAPS,
      }}>
        <span>{run}</span><span>{run}</span>
      </div>
    </div>
  );
}

/* ---------------- countdown ---------------- */

function useCountdown() {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const session = React.useMemo(() => nextSession(now), [Math.floor(now / 60000)]);
  if (!session) return null;
  const ms = Math.max(0, session.when - now);
  const s = Math.floor(ms / 1000);
  return {
    session: session,
    parts: [
      { v: Math.floor(s / 86400), l: "Tage" },
      { v: Math.floor(s / 3600) % 24, l: "Std" },
      { v: Math.floor(s / 60) % 60, l: "Min" },
      { v: s % 60, l: "Sek" },
    ],
  };
}

/** Live clock to the next session — weekly fixture or special event. */
function Countdown({ tone = "white", compact }) {
  const c = useCountdown();
  if (!c) return null;
  const fg = tone === "white" ? "var(--sourr-white)" : "var(--sourr-black)";
  const num = compact ? "clamp(30px,4vw,56px)" : "clamp(34px,4.4vw,68px)";
  return (
    <div role="timer" aria-live="off" aria-label={"Noch " + c.parts.map((p) => p.v + " " + p.l).join(", ") + " bis " + c.session.name}
      style={{ display: "flex", gap: "clamp(10px,1.6vw,24px)", color: fg }}>
      {c.parts.map((p, i) => (
        <React.Fragment key={p.l}>
          <div>
            <div style={{ fontVariantNumeric: "tabular-nums", ...CAPS, fontSize: num, lineHeight: .9, letterSpacing: "-0.03em" }}>{String(p.v).padStart(2, "0")}</div>
            <div style={{ marginTop: 6, opacity: .75, ...CAPS, ...T.meta }}>{p.l}</div>
          </div>
          {i < c.parts.length - 1 && <span aria-hidden="true" style={{ opacity: .35, ...CAPS, fontSize: num, lineHeight: .9 }}>:</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

/** The countdown strip that sits directly under the header. */
function NextUp({ dark }) {
  const c = useCountdown();
  if (!c) return null;
  return (
    <section className="gut nextup" aria-label="Countdown bis zum nächsten Termin"
      style={{ background: dark ? "rgba(255,255,255,.08)" : "var(--sourr-black)", color: "var(--sourr-white)", paddingTop: "clamp(18px,2.2vw,28px)", paddingBottom: "clamp(18px,2.2vw,28px)" }}>
      <div style={{ minWidth: 0 }}>
        <p style={{ margin: 0, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", ...CAPS, ...T.meta }}>
          <Kind>Nächster Termin</Kind>
          <span>{c.session.name}</span>
        </p>
        <p style={{ margin: "8px 0 0", ...BODY, fontSize: "clamp(16px,1.4vw,22px)", opacity: .85 }}>{c.session.sub}</p>
      </div>
      <Countdown tone="white" />
    </section>
  );
}

/* ---------------- header ---------------- */

function Header({ active, onNav, dark }) {
  const [menu, setMenu] = React.useState(false);
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  const bg = dark ? "var(--sourr-black)" : "var(--sourr-white)";
  const pick = (id) => { setMenu(false); onNav(id); };
  return (
    <header className="hdr gut" style={{ position: "sticky", background: bg, borderBottom: "1px solid " + (dark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.18)"), transition: "background 400ms " + EASE }}>
      <a href="#top" onClick={(e) => { e.preventDefault(); pick("top"); }} style={{ border: 0, display: "block", flex: "0 0 auto" }} aria-label="SOURR — zur Startseite">
        <Wordmark tone={dark ? "white" : "black"} width={112} assetBase={A} />
      </a>
      <nav id="sourr-nav" className={"hdr-nav" + (menu ? " open" : "")} aria-label="Hauptnavigation" style={{ background: bg }}>
        {NAV.map((n) => {
          const on = active === n.id;
          return (
            <a key={n.id} href={"#" + n.id} aria-current={on ? "true" : undefined}
              onClick={(e) => { e.preventDefault(); pick(n.id); }}
              style={{
                padding: "10px 14px", border: 0, textDecoration: "none",
                background: on ? "var(--sourr-orange)" : "transparent", color: on ? "var(--sourr-white)" : fg,
                transition: "background 280ms " + EASE + ", color 280ms " + EASE, ...CAPS, ...T.meta,
              }}
              onMouseEnter={(e) => { if (!on) e.currentTarget.style.background = dark ? "rgba(255,255,255,.14)" : "rgba(0,0,0,.08)"; }}
              onMouseLeave={(e) => { if (!on) e.currentTarget.style.background = "transparent"; }}>
              {n.label}
            </a>
          );
        })}
      </nav>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flex: "0 0 auto" }}>
        <span className="hdr-cta"><Cta href="#join" onClick={(e) => { e.preventDefault(); pick("join"); }}>Lauf mit</Cta></span>
        <button className="hdr-burger" type="button" aria-expanded={menu} aria-controls="sourr-nav" onClick={() => setMenu(!menu)}
          style={{ appearance: "none", border: "1px solid " + fg, background: "transparent", color: fg, cursor: "pointer", padding: "10px 14px", minHeight: 44, borderRadius: 0, ...CAPS, ...T.meta }}>
          {menu ? "Zu" : "Menü"}
        </button>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */

function Hero({ motion }) {
  const s = STATEMENTS[0];
  return (
    <section id="top" aria-labelledby="hero-h" style={{ position: "relative", minHeight: "clamp(560px,86vh,940px)", display: "flex", overflow: "hidden", background: "var(--sourr-black)" }}>
      <img className={motion ? "ken" : ""} src={A + "/photo-run-feet.jpg"} alt="Zwei Läuferinnen von hinten, Bewegungsunschärfe, nasser Asphalt" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 62%" }} />
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingTop: "clamp(90px,16vw,200px)" }}>
        <div style={{ position: "relative", height: "clamp(46px,5vw,75px)", marginBottom: "clamp(44px,6vw,80px)" }}>
          <Band text="Runs Rides" fill="orange" motion={motion} />
        </div>
        {/* The scrim rides on the text block, not the section, so contrast holds
            however far the copy wraps (SC 1.4.3). */}
        <div className="gut" style={{ width: "100%", paddingBottom: "clamp(32px,5vw,90px)", paddingTop: "clamp(64px,9vw,130px)", background: "linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.88) 62%, rgba(0,0,0,.62) 88%, rgba(0,0,0,0) 100%)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "clamp(28px,4vw,48px)" }}>
          <div style={{ minWidth: 0 }}>
            <Head as="h1" id="hero-h" step="hero" tone="white" text={s.text} accent={s.accent} style={{ maxWidth: "14ch" }} />
            <p style={{ margin: "clamp(16px,2vw,24px) 0 0", color: "var(--sourr-white)", ...CAPS, ...T.meta, lineHeight: 1.3 }}>
              Run &amp; Ride Club · Meschede · Sauerland
            </p>
          </div>
          <p style={{ margin: 0 }}><Cta href="#events">Termine ansehen</Cta></p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- purpose ---------------- */

function Purpose({ dark }) {
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  return (
    <section id="purpose" className="sec gut" aria-labelledby="purpose-h" style={{ position: "relative", background: dark ? "var(--sourr-black)" : "var(--sourr-white)", overflow: "hidden" }}>
      <LineArt className="deco" shape="waveWide" tone="orange" width={2200} left={-300} top={"12%"} assetBase={A} />
      <div style={{ position: "relative" }}>
        <Reveal><Eyebrow>Was wir machen</Eyebrow></Reveal>
        <Reveal delay={80}>
          <Head as="h2" id="purpose-h" step="title" tone={dark ? "white" : "black"} text={PURPOSE.claim.text} accent={PURPOSE.claim.accent} />
        </Reveal>
        <Reveal delay={160}>
          <div style={{ maxWidth: "42ch", marginTop: "clamp(24px,3vw,44px)", color: fg, display: "grid", gap: 18 }}>
            {PURPOSE.body.map((p, i) => <p key={i} style={{ margin: 0, ...BODY, fontSize: "clamp(17px,1.35vw,24px)" }}>{p}</p>)}
          </div>
        </Reveal>
        <ol className="grid-3" style={{ listStyle: "none", margin: "clamp(40px,5vw,80px) 0 0", padding: 0 }}>
          {PURPOSE.pillars.map((p, i) => (
            <Reveal key={p.k} as="li" delay={i * 110}>
              <div style={{ borderTop: "2px solid var(--sourr-orange)", paddingTop: 18, color: fg }}>
                <p style={{ margin: 0, color: "var(--sourr-orange)", ...CAPS, ...T.meta }}>{p.k}</p>
                <h3 style={{ margin: "10px 0 0", ...CAPS, ...T.lead }}>{p.h}</h3>
                <p style={{ margin: "12px 0 0", ...BODY, fontSize: "clamp(16px,1.2vw,20px)" }}>{p.p}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- weekly ---------------- */

function Weekly({ dark }) {
  return (
    <section id="weekly" aria-labelledby="weekly-h" style={{ background: dark ? "var(--sourr-black)" : "var(--sourr-white)" }}>
      <div className="gut" style={{ paddingTop: "clamp(48px,6vw,100px)" }}>
        <Reveal><Eyebrow>Jede Woche, das ganze Jahr</Eyebrow></Reveal>
        <Reveal delay={80}><Head as="h2" id="weekly-h" step="title" tone={dark ? "white" : "black"} text={"Zwei feste\nTermine."} /></Reveal>
      </div>
      <ul className="grid-2" style={{ listStyle: "none", margin: "clamp(32px,4vw,64px) 0 0", padding: 0, background: dark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.2)" }}>
        {WEEKLY.map((w, i) => (
          <Reveal key={w.title} as="li" delay={i * 120} className="tile" style={{ position: "relative", minHeight: "clamp(340px,36vw,500px)", display: "flex", overflow: "hidden", background: "var(--sourr-black)" }}>
            <img src={A + "/" + w.photo} alt="" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "relative", width: "100%", alignSelf: "flex-end", padding: "clamp(60px,8vw,110px) clamp(20px,2.6vw,40px) clamp(24px,3vw,40px)", background: "linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.86) 60%, rgba(0,0,0,0) 100%)", color: "var(--sourr-white)" }}>
              <Kind>{w.kind}</Kind>
              <h3 style={{ margin: "14px 0 0", ...CAPS, ...T.lead }}>{w.day} · {w.time} Uhr</h3>
              <p style={{ margin: "12px 0 0", ...BODY, fontSize: "clamp(16px,1.25vw,21px)" }}>{w.detail}</p>
              <p style={{ margin: "4px 0 0", ...BODY, fontSize: "clamp(15px,1.1vw,19px)", opacity: .82 }}>{w.place}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- quote ---------------- */

function Quote() {
  return (
    <section aria-label="Clubmotto" style={{ background: "var(--sourr-orange)", padding: "clamp(72px,12vw,180px) 0" }}>
      <div className="gut">
        <Reveal>
          <figure style={{ margin: 0, maxWidth: "100%" }}>
            <blockquote style={{ margin: 0 }}>
              <p style={{ margin: 0, color: "var(--sourr-white)", ...CAPS, fontSize: "clamp(34px,6.2vw,104px)", lineHeight: .95, letterSpacing: "-0.03em", textWrap: "balance" }}>
                Come for the run. Stay for the{" "}
                <span style={{ fontFamily: "var(--font-accent)", letterSpacing: "-0.07em" }}>{QUOTE.accent}</span>
              </p>
            </blockquote>
            <figcaption style={{ marginTop: "clamp(24px,3vw,44px)", color: "var(--sourr-white)", ...CAPS, ...T.meta, opacity: .85 }}>— {QUOTE.by}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- events ---------------- */

function EventCard({ ev, delay }) {
  const d = formatDay(ev.iso);
  return (
    <Reveal as="li" delay={delay} className="tile" style={{ position: "relative", display: "flex", flexDirection: "column", background: "var(--sourr-black)", color: "var(--sourr-white)", overflow: "hidden" }}>
      <div style={{ position: "relative", height: "clamp(200px,22vw,280px)", overflow: "hidden" }}>
        <img src={A + "/" + ev.photo} alt="" aria-hidden="true" className="tile-img" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        <div style={{ position: "absolute", left: 0, top: 0, background: ev.feature ? "var(--sourr-white)" : "var(--sourr-orange)", color: ev.feature ? "var(--sourr-orange)" : "var(--sourr-white)", padding: "clamp(10px,1.2vw,16px) clamp(14px,1.6vw,20px)" }}>
          <div style={{ ...CAPS, fontSize: "clamp(34px,3.6vw,56px)", lineHeight: .9, letterSpacing: "-0.03em" }}>{d.day}</div>
          <div style={{ ...CAPS, ...T.meta, marginTop: 4 }}>{d.month}</div>
        </div>
        <div style={{ position: "absolute", right: 0, top: 0 }}><Kind tone="white">{ev.kind}</Kind></div>
      </div>
      <div style={{ padding: "clamp(20px,2.4vw,32px)", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <h3 style={{ margin: 0, ...CAPS, ...T.lead }}>{ev.name}</h3>
        <p style={{ margin: 0, ...CAPS, ...T.meta, color: "var(--sourr-orange)" }}>{d.weekday} · {ev.start} Uhr · {ev.km}</p>
        <p style={{ margin: 0, ...BODY, fontSize: "clamp(15px,1.1vw,19px)", opacity: .85 }}>{ev.place}</p>
        <p style={{ margin: 0, ...BODY, fontSize: "clamp(16px,1.2vw,20px)" }}>{ev.reward}</p>
        <p style={{ margin: "auto 0 0", paddingTop: 16 }}>
          <Cta type="button" tone="ghost" onClick={() => downloadIcs("sourr-" + ev.iso + ".ics", icsForEvent(ev))}>+ Kalender</Cta>
        </p>
      </div>
    </Reveal>
  );
}

const PAGE = 4;

function Events({ dark, motion }) {
  const list = React.useMemo(() => upcomingEvents(), []);
  const [shown, setShown] = React.useState(PAGE);
  const visible = list.slice(0, shown);
  const rest = list.length - visible.length;
  return (
    <section id="events" aria-labelledby="events-h" style={{ background: dark ? "var(--sourr-black)" : "var(--sourr-white)" }}>
      <div style={{ position: "relative", height: "clamp(80px,10vw,130px)", overflow: "hidden" }}>
        <Band text="Runs Rides" fill={dark ? "orange" : "black"} motion={motion} />
      </div>
      <div className="gut" style={{ paddingTop: "clamp(48px,6vw,80px)", paddingBottom: "clamp(56px,8vw,120px)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: "clamp(28px,4vw,56px)" }}>
          <Reveal>
            <Eyebrow>Nur was noch kommt</Eyebrow>
            <Head as="h2" id="events-h" step="title" tone={dark ? "white" : "black"} text="Upcoming Dates." />
          </Reveal>
          <Reveal delay={100}>
            <Cta type="button" onClick={() => downloadIcs("sourr-termine.ics", icsAll())}>Alle Termine in den Kalender</Cta>
          </Reveal>
        </div>
        {list.length ? (
          <React.Fragment>
            <ul className="grid-cards" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {visible.map((e, i) => <EventCard key={e.iso + e.name} ev={e} delay={(i % PAGE) * 110} />)}
            </ul>
            {rest > 0 && (
              <p style={{ margin: "clamp(28px,3.4vw,48px) 0 0", textAlign: "center" }}>
                <Cta type="button" tone="ghost" onClick={() => setShown(shown + PAGE)}>
                  Mehr laden ({rest})
                </Cta>
              </p>
            )}
          </React.Fragment>
        ) : (
          <p style={{ margin: 0, color: dark ? "var(--sourr-white)" : "var(--sourr-black)", ...CAPS, ...T.lead }}>
            Gerade keine Sondertermine. Dienstag und Donnerstag laufen trotzdem.
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------------- highlights ---------------- */

function Highlights() {
  return (
    <div>
      {HIGHLIGHTS.map((h, i) => (
        <section key={h.photo} aria-label={h.kicker} style={{ position: "relative", minHeight: "clamp(420px,58vh,720px)", display: "flex", overflow: "hidden", background: "var(--sourr-black)" }}>
          <img src={A + "/" + h.photo} alt="" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: i % 2 ? "50% 40%" : "50% 55%" }} />
          <div className="gut" style={{ position: "relative", width: "100%", alignSelf: "flex-end", paddingTop: "clamp(90px,14vw,200px)", paddingBottom: "clamp(32px,5vw,80px)", background: "linear-gradient(to top, rgba(0,0,0,.9) 0%, rgba(0,0,0,.84) 58%, rgba(0,0,0,0) 100%)", display: "flex", justifyContent: i % 2 ? "flex-end" : "flex-start" }}>
            <Reveal>
              <p style={{ margin: "0 0 clamp(12px,1.6vw,20px)", color: "var(--sourr-orange)", ...CAPS, ...T.meta }}>{h.kicker}</p>
              <Head as="p" step="title" tone="white" text={h.text} accent={h.accent} style={{ maxWidth: "18ch", textAlign: i % 2 ? "right" : "left" }} />
            </Reveal>
          </div>
        </section>
      ))}
    </div>
  );
}

/* ---------------- first time ---------------- */

/** Onboarding for newcomers — the single biggest barrier to a first club run is
    not knowing what happens, so the site answers that before it asks for anything. */
function FirstTime({ dark }) {
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  const hair = dark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.2)";
  return (
    <section id="first" className="sec gut" aria-labelledby="first-h" style={{ position: "relative", background: dark ? "var(--sourr-black)" : "var(--sourr-white)", overflow: "hidden" }}>
      <LineArt className="deco" shape="waveDiag" tone="orange" width={1100} left={"58%"} top={"6%"} assetBase={A} />
      <div style={{ position: "relative" }}>
        <Reveal><Eyebrow>Noch nie mitgelaufen?</Eyebrow></Reveal>
        <Reveal delay={80}>
          <Head as="h2" id="first-h" step="title" tone={dark ? "white" : "black"} text={FIRSTTIME.claim.text} accent={FIRSTTIME.claim.accent} />
        </Reveal>

        <ol className="steps" style={{ listStyle: "none", margin: "clamp(36px,5vw,72px) 0 0", padding: 0 }}>
          {FIRSTTIME.steps.map((st, i) => (
            <Reveal key={st.k} as="li" delay={i * 90} style={{ borderTop: "1px solid " + hair, paddingTop: "clamp(18px,2vw,26px)", paddingBottom: "clamp(18px,2vw,26px)", color: fg }}>
              <div className="step-row">
                <span style={{ color: "var(--sourr-orange)", ...CAPS, fontSize: "clamp(30px,3.4vw,52px)", lineHeight: .9, letterSpacing: "-0.03em" }}>{st.k}</span>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ margin: 0, ...CAPS, ...T.lead }}>{st.h}</h3>
                  <p style={{ margin: "10px 0 0", maxWidth: "52ch", ...BODY, fontSize: "clamp(16px,1.25vw,21px)" }}>{st.p}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120} style={{ marginTop: "clamp(40px,5vw,80px)" }}>
          <h3 style={{ margin: "0 0 clamp(18px,2vw,28px)", color: "var(--sourr-orange)", ...CAPS, ...T.meta }}>Was alle vorher fragen</h3>
          <dl className="grid-2-plain" style={{ margin: 0 }}>
            {FIRSTTIME.faq.map((f) => (
              <div key={f.q} style={{ borderTop: "2px solid var(--sourr-orange)", paddingTop: 16, color: fg }}>
                <dt style={{ ...CAPS, ...T.meta }}>{f.q}</dt>
                <dd style={{ margin: "10px 0 0", maxWidth: "46ch", ...BODY, fontSize: "clamp(16px,1.2vw,20px)" }}>{f.a}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- join ---------------- */

function Join({ dark }) {
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  return (
    <section id="join" className="sec gut" aria-labelledby="join-h" style={{ position: "relative", background: dark ? "var(--sourr-black)" : "var(--sourr-white)", overflow: "hidden" }}>
      <LineArt className="deco" shape="waveArc" tone="orange" width={700} left={"72%"} top={40} assetBase={A} />
      <div className="grid-split" style={{ position: "relative" }}>
        <Reveal>
          <Eyebrow>Mitmachen</Eyebrow>
          <Head as="h2" id="join-h" step="title" tone={dark ? "white" : "black"} text={"Keine Anmeldung.\nKein Beitrag."} accent="Nur da sein." />
          <p style={{ maxWidth: "42ch", marginTop: "clamp(20px,3vw,40px)", color: fg, ...BODY, fontSize: "clamp(17px,1.35vw,24px)" }}>
            Alles Weitere läuft über die WhatsApp Community. Wer die Strecken nachfahren will, findet sie im Strava Club.
          </p>
          <address style={{ marginTop: "clamp(16px,2vw,28px)", fontStyle: "normal", color: fg, ...BODY, fontSize: "clamp(16px,1.2vw,20px)", opacity: .8 }}>
            Treffpunkt: Le-Puy-Straße 15 · 59872 Meschede
          </address>
        </Reveal>
        <Reveal delay={140} style={{ display: "grid", gap: 16, alignContent: "start" }}>
          {[LINKS.whatsapp, LINKS.strava].map((l, i) => (
            <a key={l.label} href={l.href} className="linkcard"
              style={{ display: "block", padding: "clamp(20px,2.4vw,32px)", border: 0, textDecoration: "none", background: i === 0 ? "var(--sourr-orange)" : (dark ? "rgba(255,255,255,.12)" : "var(--sourr-black)"), color: "var(--sourr-white)" }}>
              <span style={{ display: "flex", justifyContent: "space-between", gap: 16, ...CAPS, ...T.lead }}>{l.label}<span className="linkcard-arrow" aria-hidden="true">→</span></span>
              <span style={{ display: "block", marginTop: 10, ...BODY, fontSize: "clamp(15px,1.15vw,20px)", opacity: .92 }}>{l.note}</span>
            </a>
          ))}
          <div style={{ marginTop: 8, padding: "clamp(18px,2.2vw,28px)", border: "2px solid " + (dark ? "rgba(255,255,255,.4)" : "rgba(0,0,0,.3)"), color: fg }}>
            <Countdown tone={dark ? "white" : "black"} compact />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */

function Footer() {
  return (
    <footer className="gut" style={{ background: "var(--sourr-black)", paddingTop: "clamp(40px,6vw,80px)", paddingBottom: "clamp(32px,4vw,56px)", color: "var(--sourr-white)" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 32 }}>
        <div>
          <Wordmark tone="white" width={200} assetBase={A} />
          <p style={{ margin: "20px 0 0", display: "flex", flexWrap: "wrap", gap: 20, ...CAPS, ...T.meta }}>
            <a href={LINKS.whatsapp.href} style={{ color: "var(--sourr-white)", borderBottom: "2px solid var(--sourr-orange)", textDecoration: "none" }}>WhatsApp</a>
            <a href={LINKS.strava.href} style={{ color: "var(--sourr-white)", borderBottom: "2px solid var(--sourr-orange)", textDecoration: "none" }}>Strava</a>
          </p>
        </div>
        <p style={{ margin: 0, textAlign: "right", ...CAPS, ...T.meta, lineHeight: 1.4 }}>
          <span style={{ ...BODY, fontSize: "clamp(15px,1.15vw,20px)", display: "block", marginBottom: 8, opacity: .8 }}>Le-Puy-Straße 15 · 59872 Meschede</span>
          Come for the run.<br />
          Stay for the <span style={{ fontFamily: "var(--font-accent)", letterSpacing: "-0.07em" }}>people.</span>
        </p>
      </div>
    </footer>
  );
}

Object.assign(window, { Header, NextUp, Hero, Purpose, Weekly, Quote, Events, Highlights, FirstTime, Join, Footer, Cta, Head, Eyebrow, Band, Reveal, Kind, Countdown, T, CAPS, BODY, EASE });
