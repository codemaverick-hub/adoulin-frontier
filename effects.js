// Default effect layout for studio.html. It loads for the Arciela art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. "Clear" in the panel goes back to an empty layout,
// and deleting the saved layout (localStorage key "ad-fx:<name>") brings these defaults back.
//
// Positions are fractions of art/arciela-study.png (1672x941, same framing as the Kling loop).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal).
// No rain: a clear, starry night with the balcony window open. "Embers" are drawn as jungle fireflies.
window.DEFAULT_FX = {
  match: /arciela-/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "steam", x: .330, y: .455, s: .6, a: .5 },   // mug (thin wisp on top of the art's steam)
      { t: "flame", x: .940, y: .765, s: .5, a: .6 },   // candle in the glass holder
      { t: "glow",  x: .940, y: .770, s: .9, a: .55 },  // candle glow
      { t: "glow",  x: .538, y: .200, s: .9, a: .55 },  // wall lantern
      { t: "glow",  x: .936, y: .055, s: .5, a: .3 },   // moon
    ],
    rain: [],
  },
  settings: { dust: 28, embers: 14, snow: 0 },
  // Ulbuka Wildlands albums: the studio adds 80 more fireflies and a soft moonlit glow from above.
  metal: { settings: { dust: 32, embers: 30 }, glow: 1.2 },
};
