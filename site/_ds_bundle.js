/* @ds-bundle: {"format":4,"namespace":"SOURRDesignSystem_260bc3","components":[{"name":"LogoTile","sourcePath":"components/brand/LogoTile.jsx"},{"name":"Wordmark","sourcePath":"components/brand/Wordmark.jsx"},{"name":"PhotoBackdrop","sourcePath":"components/layout/PhotoBackdrop.jsx"},{"name":"PostCanvas","sourcePath":"components/layout/PostCanvas.jsx"},{"name":"LineArt","sourcePath":"components/motif/LineArt.jsx"},{"name":"Marquee","sourcePath":"components/motif/Marquee.jsx"},{"name":"DetailStack","sourcePath":"components/type/DetailStack.jsx"},{"name":"DisplayHeadline","sourcePath":"components/type/DisplayHeadline.jsx"},{"name":"StatBlock","sourcePath":"components/type/StatBlock.jsx"}],"sourceHashes":{"components/brand/LogoTile.jsx":"60296f2a5021","components/brand/Wordmark.jsx":"d26924665c48","components/layout/PhotoBackdrop.jsx":"7ea183e09464","components/layout/PostCanvas.jsx":"b39b8b831b7a","components/motif/LineArt.jsx":"764f8deca956","components/motif/Marquee.jsx":"bed85e38a2f4","components/type/DetailStack.jsx":"c439bd95a188","components/type/DisplayHeadline.jsx":"b21ead96d6e0","components/type/StatBlock.jsx":"933f25c4a373","ui_kits/social/kit.jsx":"6d300bca857f","ui_kits/social/posters.jsx":"b8ff1b865655","ui_kits/website/calendar.js":"c34b2da552a2","ui_kits/website/data.js":"456ccf646e25","ui_kits/website/kit.jsx":"e7d25a050ae4","ui_kits/website/sections.jsx":"5c929fb090e8"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SOURRDesignSystem_260bc3 = window.SOURRDesignSystem_260bc3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/LogoTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The square SOURR badge bitmap from the source file — profile picture / sticker use. */
function LogoTile({
  size = 160,
  assetBase = "assets",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "img",
    "aria-label": "SOURR",
    style: {
      width: size,
      height: size,
      background: "url(" + assetBase + "/sourr-logo-tile.png) center / cover no-repeat",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { LogoTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/LogoTile.jsx", error: String((e && e.message) || e) }); }

// components/brand/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const FILES = {
  black: "sourr-wordmark-black.svg",
  white: "sourr-wordmark-white.svg",
  orange: "sourr-wordmark-orange.svg"
};

/** The SOURR logotype, straight from the .fig (190x51 at native size). */
function Wordmark({
  tone = "black",
  width = 190,
  assetBase = "assets",
  style,
  ...rest
}) {
  const src = assetBase + "/" + (FILES[tone] || FILES.black);
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src,
    alt: "SOURR",
    style: {
      display: "block",
      width,
      height: "auto",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/layout/PhotoBackdrop.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A full-bleed photograph inside a PostCanvas, positioned exactly as in the source frames. */
function PhotoBackdrop({
  src,
  left = 0,
  top = 0,
  width = "100%",
  height = "100%",
  position = "center",
  size = "cover",
  dim = 0,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "absolute",
      left,
      top,
      width,
      height,
      background: "url(" + src + ") " + position + " / " + size + " no-repeat",
      ...style
    }
  }, rest), dim > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0," + dim + ")"
    }
  }));
}
Object.assign(__ds_scope, { PhotoBackdrop });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/PhotoBackdrop.jsx", error: String((e && e.message) || e) }); }

// components/layout/PostCanvas.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const PRESETS = {
  post: [1080, 1350],
  square: [1080, 1080],
  story: [1080, 1920],
  banner: [2753, 914]
};

/** The fixed poster frame every SOURR asset is built inside. */
function PostCanvas({
  format = "post",
  bg = "white",
  scale = 1,
  children,
  style,
  ...rest
}) {
  const [w, h] = PRESETS[format] || PRESETS.post;
  const frame = /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      width: w,
      height: h,
      overflow: "hidden",
      background: bg === "black" ? "var(--sourr-black)" : bg === "orange" ? "var(--sourr-orange)" : "var(--sourr-white)",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      transform: scale === 1 ? undefined : "scale(" + scale + ")",
      transformOrigin: "top left",
      ...style
    }
  }, rest), children);
  if (scale === 1) return frame;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: w * scale,
      height: h * scale,
      overflow: "hidden"
    }
  }, frame);
}
Object.assign(__ds_scope, { PostCanvas });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/PostCanvas.jsx", error: String((e && e.message) || e) }); }

// components/motif/LineArt.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SHAPES = {
  heart: ["line-heart", 545, 492],
  waveWide: ["line-wave-wide", 2598.835, 1271.694],
  waveDiag: ["line-wave-diag", 1129.073, 552.492],
  waveSoft: ["line-wave-soft", 1453, 711],
  waveArc: ["line-wave-arc", 746.202, 345.998],
  blobWide: ["line-wave-band", 995, 487],
  blobTall: ["line-wave-tall", 700, 927],
  blob: ["mark-blob-outline", 231, 113]
};
const TONES = {
  black: "black",
  white: "white",
  orange: "orange"
};

/** Hand-drawn hairline overlays — open route lines and closed loop/blob outlines. */
function LineArt({
  shape = "waveWide",
  tone = "orange",
  width,
  left = 0,
  top = 0,
  rotate = 0,
  assetBase = "assets",
  style,
  ...rest
}) {
  const [file, w, h] = SHAPES[shape] || SHAPES.waveWide;
  const scale = typeof width === "number" ? width / w : 1;
  const src = assetBase + "/" + file + "-" + (TONES[tone] || TONES.orange) + ".svg";
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src,
    alt: "",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left,
      top,
      width: width || w,
      height: typeof width === "number" ? h * scale : h,
      transform: rotate ? "rotate(" + rotate + "deg)" : undefined,
      transformOrigin: "top left",
      pointerEvents: "none",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { LineArt });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motif/LineArt.jsx", error: String((e && e.message) || e) }); }

// components/motif/Marquee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const FILLS = {
  orange: "var(--sourr-orange)",
  black: "var(--sourr-black)",
  white: "var(--sourr-white)"
};
const TEXTS = {
  orange: "var(--sourr-white)",
  black: "var(--sourr-white)",
  white: "var(--sourr-black)"
};

/** The signature tilted repeating band. */
function Marquee({
  text = "Runs Rides",
  fill = "orange",
  top = 600,
  tilt = -3.27,
  height = 75,
  repeat = 14,
  animated = true,
  style,
  ...rest
}) {
  const run = Array.from({
    length: repeat
  }, () => text).join(" ") + " ";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "absolute",
      left: "-20%",
      top,
      width: "140%",
      height,
      background: FILLS[fill] || FILLS.orange,
      transform: "rotate(" + tilt + "deg)",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      whiteSpace: "nowrap",
      willChange: "transform",
      animation: animated ? "sourr-marquee var(--marquee-speed) linear infinite" : "none",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "var(--type-marquee-size)",
      lineHeight: "var(--type-marquee-lh)",
      textTransform: "uppercase",
      color: TEXTS[fill] || TEXTS.orange
    }
  }, /*#__PURE__*/React.createElement("span", null, run), /*#__PURE__*/React.createElement("span", null, run)));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motif/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/type/DetailStack.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  name: {
    fontSize: "var(--type-name-size)",
    lineHeight: "var(--type-name-lh)"
  },
  title: {
    fontSize: "var(--type-title-size)",
    lineHeight: "var(--type-title-lh)"
  },
  lead: {
    fontSize: "var(--type-lead-size)",
    lineHeight: "var(--type-lead-lh)"
  }
};
const TONES = {
  black: "var(--sourr-black)",
  white: "var(--sourr-white)",
  orange: "var(--sourr-orange)"
};

/** The stacked event facts / schedule rows of a SOURR post. */
function DetailStack({
  items = [],
  size = "name",
  tone = "white",
  gap = 24,
  left,
  top,
  width,
  style,
  ...rest
}) {
  const positioned = left !== undefined || top !== undefined;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: positioned ? "absolute" : "relative",
      left,
      top,
      width,
      display: "flex",
      flexDirection: "column",
      gap,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "var(--track-display)",
      color: TONES[tone] || TONES.white,
      ...(SIZES[size] || SIZES.name),
      ...style
    }
  }, rest), items.map((line, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      whiteSpace: "pre-line"
    }
  }, line)));
}
Object.assign(__ds_scope, { DetailStack });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/type/DetailStack.jsx", error: String((e && e.message) || e) }); }

