/* SOURR Shop — Produktdaten.
   Preise in Cent (3000 = 30,00 €). Alle Preise, Texte und Größen sind
   PLATZHALTER und müssen vor dem Start bestätigt werden.
   photo: Dateiname in /assets. null = grauer Platzhalter "Foto folgt". */

const PRODUCTS = [
  {
    id: "stickerset",
    name: "Sticker Set",
    price: 500,
    sizes: null,
    text: "Ein Set SOURR-Sticker für Flasche, Rad und Laptop.",
    photo: null,
  },
  {
    id: "tshirt",
    name: "T-Shirt",
    price: 3000,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    text: "Das Club-Shirt. Zum Laufen, für danach und für alles dazwischen.",
    photo: null,
  },
  {
    id: "longsleeve",
    name: "Longsleeve",
    price: 4000,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    text: "Für die Dienstage, an denen es um 18 Uhr schon dunkel ist.",
    photo: null,
  },
];

/* Hinweis unter den Produkten. */
const SHOP_NOTE = "Abholung beim Dienstagslauf an der Le-Puy-Straße 15 in Meschede. Kein Versand.";
