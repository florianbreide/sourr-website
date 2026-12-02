/* SOURR Shop — Produktdaten.
   Preise in Cent (3000 = 30,00 €). Alle Preise, Texte und Größen sind
   PLATZHALTER und müssen vor dem Start bestätigt werden.

   photos: Dateinamen in /assets, das erste Foto ist das Hauptbild, das zweite
           erscheint beim Drüberfahren in der Übersicht. Leer = "Foto folgt".
   badge:  kleines Etikett oben links auf dem Bild, z. B. "Neu". null = keins.
   info:   aufklappbare Zeilen auf der Produktseite. */

const PRODUCTS = [
  {
    id: "tshirt",
    name: "T-Shirt",
    price: 3000,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    badge: "Neu",
    text: "Das Club-Shirt. Zum Laufen, für danach und für alles dazwischen.",
    photos: [],
    info: [
      { h: "Material", p: "Folgt." },
      { h: "Passform", p: "Fällt normal aus. Zwischen zwei Größen lieber die größere nehmen." },
    ],
  },
  {
    id: "longsleeve",
    name: "Longsleeve",
    price: 4000,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    badge: "Neu",
    text: "Für die Dienstage, an denen es um 18 Uhr schon dunkel ist.",
    photos: [],
    info: [
      { h: "Material", p: "Folgt." },
      { h: "Passform", p: "Fällt normal aus. Zwischen zwei Größen lieber die größere nehmen." },
    ],
  },
  {
    id: "stickerset",
    name: "Sticker Set",
    price: 500,
    sizes: null,
    badge: null,
    text: "Ein Set SOURR-Sticker für Flasche, Rad und Laptop.",
    photos: [],
    info: [
      { h: "Inhalt", p: "Folgt." },
    ],
  },
];

/* Laufband ganz oben. */
const SHOP_BANNER = "Abholung beim Dienstagslauf in Meschede";

/* Steht auf jeder Produktseite unter dem Preis und im Warenkorb. */
const SHOP_PICKUP = "Abholung beim Dienstagslauf an der Le-Puy-Straße 15, 59872 Meschede. Kein Versand.";