// components/type/DisplayHeadline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  hero: {
    fontSize: "var(--type-hero-size)",
    lineHeight: "var(--type-hero-lh)",
    letterSpacing: "var(--track-flat)"
  },
  name: {
    fontSize: "var(--type-name-size)",
    lineHeight: "var(--type-name-lh)",
    letterSpacing: "var(--track-display)"
  },
  title: {
    fontSize: "var(--type-title-size)",
    lineHeight: "var(--type-title-lh)",
    letterSpacing: "var(--track-display)"
  },
  lead: {
    fontSize: "var(--type-lead-size)",
    lineHeight: "var(--type-lead-lh)",
    letterSpacing: "var(--track-display)"
  },
  meta: {
    fontSize: "var(--type-meta-size)",
    lineHeight: "var(--type-meta-lh)",
    letterSpacing: "var(--track-display)"
  }
};
const TONES = {
  black: "var(--sourr-black)",
  white: "var(--sourr-white)",
  orange: "var(--sourr-orange)"
};

/** Uppercase Helvetica Neue Bold statement, optionally ending in a DynaPuff accent word. */
function DisplayHeadline({
  text = "",
  accent,
  size = "title",
  tone = "black",
  align = "left",
  left,
  top,
  width,
  style,
  ...rest
}) {
  const positioned = left !== undefined || top !== undefined;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: positioned ? "absolute" : "relative",
      left,
      top,
      width,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      color: TONES[tone] || TONES.black,
      textAlign: align,
      whiteSpace: "pre-line",
      ...(SIZES[size] || SIZES.title),
      ...style
    }
  }, rest), text, accent ? /*#__PURE__*/React.createElement(React.Fragment, null, text ? " " : null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-accent)",
      letterSpacing: "var(--track-accent)",
      marginLeft: "0.14em"
    }
  }, accent)) : null);
}
Object.assign(__ds_scope, { DisplayHeadline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/type/DisplayHeadline.jsx", error: String((e && e.message) || e) }); }

// components/type/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  black: "var(--sourr-black)",
  white: "var(--sourr-white)",
  orange: "var(--sourr-orange)"
};

/** A run readout: label above, value below, both at 40/40. */
function StatBlock({
  label = "",
  value = "",
  tone = "white",
  align = "center",
  left,
  top,
  width = 252,
  style,
  ...rest
}) {
  const positioned = left !== undefined || top !== undefined;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: positioned ? "absolute" : "relative",
      left,
      top,
      width,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      fontSize: "var(--type-stat-size)",
      lineHeight: "var(--type-stat-lh)",
      letterSpacing: "var(--track-flat)",
      textAlign: align,
      color: TONES[tone] || TONES.white,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, label), /*#__PURE__*/React.createElement("div", null, value));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/type/StatBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/kit.jsx
