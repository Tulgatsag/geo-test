/* Олимпиадын бэлтгэл — ажиллах код (olymp.html). Хамаарал: p.js (GZ), gzfb.js (GZFB), olymp_data.js (GZO), olymp_bank.js (GZOB). */
/* gzTextOk — a.js-ээс (хоосон, утгагүй бичвэр шалгах) */
if (!window.gzTextOk) window.gzTextOk = function(t, o) {
  o = o || {};
  const min = o.min || 8, need = o.need == null ? 2 : o.need;
  t = String(t || "").trim();
  const W = t.toLowerCase().match(/[а-яөүё]+|[a-z]+|\d+/g) || [];
  const cy = W.filter((w) => /[а-яөүё]/.test(w));
  if (W.length < min) return { ok: false, msg: `Дор хаяж ${min} үгтэй, бүтэн өгүүлбэрээр бич (одоо ${W.length}).` };
  if (new Set(W).size < Math.ceil(min * 0.6)) return { ok: false, msg: "Нэг үгийг давтахгүй, ажигласан зүйлээ өөр өөр үгээр тайлбарла." };
  const bad = (w) => w.length >= 4 && (/[аоу]/.test(w) && /[эөү]/.test(w) && !/[ийеёюя]/.test(w) || /[аэиоуөүеёюяы]{3,}/.test(w) || /[бвгджзйклмнпрстфхцчшщ]{5,}/.test(w) || !/[аэиоуөүеёюяы]/.test(w));
  const nb = cy.filter(bad).length;
  if (cy.length && nb / cy.length > 0.25) return { ok: false, msg: "Бичвэр утгагүй үсгийн цуваа шиг харагдаж байна. Жинхэнэ үгээр, юу харснаа бич — багш уншина." };
  if (/…|\.\.\./.test(t)) return { ok: false, msg: "«…»-ийн оронд өөрийн үгээр нөхөж бич." };
  if (/(.)\1\1/i.test(t.replace(/[\d\s.,!?-]/g, "")) || /([а-яөүёa-z]{2,4})\1\1/i.test(t)) return { ok: false, msg: "Нэг үсэг, үеийг давтаж бичихгүй — жинхэнэ үгээр бич." };
  const lat = W.filter((w) => /^[a-z]+$/.test(w) && w.length > 2);
  if (W.length && lat.length / W.length > 0.4) return { ok: false, msg: "Монгол үсгээр, бүтэн өгүүлбэрээр бич." };
  if (cy.length && cy.reduce((s, w) => s + w.length, 0) / cy.length > 12) return { ok: false, msg: "Бичвэр утгагүй үсгийн цуваа шиг харагдаж байна. Жинхэнэ үгээр бич." };
  if (o.tpl) {
    const TW = new Set((String(o.tpl).toLowerCase().match(/[а-яөүё]+/g) || []).map((w) => w.slice(0, 5)));
    if (TW.size && cy.length && cy.filter((w) => TW.has(w.slice(0, 5))).length / cy.length >= 0.7) return { ok: false, msg: "Загвар өгүүлбэрийг хуулахгүй — өөрийн бодлоо бич." };
  }
  if (need) {
    const V = new Set((o.vocab || []).concat("барилга байшин зам гудамж гол нуур далай эрэг ус уул толгод тал цөл элс ой мод ургамал ногоон саарал цагаан бор шар хар хөх улаан өнгө хөрс хот тосгон сум талбай гүүр боомт онгоц машин төмөр зам хойд өмнөд зүүн баруун том жижиг олон цөөн өндөр нам хавтгай гудамж төв зах хүн ам хүмүүс үйлдвэр уурхай газар тариа мал бэлчээр мөс цас үүл суурьшил хэлбэр шугам дугуй тойрог километр метр км харагдаж харагдана байна байсан".split(" ")).map((w) => w.slice(0, 4)));
    const hit = new Set(cy.filter((w) => w.length >= 3 && V.has(w.slice(0, 4))).map((w) => w.slice(0, 4))).size;
    if (hit < need) return { ok: false, msg: "Юу харснаа тодорхой бич: барилга, зам, гол, ургамал, өнгө, хэлбэр, чиг зүг гэх мэт." };
  }
  return { ok: true };
};

