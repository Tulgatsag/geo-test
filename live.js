/* Багшийн удирдлагатай хичээл (Whalebook) — багшийн самбарын хэсэг.
   config/live_<анги> = { on, lid, sec, mode: "led"|"free", pause } */
(function () {
  "use strict";
  var SECS = [["start", "Эхлэх"], ["slides", "Слайд"], ["learn", "Судлах"], ["match", "Тааруулах"], ["quiz", "Сорил"], ["gzopt", "⭐ Нэмэлт"], ["end", "Дүгнэлт"]];
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var base = location.href.replace(/[^/]*$/, "");
  var OU = function () { return (window.GZO && GZO.units) || []; };
  var isO = function (lid) { return /^o_/.test(lid || ""); };
  var ou = function (lid) { return OU().filter(function (x) { return x.id === lid; })[0]; };
  var urlOf = function (lid, sec) { return isO(lid) ? base + "olymp.html#" + lid + (sec ? "/" + sec : "") : base + "l/" + lid + ".html" + (sec ? "#" + sec : ""); };
  var titleOf = function (lid) { if (isO(lid)) { var u = ou(lid); return u ? "🏅 " + u.title : lid; } try { return GZ.title ? GZ.title(lid) : lid; } catch (e) { return lid; } };
  var box = document.createElement("section");
  box.id = "gzlive";
  box.style.cssText = "max-width:1100px;margin:14px auto;background:#fff;border:2px solid #1b7a8c;border-radius:16px;padding:14px 16px;font:15px/1.5 system-ui,sans-serif;color:#17324a";
  box.hidden = true;
  box.innerHTML =
    '<h2 style="margin:0 0 6px;font-size:20px">🎛 Хичээл удирдах <span style="font-weight:400;font-size:14px;color:#5b7180">(Whalebook · 2–4-р улирал)</span></h2>' +
    '<p style="margin:0 0 8px;color:#5b7180;font-size:14px">Анги, хичээлээ сонгоод «Эхлүүлэх» дарна. Сурагчдын Whalebook дээр хичээл таны сонгосон хэсэг рүү автоматаар шилжиж, урагшлах хэсгүүд түгжигдэнэ.</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
    '<label>Анги <select id="lvc"></select></label>' +
    '<label>Хичээл <select id="lvl" style="max-width:420px"></select></label>' +
    '<label style="font-size:14px"><input type="checkbox" id="lva"> бүх хичээл</label></div>' +
    '<div id="lvb" style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0"></div>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
    '<button id="lvgo" class="lvx" style="background:#1b7a8c;color:#fff">▶ Эхлүүлэх / шилжих</button>' +
    '<button id="lvp" class="lvx" style="background:#ffd84a">👀 Багш руу хар</button>' +
    '<button id="lvf" class="lvx">🔓 Чөлөөтэй ажиллуулах</button>' +
    '<button id="lvs" class="lvx" style="background:#fdecea;color:#b3261e">⏹ Дуусгах</button></div>' +
    '<p id="lvst" style="margin:10px 0 0;font-weight:700"></p>' +
    '<details id="lvgw" open style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">👀 Сурагчдын цонх <span id="lvgn" style="font-weight:400;color:#5b7180"></span></summary><p style="font-size:13px;color:#5b7180;margin:4px 0">Удирдлагатай хичээл эхэлсэн үед сурагч бүрийн явц 20 секунд тутам шинэчлэгдэнэ. Карт дээр дарж ажлыг нь харж, ангид жишээ болгон үзүүлнэ.</p><div id="lvg" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px"></div></details>' +
    '<div id="lvd" style="position:fixed;inset:0;z-index:9999;background:rgba(14,30,45,.6);display:none;align-items:center;justify-content:center;padding:16px"></div>' +
    '<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">🔗 Whale Class-д тавих холбоосууд</summary><p style="font-size:14px;color:#5b7180;margin:6px 0">Хичээл бүрийн холбоосыг хуулж Whale Class (Whalespace)-ийн даалгаварт тавина. Сурагч Whalebook дээрээ дарж нээнэ.</p><div id="lvk" style="max-height:260px;overflow:auto;font-size:14px"></div></details>';
  var st = document.createElement("style");
  st.textContent = "#gzlive .lvx,#gzlive #lvb button{font:inherit;font-weight:700;border:1px solid #c9d3da;border-radius:999px;padding:8px 14px;cursor:pointer;background:#eef3f6}#gzlive #lvb button.on{background:#1b7a8c;color:#fff;border-color:#1b7a8c}#gzlive select{font:inherit;padding:6px;border-radius:8px}";
  document.head.appendChild(st);
  var $ = function (i) { return document.getElementById(i); };
  var cur = null, sec = "start", unsub = null;
  var g = function () { return ($("lvc").value || "").replace(/\D/g, ""); };
  var lessons = function () {
    var rows = (GZ.LES[g()] || []);
    return rows.filter(function (r) { return $("lva").checked || (r[2] && r[2] >= "2026-11-01" && !/^9999/.test(r[2])); });
  };
  var secsOf = function (lid) { if (!isO(lid)) return SECS; var u = ou(lid); return u ? u.tasks.map(function (t) { return [t.id, u.kind === "topic" ? GZO.cats[t.id] : t.title]; }) : []; };
  var L0 = function () { return $("lvl").value; }, lastLid = "";
  var fill = function () {
    var term = function (r) { return !r[2] || /^9999/.test(r[2]) ? "Бусад" : r[2] < "2026-11-01" ? "1-р улирал" : r[2] < "2027-01-01" ? "2-р улирал" : "3–4-р улирал"; };
    var grp = {};
    lessons().forEach(function (r) { (grp[term(r)] = grp[term(r)] || []).push(r); });
    $("lvl").innerHTML = Object.keys(grp).map(function (k) { return '<optgroup label="' + k + '">' + grp[k].map(function (r) { return '<option value="g' + g() + "_" + r[0] + '">№' + r[0] + " · " + esc(r[1]) + (r[2] ? " (" + r[2].slice(5) + ")" : "") + "</option>"; }).join("") + "</optgroup>"; }).join("") +
      (+g() >= 10 && OU().length ? '<optgroup label="🏅 Олимпиадын бэлтгэл (10–12)">' + OU().map(function (u) { return '<option value="' + u.id + '">' + u.icon + " " + esc(u.title) + "</option>"; }).join("") + "</optgroup>" : "");
    $("lvk").innerHTML = lessons().map(function (r) {
      var u = base + "l/g" + g() + "_" + r[0] + ".html";
      return '<div style="display:flex;gap:6px;align-items:center;margin:3px 0"><button class="lvx" data-u="' + esc(u) + '" style="padding:3px 10px;font-size:13px">Хуулах</button><span>№' + r[0] + " · " + esc(r[1]) + "</span></div>";
    }).join("") + (+g() >= 10 ? OU().map(function (u) {
      var u2 = urlOf(u.id);
      return '<div style="display:flex;gap:6px;align-items:center;margin:3px 0"><button class="lvx" data-u="' + esc(u2) + '" style="padding:3px 10px;font-size:13px">Хуулах</button><span>🏅 ' + esc(u.title) + "</span></div>";
    }).join("") : "");
  };

  var SN = { start: "Эхлэх", slides: "Слайд", learn: "Судлах", match: "Тааруулах", quiz: "Сорил", end: "Дүгнэлт", facts: "Баримт", mapg: "Газрын зураг", lab: "Лаб", studio: "Дүрслэл", case: "Кейс", mathg: "Тоо бод", ai: "AI шалгагч", sim: "Үзүүлэн", tools: "Багаж", earth: "Earth", web: "Цахим", career: "Мэргэжил" };
  var EXN = { hook: "Таамаглал", build: "Мэдлэг бүтээх", match: "Тааруулах", quiz: "Сорил", concl: "Дүгнэлт", ai: "AI шалгагч", case: "Кейс" };
  var SKN = { build: "Мэдлэг бүтээх", convert: "Хүснэгт", chart: "График", read: "График унших", explain: "Дүрслэх", concl: "Дүгнэлт", map: "Газрын зураг", math: "Тоо", ai: "Алдаа илрүүлэх", quiz: "Сорил", frame: "Бүтэцтэй хариулт", web: "Цахим" };
  var WTN = { explain: "Графикийн дүрслэл", concl: "Дүгнэлт", web0: "Цахим судалгаа 1", web1: "Цахим судалгаа 2", news: "Мэдээ", earth: "Earth", ask: "Асуусан асуулт" };
  var fsBase = function () { return "https://firestore.googleapis.com/v1/projects/" + ((window.GZFB_CONFIG || {}).projectId || "") + "/databases/(default)/documents"; };
  var rows = [], pollT = 0, openSid = "";
  var poll = function () {
    clearTimeout(pollT);
    pollT = setTimeout(poll, 10000);
    if (!$("lvgw").open || !GZFB.state || !GZFB.state.user) return;
    var cls = $("lvc").value;
    GZFB.state.user.getIdToken().then(function (tk) {
      return fetch(fsBase() + ":runQuery", { method: "POST", headers: { Authorization: "Bearer " + tk, "Content-Type": "application/json" }, body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "prog" }], where: { fieldFilter: { field: { fieldPath: "cls" }, op: "EQUAL", value: { stringValue: cls } } } } }) });
    }).then(function (r) { return r.json(); }).then(function (a) {
      if (cls !== $("lvc").value) return;
      rows = (a || []).filter(function (x) { return x.document; }).map(function (x) {
        var f = x.document.fields || {}, o = {};
        try { o = JSON.parse((f.j || {}).stringValue || "{}"); } catch (e) {}
        o.sid = decodeURIComponent(x.document.name.split("/").pop());
        o.t = +((f.t || {}).integerValue || 0);
        return o;
      }).filter(function (o) { return o.lid; }).sort(function (a2, b2) { return (a2.no || 0) - (b2.no || 0); });
      draw();
    }).catch(function () {});
  };
  var ago = function (t) { var s2 = Math.round((Date.now() - t) / 1000); return s2 < 60 ? s2 + " сек" : Math.round(s2 / 60) + " мин"; };
  var NMC = {};
  var nm = function (o) {
    if (o.name) return o.name;
    if (NMC[o.sid] == null && window.GZN) { NMC[o.sid] = ""; GZN.nameOf(o.sid).then(function (n) { if (n) { NMC[o.sid] = n; draw(); } }); }
    return NMC[o.sid] || "Сурагч";
  };
  var draw = function () {
    var now = Date.now(), act = rows.filter(function (o) { return now - o.t < 90000; }).length;
    $("lvgn").textContent = "(" + act + " идэвхтэй / " + rows.length + ")";
    $("lvg").innerHTML = rows.length ? rows.map(function (o) {
      var live = now - o.t < 90000, idle = (o.idle || 0) > 90;
      return '<button data-sid="' + esc(o.sid) + '" style="text-align:left;font:13px/1.4 system-ui,sans-serif;border:2px solid ' + (live ? (idle ? "#f2a541" : "#2e7d32") : "#c9d3da") + ';border-radius:12px;padding:8px;background:' + (live ? "#fff" : "#f3f6f8") + ';cursor:pointer;color:#17324a">' +
        "<b>№" + esc(o.no) + " " + esc(nm(o)) + "</b><br>" +
        '<span style="color:#5b7180">' + esc((SN[o.sec] || o.sec || "—")) + " · " + esc(isO(o.lid) ? "🏅 олимпиад" : String(o.lid).replace(/^g\d+_/, "№")) + "</span>" +
        '<div style="height:6px;background:#e3ebf0;border-radius:4px;margin:5px 0;overflow:hidden"><div style="height:100%;width:' + Math.min(100, o.pct || 0) + '%;background:#1b7a8c"></div></div>' +
        (o.pct || 0) + "% · " + (o.ex || []).length + " дасгал" + (o.lv ? " · гарсан " + o.lv : "") + "<br>" +
        '<span style="color:' + (live ? (idle ? "#a86400" : "#2e7d32") : "#8a9aa5") + '">' + (live ? (idle ? "⏸ " + Math.round(o.idle / 60) + " мин идэвхгүй" : "🟢 ажиллаж байна") : "⚪ " + ago(o.t) + " өмнө") + "</span></button>";
    }).join("") : '<p style="color:#5b7180;margin:0">Одоогоор мэдээлэл алга. Удирдлагатай хичээл эхлүүлэхэд сурагчид энд гарч ирнэ.</p>';
    if (openSid) detail(openSid, true);
  };
  var detail = function (sid, refresh) {
    var o = rows.filter(function (x) { return x.sid === sid; })[0];
    if (!o) return;
    openSid = sid;
    var wt = Object.keys(o.wt || {}).map(function (k) { return [WTN[k] || k, o.wt[k]]; });
    var sk = Object.keys(o.sk || {}).map(function (k) { return (SKN[k] || k) + " " + o.sk[k] + "%"; });
    var ex = (o.ex || []).map(function (k) { return EXN[k] || k; });
    var keepName = refresh && $("lvnm") ? $("lvnm").checked : false;
    var d = $("lvd");
    d.style.display = "flex";
    d.innerHTML = '<div style="background:#fff;max-width:680px;width:100%;max-height:88vh;overflow:auto;border-radius:16px;padding:16px 18px;font:15px/1.5 system-ui,sans-serif;color:#17324a">' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:19px">№' + esc(o.no) + " " + esc(nm(o)) + '</b><button id="lvdx" class="lvx">✕</button></div>' +
      '<p style="margin:4px 0;color:#5b7180">' + esc(o.title || o.lid) + " · одоо: <b>" + esc(SN[o.sec] || o.sec || "—") + "</b> · " + (o.pct || 0) + "% · " + ago(o.t) + " өмнө шинэчлэгдсэн</p>" +
      "<p style=\"margin:8px 0 4px\"><b>✓ Хийсэн дасгал:</b> " + (ex.length ? esc(ex.join(", ")) : "—") + "</p>" +
      "<p style=\"margin:4px 0\"><b>📊 Чадвар:</b> " + (sk.length ? esc(sk.join(" · ")) : "—") + "</p>" +
      "<div style=\"margin:8px 0\"><b>✍️ Бичсэн хариулт:</b>" + (wt.length ? wt.map(function (r) { return '<div style="margin:6px 0;padding:8px 10px;background:#f3f8fa;border-radius:8px"><b style="color:#1b7a8c">' + esc(r[0]) + '</b><div style="white-space:pre-wrap">' + esc(r[1]) + "</div></div>"; }).join("") : " —") + "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:10px;border-top:1px solid #e3ebf0;padding-top:10px">' +
      '<label style="font-size:14px"><input type="checkbox" id="lvnm"' + (keepName ? " checked" : "") + "> нэрийг харуулах</label>" +
      '<button id="lvsh" class="lvx" style="background:#1b7a8c;color:#fff">📣 Ангид жишээ болгон үзүүлэх</button>' +
      '<button id="lvsx" class="lvx">✖ Жишээг хаах</button>' +
      '<button id="lvop" class="lvx">▶ Самбар дээр нээх</button></div>' +
      '<p style="font-size:13px;color:#5b7180;margin:6px 0 0">Жишээ нь бүх сурагчийн дэлгэцэд гарна. «Самбар дээр нээх» нь энэ хэсгийг таны дэлгэц/проектор дээр нээж, даалгаврыг ангид ажиллуулж үзүүлнэ.</p></div>';
    $("lvdx").onclick = function () { openSid = ""; d.style.display = "none"; };
    $("lvsh").onclick = function () {
      var items = wt.slice();
      if (ex.length) items.push(["Хийсэн дасгал", ex.join(", ")]);
      if (sk.length) items.push(["Чадварын оноо", sk.join(" · ")]);
      if (!items.length) items.push(["Явц", (o.pct || 0) + "%"]);
      put({ show: { title: "Жишээ ажил" + ($("lvnm").checked ? ": " + (nm(o) || "№" + o.no) : ""), lid: o.lid, items: items } });
    };
    $("lvsx").onclick = function () { put({ show: null }); };
    $("lvop").onclick = function () { window.open(isO(o.lid) ? urlOf(o.lid) : urlOf(o.lid, o.sec || "start"), "_blank"); };
  };
  var btns = function () {
    var SS = secsOf(L0());
    if (!SS.some(function (x) { return x[0] === sec; }) && SS.length) sec = SS[0][0];
    $("lvb").innerHTML = SS.map(function (s) { return '<button data-s="' + s[0] + '" class="' + (s[0] === sec ? "on" : "") + '">' + s[1] + "</button>"; }).join("");
  };
  var status = function (d) {
    cur = d;
    if (!d || !d.on) { $("lvst").textContent = "Одоогоор удирдлагатай хичээл алга."; return; }
    var s = (secsOf(d.lid).filter(function (x) { return x[0] === d.sec; })[0] || [0, d.sec])[1];
    if (d.lid !== lastLid) { lastLid = d.lid; if ($("lvl").querySelector('option[value="' + d.lid + '"]')) $("lvl").value = d.lid; }
    btns();
    $("lvst").textContent = "🟢 " + $("lvc").value + " анги · " + titleOf(d.lid) + " · " + (d.mode === "free" ? "чөлөөтэй" : "хэсэг: " + s) + (d.pause ? " · 👀 түгжээтэй" : "") + (d.show ? " · ⭐ жишээ үзүүлж байна" : "");
  };
  var watch = function () {
    if (unsub) unsub();
    unsub = GZFB.watchLive($("lvc").value, status);
  };
  var put = function (o) {
    var d = Object.assign({ on: true, lid: $("lvl").value, sec: sec, mode: "led", pause: false, show: null }, cur && cur.on ? { mode: cur.mode, pause: cur.pause, lid: cur.lid, sec: cur.sec, show: cur.show || null } : {}, o);
    $("lvst").textContent = "Илгээж байна…";
    GZFB.setLive($("lvc").value, d).catch(function (e) { $("lvst").textContent = "⚠️ " + (e.message || e); });
  };
  var init = function () {
    if (!box.hidden) return;
    box.hidden = false;
    var anchor = document.querySelector("main") || document.body;
    anchor.insertBefore(box, anchor.firstChild);
    $("lvc").innerHTML = GZ.CLS.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
    try { var lc = localStorage.getItem("gz-live-cls"); if (lc) $("lvc").value = lc; } catch (e) {}
    fill(); btns(); watch(); poll();
    $("lvg").onclick = function (e) { var b = e.target.closest("button[data-sid]"); if (b) detail(b.dataset.sid); };
    $("lvd").onclick = function (e) { if (e.target === $("lvd")) { openSid = ""; $("lvd").style.display = "none"; } };
    $("lvc").onchange = function () { try { localStorage.setItem("gz-live-cls", $("lvc").value); } catch (e) {} rows = []; draw(); fill(); watch(); poll(); };
    $("lva").onchange = fill;
    $("lvl").onchange = function () { btns(); };
    $("lvb").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      sec = b.dataset.s; btns();
      if (cur && cur.on && cur.lid === $("lvl").value) put({ sec: sec, mode: "led", lid: cur.lid });
    };
    $("lvgo").onclick = function () {
      var lid = $("lvl").value, SS = secsOf(lid);
      if (!SS.some(function (x) { return x[0] === sec; })) sec = SS.length ? SS[0][0] : "start";
      put({ lid: lid, sec: sec, mode: "led", pause: false, show: null });
    };
    $("lvp").onclick = function () { put({ pause: !(cur && cur.pause) }); };
    $("lvf").onclick = function () { put({ mode: "free", pause: false }); };
    $("lvs").onclick = function () { GZFB.setLive($("lvc").value, { on: false }).catch(function (e) { $("lvst").textContent = "⚠️ " + (e.message || e); }); };
    $("lvk").onclick = function (e) {
      var b = e.target.closest("button[data-u]"); if (!b) return;
      var u = b.dataset.u;
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { b.textContent = "✓"; }, function () { prompt("Холбоос:", u); });
    };
  };
  var tick = 0;
  var wait = function () {
    if (window.GZFB && GZFB.on && GZFB.state && GZFB.state.teacher && typeof GZ !== "undefined" && GZ.LES) { init(); return; }
    if (tick++ < 600) setTimeout(wait, 1000);
  };
  document.addEventListener("gzfb-auth", function () { setTimeout(wait, 300); });
  wait();
})();