try { (() => {
function SocialKit() {
  const [active, setActive] = React.useState("dates");
  const item = POSTERS.find(p => p.id === active) || POSTERS[0];
  const Poster = item.el;
  const scale = item.format === "banner" ? 0.24 : 0.48;
  const w = item.format === "banner" ? 2753 : 1080;
  const h = item.format === "banner" ? 914 : 1350;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 40,
      alignItems: "flex-start",
      padding: 40,
      fontFamily: "var(--font-display)"
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      minWidth: 220,
      position: "sticky",
      top: 40
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/sourr-wordmark-black.svg",
    width: "120",
    alt: "SOURR",
    style: {
      marginBottom: 22
    }
  }), POSTERS.map(p => /*#__PURE__*/React.createElement("button", {
    key: p.id,
    onClick: () => setActive(p.id),
    style: {
      appearance: "none",
      border: 0,
      cursor: "pointer",
      textAlign: "left",
      padding: "10px 14px",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: "var(--track-display)",
      textTransform: "uppercase",
      background: active === p.id ? "var(--sourr-orange)" : "transparent",
      color: active === p.id ? "var(--sourr-white)" : "var(--sourr-black)",
      transition: "background var(--motion-fast) var(--motion-ease)"
    }
  }, p.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      font: "400 12px/17px system-ui",
      opacity: .5
    }
  }, "Recreations of the source posts, composed from the SOURR components.")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: w * scale,
      height: h * scale,
      overflow: "hidden",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      transform: "scale(" + scale + ")",
      transformOrigin: "top left"
    }
  }, /*#__PURE__*/React.createElement(Poster, null))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(SocialKit, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/kit.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/posters.jsx
try { (() => {
const {
  PostCanvas,
  PhotoBackdrop,
  Marquee,
  LineArt,
  Wordmark,
  DisplayHeadline,
  DetailStack,
  StatBlock
} = window.SOURRDesignSystem_260bc3;
const A = "../../assets";

/* Recreation of "SOURR Slide 8" — the dates announcement over photography. */
function DatesPoster() {
  return /*#__PURE__*/React.createElement(PostCanvas, {
    format: "post"
  }, /*#__PURE__*/React.createElement(PhotoBackdrop, {
    src: A + "/photo-run-feet.jpg",
    left: -590,
    top: 0,
    width: 2400,
    height: 1350
  }), /*#__PURE__*/React.createElement(Marquee, {
    text: "Dates",
    fill: "orange",
    top: 636
  }), /*#__PURE__*/React.createElement(LineArt, {
    shape: "blob",
    tone: "black",
    width: 231,
    left: 56,
    top: 50,
    assetBase: A
  }), /*#__PURE__*/React.createElement(DisplayHeadline, {
    text: "Dates First\nHalf Of 2026",
    size: "meta",
    tone: "white",
    align: "right",
    left: 643,
    top: 77,
    width: 376
  }), /*#__PURE__*/React.createElement(DisplayHeadline, {
    text: "Come for the run.\nStay for the ",
    accent: "people.",
    size: "meta",
    tone: "black",
    left: 56,
    top: 1216,
    width: 420
  }), /*#__PURE__*/React.createElement(Wordmark, {
    tone: "white",
    width: 190,
    assetBase: A,
    style: {
      position: "absolute",
      left: 829,
      top: 1226
    }
  }));
}

/* Recreation of "SOURR WEEKLY" — the recurring club run. */
function WeeklyPoster() {
  return /*#__PURE__*/React.createElement(PostCanvas, {
    format: "post"
  }, /*#__PURE__*/React.createElement(PhotoBackdrop, {
    src: A + "/photo-road.jpg",
    left: -754,
    top: -4,
    width: 2415,
    height: 1358
  }), /*#__PURE__*/React.createElement(LineArt, {
    shape: "waveArc",
    tone: "black",
    width: 746,
    left: 679,
    top: 90,
    rotate: -37.6,
    assetBase: A
  }), /*#__PURE__*/React.createElement(DisplayHeadline, {
    text: "Sourr Sport \nClub WeeklY Run.",
    size: "title",
    tone: "black",
    left: 63,
    top: 181,
    width: 861
  }), /*#__PURE__*/React.createElement(DisplayHeadline, {
    text: "Every Tuesday at 18:00\nLe-Puy-Straßse 15\n59872 Meschede  Easy 5KM (06:00 - 06:30/km)",
    size: "lead",
    tone: "white",
    left: 63,
    top: 810,
    width: 941
  }), /*#__PURE__*/React.createElement(Wordmark, {
    tone: "white",
    width: 190,
    assetBase: A,
    style: {
      position: "absolute",
      left: 445,
      top: 1244
    }
  }));
}

/* Recreation of "SOURR Slide 15" — a single event, German logistics. */
function EventPoster() {
  return /*#__PURE__*/React.createElement(PostCanvas, {
    format: "post"
  }, /*#__PURE__*/React.createElement(PhotoBackdrop, {
    src: A + "/photo-ride-group.jpg",
    left: -118,
    top: 0,
    width: 1624,
    height: 1350
  }), /*#__PURE__*/React.createElement(LineArt, {
    shape: "heart",
    tone: "white",
    width: 545,
    left: 772,
    top: 377,
    assetBase: A
  }), /*#__PURE__*/React.createElement(DisplayHeadline, {
    text: "Valentine Miles",
    size: "name",
    tone: "white",
    left: 63,
    top: 180,
    width: 833
  }), /*#__PURE__*/React.createElement(DetailStack, {
    items: ["14.02. // 10:00 Uhr\n5 Kilometer", "Treffpunkt: Y Social Media\nLe-Puy-Straßße 15\n59872 Meschede", "Mit Käffchen\nim AnschlusS"],
    size: "lead",
    tone: "white",
    gap: 32,
    left: 63,
    top: 520,
    width: 1000
  }), /*#__PURE__*/React.createElement(Wordmark, {
    tone: "white",
    width: 190,
    assetBase: A,
    style: {
      position: "absolute",
      left: 445,
      top: 1244
    }
  }));
}

/* Recreation of "SOURR Slide 1" — the post-run recap with tracker numbers. */
function RecapPoster() {
  return /*#__PURE__*/React.createElement(PostCanvas, {
    format: "post"
  }, /*#__PURE__*/React.createElement(PhotoBackdrop, {
    src: A + "/photo-group-run.jpg",
    left: -36,
    top: -473,
    width: 1291,
    height: 2296
  }), /*#__PURE__*/React.createElement(LineArt, {
    shape: "blobWide",
    tone: "white",
    width: 995,
    left: 42,
    top: 431,
    assetBase: A
  }), /*#__PURE__*/React.createElement(StatBlock, {
    label: "Christmas",
    value: "Homerun",
    tone: "white",
    left: 414,
    top: 200
  }), /*#__PURE__*/React.createElement(StatBlock, {
    label: "Avg Speed",
    value: "06:31/km",
    left: 80,
    top: 980
  }), /*#__PURE__*/React.createElement(StatBlock, {
    label: "Distance",
    value: "4.82km",
    left: 414,
    top: 980
  }), /*#__PURE__*/React.createElement(StatBlock, {
    label: "Time",
    value: "31m 27S",
    left: 748,
    top: 980
  }), /*#__PURE__*/React.createElement(Wordmark, {
    tone: "orange",
    width: 190,
    assetBase: A,
    style: {
      position: "absolute",
      left: 445,
      top: 607
    }
  }));
}

/* Recreation of "SOURR Slide 22" — the pure typographic statement. */
function StatementPoster() {
  return /*#__PURE__*/React.createElement(PostCanvas, {
    format: "post",
    bg: "white"
  }, /*#__PURE__*/React.createElement(LineArt, {
    shape: "waveWide",
    tone: "orange",
    width: 2598,
    left: -628,
    top: 355,
    rotate: -24.6,
    assetBase: A
  }), /*#__PURE__*/React.createElement(DisplayHeadline, {
    text: "Running feels\nbetter",
    accent: "together.",
    size: "hero",
    tone: "black",
    left: 61,
    top: 198,
    width: 808
  }), /*#__PURE__*/React.createElement(Wordmark, {
    tone: "black",
    width: 190,
    assetBase: A,
    style: {
      position: "absolute",
      left: 61,
      top: 1244
    }
  }));
}

/* Recreation of "SOURR Slide 12" — the season schedule. */
function SchedulePoster() {
  return /*#__PURE__*/React.createElement(PostCanvas, {
    format: "post"
  }, /*#__PURE__*/React.createElement(PhotoBackdrop, {
    src: A + "/photo-bike.jpg",
    left: -36,
    top: -349,
    width: 1152,
    height: 2048
  }), /*#__PURE__*/React.createElement(DisplayHeadline, {
    text: "Sourr Sport \nClub Rides.",
    size: "title",
    tone: "black",
    left: 63,
    top: 110,
    width: 861
  }), /*#__PURE__*/React.createElement(DetailStack, {
    items: ["19.07. // 80km Easy Ride", "09.08. // 100km Easy Ride", "03.09. - 06.09. // Sauerlandrundfahrt", "04.10. // Summer Closing"],
    size: "lead",
    tone: "white",
    gap: 12,
    left: 63,
    top: 800,
    width: 1000
  }));
}

/* Recreation of "SOURR Slide 24" — the landscape event banner. */
function BannerPoster() {
  return /*#__PURE__*/React.createElement(PostCanvas, {
    format: "banner"
  }, /*#__PURE__*/React.createElement(PhotoBackdrop, {
    src: A + "/photo-road.jpg",
    left: -582,
    top: -264,
    width: 3335,
    height: 1876
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 120,
      top: 240,
      width: 1120,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 129,
      lineHeight: "125px",
      letterSpacing: "var(--track-display)",
      textTransform: "uppercase",
      color: "var(--sourr-black)",
      whiteSpace: "pre-line"
    }
  }, "Late Night Ride\n& Social Run"), /*#__PURE__*/React.createElement(Wordmark, {
    tone: "black",
    width: 260,
    assetBase: A,
    style: {
      position: "absolute",
      left: 120,
      top: 700
    }
  }));
}
const POSTERS = [{
  id: "dates",
  label: "Dates",
  el: DatesPoster,
  format: "post"
}, {
  id: "weekly",
  label: "Weekly Run",
  el: WeeklyPoster,
  format: "post"
}, {
  id: "event",
  label: "Event",
  el: EventPoster,
  format: "post"
}, {
  id: "recap",
  label: "Recap",
  el: RecapPoster,
  format: "post"
}, {
  id: "statement",
  label: "Statement",
  el: StatementPoster,
  format: "post"
}, {
  id: "schedule",
  label: "Schedule",
  el: SchedulePoster,
  format: "post"
}, {
  id: "banner",
  label: "Banner",
  el: BannerPoster,
  format: "banner"
}];
Object.assign(window, {
  POSTERS,
  DatesPoster,
  WeeklyPoster,
  EventPoster,
  RecapPoster,
  StatementPoster,
  SchedulePoster,
  BannerPoster
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/posters.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/calendar.js
try { (() => {
/* SOURR calendar export — builds real .ics files in the browser, no dependency. */

function pad(n) {
  return String(n).padStart(2, "0");
}
function stamp(d) {
  return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
}
function esc(s) {
  return String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
}
function vevent(o) {
  return ["BEGIN:VEVENT", "UID:" + o.uid, "DTSTAMP:" + stamp(new Date()), "DTSTART;TZID=Europe/Berlin:" + stamp(o.start), "DTEND;TZID=Europe/Berlin:" + stamp(o.end), o.rrule ? "RRULE:" + o.rrule : null, "SUMMARY:" + esc(o.summary), "LOCATION:" + esc(o.location), "DESCRIPTION:" + esc(o.description), "END:VEVENT"].filter(Boolean).join("\r\n");
}
function wrapIcs(blocks) {
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SOURR Sport Club//Run and Ride//DE", "CALSCALE:GREGORIAN", "X-WR-CALNAME:SOURR Sport Club"].concat(blocks).concat(["END:VCALENDAR"]).join("\r\n");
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
    description: e.km + " · " + e.reward
  })]);
}
function icsAll() {
  const from = new Date();
  const weekly = WEEKLY.map(w => {
    const start = nextWeekly(w, from);
    return vevent({
      uid: "sourr-weekly-" + w.dow + "@sourr.club",
      start: start,
      end: new Date(start.getTime() + (w.kind === "Ride" ? 2.5 : 1.5) * 3600000),
      summary: "SOURR " + w.title,
      location: w.place,
      description: w.detail,
      rrule: "FREQ=WEEKLY;BYDAY=" + ["SU", "MO", "TU", "WE", "TH", "FR", "SA"][w.dow]
    });
  });
  const specials = upcomingEvents(from).map(e => {
    const start = at(e.iso, e.start);
    return vevent({
      uid: "sourr-" + e.iso + "@sourr.club",
      start: start,
      end: new Date(start.getTime() + (e.dur || 2) * 3600000),
      summary: "SOURR " + e.kind + ": " + e.name,
      location: e.place,
      description: e.km + " · " + e.reward
    });
  });
  return wrapIcs(weekly.concat(specials));
}
function downloadIcs(filename, text) {
  const blob = new Blob([text], {
    type: "text/calendar;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
Object.assign(window, {
  icsForEvent,
  icsAll,
  downloadIcs
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/calendar.js", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* Club data. Facts from __ SOURR Sports Club.fig; the weekly fixtures, the
   community links and the purpose copy were supplied by the club. */

const WEEKLY = [{
  kind: "Run",
  day: "Dienstag",
  dow: 2,
  time: "18:00",
  title: "Weekly Run",
  detail: "Easy 5 km · so schnell, wie du kannst",
  place: "Le-Puy-Straße 15, 59872 Meschede",
  photo: "photo-run-feet.jpg"
}, {
  kind: "Ride",
  day: "Donnerstag",
  dow: 4,
  time: "17:30",
  title: "Weekly Ride",
  detail: "Rollrunde durchs Sauerland · Tempo nach Gefühl",
  place: "Le-Puy-Straße 15, 59872 Meschede",
  photo: "photo-bike.jpg"
}];

/* iso = the day it happens; the site only ever renders what is still ahead.
   Dates and names as supplied by the club; start times and rewards for the newer
   entries are placeholders — confirm before publishing. */
const EVENTS = [{
  iso: "2026-07-19",
  start: "10:00",
  kind: "Ride",
  name: "80km Easy Ride",
  km: "80 km",
  dur: 5,
  place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede",
  reward: "Mit Coffee Stop auf der Strecke",
  photo: "photo-riders.jpg"
}, {
  iso: "2026-07-26",
  start: "10:00",
  kind: "Run",
  name: "Run x friends of tea",
  km: "5 km",
  dur: 2,
  place: "Y Social Media GmbH, Le-Puy-Straße 15, 59872 Meschede",
  reward: "Free Matcha & Ice Tea For All of You",
  photo: "photo-pack.jpg"
}, {
  iso: "2026-08-09",
  start: "10:00",
  kind: "Ride",
  name: "100km Easy Ride",
  km: "100 km",
  dur: 6,
  place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede",
  reward: "Langer Sonntag, langsames Tempo",
  photo: "photo-road.jpg"
}, {
  iso: "2026-08-30",
  start: "10:00",
  kind: "Run",
  name: "Summer Run",
  km: "5 km",
  dur: 2,
  place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede",
  reward: "Kalte Getränke im Anschluss",
  photo: "photo-group-run.jpg"
}, {
  iso: "2026-09-03",
  start: "09:00",
  kind: "Ride",
  name: "Sauerlandrundfahrt",
  km: "03.09. – 06.09.",
  dur: 8,
  place: "Start: Meschede",
  reward: "Vier Tage, ein Rudel",
  photo: "photo-riders.jpg"
}, {
  iso: "2026-09-20",
  start: "10:00",
  kind: "Run",
  name: "Trail Run",
  km: "Trail",
  dur: 3,
  place: "Treffpunkt wird in der Community bekannt gegeben",
  reward: "Hoch, runter, dreckige Schuhe",
  photo: "photo-trail.jpg"
}, {
  iso: "2026-10-04",
  start: "18:00",
  kind: "Ride",
  name: "Summer Closing",
  km: "Ride & Social Run",
  dur: 5,
  place: "Meschede",
  reward: "Letzte lange Runde des Sommers",
  photo: "photo-bike.jpg"
}, {
  iso: "2026-10-24",
  start: "10:00",
  kind: "Run",
  name: "Oktober Run",
  km: "5 km",
  dur: 2,
  place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede",
  reward: "Mit Käffchen im Anschluss",
  photo: "photo-run-feet.jpg"
}, {
  iso: "2026-12-24",
  start: "10:00",
  kind: "Run",
  name: "Christmas Home Run",
  km: "5 km",
  dur: 3,
  feature: true,
  place: "Y Social Media, Le-Puy-Straße 15, 59872 Meschede",
  reward: "Heiligabend, kurze Hose optional, Glühwein danach",
  photo: "photo-group-run.jpg"
}];
const PURPOSE = {
  claim: {
    text: "Wir laufen nicht\nweg. Wir laufen",
    accent: "los."
  },
  body: ["SOURR ist ein Run & Ride Club aus Meschede. Zweimal die Woche, das ganze Jahr, bei jedem Wetter.", "Kein Verein, kein Beitrag, keine Bestzeit. Wer auftaucht, gehört dazu — beim ersten Mal genauso wie beim fünfzigsten."],
  pillars: [{
    k: "01",
    h: "Dein Tempo",
    p: "Wir laufen so schnell, wie du kannst. Immer. Niemand geht allein nach Hause, wir sammeln ein und laufen zurück."
  }, {
    k: "02",
    h: "Kein Beitrag",
    p: "Keine Anmeldung, keine Mitgliedschaft. Schuhe an, Rad raus, da sein."
  }, {
    k: "03",
    h: "Community First",
    p: "Der Kilometer ist der Anlass. Die Leute daneben sind der Grund, warum du nächste Woche wiederkommst."
  }]
};
const QUOTE = {
  accent: "people.",
  by: "SOURR Sport Club"
};
const HIGHLIGHTS = [{
  photo: "photo-road.jpg",
  kicker: "Dienstag, 18:00",
  text: "Fünf Kilometer,\ndie den ganzen Tag",
  accent: "retten."
}, {
  photo: "photo-riders.jpg",
  kicker: "Donnerstag, 17:30",
  text: "Rollen bis die\nSonne weg ist.",
  accent: null
}];

/* First-timer guide — the questions everyone asks in the WhatsApp group before
   their first Dienstag. */
const FIRSTTIME = {
  claim: {
    text: "Dein erstes Mal.\nIn vier",
    accent: "Schritten."
  },
  steps: [{
    k: "01",
    h: "Einfach auftauchen",
    p: "Zehn Minuten vorher an der Le-Puy-Straße 15. Kein Anmelden, keine Liste, kein Beitrag. Sag einfach Hallo."
  }, {
    k: "02",
    h: "Sag, wie schnell du magst",
    p: "Wir teilen uns in Gruppen auf. Es gibt immer eine, die langsamer läuft als du denkst — und die wartet."
  }, {
    k: "03",
    h: "Fünf Kilometer, das war’s",
    p: "Dienstag laufen wir 5 km, Donnerstag rollen wir. Wer früher abbiegen will, biegt früher ab. Niemand rechnet nach."
  }, {
    k: "04",
    h: "Danach bleiben",
    p: "Der beste Teil kommt nach dem letzten Kilometer. Genau deshalb kommen die Leute wieder."
  }],
  faq: [{
    q: "Ich bin zu langsam.",
    a: "Bist du nicht. Wir laufen so schnell, wie du kannst — das ist keine Floskel, das ist die Regel."
  }, {
    q: "Brauche ich Ausrüstung?",
    a: "Schuhe. Beim Ride ein funktionierendes Rad und einen Helm. Sonst nichts."
  }, {
    q: "Was kostet das?",
    a: "Nichts. SOURR ist kein Verein und hat keine Mitgliedschaft."
  }, {
    q: "Und bei Regen?",
    a: "Dann laufen wir bei Regen. Abgesagt wird nur bei Gewitter oder Eis."
  }]
};
const STATEMENTS = [{
  text: "Running feels\nbetter",
  accent: "together."
}];
const LINKS = {
  whatsapp: {
    label: "WhatsApp Community",
    href: "#",
    note: "Alle Treffpunkte, kurzfristige Änderungen, Fotos danach."
  },
  strava: {
    label: "Strava Club",
    href: "#",
    note: "Strecken, Kilometer, die Runde vom Dienstag."
  }
};
const NAV = [{
  id: "purpose",
  label: "Club"
}, {
  id: "weekly",
  label: "Weekly"
}, {
  id: "events",
  label: "Termine"
}, {
  id: "first",
  label: "Erstes Mal"
}, {
  id: "join",
  label: "Mitmachen"
}];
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
  return EVENTS.filter(e => at(e.iso, e.start).getTime() >= cut).sort((a, b) => a.iso.localeCompare(b.iso));
}
function formatDay(iso) {
  const d = new Date(iso + "T00:00:00");
  return {
    day: String(d.getDate()).padStart(2, "0"),
    month: MONTHS[d.getMonth()],
    weekday: DAYS[d.getDay()],
    year: d.getFullYear()
  };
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
  const options = WEEKLY.map(w => ({
    when: nextWeekly(w, from),
    kind: w.kind,
    name: w.title,
    sub: w.day + " · " + w.time + " Uhr",
    place: w.place
  }));
  upcomingEvents(from).forEach(e => {
    const when = at(e.iso, e.start);
    if (when.getTime() > from.getTime()) {
      const f = formatDay(e.iso);
      options.push({
        when: when,
        kind: e.kind,
        name: e.name,
        sub: f.weekday + ", " + f.day + ". " + f.month + " · " + e.start + " Uhr",
        place: e.place
      });
    }
  });
  options.sort((a, b) => a.when.getTime() - b.when.getTime());
  return options[0];
}
Object.assign(window, {
  WEEKLY,
  EVENTS,
  PURPOSE,
  QUOTE,
  HIGHLIGHTS,
  FIRSTTIME,
  STATEMENTS,
  LINKS,
  NAV,
  MONTHS,
  DAYS,
  at,
  upcomingEvents,
  formatDay,
  nextWeekly,
  nextSession
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

// ui_kits/website/kit.jsx
try { (() => {
const STORE = "sourr-site-theme";
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function ThemeToggle({
  dark,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "tweaks"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": dark,
    onClick: onToggle,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      appearance: "none",
      cursor: "pointer",
      border: "1px solid " + (dark ? "rgba(255,255,255,.45)" : "rgba(0,0,0,.35)"),
      background: dark ? "var(--sourr-black)" : "var(--sourr-white)",
      color: dark ? "var(--sourr-white)" : "var(--sourr-black)",
      padding: "10px 14px",
      minHeight: 44,
      borderRadius: 0,
      font: "700 13px/1 system-ui",
      letterSpacing: ".06em",
      textTransform: "uppercase",
      transition: "background var(--motion-fast) var(--motion-ease)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 34,
      height: 18,
      background: dark ? "var(--sourr-orange)" : "rgba(0,0,0,.2)",
      position: "relative",
      display: "block",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 2,
      left: dark ? 18 : 2,
      width: 14,
      height: 14,
      background: dark ? "var(--sourr-white)" : "var(--sourr-black)",
      transition: "left var(--motion-base) var(--motion-ease)"
    }
  })), dark ? "Dark" : "Light"));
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
    try {
      localStorage.setItem(STORE, dark ? "dark" : "light");
    } catch (e) {}
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);
  const go = id => {
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    const y = id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({
      top: y,
      behavior: REDUCED ? "auto" : "smooth"
    });
    el.setAttribute("tabindex", "-1");
    el.focus({
      preventScroll: true
    });
  };
  React.useEffect(() => {
    const ids = ["top"].concat(NAV.map(n => n.id));
    const onScroll = () => {
      let cur = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("a", {
    className: "skip",
    href: "#main",
    onClick: e => {
      e.preventDefault();
      go("purpose");
    }
  }, "Zum Inhalt springen"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: dark ? "var(--sourr-black)" : "var(--sourr-white)",
      fontFamily: "var(--font-display)",
      fontWeight: 700
    }
  }, /*#__PURE__*/React.createElement(Header, {
    active: active,
    onNav: go,
    dark: dark
  }), /*#__PURE__*/React.createElement(NextUp, {
    dark: dark
  }), /*#__PURE__*/React.createElement("main", {
    id: "main"
  }, /*#__PURE__*/React.createElement(Hero, {
    motion: motion
  }), /*#__PURE__*/React.createElement(Purpose, {
    dark: dark
  }), /*#__PURE__*/React.createElement(Weekly, {
    dark: dark
  }), /*#__PURE__*/React.createElement(Quote, null), /*#__PURE__*/React.createElement(Events, {
    dark: dark,
    motion: motion
  }), /*#__PURE__*/React.createElement(Highlights, null), /*#__PURE__*/React.createElement(FirstTime, {
    dark: dark
  }), /*#__PURE__*/React.createElement(Join, {
    dark: dark
  })), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(ThemeToggle, {
    dark: dark,
    onToggle: () => setDark(!dark)
  })));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(Site, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/kit.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/sections.jsx
try { (() => {
const {
  Wordmark,
  LineArt
} = window.SOURRDesignSystem_260bc3;
const A = "../../assets";

/* Fluid versions of the design system's type steps. The meta step floors at 19px
   so every orange pairing stays "large bold text" under SC 1.4.3. */
const T = {
  hero: {
    fontSize: "clamp(40px,7.6vw,120px)",
    lineHeight: 0.86,
    letterSpacing: "0em"
  },
  title: {
    fontSize: "clamp(32px,4.8vw,80px)",
    lineHeight: 1,
    letterSpacing: "-0.03em"
  },
  lead: {
    fontSize: "clamp(22px,2.9vw,60px)",
    lineHeight: 1.06,
    letterSpacing: "-0.03em"
  },
  meta: {
    fontSize: "clamp(19px,1.55vw,30px)",
    lineHeight: 1.2,
    letterSpacing: "-0.03em"
  },
  stat: {
    fontSize: "clamp(22px,2.6vw,40px)",
    lineHeight: 1,
    letterSpacing: "0em"
  }
};
const CAPS = {
  textTransform: "uppercase",
  fontFamily: "var(--font-display)",
  fontWeight: 700
};
/* Running copy stays in the brand face but drops the all-caps: long uppercase
   paragraphs are measurably harder to read (WCAG 3.1.5 / readability). */
const BODY = {
  fontFamily: "var(--font-display)",
  fontWeight: 700,
  textTransform: "none",
  letterSpacing: "-0.01em",
  lineHeight: 1.45
};
const EASE = "cubic-bezier(.16,1,.3,1)";

/* ---------------- primitives ---------------- */

function Head({
  as = "h2",
  step = "title",
  tone = "black",
  text,
  accent,
  id,
  style
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, {
    id: id,
    style: {
      margin: 0,
      whiteSpace: "pre-line",
      color: tone === "white" ? "var(--sourr-white)" : "var(--sourr-black)",
      ...CAPS,
      ...T[step],
      ...style
    }
  }, text, accent ? /*#__PURE__*/React.createElement(React.Fragment, null, text ? " " : null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-accent)",
      letterSpacing: "-0.07em",
      marginLeft: "0.14em"
    }
  }, accent)) : null);
}
function Eyebrow({
  children
}) {
  return /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 clamp(16px,2vw,28px)",
      color: "var(--sourr-orange)",
      ...CAPS,
      ...T.meta
    }
  }, children);
}

/** Scroll reveal as progressive enhancement: visible by default, hidden only once
    an IntersectionObserver has actually reported the element off-screen. */
function Reveal({
  children,
  delay = 0,
  as = "div",
  className = "",
  style
}) {
  const ref = React.useRef(null);
  const [state, setState] = React.useState("open");
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver !== "function") return;
    let done = false;
    const io = new IntersectionObserver(es => {
      if (done) return;
      if (es[0].isIntersecting) {
        done = true;
        setState("in");
        io.disconnect();
      } else setState("armed");
    }, {
      rootMargin: "0px 0px -10% 0px"
    });
    io.observe(el);
    const failsafe = setTimeout(() => {
      if (!done) {
        done = true;
        setState("in");
        io.disconnect();
      }
    }, 900);
    return () => {
      clearTimeout(failsafe);
      io.disconnect();
    };
  }, []);
  const Tag = as;
  const cls = state === "open" ? className : ("reveal " + (state === "in" ? "in " : "") + className).trim();
  return /*#__PURE__*/React.createElement(Tag, {
    ref: ref,
    className: cls || undefined,
    style: {
      transitionDelay: delay + "ms",
      ...style
    }
  }, children);
}
function Cta({
  children,
  href = "#join",
  onClick,
  tone = "orange",
  block,
  type
}) {
  const orange = tone === "orange";
  const common = {
    display: block ? "block" : "inline-block",
    textAlign: "center",
    whiteSpace: "nowrap",
    cursor: "pointer",
    padding: "clamp(12px,1.4vw,18px) clamp(18px,2.4vw,34px)",
    border: orange ? 0 : "2px solid currentColor",
    background: orange ? "var(--sourr-orange)" : "transparent",
    borderRadius: 0,
    color: orange ? "var(--sourr-white)" : "inherit",
    textDecoration: "none",
    transition: "background 280ms " + EASE + ", color 280ms " + EASE + ", transform 280ms " + EASE,
    ...CAPS,
    ...T.meta
  };
  const on = e => {
    e.currentTarget.style.background = orange ? "var(--sourr-black)" : "var(--sourr-orange)";
    e.currentTarget.style.color = "var(--sourr-white)";
    e.currentTarget.style.transform = "translateY(-2px)";
  };
  const off = e => {
    e.currentTarget.style.background = orange ? "var(--sourr-orange)" : "transparent";
    e.currentTarget.style.color = orange ? "var(--sourr-white)" : "inherit";
    e.currentTarget.style.transform = "none";
  };
  if (type === "button") return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    style: {
      ...common,
      minHeight: 44
    },
    onMouseEnter: on,
    onMouseLeave: off
  }, children);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onClick: onClick,
    style: common,
    onMouseEnter: on,
    onMouseLeave: off
  }, children);
}
function Kind({
  children,
  tone = "orange"
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-block",
      padding: "4px 10px",
      background: tone === "orange" ? "var(--sourr-orange)" : "var(--sourr-white)",
      color: tone === "orange" ? "var(--sourr-white)" : "var(--sourr-black)",
      ...CAPS,
      ...T.meta,
      lineHeight: 1.1
    }
  }, children);
}
function Band({
  text,
  fill = "orange",
  motion,
  style
}) {
  const run = Array.from({
    length: 12
  }, () => text).join(" · ") + " · ";
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: "-20%",
      top: "50%",
      width: "140%",
      height: "clamp(46px,5vw,75px)",
      background: fill === "orange" ? "var(--sourr-orange)" : "var(--sourr-black)",
      transform: "translateY(-50%) rotate(var(--marquee-tilt))",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "marquee-track",
    style: {
      display: "flex",
      whiteSpace: "nowrap",
      color: "var(--sourr-white)",
      animation: motion ? "sourr-marquee var(--marquee-speed) linear infinite" : "none",
      fontSize: "clamp(20px,2.2vw,40px)",
      lineHeight: 1,
      ...CAPS
    }
  }, /*#__PURE__*/React.createElement("span", null, run), /*#__PURE__*/React.createElement("span", null, run)));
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
    parts: [{
      v: Math.floor(s / 86400),
      l: "Tage"
    }, {
      v: Math.floor(s / 3600) % 24,
      l: "Std"
    }, {
      v: Math.floor(s / 60) % 60,
      l: "Min"
    }, {
      v: s % 60,
      l: "Sek"
    }]
  };
}

