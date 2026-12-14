/* Багшийн удирдлагатай хичээл (Whalebook) — багшийн самбарын хэсэг.
   config/live_<анги> = { on, lid, sec, mode: "led"|"free", pause } */
(function () {
  "use strict";
  var SECS = [["start", "Эхлэх"], ["slides", "Слайд"], ["learn", "Судлах"], ["match", "Тааруулах"], ["quiz", "Сорил"], ["gzopt", "⭐ Нэмэлт"], ["end", "Дүгнэлт"]];
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var base = location.href.replace(/[^/]*$/, "");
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
  var fill = function () {
    var term = function (r) { return !r[2] || /^9999/.test(r[2]) ? "Бусад" : r[2] < "2026-11-01" ? "1-р улирал" : r[2] < "2027-01-01" ? "2-р улирал" : "3–4-р улирал"; };
    var grp = {};
    lessons().forEach(function (r) { (grp[term(r)] = grp[term(r)] || []).push(r); });
    $("lvl").innerHTML = Object.keys(grp).map(function (k) { return '<optgroup label="' + k + '">' + grp[k].map(function (r) { return '<option value="g' + g() + "_" + r[0] + '">№' + r[0] + " · " + esc(r[1]) + (r[2] ? " (" + r[2].slice(5) + ")" : "") + "</option>"; }).join("") + "</optgroup>"; }).join("");
    $("lvk").innerHTML = lessons().map(function (r) {
      var u = base + "l/g" + g() + "_" + r[0] + ".html";
      return '<div style="display:flex;gap:6px;align-items:center;margin:3px 0"><button class="lvx" data-u="' + esc(u) + '" style="padding:3px 10px;font-size:13px">Хуулах</button><span>№' + r[0] + " · " + esc(r[1]) + "</span></div>";
    }).join("");
  };
  var btns = function () {
    $("lvb").innerHTML = SECS.map(function (s) { return '<button data-s="' + s[0] + '" class="' + (s[0] === sec ? "on" : "") + '">' + s[1] + "</button>"; }).join("");
  };
  var status = function (d) {
    cur = d;
    if (!d || !d.on) { $("lvst").textContent = "Одоогоор удирдлагатай хичээл алга."; return; }
    var s = (SECS.filter(function (x) { return x[0] === d.sec; })[0] || [0, d.sec])[1];
    $("lvst").textContent = "🟢 " + $("lvc").value + " анги · " + (GZ.title ? GZ.title(d.lid) : d.lid) + " · " + (d.mode === "free" ? "чөлөөтэй" : "хэсэг: " + s) + (d.pause ? " · 👀 түгжээтэй" : "");
  };
  var watch = function () {
    if (unsub) unsub();
    unsub = GZFB.watchLive($("lvc").value, status);
  };
  var put = function (o) {
    var d = Object.assign({ on: true, lid: $("lvl").value, sec: sec, mode: "led", pause: false }, cur && cur.on ? { mode: cur.mode, pause: cur.pause, lid: cur.lid, sec: cur.sec } : {}, o);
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
    fill(); btns(); watch();
    $("lvc").onchange = function () { try { localStorage.setItem("gz-live-cls", $("lvc").value); } catch (e) {} fill(); watch(); };
    $("lva").onchange = fill;
    $("lvb").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      sec = b.dataset.s; btns();
      if (cur && cur.on) put({ sec: sec, mode: "led", lid: cur.lid });
    };
    $("lvgo").onclick = function () { put({ lid: $("lvl").value, sec: sec, mode: "led", pause: false }); };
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
