/* Сурагчдын нэрс (eClass-аас) ба олимпиадын хүсэлт.
   Нэрс нийтийн файлд БИШ, Firebase-ийн config/names_<анги> баримтад хадгалагдана (зөвхөн нэвтэрсэн хэрэглэгч уншина, багш бичнэ).
   config/olymp = { ok: {sid: ts}, no: {sid: ts} } — олимпиадын хэсэгт орох зөвшөөрөл. */
(function () {
  "use strict";
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var base = function () { return "https://firestore.googleapis.com/v1/projects/" + ((window.GZFB_CONFIG || {}).projectId || "") + "/databases/(default)/documents/"; };
  var ready = function () {
    return new Promise(function (res, rej) {
      var n = 0;
      (function w() { if (window.GZFB && GZFB.state && GZFB.state.user) return res(GZFB.state.user); if (n++ > 40) return rej(new Error("Нэвтрэлт хүлээгдэж байна")); setTimeout(w, 700); })();
    });
  };
  var dec = function (v) {
    if (!v) return null;
    if ("stringValue" in v) return v.stringValue;
    if ("integerValue" in v) return +v.integerValue;
    if ("booleanValue" in v) return v.booleanValue;
    if ("arrayValue" in v) return (v.arrayValue.values || []).map(dec);
    if ("mapValue" in v) { var o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach(function (k) { o[k] = dec(f[k]); }); return o; }
    return null;
  };
  var enc = function (x) {
    if (Array.isArray(x)) return { arrayValue: { values: x.map(enc) } };
    if (typeof x === "number") return { integerValue: String(Math.round(x)) };
    if (typeof x === "boolean") return { booleanValue: x };
    if (x && typeof x === "object") { var f = {}; Object.keys(x).forEach(function (k) { f[k] = enc(x[k]); }); return { mapValue: { fields: f } }; }
    return { stringValue: String(x == null ? "" : x) };
  };
  var get = function (id) {
    return ready().then(function (u) { return u.getIdToken(); }).then(function (tk) { return fetch(base() + "config/" + encodeURIComponent(id), { headers: { Authorization: "Bearer " + tk } }); })
      .then(function (r) { if (r.status === 404) return {}; if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) { var o = {}, f = (j && j.fields) || {}; Object.keys(f).forEach(function (k) { o[k] = dec(f[k]); }); return o; });
  };
  var put = function (id, obj) {
    return ready().then(function (u) { return u.getIdToken(); }).then(function (tk) {
      var f = {}; Object.keys(obj).forEach(function (k) { f[k] = enc(obj[k]); });
      return fetch(base() + "config/" + encodeURIComponent(id), { method: "PATCH", headers: { Authorization: "Bearer " + tk, "Content-Type": "application/json" }, body: JSON.stringify({ fields: f }) });
    }).then(function (r) { if (!r.ok) throw new Error("Хадгалж чадсангүй (HTTP " + r.status + ")"); return true; });
  };
  var NC = {};
  var names = function (cls) { if (!NC[cls]) NC[cls] = get("names_" + cls).then(function (o) { return o.n || []; }, function () { delete NC[cls]; return []; }); return NC[cls]; };
  var nameOf = function (sid) { var m = /^(.+)-(\d+)$/.exec(sid || ""); if (!m) return Promise.resolve(""); return names(m[1]).then(function (a) { return a[+m[2] - 1] || ""; }); };
  var olymp = function () { return get("olymp").then(function (o) { o.ok = o.ok || {}; o.no = o.no || {}; return o; }); };
  window.GZN = { names: names, nameOf: nameOf, olymp: olymp, put: put, get: get };

  /* ---------- Сурагч: нэрээ баталгаажуулах ---------- */
  var askName = function (s, list) {
    var mine = list[s.no - 1] || "";
    var d = document.createElement("div");
    d.id = "gznm";
    d.style.cssText = "position:fixed;inset:0;z-index:9900;background:rgba(14,30,45,.65);display:flex;align-items:center;justify-content:center;padding:16px;font:16px/1.5 system-ui,sans-serif";
    var box = function (h) { d.innerHTML = '<div style="background:#fff;color:#17324a;max-width:440px;width:100%;max-height:86vh;overflow:auto;border-radius:16px;padding:18px 20px">' + h + "</div>"; };
    var pick = function () {
      box('<h3 style="margin:0 0 8px">Өөрийн нэрээ сонгоно уу</h3><p style="margin:0 0 8px;color:#5b7180;font-size:14px">' + esc(s.cls) + " ангийн жагсаалт. Нэрээ олохгүй бол багшдаа хэлээрэй.</p>" + list.map(function (n, i) { return '<button data-i="' + i + '" style="display:block;width:100%;text-align:left;margin:4px 0;padding:9px 12px;border:1px solid #c9d3da;border-radius:10px;background:#f6f9fa;font:inherit;cursor:pointer">' + (i + 1) + ". " + esc(n) + "</button>"; }).join("") + '<button data-x="1" style="margin-top:8px;padding:8px 14px;border:0;border-radius:10px;background:#e3ebf0;font:inherit;cursor:pointer">Дараа</button>');
    };
    var done = function (n, wrong) {
      try { GZ.setName(n); } catch (e) {}
      try { localStorage.setItem("gz-nmok-" + s.id, "1"); } catch (e) {}
      if (wrong && window.GZFB && GZFB.send) GZFB.send({ id: s.id, name: n, type: "Нэр засвар", item: "Журналын дугаар таарахгүй", res: s.cls + " №" + s.no + " → жагсаалтад №" + (list.indexOf(n) + 1), code: "", open: "Сайтад №" + s.no + " (" + (mine || "—") + ") гэж бүртгэлтэй, сурагч өөрийгөө «" + n + "» гэж сонгосон." }).catch(function () {});
      d.remove();
      var h = document.querySelector("#who,.who"); if (h && n) try { h.textContent = h.textContent; } catch (e) {}
    };
    d.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.y) done(mine, false);
      else if (b.dataset.n) pick();
      else if (b.dataset.x) { try { sessionStorage.setItem("gz-nmlater", "1"); } catch (e2) {} d.remove(); }
      else if (b.dataset.i != null) done(list[+b.dataset.i], +b.dataset.i !== s.no - 1);
    });
    if (mine) box('<div style="font-size:42px;text-align:center">👋</div><h3 style="margin:4px 0 8px;text-align:center">Та <b>' + esc(mine) + "</b> мөн үү?</h3><p style=\"text-align:center;color:#5b7180;margin:0 0 12px\">" + esc(s.cls) + " анги · журналын №" + esc(s.no) + '</p><div style="display:flex;gap:8px;justify-content:center"><button data-y="1" style="padding:10px 18px;border:0;border-radius:10px;background:#1b7a8c;color:#fff;font:inherit;font-weight:700;cursor:pointer">✓ Тийм, би</button><button data-n="1" style="padding:10px 18px;border:0;border-radius:10px;background:#e3ebf0;font:inherit;font-weight:700;cursor:pointer">Үгүй</button></div>');
    else pick();
    document.body.appendChild(d);
  };
  var student = function () {
    if (typeof GZ === "undefined" || !GZ.cur || /teacher\.html|qr\.html/.test(location.pathname)) return;
    GZ.cur().then(function (s) {
      if (!s || !s.cls || !s.no || /^[GT]/.test(s.id)) return;
      try { if (localStorage.getItem("gz-nmok-" + s.id) || sessionStorage.getItem("gz-nmlater")) return; } catch (e) { return; }
      names(s.cls).then(function (list) { if (list.length && !document.getElementById("gznm")) askName(s, list); });
    });
  };
  setTimeout(student, 2500);

  /* ---------- Багш: нэрс оруулах, олимпиадын хүсэлт ---------- */
  var teacher = function () {
    if (!/teacher\.html/.test(location.pathname)) return;
    var box = document.createElement("section");
    box.id = "gzol";
    box.style.cssText = "max-width:1100px;margin:14px auto;background:#fff;border:2px solid #c8a23a;border-radius:16px;padding:14px 16px;font:15px/1.5 system-ui,sans-serif;color:#17324a";
    box.innerHTML = '<h2 style="margin:0 0 6px;font-size:20px">🏅 Олимпиадын хүсэлтүүд <span id="olc" style="font-weight:400;font-size:14px;color:#5b7180"></span></h2>' +
      '<p style="margin:0 0 8px;color:#5b7180;font-size:14px">Сурагч олимпиадын хэсэгт орохын тулд хүсэлт илгээнэ. Та зөвшөөрсний дараа л нэвтэрнэ. ⭐ — eClass-ийн сонгон бүлэгт бүртгэлтэй.</p>' +
      '<div id="olr"></div><details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">✓ Зөвшөөрөгдсөн сурагчид <span id="oln"></span></summary><div id="olk" style="margin-top:6px"></div></details>' +
      '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">👥 Сурагчдын нэрс (eClass) <span id="nmst" style="font-weight:400;color:#5b7180"></span></summary>' +
      '<p style="font-size:14px;color:#5b7180;margin:6px 0">Claude-ийн илгээсэн <b>names.json</b> файлыг сонгоод «Оруулах» дарна. Нэрс нийтийн сайтад биш, Firebase-д хадгалагдана. Сурагч нүүр хуудсандаа «Та … мөн үү?» гэж нэрээ нэг удаа баталгаажуулна.</p>' +
      '<input type="file" id="nmf" accept=".json,application/json"> <button id="nmgo" class="olx">📥 Оруулах</button> <button id="olall" class="olx">⭐ Сонгон бүлгийнхнийг бүгдийг зөвшөөрөх</button><p id="nmmsg" style="font-weight:700;margin:6px 0 0"></p></details>';
    var st = document.createElement("style");
    st.textContent = "#gzol .olx{font:inherit;font-weight:700;border:1px solid #c9d3da;border-radius:999px;padding:6px 12px;cursor:pointer;background:#eef3f6}#gzol .ok{background:#1b7a8c;color:#fff;border-color:#1b7a8c}#gzol .rq{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border:1px solid #e3ebf0;border-radius:12px;padding:8px 10px;margin:6px 0}";
    document.head.appendChild(st);
    var $ = function (i) { return document.getElementById(i); };
    var OL = { ok: {}, no: {} }, REQ = [], GRP = {};
    var label = function (sid) { return nameOf(sid).then(function (n) { return sid + (n ? " · " + n : ""); }); };
    var save = function () { return put("olymp", { ok: OL.ok, no: OL.no }).then(function () { draw(); }, function (e) { alert(e.message || e); }); };
    var draw = function () {
      var last = {};
      REQ.forEach(function (r) { if (!last[r.sid] || +r.ts > +last[r.sid].ts) last[r.sid] = r; });
      var pend = Object.keys(last).filter(function (sid) { var t = +last[sid].ts || 0; return !OL.ok[sid] && !(OL.no[sid] && OL.no[sid] >= t); }).map(function (k) { return last[k]; });
      $("olc").textContent = "(" + pend.length + " хүлээгдэж буй · " + Object.keys(OL.ok).length + " зөвшөөрсөн)";
      Promise.all(pend.map(function (r) { return label(r.sid).then(function (l) { return '<div class="rq"><b>' + esc(l) + "</b>" + (GRP[r.sid] ? " ⭐" : "") + ' <span style="color:#5b7180;font-size:13px">' + (r.ts ? new Date(+r.ts).toLocaleString("mn-MN") : "") + "</span>" + (r.open ? '<span style="flex-basis:100%;font-size:14px">💬 ' + esc(r.open) + "</span>" : "") + '<button class="olx ok" data-a="' + esc(r.sid) + '">✓ Зөвшөөрөх</button><button class="olx" data-d="' + esc(r.sid) + '">✗ Татгалзах</button></div>'; }); }))
        .then(function (a) { $("olr").innerHTML = a.join("") || '<p style="margin:0;color:#5b7180">Шинэ хүсэлт алга.</p>'; });
      var ks = Object.keys(OL.ok).sort();
      $("oln").textContent = "(" + ks.length + ")";
      Promise.all(ks.map(function (sid) { return label(sid).then(function (l) { return '<span style="display:inline-flex;gap:4px;align-items:center;margin:3px;padding:3px 8px;border-radius:999px;background:#eef7f0">' + esc(l) + (GRP[sid] ? " ⭐" : "") + ' <button class="olx" data-r="' + esc(sid) + '" style="padding:0 8px">✕</button></span>'; }); }))
        .then(function (a) { $("olk").innerHTML = a.join("") || '<span style="color:#5b7180">Одоогоор алга.</span>'; });
    };
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.a) { OL.ok[b.dataset.a] = Date.now(); delete OL.no[b.dataset.a]; save(); }
      else if (b.dataset.d) { OL.no[b.dataset.d] = Date.now(); save(); }
      else if (b.dataset.r) { if (confirm(b.dataset.r + " сурагчийн зөвшөөрлийг цуцлах уу?")) { delete OL.ok[b.dataset.r]; OL.no[b.dataset.r] = Date.now(); save(); } }
      else if (b.id === "olall") { var k = Object.keys(GRP); if (!k.length) { $("nmmsg").textContent = "Эхлээд names.json-оо оруулна уу."; return; } if (!confirm(k.length + " сонгон бүлгийн сурагчийг зөвшөөрөх үү?")) return; k.forEach(function (sid) { OL.ok[sid] = OL.ok[sid] || Date.now(); delete OL.no[sid]; }); save(); }
      else if (b.id === "nmgo") {
        var f = $("nmf").files[0]; if (!f) { $("nmmsg").textContent = "Файлаа сонгоно уу."; return; }
        f.text().then(function (t) {
          var J = JSON.parse(t), C = J.cls || {}, ks = Object.keys(C), grp = {};
          Object.keys(J.grp || {}).forEach(function (g) { (J.grp[g] || []).forEach(function (x) { if (x[1]) grp[x[0] + "-" + x[1]] = g; }); });
          $("nmmsg").textContent = "⏳ " + ks.length + " анги оруулж байна…";
          return ks.reduce(function (p, c) { return p.then(function () { return put("names_" + c, { n: C[c], t: Date.now() }); }); }, Promise.resolve())
            .then(function () { return put("names_grp", { m: grp, t: Date.now() }); })
            .then(function () { ks.forEach(function (c) { delete NC[c]; }); GRP = grp; $("nmmsg").textContent = "✓ " + ks.length + " анги, " + ks.reduce(function (s, c) { return s + C[c].length; }, 0) + " сурагчийн нэр орлоо."; $("nmst").textContent = "· оруулсан"; draw(); });
        }).catch(function (e2) { $("nmmsg").textContent = "⚠️ " + (e2.message || e2); });
      }
    });
    var init = function () {
      var anchor = document.getElementById("gzlive"), host = document.querySelector("main") || document.body;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling); else host.insertBefore(box, host.firstChild);
      get("names_grp").then(function (o) { GRP = o.m || {}; if (o.t) $("nmst").textContent = "· оруулсан " + new Date(o.t).toLocaleDateString("mn-MN"); draw(); }, function () {});
      olymp().then(function (o) { OL = o; draw(); }, function () {});
      GZFB.watchSubs(function (rows) { REQ = (rows || []).filter(function (r) { return /^Олимпиадын хүсэлт/.test(r.type || ""); }); draw(); });
      setInterval(function () { olymp().then(function (o) { OL = o; draw(); }, function () {}); }, 60000);
    };
    var n = 0;
    (function w() { if (window.GZFB && GZFB.on && GZFB.state && GZFB.state.teacher && GZFB.state.user) { setTimeout(init, 600); return; } if (n++ < 600) setTimeout(w, 1000); })();
  };
  teacher();
})();