/** Live clock to the next session — weekly fixture or special event. */
function Countdown({
  tone = "white",
  compact
}) {
  const c = useCountdown();
  if (!c) return null;
  const fg = tone === "white" ? "var(--sourr-white)" : "var(--sourr-black)";
  const num = compact ? "clamp(30px,4vw,56px)" : "clamp(34px,4.4vw,68px)";
  return /*#__PURE__*/React.createElement("div", {
    role: "timer",
    "aria-live": "off",
    "aria-label": "Noch " + c.parts.map(p => p.v + " " + p.l).join(", ") + " bis " + c.session.name,
    style: {
      display: "flex",
      gap: "clamp(10px,1.6vw,24px)",
      color: fg
    }
  }, c.parts.map((p, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: p.l
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontVariantNumeric: "tabular-nums",
      ...CAPS,
      fontSize: num,
      lineHeight: .9,
      letterSpacing: "-0.03em"
    }
  }, String(p.v).padStart(2, "0")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      opacity: .75,
      ...CAPS,
      ...T.meta
    }
  }, p.l)), i < c.parts.length - 1 && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      opacity: .35,
      ...CAPS,
      fontSize: num,
      lineHeight: .9
    }
  }, ":"))));
}

/** The countdown strip that sits directly under the header. */
function NextUp({
  dark
}) {
  const c = useCountdown();
  if (!c) return null;
  return /*#__PURE__*/React.createElement("section", {
    className: "gut nextup",
    "aria-label": "Countdown bis zum n\xE4chsten Termin",
    style: {
      background: dark ? "rgba(255,255,255,.08)" : "var(--sourr-black)",
      color: "var(--sourr-white)",
      paddingTop: "clamp(18px,2.2vw,28px)",
      paddingBottom: "clamp(18px,2.2vw,28px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      display: "flex",
      flexWrap: "wrap",
      gap: 10,
      alignItems: "center",
      ...CAPS,
      ...T.meta
    }
  }, /*#__PURE__*/React.createElement(Kind, null, "N\xE4chster Termin"), /*#__PURE__*/React.createElement("span", null, c.session.name)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "8px 0 0",
      ...BODY,
      fontSize: "clamp(16px,1.4vw,22px)",
      opacity: .85
    }
  }, c.session.sub)), /*#__PURE__*/React.createElement(Countdown, {
    tone: "white"
  }));
}

