/* SOURR Shop — Übersicht, Produktseite und Warenkorb.
   Adressen: #/ = Übersicht, #/tshirt = Produktseite (id aus products.js).
   Der Warenkorb liegt im localStorage des Browsers. Bezahlt wird später über
   Stripe Checkout; dafür ruft der Button /api/checkout auf (Server-Funktion,
   kommt mit dem Umzug zu Cloudflare). Bis dahin erscheint ein Hinweis. */
(function () {
  const KEY = "sourr-cart";
  const A = "../assets/";
  const $ = (id) => document.getElementById(id);
  const euro = (c) => (c / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const photoHtml = (p, i, alt) => p.photos[i]
    ? `<img src="${A + esc(p.photos[i])}" alt="${alt ? esc(alt) : ""}" loading="lazy"${i ? ' class="alt"' : ""}>`
    : "";
  const noPhoto = `<span class="none caps s">Foto folgt</span>`;

  /* ---------- Laufband + feste Texte ---------- */
  const run = `<span>${esc(SHOP_BANNER)}</span>`.repeat(6);
  $("band").innerHTML = run + run;
  $("note").textContent = SHOP_PICKUP;
  $("cart-pickup").textContent = SHOP_PICKUP;
  $("n-items").textContent = PRODUCTS.length + " Artikel";

  /* ---------- Übersicht ---------- */
  $("products").innerHTML = PRODUCTS.map((p) => `
    <li class="item">
      <a href="#/${p.id}">
        <div class="ph">
          ${p.badge ? `<span class="badge caps s">${esc(p.badge)}</span>` : ""}
          ${p.photos.length ? photoHtml(p, 0, p.name) + photoHtml(p, 1, "") : noPhoto}
        </div>
        <div class="meta caps s"><span class="name">${esc(p.name)}</span><span>${euro(p.price)}</span></div>
      </a>
    </li>`).join("");

  /* ---------- Produktseite ---------- */
  let current = null;
  function showProduct(p) {
    current = p;
    $("pdp-h").textContent = p.name;
    $("pdp-price").textContent = euro(p.price);
    $("pdp-text").textContent = p.text;
    $("gallery").innerHTML = p.photos.length
      ? p.photos.map((f, i) => `<div class="ph"><img src="${A + esc(f)}" alt="${i ? "" : esc(p.name)}"></div>`).join("")
      : `<div class="ph">${noPhoto}</div>`;
    const sz = $("pdp-sizes");
    sz.classList.remove("err");
    $("pdp-err").textContent = "";
    sz.hidden = !p.sizes;
    sz.innerHTML = p.sizes
      ? `<legend>Größe</legend><div class="row">${p.sizes.map((s) =>
          `<label><input type="radio" name="size" value="${esc(s)}"><span>${esc(s)}</span></label>`).join("")}</div>`
      : "";
    $("pdp-info").innerHTML = (p.info || []).map((r) =>
      `<details><summary class="caps s">${esc(r.h)}</summary><p class="body">${esc(r.p)}</p></details>`).join("");
    document.title = p.name + " — SOURR Shop";
  }

  $("pdp-sizes").addEventListener("change", () => {
    $("pdp-sizes").classList.remove("err");
    $("pdp-err").textContent = "";
  });
  $("pdp-add").addEventListener("click", () => {
    const p = current;
    let size = null;
    if (p.sizes) {
      const picked = document.querySelector('#pdp-sizes input[name="size"]:checked');
      if (!picked) {
        $("pdp-sizes").classList.add("err");
        $("pdp-err").textContent = "Bitte erst eine Größe wählen.";
        return;
      }
      size = picked.value;
    }
    add(p.id, size);
    toast(`${p.name}${size ? " · " + size : ""} liegt im Warenkorb`);
  });

  /* ---------- einfache Navigation über die Adresse ---------- */
  function route() {
    const id = location.hash.replace(/^#\/?/, "");
    const p = byId[id];
    $("view-list").hidden = !!p;
    $("view-product").hidden = !p;
    $("nav-shop").setAttribute("aria-current", p ? "false" : "page");
    if (p) showProduct(p);
    else document.title = "Shop — SOURR Run & Ride Club";
    window.scrollTo(0, 0);
    if (route.ran) $("main").focus({ preventScroll: true });
    route.ran = true;
  }
  window.addEventListener("hashchange", route);

  /* ---------- Warenkorb-Speicher ---------- */
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      // Nur Einträge behalten, die es als Produkt (und Größe) noch gibt.
      return raw.filter((l) => byId[l.id] && l.qty > 0 && (!byId[l.id].sizes || byId[l.id].sizes.includes(l.size)));
    } catch (e) { return []; }
  }
  let cart = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    render();
  }
  function add(id, size) {
    const line = cart.find((l) => l.id === id && l.size === size);
    if (line) line.qty = Math.min(line.qty + 1, 20);
    else cart.push({ id, size, qty: 1 });
    save();
  }

  /* ---------- Warenkorb-Anzeige ---------- */
  function render() {
    const count = cart.reduce((n, l) => n + l.qty, 0);
    const total = cart.reduce((n, l) => n + l.qty * byId[l.id].price, 0);
    $("count").textContent = count;
    $("total").textContent = euro(total);
    $("cart-empty").hidden = cart.length > 0;
    $("checkout").disabled = cart.length === 0;
    $("cart-items").innerHTML = cart.map((l, i) => {
      const p = byId[l.id];
      const label = p.name + (l.size ? " · " + l.size : "");
      return `<li>
        <div class="thumb">${photoHtml(p, 0, "")}</div>
        <p class="caps s">${esc(label)}</p>
        <p class="caps s">${euro(p.price * l.qty)}</p>
        <div class="qty caps s" role="group" aria-label="Anzahl ${esc(label)}">
          <button type="button" data-dec="${i}" aria-label="Eins weniger">−</button>
          <output>${l.qty}</output>
          <button type="button" data-inc="${i}" aria-label="Eins mehr">+</button>
        </div>
        <button type="button" class="rm caps s" data-rm="${i}" aria-label="${esc(label)} entfernen">Entfernen</button>
      </li>`;
    }).join("");
  }
  $("cart-items").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.inc) cart[+t.dataset.inc].qty = Math.min(cart[+t.dataset.inc].qty + 1, 20);
    if (t.dataset.dec) { const l = cart[+t.dataset.dec]; l.qty -= 1; if (l.qty < 1) cart.splice(+t.dataset.dec, 1); }
    if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
    save();
  });

  const dlg = $("cart");
  $("open-cart").addEventListener("click", () => dlg.showModal());
  $("close-cart").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------- Kasse ---------- */
  $("checkout").addEventListener("click", async () => {
    const btn = $("checkout");
    btn.disabled = true;
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart.map(({ id, size, qty }) => ({ id, size, qty })) }),
      });
      const data = res.ok ? await res.json() : null;
      if (data && data.url) { window.location.href = data.url; return; }
      throw new Error("no checkout");
    } catch (e) {
      toast("Die Kasse ist noch nicht angeschlossen. Das ist eine Vorschau.");
    }
    btn.disabled = cart.length === 0;
  });

  let tt;
  function toast(msg) {
    const el = $("toast");
    // Ein offener Dialog liegt über allem, der Hinweis muss dann mit hinein.
    (dlg.open ? dlg : document.body).appendChild(el);
    el.textContent = msg; el.hidden = false;
    clearTimeout(tt); tt = setTimeout(() => { el.hidden = true; }, 3200);
  }

  render();
  route();
})();
