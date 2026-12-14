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
      try { document.dispatchEvent(new Event("gz-name")); } catch (e) {}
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

  /* ---------- Дээд хэсэгт сурагчийн нэр (шалгалт шиг тод) ---------- */
  var bar = function () {
    if (typeof GZ === "undefined" || !GZ.cur || /teacher\.html|qr\.html/.test(location.pathname)) return;
    GZ.cur().then(function (s) {
      if (!s || !s.id) return;
      var b = document.getElementById("gzme");
      if (!b) {
        b = document.createElement("div"); b.id = "gzme";
        b.style.cssText = "display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;background:#0e2a47;color:#fff;font:700 18px/1.3 system-ui,sans-serif;padding:9px 14px;position:relative;z-index:150";
        document.body.insertBefore(b, document.body.firstChild);
      }
      var up = "../".repeat(Math.max(0, location.pathname.split("/").length - (location.pathname.indexOf("/l/") >= 0 ? 3 : 2)));
      var draw = function (n) {
        var t = /^T/.test(s.id) ? "👩‍🏫 Багш (туршилт)" : /^G/.test(s.id) ? "👤 Зочин" : "👤 " + esc(n || "Нэрээ баталгаажуулаагүй");
        b.innerHTML = '<span style="font-size:20px">' + t + '</span><span style="background:#ffd84a;color:#17324a;border-radius:999px;padding:2px 12px;font-size:16px">' + esc(s.cls || "") + (s.no ? " · №" + esc(s.no) : "") + '</span><a href="#" id="gzmex" style="color:#9fd3ff;font:400 14px system-ui,sans-serif">Би биш → гарах</a>';
        document.getElementById("gzmex").onclick = function (e) { e.preventDefault(); if (window.__gzStay) return; if (!confirm("Гараад өөрийн бүртгэлээр дахин нэвтрэх үү?")) return; try { GZ.logout(); } catch (x) {} try { window.GZFB && GZFB.logout && GZFB.logout(); } catch (x) {} location.href = (location.pathname.indexOf("/l/") >= 0 ? "../" : "") + "index.html"; };
        try { if (n && !/^[GT]/.test(s.id) && document.title.indexOf(n) < 0) document.title = n + " · " + document.title; } catch (x) {}
      };
      draw(s.name);
      if (!s.name && !/^[GT]/.test(s.id)) nameOf(s.id).then(function (n) { if (n) draw(n); });
    });
  };
  setTimeout(bar, 300);
  var barN = 0, barT = setInterval(function () { if (document.getElementById("gzme") || barN++ > 150) { if (document.getElementById("gzme")) clearInterval(barT); return; } bar(); }, 2000);
  document.addEventListener("gz-name", function () { setTimeout(bar, 50); });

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
      '<input type="file" id="nmf" accept=".json,application/json"> <button id="nmgo" class="olx">📥 Оруулах</button> <button id="olall" class="olx">⭐ Сонгон бүлгийнхнийг бүгдийг зөвшөөрөх</button><p id="nmmsg" style="font-weight:700;margin:6px 0 0"></p></details>' +
      '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">📧 Имэйлээр нэвтрэлт бэлтгэх (eClass)</summary>' +
      '<ol style="font-size:14px;margin:6px 0;padding-left:20px"><li>eClass → <b>Сурагчдын жагсаалт</b> → Анги: 7-р анги, Бүлэг: <b>Бүх бүлэг</b> → <b>Шүүх</b>.</li><li>Хүснэгтийг бүхэлд нь сонгож (<b>Ctrl+A</b>) хуулаад (<b>Ctrl+C</b>) доорх талбарт буулгана (<b>Ctrl+V</b>).</li><li>8, 9, 10, 11, 12-р ангид мөн давтаж, нэг талбарт дараалуулан буулгана.</li><li>«⚙️ Тооцоолох» → «💾 Файл татах» дараад тэр файлыг Claude-д илгээнэ.</li></ol>' +
      '<p style="font-size:13px;color:#2e7d32;margin:4px 0">🔒 Регистр, имэйл таны компьютерээс гарахгүй. Файлд зөвхөн буцааж задлах боломжгүй шифр орно. Сурагчдын нэрс Firebase-д шууд хадгалагдана.</p>' +
      '<textarea id="emt" rows="6" style="width:100%;font:13px monospace" placeholder="eClass-ийн сурагчдын жагсаалтыг энд буулгана…"></textarea><div style="margin-top:6px"><button id="emgo" class="olx ok">⚙️ Тооцоолох</button> <button id="emdl" class="olx" disabled>💾 Файл татах</button></div><div id="emmsg" style="font-size:14px;margin-top:6px"></div><p style="margin:10px 0 0;padding-top:8px;border-top:1px dashed #ccc;font-size:14px">✅ 2026.12.14-нд Claude eClass-аас 7–12-р ангийн жагсаалтыг аль хэдийн оруулсан. 12-р ангийн шинэ сурагчдыг системд бүртгэхийн тулд энэ товчийг <b>нэг удаа</b> дарна уу: <button id="emseed" class="olx ok">🆕 Шинэ сурагчдыг бүртгэх</button> <span id="emsd"></span></p></details>';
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
      else if (b.id === "emgo") { emRun(); }
      else if (b.id === "emdl") { emSave(); }
      else if (b.id === "emseed") { $("emsd").textContent = "⏳"; fetch("roster_seed.json?t=" + Date.now()).then(function (r) { return r.json(); }).then(function (R) { var o = {}; Object.keys(R).forEach(function (k) { if (R[k].h === "-") o[k] = R[k]; }); return GZFB.seedRoster(o); }).then(function (n) { $("emsd").textContent = "✓ " + n + " сурагч бүртгэгдлээ."; }).catch(function (e) { $("emsd").textContent = "Алдаа: " + (e.code || e.message); }); }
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
    var EMR = null;
    var emRun = function () {
      var t = $("emt").value || "", out = $("emmsg");
      var re = /(\d{1,2})-р анги\s+(\d{1,2}[а-яөүё])\s+([А-ЯӨҮЁ]{2}\s?\d{8})\s+(?:([A-Za-z0-9._%+-]+@medle\.mn))?/gi, rows = [], m;
      var nmre = /([А-ЯӨҮЁ][А-ЯӨҮЁа-яөүё-]+)[ \t]+([А-ЯӨҮЁ][А-ЯӨҮЁа-яөүё-]+)[ \t]+Овог:/g;
      while ((m = re.exec(t))) {
        var back = t.slice(Math.max(0, m.index - 900), m.index), nm = null, k;
        nmre.lastIndex = 0; while ((k = nmre.exec(back))) nm = k;
        rows.push({ cls: m[2].toLowerCase(), reg: m[3].replace(/\s/g, ""), em: (m[4] || "").toLowerCase(), name: nm ? nm[2][0] + "." + nm[1] : "" });
      }
      if (!rows.length) { out.innerHTML = "⚠️ Мөр олдсонгүй. eClass-ийн «Сурагчдын жагсаалт» хүснэгтийг бүхэлд нь хуулж буулгана уу."; return; }
      $("emgo").disabled = true; out.textContent = "⏳ " + rows.length + " сурагч тооцоолж байна… (1–3 минут)";
      var R = { em: {}, add: {}, ab: {}, nm: {}, stat: {}, noem: 0, bad: 0 }, next = {}, i = 0;
      var ymdOf = function (reg) { var d = reg.slice(2), y = +d.slice(0, 2), mo = +d.slice(2, 4), dd = d.slice(4, 6); var cen = mo > 20 ? 2000 : 1900; if (mo > 20) mo -= 20; return String(cen + y) + String(mo).padStart(2, "0") + dd; };
      var step = function () {
        if (i >= rows.length) return finish();
        var r = rows[i++], st = R.stat[r.cls] = R.stat[r.cls] || { ok: 0, add: 0, noem: 0 };
        GZ.regInfo(r.cls, r.reg).then(function (inf) {
          if (inf.err) { R.bad++; return; }
          var no = inf.no;
          if (no == null) {
            if (next[r.cls] == null) { var mx = 0; for (var q = 1; q < 80; q++) if ((window.GZ && GZ.clsN && GZ.clsN(r.cls) >= q)) mx = q; next[r.cls] = mx; }
            no = ++next[r.cls]; R.add[r.cls] = R.add[r.cls] || {}; R.add[r.cls][inf.lk] = no; R.ab[r.cls + "-" + no] = inf.hb; st.add++;
          } else st.ok++;
          var sid = r.cls + "-" + no;
          if (r.name) R.nm[sid] = r.name;
          if (!r.em) { R.noem++; st.noem++; return; }
          return GZ.emSeal(r.em, ymdOf(r.reg), inf.tok).then(function (x) { R.em[x[0]] = [sid, x[1], x[2]]; });
        }).catch(function () { R.bad++; }).then(function () { if (i % 10 === 0) out.textContent = "⏳ " + i + "/" + rows.length + "…"; setTimeout(step, 0); });
      };
      var finish = function () {
        EMR = R;
        var by = {}; Object.keys(R.nm).forEach(function (sid) { var c = sid.replace(/-\d+$/, ""), n = +sid.split("-").pop(); (by[c] = by[c] || [])[n - 1] = R.nm[sid]; });
        var ks = Object.keys(by);
        ks.reduce(function (p, c) { return p.then(function () { return names(c).then(function (old) { var a = []; var L = Math.max(old.length, by[c].length); for (var j = 0; j < L; j++) a[j] = by[c][j] || old[j] || ""; delete NC[c]; return put("names_" + c, { n: a, t: Date.now() }); }); }); }, Promise.resolve())
          .then(function () { return Object.keys(R.ab).length && GZFB.seedRoster ? GZFB.seedRoster(Object.keys(R.ab).reduce(function (o, sid) { o[sid] = { h: "-", cls: sid.replace(/-\d+$/, ""), hb: R.ab[sid] }; return o; }, {})) : 0; })
          .catch(function (e) { out.insertAdjacentHTML("beforeend", "<br>⚠️ Нэр/жагсаалт хадгалахад: " + esc(e.message || e)); })
          .then(function () {
            out.innerHTML = "✓ <b>" + Object.keys(R.em).length + "</b> сурагчийн имэйл нэвтрэлт бэлэн. " + (R.noem ? R.noem + " сурагч имэйлгүй. " : "") + (R.bad ? R.bad + " мөр алдаатай. " : "") + "<br>" + Object.keys(R.stat).sort(function (a, b2) { return parseInt(a) - parseInt(b2) || a.localeCompare(b2); }).map(function (c) { var x = R.stat[c]; return c + ": " + x.ok + (x.add ? " + шинэ " + x.add : "") + (x.noem ? " (имэйлгүй " + x.noem + ")" : ""); }).join(" · ") + "<br>Нэрс Firebase-д хадгалагдлаа. Одоо «💾 Файл татах» дарж, файлаа Claude-д илгээнэ үү.";
            $("emdl").disabled = false; $("emgo").disabled = false;
          });
      };
      step();
    };
    var emSave = function () {
      if (!EMR) return;
      var blob = new Blob([JSON.stringify({ v: 1, em: EMR.em, add: EMR.add, ab: EMR.ab, t: Date.now() })], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "gz_email_login.json"; document.body.appendChild(a); a.click(); a.remove();
    };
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