/* ---------------- header ---------------- */

function Header({
  active,
  onNav,
  dark
}) {
  const [menu, setMenu] = React.useState(false);
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  const bg = dark ? "var(--sourr-black)" : "var(--sourr-white)";
  const pick = id => {
    setMenu(false);
    onNav(id);
  };
  return /*#__PURE__*/React.createElement("header", {
    className: "hdr gut",
    style: {
      position: "sticky",
      background: bg,
      borderBottom: "1px solid " + (dark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.18)"),
      transition: "background 400ms " + EASE
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    onClick: e => {
      e.preventDefault();
      pick("top");
    },
    style: {
      border: 0,
      display: "block",
      flex: "0 0 auto"
    },
    "aria-label": "SOURR \u2014 zur Startseite"
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: dark ? "white" : "black",
    width: 112,
    assetBase: A
  })), /*#__PURE__*/React.createElement("nav", {
    id: "sourr-nav",
    className: "hdr-nav" + (menu ? " open" : ""),
    "aria-label": "Hauptnavigation",
    style: {
      background: bg
    }
  }, NAV.map(n => {
    const on = active === n.id;
    return /*#__PURE__*/React.createElement("a", {
      key: n.id,
      href: "#" + n.id,
      "aria-current": on ? "true" : undefined,
      onClick: e => {
        e.preventDefault();
        pick(n.id);
      },
      style: {
        padding: "10px 14px",
        border: 0,
        textDecoration: "none",
        background: on ? "var(--sourr-orange)" : "transparent",
        color: on ? "var(--sourr-white)" : fg,
        transition: "background 280ms " + EASE + ", color 280ms " + EASE,
        ...CAPS,
        ...T.meta
      },
      onMouseEnter: e => {
        if (!on) e.currentTarget.style.background = dark ? "rgba(255,255,255,.14)" : "rgba(0,0,0,.08)";
      },
      onMouseLeave: e => {
        if (!on) e.currentTarget.style.background = "transparent";
      }
    }, n.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center",
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "hdr-cta"
  }, /*#__PURE__*/React.createElement(Cta, {
    href: "#join",
    onClick: e => {
      e.preventDefault();
      pick("join");
    }
  }, "Lauf mit")), /*#__PURE__*/React.createElement("button", {
    className: "hdr-burger",
    type: "button",
    "aria-expanded": menu,
    "aria-controls": "sourr-nav",
    onClick: () => setMenu(!menu),
    style: {
      appearance: "none",
      border: "1px solid " + fg,
      background: "transparent",
      color: fg,
      cursor: "pointer",
      padding: "10px 14px",
      minHeight: 44,
      borderRadius: 0,
      ...CAPS,
      ...T.meta
    }
  }, menu ? "Zu" : "Menü")));
}

