const STORE = "sourr-site-theme";
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ThemeToggle({ dark, onToggle }) {
  return (
    <div className="tweaks">
      <button type="button" role="switch" aria-checked={dark} onClick={onToggle}
        style={{
          display: "flex", alignItems: "center", gap: 10, appearance: "none", cursor: "pointer",
          border: "1px solid " + (dark ? "rgba(255,255,255,.45)" : "rgba(0,0,0,.35)"),
          background: dark ? "var(--sourr-black)" : "var(--sourr-white)", color: dark ? "var(--sourr-white)" : "var(--sourr-black)",
          padding: "10px 14px", minHeight: 44, borderRadius: 0,
          font: "700 13px/1 system-ui", letterSpacing: ".06em", textTransform: "uppercase",
          transition: "background var(--motion-fast) var(--motion-ease)",
        }}>
        <span aria-hidden="true" style={{ width: 34, height: 18, background: dark ? "var(--sourr-orange)" : "rgba(0,0,0,.2)", position: "relative", display: "block", flex: "0 0 auto" }}>
          <span style={{ position: "absolute", top: 2, left: dark ? 18 : 2, width: 14, height: 14, background: dark ? "var(--sourr-white)" : "var(--sourr-black)", transition: "left var(--motion-base) var(--motion-ease)" }} />
        </span>
        {dark ? "Dark" : "Light"}
      </button>
    </div>
  );
}

function Site() {
  const [dark, setDark] = React.useState(() => {
    try {
      const saved = localStorage.getItem(STORE);
      if (saved) return saved === "dark";
    } catch (e) {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [active, setActive] = React.useState("top");
  const motion = !REDUCED;

  React.useEffect(() => {
    try { localStorage.setItem(STORE, dark ? "dark" : "light"); } catch (e) {}
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  const go = (id) => {
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    const y = id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: REDUCED ? "auto" : "smooth" });
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };

  React.useEffect(() => {
    const ids = ["top"].concat(NAV.map((n) => n.id));
    const onScroll = () => {
      let cur = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <React.Fragment>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); go("purpose"); }}>Zum Inhalt springen</a>
      <div style={{ background: dark ? "var(--sourr-black)" : "var(--sourr-white)", fontFamily: "var(--font-display)", fontWeight: 700 }}>
        <Header active={active} onNav={go} dark={dark} />
        <NextUp dark={dark} />
        <main id="main">
          <Hero motion={motion} />
          <Purpose dark={dark} />
          <Weekly dark={dark} />
          <Quote />
          <Events dark={dark} motion={motion} />
          <Highlights />
          <FirstTime dark={dark} />
          <Join dark={dark} />
        </main>
        <Footer />
        <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
      </div>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Site />);
