// Residents (character skins) for studio.html. The music and albums are the same for every resident.
// Each entry is self-contained: name, era, still/clips and effect layout. To move a resident to another
// studio, move its entry plus its art/ still (and clips), then update the hub's studios.js.
//   key     = the resident id used in ?skin=<id> (the first entry, "default", is the main look: no parameter)
//   era     = "present" or "past" (Crystal War era; shows a small "CW" tag on the picker)
//   aliases = other ?skin= values that open this resident (old "?skin=alt" links)
//   still   = painted key art, shown with a slow "breathing" zoom when there are no clips
//   clips   = optional Kling clips (same format as clips.js); if set, they replace the still
//   fx      = default effect layout for the still (same format as effects.js, positions are
//             fractions of the art); "match" must match the still's file name
window.SKINS = {
  default: { name: "Arciela", era: "present" },
  ingrid: {
    name: "Ingrid", era: "present", aliases: ["alt"],
    still: "art/ingrid-study-v2.jpg",
    clips: [],
    fx: {
      match: /ingrid-study/i,
      aspect: 1672 / 941,
      fx: {
        emit: [
          { t: "steam", x: .333, y: .455, s: .6, a: .6 },   // mug (thin wisp on top of the art's steam)
          { t: "flame", x: .940, y: .765, s: .5, a: .6 },   // candle in the glass holder
          { t: "glow",  x: .940, y: .770, s: .9, a: .55 },  // candle glow
          { t: "glow",  x: .538, y: .200, s: .9, a: .55 },  // wall lantern
          { t: "glow",  x: .936, y: .055, s: .5, a: .3 },   // moon
        ],
        rain: [],
      },
      settings: { dust: 28, embers: 14, snow: 0 },
      metal: { settings: { dust: 32, embers: 30 }, glow: 1.2 },
    },
  },
  margret: {
    name: "Margret", era: "present",
    still: "art/margret-study.jpg",
    clips: [],
    fx: {
      match: /margret-study/i,
      aspect: 1671 / 941,
      fx: {
        emit: [
          { t: "steam", x: .335, y: .430, s: .6, a: .6 },   // mug (thin wisp on top of the art steam)
          { t: "flame", x: .940, y: .790, s: .5, a: .6 },   // candle in the glass holder
          { t: "glow",  x: .940, y: .795, s: .9, a: .55 },  // candle glow
          { t: "glow",  x: .557, y: .170, s: .9, a: .55 },  // wall lantern
          { t: "glow",  x: .936, y: .034, s: .5, a: .3 },   // moon
        ],
        rain: [],
      },
      settings: { dust: 28, embers: 14, snow: 0 },
      metal: { settings: { dust: 32, embers: 30 }, glow: 1.2 },
    },
  },
  amchuchu: {
    name: "Amchuchu", era: "present",
    still: "art/amchuchu-study.jpg",
    clips: [],
    fx: {
      match: /amchuchu-study/i,
      aspect: 1672 / 941,
      fx: {
        emit: [
          { t: "steam", x: .318, y: .500, s: .6, a: .6 },   // mug (thin wisp on top of the art steam)
          { t: "flame", x: .940, y: .790, s: .5, a: .6 },   // candle in the glass holder
          { t: "glow",  x: .940, y: .795, s: .9, a: .55 },  // candle glow
          { t: "glow",  x: .540, y: .170, s: .9, a: .55 },  // wall lantern
          { t: "glow",  x: .680, y: .840, s: .5, a: .5 },   // rune stones
          { t: "glow",  x: .936, y: .034, s: .5, a: .3 },   // moon
        ],
        rain: [],
      },
      settings: { dust: 28, embers: 14, snow: 0 },
      metal: { settings: { dust: 32, embers: 30 }, glow: 1.2 },
    },
  },
};

// --- residents engine v2 (same in every studio) ---
// Picks the resident from ?skin=<id> (an entry key, its id, or one of its aliases; "alt" keeps old links working),
// then adds a "Who's home" picker at the top of the panel: pills that scroll sideways, arrows when there are 3+.
(() => {
  const S = window.SKINS, keys = Object.keys(S);
  const want = (new URLSearchParams(location.search).get("skin") || "").toLowerCase();
  const key = keys.find((k) => k === want || (S[k].id || "") === want || (S[k].aliases || []).includes(want)) || "default";
  const skin = S[key];
  window.SKIN = key; window.RESIDENT = skin;
  if (key !== "default") {
    if (skin.clips && skin.clips.length) window.CLIPS = skin.clips;
    else { window.CLIPS = []; window.SKIN_STILL = skin.still; }
    if (skin.fx) window.DEFAULT_FX = skin.fx;
  }
  const panel = document.querySelector(".panel");
  if (!panel || keys.length < 2) return;
  const css = document.createElement("style");
  css.textContent = `
  .residents { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; min-width: 0; }
  .residents > span { flex: none; }
  .residents .strip { display: flex; gap: 6px; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none;
    overscroll-behavior-x: contain; flex: 1 1 0; min-width: 0; -webkit-mask-image: linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 10px), transparent); mask-image: linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 10px), transparent); padding: 0 6px; }
  .residents .strip::-webkit-scrollbar { display: none; }
  .residents .strip button { flex: none; white-space: nowrap; scroll-snap-align: center; }
  .residents .era { font-size: .78em; opacity: .7; margin-left: 4px; }
  .residents .arrow { flex: none; padding-left: 8px; padding-right: 8px; }
  .residents button { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
  @media (max-width: 760px), (pointer: coarse) { .residents { flex-wrap: wrap; } .residents > span { flex-basis: 100%; } }`;
  document.head.append(css);
  const go = (k) => {
    if (k === key) return;
    const p = new URLSearchParams(location.search);
    if (k === "default") p.delete("skin"); else p.set("skin", S[k].id || k);
    const q = p.toString();
    location.href = location.pathname + (q ? "?" + q : "") + location.hash;
  };
  const row = document.createElement("div"); row.className = "residents";
  const label = document.createElement("span"); label.textContent = "Who's home"; row.append(label);
  const strip = document.createElement("div"); strip.className = "strip";
  strip.setAttribute("role", "group"); strip.setAttribute("aria-label", "Who's home");
  let onBtn = null;
  for (const k of keys) {
    const b = document.createElement("button"); b.type = "button";
    b.textContent = S[k].name;
    if (S[k].era === "past") {
      const e = document.createElement("span"); e.className = "era"; e.textContent = "CW";
      b.title = S[k].name + " (Crystal War era)"; b.append(e);
    }
    if (k === key) { b.className = "on"; b.setAttribute("aria-pressed", "true"); onBtn = b; }
    b.onclick = () => go(k);
    strip.append(b);
  }
  if (keys.length > 3) {
    const i = keys.indexOf(key);
    const mk = (txt, d, lab) => { const b = document.createElement("button"); b.type = "button"; b.className = "arrow";
      b.textContent = txt; b.setAttribute("aria-label", lab); b.onclick = () => go(keys[(i + d + keys.length) % keys.length]); return b; };
    row.append(mk("‹", -1, "Previous resident"), strip, mk("›", 1, "Next resident"));
  } else row.append(strip);
  panel.prepend(row);
  if (onBtn) requestAnimationFrame(() => { strip.scrollLeft = onBtn.offsetLeft - strip.offsetLeft - (strip.clientWidth - onBtn.offsetWidth) / 2; });
})();