/* ---------------- hero ---------------- */

function Hero({
  motion
}) {
  const s = STATEMENTS[0];
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    "aria-labelledby": "hero-h",
    style: {
      position: "relative",
      minHeight: "clamp(560px,86vh,940px)",
      display: "flex",
      overflow: "hidden",
      background: "var(--sourr-black)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    className: motion ? "ken" : "",
    src: A + "/photo-run-feet.jpg",
    alt: "Zwei L\xE4uferinnen von hinten, Bewegungsunsch\xE4rfe, nasser Asphalt",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "50% 62%"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      paddingTop: "clamp(90px,16vw,200px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "clamp(46px,5vw,75px)",
      marginBottom: "clamp(44px,6vw,80px)"
    }
  }, /*#__PURE__*/React.createElement(Band, {
    text: "Runs Rides",
    fill: "orange",
    motion: motion
  })), /*#__PURE__*/React.createElement("div", {
    className: "gut",
    style: {
      width: "100%",
      paddingBottom: "clamp(32px,5vw,90px)",
      paddingTop: "clamp(64px,9vw,130px)",
      background: "linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.88) 62%, rgba(0,0,0,.62) 88%, rgba(0,0,0,0) 100%)",
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: "clamp(28px,4vw,48px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Head, {
    as: "h1",
    id: "hero-h",
    step: "hero",
    tone: "white",
    text: s.text,
    accent: s.accent,
    style: {
      maxWidth: "14ch"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "clamp(16px,2vw,24px) 0 0",
      color: "var(--sourr-white)",
      ...CAPS,
      ...T.meta,
      lineHeight: 1.3
    }
  }, "Run & Ride Club \xB7 Meschede \xB7 Sauerland")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Cta, {
    href: "#events"
  }, "Termine ansehen")))));
}

/* ---------------- purpose ---------------- */

function Purpose({
  dark
}) {
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  return /*#__PURE__*/React.createElement("section", {
    id: "purpose",
    className: "sec gut",
    "aria-labelledby": "purpose-h",
    style: {
      position: "relative",
      background: dark ? "var(--sourr-black)" : "var(--sourr-white)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(LineArt, {
    className: "deco",
    shape: "waveWide",
    tone: "orange",
    width: 2200,
    left: -300,
    top: "12%",
    assetBase: A
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Eyebrow, null, "Was wir machen")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 80
  }, /*#__PURE__*/React.createElement(Head, {
    as: "h2",
    id: "purpose-h",
    step: "title",
    tone: dark ? "white" : "black",
    text: PURPOSE.claim.text,
    accent: PURPOSE.claim.accent
  })), /*#__PURE__*/React.createElement(Reveal, {
    delay: 160
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "42ch",
      marginTop: "clamp(24px,3vw,44px)",
      color: fg,
      display: "grid",
      gap: 18
    }
  }, PURPOSE.body.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      margin: 0,
      ...BODY,
      fontSize: "clamp(17px,1.35vw,24px)"
    }
  }, p)))), /*#__PURE__*/React.createElement("ol", {
    className: "grid-3",
    style: {
      listStyle: "none",
      margin: "clamp(40px,5vw,80px) 0 0",
      padding: 0
    }
  }, PURPOSE.pillars.map((p, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: p.k,
    as: "li",
    delay: i * 110
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "2px solid var(--sourr-orange)",
      paddingTop: 18,
      color: fg
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: "var(--sourr-orange)",
      ...CAPS,
      ...T.meta
    }
  }, p.k), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "10px 0 0",
      ...CAPS,
      ...T.lead
    }
  }, p.h), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      ...BODY,
      fontSize: "clamp(16px,1.2vw,20px)"
    }
  }, p.p)))))));
}

