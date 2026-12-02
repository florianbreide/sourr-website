/* SOURR Shop — Produktliste und Warenkorb.
   Der Warenkorb liegt im localStorage des Browsers. Bezahlt wird später über
   Stripe Checkout; dafür ruft der Button /api/checkout auf (Server-Funktion,
   kommt mit dem Umzug zu Cloudflare). Bis dahin erscheint ein Hinweis. */
(function () {
  const KEY = "sourr-cart";
  const $ = (id) => document.getElementById(id);
  const euro = (c) => (c / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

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

  /* ---------- Produktkarten ---------- */
  function cardHtml(p) {
    const photo = p.photo
      ? `<img src="../assets/${esc(p.photo)}" alt="${esc(p.name)}">`
      : `<span class="caps t-meta">Foto folgt</span>`;
    const sizes = p.sizes
      ? `<fieldset class="sizes" id="sz-${p.id}">
           <legend class="caps" style="font-size:19px">Größe</legend>
           ${p.sizes.map((s) => `<label><input type="radio" name="size-${p.id}" value="${esc(s)}"><span class="caps">${esc(s)}</span></label>`).join("")}
         </fieldset>
         <p class="err-msg caps" id="err-${p.id}" aria-live="polite"></p>`
      : "";
    return `<li class="card">
      <div class="ph">${photo}</div>
      <div class="in">
        <h2 class="caps t-lead">${esc(p.name)}</h2>
        <p class="price caps t-meta">${euro(p.price)}</p>
        <p class="body">${esc(p.text)}</p>
        <div class="push">
          ${sizes}
          <button class="btn caps t-meta" type="button" data-add="${p.id}">In den Warenkorb</button>
        </div>
      </div>
    </li>`;
  }
  $("products").innerHTML = PRODUCTS.map(cardHtml).join("");
  $("note").textContent = SHOP_NOTE;

  $("products").addEventListener("change", (e) => {
    const fs = e.target.closest(".sizes");
    if (fs) { fs.classList.remove("err"); $("err-" + fs.id.slice(3)).textContent = ""; }
  });
  $("products").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const p = byId[btn.dataset.add];
    let size = null;
    if (p.sizes) {
      const picked = document.querySelector(`input[name="size-${p.id}"]:checked`);
      if (!picked) {
        $("sz-" + p.id).classList.add("err");
        $("err-" + p.id).textContent = "Bitte erst eine Größe wählen.";
        return;
      }
      size = picked.value;
    }
    add(p.id, size);
    toast(`${p.name}${size ? " · " + size : ""} liegt im Warenkorb`);
  });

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
      return `<li>
        <p class="caps t-meta">${esc(p.name)}${l.size ? " · " + esc(l.size) : ""}</p>
        <p class="caps t-meta">${euro(p.price * l.qty)}</p>
        <div class="qty" role="group" aria-label="Anzahl ${esc(p.name)}${l.size ? " " + esc(l.size) : ""}">
          <button type="button" data-dec="${i}" aria-label="Eins weniger">−</button>
          <output class="caps t-meta">${l.qty}</output>
          <button type="button" data-inc="${i}" aria-label="Eins mehr">+</button>
        </div>
        <button type="button" class="rm body" data-rm="${i}">Entfernen</button>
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
})();
