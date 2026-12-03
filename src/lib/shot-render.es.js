var Ka = 0;
var Ba = 1;
var Va = 2;
var me = 3;
var ga = -2;
var Qa = 0;
var Za = 1;
var C = {
  rows: 6,
  aspect: 1.35,
  row_overlap: 0.12,
  yarn: 0.48,
  bow: 0.28,
  jitter: 0.035,
  ground: 0.98,
  shadow: 0.74,
  light: 1.18,
  ambient: 0.94,
  depth: 1,
  relief: 0.7,
  sheen: 0.1,
  tuck: 14
};
var Ra = [
  { name: "dopamine", colors: [4294913429, 4278245887, 4294956032, 4286331647, 4278249078, 4294929152, 4294907716, 4278237396] },
  { name: "neon", colors: [4294246487, 4278248959, 4291231488, 4284817407, 4280150454, 4294938880] },
  { name: "punch", colors: [4293400413, 4279220657, 4294885936, 4284426189, 4279282820, 4293810724] },
  { name: "wool", colors: [4291905883, 4283334808, 4293766729, 4286355589, 4288375439, 4293428331, 4282350958, 4291062350, 4285365160, 4290286431] },
  { name: "sorbet", colors: [4293954724, 4286564036, 4294953336, 4289760980, 4287614608, 4294942586, 4287280880, 4293239760] },
  { name: "forest", colors: [4283067218, 4286418780, 4282346350, 4287263304, 4284246922, 4285223748, 4281294410] },
  { name: "mono", colors: [4288323750, 4286349960, 4290034368, 4285034100, 4287468442] }
];
var pe = ["stockinette", "rib", "garter"];
function na(e) {
  e = e >>> 0;
  e ^= e >>> 16;
  e = Math.imul(e, 2246822507);
  e ^= e >>> 13;
  e = Math.imul(e, 3266489909);
  e ^= e >>> 16;
  return e >>> 0;
}
function Ta(e, a) {
  var r = Math.sin(e * 12.9898 + a * 78.233) * 43758.5453;
  return r - Math.floor(r);
}
function ve(e) {
  return {
    a: (e >>> 24 & 255) / 255,
    r: (e >>> 16 & 255) / 255,
    g: (e >>> 8 & 255) / 255,
    b: (e & 255) / 255
  };
}
function ya(e) {
  return e < 0 ? 0 : e > 255 ? 255 : e;
}
function fa(e, a) {
  a = a === void 0 ? 1 : a;
  var r = ya(Math.round((e >>> 16 & 255) * a));
  var t = ya(Math.round((e >>> 8 & 255) * a));
  var n = ya(Math.round((e & 255) * a));
  return "rgb(" + r + "," + t + "," + n + ")";
}
function Ja(e) {
  var a = Ra[x.basket] || Ra[0];
  return a.colors[na(e >>> 0) % a.colors.length];
}
function ke(e) {
  var a = 2166136261 >>> 0;
  var r = e || "";
  for (var t = 0; t < r.length; t++) {
    var n = r.charCodeAt(t) & 255;
    if (n >= 65 && n <= 90) n += 32;
    a = Math.imul(a ^ n, 16777619) >>> 0;
  }
  return Ja(a);
}
var Ga = [
  {
    name: "atelier-finder",
    rows: [
      "..aaaa....aaaa..",
      "..aaaa....aaaa..",
      "..aaaa....aaaa..",
      "aa....aaaa....aa",
      "aa....aaaa....aa",
      "b...b......b...b"
    ],
    yarn: [4290241783, 4280571275]
  },
  {
    name: "atelier-terminal",
    rows: [
      "aa....aa",
      "aa....aa",
      "aa....aa",
      "aa....aa",
      "aa....aa",
      "aa....aa"
    ],
    yarn: [4289052064]
  },
  {
    name: "atelier-grok",
    rows: [
      "aaa.b..b.aaa",
      "aaa.b..b.aaa",
      "aaa.b..b.aaa",
      "aaa.b..b.aaa",
      "aaa.b..b.aaa",
      "aaa.b..b.aaa"
    ],
    yarn: [4293848292, 4287007368]
  },
  {
    name: "atelier-teams",
    rows: [
      "a....aa....a",
      "aa........aa",
      ".aa......aa.",
      "..aa....aa..",
      "...aa..aa...",
      "....aaaa...."
    ],
    yarn: [4294242286]
  },
  {
    name: "atelier-claude",
    rows: [
      "............",
      "..a.....a...",
      ".aaa...aaa..",
      "..a.....a...",
      "............",
      "............"
    ],
    yarn: [4294437061]
  },
  {
    name: "atelier-codex",
    rows: [
      "aa.....b....",
      "aa.....b....",
      "aa.....b....",
      "aa.....b....",
      "aa.....b....",
      "aa.....b...."
    ],
    yarn: [4293322446, 4293509067]
  },
  {
    name: "atelier-spotify",
    rows: [
      "...aaa...aaa",
      "...aaa...aaa",
      "...aaa...aaa",
      "aaa...aaa...",
      "aaa...aaa...",
      "aaa...aaa..."
    ],
    yarn: [4293252486]
  },
  {
    name: "atelier-notion",
    rows: [
      "...aaa...aaa",
      "...aaa...aaa",
      "...aaa...aaa",
      "aaa...aaa...",
      "aaa...aaa...",
      "aaa...aaa..."
    ],
    yarn: [4282992967]
  },
  {
    name: "atelier-whatsapp",
    rows: [
      "aaaa....b...",
      "aaaa....b...",
      "aaaa....b...",
      "aaaa....b...",
      "aaaa....b...",
      "aaaa....b..."
    ],
    yarn: [4292733372, 4293108408]
  },
  {
    name: "atelier-figma",
    rows: [
      "aabb....cc..",
      "aabb....cc..",
      "aabb....cc..",
      "....ddee....",
      "....ddee....",
      "....ddee...."
    ],
    yarn: [4293570454, 4292661394, 4287478991, 4289709473, 4292793321]
  },
  {
    name: "atelier-chrome",
    rows: [
      "....aaaaaaaa........bbbbbbbb........dddddddd........aaaaaaaa........bbbbbbbb........dddddddd........cccccccc....",
      "....aaaaaaaa........bbbbbbbb........dddddddd........aaaaaaaa........bbbbbbbb........dddddddd........cccccccc....",
      "....aaaaaaaa........bbbbbbbb........dddddddd........aaaaaaaa........bbbbbbbb........dddddddd........cccccccc....",
      "aaaa........bbbbbbbb........dddddddd........aaaaaaaa........bbbbbbbb........dddddddd........cccccccc........aaaa",
      "aaaa........bbbbbbbb........dddddddd........aaaaaaaa........bbbbbbbb........dddddddd........cccccccc........aaaa",
      "aaaa........bbbbbbbb........dddddddd........aaaaaaaa........bbbbbbbb........dddddddd........cccccccc........aaaa"
    ],
    yarn: [4292372315, 4285245302, 4282549748, 4293774448]
  },
  {
    name: "atelier-paper",
    rows: [
      "..aaaa..",
      ".a...a..",
      ".a.b.a..",
      ".aaaaa..",
      ".aaa....",
      "........"
    ],
    yarn: [4294309362, 4284451790]
  },
  {
    name: "atelier-safari",
    rows: [
      "..a.....a...",
      ".aaa...aaa..",
      "aabaa.aabaa.",
      ".aaa...aaa..",
      "..a.....a...",
      "............"
    ],
    yarn: [4294374120, 4293750886]
  },
  {
    name: "atelier-firefox",
    rows: [
      "a.....a.....",
      "aa....aa....",
      ".aa....aa...",
      "..bb....bb..",
      "...bb....bb.",
      "....b.....b."
    ],
    yarn: [4294936382, 4294951271]
  },
  {
    name: "atelier-cursor",
    rows: [
      "a....aa....a",
      "aa........aa",
      ".aa......aa.",
      "..aa....aa..",
      "...aa..aa...",
      "....aaaa...."
    ],
    yarn: [4291084985]
  },
  {
    name: "atelier-slack",
    rows: [
      ".a......b...",
      "aaa....bbb..",
      ".a......b...",
      "....c......d",
      "...ccc....dd",
      "....c......d"
    ],
    yarn: [4284728799, 4286760358, 4293772382, 4293494435]
  },
  {
    name: "atelier-zoom",
    rows: [
      ".aaaa...aaaa",
      ".abba...abba",
      ".abba...abba",
      ".aaaa...aaaa",
      "............",
      "bbbbbbbbbbbb"
    ],
    yarn: [4294375668, 4288595957]
  },
  {
    name: "atelier-telegram",
    rows: [
      "a.....a.....",
      "aa....aa....",
      "aba...aba...",
      ".aba...aba..",
      "..aa....aa..",
      "...a.....a.."
    ],
    yarn: [4294309356, 4289584616]
  },
  {
    name: "atelier-messages",
    rows: [
      "................",
      "..aa......aa....",
      "..aa......aa....",
      "................",
      "......bb......bb",
      "......bb......bb"
    ],
    yarn: [4294506472, 4290239373]
  },
  {
    name: "atelier-mail",
    rows: [
      "a.....a.....",
      ".a...a.a...a",
      "..a.a...a.a.",
      "...a.....a..",
      "............",
      "bbbbbbbbbbbb"
    ],
    yarn: [4294309360, 4289976558]
  },
  {
    name: "atelier-notes",
    rows: [
      "aaaaaaaaaaaa",
      "aaaaaaaaaaaa",
      "............",
      "............",
      "............",
      "bbbbbbbbbbbb"
    ],
    yarn: [4293904466, 4294966515]
  },
  {
    name: "atelier-calendar",
    rows: [
      "aaaaaaaaaaaa",
      "aaaaaaaaaaaa",
      "............",
      "............",
      "............",
      "............"
    ],
    yarn: [4293221458]
  },
  {
    name: "atelier-reminders",
    rows: [
      "a.dd..b.dd..",
      "............",
      "c.dd..a.dd..",
      "............",
      "b.dd..c.dd..",
      "............"
    ],
    yarn: [4283932638, 4293228666, 4293633105, 4291610298]
  },
  {
    name: "atelier-music",
    rows: [
      "a.....a.....",
      "aa....aa....",
      ".aa....aa...",
      "..bb....bb..",
      "...bb....bb.",
      "....b.....b."
    ],
    yarn: [4294421696, 4294963419]
  },
  {
    name: "atelier-photos",
    rows: [
      ".a...c...e..",
      "aaa.ccc.eee.",
      ".a...c...e..",
      "...b...d...f",
      "..bbb.ddd.ff",
      "...b...d...f"
    ],
    yarn: [4293895280, 4293708647, 4288002680, 4286299081, 4288254401, 4292447148]
  },
  {
    name: "atelier-preview",
    rows: [
      "bbbbbbbbbbbb",
      "b.....b.....",
      "b..a..b..a..",
      "b.aaa.b.aaa.",
      "baaaaabaaaaa",
      "bbbbbbbbbbbb"
    ],
    yarn: [4294112495, 4289384413]
  },
  {
    name: "atelier-word",
    rows: [
      "a....aa....a",
      "aa........aa",
      ".aa......aa.",
      "..bb....bb..",
      "...bb..bb...",
      "....bbbb...."
    ],
    yarn: [4294177254, 4286752990]
  },
  {
    name: "atelier-excel",
    rows: [
      "aa...baa...b",
      "aa...baa...b",
      "bbbbbbbbbbbb",
      "..aa.b..aa.b",
      "..aa.b..aa.b",
      "bbbbbbbbbbbb"
    ],
    yarn: [4286757274, 4292602576]
  },
  {
    name: "atelier-powerpoint",
    rows: [
      ".aaaa...aaaa",
      ".abba...abba",
      ".abba...abba",
      ".aaaa...aaaa",
      "............",
      "..b.....b..."
    ],
    yarn: [4293830026, 4294302136]
  },
  {
    name: "atelier-outlook",
    rows: [
      "aaa...aaa...",
      "aba...aba...",
      "aab...aab...",
      "...aaa...aaa",
      "...aba...aba",
      "...aab...aab"
    ],
    yarn: [4287284972, 4294309354]
  },
  {
    name: "atelier-vscode",
    rows: [
      "a....ba....b",
      ".a..ab.a..ab",
      "..aa.b..aa.b",
      "..aa.b..aa.b",
      ".a..ab.a..ab",
      "a....ba....b"
    ],
    yarn: [4290175469, 4279711567]
  },
  {
    name: "atelier-photoshop",
    rows: [
      "aaaa..aaaa..",
      "a..a..a..a..",
      "aaaa..aaaa..",
      "...bbb...bbb",
      "...b.b...b.b",
      "...bbb...bbb"
    ],
    yarn: [4284004329, 4287412944]
  },
  {
    name: "atelier-illustrator",
    rows: [
      "...baaaab...",
      "...baaaab...",
      "...baaaab...",
      "...baaaab...",
      "...baaaab...",
      "...baaaab..."
    ],
    yarn: [4294287677, 4294496928]
  },
  {
    name: "atelier-granola",
    rows: [
      "...aaaaaa...",
      "...aaaaaa...",
      "...aaaaaa...",
      "...aaaaaa...",
      "...aaaaaa...",
      "...aaaaaa..."
    ],
    yarn: [4287342186]
  },
  {
    name: "atelier-chatgpt",
    rows: [
      "a....aa....a",
      "aa........aa",
      ".aa......aa.",
      "..aa....aa..",
      "...aa..aa...",
      "....aaaa...."
    ],
    yarn: [4294373598]
  },
  {
    name: "atelier-ghostty",
    rows: [
      "aa..........",
      "aa..........",
      "aa..........",
      "aa..........",
      "aa..........",
      "aa.........."
    ],
    yarn: [4293716964]
  },
  {
    name: "braid",
    rows: [
      "abb........a",
      "a.bb......aa",
      "...bb....aaa",
      "....bb..aaa.",
      ".....bbaaa..",
      "......bba...",
      ".....aabb...",
      "....aaa.bb..",
      "...aaa...bb.",
      "..aaa.....bb",
      "baaa.......b",
      "bba........."
    ],
    yarn: [4294373598, 4293949610]
  },
  { name: "blockstripe", rows: ["...aaa"], yarn: [4294967295] },
  { name: "checker", rows: ["..aa", "..aa", "aa..", "aa.."], yarn: [4294110948] },
  {
    name: "seedling",
    rows: [
      "....a.",
      "....a.",
      "...a.a",
      ".a....",
      ".a....",
      "a.a..."
    ],
    yarn: [4288075424]
  },
  {
    name: "trim",
    rows: [
      "...a....a.",
      "..........",
      "bb...bb...",
      "..........",
      "c...cc...c",
      "cc...cc..."
    ],
    yarn: [4294967295, 4294279712, 4292222574]
  },
  {
    name: "picnic",
    rows: [
      "...aaa...aaa",
      "...aaa...aaa",
      "...aaa...aaa",
      "aaa...aaa...",
      "aaa...aaa...",
      "aaa...aaa..."
    ],
    yarn: [4294239935]
  },
  {
    name: "ribbon",
    rows: [
      "aa.....b....",
      "aa.....b....",
      "aa.....b....",
      "aa.....b....",
      "aa.....b....",
      "aa.....b...."
    ],
    yarn: [4294305999, 4293108147]
  },
  {
    name: "posy",
    rows: [
      "............",
      ".aa.aa......",
      ".aaaaa......",
      "..aba.......",
      ".a...a......",
      "............"
    ],
    yarn: [4293972443, 4294106525]
  },
  {
    name: "twinkle",
    rows: [
      "............",
      "..a.....a...",
      ".aaa...aaa..",
      "..a.....a...",
      "............",
      "............"
    ],
    yarn: [4294305471]
  },
  {
    name: "candy-stripe",
    rows: [
      "aaa...bbb...",
      "aaa...bbb...",
      "aaa...bbb...",
      "aaa...bbb...",
      "aaa...bbb...",
      "aaa...bbb..."
    ],
    yarn: [4294305999, 4293108147]
  },
  {
    name: "zigzag",
    rows: [
      "a....aa....a",
      "aa........aa",
      ".aa......aa.",
      "..aa....aa..",
      "...aa..aa...",
      "....aaaa...."
    ],
    yarn: [4294103772]
  }
];
var we = { "atelier-whatsapp": 0 };
var R = [];
var Oa = -1;
function ma(e) {
  if (!e) return -1;
  for (var a = 0; a < R.length; a++)
    if (R[a].name === e) return a;
  return -1;
}
function Xa(e, a, r, t) {
  if (!r || !t || r > 256 || t > 256) return -1;
  var n = new Uint32Array(r * t);
  for (var i = 0; i < r * t; i++) {
    var d = a[i * 4 + 3];
    if (d < 128) {
      n[i] = 0;
      continue;
    }
    n[i] = (d << 24 | a[i * 4] << 16 | a[i * 4 + 1] << 8 | a[i * 4 + 2]) >>> 0;
  }
  var o = {
    name: e,
    w: r,
    h: t,
    px: n,
    solid_corners: false,
    corner_color: 0,
    cuff_color: 0,
    round_dots: false,
    fitted_repeat: false,
    sculpted_yarn: true,
    defined_yarn: true
  };
  var s = ma(e);
  if (s >= 0) R[s] = o;
  else R.push(o);
  return ma(e);
}
function _e(e, a) {
  var r = a.naturalWidth || a.width;
  var t = a.naturalHeight || a.height;
  var n = ia(r, t);
  var i = n.getContext("2d");
  i.drawImage(a, 0, 0);
  var d = i.getImageData(0, 0, r, t).data;
  return Xa(e, d, r, t);
}
function Ya() {
  R = [];
  for (var e = 0; e < Ga.length; e++) {
    var a = Ga[e];
    var r = a.rows[0].length;
    var t = a.rows.length;
    var n = new Uint32Array(r * t);
    for (var i = 0; i < t; i++)
      for (var d = 0; d < r; d++) {
        var o = a.rows[i].charCodeAt(d);
        if (o >= 97 && o <= 102) n[i * r + d] = a.yarn[o - 97] >>> 0;
      }
    var s = {
      name: a.name,
      w: r,
      h: t,
      px: n,
      solid_corners: false,
      corner_color: 0,
      cuff_color: 0,
      round_dots: false,
      fitted_repeat: false,
      sculpted_yarn: true,
      defined_yarn: true
    };
    var c = we[a.name];
    if (c !== void 0) {
      s.solid_corners = true;
      s.corner_color = c >>> 0;
    }
    if (a.name === "atelier-notes" || a.name === "atelier-calendar") {
      s.cuff_color = a.yarn[0] >>> 0;
      for (var l = 0; l < r * t; l++)
        if (n[l] === s.cuff_color) n[l] = 0;
    }
    s.round_dots = a.name === "atelier-messages";
    s.fitted_repeat = a.name === "atelier-finder" || a.name === "atelier-terminal" || a.name === "atelier-grok" || a.name === "atelier-granola" || a.name === "atelier-illustrator" || a.name === "atelier-chrome";
    s.sculpted_yarn = !s.round_dots;
    s.defined_yarn = true;
    R.push(s);
  }
}
function ea(e, a, r) {
  e.push(["M", a, r]);
}
function V(e, a, r) {
  e.push(["L", a, r]);
}
function aa(e, a, r, t, n) {
  e.push(["Q", a, r, t, n]);
}
function ba(e, a, r, t, n, i) {
  e.push(["A", a, r, t, n, i]);
}
function La(e) {
  e.push(["Z"]);
}
function ja(e, a) {
  for (var r = 0; r < a.length; r++) {
    var t = a[r];
    if (t[0] === "M") e.moveTo(t[1], t[2]);
    else if (t[0] === "L") e.lineTo(t[1], t[2]);
    else if (t[0] === "Q") e.quadraticCurveTo(t[1], t[2], t[3], t[4]);
    else if (t[0] === "A") e.arcTo(t[1], t[2], t[3], t[4], t[5]);
    else e.closePath();
  }
}
function ae(e, a) {
  e.beginPath();
  ja(e, a);
  e.stroke();
}
function Ca(e, a, r) {
  e.beginPath();
  ja(e, a);
  if (r) e.clip(r);
  else e.clip();
}
function ra(e, a, r, t, n, i) {
  if (t < 0) {
    a += t;
    t = -t;
  }
  if (n < 0) {
    r += n;
    n = -n;
  }
  i = Math.max(0, Math.min(i, Math.min(t, n) * 0.5));
  ea(e, a + i, r);
  V(e, a + t - i, r);
  ba(e, a + t, r, a + t, r + i, i);
  V(e, a + t, r + n - i);
  ba(e, a + t, r + n, a + t - i, r + n, i);
  V(e, a + i, r + n);
  ba(e, a, r + n, a, r + n - i, i);
  V(e, a, r + i);
  ba(e, a, r, a + i, r, i);
  La(e);
  return e;
}
function ee(e, a, r, t, n, i, d) {
  var o = [];
  var s = r * 0.5 * C.bow;
  var c = r * C.jitter;
  if (x.stitch === Ba) {
    var l = (a + 4) * n;
    for (var g = -2; g <= e + 1; g++) {
      var f = g * r + r * 0.5 + i;
      var m = g & 1 ? r * 0.16 : 0;
      ea(o, f + m, -2 * n + d);
      V(o, f + m, l + d);
    }
    return o;
  }
  if (x.stitch === Va) {
    for (var w = -2; w <= a + 1; w++) {
      var k = w * n + d;
      var p = w & 1 ? r * 0.5 : 0;
      ea(o, -2 * r + i, k);
      for (var b = -2; b <= e + 1; b++) {
        var h = b * r + p + i;
        aa(o, h + r * 0.25, k - t * 0.3, h + r * 0.5, k);
        aa(o, h + r * 0.75, k + t * 0.3, h + r, k);
      }
    }
    return o;
  }
  for (var v = -2; v <= a + 1; v++) {
    var _ = v * n + d;
    var y = (Ta(((v + a) % a + a) % a, 3) - 0.5) * c * 2;
    ea(o, -2 * r + i, _ + y);
    for (var u = -2; u <= e + 1; u++) {
      var S = u * r + i;
      var T = (Ta(
        ((u + e) % e + e) % e,
        ((v + a) % a + a) % a
      ) - 0.5) * c * 2;
      aa(o, S + s + T, _ + t * 0.55 + y, S + r * 0.5 + T, _ + t + y);
      aa(o, S + r - s + T, _ + t * 0.55 + y, S + r + T, _ + y);
    }
  }
  return o;
}
var Me = [1, 0.8, 0.6, 0.4, 0.2];
var xe = [0.22, 0.48, 0.7, 0.88, 1];
function te(e, a, r) {
  for (var t = 0; t < 5; t++) {
    var n = Math.round(xe[t] * 255);
    e.strokeStyle = "rgb(" + n + "," + n + "," + n + ")";
    e.lineWidth = r * Me[t];
    ae(e, a);
  }
}
function Ia(e, a, r, t) {
  var n, i;
  for (i = 0; i < r; i++)
    for (n = 0; n < a; n++) {
      var d = (n - 1 + a) % a, o = (n + 1) % a;
      t[i * a + n] = (e[i * a + d] + 2 * e[i * a + n] + e[i * a + o]) * 0.25;
    }
  for (i = 0; i < r; i++)
    for (n = 0; n < a; n++) {
      var s = (i - 1 + r) % r, c = (i + 1) % r;
      e[i * a + n] = (t[s * a + n] + 2 * t[i * a + n] + t[c * a + n]) * 0.25;
    }
}
function ia(e, a) {
  return D.canvasFactory(e, a);
}
function za(e) {
  return e.getContext("2d").getImageData(0, 0, e.width, e.height);
}
function re(e, a, r, t, n, i, d, o) {
  var s = R[r];
  var c = i * o, l = d * o;
  var g = new Uint8ClampedArray(c * l * 4);
  var f = s.defined_yarn ? 2 : 1;
  var m = Math.min(
    s.defined_yarn ? 0.3 : 0.25,
    Math.max(0, C.relief * (s.defined_yarn ? 0.32 : 0.2))
  );
  var w;
  var k = Math.max(0.1, C.yarn * 0.5);
  w = 1 / (k * k);
  for (var p = 0; p < l; p++) {
    var b = (p + 0.5) / (o * n);
    var h = b / f;
    var v = Math.floor(h);
    var _ = h - v;
    for (var y = 0; y < c; y++) {
      var u = (y + 0.5) / (o * t);
      var S = Math.floor(u);
      var T = u / f;
      var N = Math.floor(T);
      var O = T - N;
      var M = s.round_dots ? 0 : 0.16 * (1 - 2 * Math.abs(2 * O - 1));
      var I = Math.floor(b + M);
      I = (I % (s.h * 2) + s.h * 2) % (s.h * 2);
      var B = s.px[Math.floor(I / 2) * s.w + Math.floor(S / 2) % s.w];
      if (s.round_dots && B >>> 24 >= 128) {
        var P = Math.floor(S / 2) % s.w, E = Math.floor(I / 2);
        var Q = s.px[E * s.w + (P + s.w - 1) % s.w] === B;
        var F = s.px[(E + s.h - 1) % s.h * s.w + P] === B;
        var $ = u * 0.5 - Math.floor(u * 0.5) + (Q ? 1 : 0) - 1;
        var G = b * 0.5 - Math.floor(b * 0.5) + (F ? 1 : 0) - 1;
        if ($ * $ + G * G > 0.94) B = a;
      }
      if (B >>> 24 < 128) B = a;
      var U = na((N * 73856093 ^ v * 19349663) >>> 0);
      var Z = ((U & 255) / 255 - 0.5) * C.jitter;
      var Y = 0.42 * (1 - _) + 0.08 * _ * (1 - _);
      var q = Math.abs(Math.abs(O - 0.5 - Z) - Y);
      var oa = Math.max(0, 1 - q * q * w);
      var L = na((y * 73856093 ^ p * 19349663) >>> 0);
      var ta = ((L & 255) / 255 - 0.5) * 0.014;
      var J = C.ground - m * (1 - oa) + (C.ambient - 0.94) + C.sheen * 0.08 * (0.5 - O) + ta;
      J = Math.max(0, J);
      var pa = Math.min(255, (B >>> 16 & 255) * J) | 0;
      var va = Math.min(255, (B >>> 8 & 255) * J) | 0;
      var sa = Math.min(255, (B & 255) * J) | 0;
      var z = (p * c + y) * 4;
      g[z] = pa;
      g[z + 1] = va;
      g[z + 2] = sa;
      g[z + 3] = 255;
    }
  }
  var W = ia(c, l);
  var da = W.getContext("2d");
  var la = da.createImageData(c, l);
  la.data.set(g);
  da.putImageData(la, 0, 0);
  return { band: e, color: a, chart: r, canvas: W, w: i, h: d };
}
function ie(e, a, r) {
  var t = r >= 0 && r < R.length ? R[r] : null;
  var n = r === ga || t && t.sculpted_yarn;
  var i = {
    rows: C.rows,
    aspect: C.aspect,
    row_overlap: C.row_overlap,
    yarn: C.yarn,
    bow: C.bow,
    jitter: C.jitter,
    ground: C.ground,
    shadow: C.shadow,
    light: C.light,
    ambient: C.ambient,
    depth: C.depth,
    relief: C.relief,
    sheen: C.sheen,
    tuck: C.tuck
  };
  if (n) {
    i.row_overlap = 0.05;
    i.yarn = 0.4;
    i.ground = 0.94;
    i.ambient = 0.84;
    i.relief = 1.65;
    i.sheen = 0.28;
  }
  var d = i.rows;
  if (d < 1.5) d = 1.5;
  var o = e / d;
  var s = o * i.aspect;
  var c, l;
  if (t) {
    var g = n ? 1 : 2;
    s /= g;
    o /= g;
    c = t.w * g;
    l = t.h * g;
    c *= Math.max(1, Math.ceil(8 / (s * c)));
    l *= Math.max(1, Math.ceil(8 / (o * l)));
  } else {
    c = 8;
    l = 8;
  }
  var f = Math.round(s * c), m = Math.round(o * l);
  if (f < 8) f = 8;
  if (m < 8) m = 8;
  s = f / c;
  o = m / l;
  var w = o / (1 - i.row_overlap);
  var k = s * i.yarn;
  k = Math.max(k, n ? 0.8 : 0.35);
  if (!t && !n && x.stitch === Ba) k = s * 0.55;
  var p = x.tileScaleOverride ? x.tileScaleOverride : o < 4 ? 4 : 2;
  if (t && !n) return re(e, a, r, s, o, f, m, p);
  var b = f * p, h = m * p;
  var v = [], _ = [];
  if (n) {
    var y = s * 0.5 * i.bow;
    for (var u = -2; u <= l + 1; u++)
      for (var S = -2; S <= c + 1; S++) {
        var T = 0;
        if (t) {
          var N = (S % t.w + t.w) % t.w, O = (u % t.h + t.h) % t.h;
          T = t.px[O * t.w + N];
        }
        var M = T >>> 24 < 128 ? a >>> 0 : (T | 4278190080) >>> 0;
        var I = 0;
        while (I < v.length && v[I] !== M) I++;
        if (I === v.length) {
          if (v.length === 16) continue;
          v.push(M);
          _.push([]);
        }
        var B = S * s, P = u * o;
        var E = _[I];
        ea(E, B, P);
        aa(E, B + y, P + w * 0.55, B + s * 0.5, P + w);
        aa(E, B + s - y, P + w * 0.55, B + s, P);
      }
  } else {
    v = [a];
    _ = [ee(c, l, s, w, o, 0, 0)];
  }
  var Q = ia(b, h);
  var F = Q.getContext("2d");
  F.save();
  F.scale(p, p);
  F.fillStyle = fa(a, i.ground);
  F.fillRect(0, 0, f, m);
  F.lineCap = "round";
  F.lineJoin = "round";
  F.lineWidth = k;
  for (var $ = 0; $ < v.length; $++) {
    F.strokeStyle = fa(v[$], 1);
    ae(F, _[$]);
  }
  F.restore();
  var G = ia(b, h);
  var U = G.getContext("2d");
  U.save();
  U.scale(p, p);
  U.fillStyle = "rgb(0,0,0)";
  U.fillRect(0, 0, f, m);
  U.lineCap = "round";
  U.lineJoin = "round";
  for (var Z = 0; Z < _.length; Z++) te(U, _[Z], k);
  U.restore();
  var Y = za(G).data;
  var q = new Float32Array(b * h);
  var oa = new Float32Array(b * h);
  for (var L = 0; L < b * h; L++) q[L] = Y[L * 4] / 255;
  Ia(q, b, h, oa);
  Ia(q, b, h, oa);
  var ta = za(Q).data;
  var J = -0.45, pa = -0.55, va = 0.7;
  var sa = p * i.relief;
  var z = new Uint8ClampedArray(b * h * 4);
  for (var W = 0; W < h; W++) {
    var da = (W - 1 + h) % h, la = (W + 1) % h;
    for (var H = 0; H < b; H++) {
      var oe = (H - 1 + b) % b, se = (H + 1) % b;
      var de = (q[W * b + se] - q[W * b + oe]) * sa;
      var le = (q[la * b + H] - q[da * b + H]) * sa;
      var ka = -de, wa = -le, be = 1;
      var he = 1 / Math.sqrt(ka * ka + wa * wa + 1);
      var _a = (ka * J + wa * pa + be * va) * he;
      if (_a < 0) _a = 0;
      var ce = n ? 0.74 + 0.26 * q[W * b + H] : 0.86 + 0.14 * q[W * b + H];
      var ue = na((H * 73856093 ^ W * 19349663) >>> 0);
      var ge = n ? 1 : 0.993 + (ue & 255) * (0.014 / 255);
      var Ma = (i.ambient + i.sheen * _a) * ce * ge;
      var X = (W * b + H) * 4;
      var Fa = ta[X + 2], Aa = ta[X + 1], qa = ta[X];
      var fe = Math.max(Fa, Math.max(Aa, qa));
      var xa = n ? Math.max(0, 1 - fe / 48) * q[W * b + H] * 10 : 0;
      var Wa = qa * Ma + xa;
      var Ua = Aa * Ma + xa;
      var $a = Fa * Ma + xa;
      z[X] = Wa > 255 ? 255 : Wa;
      z[X + 1] = Ua > 255 ? 255 : Ua;
      z[X + 2] = $a > 255 ? 255 : $a;
      z[X + 3] = 255;
    }
  }
  var Ha = ia(b, h);
  var Pa = Ha.getContext("2d");
  var Ea = Pa.createImageData(b, h);
  Ea.data.set(z);
  Pa.putImageData(Ea, 0, 0);
  return { band: e, color: a, chart: r, canvas: Ha, w: f, h: m };
}
var ye = 64;
var j = [];
function Ce() {
  j.length = 0;
}
function ca(e, a, r) {
  e = Math.round(e * 2) / 2;
  for (var t = 0; t < j.length; t++) {
    var n = j[t];
    if (n.band === e && n.color === a && n.chart === r) return n;
  }
  var i = ie(e, a, r);
  if (!i.canvas) return i;
  if (j.length === ye) j.shift();
  j.push(i);
  return i;
}
function ha(e, a, r, t, n, i, d, o) {
  if (!(n > 0) || !(i > 0)) return;
  var s = Math.floor((0 - r) / n), c = Math.ceil((d - r) / n);
  var l = Math.floor((0 - t) / i), g = Math.ceil((o - t) / i);
  for (var f = l; f < g; f++)
    for (var m = s; m < c; m++)
      e.drawImage(a, r + m * n, t + f * i, n, i);
}
function Se(e, a, r, t, n, i, d, o, s) {
  if (!e) return;
  if (!isFinite(t) || !isFinite(r) || !isFinite(o) || !isFinite(a.x) || !isFinite(a.y) || !isFinite(a.w) || !isFinite(a.h) || a.w <= 0 || a.h <= 0) return;
  if (t < 2) t = 2;
  r = Math.max(0, Math.min(r, Math.min(a.w, a.h) * 0.5));
  if (o < 1) o = 1;
  var c = Math.min(a.w, a.h) * 0.5 - 2;
  if (o > c) o = c > 1 ? c : 1;
  var l = { x: a.x - t, y: a.y - t, w: a.w + 2 * t, h: a.h + 2 * t };
  var g = { x: a.x + o, y: a.y + o, w: a.w - 2 * o, h: a.h - 2 * o };
  var f = s ? 0 : r + t;
  var m = r > o ? r - o : 0;
  e.save();
  var w = [];
  ra(w, l.x, l.y, l.w, l.h, f);
  ra(w, g.x, g.y, g.w, g.h, m);
  Ca(e, w, "evenodd");
  var k = i >= 0 && i < R.length && R[i].solid_corners;
  var p = k && R[i].corner_color ? R[i].corner_color : n;
  var b = ca(t, n, i);
  if (!b.canvas) {
    e.restore();
    return;
  }
  var h = null, v = null;
  if (i >= 0 && i < R.length && R[i].cuff_color) {
    h = ca(t, R[i].cuff_color, ga);
    if (h.canvas) {
      var _ = t / 3;
      v = [];
      ra(v, l.x, l.y, l.w, l.h, f);
      ra(v, l.x + _, l.y + _, l.w - 2 * _, l.h - 2 * _, f - _);
    }
  }
  var y = null;
  if (k) y = ca(t, p, ga);
  e.globalAlpha = 1;
  e.imageSmoothingEnabled = true;
  if ("imageSmoothingQuality" in e) e.imageSmoothingQuality = "high";
  var u = t + o + m * (1 - Math.SQRT1_2) + 1;
  var S = l.w, T = l.h;
  if (u > S * 0.5) u = S * 0.5;
  if (u > T * 0.5) u = T * 0.5;
  var N = [
    { ox: l.x, oy: l.y, angle: 0, len: S },
    { ox: l.x + S, oy: l.y, angle: Math.PI / 2, len: T },
    { ox: l.x + S, oy: l.y + T, angle: Math.PI, len: S },
    { ox: l.x, oy: l.y + T, angle: 3 * Math.PI / 2, len: T }
  ];
  for (var O = 0; O < 4; O++) {
    var M = N[O].len;
    if (M <= 0) continue;
    e.save();
    e.translate(N[O].ox, N[O].oy);
    e.rotate(N[O].angle);
    if (x.mitreOff) {
      e.beginPath();
      e.rect(0, 0, M, u);
      e.clip();
    } else {
      var I = [];
      ea(I, 0, 0);
      V(I, M, 0);
      V(I, M - u, u);
      V(I, u, u);
      La(I);
      Ca(e, I);
    }
    var B = x.anchor === Za ? M * 0.5 - b.w * 0.5 : 0;
    var P = i >= 0 && i < R.length && R[i].name.indexOf("atelier-") === 0;
    var E = P ? 0 : t * 0.5 - b.h * 0.5;
    e.fillStyle = fa(p, 0.96);
    e.fillRect(0, 0, M, u);
    if (y && y.canvas) {
      var Q = Math.min(f, M * 0.5);
      for (var F = 0; F < 2; F++) {
        e.save();
        e.beginPath();
        e.rect(F ? M - Q : 0, 0, Q, u);
        e.clip();
        ha(e, y.canvas, 0, E, y.w, y.h, M, u);
        e.restore();
      }
    }
    if (k) {
      e.save();
      var $ = Math.min(f, M * 0.5);
      var G = Math.max(0, M - 2 * $);
      if (G > 0) {
        var U = Math.max(1, Math.round(G / b.w));
        var Z = G / U;
        e.beginPath();
        e.rect($, 0, G, u);
        e.clip();
        ha(e, b.canvas, $, E, Z, b.h, M, u);
      }
      e.restore();
    } else {
      var Y = i >= 0 && i < R.length && R[i].fitted_repeat;
      var q = Y ? M / Math.max(1, Math.round(M / b.w)) : b.w;
      ha(e, b.canvas, Y ? 0 : B, E, q, b.h, M, u);
    }
    if (v) {
      e.save();
      e.rotate(-N[O].angle);
      e.translate(-N[O].ox, -N[O].oy);
      Ca(e, v, "evenodd");
      e.translate(N[O].ox, N[O].oy);
      e.rotate(N[O].angle);
      ha(e, h.canvas, 0, 0, h.w, h.h, M, u);
      e.restore();
    }
    if (d > 1e-3) {
      e.fillStyle = "rgba(0,0,0," + d + ")";
      e.fillRect(-u, -u, M + 2 * u, u + 2 * u);
    }
    e.restore();
  }
  e.restore();
}
var ua = [
  ["Finder", 4280651232, "atelier-finder"],
  ["Microsoft Teams", 4287792065, "atelier-teams"],
  ["MSTeams", 4287792065, "atelier-teams"],
  ["Teams", 4287792065, "atelier-teams"],
  ["Claude", 4292183393, "atelier-claude"],
  ["Codex", 4278879487, "atelier-chatgpt"],
  ["Spotify", 4283004481, "atelier-spotify"],
  ["Notion", 4294309362, "atelier-notion"],
  ["WhatsApp", 4285441915, "atelier-whatsapp"],
  ["Figma", 4289556887, "atelier-figma"],
  ["Google Chrome", 4294242534, "atelier-chrome"],
  ["Chrome", 4294242534, "atelier-chrome"],
  ["Paper", 4286819816, "atelier-paper"],
  ["Chromium", 4294242534, "atelier-chrome"],
  ["Safari", 4280717016, "atelier-safari"],
  ["Firefox", 4284758682, "atelier-firefox"],
  ["Cursor", 4280689950, "atelier-cursor"],
  ["Slack", 4283705938, "atelier-slack"],
  ["zoom.us", 4280842219, "atelier-zoom"],
  ["Zoom", 4280842219, "atelier-zoom"],
  ["Telegram", 4281900750, "atelier-telegram"],
  ["Messages", 4283805521, "atelier-messages"],
  ["Mail", 4280911566, "atelier-mail"],
  ["Notes", 4294373593, "atelier-notes"],
  ["Calendar", 4294439913, "atelier-calendar"],
  ["Reminders", 4294374379, "atelier-reminders"],
  ["Music", 4293283440, "atelier-music"],
  ["Apple Music", 4293283440, "atelier-music"],
  ["Photos", 4294504667, "atelier-photos"],
  ["Preview", 4284054447, "atelier-preview"],
  ["Microsoft Word", 4280833441, "atelier-word"],
  ["Microsoft Excel", 4280837967, "atelier-excel"],
  ["Microsoft PowerPoint", 4290336573, "atelier-powerpoint"],
  ["Microsoft Outlook", 4279724983, "atelier-outlook"],
  ["Code", 4280515759, "atelier-vscode"],
  ["Visual Studio Code", 4280515759, "atelier-vscode"],
  ["Adobe Photoshop", 4279775045, "atelier-photoshop"],
  ["Adobe Illustrator", 4283314217, "atelier-illustrator"],
  ["ChatGPT", 4278879487, "atelier-chatgpt"],
  ["Grok Bot", 4281612347, "atelier-grok"],
  ["Discord", 4283983346, "checker"],
  ["Granola", 4280888874, "atelier-granola"],
  ["Terminal", 4281351221, "atelier-terminal"],
  ["ghostty", 4281021264, "atelier-ghostty"]
].map(function(e) {
  return { match: e[0], color: e[1], chart: e[2] };
});
var Na = true;
function ne(e) {
  if (!e) return null;
  var a = e.toLowerCase();
  for (var r = 0; r < ua.length; r++)
    if (a.indexOf(ua[r].match.toLowerCase()) === 0) return ua[r];
  return null;
}
function Re(e) {
  var a = ne(e);
  if (Na && a) return ma(a.chart);
  return Oa;
}
var x = {
  stitch: Ka,
  basket: 3,
  // "wool", matching the app's initial state
  anchor: Qa,
  dim: 0,
  on: true,
  tileScaleOverride: 0,
  interpOverride: -1,
  mitreOff: 0
};
var D = {
  // constants
  STOCKINETTE: Ka,
  RIB: Ba,
  GARTER: Va,
  STITCH_COUNT: me,
  PATCH_CHART: ga,
  ANCHOR_CORNER: Qa,
  ANCHOR_CENTRE: Za,
  // state (mutate in place)
  gauge: C,
  baskets: Ra,
  stitchNames: pe,
  appRules: ua,
  get charts() {
    return R;
  },
  get chartActive() {
    return Oa;
  },
  set chartActive(e) {
    Oa = e;
  },
  // injection point so node-canvas can be used for tests
  canvasFactory: function(e, a) {
    if (typeof window !== "undefined") {
      var r = window.__knitCanvasFactory;
      if (r) return r(e, a);
    }
    if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(e, a);
    var t = typeof window !== "undefined" ? window.document : void 0;
    if (!t) throw new Error("Knit: no canvas implementation available");
    var n = t.createElement("canvas");
    n.width = e;
    n.height = a;
    return n;
  },
  get stitch() {
    return x.stitch;
  },
  set stitch(e) {
    x.stitch = e | 0;
  },
  get basket() {
    return x.basket;
  },
  set basket(e) {
    x.basket = e | 0;
  },
  get anchor() {
    return x.anchor;
  },
  set anchor(e) {
    x.anchor = e | 0;
  },
  get dim() {
    return x.dim;
  },
  set dim(e) {
    x.dim = +e;
  },
  get on() {
    return x.on;
  },
  set on(e) {
    x.on = !!e;
  },
  get tileScaleOverride() {
    return x.tileScaleOverride;
  },
  set tileScaleOverride(e) {
    x.tileScaleOverride = e | 0;
  },
  get interpOverride() {
    return x.interpOverride;
  },
  set interpOverride(e) {
    x.interpOverride = e | 0;
  },
  get mitreOff() {
    return x.mitreOff;
  },
  set mitreOff(e) {
    x.mitreOff = e | 0;
  },
  get patternByApp() {
    return Na;
  },
  set patternByApp(e) {
    Na = !!e;
  },
  // helpers
  mix: na,
  noise: Ta,
  colorsFromHex: ve,
  cssColor: fa,
  colorForWindow: Ja,
  colorForApp: ke,
  // charts
  loadCollection: Ya,
  chartIndex: ma,
  addChartFromImageData: Xa,
  addChartFromImage: _e,
  appRule: ne,
  patternForApp: Re,
  // rendering
  makeTile: ie,
  makeFabric: re,
  getTile: ca,
  flushCache: Ce,
  draw: Se,
  // test hooks
  _lay: ee,
  _ridge: te,
  _blur: Ia,
  _addRoundRect: ra
};
Ya();
class Te extends HTMLElement {
  constructor() {
    super();
    this._image = null;
    this._gradient = "";
    this._direction = "to-br";
    this._padding = 64;
    this._imageWidth = null;
    this._imageHeight = null;
    this._borderStyle = "none";
    this._borderRadius = 12;
    this._showShadow = false;
    this._knitBand = 16;
    this._knitRows = 6;
    this._knitStitch = "stockinette";
    this._knitChart = "";
    this._knitColor = "#258de0";
    this._knitTuck = 14;
    this._watermarkText = "";
    this._watermarkFont = "Inter";
    this._watermarkSize = 14;
    this._watermarkColor = "rgba(0,0,0,0.3)";
    this._watermarkPosition = "bottom-right";
    this._watermarkOpacity = 1;
    this._backgroundRadius = 0;
    this._className = "";
    this._updateScheduled = false;
    this._naturalWidth = 0;
    this._naturalHeight = 0;
    this._knitGaugeKey = "";
    this.handleKnitImageLoad = (n) => {
      const i = n.target;
      if (!i.naturalWidth) return;
      if (i.naturalWidth === this._naturalWidth && i.naturalHeight === this._naturalHeight) return;
      this._naturalWidth = i.naturalWidth;
      this._naturalHeight = i.naturalHeight;
      this.requestUpdate();
    };
    const a = this.attachShadow({ mode: "open" });
    const r = this.ownerDocument;
    const t = r.createElement("style");
    t.textContent = Ie;
    this.content = r.createElement("div");
    this.content.className = "shot-render-root";
    a.append(t, this.content);
  }
  static get observedAttributes() {
    return [
      "image",
      "gradient",
      "direction",
      "padding",
      "image-width",
      "image-height",
      "border-style",
      "border-radius",
      "show-shadow",
      "knit-band",
      "knit-rows",
      "knit-stitch",
      "knit-chart",
      "knit-color",
      "knit-tuck",
      "watermark-text",
      "watermark-font",
      "watermark-size",
      "watermark-color",
      "watermark-position",
      "watermark-opacity",
      "background-radius",
      "class-name"
    ];
  }
  get image() {
    return this._image;
  }
  set image(a) {
    if (this._image === a) return;
    this._image = a;
    this.requestUpdate();
  }
  get gradient() {
    return this._gradient;
  }
  set gradient(a) {
    if (this._gradient === a) return;
    this._gradient = a;
    this.requestUpdate();
  }
  get direction() {
    return this._direction;
  }
  set direction(a) {
    if (this._direction === a) return;
    this._direction = a;
    this.requestUpdate();
  }
  get padding() {
    return this._padding;
  }
  set padding(a) {
    if (this._padding === a) return;
    this._padding = a;
    this.requestUpdate();
  }
  get imageWidth() {
    return this._imageWidth;
  }
  set imageWidth(a) {
    if (this._imageWidth === a) return;
    this._imageWidth = a;
    this.requestUpdate();
  }
  get imageHeight() {
    return this._imageHeight;
  }
  set imageHeight(a) {
    if (this._imageHeight === a) return;
    this._imageHeight = a;
    this.requestUpdate();
  }
  get borderStyle() {
    return this._borderStyle;
  }
  set borderStyle(a) {
    if (this._borderStyle === a) return;
    this._borderStyle = a;
    this.requestUpdate();
  }
  get borderRadius() {
    return this._borderRadius;
  }
  set borderRadius(a) {
    if (this._borderRadius === a) return;
    this._borderRadius = a;
    this.requestUpdate();
  }
  get showShadow() {
    return this._showShadow;
  }
  set showShadow(a) {
    if (this._showShadow === a) return;
    this._showShadow = a;
    this.requestUpdate();
  }
  get knitBand() {
    return this._knitBand;
  }
  set knitBand(a) {
    if (this._knitBand === a) return;
    this._knitBand = a;
    this.requestUpdate();
  }
  get knitRows() {
    return this._knitRows;
  }
  set knitRows(a) {
    if (this._knitRows === a) return;
    this._knitRows = a;
    this.requestUpdate();
  }
  get knitStitch() {
    return this._knitStitch;
  }
  set knitStitch(a) {
    if (this._knitStitch === a) return;
    this._knitStitch = a;
    this.requestUpdate();
  }
  get knitChart() {
    return this._knitChart;
  }
  set knitChart(a) {
    if (this._knitChart === a) return;
    this._knitChart = a;
    this.requestUpdate();
  }
  get knitColor() {
    return this._knitColor;
  }
  set knitColor(a) {
    if (this._knitColor === a) return;
    this._knitColor = a;
    this.requestUpdate();
  }
  get knitTuck() {
    return this._knitTuck;
  }
  set knitTuck(a) {
    if (this._knitTuck === a) return;
    this._knitTuck = a;
    this.requestUpdate();
  }
  get watermarkText() {
    return this._watermarkText;
  }
  set watermarkText(a) {
    if (this._watermarkText === a) return;
    this._watermarkText = a;
    this.requestUpdate();
  }
  get watermarkFont() {
    return this._watermarkFont;
  }
  set watermarkFont(a) {
    if (this._watermarkFont === a) return;
    this._watermarkFont = a;
    this.requestUpdate();
  }
  get watermarkSize() {
    return this._watermarkSize;
  }
  set watermarkSize(a) {
    if (this._watermarkSize === a) return;
    this._watermarkSize = a;
    this.requestUpdate();
  }
  get watermarkColor() {
    return this._watermarkColor;
  }
  set watermarkColor(a) {
    if (this._watermarkColor === a) return;
    this._watermarkColor = a;
    this.requestUpdate();
  }
  get watermarkPosition() {
    return this._watermarkPosition;
  }
  set watermarkPosition(a) {
    if (this._watermarkPosition === a) return;
    this._watermarkPosition = a;
    this.requestUpdate();
  }
  get watermarkOpacity() {
    return this._watermarkOpacity;
  }
  set watermarkOpacity(a) {
    if (this._watermarkOpacity === a) return;
    this._watermarkOpacity = a;
    this.requestUpdate();
  }
  get backgroundRadius() {
    return this._backgroundRadius;
  }
  set backgroundRadius(a) {
    if (this._backgroundRadius === a) return;
    this._backgroundRadius = a;
    this.requestUpdate();
  }
  get className() {
    return this._className;
  }
  set className(a) {
    if (this._className === a) return;
    this._className = a;
    this.requestUpdate();
  }
  connectedCallback() {
    this.requestUpdate();
  }
  attributeChangedCallback(a, r, t) {
    switch (a) {
      case "image":
        this.image = t;
        break;
      case "gradient":
        this.gradient = t ?? "";
        break;
      case "direction":
        this.direction = t ?? "to-br";
        break;
      case "padding":
        this.padding = K(t, 64);
        break;
      case "image-width":
        this.imageWidth = Da(t);
        break;
      case "image-height":
        this.imageHeight = Da(t);
        break;
      case "border-style":
        this.borderStyle = t ?? "none";
        break;
      case "border-radius":
        this.borderRadius = K(t, 12);
        break;
      case "show-shadow":
        this.showShadow = t !== null;
        break;
      case "knit-band":
        this.knitBand = K(t, 16);
        break;
      case "knit-rows":
        this.knitRows = K(t, 6);
        break;
      case "knit-stitch":
        this.knitStitch = t ?? "stockinette";
        break;
      case "knit-chart":
        this.knitChart = t ?? "";
        break;
      case "knit-color":
        this.knitColor = t ?? "#258de0";
        break;
      case "knit-tuck":
        this.knitTuck = K(t, 14);
        break;
      case "watermark-text":
        this.watermarkText = t ?? "";
        break;
      case "watermark-font":
        this.watermarkFont = t ?? "Inter";
        break;
      case "watermark-size":
        this.watermarkSize = K(t, 14);
        break;
      case "watermark-color":
        this.watermarkColor = t ?? "rgba(0,0,0,0.3)";
        break;
      case "watermark-position":
        this.watermarkPosition = t ?? "bottom-right";
        break;
      case "watermark-opacity":
        this.watermarkOpacity = K(t, 1);
        break;
      case "background-radius":
        this.backgroundRadius = K(t, 0);
        break;
      case "class-name":
        this.className = t ?? "";
        break;
    }
  }
  /** Coalesce property/attribute changes into a single render per microtask. */
  requestUpdate() {
    if (this._updateScheduled) return;
    this._updateScheduled = true;
    queueMicrotask(() => {
      this._updateScheduled = false;
      this.performUpdate();
    });
  }
  performUpdate() {
    const a = this.render();
    this.content.replaceChildren(...a ? [a] : []);
    if (this.borderStyle === "knit") this.drawKnit();
  }
  // --- Knitted border ------------------------------------------------------
  /** Inner image size and the resulting outer canvas size, in CSS px. */
  knitMetrics() {
    const a = Math.max(2, Math.round(this.knitBand));
    const r = this._naturalWidth;
    const t = this._naturalHeight;
    let n = this.imageWidth ?? (r || 400);
    let i = this.imageHeight ?? (t || 300);
    if (r > 0 && t > 0) {
      if (this.imageWidth && !this.imageHeight) i = Math.round(t * (n / r));
      else if (!this.imageWidth && this.imageHeight) n = Math.round(r * (i / t));
    }
    const d = Math.max(1, Math.round(n));
    const o = Math.max(1, Math.round(i));
    return { band: a, innerW: d, innerH: o, outerW: d + 2 * a, outerH: o + 2 * a };
  }
  parseKnitColor(a) {
    const r = (a || "").trim();
    const t = /^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(r);
    if (t) {
      let i = t[1];
      if (i.length === 3) i = i.replace(/./g, (d) => d + d);
      if (i.length === 6) i = "ff" + i;
      return parseInt(i, 16) >>> 0;
    }
    const n = /^rgba?\(([^)]+)\)$/i.exec(r);
    if (n) {
      const i = n[1].split(",").map((c) => parseFloat(c));
      const d = Math.max(0, Math.min(255, Math.round(i[0] || 0)));
      const o = Math.max(0, Math.min(255, Math.round(i[1] || 0)));
      const s = Math.max(0, Math.min(255, Math.round(i[2] || 0)));
      return (255 << 24 | d << 16 | o << 8 | s) >>> 0;
    }
    return 4280651232;
  }
  drawKnit() {
    var k;
    if (!this.image) return;
    const a = this.content.querySelector("canvas.knit-canvas");
    if (!a) return;
    const { band: r, innerW: t, innerH: n, outerW: i, outerH: d } = this.knitMetrics();
    const o = this.ownerDocument;
    D.canvasFactory = (p, b) => {
      const h = o.createElement("canvas");
      h.width = p;
      h.height = b;
      return h;
    };
    const s = `${this.knitRows}|${this.knitStitch}`;
    if (s !== this._knitGaugeKey) {
      this._knitGaugeKey = s;
      D.flushCache();
    }
    const c = D.stitchNames.indexOf(this.knitStitch);
    D.stitch = c < 0 ? D.STOCKINETTE : c;
    D.gauge.rows = Math.max(1.5, this.knitRows);
    const l = Math.min(((k = this.ownerDocument.defaultView) == null ? void 0 : k.devicePixelRatio) || 1, 2);
    const g = Math.round(i * l);
    const f = Math.round(d * l);
    if (a.width !== g) a.width = g;
    if (a.height !== f) a.height = f;
    const m = a.getContext("2d");
    if (!m) return;
    m.setTransform(l, 0, 0, l, 0, 0);
    m.clearRect(0, 0, i, d);
    const w = this.knitChart ? D.chartIndex(this.knitChart) : -1;
    D.draw(
      m,
      { x: r, y: r, w: t, h: n },
      0,
      r,
      this.parseKnitColor(this.knitColor),
      w,
      0,
      this.knitTuck,
      true
    );
  }
  // --- Markup --------------------------------------------------------------
  renderKnitFrame(a) {
    const { band: r, innerW: t, innerH: n, outerW: i, outerH: d } = this.knitMetrics();
    const o = (g, f) => `${g / f * 100}%`;
    const s = A(a, "div", {
      class: "knit-frame",
      style: `max-width: ${i}px;`
    });
    const c = A(a, "canvas", { class: "knit-canvas" });
    const l = A(a, "img", {
      class: "knit-image",
      attrs: { src: this.image ?? "", alt: "Preview" },
      style: `
        left: ${o(r, i)};
        top: ${o(r, d)};
        width: ${o(t, i)};
        height: ${o(n, d)};
        border-radius: ${this.borderRadius}px;
      `
    });
    l.addEventListener("load", this.handleKnitImageLoad);
    s.append(c, l);
    return s;
  }
  getBorderClass(a) {
    switch (a) {
      case "mac-light":
        return "border-mac-light";
      case "mac-dark":
        return "border-mac-dark";
      case "light-border":
        return "border-light";
      case "dark-border":
        return "border-dark";
      case "stacked-cards":
        return "border-stacked";
      default:
        return "";
    }
  }
  renderMacWindowControls(a, r) {
    if (r !== "mac-light" && r !== "mac-dark") return null;
    const t = A(a, "div", { class: "mac-controls" });
    for (const n of ["dot-red", "dot-amber", "dot-green"]) {
      t.append(A(a, "div", { class: `dot ${n}` }));
    }
    return t;
  }
  renderLiquidGlassBorder(a, r, t) {
    if (r !== "liquid-glass") return null;
    return A(a, "div", {
      attrs: { "aria-hidden": "true" },
      style: `
        position: absolute;
        inset: 0px;
        margin: -8px;
        border-radius: ${t}px;
        padding: 64px;
        pointer-events: none;
        -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        backdrop-filter: url(#liquid-glass) blur(1.5px) brightness(1.12);
        box-shadow: rgba(255, 255, 255, 0.15) 0px 0px 0px 0.5px inset, rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.05) 0px 1px 3px;
        contain: paint;
        isolation: isolate;
        will-change: filter, backdrop-filter;
        z-index: 0;
      `
    });
  }
  renderGlassBorder(a, r, t) {
    if (r !== "light-glass" && r !== "dark-glass") return null;
    const n = r === "light-glass" ? "#fff9" : "#0009";
    const i = r === "light-glass" ? "blur(2em) saturate(200%) contrast(150%) brightness(105%)" : "blur(2em) saturate(200%) contrast(150%) brightness(95%)";
    return A(a, "div", {
      attrs: { "aria-hidden": "true" },
      style: `
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: ${t}px;
        margin: -8px;
        pointer-events: none;
        backdrop-filter: ${i};
        background: ${n};
        will-change: backdrop-filter;
        transform: translateZ(0);
      `
    });
  }
  renderStackedCards(a, r, t) {
    if (r !== "stacked-cards") return null;
    const n = `
      position: absolute;
      inset: 0;
      border-radius: ${t}px ${t}px 0 0;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.88) 100%);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.4);
      border-bottom: none;
    `;
    const i = A(a, "div", {
      attrs: { "aria-hidden": "true" },
      style: "position: absolute; inset: 0; pointer-events: none;"
    });
    i.append(
      A(a, "div", {
        class: "stacked-card",
        style: `
          ${n}
          top: -28px;
          right: 64px;
          left: 64px;
          box-shadow:
            0 12px 30px rgba(0, 0, 0, 0.04),
            0 4px 10px rgba(0, 0, 0, 0.02),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
          z-index: -2;
        `
      }),
      A(a, "div", {
        class: "stacked-card",
        style: `
          ${n}
          top: -14px;
          right: 32px;
          left: 32px;
          box-shadow:
            0 15px 35px rgba(0, 0, 0, 0.06),
            0 6px 15px rgba(0, 0, 0, 0.03),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
          z-index: -1;
        `
      })
    );
    return i;
  }
  renderSVGFilter(a) {
    if (this.borderStyle !== "liquid-glass") return null;
    const r = Sa(a, "svg", {
      style: "width: 0; height: 0; position: absolute;",
      "aria-hidden": "true",
      focusable: "false"
    });
    const t = Sa(a, "filter", {
      id: "liquid-glass",
      x: "-15%",
      y: "-15%",
      width: "130%",
      height: "130%",
      filterUnits: "objectBoundingBox",
      primitiveUnits: "userSpaceOnUse",
      "color-interpolation-filters": "sRGB"
    });
    const n = (M, I) => Sa(a, M, I);
    const i = n("feFlood", { "flood-color": "white", result: "white" });
    const d = n("feGaussianBlur", { in: "white", stdDeviation: "40", result: "radialBlur" });
    const o = n("feColorMatrix", {
      in: "radialBlur",
      type: "matrix",
      values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",
      result: "directionalMap"
    });
    const s = n("feGaussianBlur", { in: "SourceAlpha", stdDeviation: "4", result: "blurOuter" });
    const c = n("feGaussianBlur", { in: "SourceAlpha", stdDeviation: "1.5", result: "blurInner" });
    const l = n("feComposite", { in: "blurOuter", in2: "blurInner", operator: "out", result: "edgeRing" });
    const g = n("feComponentTransfer", { in: "edgeRing", result: "edgeMap" });
    g.append(n("feFuncA", { type: "linear", slope: "0.8", intercept: "0" }));
    const f = n("feTurbulence", {
      type: "turbulence",
      baseFrequency: "0.01",
      numOctaves: "1",
      seed: "9",
      result: "noise"
    });
    const m = n("feColorMatrix", {
      in: "noise",
      type: "matrix",
      values: "1 0 0 0 -0.5  0 1 0 0 -0.5  0 0 1 0 -0.5  0 0 0 1 0",
      result: "centeredNoise"
    });
    const w = n("feBlend", {
      in: "centeredNoise",
      in2: "edgeMap",
      mode: "multiply",
      result: "weightedNoise"
    });
    const k = n("feBlend", {
      in: "directionalMap",
      in2: "weightedNoise",
      mode: "normal",
      result: "combinedDisplacement"
    });
    const p = n("feDisplacementMap", {
      in: "SourceGraphic",
      in2: "combinedDisplacement",
      scale: "40",
      xChannelSelector: "R",
      yChannelSelector: "G",
      result: "displaced"
    });
    const b = n("feColorMatrix", {
      in: "displaced",
      type: "matrix",
      values: "1 0 0 0 0   0 0 0 0 0   0 0 0 0 0   0 0 0 1 0",
      result: "rIso"
    });
    const h = n("feOffset", { in: "rIso", dx: "0.5", dy: "-0.4", result: "r" });
    const v = n("feColorMatrix", {
      in: "displaced",
      type: "matrix",
      values: "0 0 0 0 0   0 1 0 0 0   0 0 0 0 0   0 0 0 1 0",
      result: "gIso"
    });
    const _ = n("feOffset", { in: "gIso", dx: "-0.35", dy: "0.35", result: "g" });
    const y = n("feColorMatrix", {
      in: "displaced",
      type: "matrix",
      values: "0 0 0 0 0   0 0 0 0 0   0 0 1 0 0   0 0 0 1 0",
      result: "bIso"
    });
    const u = n("feOffset", { in: "bIso", dx: "0.2", dy: "0.2", result: "b" });
    const S = n("feBlend", { in: "r", in2: "g", mode: "screen", result: "rg" });
    const T = n("feBlend", { in: "rg", in2: "b", mode: "screen", result: "rgb" });
    const N = n("feColorMatrix", { in: "rgb", type: "saturate", values: "1.14", result: "saturated" });
    const O = n("feGaussianBlur", { in: "saturated", stdDeviation: "0.5" });
    t.append(
      i,
      d,
      o,
      s,
      c,
      l,
      g,
      f,
      m,
      w,
      k,
      p,
      b,
      h,
      v,
      _,
      y,
      u,
      S,
      T,
      N,
      O
    );
    r.append(t);
    return r;
  }
  renderWatermark(a) {
    if (!this.watermarkText) return null;
    const r = this.watermarkPosition;
    const t = [
      r.includes("top") ? "top: 4px;" : "bottom: 4px;",
      r.includes("left") ? "left: 12px;" : "",
      r.includes("right") ? "right: 12px;" : "",
      r.includes("center") ? "left: 50%; transform: translateX(-50%);" : ""
    ].filter(Boolean).join(" ");
    return A(a, "div", {
      class: "watermark",
      text: this.watermarkText.trim(),
      style: `
        font-family: ${this.watermarkFont};
        font-size: ${this.watermarkSize}px;
        color: ${this.watermarkColor};
        opacity: ${this.watermarkOpacity};
        ${t}
      `
    });
  }
  render() {
    const a = this.image;
    if (!a) return null;
    const r = this.ownerDocument;
    const { gradient: t, direction: n, padding: i, borderStyle: d, borderRadius: o, showShadow: s } = this;
    const c = ["liquid-glass", "light-glass", "dark-glass"].includes(d);
    const l = [n, this.className].filter(Boolean).join(" ");
    const g = A(r, "div", {
      class: l,
      attrs: { id: "gradify-export-area" }
    });
    g.style.padding = `${i}px`;
    g.style.borderRadius = `${this.backgroundRadius}px`;
    if (t && (t.includes("#") || t.includes("rgb") || t.includes(","))) {
      g.style.setProperty("--gradient-stops", t);
    }
    const f = [
      "preview-card",
      this.getBorderClass(d),
      s ? "shadow-xl" : ""
    ].filter(Boolean).join(" ");
    const m = [`border-radius: ${o}px;`];
    if (d === "knit") m.push("overflow: hidden;");
    if (d === "stacked-cards") {
      m.push(`
        background: rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        border: 1px solid rgba(255, 255, 255, 0.5);
        box-shadow:
          0 20px 50px rgba(0, 0, 0, 0.1),
          0 5px 15px rgba(0, 0, 0, 0.05),
          inset 0 1px 0 rgba(255, 255, 255, 0.7);
      `);
    }
    const w = A(r, "div", { class: f, style: m.join(" ") });
    const k = [
      this.imageWidth ? `width: ${this.imageWidth}px;` : "",
      this.imageHeight ? `height: ${this.imageHeight}px;` : ""
    ].filter(Boolean).join(" ");
    let p;
    if (c) {
      const h = A(r, "div", {
        style: `
          overflow: hidden;
          border-radius: ${o}px;
          position: relative;
          z-index: 1;
          ${d === "light-glass" ? "box-shadow: rgba(0, 0, 0, 0.325) -1px 0px 6px 0px;" : ""}
        `
      });
      h.append(A(r, "img", {
        class: "preview-image",
        attrs: { src: a, alt: "Preview" },
        style: k
      }));
      p = h;
    } else if (d === "knit") {
      p = this.renderKnitFrame(r);
    } else {
      const h = d === "mac-light" || d === "mac-dark";
      const v = [
        `border-bottom-left-radius: ${o}px;`,
        `border-bottom-right-radius: ${o}px;`,
        `border-top-left-radius: ${h ? "0px" : o + "px"};`,
        `border-top-right-radius: ${h ? "0px" : o + "px"};`,
        d === "stacked-cards" ? "box-shadow: 0 2px 4px rgba(0,0,0,0.03), 0 8px 16px rgba(0,0,0,0.05), 0 12px 24px rgba(0,0,0,0.06);" : "",
        k
      ].filter(Boolean).join(" ");
      p = A(r, "img", {
        class: "preview-image",
        attrs: { src: a, alt: "Preview" },
        style: v
      });
    }
    for (const h of [
      this.renderSVGFilter(r),
      this.renderLiquidGlassBorder(r, d, o),
      this.renderMacWindowControls(r, d),
      this.renderGlassBorder(r, d, o),
      this.renderStackedCards(r, d, o)
    ]) {
      if (h) w.append(h);
    }
    w.append(p);
    g.append(w);
    const b = this.renderWatermark(r);
    if (b) g.append(b);
    return g;
  }
}
function K(e, a) {
  if (e === null) return a;
  const r = Number(e);
  return Number.isNaN(r) ? a : r;
}
function Da(e) {
  if (e === null) return null;
  const a = Number(e);
  return Number.isNaN(a) ? null : a;
}
function A(e, a, r = {}) {
  const t = e.createElement(a);
  if (r.class) t.className = r.class;
  if (r.style) t.setAttribute("style", r.style);
  if (r.text !== void 0) t.textContent = r.text;
  if (r.attrs) {
    for (const [n, i] of Object.entries(r.attrs)) {
      if (i === null || i === void 0 || i === false) continue;
      t.setAttribute(n, i === true ? "" : String(i));
    }
  }
  return t;
}
const Oe = "http://www.w3.org/2000/svg";
function Sa(e, a, r) {
  const t = e.createElementNS(Oe, a);
  for (const [n, i] of Object.entries(r)) {
    t.setAttribute(n, i);
  }
  return t;
}
const Ie = `
  :host {
    display: block;
  }

  #gradify-export-area {
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 240px;
  }

  .preview-card {
    position: relative;
    transition: all 0.3s ease;
  }

  /* Gradients */
  .to-t { background-image: linear-gradient(to top, var(--gradient-stops)); }
  .to-tr { background-image: linear-gradient(to top right, var(--gradient-stops)); }
  .to-r { background-image: linear-gradient(to right, var(--gradient-stops)); }
  .to-br { background-image: linear-gradient(to bottom right, var(--gradient-stops)); }
  .to-b { background-image: linear-gradient(to bottom, var(--gradient-stops)); }
  .to-bl { background-image: linear-gradient(to bottom left, var(--gradient-stops)); }
  .to-l { background-image: linear-gradient(to left, var(--gradient-stops)); }
  .to-tl { background-image: linear-gradient(to top left, var(--gradient-stops)); }

  /* Borders */
  .border-mac-light { border: 1px solid #e5e7eb; background-color: #ffffff; }
  .border-mac-dark { border: 1px solid #374151; background-color: #1f2937; }
  .border-light { background-color: #ffffff; padding: 8px; box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); }
  .border-dark { background-color: #374151; padding: 8px; box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1); }
  .border-stacked { border: 1px solid #e5e7eb; background-color: #ffffff; box-shadow: 8px 8px 0 0 rgba(0,0,0,0.1); }

  .stacked-card {
    position: absolute;
    pointer-events: none;
    overflow: hidden;
  }

  .shadow-xl {
    box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  }

  .mac-controls {
    display: flex;
    gap: 8px;
    padding: 12px;
    align-items: center;
    border-bottom: 1px solid rgba(229, 231, 235, 0.5);
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 9999px;
  }

  .dot-red { background-color: #f87171; }
  .dot-amber { background-color: #fbbf24; }
  .dot-green { background-color: #4ade80; }

  .preview-image {
    max-width: 100%;
    height: auto;
    object-fit: contain;
    display: block;
    position: relative;
    z-index: 10;
    max-height: 70vh;
  }

  .watermark {
    position: absolute;
    filter: drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06));
    white-space: pre;
    pointer-events: none;
  }

  /* Knitted border: a canvas paints the ring, the image sits inside it. */
  .knit-frame {
    position: relative;
    width: 100%;
  }

  .knit-canvas {
    display: block;
    width: 100%;
    height: auto;
  }

  .knit-image {
    position: absolute;
    display: block;
    object-fit: cover;
  }
`;
if (!customElements.get("shot-render")) {
  customElements.define("shot-render", Te);
}
export {
  Te as ShotRender
};
//# sourceMappingURL=shot-render.es.js.map