/* ---------------- weekly ---------------- */

function Weekly({
  dark
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "weekly",
    "aria-labelledby": "weekly-h",
    style: {
      background: dark ? "var(--sourr-black)" : "var(--sourr-white)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gut",
    style: {
      paddingTop: "clamp(48px,6vw,100px)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Eyebrow, null, "Jede Woche, das ganze Jahr")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 80
  }, /*#__PURE__*/React.createElement(Head, {
    as: "h2",
    id: "weekly-h",
    step: "title",
    tone: dark ? "white" : "black",
    text: "Zwei feste\nTermine."
  }))), /*#__PURE__*/React.createElement("ul", {
    className: "grid-2",
    style: {
      listStyle: "none",
      margin: "clamp(32px,4vw,64px) 0 0",
      padding: 0,
      background: dark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.2)"
    }
  }, WEEKLY.map((w, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: w.title,
    as: "li",
    delay: i * 120,
    className: "tile",
    style: {
      position: "relative",
      minHeight: "clamp(340px,36vw,500px)",
      display: "flex",
      overflow: "hidden",
      background: "var(--sourr-black)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + "/" + w.photo,
    alt: "",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      alignSelf: "flex-end",
      padding: "clamp(60px,8vw,110px) clamp(20px,2.6vw,40px) clamp(24px,3vw,40px)",
      background: "linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.86) 60%, rgba(0,0,0,0) 100%)",
      color: "var(--sourr-white)"
    }
  }, /*#__PURE__*/React.createElement(Kind, null, w.kind), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "14px 0 0",
      ...CAPS,
      ...T.lead
    }
  }, w.day, " \xB7 ", w.time, " Uhr"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      ...BODY,
      fontSize: "clamp(16px,1.25vw,21px)"
    }
  }, w.detail), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      ...BODY,
      fontSize: "clamp(15px,1.1vw,19px)",
      opacity: .82
    }
  }, w.place))))));
}

/* ---------------- quote ---------------- */

function Quote() {
  return /*#__PURE__*/React.createElement("section", {
    "aria-label": "Clubmotto",
    style: {
      background: "var(--sourr-orange)",
      padding: "clamp(72px,12vw,180px) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gut"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0,
      maxWidth: "100%"
    }
  }, /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: "var(--sourr-white)",
      ...CAPS,
      fontSize: "clamp(34px,6.2vw,104px)",
      lineHeight: .95,
      letterSpacing: "-0.03em",
      textWrap: "balance"
    }
  }, "Come for the run. Stay for the", " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-accent)",
      letterSpacing: "-0.07em"
    }
  }, QUOTE.accent))), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: "clamp(24px,3vw,44px)",
      color: "var(--sourr-white)",
      ...CAPS,
      ...T.meta,
      opacity: .85
    }
  }, "\u2014 ", QUOTE.by)))));
}

/* ---------------- events ---------------- */

function EventCard({
  ev,
  delay
}) {
  const d = formatDay(ev.iso);
  return /*#__PURE__*/React.createElement(Reveal, {
    as: "li",
    delay: delay,
    className: "tile",
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      background: "var(--sourr-black)",
      color: "var(--sourr-white)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "clamp(200px,22vw,280px)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + "/" + ev.photo,
    alt: "",
    "aria-hidden": "true",
    className: "tile-img",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      background: ev.feature ? "var(--sourr-white)" : "var(--sourr-orange)",
      color: ev.feature ? "var(--sourr-orange)" : "var(--sourr-white)",
      padding: "clamp(10px,1.2vw,16px) clamp(14px,1.6vw,20px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...CAPS,
      fontSize: "clamp(34px,3.6vw,56px)",
      lineHeight: .9,
      letterSpacing: "-0.03em"
    }
  }, d.day), /*#__PURE__*/React.createElement("div", {
    style: {
      ...CAPS,
      ...T.meta,
      marginTop: 4
    }
  }, d.month)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 0,
      top: 0
    }
  }, /*#__PURE__*/React.createElement(Kind, {
    tone: "white"
  }, ev.kind))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "clamp(20px,2.4vw,32px)",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      ...CAPS,
      ...T.lead
    }
  }, ev.name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      ...CAPS,
      ...T.meta,
      color: "var(--sourr-orange)"
    }
  }, d.weekday, " \xB7 ", ev.start, " Uhr \xB7 ", ev.km), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      ...BODY,
      fontSize: "clamp(15px,1.1vw,19px)",
      opacity: .85
    }
  }, ev.place), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      ...BODY,
      fontSize: "clamp(16px,1.2vw,20px)"
    }
  }, ev.reward), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "auto 0 0",
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement(Cta, {
    type: "button",
    tone: "ghost",
    onClick: () => downloadIcs("sourr-" + ev.iso + ".ics", icsForEvent(ev))
  }, "+ Kalender"))));
}
const PAGE = 4;
function Events({
  dark,
  motion
}) {
  const list = React.useMemo(() => upcomingEvents(), []);
  const [shown, setShown] = React.useState(PAGE);
  const visible = list.slice(0, shown);
  const rest = list.length - visible.length;
  return /*#__PURE__*/React.createElement("section", {
    id: "events",
    "aria-labelledby": "events-h",
    style: {
      background: dark ? "var(--sourr-black)" : "var(--sourr-white)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "clamp(80px,10vw,130px)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(Band, {
    text: "Runs Rides",
    fill: dark ? "orange" : "black",
    motion: motion
  })), /*#__PURE__*/React.createElement("div", {
    className: "gut",
    style: {
      paddingTop: "clamp(48px,6vw,80px)",
      paddingBottom: "clamp(56px,8vw,120px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 24,
      marginBottom: "clamp(28px,4vw,56px)"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Eyebrow, null, "Nur was noch kommt"), /*#__PURE__*/React.createElement(Head, {
    as: "h2",
    id: "events-h",
    step: "title",
    tone: dark ? "white" : "black",
    text: "Upcoming Dates."
  })), /*#__PURE__*/React.createElement(Reveal, {
    delay: 100
  }, /*#__PURE__*/React.createElement(Cta, {
    type: "button",
    onClick: () => downloadIcs("sourr-termine.ics", icsAll())
  }, "Alle Termine in den Kalender"))), list.length ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("ul", {
    className: "grid-cards",
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0
    }
  }, visible.map((e, i) => /*#__PURE__*/React.createElement(EventCard, {
    key: e.iso + e.name,
    ev: e,
    delay: i % PAGE * 110
  }))), rest > 0 && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "clamp(28px,3.4vw,48px) 0 0",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Cta, {
    type: "button",
    tone: "ghost",
    onClick: () => setShown(shown + PAGE)
  }, "Mehr laden (", rest, ")"))) : /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: dark ? "var(--sourr-white)" : "var(--sourr-black)",
      ...CAPS,
      ...T.lead
    }
  }, "Gerade keine Sondertermine. Dienstag und Donnerstag laufen trotzdem.")));
}

/* ---------------- highlights ---------------- */

function Highlights() {
  return /*#__PURE__*/React.createElement("div", null, HIGHLIGHTS.map((h, i) => /*#__PURE__*/React.createElement("section", {
    key: h.photo,
    "aria-label": h.kicker,
    style: {
      position: "relative",
      minHeight: "clamp(420px,58vh,720px)",
      display: "flex",
      overflow: "hidden",
      background: "var(--sourr-black)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + "/" + h.photo,
    alt: "",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: i % 2 ? "50% 40%" : "50% 55%"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "gut",
    style: {
      position: "relative",
      width: "100%",
      alignSelf: "flex-end",
      paddingTop: "clamp(90px,14vw,200px)",
      paddingBottom: "clamp(32px,5vw,80px)",
      background: "linear-gradient(to top, rgba(0,0,0,.9) 0%, rgba(0,0,0,.84) 58%, rgba(0,0,0,0) 100%)",
      display: "flex",
      justifyContent: i % 2 ? "flex-end" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 clamp(12px,1.6vw,20px)",
      color: "var(--sourr-orange)",
      ...CAPS,
      ...T.meta
    }
  }, h.kicker), /*#__PURE__*/React.createElement(Head, {
    as: "p",
    step: "title",
    tone: "white",
    text: h.text,
    accent: h.accent,
    style: {
      maxWidth: "18ch",
      textAlign: i % 2 ? "right" : "left"
    }
  }))))));
}