(function () {
  "use strict";
  var D = window.GZO, BKALL = window.GZOB || {}, BK = BKALL.high || {}, DIV = "high", OD = window.GZOD || [];
  var DIVN = { mid: "Дунд анги (VII–IX)", high: "Ахлах анги (X–XII)" };
  var DAY0 = new Date(2026, 11, 14);
  var dayN = function () { var t = new Date(); t.setHours(0, 0, 0, 0); return Math.max(0, Math.floor((t - DAY0) / 864e5)); };
  var todayIdx = function () { var n = dayN(); return ((n % OD.length) + OD.length) % OD.length; };
  var dayUnits = function () {
    OD.forEach(function (d, i) {
      UNIT["o_" + d.id] = { id: "o_" + d.id, icon: "📅", kind: "case", daily: 1, idx: i, cat: d.cat, lvl: DIVN[DIV], title: "Өдрийн даалгавар №" + (i + 1) + ": " + d.t, sub: (D.cats[d.cat] || "") + " · iGeo/олимпиадын задгай даалгаврын жишгээр",
        tasks: [{ id: "t", title: d.t, html: d.d, chart: d.ch, parts: DIV === "mid" ? d.m : d.h }] };
    });
  };
  var setDiv = function (v) { DIV = v === "mid" ? "mid" : "high"; BK = BKALL[DIV] || {}; dayUnits(); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var fmt = function (x) { return String(Math.round(x * 10) / 10).replace(".", ","); };
  var app = $("#app");
  var ME = null, S = null, U = null, LV = null, lastAct = Date.now(), TP = null, MK = null;
  var UNIT = {}; D.units.forEach(function (u) { UNIT[u.id] = u; });
  var CMD = {}; D.cmd.forEach(function (c) { CMD[c[0]] = c; });
  ["click", "keydown", "input", "scroll", "touchstart"].forEach(function (e) { addEventListener(e, function () { lastAct = Date.now(); }, { passive: true, capture: true }); });

  /* ---------- хадгалалт ---------- */
  var KEY = function () { return "gzo-" + ME.id; };
  var load = function () { try { S = JSON.parse(localStorage.getItem(KEY()) || "null"); } catch (e) { S = null; } S = S || {}; S.u = S.u || {}; S.sk = S.sk || {}; S.tp = S.tp || { seen: [] }; S.mk = S.mk || {}; };
  var save = function () { try { localStorage.setItem(KEY(), JSON.stringify(S)); } catch (e) {} };
  var US = function (id) { return S.u[id] = S.u[id] || { a: {}, r: {}, sent: 0 }; };

  /* ---------- жижиг туслахууд ---------- */
  var toast = function (t, bad) {
    var w = $("#otw"); if (!w) { w = document.createElement("div"); w.id = "otw"; document.body.appendChild(w); }
    var d = document.createElement("div"); d.className = "ot" + (bad ? " bad" : ""); d.innerHTML = t; w.appendChild(d);
    setTimeout(function () { d.classList.add("go"); setTimeout(function () { d.remove(); }, 400); }, 4200);
  };
  var skill = function (name, r) {
    var o = S.sk[name], n = o == null ? Math.round(r * 100) : Math.round(o * 0.6 + r * 100 * 0.4);
    S.sk[name] = n;
    if (o != null && Math.abs(n - o) >= 5) toast((n > o ? "📈 <b>«" + esc(name) + "»</b> чадвар өслөө: " : "📉 <b>«" + esc(name) + "»</b> чадвар буурлаа: ") + o + "% → " + n + "%" + (n < o ? "<br><small>Жишиг хариулт, бүтцийг дахин хараарай.</small>" : ""), n < o);
    else if (o == null) toast("🆕 <b>«" + esc(name) + "»</b> чадвар: " + n + "%");
  };
  var seedRand = function (seed) { var x = 0; String(seed).split("").forEach(function (c) { x = (x * 31 + c.charCodeAt(0)) >>> 0; }); return function () { x = (x * 1103515245 + 12345) >>> 0; return x / 4294967296; }; };
  var shuffle = function (a, rnd) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(rnd() * (j + 1)), t = a[j]; a[j] = a[r]; a[r] = t; } return a; };
  var numv = function (v) { return parseFloat(String(v).replace(/\s/g, "").replace(",", ".").replace("−", "-")); };
  var lc = function (s) { return String(s || "").toLowerCase(); };

  /* ---------- график (SVG) ---------- */
  var chart = function (c) {
    if (!c) return "";
    var W = 640, H = 300, L = 52, R = 14, T = 16, B = 54, pw = W - L - R, ph = H - T - B, col = ["#1b7a8c", "#c0392b", "#d68910", "#6c3483"];
    var y0 = c.y0 || 0, y1 = c.y1, X, n;
    var Y = function (v) { return T + ph - (v - y0) / (y1 - y0) * ph; };
    var h = '<svg viewBox="0 0 ' + W + " " + H + '" class="ch" role="img">';
    for (var i = 0; i <= 5; i++) { var v = y0 + (y1 - y0) * i / 5, y = Y(v); h += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="#e3ebf0"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#5b7180">' + fmt(v) + "</text>"; }
    if (c.type === "bar") {
      n = c.x.length; var bw = pw / n;
      c.s[0].v.forEach(function (v, k) { var x = L + k * bw + bw * 0.15; h += '<rect x="' + x + '" y="' + Y(v) + '" width="' + bw * 0.7 + '" height="' + (Y(y0) - Y(v)) + '" fill="' + col[0] + '" rx="3"/><text x="' + (x + bw * 0.35) + '" y="' + (Y(v) - 4) + '" text-anchor="middle" font-size="11" fill="#17324a">' + fmt(v) + "</text>"; });
      c.x.forEach(function (t, k) { h += '<text x="' + (L + k * bw + bw / 2) + '" y="' + (T + ph + 16) + '" text-anchor="middle" font-size="11" fill="#5b7180">' + esc(t) + "</text>"; });
    } else {
      var xs = c.xs, x0 = xs ? c.x0 : 0, x1 = xs ? c.x1 : c.x.length - 1;
      X = function (v) { return L + (v - x0) / (x1 - x0) * pw; };
      if (c.bars) { var bw2 = pw / (x1 - x0) * 0.8; c.bars.p.forEach(function (p) { h += '<rect x="' + (X(p[0]) - bw2 / 2) + '" y="' + T + '" width="' + bw2 + '" height="' + (p[1] / 20 * ph * 0.45) + '" fill="#9ccbe0"/>'; }); }
      c.s.forEach(function (s, k) {
        var pts = s.p || s.v.map(function (v, j) { return [j, v]; });
        h += '<polyline fill="none" stroke="' + col[k] + '" stroke-width="2.5" points="' + pts.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ") + '"/>';
        pts.forEach(function (p) { h += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3.5" fill="' + col[k] + '"/>'; });
      });
      if (xs) { for (var t = x0; t <= x1; t += 6) h += '<text x="' + X(t) + '" y="' + (T + ph + 16) + '" text-anchor="middle" font-size="11" fill="#5b7180">' + t + "</text>"; }
      else c.x.forEach(function (t, k) { h += '<text x="' + X(k) + '" y="' + (T + ph + 16) + '" text-anchor="middle" font-size="11" fill="#5b7180">' + esc(t) + "</text>"; });
    }
    h += '<text x="' + (L + pw / 2) + '" y="' + (H - 22) + '" text-anchor="middle" font-size="11" fill="#5b7180">' + esc(c.xl || "") + '</text><text x="12" y="' + (T + 8) + '" font-size="11" fill="#5b7180">' + esc(c.yl || "") + "</text>";
    var leg = (c.type === "bar" ? [] : c.s.map(function (s, k) { return [col[k], s.n]; })).concat(c.bars ? [["#9ccbe0", c.bars.n + " (дээд талд)"]] : []);
    var lx = L; leg.forEach(function (l) { h += '<rect x="' + lx + '" y="' + (H - 12) + '" width="12" height="8" fill="' + l[0] + '"/><text x="' + (lx + 16) + '" y="' + (H - 4) + '" font-size="11" fill="#17324a">' + esc(l[1]) + "</text>"; lx += 26 + String(l[1]).length * 6.2; });
    return h + "</svg>";
  };

  /* ---------- даалгаврын хэсгүүд ---------- */
  var cmdChip = function (p) {
    var c = p.cmd && CMD[p.cmd];
    return c ? '<span class="cmd" title="' + esc(c[2]) + '">' + esc(c[0]) + " <i>" + esc(c[1]) + "</i></span>" : "";
  };
  var sel = function (nm, o) { return '<select name="' + nm + '"><option value="">— сонго —</option>' + o.map(function (x, j) { return '<option value="' + j + '">' + esc(x) + "</option>"; }).join("") + "</select>"; };
  var mix = function (n, s) { return shuffle(Array.apply(null, Array(n)).map(function (_, i) { return i; }), seedRand((ME && ME.id || "x") + "|" + s)); };
  var pts = function (w, q) { return w && !/оноо\)/.test(q || "") ? ' <span class="pts">(' + fmt(w) + " оноо)</span>" : ""; };
  var partHTML = function (p, nm, k) {
    var h = '<div class="part" data-nm="' + nm + '">' + cmdChip(p);
    var no = k != null ? "<b>" + (k + 1) + ".</b> " : "";
    if (p.t === "name") h += no + "«" + esc(p.q) + "» — энэ аль ойлголт вэ?" + pts(p.w, p.q) + "<br>" + sel(nm, p.o);
    else if (p.t === "pick") h += no + esc(p.q) + pts(p.w, p.q) + "<br>" + sel(nm, p.o);
    else if (p.t === "mc") h += no + esc(p.q) + pts(p.w, p.q) + p.o.map(function (o, j) { return '<label class="opt"><input type="radio" name="' + nm + '" value="' + j + '"><span>' + esc(o) + "</span></label>"; }).join("");
    else if (p.t === "multi") h += no + esc(p.q) + pts(p.w, p.q) + ' <small class="mut">(хэд хэдийг сонгож болно)</small>' + p.o.map(function (o, j) { return '<label class="opt"><input type="checkbox" name="' + nm + '" value="' + j + '"><span>' + esc(o) + "</span></label>"; }).join("");
    else if (p.t === "match") h += no + esc(p.q) + pts(p.w, p.q) + mix(p.l.length, nm).map(function (r) { return '<div class="mrow"><b>' + esc(p.l[r]) + "</b> → " + sel(nm + "_" + r, p.r) + "</div>"; }).join("");
    else if (p.t === "num") h += no + esc(p.q) + pts(p.w, p.q) + '<br><input name="' + nm + '" inputmode="decimal" autocomplete="off" class="num"> ' + esc(p.u || "");
    else if (p.t === "chart") h += p.svg || "";
    else if (p.t === "grid") h += no + esc(p.q) + pts(p.w, p.q) + '<table class="grid" data-nm="' + nm + '"><tr><th></th>' + p.cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>" + p.rows.map(function (r, i) { return "<tr><th>" + esc(r) + "</th>" + p.cols.map(function (_, j) { return '<td><button type="button" data-c="' + i + "-" + j + '">&nbsp;</button></td>'; }).join("") + "</tr>"; }).join("") + "</table>";
    else if (p.t === "open") {
      var c = p.cmd && CMD[p.cmd];
      h += no + esc(p.q) + pts(p.w, p.q) + (c ? '<div class="hint">🧩 Бүтэц: ' + esc(c[2]) + "</div>" : "") + '<textarea name="' + nm + '" rows="' + Math.min(9, Math.max(3, Math.round((p.min || 8) / 6))) + '" placeholder="Бүтэн өгүүлбэрээр, өөрийн үгээр бич…"></textarea><div class="wc"></div>';
    }
    return h + '<div class="pfb"></div></div>';
  };
  var getV = function (p, nm, root) {
    if (p.t === "match") return p.l.map(function (_, r) { var s = $('[name="' + nm + "_" + r + '"]', root); return s ? s.value : ""; });
    if (p.t === "multi") return $$('[name="' + nm + '"]:checked', root).map(function (x) { return +x.value; });
    if (p.t === "mc") { var c = $('[name="' + nm + '"]:checked', root); return c ? c.value : ""; }
    if (p.t === "grid") return $$('.grid[data-nm="' + nm + '"] button.on', root).map(function (b) { return b.dataset.c; });
    var e = $('[name="' + nm + '"]', root); return e ? e.value : "";
  };
  var setV = function (p, nm, root, v) {
    if (v == null) return;
    if (p.t === "match") [].concat(v).forEach(function (y, r) { var s = $('[name="' + nm + "_" + r + '"]', root); if (s) s.value = y; });
    else if (p.t === "multi") [].concat(v).forEach(function (y) { var c = $('[name="' + nm + '"][value="' + y + '"]', root); if (c) c.checked = true; });
    else if (p.t === "mc") { var c = $('[name="' + nm + '"][value="' + v + '"]', root); if (c) c.checked = true; }
    else if (p.t === "grid") [].concat(v).forEach(function (y) { var b = $('.grid[data-nm="' + nm + '"] [data-c="' + y + '"]', root); if (b) b.classList.add("on"); });
    else { var e = $('[name="' + nm + '"]', root); if (e) e.value = v; }
  };
  var empty = function (v) { return Array.isArray(v) ? !v.some(function (x) { return x !== ""; }) : String(v).trim() === ""; };
  /* r: 0..1, bad: хоосон/утгагүй, right: зөв хариулт */
  var score = function (p, v) {
    var r = 0, right = "", bad = "", miss = [];
    if (p.t === "chart") return { r: 1, skip: 1 };
    if (p.t === "name" || p.t === "pick" || p.t === "mc") { r = v !== "" && +v === p.a ? 1 : 0; right = p.o[p.a]; }
    else if (p.t === "match") { r = p.a.filter(function (a, j) { return v[j] !== "" && +v[j] === a; }).length / p.a.length; right = p.l.map(function (l, j) { return l + " → " + p.r[p.a[j]]; }).join("; "); }
    else if (p.t === "multi") { var g = v.filter(function (x) { return p.a.indexOf(x) >= 0; }).length, b = v.length - g; r = Math.max(0, (g - b) / p.a.length); right = p.a.map(function (j) { return p.o[j]; }).join(" | "); }
    else if (p.t === "num") { var x = numv(v); r = !isNaN(x) && Math.abs(x - p.a) <= (p.tol || 0) ? 1 : 0; right = fmt(p.a) + " " + (p.u || ""); }
    else if (p.t === "grid") { var A = p.a.slice().sort().join(","), V = v.slice().sort().join(","); r = A === V ? 1 : 0; right = p.a.map(function (c) { var q = c.split("-"); return p.rows[+q[0]] + " × " + p.cols[+q[1]]; }).join("; "); }
    else if (p.t === "open") {
      var ok = window.gzTextOk ? window.gzTextOk(v, { min: p.min || 8, need: 0 }) : { ok: String(v).trim().split(/\s+/).length >= (p.min || 8) };
      if (!ok.ok) return { r: 0, bad: ok.msg || "Бүтэн өгүүлбэрээр бич." };
      var t = lc(v), hit = 0;
      (p.kw || []).forEach(function (g2) { if (g2.some(function (k) { return t.indexOf(lc(k)) >= 0; })) hit++; else miss.push(g2[0]); });
      var need = Math.max(1, Math.ceil((p.kw || [1]).length * 0.6));
      r = Math.min(1, hit / need); r = Math.round(r * 4) / 4;
      right = p.model || "";
    }
    return { r: r, right: right, bad: bad, miss: miss };
  };
  var showFb = function (box, p, res) {
    var f = $(".pfb", box); if (!f) return;
    if (res.bad) { f.className = "pfb warn"; f.innerHTML = "⚠️ " + esc(res.bad); box.classList.remove("ok", "half", "no"); return; }
    box.classList.add(res.r >= 0.999 ? "ok" : res.r > 0 ? "half" : "no");
    var lock = function () { $$("select,input,textarea,button", box).forEach(function (x) { x.disabled = true; }); };
    if (p.t === "open") {
      f.className = "pfb";
      f.innerHTML = "<b>" + (res.r >= 0.999 ? "✓ Гол санаануудаа хамарсан" : res.r > 0 ? "◐ Зарим гол санаа дутуу" : "✗ Гол санаа тусгагдаагүй") + "</b> · урьдчилсан оноо " + fmt(p.w * res.r) + "/" + fmt(p.w) + ' <small class="mut">(эцсийн оноог багш тавина)</small>' + (res.miss && res.miss.length ? '<div class="mut">Дутуу санаа: ' + res.miss.map(function (m) { return "«" + esc(m) + "…»"; }).join(", ") + "</div>" : "") + '<details><summary>📖 Жишиг хариулт</summary><div class="model">' + esc(res.right) + "</div></details>";
    } else {
      f.className = "pfb";
      f.innerHTML = (res.r >= 0.999 ? "✓ Зөв" : res.r > 0 ? "◐ Хагас зөв" : "✗ Буруу") + (res.r < 0.999 ? ". Зөв хариулт: " + esc(res.right) : "") + (p.fb ? '<div class="mut">' + esc(p.fb) + "</div>" : "");
    }
    lock();
  };

  /* ---------- илгээх ---------- */
  var send = function (type, item, res, open) {
    var f = { id: ME.id, name: ME.name || "", type: type, item: item, res: res, code: "", open: String(open || "").slice(0, 1990) };
    if (/^[GT]/.test(ME.id)) { toast("🧪 Багшийн/зочны туршилт — илгээгдэхгүй."); return Promise.resolve(true); }
    if (window.GZFB && GZFB.on && GZFB.state && GZFB.state.sid && GZFB.send) return GZFB.send(f).then(function () { toast("📨 Багшид илгээгдлээ ✓"); return true; }, function (e) { toast("Илгээж чадсангүй: " + esc(e.message || e), 1); return false; });
    var u = GZ.sendUrl && GZ.sendUrl(f);
    if (u && u[0] !== "#") { try { navigator.sendBeacon(u); } catch (e) {} toast("📨 Багшид илгээгдлээ ✓"); return Promise.resolve(true); }
    toast("Интернэт/нэвтрэлтээ шалгана уу.", 1); return Promise.resolve(false);
  };

  /* ---------- нүүр ---------- */
  var unitPct = function (u) {
    if (u.kind === "topic") { var n = Object.keys(D.cats).filter(function (c) { return S.sk[D.cats[c]] != null; }).length; return Math.round(n / 8 * 100); }
    if (u.kind === "mock") return (S.mk.best != null) ? 100 : 0;
    var st = US(u.id), tot = 0, dn = 0;
    u.tasks.forEach(function (t) { (t.parts || []).forEach(function (p, k) { if (p.t === "chart") return; tot++; if (st.r[t.id + "." + k] != null) dn++; }); });
    return tot ? Math.round(dn / tot * 100) : 0;
  };
  var hub = function () {
    U = null; TP = null;
    var cats = Object.keys(D.cats).map(function (c) { var v = S.sk[D.cats[c]]; return '<div class="sk"><span>' + esc(D.cats[c]) + '</span><div class="bar"><i style="width:' + (v || 0) + '%"></i></div><b>' + (v == null ? "—" : v + "%") + "</b></div>"; }).join("");
    var cm = D.cmd.filter(function (c) { return S.sk[c[0]] != null; }).map(function (c) { var v = S.sk[c[0]]; return '<span class="chip ' + (v >= 75 ? "hi" : v < 50 ? "lo" : "") + '">' + esc(c[0]) + " " + v + "%</span>"; }).join("");
    var ti = todayIdx(), td = OD[ti], tu = td && UNIT["o_" + td.id], tst = tu ? (S.u[tu.id] || {}) : {};
    var past = OD.map(function (d, i) { return i; }).filter(function (i) { return dayN() >= OD.length || i <= ti; });
    var dayH = td ? '<section class="today"><p class="k">📅 ӨНӨӨДРИЙН ДААЛГАВАР · №' + (ti + 1) + "/" + OD.length + '</p><h2>' + esc(td.t) + '</h2><p class="mut">' + esc(D.cats[td.cat] || "") + " · " + esc(DIVN[DIV]) + " · өдөр бүр шинэ хувилбар нээгдэнэ</p>" + '<div class="row"><a class="btn" href="#o_' + td.id + '">' + (unitPct(tu) ? "Үргэлжлүүлэх (" + unitPct(tu) + "%)" : "▶ Эхлэх") + "</a>" + (tst.sent ? " <span>📨 илгээсэн</span>" : "") + "</div>" +
      (past.length > 1 ? '<details style="margin-top:8px"><summary>Өмнөх өдрүүдийн хувилбар (' + (past.length - 1) + ')</summary><div class="chips" style="margin-top:6px">' + past.filter(function (i) { return i !== ti; }).map(function (i) { var u = UNIT["o_" + OD[i].id], p = unitPct(u); return '<a class="chip' + (p >= 100 ? " hi" : "") + '" href="#o_' + OD[i].id + '">№' + (i + 1) + " " + esc(OD[i].t) + (p ? " · " + p + "%" : "") + "</a>"; }).join("") + "</div></details>" : "") + "</section>" : "";
    var divH = /^T/.test(ME.id) ? '<div class="row" style="justify-content:flex-start"><span class="mut">Багшийн харагдац:</span><button class="dv' + (DIV === "mid" ? " rdy" : "") + '" data-dv="mid">Дунд анги</button><button class="dv' + (DIV === "high" ? " rdy" : "") + '" data-dv="high">Ахлах анги</button></div>' : "";
    app.innerHTML = '<header class="hd"><a href="index.html" class="back">← Нүүр</a><h1>🏅 Олимпиадын бэлтгэл</h1><p>' + esc(DIVN[DIV]) + " ангилал · " + esc(ME.cls || "") + (ME.no ? " №" + esc(ME.no) : "") + '</p></header>' + divH + dayH +
      '<section><h2>Миний чадвар</h2><p class="mut">Даалгавар бүрийн дараа шинэчлэгдэнэ. 📈 өсөлт, 📉 бууралтыг мэдэгдэнэ.</p><div class="sks">' + cats + "</div>" + (cm ? '<h3>Танин мэдэхүйн үйл</h3><div class="chips">' + cm + "</div>" : "") + "</section>" +
      '<section><h2>Бэлтгэлийн хэсгүүд</h2><div class="cards">' + D.units.filter(function (u) { return u.kind !== "day"; }).map(function (u) {
        var p = unitPct(u), st = S.u[u.id] || {};
        return '<a class="card" href="#' + u.id + '"><div class="ic">' + u.icon + '</div><div><b>' + esc(u.title) + '</b><span class="lv">' + esc(u.lvl) + "</span><p>" + esc(u.sub) + '</p><div class="bar"><i style="width:' + p + '%"></i></div><small>' + (u.kind === "mock" ? (S.mk.best != null ? "Шилдэг: " + fmt(S.mk.best) + "/25" : "Өгөөгүй") : p + "%") + (st.sent ? " · 📨 илгээсэн" : "") + "</small></div></a>";
      }).join("") + "</div></section>" +
      (D.past ? '<section><h2>📚 Өмнөх жилүүдийн материал</h2><p class="mut">Улсын олимпиадын ' + esc(DIVN[DIV]) + 'ийн даалгаврууд. Эх сайтад нь шинэ цонхонд нээгдэнэ — онлайнаар ажиллаж, үнэлгээний схемээр өөрийгөө дүгнээрэй.</p><div class="plist">' + (D.past[DIV] || []).concat(D.past.common || [], DIV === "high" ? D.past.eesh || [] : []).map(function (x) { return '<a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + ' ↗</a>'; }).join("") + "</div></section>" : "") +
      '<section class="tipbox"><h2>Олимпиадын бичгийн хариултын 4 дүрэм</h2><ol><li>Асуултын <b>үйлийг</b> (Тайлбарла, Үнэл…) олж, түүнд тохирох бүтцээр бич.</li><li>Оноо = санааны тоо: 2 оноо бол 2 санаа.</li><li>Даалгаврын өгөгдлөөс <b>тоо иш тат</b> (нэгжтэй).</li><li>«Их», «зарим» гэх мэт ерөнхий үгийн оронд газар, хугацаа, тоог тодорхой заа.</li></ol></section>';
    progPut();
  };

  /* ---------- хэсэг (кейс, үйл) ---------- */
  var unitView = function (u, go) {
    U = u; TP = null;
    var st = US(u.id);
    app.innerHTML = '<header class="hd"><a href="#" class="back">← Олимпиад</a><h1>' + u.icon + " " + esc(u.title) + '</h1><p>' + esc(u.lvl) + " · " + esc(u.sub) + "</p></header>" +
      '<nav class="tabs">' + u.tasks.map(function (t, i) { return '<a href="#' + u.id + "/" + t.id + '" data-t="' + t.id + '">' + (i + 1) + ". " + esc(t.title) + "</a>"; }).join("") + "</nav>" +
      u.tasks.map(function (t, i) {
        var h = '<section class="task" id="' + t.id + '" data-t="' + t.id + '"><p class="k">ДААЛГАВАР ' + (i + 1) + "</p><h2>" + esc(t.title) + "</h2>";
        if (t.info === "cmdcards") h += '<div class="cmdg">' + D.cmd.map(function (c) { return '<div class="cc"><b>' + esc(c[0]) + "</b> <i>" + esc(c[1]) + "</i><p>" + esc(c[2]) + '</p><small>Жишээ: ' + esc(c[3]) + "</small></div>"; }).join("") + "</div>";
        if (t.html) h += t.html;
        if (t.chart) h += '<div class="chw">' + chart(t.chart) + "</div>";
        h += (t.parts || []).map(function (p, k) { return partHTML(p, "p-" + t.id + "-" + k, k); }).join("");
        return h + '<div class="row"><button class="chk" data-t="' + t.id + '">✓ Шалгах</button><span class="tfb"></span></div></section>';
      }).join("") +
      '<div class="sbar"><span id="opct"></span><span id="osc"></span><button id="osend">📨 Багшид илгээх</button></div>';
    u.tasks.forEach(function (t) {
      var sec = $("#" + t.id);
      (t.parts || []).forEach(function (p, k) {
        var nm = "p-" + t.id + "-" + k, key = t.id + "." + k, box = $('[data-nm="' + nm + '"]', sec);
        setV(p, nm, sec, st.a[key]);
        if (st.r[key] != null) showFb(box, p, score(p, st.a[key]));
        if (p.t === "open") { var ta = $("textarea", box), wc = $(".wc", box), up = function () { var n = (ta.value.match(/[а-яөүёa-z\d]+/gi) || []).length; wc.textContent = n + " үг" + (p.min ? " (дор хаяж " + p.min + ")" : ""); }; ta.addEventListener("input", up); up(); }
      });
    });
    upd();
    setTimeout(function () { var e = go && document.getElementById(go); if (e) e.scrollIntoView({ block: "start" }); else scrollTo(0, 0); }, 60);
    progPut();
  };
  var keep = function (t) {
    var st = US(U.id), sec = $("#" + t.id);
    (t.parts || []).forEach(function (p, k) { if (st.r[t.id + "." + k] == null) st.a[t.id + "." + k] = getV(p, "p-" + t.id + "-" + k, sec); });
    save();
  };
  var check = function (tid) {
    var t = U.tasks.filter(function (x) { return x.id === tid; })[0], st = US(U.id), sec = $("#" + tid), n = 0, bad = 0, emp = 0;
    keep(t);
    (t.parts || []).forEach(function (p, k) {
      var key = tid + "." + k, nm = "p-" + tid + "-" + k, box = $('[data-nm="' + nm + '"]', sec);
      if (p.t === "chart" || st.r[key] != null) return;
      var v = getV(p, nm, sec);
      if (empty(v)) { emp++; var f = $(".pfb", box); f.className = "pfb warn"; f.textContent = "⚠️ Хариулаагүй байна."; return; }
      var res = score(p, v);
      if (res.bad) { bad++; showFb(box, p, res); return; }
      st.a[key] = v; st.r[key] = res.r; n++;
      showFb(box, p, res);
      if (p.cmd) skill(p.cmd, res.r);
    });
    save(); upd();
    $(".tfb", sec).textContent = (n ? "✓ " + n + " хариулт шалгагдлаа. " : "") + (emp ? "⚠️ " + emp + " хариулаагүй. " : "") + (bad ? "⚠️ " + bad + " хариултыг засаад дахин шалга." : "");
    progPut();
  };
  var tally = function () {
    var st = US(U.id), sc = 0, mx = 0, tot = 0, dn = 0, miss = [];
    U.tasks.forEach(function (t) { var m = 0; (t.parts || []).forEach(function (p, k) { if (p.t === "chart") return; mx += p.w || 0; tot++; var r = st.r[t.id + "." + k]; if (r != null) { dn++; sc += (p.w || 0) * r; } else m++; }); if (m) miss.push(t.title + " (" + m + ")"); });
    return { sc: Math.round(sc * 2) / 2, mx: mx, pct: tot ? Math.round(dn / tot * 100) : 0, miss: miss };
  };
  var upd = function () {
    if (!U || U.kind === "topic" || U.kind === "mock") return;
    var T = tally(), st = US(U.id);
    $("#opct").innerHTML = "Явц <b>" + T.pct + "%</b>";
    $("#osc").innerHTML = "Оноо <b>" + fmt(T.sc) + "/" + fmt(T.mx) + "</b>";
    var b = $("#osend"); b.className = T.pct >= 50 ? "rdy" : ""; b.textContent = st.sent ? "📨 Дахин илгээх" : "📨 Багшид илгээх";
    $$(".tabs a").forEach(function (a) { var t = U.tasks.filter(function (x) { return x.id === a.dataset.t; })[0], all = (t.parts || []).filter(function (p) { return p.t !== "chart"; }).length, d = (t.parts || []).filter(function (p, k) { return st.r[t.id + "." + k] != null; }).length; a.classList.toggle("done", all > 0 && d === all); });
  };
  var sendUnit = function () {
    var T = tally(), st = US(U.id);
    if (T.pct < 50) { toast("⚠️ Илгээхийн тулд дор хаяж <b>50%</b>-ийг гүйцэтгэнэ (одоо " + T.pct + "%).<br>Дутуу: " + esc(T.miss.join(", ")), 1); return; }
    if (T.pct < 100 && !confirm("Та " + T.pct + "%-ийг гүйцэтгэсэн байна.\nДутуу: " + T.miss.join(", ") + "\n\nДутуу даалгавраа хийвэл оноо нэмэгдэнэ. Одоо илгээх үү?")) return;
    var lines = [];
    U.tasks.forEach(function (t) { (t.parts || []).forEach(function (p, k) { var r = st.r[t.id + "." + k]; if (r == null || p.t === "chart") return; lines.push(t.id + "." + (k + 1) + " [" + (p.cmd || p.t) + "] " + fmt((p.w || 0) * r) + "/" + fmt(p.w || 0) + (p.t === "open" ? ": " + String(st.a[t.id + "." + k] || "").replace(/\s+/g, " ").slice(0, 260) : "")); }); });
    send("Олимпиад", U.title, fmt(T.sc) + "/" + fmt(T.mx) + " оноо · " + T.pct + "%", lines.join("\n")).then(function (ok) { if (ok) { st.sent = 1; save(); upd(); } });
  };

  /* ---------- сэдвийн дасгал ---------- */
  var pool = function (c) { return (BK[c] || []).map(function (q, i) { return { q: q, key: c + ":" + i }; }); };
  var topicView = function (go) {
    U = UNIT.o_topic;
    app.innerHTML = '<header class="hd"><a href="#" class="back">← Олимпиад</a><h1>📚 Сэдвийн дасгал</h1><p>Ангилал сонгоод 8 асуулттай дасгал хий. Зөв хариулбал асуулт хүндэрнэ, буруу бол хөнгөрнө.</p></header>' +
      '<section id="tpc"><div class="cats">' + Object.keys(D.cats).map(function (c) { var v = S.sk[D.cats[c]]; return '<button class="cat" id="' + c + '" data-c="' + c + '"><b>' + esc(D.cats[c]) + '</b><small>' + (BK[c] || []).length + " асуулт · " + (v == null ? "эхлээгүй" : "чадвар " + v + "%") + "</small></button>"; }).join("") + '</div></section><section id="tpq" hidden></section>';
    if (go && D.cats[go]) startTopic(go);
    progPut();
  };
  var startTopic = function (c) {
    var v = S.sk[D.cats[c]];
    TP = { c: c, i: 0, n: 8, lv: v == null ? 1 : v < 50 ? 1 : v < 75 ? 2 : 3, ok: 0, sc: 0, mx: 0, log: [], cur: null };
    $$(".cat").forEach(function (b) { b.classList.toggle("on", b.dataset.c === c); });
    nextQ();
  };
  var nextQ = function () {
    var box = $("#tpq"); box.hidden = false;
    if (TP.i >= TP.n) return endTopic();
    var rng = TP.lv === 1 ? [1, 2] : TP.lv === 2 ? [3, 4] : [5, 6];
    var P = pool(TP.c).filter(function (x) { return S.tp.seen.indexOf(x.key) < 0; });
    if (P.length < 3) { S.tp.seen = S.tp.seen.filter(function (k) { return k.indexOf(TP.c + ":") !== 0; }); P = pool(TP.c); }
    var L = P.filter(function (x) { return x.q.b >= rng[0] && x.q.b <= rng[1]; }); if (!L.length) L = P;
    var it = L[Math.floor(Math.random() * L.length)];
    TP.cur = it; S.tp.seen.push(it.key); if (S.tp.seen.length > 1500) S.tp.seen = S.tp.seen.slice(-1000); save();
    var q = it.q, h = '<div class="qhead"><b>' + esc(D.cats[TP.c]) + "</b> · асуулт " + (TP.i + 1) + "/" + TP.n + ' · <span class="lvl l' + TP.lv + '">' + TP.lv + "-р түвшин</span></div>";
    if (q.fr) { h += '<div class="qq">' + esc(q.fr.h || q.q) + "</div>" + q.fr.parts.map(function (p, k) { return partHTML(p, "tq-" + k, q.fr.parts.length > 1 ? k : null); }).join(""); }
    else h += partHTML({ t: "mc", q: q.q, o: q.o, a: q.a, fb: q.fb }, "tq-0", null);
    box.innerHTML = h + '<div class="row"><button id="tqc" class="chk">✓ Шалгах</button><button id="tqn" hidden>Дараагийн →</button></div>';
    box.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  var checkQ = function () {
    var q = TP.cur.q, box = $("#tpq"), parts = q.fr ? q.fr.parts : [{ t: "mc", q: q.q, o: q.o, a: q.a, fb: q.fb, w: 1 }], sc = 0, mx = 0, anyEmpty = false;
    parts.forEach(function (p, k) { if (p.t !== "chart" && empty(getV(p, "tq-" + k, box))) anyEmpty = true; });
    if (anyEmpty) { toast("⚠️ Бүх хэсэгт хариулаад шалгана уу.", 1); return; }
    parts.forEach(function (p, k) { if (p.t === "chart") return; var res = score(p, getV(p, "tq-" + k, box)); var w = p.w || 1; sc += w * res.r; mx += w; showFb($('[data-nm="tq-' + k + '"]', box), p, res); });
    var r = mx ? sc / mx : 0;
    TP.sc += sc; TP.mx += mx; TP.i++; if (r >= 0.999) TP.ok++;
    TP.log.push([q.q.slice(0, 70), Math.round(r * 100)]);
    TP.lv = r >= 0.8 ? Math.min(3, TP.lv + 1) : r < 0.5 ? Math.max(1, TP.lv - 1) : TP.lv;
    $("#tqc").hidden = true; $("#tqn").hidden = false; $("#tqn").textContent = TP.i >= TP.n ? "Дүн харах →" : "Дараагийн →";
    progPut();
  };
  var endTopic = function () {
    var r = TP.mx ? TP.sc / TP.mx : 0, nm = D.cats[TP.c];
    skill(nm, r); save();
    $("#tpq").innerHTML = '<h2>Дүн: ' + fmt(TP.sc) + "/" + fmt(TP.mx) + " (" + Math.round(r * 100) + '%)</h2><p>Эцсийн түвшин: <b>' + TP.lv + '</b> · «' + esc(nm) + "» чадвар: <b>" + S.sk[nm] + '%</b></p><ol class="log">' + TP.log.map(function (l) { return "<li>" + esc(l[0]) + "… — " + l[1] + "%</li>"; }).join("") + '</ol><div class="row"><button id="tpsend" class="rdy">📨 Багшид илгээх</button><button id="tpagain">↻ Дахин 8 асуулт</button></div>';
    var T = TP;
    $("#tpsend").onclick = function () { send("Олимпиад · сэдвийн дасгал", nm, fmt(T.sc) + "/" + fmt(T.mx) + " (" + Math.round(r * 100) + "%) · түвшин " + T.lv, T.log.map(function (l) { return l[1] + "% · " + l[0]; }).join("\n")).then(function (ok) { if (ok) $("#tpsend").disabled = true; }); };
    $("#tpagain").onclick = function () { startTopic(T.c); };
    $$(".cat").forEach(function (b) { var c = b.dataset.c, v = S.sk[D.cats[c]]; $("small", b).textContent = (BK[c] || []).length + " асуулт · " + (v == null ? "эхлээгүй" : "чадвар " + v + "%"); });
  };

  /* ---------- загвар сорил ---------- */
  var QUOTA = { C1: 7, C2: 7, C3: 6, C4: 6, C5: 6, C6: 6, C7: 6, C8: 6 }, MKN = 50, MKP = 25, MKT = 50;
  var qPts = function (q) { return q.fr ? q.fr.parts.reduce(function (s, p) { return s + (p.t === "chart" ? 0 : p.w || 0); }, 0) : MKP / MKN; };
  var buildMock = function (seed) {
    var rnd = seedRand(seed), out = [];
    Object.keys(QUOTA).forEach(function (c) {
      var L = shuffle((BK[c] || []).map(function (q, i) { return [c, i]; }).filter(function (x) { return !BK[c][x[1]].fr; }), rnd);
      out = out.concat(L.slice(0, QUOTA[c]));
    });
    if (out.length < MKN) { var all = shuffle(Object.keys(BK).reduce(function (a, c) { return a.concat(BK[c].map(function (q, i) { return [c, i]; })); }, []).filter(function (x) { return !BK[x[0]][x[1]].fr; }), rnd); all.forEach(function (x) { if (out.length < MKN && !out.some(function (y) { return y[0] === x[0] && y[1] === x[1]; })) out.push(x); }); }
    return shuffle(out, rnd);
  };
  var mockView = function () {
    U = UNIT.o_mock || UNIT.o_M;
    var m = S.mk;
    if (m.run && !m.done) return mockRun();
    app.innerHTML = '<header class="hd"><a href="#" class="back">← Олимпиад</a><h1>⏱ Олимпиадын загвар сорил</h1><p>' + esc(DIVN[DIV]) + ' · 50 сонгох даалгавар · 25 оноо · 50 минут (хоёрын давааны сонгох хэсэгтэй адил)</p></header>' +
      '<section id="m"><h2>Дүрэм</h2><ul><li>Сорил <b>бүтэн дэлгэцээр</b> нээгдэнэ. Өөр цонх, таб руу шилжих бүр тоологдоно: 1 дэх удаа — сануулга, 2 дахь — 30 секундын түгжээ, 3 дахь — сорил <b>автоматаар илгээгдэнэ</b>.</li><li>Хуулах, буулгах боломжгүй.</li><li>Хариулт бүр автоматаар хадгалагдана; цахилгаан тасарвал дахин нээхэд үргэлжилнэ.</li><li>Цаг дуусахад автоматаар илгээгдэнэ. Дүн, ангилал бүрийн задаргаа багшид очно.</li></ul>' +
      (m.hist && m.hist.length ? '<h3>Өмнөх оролдлого</h3><ol class="log">' + m.hist.map(function (h) { return "<li>" + esc(h[0]) + " — <b>" + fmt(h[1]) + "/" + MKP + "</b>" + (h[2] ? " · гарсан " + h[2] : "") + "</li>"; }).join("") + "</ol>" : "") +
      '<div class="row"><button id="mgo" class="rdy">▶ Сорил эхлүүлэх</button></div></section>';
    progPut();
  };
  var mockStart = function () {
    var m = S.mk, n = (m.hist || []).length;
    m.run = { seed: ME.id + "|" + DIV + "|" + new Date().toISOString().slice(0, 10) + "|" + n, t0: Date.now(), a: {}, lv: 0, div: DIV };
    m.run.q = buildMock(m.run.seed); m.done = 0; save();
    try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(function () {}); } catch (e) {}
    mockRun();
  };
  var mParts = function (q) { return q.fr ? q.fr.parts : [{ t: "mc", q: q.q, o: q.o, a: q.a, w: MKP / MKN }]; };
  var mockRun = function () {
    var R = S.mk.run; MK = R;
    app.innerHTML = '<div class="mtop"><b>⏱ <span id="mt">' + MKT + ':00</span></b><span id="mn"></span><button id="msub">Дуусгаж илгээх</button></div><section id="m" class="mock">' + R.q.map(function (x, i) {
      var q = BK[x[0]][x[1]];
      return '<div class="mq" data-i="' + i + '"><div class="qhead"><b>' + (i + 1) + ".</b> " + esc(D.cats[x[0]]) + ' <span class="pts">(' + fmt(qPts(q)) + " оноо)</span></div>" + (q.fr ? '<div class="qq">' + esc(q.fr.h || q.q) + "</div>" : "") + mParts(q).map(function (p, k) { return partHTML(p, "m" + i + "-" + k, q.fr && q.fr.parts.length > 1 ? k : null); }).join("") + "</div>";
    }).join("") + "</section>";
    R.q.forEach(function (x, i) { var q = BK[x[0]][x[1]]; mParts(q).forEach(function (p, k) { setV(p, "m" + i + "-" + k, app, (R.a[i] || [])[k]); }); });
    app.oninput = app.onchange = function () { mSave(); };
    tickM();
  };
  var mSave = function () {
    var R = S.mk.run; if (!R || S.mk.done) return;
    var n = 0;
    R.q.forEach(function (x, i) { var q = BK[x[0]][x[1]], v = mParts(q).map(function (p, k) { return getV(p, "m" + i + "-" + k, app); }); R.a[i] = v; if (v.some(function (y) { return !empty(y); })) n++; });
    $("#mn") && ($("#mn").textContent = n + "/" + R.q.length + " хариулсан");
    save(); progPut();
  };
  var mT = 0;
  var tickM = function () {
    clearTimeout(mT);
    var R = S.mk.run; if (!R || S.mk.done || !$("#mt")) return;
    var left = R.t0 + MKT * 60e3 - Date.now();
    if (left <= 0) { mockSubmit("цаг дууссан"); return; }
    var mm = Math.floor(left / 60000), ss = Math.floor(left % 60000 / 1000);
    $("#mt").textContent = mm + ":" + (ss < 10 ? "0" : "") + ss; $("#mt").parentNode.classList.toggle("late", left < 300e3);
    mT = setTimeout(tickM, 1000);
  };
  var mockSubmit = function (why) {
    var R = S.mk.run; if (!R || S.mk.done) return;
    mSave(); S.mk.done = 1;
    var sc = 0, byc = {}, wrong = [];
    R.q.forEach(function (x, i) {
      var q = BK[x[0]][x[1]], box = $('.mq[data-i="' + i + '"]'), got = 0, mx = 0;
      mParts(q).forEach(function (p, k) { if (p.t === "chart") return; var v = (R.a[i] || [])[k]; v = v == null ? (p.t === "match" ? [] : p.t === "multi" || p.t === "grid" ? [] : "") : v; var res = empty(v) ? { r: 0, right: score(p, v).right } : score(p, v); got += (p.w || 0) * res.r; mx += p.w || 0; if (box) showFb($('[data-nm="m' + i + "-" + k + '"]', box), p, res); });
      sc += got; byc[x[0]] = byc[x[0]] || [0, 0, 0]; byc[x[0]][0] += got; byc[x[0]][1] += mx; if ((R.a[i] || []).some(function (y) { return y != null && !empty(y); })) byc[x[0]][2]++;
      if (got < mx) wrong.push(i + 1);
    });
    sc = Math.round(sc * 2) / 2;
    var d = new Date().toISOString().slice(0, 16).replace("T", " ");
    S.mk.hist = (S.mk.hist || []).concat([[d, sc, R.lv]]); S.mk.best = Math.max(S.mk.best || 0, sc);
    Object.keys(byc).forEach(function (c) { if (byc[c][2]) skill(D.cats[c], byc[c][1] ? byc[c][0] / byc[c][1] : 0); });
    save();
    try { document.fullscreenElement && document.exitFullscreen(); } catch (e) {}
    var rep = Object.keys(byc).map(function (c) { return D.cats[c] + ": " + fmt(byc[c][0]) + "/" + fmt(byc[c][1]); }).join("\n");
    send("Олимпиадын сорил", "Загвар сорил · " + DIVN[DIV] + " (50 мин)", fmt(sc) + "/" + MKP + (R.lv ? " [ГАРСАН:" + R.lv + "]" : ""), (why ? "Илгээсэн шалтгаан: " + why + "\n" : "") + rep);
    var top = $(".mtop"); if (top) top.innerHTML = "<b>Дүн: " + fmt(sc) + "/" + MKP + '</b><span>' + (R.lv ? "гарсан: " + R.lv : "") + '</span><a href="#o_M" id="mback">← Буцах</a>';
    var m = $("#m"); if (m) m.insertAdjacentHTML("afterbegin", '<div class="mres"><h2>Сорилын дүн: ' + fmt(sc) + " / " + MKP + "</h2>" + Object.keys(byc).map(function (c) { var r = byc[c][1] ? byc[c][0] / byc[c][1] : 0; return '<div class="sk"><span>' + esc(D.cats[c]) + '</span><div class="bar"><i style="width:' + Math.round(r * 100) + '%"></i></div><b>' + fmt(byc[c][0]) + "/" + fmt(byc[c][1]) + "</b></div>"; }).join("") + (wrong.length ? '<p class="mut">Алдаатай асуултууд: ' + wrong.join(", ") + " — доор зөв хариултыг хараарай.</p>" : "") + "</div>");
    MK = null; S.mk.run = null; save(); scrollTo(0, 0); progPut();
  };
  /* сорилын хамгаалалт */
  var leaveAt = 0;
  var leave = function () {
    var R = S && S.mk && S.mk.run; if (!R || S.mk.done || !$("#mt")) return;
    if (Date.now() - leaveAt < 1500) return; leaveAt = Date.now();
    R.lv = (R.lv || 0) + 1; save(); progPut();
    if (R.lv >= 3) { mockSubmit("3 удаа дэлгэцээс гарсан"); alert("Та 3 удаа сорилын дэлгэцээс гарсан тул сорил автоматаар илгээгдлээ."); return; }
    var o = document.createElement("div"); o.id = "mlock";
    if (R.lv === 1) { o.innerHTML = '<div><div style="font-size:60px">⚠️</div><h2>Сорилын дэлгэцээс гарлаа (1/3)</h2><p>Дахин гарвал 30 секунд түгжигдэнэ, 3 дахь удаад сорил автоматаар илгээгдэнэ.</p><button id="mlok">Ойлголоо, үргэлжлүүлэх</button></div>'; document.body.appendChild(o); $("#mlok").onclick = function () { o.remove(); try { document.documentElement.requestFullscreen().catch(function () {}); } catch (e) {} }; }
    else { var s = 30; o.innerHTML = '<div><div style="font-size:60px">🔒</div><h2>Түгжигдлээ (2/3)</h2><p><b id="mls">30</b> секундын дараа үргэлжилнэ. Дахин гарвал сорил автоматаар илгээгдэнэ.</p></div>'; document.body.appendChild(o); var iv = setInterval(function () { s--; var e = $("#mls"); if (e) e.textContent = s; if (s <= 0) { clearInterval(iv); o.remove(); try { document.documentElement.requestFullscreen().catch(function () {}); } catch (e2) {} } }, 1000); }
  };
  document.addEventListener("visibilitychange", function () { if (document.hidden) leave(); });
  addEventListener("blur", function () { setTimeout(function () { if (!document.hasFocus()) leave(); }, 300); });
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && S && S.mk && S.mk.run && !S.mk.done && $("#mt")) leave(); });
  ["copy", "cut", "paste", "contextmenu"].forEach(function (ev) { document.addEventListener(ev, function (e) { if (S && S.mk && S.mk.run && !S.mk.done && $("#mt")) { e.preventDefault(); toast("🚫 Сорилын үеэр хуулах, буулгах боломжгүй.", 1); } }, true); });

  /* ---------- чиглүүлэгч ---------- */
  var route = function () {
    if (!ME) return;
    var h = decodeURIComponent(location.hash.slice(1)), a = h.split("/");
    if (a[0] === "o_day" && OD.length) { a[0] = "o_" + OD[todayIdx()].id; }
    var u = UNIT[a[0]];
    if (MK && S.mk.run && !S.mk.done && a[0] !== "o_M") { location.hash = "#o_M"; return; }
    if (!u) hub();
    else if (u.kind === "topic") { if (U !== u) topicView(a[1]); else if (a[1] && D.cats[a[1]] && (!TP || TP.c !== a[1])) startTopic(a[1]); }
    else if (u.kind === "mock") mockView();
    else if (U !== u) unitView(u, a[1]); else if (a[1]) { var e = document.getElementById(a[1]); if (e) e.scrollIntoView({ block: "start", behavior: "smooth" }); }
    if (LV) setTimeout(function () { liveApply(LV); }, 50);
  };
  addEventListener("hashchange", route);
  app.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("chk") && b.dataset.t) check(b.dataset.t);
    else if (b.id === "osend") sendUnit();
    else if (b.dataset.dv) { try { localStorage.setItem("gzo-div", b.dataset.dv); } catch (e) {} setDiv(b.dataset.dv); hub(); }
    else if (b.dataset.c && b.classList.contains("cat")) { if (!(LV && LV.on && LV.mode !== "free" && LV.lid === "o_topic")) startTopic(b.dataset.c); }
    else if (b.id === "tqc") checkQ();
    else if (b.id === "tqn") nextQ();
    else if (b.id === "mgo") mockStart();
    else if (b.id === "msub") { var R = S.mk.run, n = 0; R.q.forEach(function (_, i) { if ((R.a[i] || []).some(function (y) { return !empty(y); })) n++; }); if (n / R.q.length < 0.5 && !confirm("Та " + n + "/" + R.q.length + " асуултад л хариулсан байна. Илгээх үү?")) return; if (confirm("Сорилоо дуусгаж илгээх үү? Дахин засах боломжгүй.")) mockSubmit(""); }
    else if (b.closest(".grid") && !b.disabled) { b.classList.toggle("on"); if (U && U.kind === "case") keep(U.tasks.filter(function (t) { return t.id === b.closest(".task").dataset.t; })[0]); }
  });
  app.addEventListener("change", function (e) { var s = e.target.closest(".task"); if (s && U && U.tasks) keep(U.tasks.filter(function (t) { return t.id === s.dataset.t; })[0]); });
  var kT = 0;
  app.addEventListener("input", function (e) { var s = e.target.closest(".task"); if (!s || !U || !U.tasks) return; clearTimeout(kT); kT = setTimeout(function () { keep(U.tasks.filter(function (t) { return t.id === s.dataset.t; })[0]); }, 600); });

  /* ---------- багшийн удирдлага ---------- */
  var secName = function (lid, sec) { var u = UNIT[lid]; if (!u) return sec; if (u.kind === "topic") return D.cats[sec] || sec; var t = (u.tasks || []).filter(function (x) { return x.id === sec; })[0]; return t ? t.title : sec; };
  var curSec = function () {
    if (!U) return "Нүүр";
    if (U.kind === "topic") return TP ? D.cats[TP.c] : "Ангилал сонгож байна";
    if (U.kind === "mock") return S.mk.run && !S.mk.done ? "Сорил өгч байна" : "Сорилын нүүр";
    var best = null; $$("section.task").forEach(function (s) { if (s.getBoundingClientRect().top < innerHeight * 0.4) best = s; });
    return best ? secName(U.id, best.dataset.t) : secName(U.id, U.tasks[0].id);
  };
  var fsBase = function () { return "https://firestore.googleapis.com/v1/projects/" + ((window.GZFB_CONFIG || {}).projectId || "") + "/databases/(default)/documents"; };
  var pgLast = "", pgAt = 0;
  var progPut = function () {
    try {
      if (!ME || /^[GT]/.test(ME.id) || !LV || !LV.on || !window.GZFB || !GZFB.state || !GZFB.state.sid || !GZFB.state.user) return;
      var pct = 0, ex = [], wt = {}, sk = {};
      if (U && U.kind === "case" || U && U.kind === "cmd") {
        var st = US(U.id); pct = tally().pct;
        U.tasks.forEach(function (t) { var ps = (t.parts || []).filter(function (p) { return p.t !== "chart"; }); if (ps.length && (t.parts || []).every(function (p, k) { return p.t === "chart" || st.r[t.id + "." + k] != null; })) ex.push(t.title); (t.parts || []).forEach(function (p, k) { var v = st.a[t.id + "." + k]; if (p.t === "open" && v && String(v).trim()) wt[t.title + " · " + p.cmd] = String(v).slice(0, 600); }); });
      } else if (U && U.kind === "topic" && TP) { pct = Math.round(TP.i / TP.n * 100); ex = TP.log.map(function (l) { return l[1] + "%"; }); }
      else if (U && U.kind === "mock" && S.mk.run) { var R = S.mk.run, n = 0; R.q.forEach(function (_, i) { if ((R.a[i] || []).some(function (y) { return !empty(y); })) n++; }); pct = Math.round(n / R.q.length * 100); }
      Object.keys(S.sk).forEach(function (k) { sk[k] = S.sk[k]; });
      var o = { cls: ME.cls, no: ME.no, name: ME.name || "", lid: U ? U.id : "o_hub", title: "🏅 " + (U ? U.title : "Олимпиадын бэлтгэл"), sec: curSec(), pct: pct, seen: 0, ex: ex, sk: sk, wt: wt, idle: Math.round((Date.now() - lastAct) / 1000), lv: S.mk.run ? S.mk.run.lv || 0 : 0 };
      var js = JSON.stringify(o);
      if (js === pgLast && Date.now() - pgAt < 6e4) return;
      pgLast = js; pgAt = Date.now();
      GZFB.state.user.getIdToken().then(function (tk) {
        return fetch(fsBase() + "/prog/" + encodeURIComponent(GZFB.state.sid), { method: "PATCH", headers: { Authorization: "Bearer " + tk, "Content-Type": "application/json" }, body: JSON.stringify({ fields: { cls: { stringValue: ME.cls }, t: { integerValue: String(Date.now()) }, j: { stringValue: js.slice(0, 9e3) } } }) });
      }).catch(function () {});
    } catch (e) {}
  };
  setInterval(progPut, 2e4);
  var showEx = function (d) {
    var old = $("#gzlvx"); if (old) old.remove();
    if (!d || !d.on || !d.show) return;
    var x = document.createElement("div"); x.id = "gzlvx";
    x.innerHTML = '<div class="exb"><div class="exh">⭐ ' + esc(d.show.title || "Жишээ ажил") + '</div><p class="mut">Багш жишээ болгон үзүүлж байна. Анхааралтай хараарай.</p>' + (d.show.items || []).map(function (r) { return '<div class="exi"><b>' + esc(r[0]) + "</b><div>" + esc(r[1]) + "</div></div>"; }).join("") + "</div>";
    document.body.appendChild(x);
  };
  var lvLast = "";
  var liveApply = function (d) {
    if (d && d.lid === "o_day" && OD.length) d = Object.assign({}, d, { lid: "o_" + OD[todayIdx()].id, sec: "t" });
    LV = d;
    try { showEx(d); } catch (e) {}
    ["gzlvb", "gzlvp"].forEach(function (i) { var e = document.getElementById(i); if (e) e.remove(); });
    clearTimeout(window.__gzBack);
    window.__gzStay = !!(d && d.on && d.mode !== "free");
    $$("section.task,.cat").forEach(function (x) { x.inert = false; x.classList.remove("lk"); });
    if (!d || !d.on) { lvLast = ""; return; }
    setTimeout(progPut, 1500);
    var ban = function (h, bg) { var b = document.createElement("div"); b.id = "gzlvb"; b.style.background = bg; b.innerHTML = h; document.body.insertBefore(b, document.body.firstChild); };
    if (d.pause) { var p = document.createElement("div"); p.id = "gzlvp"; p.innerHTML = '<div><div style="font-size:80px">👀</div>Багш руу хараарай<div class="s">Багш тайлбарлаж байна. Удахгүй үргэлжилнэ.</div></div>'; document.body.appendChild(p); }
    if (!/^o_/.test(d.lid || "")) {
      var t2 = d.lid; try { t2 = "№" + d.lid.split("_")[1] + " · " + GZ.title(d.lid); } catch (e) {}
      ban("👩‍🏫 Багш одоо «" + esc(t2) + "» хичээлийг удирдаж байна → <a href=\"l/" + esc(d.lid) + '.html" id="gzlvgo">Нэгдэх</a>', "#1b7a8c");
      $("#gzlvgo").onclick = function () { window.__gzStay = false; try { sessionStorage.setItem("gz-live-ok-" + d.lid, "1"); } catch (e) {} };
      if (d.mode !== "free") { try { sessionStorage.setItem("gz-live-ok-" + d.lid, "1"); } catch (e) {} window.__gzBack = setTimeout(function () { window.__gzStay = false; location.replace("l/" + d.lid + ".html"); }, 1000); }
      return;
    }
    var tu = UNIT[d.lid];
    if (!tu) return;
    if (d.mode === "free") { ban("👩‍🏫 Багшийн удирдлагатай олимпиадын хичээл · одоо <b>чөлөөтэй</b> ажиллана", "#2e7d32"); if (!U || U.id !== d.lid) ban("👩‍🏫 Багш «" + esc(tu.title) + '» хэсгийг нээсэн → <a href="#' + d.lid + '">Нэгдэх</a>', "#1b7a8c"); return; }
    if (!U || U.id !== d.lid) { if (!(S.mk.run && !S.mk.done)) { location.hash = "#" + d.lid + (d.sec ? "/" + d.sec : ""); return; } }
    ban("👩‍🏫 Багш удирдаж байна · " + esc(tu.title) + " · одоо: <b>" + esc(secName(d.lid, d.sec)) + "</b>", "#1b7a8c");
    if (tu.kind === "topic") {
      $$(".cat").forEach(function (b) { if (b.dataset.c !== d.sec) { b.inert = true; b.classList.add("lk"); } });
      if (D.cats[d.sec] && (!TP || TP.c !== d.sec)) startTopic(d.sec);
    } else if (tu.kind !== "mock") {
      var ord = tu.tasks.map(function (t) { return t.id; }), ci = Math.max(0, ord.indexOf(d.sec));
      $$("section.task").forEach(function (s) { if (ord.indexOf(s.dataset.t) > ci) { s.inert = true; s.classList.add("lk"); } });
    }
    var key = d.lid + "|" + d.sec;
    if (key !== lvLast) { lvLast = key; var tg = document.getElementById(d.sec); if (tg && tu.kind !== "topic") setTimeout(function () { tg.scrollIntoView({ behavior: "smooth", block: "start" }); }, 150); }
  };
  /* хичээлээс гарахгүй байх хамгаалалт */
  (function () {
    var say = function () { var d = $("#gzstay"); if (!d) { d = document.createElement("div"); d.id = "gzstay"; document.body.appendChild(d); } d.textContent = "🔒 Багшийн удирдлагатай хичээлийн үеэр гарах боломжгүй."; clearTimeout(d._t); d._t = setTimeout(function () { d.remove(); }, 2500); };
    document.addEventListener("click", function (e) {
      if (!window.__gzStay) return;
      var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
      var h = a.getAttribute("href") || "";
      if (h.charAt(0) === "#") { var id = h.slice(1).split("/")[0]; if (LV && LV.lid && id !== LV.lid && !(id === "" && false)) { e.preventDefault(); say(); } return; }
      if (a.id === "gzlvgo") return;
      e.preventDefault(); e.stopPropagation(); say();
    }, true);
    try { history.pushState({ gzStay: 1 }, "", location.href); } catch (e) {}
    addEventListener("popstate", function () { if (!window.__gzStay) return; try { history.pushState({ gzStay: 1 }, "", location.href); } catch (e) {} say(); });
    addEventListener("beforeunload", function (e) { if (window.__gzStay || (S && S.mk && S.mk.run && !S.mk.done)) { e.preventDefault(); e.returnValue = ""; } });
  })();
  var gzLive = function () {
    if (!window.GZFB || !GZFB.on || !GZFB.watchLive || /^[GT]/.test(ME.id) || !ME.cls) return;
    var n = 0;
    var w = function () { if (!(GZFB.state && GZFB.state.sid)) { if (n++ < 40) setTimeout(w, 1500); return; } GZFB.watchLive(ME.cls, liveApply); };
    w();
  };

  /* ---------- нэвтрэх зөвшөөрөл (багшид хүсэлт) ---------- */
  var gate = function (s, enter) {
    var KQ = "gzo-req-" + s.id, polling = 0;
    var view = function (h) { app.innerHTML = '<header class="hd"><a href="index.html" class="back">← Нүүр</a><h1>🏅 Олимпиадын бэлтгэл</h1><p>Сонгон олимпиадын бэлтгэл · ' + esc(s.cls) + " №" + esc(s.no) + "</p></header>" + '<section class="gate">' + h + "</section>"; };
    var check = function (first) {
      if (!window.GZN) { view("<p>Ачааллаж чадсангүй. Хуудсаа дахин ачаална уу.</p>"); return; }
      GZN.olymp().then(function (o) {
        if (o.ok[s.id]) { clearInterval(polling); if (!first) toast("🎉 Багш таныг зөвшөөрлөө!"); return enter(); }
        var req = 0; try { req = +localStorage.getItem(KQ) || 0; } catch (e) {}
        if (o.no[s.id] && o.no[s.id] >= req && req) { view('<div style="font-size:54px">🙅</div><h2>Хүсэлтийг багш одоогоор зөвшөөрөөгүй байна</h2><p>Багштайгаа ярилцаад дахин хүсэлт илгээж болно.</p><textarea id="orq" rows="3" placeholder="Яагаад оролцохыг хүсэж байна вэ? (заавал биш)"></textarea><div class="row" style="justify-content:center"><button id="orb" class="rdy">📨 Дахин хүсэлт илгээх</button></div>'); return; }
        if (req) { view('<div style="font-size:54px">⏳</div><h2>Хүсэлт илгээгдсэн</h2><p>Багш зөвшөөрөхийг хүлээж байна. Зөвшөөрөгдмөгц энэ хуудас автоматаар нээгдэнэ.</p><p class="mut">Илгээсэн: ' + new Date(req).toLocaleString("mn-MN") + "</p>"); if (!polling) polling = setInterval(function () { check(false); }, 20000); return; }
        view('<div style="font-size:54px">🏅</div><h2>Олимпиадын бэлтгэлд нэгдэх үү?</h2><p>Энэ хэсэгт <b>багшийн зөвшөөрлөөр</b> орно. Хүсэлтээ илгээгээрэй.</p><textarea id="orq" rows="3" placeholder="Яагаад оролцохыг хүсэж байна вэ? (заавал биш)"></textarea><div class="row" style="justify-content:center"><button id="orb" class="rdy">📨 Багшид хүсэлт илгээх</button></div>');
      }, function () { view('<p>Багшийн зөвшөөрлийг шалгаж чадсангүй. Интернэтээ шалгаад хуудсаа дахин ачаална уу.</p><div class="row" style="justify-content:center"><button onclick="location.reload()">↻ Дахин ачаалах</button></div>'); });
    };
    app.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest("#orb")) return;
      var t = ($("#orq") || {}).value || "";
      ME = s; e.target.disabled = true;
      send("Олимпиадын хүсэлт", "Олимпиадын бэлтгэлд нэгдэх", s.cls + " №" + s.no, t.trim()).then(function (ok) {
        if (ok) { try { localStorage.setItem(KQ, String(Date.now())); } catch (e2) {} check(true); } else e.target.disabled = false;
      });
    });
    view('<p class="mut">Багшийн зөвшөөрлийг шалгаж байна…</p>');
    check(true);
  };

  /* ---------- эхлэл ---------- */
  var start = function () {
    if (typeof GZ === "undefined" || !GZ.cur) { app.innerHTML = '<section><p>Ачааллаж чадсангүй. Хуудсаа дахин ачаална уу.</p></section>'; return; }
    GZ.cur().then(function (s) {
      if (!s) { app.innerHTML = '<section class="gate"><h2>🏅 Олимпиадын бэлтгэл</h2><p>Эхлээд нэвтэрнэ үү (QR карт эсвэл регистр).</p><a class="btn" href="index.html">Нэвтрэх →</a></section>'; return; }
      ME = s;
      var teacher = /^T/.test(s.id);
      var g = +(s.g || String(s.cls || "").replace(/\D/g, "")) || 0, dv = g && g <= 9 ? "mid" : "high";
      if (teacher) { try { dv = localStorage.getItem("gzo-div") || "high"; } catch (e) {} }
      setDiv(dv);
      var enter = function () { load(); route(); gzLive(); if (teacher) toast("👩‍🏫 Багшийн горим: туршиж үзэх боломжтой, илгээгдэхгүй."); };
      if (teacher) return enter();
      gate(s, enter);
    });
  };
  window.GZOL = { route: route, liveApply: liveApply, leave: function () { leave(); }, state: function () { return S; } };
  start();
})();