/* ---------------- first time ---------------- */

/** Onboarding for newcomers — the single biggest barrier to a first club run is
    not knowing what happens, so the site answers that before it asks for anything. */
function FirstTime({
  dark
}) {
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  const hair = dark ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.2)";
  return /*#__PURE__*/React.createElement("section", {
    id: "first",
    className: "sec gut",
    "aria-labelledby": "first-h",
    style: {
      position: "relative",
      background: dark ? "var(--sourr-black)" : "var(--sourr-white)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(LineArt, {
    className: "deco",
    shape: "waveDiag",
    tone: "orange",
    width: 1100,
    left: "58%",
    top: "6%",
    assetBase: A
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Eyebrow, null, "Noch nie mitgelaufen?")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 80
  }, /*#__PURE__*/React.createElement(Head, {
    as: "h2",
    id: "first-h",
    step: "title",
    tone: dark ? "white" : "black",
    text: FIRSTTIME.claim.text,
    accent: FIRSTTIME.claim.accent
  })), /*#__PURE__*/React.createElement("ol", {
    className: "steps",
    style: {
      listStyle: "none",
      margin: "clamp(36px,5vw,72px) 0 0",
      padding: 0
    }
  }, FIRSTTIME.steps.map((st, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: st.k,
    as: "li",
    delay: i * 90,
    style: {
      borderTop: "1px solid " + hair,
      paddingTop: "clamp(18px,2vw,26px)",
      paddingBottom: "clamp(18px,2vw,26px)",
      color: fg
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "step-row"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--sourr-orange)",
      ...CAPS,
      fontSize: "clamp(30px,3.4vw,52px)",
      lineHeight: .9,
      letterSpacing: "-0.03em"
    }
  }, st.k), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      ...CAPS,
      ...T.lead
    }
  }, st.h), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      maxWidth: "52ch",
      ...BODY,
      fontSize: "clamp(16px,1.25vw,21px)"
    }
  }, st.p)))))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 120,
    style: {
      marginTop: "clamp(40px,5vw,80px)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 clamp(18px,2vw,28px)",
      color: "var(--sourr-orange)",
      ...CAPS,
      ...T.meta
    }
  }, "Was alle vorher fragen"), /*#__PURE__*/React.createElement("dl", {
    className: "grid-2-plain",
    style: {
      margin: 0
    }
  }, FIRSTTIME.faq.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.q,
    style: {
      borderTop: "2px solid var(--sourr-orange)",
      paddingTop: 16,
      color: fg
    }
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      ...CAPS,
      ...T.meta
    }
  }, f.q), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: "10px 0 0",
      maxWidth: "46ch",
      ...BODY,
      fontSize: "clamp(16px,1.2vw,20px)"
    }
  }, f.a)))))));
}

/* ---------------- join ---------------- */

function Join({
  dark
}) {
  const fg = dark ? "var(--sourr-white)" : "var(--sourr-black)";
  return /*#__PURE__*/React.createElement("section", {
    id: "join",
    className: "sec gut",
    "aria-labelledby": "join-h",
    style: {
      position: "relative",
      background: dark ? "var(--sourr-black)" : "var(--sourr-white)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(LineArt, {
    className: "deco",
    shape: "waveArc",
    tone: "orange",
    width: 700,
    left: "72%",
    top: 40,
    assetBase: A
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid-split",
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Eyebrow, null, "Mitmachen"), /*#__PURE__*/React.createElement(Head, {
    as: "h2",
    id: "join-h",
    step: "title",
    tone: dark ? "white" : "black",
    text: "Keine Anmeldung.\nKein Beitrag.",
    accent: "Nur da sein."
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: "42ch",
      marginTop: "clamp(20px,3vw,40px)",
      color: fg,
      ...BODY,
      fontSize: "clamp(17px,1.35vw,24px)"
    }
  }, "Alles Weitere l\xE4uft \xFCber die WhatsApp Community. Wer die Strecken nachfahren will, findet sie im Strava Club."), /*#__PURE__*/React.createElement("address", {
    style: {
      marginTop: "clamp(16px,2vw,28px)",
      fontStyle: "normal",
      color: fg,
      ...BODY,
      fontSize: "clamp(16px,1.2vw,20px)",
      opacity: .8
    }
  }, "Treffpunkt: Le-Puy-Stra\xDFe 15 \xB7 59872 Meschede")), /*#__PURE__*/React.createElement(Reveal, {
    delay: 140,
    style: {
      display: "grid",
      gap: 16,
      alignContent: "start"
    }
  }, [LINKS.whatsapp, LINKS.strava].map((l, i) => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href,
    className: "linkcard",
    style: {
      display: "block",
      padding: "clamp(20px,2.4vw,32px)",
      border: 0,
      textDecoration: "none",
      background: i === 0 ? "var(--sourr-orange)" : dark ? "rgba(255,255,255,.12)" : "var(--sourr-black)",
      color: "var(--sourr-white)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: 16,
      ...CAPS,
      ...T.lead
    }
  }, l.label, /*#__PURE__*/React.createElement("span", {
    className: "linkcard-arrow",
    "aria-hidden": "true"
  }, "\u2192")), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginTop: 10,
      ...BODY,
      fontSize: "clamp(15px,1.15vw,20px)",
      opacity: .92
    }
  }, l.note))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      padding: "clamp(18px,2.2vw,28px)",
      border: "2px solid " + (dark ? "rgba(255,255,255,.4)" : "rgba(0,0,0,.3)"),
      color: fg
    }
  }, /*#__PURE__*/React.createElement(Countdown, {
    tone: dark ? "white" : "black",
    compact: true
  })))));
}

/* ---------------- footer ---------------- */

function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "gut",
    style: {
      background: "var(--sourr-black)",
      paddingTop: "clamp(40px,6vw,80px)",
      paddingBottom: "clamp(32px,4vw,56px)",
      color: "var(--sourr-white)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "white",
    width: 200,
    assetBase: A
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "20px 0 0",
      display: "flex",
      flexWrap: "wrap",
      gap: 20,
      ...CAPS,
      ...T.meta
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: LINKS.whatsapp.href,
    style: {
      color: "var(--sourr-white)",
      borderBottom: "2px solid var(--sourr-orange)",
      textDecoration: "none"
    }
  }, "WhatsApp"), /*#__PURE__*/React.createElement("a", {
    href: LINKS.strava.href,
    style: {
      color: "var(--sourr-white)",
      borderBottom: "2px solid var(--sourr-orange)",
      textDecoration: "none"
    }
  }, "Strava"))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      textAlign: "right",
      ...CAPS,
      ...T.meta,
      lineHeight: 1.4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...BODY,
      fontSize: "clamp(15px,1.15vw,20px)",
      display: "block",
      marginBottom: 8,
      opacity: .8
    }
  }, "Le-Puy-Stra\xDFe 15 \xB7 59872 Meschede"), "Come for the run.", /*#__PURE__*/React.createElement("br", null), "Stay for the ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-accent)",
      letterSpacing: "-0.07em"
    }
  }, "people."))));
}
Object.assign(window, {
  Header,
  NextUp,
  Hero,
  Purpose,
  Weekly,
  Quote,
  Events,
  Highlights,
  FirstTime,
  Join,
  Footer,
  Cta,
  Head,
  Eyebrow,
  Band,
  Reveal,
  Kind,
  Countdown,
  T,
  CAPS,
  BODY,
  EASE
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/sections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.LogoTile = __ds_scope.LogoTile;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.PhotoBackdrop = __ds_scope.PhotoBackdrop;

__ds_ns.PostCanvas = __ds_scope.PostCanvas;

__ds_ns.LineArt = __ds_scope.LineArt;

__ds_ns.Marquee = __ds_scope.Marquee;

__ds_ns.DetailStack = __ds_scope.DetailStack;

__ds_ns.DisplayHeadline = __ds_scope.DisplayHeadline;

__ds_ns.StatBlock = __ds_scope.StatBlock;

})();
