/*gzc*/var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
window.gzTextOk = function(t, o) {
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
(function() {
  const D = JSON.parse((document.getElementById("gzd") || {}).textContent || "{}");
  const LID = (location.pathname.match(/(g\d+_\d+)\.html/) || [])[1] || D.id || "x";
  const fire = (k, o) => document.dispatchEvent(new CustomEvent("gzx", { detail: Object.assign({ k }, o) }));
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const fmt = (x, d) => {
    const r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
    return String(r).replace(".", ",");
  };
  const num = (v) => parseFloat(String(v).replace(/\s/g, "").replace(",", "."));
  const store = { get: (k) => {
    try {
      return localStorage.getItem("gzw-" + LID + "-" + k);
    } catch (e) {
      return null;
    }
  }, set: (k, v) => {
    try {
      localStorage.setItem("gzw-" + LID + "-" + k, v);
    } catch (e) {
    }
  } };
  const sv = $("#slides .sv");
  if (sv) {
    const imgs = $$("img", sv), n = imgs.length, ct = $("#slides .sc"), pb = $("#slides .sp"), nb = $("#slides .sn");
    let mx = 0, sent = false;
    const idx = () => Math.round(sv.scrollLeft / sv.clientWidth);
    const upd = () => {
      const i = idx();
      ct.textContent = i + 1 + " / " + n;
      mx = Math.max(mx, i);
      if (mx >= n - 1 && !sent) {
        sent = true;
        fire("slides", { v: 15, msg: "слайдыг бүрэн үзлээ" });
      }
    };
    sv.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true });
    pb.onclick = () => sv.scrollBy({ left: -sv.clientWidth, behavior: "smooth" });
    nb.onclick = () => sv.scrollBy({ left: sv.clientWidth, behavior: "smooth" });
    $("#slides .sf").onclick = () => {
      const w = $("#slides .sw");
      w.classList.toggle("fs");
      document.body.style.overflow = w.classList.contains("fs") ? "hidden" : "";
      setTimeout(() => {
        sv.scrollLeft = mx * 0 + idx() * sv.clientWidth;
      }, 60);
    };
    document.addEventListener("keydown", (e) => {
      const w = $("#slides .sw");
      if (!w.classList.contains("fs")) return;
      if (e.key === "Escape") {
        w.classList.remove("fs");
        document.body.style.overflow = "";
      }
      if (e.key === "ArrowRight") nb.click();
      if (e.key === "ArrowLeft") pb.click();
    });
    upd();
  }
  const MG = D.map;
  if (MG && $("#mapg svg")) {
    let drawLay2 = function(hi, lab) {
      if (!tl) return;
      tl.innerHTML = "";
      const s = sz();
      VIS.forEach((F) => {
        const on = F === hi;
        if (F.t === "line") {
          const pts = fpts(F).map((q2) => q2.join(",")).join(" ");
          tl.appendChild(el("polyline", { points: pts, fill: "none", stroke: on ? "#f57c00" : F.c, "stroke-width": (on ? F.w + 2.5 : F.w) * s, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": F.c === "#6a1b9a" ? 6 * s + " " + 3 * s : "" }));
        } else if (F.t === "area") {
          tl.appendChild(el("polygon", { points: fpts(F).map((q2) => q2.join(",")).join(" "), fill: on ? "#f57c00" : F.c, stroke: "#1565c0", "stroke-width": 0.8 * s }));
        } else if (F.t === "band") {
          const y1 = P(Math.min(85, F.p[1]), 0)[1], y0 = P(Math.max(-85, F.p[0]), 0)[1];
          tl.appendChild(el("rect", { x: vb.x - 50, y: y1, width: vb.width + 100, height: y0 - y1, fill: on ? "#f57c0055" : F.c }));
        } else if (F.t === "par") {
          const y = P(F.p[0], 0)[1];
          tl.appendChild(el("line", { x1: vb.x - 50, x2: vb.x + vb.width + 50, y1: y, y2: y, stroke: on ? "#f57c00" : F.c, "stroke-width": (on ? 3 : 1.4) * s, "stroke-dasharray": 5 * s + " " + 3 * s }));
        }
        if (lab && (lab === true || lab === F)) {
          let x, y;
          if (F.t === "line" || F.t === "area") {
            const q2 = fpts(F).filter((q3) => inV(q3[0], q3[1]));
            const m = q2[Math.floor(q2.length / 2)] || fpts(F)[0];
            [x, y] = m;
          } else {
            y = F.t === "par" ? P(F.p[0], 0)[1] - 3 * s : (P(Math.min(85, F.p[1]), 0)[1] + P(Math.max(-85, F.p[0]), 0)[1]) / 2;
            x = vb.x + vb.width * 0.5;
          }
          const t = el("text", { x, y, "text-anchor": "middle", "font-size": 11 * s, "font-weight": 700, fill: "#3e2723", stroke: "#fff", "stroke-width": 3 * s, "paint-order": "stroke" });
          t.textContent = F.n;
          tl.appendChild(t);
        }
      });
    }, mark2 = function(p, o = {}) {
      const [cx, cy] = P(p[1], p[2]), s = sz();
      lay.appendChild(el("circle", { cx, cy, r: (o.r || 6) * s, fill: o.c || "#2e7d32", stroke: "#fff", "stroke-width": 1.5 * s, "data-n": p[0], style: o.click ? "cursor:pointer" : "" }));
      if (o.lab !== false) {
        const rt = cx > vb.x + vb.width * 0.7, t = el("text", { x: rt ? cx - 8 * s : cx + 8 * s, y: cy - 8 * s, "text-anchor": rt ? "end" : "start", "font-size": 12 * s, "font-weight": 700, fill: "#1b3a1e", stroke: "#fff", "stroke-width": 3 * s, "paint-order": "stroke" });
        t.textContent = o.lab || p[0];
        lay.appendChild(t);
      }
    }, build2 = function() {
      const out = [], used = {};
      let pi = 0;
      const nextP = () => PL[pi++ % PL.length];
      const PL2 = PLAN.slice();
      if (VIS.length >= 2) {
        PL2.splice(1, 0, "feat");
        PL2.push("featid");
        if (VIS.length >= 4) PL2.splice(4, 0, "feat");
      }
      let fi = 0;
      const nextF = () => VIS[fi++ % VIS.length];
      const FV = { line: "шугамыг", area: "талбайг", band: "бүсийг", par: "шугамыг" };
      PL2.forEach((m) => {
        if (m === "locate") {
          const p = nextP();
          out.push({ m, p, txt: `«${p[0]}» хаана вэ? Газрын зураг дээр дарж тэмдэглэ.` + (p[3] ? ` <span class="hint">(${p[3]})</span>` : "") });
        } else if (m === "feat") {
          const F = nextF();
          out.push({ m, F, txt: `<b>«${esc(F.n)}»</b> газрын зураг дээр хаана байна? Түүний ${FV[F.t]} дар. <span class="hint">(Давхарга: ${esc(MG.ln || "")})</span>` });
        } else if (m === "featid") {
          const F = nextF(), o = [F.n, ...sh(VIS.filter((x) => x !== F)).slice(0, 3).map((x) => x.n)];
          out.push({ m, F, opts: sh(o), txt: `Улбар шараар тодруулсан ${{ line: "шугам", area: "талбай", band: "бүс", par: "шугам" }[F.t]} юу вэ?` });
        } else if (m === "coord") {
          const p = nextP();
          out.push({ m, p, txt: `Координат: <b>${deg(p[1])} ${ns(p[1])}, ${deg(p[2])} ${ew(p[2])}</b>. Энэ цэгийг өргөрөг, уртрагийн тороор олж дар. Тэнд ямар газар байгааг дараа нь хэлнэ.` });
        } else if (m === "identify") {
          const p = nextP(), opts = sh([p[0], ...sh(PL.filter((x) => x !== p)).slice(0, 3).map((x) => x[0])]);
          out.push({ m, p, opts, txt: `Улбар шар цэгээр тэмдэглэсэн газар аль нь вэ?` });
        } else if (m === "extreme") {
          const dirs = [["хамгийн хойд", (a, b) => b[1] - a[1], TH === "atmo" ? " Хойд зүгт байрлал нь өвлийн хүйтэнд хэрхэн нөлөөлөхийг бодоорой." : ""], ["хамгийн өмнөд", (a, b) => a[1] - b[1], ""], ["хамгийн баруун", (a, b) => a[2] - b[2], ""], ["хамгийн зүүн", (a, b) => b[2] - a[2], TH === "space" ? " Зүүн зүгт нар хамгийн түрүүнд мандана." : ""]];
          const d = dirs[(k + out.length) % dirs.length], srt = PL.slice().sort(d[1]);
          out.push({ m, a: srt[0][0], txt: `Тэмдэглэсэн газруудаас аль нь <b>${d[0]}</b> байрлалтай вэ? Цэг дээр нь дар.${d[2]}` });
        } else if (m === "dist") {
          const pr = [];
          PL.forEach((x, i) => PL.forEach((y, j) => {
            if (i < j) pr.push([x, y, hav(x[1], x[2], y[1], y[2])]);
          }));
          pr.sort((u, v) => u[2] - v[2]);
          const usedD = out.filter((t) => t.m === "dist").length, pp = pr[Math.min(usedD * 2, pr.length - 1)], a = pp[0], b = pp[1], km = pp[2];
          const why = { econ: "Ачаа тээврийн шулуун зай", pop: "Хотуудын хоорондын шулуун зай", hydro: "Хоёр усан сангийн хоорондын зай", atmo: "Цаг уурын станцуудын хоорондын зай", env: "Бохирдлын эх үүсвэрээс хамгаалах бүс хүртэлх зай" }[TH] || "Хоёр газрын хоорондын зай";
          out.push({ m, a, b, km, txt: `${why}: «${a[0]}» — «${b[0]}» хэдэн км вэ? Тороор тооцоол (1° өргөрөг ≈ 111 км; уртрагийн 1° ≈ 111×cos(өргөрөг) км). ±10% зөв.` });
        } else if (m === "order") {
          const o = PL.slice().sort((x, y) => x[2] - y[2]);
          out.push({ m, seq: o.map((x) => x[0]), got: [], txt: TH === "hydro" || TH === "econ" ? "Газруудыг <b>баруунаас зүүн</b> тийш (уртрагийн өсөх дарааллаар) дараалан дар." : "Газруудыг <b>баруунаас зүүн</b> тийш дараалан дар." });
        } else if (m === "tz") {
          const a = nextP(), b = nextP(), dm = rd((b[2] - a[2]) * 4);
          out.push({ m, a, b, dm, txt: `«${a[0]}»-д нар тэнгэрийн хаяанаас хамгийн өндөрт (орон нутгийн үд 12:00) байна. Яг тэр мөчид «${b[0]}»-д <b>орон нутгийн нарны цаг</b> хэд болох вэ? (уртраг 1° = 4 минут) Цаг:минут хэлбэрээр бич.` });
        }
      });
      return out;
    }, start2 = function() {
      tasks = build2();
      k = 0;
      score = 0;
      ask2();
    }, done2 = function(pts, msg) {
      score += pts;
      wait = true;
      res.innerHTML = msg + ` · +${pts} оноо`;
      tot.textContent = "Оноо: " + score + " / " + tasks.length * 10;
      k++;
      if (k < tasks.length) {
        nx.hidden = false;
        nx.textContent = "Дараагийнх →";
      } else {
        best = Math.max(best, score);
        nx.hidden = false;
        nx.textContent = "↻ Дахин (шинэ дараалал)";
        q.innerHTML = `<b>Дууслаа!</b> Нийт ${score}/${tasks.length * 10} оноо. ${score >= tasks.length * 8 ? "Та жинхэнэ зураглаач! 🗺️" : "Дахин тоглож оноогоо ахиулаарай."}`;
        fire("map", { v: Math.round(score * 50 / (tasks.length * 10)), msg: "газрын зураг" });
      }
    }, ask2 = function() {
      wait = false;
      nx.hidden = true;
      res.textContent = "";
      lay.innerHTML = "";
      const T = tasks[k];
      drawLay2(T.m === "featid" ? T.F : null, false);
      q.innerHTML = `<b>${k + 1}/${tasks.length}.</b> <span style="color:#3d6a85;font-size:14px">[${{ feat: "Давхарга", featid: "Таних", locate: "Байршил", coord: "Координат", identify: "Таних", extreme: "Харьцуулах", dist: "Зай тооцоолох", order: "Дараалал", tz: "Цагийн ялгаа" }[T.m]}]</span> ${T.txt}`;
      tot.textContent = "Оноо: " + score + " / " + tasks.length * 10;
      if (T.m === "featid") {
        q.innerHTML += `<div style="margin-top:6px">${T.opts.map((o) => `<button class="mo" style="margin:3px">${esc(o)}</button>`).join("")}</div>`;
        $$("#mapg .mo").forEach((b) => b.onclick = () => {
          if (wait) return;
          const ok = b.textContent === T.F.n;
          b.style.background = ok ? "#c8e6c9" : "#f8d7da";
          drawLay2(T.F, T.F);
          done2(ok ? 10 : 0, ok ? "✓ Зөв!" : `✗ Энэ бол «${esc(T.F.n)}».`);
        });
      }
      if (T.m === "identify") {
        mark2(T.p, { c: "#f2a541", lab: "?" });
        q.innerHTML += `<div style="margin-top:6px">${T.opts.map((o) => `<button class="mo" style="margin:3px">${esc(o)}</button>`).join("")}</div>`;
        $$("#mapg .mo").forEach((b) => b.onclick = () => {
          if (wait) return;
          const ok = b.textContent === T.p[0];
          b.style.background = ok ? "#c8e6c9" : "#f8d7da";
          lay.innerHTML = "";
          mark2(T.p);
          done2(ok ? 10 : 0, ok ? "✓ Зөв!" : `✗ Энэ бол «${esc(T.p[0])}» (${deg(T.p[1])} ${ns(T.p[1])}, ${deg(T.p[2])} ${ew(T.p[2])}).`);
        });
      }
      if (T.m === "extreme" || T.m === "order") PL.forEach((p) => mark2(p, { c: "#1b7a8c", click: 1 }));
      if (T.m === "dist" || T.m === "tz") {
        mark2(T.a, { c: "#1b7a8c" });
        mark2(T.b, { c: "#1b7a8c" });
        q.innerHTML += `<div style="margin-top:6px"><input class="mi" inputmode="text" style="font-size:17px;width:120px" placeholder="${T.m === "tz" ? "жиш: 11:36" : "км"}"> <button class="mc">Шалгах</button></div>`;
        $("#mapg .mc").onclick = () => {
          if (wait) return;
          const v = $("#mapg .mi").value.trim();
          if (T.m === "dist") {
            const n = parseFloat(v.replace(/\s/g, "").replace(",", "."));
            if (isNaN(n)) return;
            const e = Math.abs(n - T.km) / T.km, pts = e <= 0.1 ? 10 : e <= 0.2 ? 6 : e <= 0.35 ? 3 : 0;
            done2(pts, (pts >= 10 ? "🎯 Нарийн! " : pts ? "👍 Ойролцоо. " : "✗ ") + `Бодит зай ≈ <b>${rd(T.km)} км</b> (таны: ${rd(n)} км, алдаа ${rd(e * 100)}%).`);
          } else {
            const m = v.match(/^(\d{1,2})\s*[:.]\s*(\d{1,2})$/);
            if (!m) return;
            const g = +m[1] * 60 + +m[2], t = 720 + T.dm, err = Math.abs(g - t), pts = err <= 4 ? 10 : err <= 12 ? 6 : err <= 30 ? 3 : 0, hh = Math.floor((t % 1440 + 1440) % 1440 / 60), mm = (t % 60 + 60) % 60;
            done2(pts, (pts >= 10 ? "🎯 Яг зөв! " : pts ? "👍 Ойролцоо. " : "✗ ") + `Уртрагийн ялгаа ${deg(T.b[2] - T.a[2])} → ${T.dm > 0 ? "+" : ""}${T.dm} мин → <b>${hh}:${String(mm).padStart(2, "0")}</b>.`);
          }
        };
      }
    };
    var drawLay = drawLay2, mark = mark2, build = build2, start = start2, done = done2, ask = ask2;
    const svg = $("#mapg svg"), C = Math.cos(47 * Math.PI / 180), K = 28;
    const P = (lat, lon) => MG.f === "mn" ? [(lon - 103.5) * K * C + 350, 190 - (lat - 47) * K] : [(lon + 180) * 2, (90 - lat) * 2];
    const I = (x, y) => MG.f === "mn" ? [47 - (y - 190) / K, (x - 350) / (K * C) + 103.5] : [90 - y / 2, x / 2 - 180];
    const hav = (a, b, c, d) => {
      const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
      return 12742 * Math.asin(Math.sqrt(x));
    };
    const full = MG.f === "mn" ? 40 : 300, zero = MG.f === "mn" ? 400 : 3e3;
    const q = $("#mapg .mq"), res = $("#mapg .mr"), nx = $("#mapg .mx"), tot = $("#mapg .mt"), lay = $("#mapg .ml"), vb = svg.viewBox.baseVal;
    const NS = "http://www.w3.org/2000/svg", el = (t, a) => {
      const e = document.createElementNS(NS, t);
      for (const x in a) e.setAttribute(x, a[x]);
      return e;
    };
    const sz = () => vb.width / svg.clientWidth || 1, sh = (a) => a.slice().sort(() => Math.random() - 0.5), PL = MG.places;
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), ns = (v) => v >= 0 ? "х.ө." : "ө.ө.", ew = (v) => v >= 0 ? "з.у." : "б.у.", deg = (v) => Math.abs(v).toFixed(1).replace(".", ",") + "°", rd = (v) => Math.round(v);
    const TH = MG.th || "carto", W = MG.f === "w";
    const PLAN = {
      carto: ["coord", "coord", "dist", "extreme", "identify", "locate"],
      space: ["tz", "tz", "coord", "extreme", "locate"],
      litho: ["locate", "locate", "identify", "extreme", "coord"],
      atmo: ["locate", "extreme", "coord", "identify", "dist"],
      hydro: ["locate", "locate", "identify", "order", "dist"],
      bio: ["locate", "identify", "extreme", "coord", "locate"],
      pop: ["locate", "locate", "dist", "order", "identify"],
      econ: ["locate", "dist", "dist", "identify", "order"],
      env: ["locate", "identify", "dist", "extreme", "locate"]
    }[TH] || ["locate", "coord", "identify", "dist", "extreme"];
    const CTX = { carto: "зураглалын", space: "дэлхийн хөдөлгөөний", litho: "гадаргын", atmo: "уур амьсгалын", hydro: "усны", bio: "байгалийн бүсийн", pop: "хүн амын", econ: "эдийн засгийн", env: "байгаль орчны" }[TH] || "";
    let tasks = [], k = 0, score = 0, wait = false, best = 0;
    const LAY = MG.lay || [], tl = $("#mapg .tl");
    const inV = (x, y) => x >= vb.x && x <= vb.x + vb.width && y >= vb.y && y <= vb.y + vb.height;
    const fpts = (F) => F.t === "line" || F.t === "area" ? F.p.map((a) => P(a[0], a[1])) : [];
    const VIS = LAY.filter((F) => F.t === "band" || F.t === "par" ? (() => {
      const ys = F.p.map((a) => P(Math.max(-85, Math.min(85, a)), 0)[1]);
      return ys.some((y) => y >= vb.y && y <= vb.y + vb.height) || F.t === "band" && Math.min(...ys) < vb.y && Math.max(...ys) > vb.y + vb.height;
    })() : fpts(F).filter((q2) => inV(q2[0], q2[1])).length >= 2);
    const segD = (px, py, a, b) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
      let t = L2 ? ((px - a[0]) * dx + (py - a[1]) * dy) / L2 : 0;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy);
    };
    const pip = (x, y, pts) => {
      let c = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
      }
      return c;
    };
    const hitF = (F, x, y) => {
      const s = sz();
      if (F.t === "line") {
        const q2 = fpts(F);
        let d = 1e9;
        for (let i = 1; i < q2.length; i++) d = Math.min(d, segD(x, y, q2[i - 1], q2[i]));
        return d <= 12 * s;
      }
      if (F.t === "area") {
        const q2 = fpts(F);
        return pip(x, y, q2) || q2.some((a) => Math.hypot(a[0] - x, a[1] - y) < 10 * s);
      }
      if (F.t === "band") {
        const y1 = P(Math.min(85, F.p[1]), 0)[1], y0 = P(Math.max(-85, F.p[0]), 0)[1];
        return y >= y1 && y <= y0;
      }
      if (F.t === "par") return Math.abs(P(F.p[0], 0)[1] - y) <= 8 * s;
      return false;
    };
    svg.addEventListener("click", (ev) => {
      if (wait || !tasks.length) return;
      const T = tasks[k];
      const pt = svg.createSVGPoint();
      pt.x = ev.clientX;
      pt.y = ev.clientY;
      const m = pt.matrixTransform(svg.getScreenCTM().inverse());
      const s = sz();
      if (T.m === "feat") {
        const x = m.x, y = m.y, ok = hitF(T.F, x, y);
        lay.appendChild(el("circle", { cx: x, cy: y, r: 5 * s, fill: ok ? "#2e7d32" : "#c62828", stroke: "#fff", "stroke-width": 1.5 * s }));
        drawLay2(T.F, true);
        const near = !ok && VIS.find((F) => F !== T.F && hitF(F, x, y));
        done2(ok ? 10 : 0, ok ? `🎯 Зөв! Энэ бол «${esc(T.F.n)}».` : `✗ Та ${near ? "«" + esc(near.n) + "»" : "өөр газар"} дээр дарлаа. Улбар шараар тодруулсан нь «${esc(T.F.n)}».`);
        return;
      }
      if (T.m === "locate" || T.m === "coord") {
        const [la, lo] = I(m.x, m.y), p = T.p, d = hav(la, lo, p[1], p[2]), pts = d <= full ? 10 : d >= zero ? 0 : Math.round(10 * (zero - d) / (zero - full));
        const [cx, cy] = P(p[1], p[2]);
        lay.appendChild(el("line", { x1: m.x, y1: m.y, x2: cx, y2: cy, stroke: "#c62828", "stroke-width": 1.6 * s, "stroke-dasharray": 4 * s + " " + 3 * s }));
        lay.appendChild(el("circle", { cx: m.x, cy: m.y, r: 5 * s, fill: "#c62828", stroke: "#fff", "stroke-width": 1.5 * s }));
        mark2(p);
        done2(pts, (pts >= 9 ? "🎯 Маш оновчтой! " : pts >= 5 ? "👍 Ойрхон! " : "🧭 Холдлоо. ") + `Зай: <b>${rd(d)} км</b>. Таны цэг: ${deg(la)} ${ns(la)}, ${deg(lo)} ${ew(lo)}` + (T.m === "coord" ? ` → энэ бол <b>«${esc(p[0])}»</b>.` : "."));
        return;
      }
      if (T.m === "extreme" || T.m === "order") {
        let best2 = null, bd = 1e9;
        PL.forEach((p) => {
          const [cx2, cy2] = P(p[1], p[2]), d = Math.hypot(cx2 - m.x, cy2 - m.y);
          if (d < bd) {
            bd = d;
            best2 = p;
          }
        });
        if (!best2 || bd > 18 * s) return;
        if (T.m === "extreme") {
          const ok = best2[0] === T.a, A = PL.find((p) => p[0] === T.a);
          done2(ok ? 10 : 0, ok ? `✓ Зөв! «${esc(T.a)}» (${deg(A[1])} ${ns(A[1])}, ${deg(A[2])} ${ew(A[2])}).` : `✗ Зөв хариулт: «${esc(T.a)}» (${deg(A[1])} ${ns(A[1])}, ${deg(A[2])} ${ew(A[2])}). Таных: ${deg(best2[1])}, ${deg(best2[2])}.`);
          return;
        }
        if (T.got.includes(best2[0])) return;
        const exp = T.seq[T.got.length];
        if (best2[0] !== exp) {
          done2(Math.round(T.got.length / T.seq.length * 10), `✗ Дараагийнх нь «${esc(exp)}» (${deg(PL.find((p) => p[0] === exp)[2])} ${ew(PL.find((p) => p[0] === exp)[2])}). Зөв дараалал: ${T.seq.map(esc).join(" → ")}`);
          return;
        }
        T.got.push(best2[0]);
        const [cx, cy] = P(best2[1], best2[2]), t = el("text", { x: cx, y: cy + 4 * s, "text-anchor": "middle", "font-size": 11 * s, "font-weight": 700, fill: "#fff" });
        t.textContent = T.got.length;
        lay.appendChild(el("circle", { cx, cy, r: 8 * s, fill: "#2e7d32" }));
        lay.appendChild(t);
        if (T.got.length === T.seq.length) done2(10, "✓ Дараалал зөв! " + T.seq.map(esc).join(" → "));
      }
    });
    nx.onclick = () => {
      if (k >= tasks.length) start2();
      else ask2();
    };
    start2();
  }
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = (a) => a[Math.floor(Math.random() * a.length)];
  const G = {
    scale: () => {
      const S = pick([1e4, 25e3, 5e4, 1e5, 2e5, 5e5, 1e6]), cm = pick([2, 3, 4, 5, 6, 7, 8, 2.5, 3.5, 4.5]);
      const km = cm * S / 1e5;
      return { q: `1:${S.toLocaleString("ru")} масштабтай газрын зураг дээр хоёр цэгийн хооронд ${fmt(cm, 1)} см байна. Бодит зай хэдэн км вэ?`, a: km, u: "км", ex: `${fmt(cm, 1)} см × ${S.toLocaleString("ru")} = ${(cm * S).toLocaleString("ru")} см = ${fmt(km, 2)} км (1 км = 100 000 см).` };
    },
    scale_inv: () => {
      const S = pick([5e4, 1e5, 2e5, 5e5, 1e6]), km = pick([1, 2, 3, 5, 8, 10, 12, 15, 20, 25, 40, 50]);
      const cm = km * 1e5 / S;
      return { q: `Бодит зай ${km} км. 1:${S.toLocaleString("ru")} масштабтай зураг дээр хэдэн см болох вэ?`, a: cm, u: "см", ex: `${km} км = ${(km * 1e5).toLocaleString("ru")} см; ÷ ${S.toLocaleString("ru")} = ${fmt(cm, 2)} см.` };
    },
    lat_dist: () => {
      const a = R(40, 52), b = a + R(1, 8);
      return { q: `Нэг меридиан дээр орших хоёр цэг ${a}° ба ${b}° хойд өргөрөгт байна. Хоорондох зай ойролцоогоор хэдэн км вэ? (1° ≈ 111 км)`, a: (b - a) * 111, tol: 0.02, u: "км", ex: `${b - a}° × 111 км = ${(b - a) * 111} км.` };
    },
    timezone: () => {
      const c = pick([["Лондон", 0], ["Москва", 3], ["Дели", 5.5], ["Токио", 9], ["Нью-Йорк", -5], ["Каир", 2], ["Сидней", 10], ["Парис", 1]]), h = R(8, 20);
      let t = h - 8 + c[1];
      t = (t % 24 + 24) % 24;
      return { q: `Улаанбаатарт (UTC+8) ${h}:00 цаг байхад ${c[0]}-д (UTC${c[1] >= 0 ? "+" : ""}${String(c[1]).replace(".", ",")}) хэдэн цаг болж байх вэ? (Цагийг тоогоор, жишээ нь 14,5 = 14:30)`, a: t, tol: 1e-3, u: "цаг", ex: `${h} − 8 ${c[1] >= 0 ? "+" : "−"} ${String(Math.abs(c[1])).replace(".", ",")} = ${fmt(t, 1)}.` };
    },
    sun_noon: () => {
      const lat = pick([40, 42, 44, 46, 48, 50, 52]), s = pick([["хаврын тэгшитгэл (3.21)", 0], ["зуны туйл (6.22)", 23.5], ["өвлийн туйл (12.22)", -23.5]]);
      const h = 90 - Math.abs(lat - s[1]);
      return { q: `${lat}° хойд өргөрөгт ${s[0]}-ийн үд дунд нар тэнгэрийн хаяанаас хэдэн градусын өндөрт байх вэ?`, a: h, tol: 5e-3, u: "°", ex: `90° − |${lat}° − (${String(s[1]).replace(".", ",")}°)| = ${fmt(h, 1)}°.` };
    },
    lapse: () => {
      const t = R(-5, 28), h1 = pick([600, 900, 1300, 1500]), h2 = h1 + pick([500, 800, 1e3, 1500, 2e3, 2500]);
      const t2 = t - (h2 - h1) * 6e-3;
      return { q: `${h1} м өндөрт агаарын температур ${t}°C байв. ${h2} м өндөрт ойролцоогоор хэд байх вэ? (100 м тутамд 0,6°C буурна)`, a: t2, tol: 0.02, u: "°C", ex: `${t} − (${h2}−${h1})/100 × 0,6 = ${fmt(t2, 1)}°C.` };
    },
    amplitude: () => {
      const c = pick([["Улаанбаатар", -21, 17], ["Даланзадгад", -15, 21], ["Улаангом", -31, 19], ["Мөрөн", -23, 15], ["Чойбалсан", -19, 21], ["Ховд", -24, 19]]);
      const j = c[1] + R(-2, 2), u = c[2] + R(-2, 2);
      return { q: `${c[0]}-д 1-р сарын дундаж температур ${j}°C, 7-р сарынх ${u}°C. Жилийн далайц хэд вэ?`, a: u - j, tol: 1e-3, u: "°C", ex: `${u} − (${j}) = ${u - j}°C. Далайц их байх нь эх газрын уур амьсгалын шинж.` };
    },
    plate: () => {
      const v = pick([2, 2.5, 3, 4, 5, 7, 10]), my = pick([1, 2, 5, 10, 20, 50]);
      const km = v * my * 10;
      return { q: `Хоёр хавтан жилд ${fmt(v, 1)} см-ээр холдож байна. ${my} сая жилд хэдэн км холдох вэ?`, a: km, u: "км", ex: `${fmt(v, 1)} см × ${my} 000 000 = ${(v * my * 1e6).toLocaleString("ru")} см = ${km.toLocaleString("ru")} км.` };
    },
    geotherm: () => {
      const z = pick([1, 2, 3, 4, 5, 6, 8, 10]), t0 = pick([5, 8, 10]);
      const t = t0 + 30 * z;
      return { q: `Газрын гадаргын температур ${t0}°C. Гүнд км тутамд 30°C-аар халдаг бол ${z} км гүнд хэдэн градус байх вэ?`, a: t, tol: 1e-3, u: "°C", ex: `${t0} + 30 × ${z} = ${t}°C.` };
    },
    salinity: () => {
      const g = R(5, 40), kg = pick([1, 2, 5, 10]);
      const p = g / kg;
      return { q: `${kg} кг далайн усыг ууршуулахад ${g * kg} г давс үлдэв. Давсжилт хэдэн промилл (‰) вэ?`, a: p, tol: 0.01, u: "‰", ex: `${g * kg} г ÷ ${kg} кг = ${fmt(p, 1)} г/кг = ${fmt(p, 1)}‰.` };
    },
    density: () => {
      const c = pick([["Хөвсгөл аймаг", 135, 100.6], ["Увс аймаг", 87, 69.6], ["Өмнөговь аймаг", 72, 165.4], ["Дархан-Уул", 109, 3.3], ["Орхон", 110, 0.84], ["Дорнод аймаг", 83, 123.6]]);
      const pop = c[1] + R(-4, 4), d = pop * 1e3 / (c[2] * 1e3);
      return { q: `${c[0]}: хүн ам ≈ ${pop} мянга, нутаг дэвсгэр ${fmt(c[2], 1)} мянган км². Хүн амын нягтшил хэд вэ?`, a: d, tol: 0.03, u: "хүн/км²", ex: `${pop} 000 ÷ ${fmt(c[2] * 1e3, 0)} км² ≈ ${fmt(d, 1)} хүн/км².` };
    },
    nat_inc: () => {
      const b = R(9, 40), d = R(5, 14);
      return { q: `Нэг улсад 1000 хүнд ${b} хүүхэд төрж, ${d} хүн нас барсан. Хүн амын байгалийн өсөлт хэдэн ‰ вэ?`, a: b - d, tol: 1e-3, u: "‰", ex: `${b} − ${d} = ${b - d}‰ (= ${fmt((b - d) / 10, 1)} %).` };
    },
    doubling: () => {
      const r = pick([0.5, 0.7, 1, 1.4, 2, 2.5, 3.5]);
      const t = 70 / r;
      return { q: `Хүн ам жилд ${fmt(r, 1)}%-иар өсвөл ойролцоогоор хэдэн жилд хоёр дахин нэмэгдэх вэ? («70-ын дүрэм»)`, a: t, tol: 0.03, u: "жил", ex: `70 ÷ ${fmt(r, 1)} ≈ ${fmt(t, 0)} жил.` };
    },
    pct_share: () => {
      const c = pick([["Монголын хүн ам 3,59 сая; Улаанбаатарт", 3.59, [1.6, 1.75], "сая хүн"], ["2025 оны экспорт 15,7 тэрбум $; үүнээс нүүрс", 15.7, [5.5, 6.5], "тэрбум $"], ["Нийт 156,4 сая га газрын бэлчээр", 156.4, [105, 112], "сая га"], ["Ангийн 32 сурагчаас газарзүйд дуртай нь", 32, [18, 28], "сурагч"]]);
      const p = +(c[2][0] + Math.random() * (c[2][1] - c[2][0])).toFixed(c[1] > 100 ? 0 : 2), s = p / c[1] * 100;
      return { q: `(Ойролцоо тоо) ${c[0]} ${String(p).replace(".", ",")} ${c[3]}. Хэдэн хувь вэ?`, a: s, tol: 0.01, u: "%", ex: `${String(p).replace(".", ",")} ÷ ${String(c[1]).replace(".", ",")} × 100 ≈ ${fmt(s, 1)}%.` };
    },
    pct_change: () => {
      const c = pick([["Нүүрсний экспорт", [60, 95], "сая т"], ["Улаанбаатарын хүн ам", [1.3, 1.7], "сая"], ["Оюу толгойн зэс", [150, 450], "мянган т"], ["Японы төрөлт", [0.65, 0.75], "сая"], ["Хөвсгөл нуурын жуулчид", [80, 160], "мянга"]]);
      const a = +(c[1][0] + Math.random() * (c[1][1] - c[1][0])).toFixed(2), b = +(a * (1 + (R(-25, 40) || 5) / 100)).toFixed(2), ch = (b - a) / a * 100;
      return { q: `(Жишээ тоо) ${c[0]} ${String(a).replace(".", ",")} ${c[2]}-оос ${String(b).replace(".", ",")} ${c[2]} болжээ. Хэдэн хувиар өөрчлөгдсөн бэ? (буурсан бол хасах тэмдэгтэй)`, a: ch, tol: 0.03, abs: 0.15, u: "%", ex: `(${String(b).replace(".", ",")} − ${String(a).replace(".", ",")}) ÷ ${String(a).replace(".", ",")} × 100 ≈ ${fmt(ch, 1)}%.` };
    },
    gdp_pc: () => {
      const c = pick([["Монгол", 25.4, 3.59], ["Казахстан", 290, 20.3], ["Япон", 4100, 123], ["Өмнөд Солонгос", 1870, 51.7], ["Хятад", 19500, 1405]]);
      const v = c[1] * 1e9 / (c[2] * 1e6);
      return { q: `${c[0]}: ДНБ ≈ ${String(c[1]).replace(".", ",")} тэрбум $, хүн ам ≈ ${String(c[2]).replace(".", ",")} сая. Нэг хүнд ногдох ДНБ хэдэн $ вэ?`, a: v, tol: 0.02, u: "$", ex: `${String(c[1]).replace(".", ",")} тэрбум ÷ ${String(c[2]).replace(".", ",")} сая ≈ ${Math.round(v).toLocaleString("ru")} $.` };
    }
  };
  const MQ = $("#mathg .mq");
  if (MQ && D.math && D.math.length) {
    let next2 = function() {
      if (n >= 3) {
        MQ.innerHTML = "🎉 Хичээлийн 3 бодлого дууслаа! Сайн байна.";
        ip.hidden = true;
        ck.hidden = true;
        nx.hidden = true;
        $("#mathg .mu").textContent = "";
        fb.textContent = "";
        return;
      }
      cur = G[pick(D.math)]();
      n++;
      done2 = false;
      MQ.innerHTML = `<b>#${n}.</b> ${cur.q}`;
      ip.value = "";
      fb.textContent = "";
      fb.className = "mf";
      nx.hidden = true;
      ck.hidden = false;
      ip.disabled = false;
      ip.focus({ preventScroll: true });
      $("#mathg .mu").textContent = cur.u || "";
    }, check2 = function() {
      if (done2) return;
      const v = num(ip.value);
      if (isNaN(v)) {
        fb.textContent = "Тоо оруулна уу.";
        return;
      }
      const good = Math.abs(v - cur.a) <= Math.max(Math.abs(cur.a) * (cur.tol == null ? 0.02 : cur.tol), cur.abs || 0.051);
      done2 = true;
      ck.hidden = true;
      nx.hidden = false;
      ip.disabled = true;
      if (good) {
        ok++;
        str++;
        best = Math.max(best, str);
        fb.className = "mf good";
        fb.innerHTML = `✓ Зөв! ${str >= 3 ? "🔥 " + str + " дараалан! " : ""}<br><span>${cur.ex}</span>`;
      } else {
        str = 0;
        fb.className = "mf bad";
        fb.innerHTML = `✗ Буруу. Зөв хариу ≈ <b>${fmt(cur.a, 2)} ${cur.u || ""}</b><br><span>${cur.ex}</span>`;
      }
      st.textContent = `Зөв ${ok} / ${n} (нийт 3)`;
      fire("math", { ok: good, streak: str });
    };
    var next = next2, check = check2;
    const ip = $("#mathg input"), ck = $("#mathg .mc"), fb = $("#mathg .mf"), nx = $("#mathg .mn2"), st = $("#mathg .ms");
    let cur = null, n = 0, ok = 0, str = 0, best = 0, done2 = false;
    ck.onclick = check2;
    nx.onclick = next2;
    window.__gzm = () => cur && cur.a;
    ip.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        done2 ? next2() : check2();
      }
    });
    next2();
  }
  const wesc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const WKW = (D.concl && D.concl.kw || D.kw || []).slice(0, 8), wstem = (k) => k.toLowerCase().split(/\s+/).map((w) => w.slice(0, Math.max(4, Math.ceil(w.length * 0.7)))), wused = (t) => WKW.filter((k) => wstem(k).every((x) => t.toLowerCase().includes(x)));
  const NEG = /юу\s*ч\s+\S*(гүй|аагүй|ээгүй|оогүй|өөгүй)|мэдсэнгүй|мэдээгүй|мэдэхгүй|ойлгосонгүй|ойлгоогүй|сураагүй|сонирхолгүй|мэдэж аваагүй|мэдсэн зүйл алга|юу ч үгүй/i;
  const MP = {};
  (D.map && D.map.places || []).forEach((p) => MP[p[0]] = p);
  const hvw = (a, b) => {
    const r = Math.PI / 180, x = Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[2] - a[2]) * r / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(x));
  };
  $$(".wm").forEach((c) => {
    const k = c.dataset.k, a = $("input", c), t = $("textarea", c), b = $("button", c), o = $(".wo", c);
    const s = store.get(k);
    if (s) {
      try {
        const j = JSON.parse(s);
        a && (a.value = j.a || "");
        t.value = j.t || "";
        o.textContent = "✓ Хадгалсан";
      } catch (e) {
      }
    }
    if (k !== "news") {
      t.placeholder = "Би … гэдгийг мэдлээ, учир нь … (сайтаас олсон тоо, баримтаа оруул)";
      const rb = document.createElement("div");
      rb.className = "wrub";
      rb.style.cssText = "font-size:14px;margin:4px 0 8px";
      rb.innerHTML = (WKW.length ? '<div style="margin-bottom:4px">Түлхүүр үгс (дор хаяж 1-ийг ашигла): ' + WKW.map((x) => `<span class="wk" data-k="${wesc(x)}" style="display:inline-block;margin:2px;padding:2px 8px;border-radius:999px;background:#eef3f6">${wesc(x)}</span>`).join("") + "</div>" : "") + '<ul style="margin:0;padding-left:18px"><li data-r="w">8+ үгтэй, утгатай өгүүлбэр</li><li data-r="k">Хичээлийн түлхүүр үг эсвэл сайтаас олсон тоо/баримт</li><li data-r="u">«Учир нь» гэж шалтгаанаа тайлбарласан</li><li data-r="n">Шинээр мэдсэн зүйлээ тодорхой бичсэн («юу ч мэдээгүй» биш)</li></ul>';
      t.after(rb);
      const R2 = { w: (v) => window.gzTextOk(v, { min: 8, need: 0 }).ok, k: (v) => wused(v).length >= 1 || /\d/.test(v), u: (v) => /учир|шалтгаан|тул\b|учраас|иймээс/i.test(v), n: (v) => v.trim().length > 0 && !NEG.test(v) };
      const ck = () => {
        const v = t.value;
        let all = true;
        $$("li", rb).forEach((li) => {
          const g = R2[li.dataset.r](v);
          li.style.color = g ? "#1e7b3c" : "";
          li.style.listStyle = g ? '"✓ "' : "";
          if (!g) all = false;
        });
        $$(".wk", rb).forEach((x) => x.style.background = wused(v).includes(x.dataset.k) ? "#c8e6c9" : "#eef3f6");
        return all;
      };
      t.addEventListener("input", ck);
      ck();
      c._ck = ck;
    }
    b.onclick = () => {
      const av = a ? a.value.trim() : "x", tv = t.value.trim();
      if (a && av.length < 2) {
        o.textContent = "Олсон хариугаа бичнэ үү.";
        return;
      }
      const ab = c.querySelector("label") && c.querySelector("label").textContent.match(/«([^»]+)»–«([^»]+)» шулуун зай/);
      if (ab && MP[ab[1]] && MP[ab[2]]) {
        const d = hvw(MP[ab[1]], MP[ab[2]]), v = parseFloat(av.replace(/\s/g, "").replace(",", "."));
        if (isNaN(v)) {
          o.textContent = "Зайг тоогоор (км) бич.";
          return;
        }
        if (Math.abs(v - d) > Math.max(10, d * 0.08)) {
          c._bad = (c._bad || 0) + 1;
          o.textContent = (v > d * 2 || v < d / 2 ? "Маш их зөрүүтэй — " : "Зөрүүтэй — ") + "Google Earth-д линейкээр хоёр цэгийн хооронд шулуун шугам татаж дахин хэмж.";
          return;
        }
      }
      if (k !== "news") {
        if (!c._ck()) {
          o.textContent = "«Би юу шинээр мэдсэн бэ?» хэсгийн шалгуурыг бүгдийг хангана уу (доорх жагсаалт ногоон болох ёстой).";
          return;
        }
      } else {
        const r = window.gzTextOk(tv, { min: 8, need: 0 });
        if (!r.ok || NEG.test(tv)) {
          o.textContent = r.ok ? "Мэдээнээс юу ойлгосноо тодорхой бич." : r.msg;
          return;
        }
      }
      store.set(k, JSON.stringify({ a: av, t: tv }));
      o.textContent = "✓ Хадгаллаа";
      fire(k, { v: k === "news" ? 15 : 30, txt: (a ? av + " — " : "") + tv, msg: k === "news" ? "мэдээ товчиллоо" : "цахим судалгаа" });
    };
  });
})();
(function() {
  const D = JSON.parse((document.getElementById("gzd") || {}).textContent || "{}");
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const fire = (k, o) => document.dispatchEvent(new CustomEvent("gzx", { detail: Object.assign({ k }, o) }));
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const shuf = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmt = (x, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d).replace(".", ",");
  const num = (v) => parseFloat(String(v).replace(/\s/g, "").replace(",", "."));
  const learnBox = (host, anchor, head, body, ask, opts, right, onOk) => {
    host.classList.add("lk");
    const L = document.createElement("div");
    L.className = "blearn";
    L.innerHTML = `<div class="bl1">${head}</div><div class="bl2">${body}</div><div class="bl3">🔁 Бататгах: ${ask}</div><div class="blo">${opts.map((t, i) => `<button data-i="${i}">${esc(t)}</button>`).join("")}</div><div class="bl4"></div>`;
    anchor.after(L);
    L.scrollIntoView({ block: "center", behavior: "smooth" });
    L.querySelector(".blo").onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (+b.dataset.i === right) {
        L.remove();
        host.classList.remove("lk");
        onOk();
      } else {
        b.classList.add("no");
        L.querySelector(".bl4").textContent = "Дээрх тайлбарыг дахин уншаад сонго.";
      }
    };
  };
  window.gzLearnBox = learnBox;
  const B = $("#build"), BD = D.build;
  if (B && BD) {
    const out = $(".bout", B), hb = $(".bhint", B), rv = $("#learn .reveal");
    let sel = null, tries = 0, first = null, hl = 3;
    const hUse = () => {
      if (hl <= 0) {
        out.textContent = "💡 Тусламж дууссан (3/3). Тайлбар, слайдаа ашиглаад өөрөө бод.";
        return false;
      }
      hl--;
      hb.textContent = `💡 Тусламж (${hl})`;
      if (!hl) hb.disabled = true;
      return true;
    };
    const done = (sc) => {
      out.textContent = "🎉 Гайхалтай! Та мэдлэгээ өөрөө бүтээлээ. Доор бүрэн тайлбар нээгдлээ.";
      $(".bchk", B).hidden = true;
      hb.hidden = true;
      if (rv) {
        rv.hidden = false;
        rv.classList.add("reveal");
      }
      fire("build", { v: 30, sk: "build", sc, msg: "мэдлэг бүтээлээ" });
    };
    if (BD.mode === "cat") {
      const pool = $(".pool", B), bins = $(".bins", B);
      bins.innerHTML = BD.cats.map((c, i) => `<div class="bin" data-c="${i}" style="--k:${c.k}"><h4>${esc(c.f)}</h4><div class="in"></div></div>`).join("");
      pool.innerHTML = shuf(BD.chips.map((c, i) => __spreadProps(__spreadValues({}, c), { i }))).map((c) => `<button class="chip" data-c="${c.c}" data-i="${c.i}">${esc(c.t)}</button>`).join("");
      B.addEventListener("click", (ev) => {
        const ch = ev.target.closest(".chip"), bin = ev.target.closest(".bin");
        if (bin && sel && sel !== ch) {
          $(".in", bin).appendChild(sel);
          sel.classList.remove("sel");
          sel = null;
          return;
        }
        if (ch) {
          if (ch.closest(".bin")) {
            pool.appendChild(ch);
            ch.classList.remove("sel", "bad", "ok");
            sel = null;
            return;
          }
          $$(".chip.sel", B).forEach((x) => x.classList.remove("sel"));
          ch.classList.add("sel");
          sel = ch;
          return;
        }
      });
      $(".bchk", B).onclick = () => {
        if ($$(".chip", pool).length) {
          out.textContent = `Эхлээд бүх картыг байрлуул (${$$(".chip", pool).length} үлдсэн).`;
          return;
        }
        tries++;
        let bad = 0, tot = 0;
        $$(".bin", B).forEach((b) => $$(".chip", b).forEach((ch) => {
          tot++;
          if (ch.dataset.c !== b.dataset.c) {
            bad++;
            ch.classList.add("bad");
          } else ch.classList.add("ok");
        }));
        if (first == null) first = Math.round((tot - bad) / tot * 100);
        if (!bad) return done(first);
        out.textContent = `${tot - bad}/${tot} зөв. Буруу картуудыг нэг нэгээр нь тайлбарлая.`;
        hb.hidden = false;
        const W = $$(".chip.bad", B);
        const step = () => {
          const ch = W.shift();
          if (!ch) {
            out.textContent = "✓ Алдаагаа ойлгож заслаа. Үлдсэнийг шалгаад дахин «Шалгах» дар.";
            if (!$$(".chip", pool).length) $(".bchk", B).click();
            return;
          }
          const c = +ch.dataset.c, cat = BD.cats[c], wb = BD.cats[+ch.closest(".bin").dataset.c];
          ch.classList.remove("bad");
          learnBox(
            B,
            $(".brow", B),
            `❌ «${esc(ch.textContent)}» нь «${esc(wb.f)}» биш.`,
            `📖 Зөв нь <b>${esc(cat.f)}</b>: ${esc(cat.r || "")}${cat.x ? ` (жишээ: ${esc(cat.x)})` : ""}<br>↔ Харин <b>${esc(wb.f)}</b> гэдэг нь: ${esc(wb.r || "")}${wb.x ? ` (жишээ: ${esc(wb.x)})` : ""}<br>Ялгааг нь анзаар: карт аль ангиллын онцлогийг илэрхийлж байна вэ?`,
            `«${esc(ch.textContent)}» аль ангилалд хамаарах вэ?`,
            BD.cats.map((x) => x.f),
            c,
            () => {
              $(`.bin[data-c="${c}"] .in`, B).appendChild(ch);
              ch.classList.add("ok");
              step();
            }
          );
        };
        step();
      };
      hb.onclick = () => {
        const ch = $(".chip", pool);
        if (!ch || !hUse()) return;
        const b = $(`.bin[data-c="${ch.dataset.c}"] .in`, B);
        b.appendChild(ch);
        ch.classList.add("ok");
        out.textContent = "💡 Нэг картыг зөв байранд нь тавилаа.";
      };
    } else {
      const seq = $(".seq", B), pool = $(".pool", B), N = BD.items.length;
      seq.innerHTML = BD.items.map((_, i) => `<div class="slot" data-i="${i}"><b>${i + 1}</b><span></span></div>`).join("");
      pool.innerHTML = shuf(BD.items.map((t, i) => ({ t, i }))).map((c) => `<button class="chip" data-i="${c.i}">${esc(c.t)}</button>`).join("");
      B.addEventListener("click", (ev) => {
        const ch = ev.target.closest(".chip"), sl = ev.target.closest(".slot");
        if (ch && ch.closest(".pool")) {
          const free = $$(".slot", B).find((s) => !$(".chip", s));
          if (free) {
            $("span", free).appendChild(ch);
          }
          return;
        }
        if (sl) {
          const c = $(".chip", sl);
          if (c) {
            pool.appendChild(c);
            c.classList.remove("bad", "ok");
          }
        }
      });
      $(".bchk", B).onclick = () => {
        const sl = $$(".slot", B);
        if (sl.some((s) => !$(".chip", s))) {
          out.textContent = "Эхлээд бүх үе шатыг байрлуул.";
          return;
        }
        tries++;
        let bad = 0;
        sl.forEach((s, i) => {
          const c = $(".chip", s);
          if (+c.dataset.i !== i) {
            bad++;
            c.classList.add("bad");
          } else c.classList.add("ok");
        });
        if (first == null) first = Math.round((N - bad) / N * 100);
        if (!bad) return done(first);
        out.textContent = `${N - bad}/${N} зөв байрлалтай. Буруу үе шатуудыг тайлбарлая.`;
        hb.hidden = false;
        sl.forEach((s) => {
          const c = $(".chip.bad", s);
          if (c) {
            c.classList.remove("bad");
            pool.appendChild(c);
          }
        });
        const W = $$(".chip", pool);
        const step = () => {
          const ch = W.shift();
          if (!ch) {
            out.textContent = "✓ Дарааллыг ойлголоо. «Шалгах» дарж баталгаажуул.";
            return;
          }
          const i = +ch.dataset.i, R = BD.r || [];
          learnBox(
            B,
            $(".brow", B),
            `❌ «${esc(ch.textContent)}» буруу байранд байсан.`,
            `📖 Энэ бол <b>${i + 1}-р</b> үе шат${R[i] ? ": " + esc(R[i]) : ""}.${i > 0 ? `<br>Өмнө нь: «${esc(BD.items[i - 1])}»` : "<br>Энэ нь үйл явцын <b>эхлэл</b>."}${i < N - 1 ? `<br>Дараа нь: «${esc(BD.items[i + 1])}»` : "<br>Энэ нь үйл явцын <b>төгсгөл</b>."}`,
            `«${esc(ch.textContent)}» хэддүгээр үе шат вэ?`,
            BD.items.map((_, k) => k + 1 + "-р"),
            i,
            () => {
              const s = sl[i], o = $(".chip", s);
              if (o && o !== ch) {
                pool.appendChild(o);
                W.push(o);
              }
              $("span", s).appendChild(ch);
              ch.classList.add("ok");
              step();
            }
          );
        };
        step();
      };
      hb.onclick = () => {
        if (!hUse()) return;
        const sl = $$(".slot", B);
        for (let i = 0; i < N; i++) {
          const c = $(".chip", sl[i]);
          if (c && +c.dataset.i === i) continue;
          if (c) pool.appendChild(c);
          const r = $(`.pool .chip[data-i="${i}"]`, B) || $$(".chip", B).find((x) => +x.dataset.i === i);
          $("span", sl[i]).appendChild(r);
          r.classList.add("ok");
          break;
        }
        out.textContent = "💡 Нэг үе шатыг зөв байранд нь тавилаа.";
      };
    }
  }
  const LB = $("#lab"), DS = D.lab;
  if (LB && DS) {
    let s12 = function() {
      step(0);
      const ord = shuf(DS.v.map((v, i) => i)), mx = DS.v.indexOf(Math.max(...DS.v)), mn = DS.v.indexOf(Math.min(...DS.v));
      const part = (i) => `<b>${esc(DS.l[i])}</b> — ${fmt(DS.v[i], dec)} ${esc(DS.u)}`;
      const txt = `«${esc(DS.t)}» гэсэн судалгаанд: хамгийн их утга нь ${part(mx)}, хамгийн бага нь ${part(mn)} байжээ. ` + (n > 2 ? `Бусад нь: ${ord.filter((i) => i !== mx && i !== mn).map(part).join("; ")}.` : "") + ` <span style="color:#7b8a95;font-size:14px">(Эх сурвалж: ${esc(DS.s)})</span>`;
      body.innerHTML = `<h3>1. Текстээс хүснэгт гарга</h3><p class="txt">${txt}</p><table><tr><th>${/^\d{4}$/.test(DS.l[0]) ? "Он" : "Нэр"}</th><th>Утга (${esc(DS.u)})</th></tr>${DS.l.map((l, i) => `<tr><td>${esc(l)}</td><td><input inputmode="text" data-i="${i}"></td></tr>`).join("")}</table><button class="lgo">Шалгах</button> <span class="lres"></span>`;
      let first = null;
      $(".lgo", body).onclick = () => {
        let ok = 0;
        $$("input", body).forEach((inp) => {
          const v = num(inp.value), t = DS.v[+inp.dataset.i];
          const g = !isNaN(v) && Math.abs(v - t) <= tol(t);
          inp.className = g ? "ok" : "bad";
          if (g) ok++;
        });
        if (first == null) first = Math.round(ok / n * 100);
        if (ok === n) {
          fire("convert", { v: 20, sk: "convert", sc: first, msg: "текст → хүснэгт" });
          $(".lres", body).textContent = "✓ Бүгд зөв!";
          setTimeout(s22, 700);
        } else $(".lres", body).textContent = `${ok}/${n} зөв. Улаан нүдийг текстээс дахин уншаарай.`;
      };
    }, s22 = function() {
      step(1);
      const isT = DS.l.every((l) => /^\d{4}/.test(String(l))), sum = DS.v.reduce((a, b) => a + b, 0), isP = /%|хувь/.test(DS.u) && Math.abs(sum - 100) <= 2.5 && n <= 7;
      const TY = isP ? "pie" : isT ? "line" : "bar", TN = { bar: "Багана диаграмм", line: "Шугаман график", pie: "Дугуй диаграмм" };
      const WHY = { bar: "Ангиллын (улс, газар, салбар) утгыг хооронд нь харьцуулахад багана диаграмм тохиромжтой.", line: "Он, цаг хугацааны дагуух өөрчлөлтийг (өсөлт, бууралт) шугаман графикаар харуулна.", pie: "Нийлбэр нь 100% болох бүтэц, эзлэх хувийг дугуй диаграммаар харуулна." };
      const tbl = `<table><tr>${DS.l.map((l) => `<th>${esc(l)}</th>`).join("")}</tr><tr>${DS.v.map((v) => `<td>${fmt(v, dec)}</td>`).join("")}</tr></table>`;
      let first = null, errs = 0;
      const res = (t) => {
        $(".lres", body).innerHTML = t;
      };
      body.innerHTML = `<h3>2. Хүснэгтээс диаграмм байгуул</h3>${tbl}<p><b>2а.</b> Энэ өгөгдөлд аль төрлийн диаграмм хамгийн тохиромжтой вэ?</p><div class="tys">${["bar", "line", "pie"].map((t) => `<button data-t="${t}" style="margin:3px">${TN[t]}</button>`).join("")}</div><span class="lres"></span>`;
      $$(".tys button", body).forEach((b) => b.onclick = () => {
        if (b.dataset.t === TY) {
          res("✓ " + WHY[TY]);
          setTimeout(TY === "pie" ? pie : axes, 900);
        } else {
          errs++;
          b.style.background = "#f8d7da";
          res("✗ " + WHY[b.dataset.t].replace(/тохиромжтой\.|харуулна\./, "хэрэглэнэ.") + " Энэ өгөгдлийг дахин хар.");
        }
      });
      let MXs = 0, IVs = 0;
      function axes() {
        const dmax = Math.max(...DS.v);
        body.innerHTML = `<h3>2. Хүснэгтээс ${TN[TY].toLowerCase()} байгуул</h3>${tbl}<p><b>2б.</b> Диаграммын бүтцийг бөглө:</p>
   <p>Гарчиг: <input class="ti" style="width:96%" placeholder="Юуг, хаана, хэзээ харуулж буй вэ?"></p>
   <p>Босоо тэнхлэгийн нэр (нэгжтэй): <input class="yl" style="width:60%" placeholder="жиш: Хүн ам, сая хүн"></p>
   <p>Босоо тэнхлэгийн дээд утга: <input class="ym" inputmode="text" style="width:110px"> &nbsp; Хуваарийн алхам: <input class="yi" inputmode="text" style="width:110px"></p>
   <p style="font-size:14px;color:#5b7180">Шаардлага: дээд утга нь хамгийн их утгаас (${fmt(dmax, dec)}) их боловч 2 дахин хэтрэхгүй; алхам нь дээд утгыг 4–10 тэнцүү хэсэгт яг хуваана (жиш: 1, 2, 5, 10, 20, 50…).</p>
   <button class="lgo">Шалгах</button> <span class="lres"></span>`;
        $(".lgo", body).onclick = () => {
          const ti = $(".ti", body).value.trim().toLowerCase(), yl = $(".yl", body).value.trim().toLowerCase(), mx = num($(".ym", body).value), iv = num($(".yi", body).value), E = [];
          const kw = String(DS.t).toLowerCase().match(/[а-яөүёa-z]{4,}/g) || [];
          if (ti.length < 8 || kw.filter((w) => ti.includes(w.slice(0, 5))).length < Math.min(2, kw.length)) E.push("Гарчиг өгөгдлийн сэдвийг («" + esc(DS.t) + "») илэрхийлэхгүй байна.");
          const u = String(DS.u).toLowerCase().replace(/[^а-яөүёa-z%$°²]/g, "");
          if (!yl || u && !yl.replace(/\s/g, "").includes(u.slice(0, 4))) E.push("Тэнхлэгийн нэрэнд хэмжих нэгж (" + esc(DS.u) + ") байх ёстой.");
          if (isNaN(mx) || mx < dmax) E.push("Дээд утга хамгийн их утгаас бага байна — багана таслагдана.");
          else if (mx > dmax * 2) E.push("Дээд утга хэт их — диаграмм шахагдаж, ялгаа харагдахгүй.");
          if (isNaN(iv) || iv <= 0) E.push("Хуваарийн алхмаа бич.");
          else if (!isNaN(mx)) {
            const d = mx / iv;
            if (Math.abs(d - Math.round(d)) > 1e-6 || d < 4 || d > 10) E.push(`Алхам ${fmt(iv, 2)} нь ${fmt(mx, 2)}-г 4–10 тэнцүү хэсэгт хуваахгүй байна (${fmt(d, 2)} хэсэг).`);
          }
          if (E.length) {
            errs++;
            res("✗ " + E.join("<br>✗ "));
            return;
          }
          MXs = mx;
          IVs = iv;
          res("✓ Бүтэц зөв!");
          setTimeout(plot, 700);
        };
      }
      function plot() {
        const mx = MXs, iv = IVs, stp = iv / 10, tl = iv / 20 + 1e-9, vals = DS.v.map(() => 0), Wd = 380, Hd = 250, x0 = 50, y0 = 215, ph = 190, yy = (v) => y0 - v / mx * ph, cw = (Wd - x0 - 10) / n, cx = (i) => x0 + (i + 0.5) * cw, bw2 = Math.min(44, cw * 0.6);
        const yl = $(".yl", body) ? $(".yl", body).value : DS.u, ti = $(".ti", body) ? $(".ti", body).value : DS.t;
        const svgP = () => {
          let g = "";
          for (let v = 0; v <= mx + 1e-9; v += iv) {
            g += `<line x1="${x0}" x2="${Wd - 6}" y1="${yy(v)}" y2="${yy(v)}" stroke="#d7e1e7"/><text x="${x0 - 4}" y="${yy(v) + 4}" text-anchor="end" font-size="10" fill="#5b7180">${fmt(v, iv < 1 ? 2 : iv < 10 && dec ? 1 : 0)}</text>`;
            for (let j = 1; j < 10 && v + j * stp < mx - 1e-9; j++) g += `<line x1="${x0 - 3}" x2="${x0}" y1="${yy(v + j * stp)}" y2="${yy(v + j * stp)}" stroke="#90a4b0"/>`;
          }
          let m = "";
          if (TY === "bar") m = vals.map((v, i) => `<rect class="bar" data-i="${i}" x="${cx(i) - bw2 / 2}" y="${yy(v)}" width="${bw2}" height="${Math.max(0, y0 - yy(v))}" fill="#f2a541" rx="3"/>`).join("");
          else m = `<polyline points="${vals.map((v, i) => cx(i) + "," + yy(v)).join(" ")}" fill="none" stroke="#f2a541" stroke-width="2.5"/>` + vals.map((v, i) => `<circle data-i="${i}" cx="${cx(i)}" cy="${yy(v)}" r="6" fill="#f2a541" stroke="#fff" stroke-width="2"/>`).join("");
          return `<svg viewBox="0 0 ${Wd} ${Hd}" style="touch-action:none"><text x="${Wd / 2}" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#17324a">${esc(ti.slice(0, 60))}</text><text x="10" y="${y0 - ph / 2}" font-size="10" fill="#5b7180" transform="rotate(-90 10 ${y0 - ph / 2})" text-anchor="middle">${esc(yl.slice(0, 30))}</text>${g}<line x1="${x0}" x2="${x0}" y1="${y0 - ph}" y2="${y0}" stroke="#607d8b"/><line x1="${x0}" x2="${Wd - 6}" y1="${y0}" y2="${y0}" stroke="#607d8b"/>${m}${DS.l.map((l, i) => `<text x="${cx(i)}" y="${y0 + 13}" text-anchor="middle" font-size="${n > 5 ? 8.5 : 10}" fill="#17324a">${esc(String(l).length > 11 ? String(l).slice(0, 10) + "…" : l)}</text>`).join("")}</svg>`;
        };
        body.innerHTML = `<h3>2. ${TN[TY]} — утгыг нарийн тавих</h3>${tbl}<p><b>2в.</b> ${TY === "bar" ? "Баганын орой" : "Цэг"} бүрийг өөрийн хуваариар яг тавь: чирэх, эсвэл доорх нүдэнд утгыг бичих. Нарийвчлал: жижиг хуваарийн хагас (±${fmt(tl, 3)} ${esc(DS.u)}).</p><div class="ch"></div>
   <div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0">${DS.l.map((l, i) => `<label style="white-space:nowrap;font-size:14px">${esc(String(l).slice(0, 10))} <input class="pv" data-i="${i}" inputmode="text" style="width:70px"></label>`).join("")}</div>
   <button class="lgo">Шалгах</button> <span class="lres"></span>`;
        const draw = () => {
          $(".ch", body).innerHTML = svgP();
          bind();
        };
        const set = (i, v, fromInp) => {
          vals[i] = Math.max(0, Math.min(mx, fromInp ? v : Math.round(v / stp) * stp));
          if (!fromInp) {
            const pi = $(`.pv[data-i="${i}"]`, body);
            if (pi) pi.value = fmt(vals[i], stp < 1 ? 2 : 0);
          }
          draw();
        };
        let drag = null;
        const bind = () => {
          const sv = $(".ch svg", body);
          const vy = (ev) => {
            const p = sv.createSVGPoint();
            p.x = ev.clientX;
            p.y = ev.clientY;
            const m = p.matrixTransform(sv.getScreenCTM().inverse());
            return { x: m.x, v: (y0 - m.y) / ph * mx };
          };
          sv.onpointerdown = (ev) => {
            const m = vy(ev);
            const i = Math.max(0, Math.min(n - 1, Math.floor((m.x - x0) / cw)));
            drag = i;
            sv.setPointerCapture(ev.pointerId);
            set(i, m.v);
          };
          sv.onpointermove = (ev) => {
            if (drag != null) set(drag, vy(ev).v);
          };
          sv.onpointerup = () => {
            drag = null;
          };
        };
        $$(".pv", body).forEach((inp) => inp.onchange = () => {
          const v = num(inp.value);
          if (!isNaN(v)) set(+inp.dataset.i, v, true);
        });
        draw();
        $(".lgo", body).onclick = () => {
          let ok = 0;
          DS.v.forEach((t, i) => {
            const g = Math.abs(vals[i] - t) <= tl;
            const pi = $(`.pv[data-i="${i}"]`, body);
            if (pi) {
              pi.classList.toggle("ok", g);
              pi.classList.toggle("bad", !g);
            }
            if (g) ok++;
          });
          if (first == null) first = Math.max(0, Math.round(ok / n * 100) - errs * 10);
          if (ok === n) finish();
          else res(`${ok}/${n} утга нарийвчлалд таарсан. Улаан нүдний утгыг хүснэгттэй яг тааруул (±${fmt(tl, 3)}).`);
        };
      }
      function pie() {
        body.innerHTML = `<h3>2. Дугуй диаграмм — салбарын өнцөг</h3>${tbl}<p><b>2б.</b> Салбар бүрийн төв өнцгийг тооцоол: <b>өнцөг = хувь × 3,6°</b>. Нарийвчлал ±1°. Нийлбэр нь 360° болох ёстой.</p>
   <div style="display:flex;flex-wrap:wrap;gap:6px">${DS.l.map((l, i) => `<label style="white-space:nowrap;font-size:14px">${esc(String(l).slice(0, 12))} <input class="pa" data-i="${i}" inputmode="text" style="width:64px">°</label>`).join("")}</div>
   <div class="ch"></div><button class="lgo">Шалгах</button> <span class="lres"></span>`;
        const tot = sum, ang = DS.v.map((v) => v / tot * 360), COL = ["#1b7a8c", "#f2a541", "#c62828", "#2e7d32", "#6a1b9a", "#1565c0", "#8d6e63"];
        const drawPie = (a) => {
          let s0 = -90, g = "";
          a.forEach((d, i) => {
            if (!(d > 0)) return;
            const r = 90, cx = 110, cy = 105, e = s0 + d, la = d > 180 ? 1 : 0, P = (t) => [cx + r * Math.cos(t * Math.PI / 180), cy + r * Math.sin(t * Math.PI / 180)], [x1, y1] = P(s0), [x2, y2] = P(e);
            g += `<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${la} 1 ${x2},${y2} Z" fill="${COL[i % 7]}" stroke="#fff"/>`;
            s0 = e;
          });
          $(".ch", body).innerHTML = `<svg viewBox="0 0 330 210">${g}${DS.l.map((l, i) => `<rect x="220" y="${20 + i * 22}" width="12" height="12" fill="${COL[i % 7]}"/><text x="236" y="${30 + i * 22}" font-size="11">${esc(String(l).slice(0, 14))}</text>`).join("")}</svg>`;
        };
        $$(".pa", body).forEach((x) => x.oninput = () => drawPie($$(".pa", body).map((y2) => num(y2.value) || 0)));
        drawPie(DS.v.map(() => 0));
        const PA = [...body.querySelectorAll(".pa")];
        $(".lgo", body).onclick = () => {
          let ok = 0;
          const a = PA.map((y2) => num(y2.value));
          a.forEach((v, i) => {
            const g = !isNaN(v) && Math.abs(v - ang[i]) <= 1;
            PA[i].classList.toggle("ok", g);
            PA[i].classList.toggle("bad", !g);
            if (g) ok++;
          });
          const s = a.reduce((x, y2) => x + (y2 || 0), 0);
          if (first == null) first = Math.max(0, Math.round(ok / n * 100) - errs * 10);
          if (ok === n && Math.abs(s - 360) <= 2) finish();
          else res(`${ok}/${n} өнцөг зөв, нийлбэр ${fmt(s, 1)}°. Жиш: ${fmt(DS.v[0], dec)}% × 3,6 = ${fmt(ang[0], 1)}°.`);
        };
      }
      function finish() {
        fire("chart", { v: 30, sk: "chart", sc: first == null ? 100 : first, msg: "диаграмм байгууллаа" });
        res("✓ " + TN[TY] + " нарийн, зөв байгуулагдлаа!");
        setTimeout(s32, 900);
      }
    }, s32 = function() {
      step(2);
      const mx = DS.v.indexOf(Math.max(...DS.v)), a = shuf(DS.v.map((v, i) => i)).slice(0, 2), [i1, i2] = a, mn = DS.v.indexOf(Math.min(...DS.v));
      const dif = Math.abs(DS.v[i1] - DS.v[i2]), rat = DS.v[mn] > 0 ? DS.v[mx] / DS.v[mn] : null;
      const Q = [{ q: "Аль нь хамгийн их утгатай вэ?", type: "pick", a: mx }, { q: `«${DS.l[i1]}» ба «${DS.l[i2]}»-ийн зөрүү хэд вэ? (${DS.u})`, type: "num", a: dif }];
      if (rat && mx !== mn) Q.push({ q: `Хамгийн их нь хамгийн багаасаа хэдэн дахин их вэ? (0,1 нарийвчлалтай)`, type: "num", a: rat, t: 0.05 });
      else Q.push({ q: `«${DS.l[mn]}»-ийн утга хэд вэ?`, type: "num", a: DS.v[mn] });
      body.innerHTML = `<h3>3. Графикийг уншиж хариул</h3><div class="ch">${svgChart(DS.v)}</div>` + Q.map((q, k) => `<div class="q3" data-k="${k}"><b>${k + 1}. ${esc(q.q)}</b><br>${q.type === "pick" ? DS.l.map((l, i) => `<button data-v="${i}">${esc(l)}</button>`).join("") : '<input inputmode="text">'}<span class="r"></span></div>`).join("") + '<button class="lgo">Шалгах</button> <span class="lres"></span>';
      const pick = {};
      $$(".q3 button", body).forEach((b) => b.onclick = () => {
        const k = b.closest(".q3").dataset.k;
        pick[k] = +b.dataset.v;
        $$("button", b.closest(".q3")).forEach((x) => x.style.outline = "");
        b.style.outline = "3px solid #f2a541";
      });
      let first = null;
      $(".lgo", body).onclick = () => {
        let ok = 0;
        Q.forEach((q, k) => {
          const d = $(`.q3[data-k="${k}"]`, body), r = $(".r", d);
          let g;
          if (q.type === "pick") g = pick[k] === q.a;
          else {
            const v = num($("input", d).value);
            g = !isNaN(v) && Math.abs(v - q.a) <= Math.max(Math.abs(q.a) * (q.t ? 0.08 : 0), MX * 0.04, 10 ** -dec / 2 + 1e-3);
          }
          r.textContent = g ? " ✓" : " ✗";
          if (g) ok++;
        });
        if (first == null) first = Math.round(ok / Q.length * 100);
        if (ok === Q.length) {
          fire("read", { v: 20, sk: "read", sc: first, msg: "график уншлаа" });
          $(".lres", body).textContent = "✓ Гурвуулаа зөв!";
          setTimeout(s42, 800);
        } else $(".lres", body).textContent = `${ok}/${Q.length} зөв. Графикийн тэнхлэг, утгыг дахин хар.`;
      };
    }, s42 = function() {
      step(3);
      const L = DS.l, V = DS.v, u = DS.u || "", N = V.length;
      const temporal = L.some((x) => /\d/.test(x));
      const mx = Math.max(...V), mn = Math.min(...V), imx = V.indexOf(mx), imn = V.indexOf(mn);
      const TR = ["Тасралтгүй өссөн", "Тасралтгүй буурсан", "Эхлээд өсөөд, дараа нь буурсан", "Эхлээд буураад, дараа нь өссөн", "Хэлбэлзэлтэй (тогтмол чиг алга)"];
      const trend = () => {
        const d = V.slice(1).map((v, i) => v - V[i]);
        if (d.every((x) => x >= 0)) return 0;
        if (d.every((x) => x <= 0)) return 1;
        const pk = imx > 0 && imx < N - 1 && V.slice(0, imx).every((v, i) => i === 0 || v >= V[i - 1] - (mx - mn) * 0.1) && V.slice(imx).every((v, i, a) => i === 0 || v <= a[i - 1] + (mx - mn) * 0.1);
        const vl = imn > 0 && imn < N - 1 && V.slice(0, imn).every((v, i) => i === 0 || v <= V[i - 1] + (mx - mn) * 0.1) && V.slice(imn).every((v, i, a) => i === 0 || v >= a[i - 1] - (mx - mn) * 0.1);
        return pk && !vl ? 2 : vl && !pk ? 3 : 4;
      };
      const srt = V.map((v, i) => [v, i]).sort((x, y) => y[0] - x[0]), second = srt[1][0];
      const sel = (c, o) => `<select class="${c}" style="font:inherit;padding:4px;border-radius:6px"><option value="">— сонго —</option>${o.map((x, j) => `<option value="${j}">${esc(x)}</option>`).join("")}</select>`;
      const inp = (c) => `<input class="${c}" inputmode="decimal" autocomplete="off" style="font:inherit;width:110px;padding:4px;border-radius:6px;border:1px solid #c9d3da"> ${esc(u)}`;
      body.innerHTML = `<h3>4. Графикийг дүрсэлж бич</h3><div class="ch">${svgChart(V)}</div>
<p class="note">📐 <b>Дүрсэлж бич</b> — чиг хандлага, тоо баримт, онцгой утгыг нэрлэнэ. Жишээ: «2020 онд 76% байсан бол 2025 онд 81,9% болж, 5,9 нэгж хувиар нэмэгдсэн.»</p>
<div class="dsf" style="display:grid;gap:8px;margin:8px 0">
 <div data-r="a">1. Хамгийн их утга: ${sel("dmx", L)} — ${inp("vmx")}</div>
 <div data-r="b">2. Хамгийн бага утга: ${sel("dmn", L)} — ${inp("vmn")}</div>
 <div data-r="c">3. Хамгийн их ба хамгийн багын зөрүү: ${inp("vdf")}</div>
 <div data-r="d">4. ${temporal ? "Ерөнхий чиг хандлага: " + sel("dtr", TR) : "Хоёрдугаарт их утгатай нь: " + sel("d2", L)}</div>
</div><button class="lgo">Шалгах</button> <span class="lres"></span><p class="dsum note" hidden></p>`;
      const G = (c) => ($("." + c, body) || {}).value || "", nv = (c) => num(G(c)), tl = (v) => Math.max(Math.abs(v) * 0.03, STEP, 10 ** -dec / 2);
      let first = null;
      $(".lgo", body).onclick = () => {
        const R = {
          a: G("dmx") !== "" && V[+G("dmx")] === mx && Math.abs(nv("vmx") - mx) <= tl(mx),
          b: G("dmn") !== "" && V[+G("dmn")] === mn && Math.abs(nv("vmn") - mn) <= tl(mn),
          c: Math.abs(nv("vdf") - (mx - mn)) <= tl(mx - mn) * 1.5,
          d: temporal ? G("dtr") !== "" && +G("dtr") === trend() : G("d2") !== "" && V[+G("d2")] === second
        };
        let ok = 0;
        $$(".dsf > div", body).forEach((d) => {
          const g = R[d.dataset.r];
          d.style.color = g ? "#1e7b3c" : "#b3261e";
          d.style.fontWeight = g ? "" : "700";
          if (g) ok++;
        });
        const sc = ok * 25;
        if (first == null) first = sc;
        if (ok < 3) {
          $(".lres", body).textContent = `${ok}/4 зөв. Улаан мөрийг графикаас дахин уншаарай (тэнхлэгийн нэгжийг хар).`;
          return;
        }
        const f = (v) => fmt(v, dec);
        const txt = `«${DS.t}»: хамгийн их нь ${L[imx]} (${f(mx)} ${u}), хамгийн бага нь ${L[imn]} (${f(mn)} ${u}), зөрүү ${f(mx - mn)} ${u}. ` + (temporal ? "Чиг хандлага: " + TR[trend()].toLowerCase() + "." : `Хоёрдугаарт их нь ${L[srt[1][1]]}.`);
        const sm = $(".dsum", body);
        sm.hidden = false;
        sm.textContent = "📝 Таны дүрслэл: " + txt;
        fire("explain", { v: 25, sk: "explain", sc: first, txt, msg: "графикийг дүрсэллээ" });
        $(".lres", body).textContent = ok === 4 ? "✓ Бүгд зөв! Лабораторийн бүх алхам дууслаа! 🎉" : "✓ 3/4 зөв — лаб дууслаа. Улаан мөрийг засаж дахин шалгаж болно.";
        st[3].className = "ok";
      };
    };
    var s1 = s12, s2 = s22, s3 = s32, s4 = s42;
    const body = $(".lbody", LB), st = $$(".lsteps span", LB), n = DS.v.length, dec = Math.max(...DS.v.map((v) => (String(v).split(".")[1] || "").length));
    const nice = (m) => {
      const p = 10 ** Math.floor(Math.log10(m));
      for (const k of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (k * p >= m) return k * p;
      return 10 * p;
    };
    const MX = nice(Math.max(...DS.v) * 1.05), STEP = MX / 40, W = 360, H = 230, X0 = 44, Y0 = 200, PH = 180;
    const y = (v) => Y0 - v / MX * PH, bw = Math.min(46, (W - X0 - 10) / n * 0.6), bx = (i) => X0 + (i + 0.5) * (W - X0 - 10) / n - bw / 2;
    const svgChart = (vals, { edit = false, labels = true } = {}) => {
      let g = "";
      for (let k = 0; k <= 5; k++) {
        const v = MX * k / 5;
        g += `<line x1="${X0}" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" stroke="#e1e8ed"/><text x="${X0 - 4}" y="${y(v) + 4}" text-anchor="end" font-size="10" fill="#5b7180">${fmt(v, MX < 10 ? 1 : 0)}</text>`;
      }
      const bars = vals.map((v, i) => `<rect class="bar" data-i="${i}" x="${bx(i)}" y="${y(v)}" width="${bw}" height="${Math.max(0, Y0 - y(v))}" rx="4" fill="${edit ? "#f2a541" : "#1b7a8c"}"/>` + (labels ? `<text x="${bx(i) + bw / 2}" y="${y(v) - 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#17324a" class="bv">${edit ? fmt(v, dec) : ""}</text>` : "") + `<text x="${bx(i) + bw / 2}" y="${Y0 + 13}" text-anchor="middle" font-size="${n > 5 ? 8.5 : 10}" fill="#17324a">${esc(DS.l[i].length > 12 ? DS.l[i].slice(0, 11) + "…" : DS.l[i])}</text>`).join("");
      return `<svg viewBox="0 0 ${W} ${H}">${g}<line x1="${X0}" x2="${X0}" y1="${Y0 - PH}" y2="${Y0}" stroke="#90a4b0"/><line x1="${X0}" x2="${W - 6}" y1="${Y0}" y2="${Y0}" stroke="#90a4b0"/><text x="6" y="12" font-size="10" fill="#5b7180">${esc(DS.u)}</text>${bars}</svg>`;
    };
    const step = (i) => {
      st.forEach((s, k) => {
        s.className = k < i ? "ok" : k === i ? "on" : "";
      });
    };
    const tol = (v) => Math.max(Math.abs(v) * 0.01, 10 ** -dec / 2 + 1e-9);
    s12();
  }
  const CN = $("#concl"), CD = D.concl;
  if (CN && CD) {
    const crs = $(".crs", CN), rate = {};
    crs.innerHTML = "<b>Амжилтын шалгуураар өөрийгөө үнэл:</b>" + CD.crit.map((c, i) => `<div class="cr" data-i="${i}"><span>${esc(c)}</span><button data-v="1">😟 Хараахан</button><button data-v="2">🙂 Ихэнхийг</button><button data-v="3">😎 Бүрэн</button></div>`).join("");
    crs.onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      const r = b.closest(".cr");
      rate[r.dataset.i] = +b.dataset.v;
      $$("button", r).forEach((x) => x.classList.toggle("on", x === b));
    };
    // Бичих талбаруудын оронд — бүтэцтэй даалгавар (iGeo: Харгалзуул, Ялган тогтоо)
    $$("label", CN).forEach((l) => { if (l.querySelector("textarea")) l.remove(); });
    const how = $("details.how", CN);
    if (how) how.innerHTML = '<summary>📋 Яаж хийх вэ?</summary><ol><li>Амжилтын шалгуур бүрээр өөрийгөө үнэл: 😟 хараахан / 🙂 ихэнхийг / 😎 бүрэн.</li><li><b>Харгалзуул:</b> ойлголт бүрийг тодорхойлолттой нь холбо.</li><li><b>Ялган тогтоо:</b> хичээлийн гол санааг зөв илэрхийлсэн өгүүлбэрүүдийг бүгдийг сонго.</li><li>«Дүгнэлтээ үүсгэх» дар — зөв болтол засаж болно.</li></ol>';
    const ok = (t, d) => !/[?:]/.test(t) && !/^(Тооцоо|Хариу|Жишээ|Даалгавар|Асуулт|Мэдээ|Баримт|Кейс|Давтлага|Харьцуулалт|Зөвлөмж|Шалгуур|Үнэлгээ|Дүгнэлт)/.test(t) && !/^(Хариу|Тооцоо)/.test(d) && (d.match(/[А-Яа-яӨөҮүЁё]{3,}/g) || []).length >= 2 && t.length <= 40 && d.length <= 140 && !/Хэсэгчлэн|тайлбарласан|бичсэн/.test(d);
    const KB = [];
    (D.kb || []).forEach((k) => {
      const t = k[0], d = String(k[1] || "").replace(new RegExp("^\\s*" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*[:：—–-]\\s*"), "").replace(/\.$/, "");
      if (ok(t, d) && !KB.some((x) => x[0] === t)) KB.push([t, d]);
    });
    let sd = [...String(D.id || location.pathname)].reduce((a2, c) => a2 * 31 + c.charCodeAt(0) >>> 0, 7);
    const rnd = () => (sd = sd * 1103515245 + 12345 >>> 0) / 4294967296, shf = (a2) => { for (let i = a2.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a2[i], a2[j]] = [a2[j], a2[i]]; } return a2; };
    const P = shf(KB.slice()), M = P.slice(0, 3), C4 = (P.length >= 7 ? P.slice(3, 7) : P.slice(-4));
    const perm = shf([0, 1, 2]), RR = perm.map((j) => M[j] && M[j][1]);
    const ST4 = C4.length === 4 && C4[2][1] !== C4[3][1] ? shf([[C4[0][0] + " — " + C4[0][1], 1], [C4[1][0] + " — " + C4[1][1], 1], [C4[2][0] + " — " + C4[3][1], 0], [C4[3][0] + " — " + C4[2][1], 0]]) : [];
    const box = document.createElement("div");
    box.className = "cfr";
    box.style.cssText = "margin:10px 0";
    const sel = (c) => `<select class="${c}" style="font:inherit;max-width:100%;padding:4px;border-radius:6px"><option value="">— сонго —</option>${RR.map((x, j) => `<option value="${j}">${esc(x)}</option>`).join("")}</select>`;
    box.innerHTML = (M.length === 3 ? `<div class="cm" style="margin:8px 0"><b>1. Харгалзуул:</b> ойлголт бүрийг тодорхойлолттой нь холбо.${M.map((m, r) => `<div style="margin:6px 0"><b>${esc(m[0])}</b> → ${sel("cms" + r)}</div>`).join("")}</div>` : "") +
      (ST4.length ? `<div class="cs" style="margin:8px 0"><b>2. Ялган тогтоо:</b> хичээлийн гол санааг зөв илэрхийлсэн өгүүлбэрүүдийг БҮГДИЙГ сонго.${ST4.map((x, j) => `<label style="display:flex;gap:8px;align-items:flex-start;margin:4px 0"><input type="checkbox" value="${j}" style="width:20px;height:20px;margin-top:2px"><span>${esc(x[0])}</span></label>`).join("")}</div>` : "");
    crs.after(box);
    $(".kws", CN).innerHTML = "";
    const RB = [["r", "Шалгуур бүрээр өөрийгөө үнэлсэн", () => Object.keys(rate).length === CD.crit.length]];
    if (M.length === 3) RB.push(["m", "Ойлголт бүрийг зөв харгалзуулсан", () => M.every((m, r) => { const v = ($(".cms" + r, box) || {}).value; return v !== "" && perm[+v] === r; })]);
    if (ST4.length) RB.push(["s", "Зөв өгүүлбэрүүдийг (зөвхөн тэдгээрийг) сонгосон", () => { const c = $$(".cs input:checked", box).map((x) => +x.value); return c.length === 2 && c.every((j) => ST4[j][1]); }]);
    $(".rub", CN).innerHTML = RB.map((r) => `<li data-r="${r[0]}">${r[1]}</li>`).join("");
    const chk = () => {
      let n = 0;
      RB.forEach((r) => {
        const g = r[2]();
        $(`.rub li[data-r="${r[0]}"]`, CN).classList.toggle("ok", g);
        if (g) n++;
      });
      return n;
    };
    let first = null;
    $(".cgo", CN).onclick = () => {
      const n = chk(), part = (M.length === 3 ? M.filter((m, r) => { const v = ($(".cms" + r, box) || {}).value; return v !== "" && perm[+v] === r; }).length / 3 : 1) * 0.6 + (ST4.length ? (RB.find((r) => r[0] === "s")[2]() ? 1 : 0) : 1) * 0.4;
      if (Object.keys(rate).length === CD.crit.length && first == null) first = Math.round(part * 100);
      if (n < RB.length) {
        const miss = RB.find((r) => !r[2]());
        $(".cout", CN).textContent = miss[0] === "r" ? "Эхлээд шалгуур бүрээр өөрийгөө үнэлнэ үү." : miss[0] === "m" ? "Харгалзуулалтад алдаа байна — ойлголтуудаа дахин хар." : "Ялган тогтоох хэсэгт алдаа байна — зөвхөн зөв 2 өгүүлбэрийг сонго.";
        return;
      }
      const av = Object.values(rate).reduce((a2, b2) => a2 + b2, 0) / CD.crit.length, c = $(".card2", CN);
      const pairs = M.map((m) => `${m[0]} — ${m[1]}`), keyS = ST4.filter((x) => x[1]).map((x) => x[0]);
      c.innerHTML = `<h3>📝 Миний дүгнэлтийн карт</h3><p><b>${esc(CD.topic)}</b></p>${[...new Set(pairs.concat(keyS))].map((t) => `<p>• ${esc(t)}</p>`).join("")}<p>Өөрийн үнэлгээ: ${"⭐".repeat(Math.round(av))} (${fmt(av, 1)}/3) · Эхний оролдлого: ${first == null ? 100 : first}%</p>`;
      c.hidden = false;
      fire("concl", { v: 30, sk: "concl", sc: first == null ? 100 : first, txt: `Харгалзуулалт/ялган тогтоолт эхний оролдлогоор ${first == null ? 100 : first}% [өөрийн үнэлгээ ${fmt(av, 1)}/3]`, msg: "дүгнэлтээ хийлээ" });
      $(".cout", CN).textContent = "✓ Дүгнэлт хадгалагдлаа!";
    };
    box.addEventListener("change", chk);
    crs.addEventListener("click", () => setTimeout(chk, 0));
    chk();
  }
  const QZ = $("#quiz");
  if (QZ && D.kb && !$(".qfr", QZ)) {
    const ok = (t, d) => !/[?:]/.test(t) && !/^(Тооцоо|Хариу|Жишээ|Даалгавар|Асуулт|Мэдээ|Баримт|Кейс|Давтлага|Харьцуулалт|Зөвлөмж|Шалгуур|Үнэлгээ|Дүгнэлт)/.test(t) && !/^(Хариу|Тооцоо)/.test(d) && (d.match(/[А-Яа-яӨөҮүЁё]{3,}/g) || []).length >= 2 && t.length <= 40 && d.length <= 140 && !/Хэсэгчлэн|тайлбарласан|бичсэн/.test(d);
    const KB = [];
    D.kb.forEach((k) => {
      const t = k[0], d = String(k[1] || "").replace(new RegExp("^\\s*" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*[:：—–-]\\s*"), "").replace(/\.$/, ""), ex = String(k[2] || "").replace(/\.$/, "");
      if (ok(t, d) && !KB.some((x) => x[0] === t)) KB.push([t, d, /^Хариу|\?/.test(ex) ? "" : ex]);
    });
    if (KB.length >= 4) {
      let sd = [...String(D.id || location.pathname) + "q"].reduce((a2, c) => a2 * 31 + c.charCodeAt(0) >>> 0, 11);
      const rnd = () => (sd = sd * 1103515245 + 12345 >>> 0) / 4294967296, shf = (a2) => { for (let i = a2.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a2[i], a2[j]] = [a2[j], a2[i]]; } return a2; };
      const P = shf(KB.slice()).reverse(), A = P[0], O = shf([A[0]].concat(shf(KB.filter((x) => x[0] !== A[0]).map((x) => x[0])).slice(0, 3)));
      const M = P.slice(1, 4), useEx = M.every((m) => m[2]) && new Set(M.map((m) => m[2])).size === 3, R = shf(M.map((m, i) => i));
      const box = document.createElement("div");
      box.className = "qfr";
      box.style.cssText = "margin:16px 0;padding:12px 14px;border:2px solid #1b7a8c;border-radius:14px;background:#f3fafb";
      const sel = (c, o) => `<select class="${c}" style="font:inherit;max-width:100%;padding:4px;border-radius:6px"><option value="">— сонго —</option>${o.map((x, j) => `<option value="${j}">${esc(x)}</option>`).join("")}</select>`;
      box.innerHTML = `<h3 style="margin:0 0 4px">📐 Бүтэцтэй даалгавар <span style="font-size:14px;font-weight:400;color:#5b7180">(шалгалтын хэлбэр)</span></h3>
<div style="margin:8px 0"><b>1. Нэрлэ:</b> «${esc(A[1])}» — энэ аль ойлголт вэ?<br>${sel("qn", O)}</div>
<div style="margin:8px 0"><b>2. Харгалзуул:</b> ойлголт бүрийг ${useEx ? "жишээтэй" : "тодорхойлолттой"} нь холбо.${M.map((m, r) => `<div style="margin:6px 0"><b>${esc(m[0])}</b> → ${sel("qm" + r, R.map((j) => useEx ? M[j][2] : M[j][1]))}</div>`).join("")}</div>
<button class="qgo" style="font:inherit;font-weight:800;border:0;border-radius:999px;padding:8px 16px;background:#1b7a8c;color:#fff;cursor:pointer">Шалгах</button> <span class="qout"></span>`;
      QZ.appendChild(box);
      let first = null;
      $(".qgo", box).onclick = () => {
        const v1 = $(".qn", box).value, g1 = v1 !== "" && O[+v1] === A[0];
        const gm = M.map((m, r) => { const v = $(".qm" + r, box).value; return v !== "" && R[+v] === r; });
        const n = (g1 ? 1 : 0) + gm.filter(Boolean).length, sc = Math.round(n / 4 * 100);
        $(".qn", box).style.outline = g1 ? "2px solid #2e7d32" : "2px solid #c62828";
        gm.forEach((g, r) => $(".qm" + r, box).style.outline = g ? "2px solid #2e7d32" : "2px solid #c62828");
        if (first == null) {
          first = sc;
          fire("frame", { sk: "frame", sc, msg: "бүтэцтэй даалгавар" });
        }
        $(".qout", box).textContent = n === 4 ? "✓ Бүгд зөв!" : `${n}/4 зөв. Улаанаар хүрээлсэн хэсгийг «Судлах» хэсгээсээ дахин хараад засаарай.`;
      };
    }
  }
  const ST = $("#start");
  if (ST) {
    const M = [["slides", "📽 Слайд үзэх"], ["build", "🧩 Мэдлэг бүтээх"], ["mapg", "🗺 Газрын зураг"], ["lab", "📊 Өгөгдлийн лаб"], ["studio", "📐 Дүрслэл"], ["gis", "🗺️ ГМС"], ["earth", "🛰️ Earth"], ["sim", "🎛️ Үзүүлэн"], ["tools", "🧰 Багаж"], ["mathg", "🧮 Тоо бод"], ["web", "🌐 Цахим судалгаа"], ["quiz", "🎯 Сорил"], ["concl", "📝 Дүгнэлт"]].filter((m) => document.getElementById(m[0]));
    const K = { slides: ["slides"], build: ["build"], mapg: ["map"], lab: ["explain"], studio: ["choose", "choose0", "cart", "cartb"], gis: ["gis1", "gis2", "gis3"], earth: ["earth"], sim: ["sim"], tools: ["inst"], mathg: ["math"], web: ["web0", "web1"], quiz: ["quiz"], concl: ["concl"] };
    const got = /* @__PURE__ */ new Set();
    const T = (m) => m === "build" ? "learn" : m === "concl" ? "end" : m;
    const r = document.createElement("div");
    r.id = "gzroute";
    r.innerHTML = `<button class="rt" title="Өнөөдрийн маршрут">🧭 <span class="rc"></span></button><div class="rp"><div class="rh">🧭 Өнөөдрийн маршрут <button class="rx" title="Хаах">✕</button></div>${M.map((m) => `<a href="#${T(m[0])}" data-m="${m[0]}"><i></i>${m[1]}</a>`).join("")}</div>`;
    document.body.appendChild(r);
    const wide = () => innerWidth >= 1200;
    let open = wide();
    try {
      const v = sessionStorage.getItem("gz-rt");
      if (v != null) open = v === "1";
    } catch (e) {
    }
    const setO = (o) => {
      open = o;
      r.classList.toggle("on", o);
      try {
        sessionStorage.setItem("gz-rt", o ? "1" : "0");
      } catch (e) {
      }
    };
    setO(open);
    $(".rt", r).onclick = () => setO(!open);
    $(".rx", r).onclick = () => setO(false);
    r.querySelectorAll(".rp a").forEach((a) => a.addEventListener("click", () => {
      if (!wide()) setO(false);
    }));
    const upd = () => {
      let n = 0, nx = null;
      M.forEach((m) => {
        const ok = K[m[0]].some((k) => got.has(k));
        const a = $(`a[data-m="${m[0]}"]`, r);
        a.classList.toggle("ok", ok);
        $("i", a).textContent = ok ? "✓" : "";
        if (ok) n++;
        else if (!nx) nx = a;
        a.classList.remove("nx");
      });
      if (nx) nx.classList.add("nx");
      $(".rc", r).textContent = n + "/" + M.length;
      r.classList.toggle("all", n === M.length);
    };
    const here = () => {
      let cur = null;
      M.forEach((m) => {
        const el = document.getElementById(T(m[0]));
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = m[0];
      });
      r.querySelectorAll(".rp a").forEach((a) => a.classList.toggle("here", a.dataset.m === cur));
    };
    addEventListener("scroll", here, { passive: true });
    here();
    upd();
    document.addEventListener("gzx", (e) => {
      const d = e.detail || {};
      if (d.k !== "math" || d.ok) got.add(d.k);
      upd();
    });
    document.addEventListener("gzdone", (e) => {
      (e.detail.keys || []).forEach((k) => got.add(k));
      upd();
    });
  }
})();
(function() {
  const D = JSON.parse((document.getElementById("gzd") || {}).textContent || "{}");
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const fire = (k, o) => document.dispatchEvent(new CustomEvent("gzx", { detail: Object.assign({ k }, o) }));
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const shuf = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const fmt = (x) => String(Math.round(x * 100) / 100).replace(".", ",");
  const M2 = $("#build2");
  if (M2 && D.b2) {
    const P = D.b2.pairs, lc = $(".ml2", M2), rc = $(".mr2", M2), out = $(".b2out", M2);
    let sel = null, err = 0, ok = 0;
    lc.innerHTML = shuf(P.map((p, i) => ({ t: p[0], i }))).map((x) => `<button data-i="${x.i}">${esc(x.t)}</button>`).join("");
    rc.innerHTML = shuf(P.map((p, i) => ({ t: p[1], i }))).map((x) => `<button data-i="${x.i}">${esc(x.t)}</button>`).join("");
    lc.onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b || b.classList.contains("ok")) return;
      $$("button", lc).forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel");
      sel = b;
    };
    rc.onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b || b.classList.contains("ok")) return;
      if (!sel) {
        out.textContent = "Эхлээд зүүн талаас ойлголтоо сонго.";
        return;
      }
      if (b.dataset.i === sel.dataset.i) {
        b.classList.add("ok");
        sel.classList.add("ok");
        sel.classList.remove("sel");
        sel = null;
        ok++;
        out.textContent = ok < P.length ? `✓ Зөв! ${ok}/${P.length}` : "";
        if (ok === P.length) {
          const sc = Math.round(100 * P.length / (P.length + err));
          out.className = "b2out fb good";
          out.textContent = `🎉 Бүгдийг холболоо! Алдаа: ${err}.`;
          fire("build2", { v: 15, sk: "build", sc, msg: "ойлголтуудыг холболоо" });
        }
      } else {
        err++;
        b.classList.add("bad");
        setTimeout(() => b.classList.remove("bad"), 600);
        out.textContent = "";
        const li = +sel.dataset.i, ri = +b.dataset.i, L0 = sel;
        const others = P.map((_, k) => k).filter((k) => k !== li && k !== ri && !$(`button.ok[data-i="${k}"]`, rc)), o3 = [li, ri, ...others.slice(0, 1)].sort(() => Math.random() - 0.5);
        (window.gzLearnBox || (() => {
        }))(
          M2,
          $(".mcols", M2),
          `❌ «${esc(P[ri][1])}» нь «${esc(P[li][0])}»-ийн тайлбар биш — энэ нь «${esc(P[ri][0])}»-ийнх.`,
          `📖 <b>${esc(P[li][0])}</b> — ${esc(P[li][1])}`,
          `«${esc(P[li][0])}»-ийн зөв тайлбарыг сонго`,
          o3.map((k) => P[k][1]),
          o3.indexOf(li),
          () => {
            const r = $(`button[data-i="${li}"]`, rc);
            r.classList.add("ok");
            L0.classList.add("ok");
            L0.classList.remove("sel");
            sel = null;
            ok++;
            out.textContent = ok < P.length ? `✓ Бататгалаа! ${ok}/${P.length}` : "";
            if (ok === P.length) {
              const sc = Math.round(100 * P.length / (P.length + err));
              out.className = "b2out fb good";
              out.textContent = `🎉 Бүгдийг холболоо! Алдаа: ${err}.`;
              fire("build2", { v: 15, sk: "build", sc, msg: "ойлголтуудыг холболоо" });
            }
          }
        );
      }
    };
  }
  const M3 = $("#build3");
  if (M3 && D.b3) {
    const I = D.b3.items, F = D.b3.forms, box = $(".b3l", M3), out = $(".b3out", M3);
    let tries = 0, first = null;
    box.innerHTML = I.map((x, i) => `<div class="b3i" data-i="${i}"><p>${esc(x.s)}</p><button data-v="1">✓ Зөв</button><button data-v="0">✗ Буруу</button>
  <span class="fx" hidden>→ Энэ тайлбар чухам аль нь вэ? <select><option value="">— сонго —</option>${F.map((f, j) => `<option value="${j}">${esc(f)}</option>`).join("")}</select></span></div>`).join("");
    box.onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      const it = b.closest(".b3i");
      $$("button", it).forEach((x) => x.classList.toggle("on", x === b));
      it.dataset.v = b.dataset.v;
      $(".fx", it).hidden = b.dataset.v !== "0";
      it.classList.remove("ok", "bad");
    };
    $(".b3go", M3).onclick = () => {
      const its = $$(".b3i", M3);
      if (its.some((it) => it.dataset.v == null)) {
        out.textContent = "Өгүүлбэр бүрийг ✓ эсвэл ✗ гэж тэмдэглэ.";
        return;
      }
      tries++;
      let good = 0;
      its.forEach((it, i) => {
        const x = I[i], v = it.dataset.v === "1";
        let ok = v === x.ok;
        if (ok && !x.ok) {
          const s = $("select", it).value;
          ok = s !== "" && +s === x.fix;
        }
        it.classList.toggle("ok", ok);
        it.classList.toggle("bad", !ok);
        if (ok) good++;
      });
      const sc = Math.round(100 * good / I.length);
      if (first == null) first = sc;
      if (good === I.length) {
        out.className = "b3out fb good";
        out.textContent = "🕵️ Гайхалтай! Бүх алдааг илрүүлж, зөв засварлалаа.";
        fire("build3", { v: 15, sk: "ai", sc: first, msg: "алдааг илрүүллээ" });
      } else {
        out.className = "b3out fb wrong";
        out.textContent = `${good}/${I.length} зөв. Улаан хүрээтэйг дахин бод: буруу бол аль ойлголтынх болохыг сонгоорой.`;
      }
    };
  }
  const PAL = ["#1b7a8c", "#f2a541", "#c8553d", "#6a4c93", "#2d6a4f", "#e36414", "#3a86ff"];
  function chart(kind, T) {
    const W = 560, H = 300, L = 56, R = 16, TOP = 26, B = 50, iw = W - L - R, ih = H - TOP - B;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img"><text x="${W / 2}" y="17" text-anchor="middle" font-size="14" font-weight="700" fill="#17324a">${esc(T.t)}</text>`;
    if (kind === "pie") {
      if (T.type === "relation") return s + `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#c62828">Хоёр үзүүлэлтийг дугуй диаграммаар харуулах боломжгүй</text></svg>`;
      const v2 = T.v.map(Math.abs), sum = v2.reduce((a, b) => a + b, 0);
      let a0 = -Math.PI / 2;
      const cx2 = 170, cy = 165, r = 112;
      v2.forEach((x, i) => {
        const a1 = a0 + 2 * Math.PI * x / sum, lg = a1 - a0 > Math.PI ? 1 : 0, p = (a) => [cx2 + r * Math.cos(a), cy + r * Math.sin(a)];
        const [x0, y0] = p(a0), [x1, y1] = p(a1);
        s += v2.length === 1 ? `<circle cx="${cx2}" cy="${cy}" r="${r}" fill="${PAL[i]}"/>` : `<path d="M${cx2},${cy}L${x0.toFixed(1)},${y0.toFixed(1)}A${r},${r} 0 ${lg} 1 ${x1.toFixed(1)},${y1.toFixed(1)}Z" fill="${PAL[i % 7]}" stroke="#fff"/>`;
        a0 = a1;
        s += `<rect x="310" y="${60 + i * 24}" width="14" height="14" fill="${PAL[i % 7]}"/><text x="330" y="${72 + i * 24}" font-size="13" fill="#17324a">${esc(T.l[i])} — ${fmt(100 * x / sum)} %</text>`;
      });
      return s + "</svg>";
    }
    if (T.type === "relation" || kind === "scatter") {
      const pts = T.type === "relation" ? T.v : T.v.map((y, i) => [i + 1, y]);
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const x0 = Math.min(0, ...xs), x1 = Math.max(...xs) * 1.08, y0 = Math.min(0, ...ys), y1 = Math.max(...ys) * 1.12 || 1, X = (x) => L + (x - x0) / (x1 - x0) * iw, Y2 = (y) => TOP + ih - (y - y0) / (y1 - y0) * ih;
      s += `<line x1="${L}" y1="${Y2(0)}" x2="${W - R}" y2="${Y2(0)}" stroke="#9fb2c0"/><line x1="${L}" y1="${TOP}" x2="${L}" y2="${TOP + ih}" stroke="#9fb2c0"/>`;
      if (kind === "scatter") pts.forEach((p, i) => {
        s += `<circle cx="${X(p[0])}" cy="${Y2(p[1])}" r="6" fill="${PAL[0]}"/><text x="${X(p[0]) + 8}" y="${Y2(p[1]) - 6}" font-size="11" fill="#17324a">${esc(T.l[i])}</text>`;
      });
      else if (kind === "line") {
        s += `<polyline fill="none" stroke="${PAL[0]}" stroke-width="3" points="${pts.map((p) => X(p[0]) + "," + Y2(p[1])).join(" ")}"/>`;
        pts.forEach((p, i) => s += `<circle cx="${X(p[0])}" cy="${Y2(p[1])}" r="4" fill="${PAL[0]}"/><text x="${X(p[0])}" y="${TOP + ih + 16}" font-size="10" text-anchor="middle">${esc(T.l[i])}</text>`);
      } else {
        const bw = iw / pts.length * 0.6;
        pts.forEach((p, i) => {
          const cx2 = L + (i + 0.5) * iw / pts.length;
          s += `<rect x="${cx2 - bw / 2}" y="${Math.min(Y2(p[1]), Y2(0))}" width="${bw}" height="${Math.abs(Y2(p[1]) - Y2(0))}" fill="${PAL[0]}"/><text x="${cx2}" y="${TOP + ih + 16}" font-size="10" text-anchor="middle">${esc(T.l[i])}</text>`;
        });
      }
      return s + `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#5d7080">${esc(T.u)}</text></svg>`;
    }
    const v = T.v, mn = Math.min(0, ...v), mx = Math.max(...v) * 1.12 || 1, Y = (y) => TOP + ih - (y - mn) / (mx - mn) * ih, n = v.length, cx = (i) => L + (i + 0.5) * iw / n;
    s += `<line x1="${L}" y1="${Y(0)}" x2="${W - R}" y2="${Y(0)}" stroke="#9fb2c0"/><line x1="${L}" y1="${TOP}" x2="${L}" y2="${TOP + ih}" stroke="#9fb2c0"/>`;
    for (let k = 0; k <= 4; k++) {
      const yv = mn + (mx - mn) * k / 4;
      s += `<text x="${L - 6}" y="${Y(yv) + 4}" font-size="10" text-anchor="end" fill="#5d7080">${fmt(yv)}</text>`;
    }
    if (kind === "line") {
      s += `<polyline fill="none" stroke="${PAL[0]}" stroke-width="3" points="${v.map((y, i) => cx(i) + "," + Y(y)).join(" ")}"/>`;
      v.forEach((y, i) => s += `<circle cx="${cx(i)}" cy="${Y(y)}" r="4" fill="${PAL[0]}"/>`);
    } else if (kind === "scatter") v.forEach((y, i) => s += `<circle cx="${cx(i)}" cy="${Y(y)}" r="6" fill="${PAL[0]}"/>`);
    else {
      const bw = iw / n * 0.62;
      v.forEach((y, i) => s += `<rect x="${cx(i) - bw / 2}" y="${Math.min(Y(y), Y(0))}" width="${bw}" height="${Math.abs(Y(y) - Y(0))}" fill="${PAL[i % 7]}"/><text x="${cx(i)}" y="${Math.min(Y(y), Y(0)) - 4}" font-size="10" text-anchor="middle">${fmt(y)}</text>`);
    }
    v.forEach((y, i) => s += `<text x="${cx(i)}" y="${TOP + ih + 16}" font-size="10" text-anchor="middle" fill="#17324a">${esc(T.l[i])}</text>`);
    return s + `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#5d7080">${esc(T.u)}</text></svg>`;
  }
  const KINDS = [["bar", "📊 Баганан"], ["line", "📈 Шугаман"], ["pie", "🥧 Дугуй"], ["scatter", "⁘ Тархалтын (цэгэн)"]];
  const BEST = { time: ["line", "bar"], share: ["pie", "bar"], compare: ["bar", null], relation: ["scatter", null] };
  const WHY = {
    time: "Он, сар дараалсан өгөгдлийн өөрчлөлт, чиг хандлагыг шугаман график хамгийн тод харуулна (баганан ч болно).",
    share: "Бүхэлд (100 %) эзлэх хэсгүүдийг дугуй диаграмм харуулна (баганаар ч харьцуулж болох ч хувь нь харагдахгүй).",
    compare: "Тусдаа объектуудыг (нуур, улс, тив) хооронд нь харьцуулахад баганан диаграмм тохирно — шугаман граф «тасралтгүй өөрчлөлт» мэт буруу ойлголт төрүүлнэ.",
    relation: "Хоёр үзүүлэлтийн хамаарлыг тархалтын (цэгэн) диаграммаар харуулна: нэг тэнхлэг — нэг үзүүлэлт."
  };
  const KW = { time: /өс|буур|өөрчл|чиг|хугацаа|он|сар/i, share: /хувь|эзл|бүхэл|%|ихэнх/i, compare: /харьцуул|их|бага|том|жижиг|дахин/i, relation: /хамаар|тусам|өсөх|буурах|холбоо/i };
  const ST = $("#studio .stw");
  if (ST && D.studio && D.studio.length) {
    const T = D.studio;
    const res = T.map(() => ({ first: null, done: 0 }));
    ST.innerHTML = T.map((t, i) => {
      const tbl = t.type === "relation" ? `<tr><th></th><th>x</th><th>y</th></tr>` + t.l.map((l, j) => `<tr><td>${esc(l)}</td><td>${fmt(t.v[j][0])}</td><td>${fmt(t.v[j][1])}</td></tr>`).join("") : `<tr>${t.l.map((l) => `<th>${esc(l)}</th>`).join("")}</tr><tr>${t.v.map((v) => `<td>${fmt(v)}</td>`).join("")}</tr>`;
      return `<div class="stt" data-i="${i}"><p class="pp"><b>Даалгавар ${i + 1}.</b> Зорилго: ${t.p}.</p><p><b>${esc(t.t)}</b> (${esc(t.u)}) <span class="note">· ${esc(t.s)}</span></p><table>${tbl}</table>
  <div class="cht">${KINDS.map((k) => `<button data-k="${k[0]}">${k[1]}</button>`).join("")}</div><div class="cv"></div><p class="sfb fb"></p>
  <label hidden class="exl">Яагаад энэ дүрслэлийг сонгосон бэ? Графикаас нэг дүгнэлт (тоотой) бич:<textarea rows="2"></textarea></label><button class="sgo" hidden>Илгээх</button> <span class="sout fb"></span></div>`;
    }).join("");
    ST.onclick = (ev) => {
      const b = ev.target.closest(".cht button"), go = ev.target.closest(".sgo");
      const box = (b || go) && (b || go).closest(".stt");
      if (!box) return;
      const i = +box.dataset.i, t = T[i], r = res[i];
      if (b) {
        const k = b.dataset.k;
        $$(".cht button", box).forEach((x) => x.classList.toggle("on", x === b));
        $(".cv", box).innerHTML = chart(k, t);
        const [best, ok] = BEST[t.type], fb = $(".sfb", box);
        const sc = k === best ? 100 : k === ok ? 60 : 0;
        if (r.first == null) r.first = sc;
        fb.className = "sfb fb " + (sc === 100 ? "good" : sc ? "" : "wrong");
        fb.textContent = sc === 100 ? "✓ Маш сайн сонголт! " + WHY[t.type] : sc ? "Болно, гэхдээ илүү тохирох дүрслэл бий. Дахин оролдоод үз." : "Энэ дүрслэл зорилгод тохирохгүй байна — зурагдсан графикаа хар. Дахин сонго.";
        if (sc === 100) {
          $(".exl", box).hidden = false;
          $(".sgo", box).hidden = false;
        }
        return;
      }
      if (go) {
        const tx = $("textarea", box).value.trim(), o = $(".sout", box);
        const w = tx.split(/\s+/).filter(Boolean).length, kw = KW[t.type].test(tx), nm = /\d/.test(tx);
        const tr = window.gzTextOk(tx, { min: 8, need: 0 });
        if (w < 8 || !tr.ok || !nm) {
          o.className = "sout fb wrong";
          o.textContent = !tr.ok && w >= 8 ? tr.msg : "Дор хаяж 8 үгтэй, тоо оруулсан тайлбар бич.";
          return;
        }
        const q = Math.round(40 + (kw ? 30 : 0) + (nm ? 30 : 0));
        o.className = "sout fb good";
        o.textContent = `✓ Тайлбар хүлээн авлаа (${kw ? "зорилгын үг ✓" : "зорилгын үг ✗"}, ${nm ? "тоо ✓" : "тоо ✗"}).`;
        if (!r.done) {
          r.done = 1;
          const all = res.every((x) => x.done);
          fire("choose" + (T.length > 1 ? i : ""), { v: Math.round(30 / T.length), sk: "choose", sc: Math.round((r.first + q) / 2), msg: "дүрслэлээ сонгож тайлбарлалаа" });
          if (all) document.dispatchEvent(new CustomEvent("gzdone", { detail: { keys: ["choose"] } }));
        }
      }
    };
  }
  const CA = $("#studio .caw");
  if (CA && D.cart) {
    const C = D.cart, AG = C.ag;
    let ok = 0, err = 0;
    const tile = (fill, extra) => {
      const s = 34;
      let h = `<svg class="tilemap" viewBox="0 0 ${9 * s + 20} ${4 * s + 20}"><defs><marker id="ar" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0L6,3L0,6Z" fill="#c62828"/></marker></defs>`;
      AG.forEach((a, i) => {
        const x = 10 + a[1] * s + (a[2] % 2 ? s / 2 : 0), y = 10 + a[2] * s;
        h += `<rect class="t" data-i="${i}" x="${x}" y="${y}" width="${s - 2}" height="${s - 2}" rx="7" fill="${fill(a, i)}"/>` + (extra ? extra(a, i, x, y, s) : "") + `<text x="${x + s / 2 - 1}" y="${y + s - 6}" text-anchor="middle">${esc(a[0].slice(0, 5))}</text>`;
      });
      return h + "</svg>";
    };
    const ill = [
      (a) => tile((x) => {
        const d = x[3];
        return d > 50 ? "#08306b" : d > 5 ? "#2171b5" : d > 1.2 ? "#6baed6" : d > 0.8 ? "#bdd7e7" : "#eff3ff";
      }),
      () => tile(() => "#eef2f5", (a, i, x, y, s) => `<circle cx="${x + s / 2 - 1}" cy="${y + s / 2 - 6}" r="${3 + Math.sqrt((a[2] + 1) * (a[1] % 3 + 1)) * 2.2}" fill="#f2a541" stroke="#a0522d"/>`),
      () => tile((a) => ["#2b83ba", "#abdda4", "#fdae61", "#d7191c"][a[2]]),
      () => tile((a) => ["#1b5e20", "#7cb342", "#dce775", "#f0d58c"][a[2]]),
      () => tile((a) => a[0] === "Улаанбаатар" ? "#c62828" : "#eef2f5", (a, i, x, y, s) => a[0] === "Улаанбаатар" ? "" : `<line x1="${x + s / 2}" y1="${y + s / 2}" x2="${x + s / 2 + (6 - a[1]) * 4}" y2="${y + s / 2 + (1 - a[2]) * 4}" stroke="#c62828" stroke-width="2" marker-end="url(#ar)"/>`),
      () => tile(() => "#eef2f5", (a, i, x, y, s) => Array.from({ length: Math.min(6, 1 + Math.round(a[4] / 40)) }, (_, k) => `<circle cx="${x + 6 + k % 3 * 10}" cy="${y + 7 + Math.floor(k / 3) * 9}" r="3.2" fill="#17324a"/>`).join("")),
      () => tile(() => "#eef2f5", (a, i, x, y, s) => i % 3 === 0 ? `<text x="${x + s / 2}" y="${y + 16}" text-anchor="middle" style="font-size:13px">⛏</text>` : "")
    ];
    CA.innerHTML = C.sc.map((s, i) => `<div class="cas" data-i="${i}"><p><b>Үзэгдэл ${i + 1}:</b> ${esc(s.q)}</p><div class="mb">${C.m.map((m, j) => `<button data-j="${j}">${esc(m)}</button>`).join("")}</div><p class="cfb fb"></p><div class="cil"></div></div>`).join("") + (C.build ? `<div class="cas" id="cabuild"><p><b>Өөрөө зохио:</b> аймгуудын хүн амын нягтшлын <b>картограмм</b>. Өнгөний ангиллаа сонгоод, доорх ${6} аймгийг нягтшлынх нь дагуу будаж зурагаа бүтээ.</p>
   <div class="leg">${[["<1", "#eff3ff"], ["1–2", "#bdd7e7"], ["2–10", "#6baed6"], ["10+", "#2171b5"]].map((c, k) => `<button data-k="${k}" style="background:${c[1]}">${c[0]} хүн/км²</button>`).join("")}</div><div class="bmap"></div><p class="note bvals"></p><button class="bgo">Шалгах</button> <span class="bout2 fb"></span></div>` : "");
    CA.onclick = (ev) => {
      const b = ev.target.closest(".mb button");
      if (!b) return;
      const box = b.closest(".cas"), s = C.sc[+box.dataset.i], j = +b.dataset.j, fb = $(".cfb", box);
      if (box.dataset.done) return;
      if (j === s.a) {
        b.classList.add("ok");
        box.dataset.done = 1;
        ok++;
        fb.className = "cfb fb good";
        fb.textContent = "✓ Зөв! " + s.why;
        $(".cil", box).innerHTML = ill[Math.min(j, ill.length - 1)]();
        if (ok === C.sc.length) fire("cart", { v: C.build ? 15 : 30, sk: "cart", sc: Math.round(100 * C.sc.length / (C.sc.length + err)), msg: "зурагзүйн аргаа зөв сонголоо" });
      } else {
        err++;
        b.classList.add("bad");
        fb.className = "cfb fb wrong";
        fb.textContent = "Энэ арга энэ үзэгдэлд тохирохгүй. Үзэгдэл тасралтгүй юу, нэгж бүрийн харьцангуй тоо юу, чиглэл үү — бод.";
      }
    };
    const BB = $("#cabuild");
    if (BB) {
      const pick = [...AG.keys()].filter((i) => AG[i][0] !== "Улаанбаатар").sort((a, b) => (a * 37 + 7) % 23 - (b * 37 + 7) % 23).slice(0, 6);
      const cls = (d) => d < 1 ? 0 : d < 2 ? 1 : d < 10 ? 2 : 3, COL = ["#eff3ff", "#bdd7e7", "#6baed6", "#2171b5"];
      let cur = 0, col = {};
      const draw = () => {
        $(".bmap", BB).innerHTML = tile((a, i) => pick.includes(i) ? col[i] != null ? COL[col[i]] : "#fff7c2" : "#e9edf0", (a, i, x, y, s) => pick.includes(i) && col[i] == null ? `<text x="${x + s / 2}" y="${y + 14}" text-anchor="middle" style="font-size:11px">?</text>` : "");
      };
      draw();
      $(".bvals", BB).textContent = "Нягтшил (ойролцоо): " + pick.map((i) => `${AG[i][0]} ${fmt(AG[i][3])}`).join(" · ");
      $$(".leg button", BB).forEach((b) => b.onclick = () => {
        cur = +b.dataset.k;
        $$(".leg button", BB).forEach((x) => x.classList.toggle("on", x === b));
      });
      $(".bmap", BB).onclick = (ev) => {
        const t = ev.target.closest(".t");
        if (!t) return;
        const i = +t.dataset.i;
        if (!pick.includes(i)) return;
        col[i] = cur;
        draw();
      };
      let bt = 0;
      $(".bgo", BB).onclick = () => {
        const o = $(".bout2", BB);
        if (pick.some((i) => col[i] == null)) {
          o.textContent = "Бүх шар аймгийг будна уу.";
          return;
        }
        bt++;
        const g = pick.filter((i) => col[i] === cls(AG[i][3])).length;
        if (g === pick.length) {
          o.className = "bout2 fb good";
          o.textContent = "🗺️ Таны картограмм бэлэн! Аль бүсэд хүн ам шигүү байна вэ — тайлбарлаж чадах уу?";
          fire("cartb", { v: 15, sk: "cart", sc: bt === 1 ? 100 : 70, msg: "картограмм бүтээлээ" });
        } else {
          o.className = "bout2 fb wrong";
          o.textContent = `${g}/${pick.length} зөв. Тоог ангиллын хязгаартай нь дахин харьцуул.`;
        }
      };
    }
  }
})();
(function() {
  const D = JSON.parse((document.getElementById("gzd") || {}).textContent || "{}");
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const fire = (k, o) => document.dispatchEvent(new CustomEvent("gzx", { detail: Object.assign({ k }, o) }));
  const fmt = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace(".", ","), num = (v) => parseFloat(String(v).replace(/\s/g, "").replace(",", "."));
  const R = (a, b) => a + Math.random() * (b - a), RI = (a, b) => Math.floor(R(a, b + 1)), rad = (x) => x * Math.PI / 180, deg = (x) => x * 180 / Math.PI;
  const sl = (id, lab, min, max, val, step = 1) => `<label class="sl">${lab}: <b data-o="${id}"></b><input type="range" data-s="${id}" min="${min}" max="${max}" value="${val}" step="${step}"></label>`;
  function task(box, key, q, check, hint, sk) {
    const t = document.createElement("div");
    t.className = "stask";
    t.innerHTML = `<p><b>🎯 Даалгавар:</b> ${q}</p><input inputmode="text" placeholder="хариу"> <button>Шалгах</button> <span class="fb"></span>`;
    box.appendChild(t);
    let tries = 0;
    $("button", t).onclick = () => {
      const v = $("input", t).value, o = $(".fb", t);
      if (!v.trim()) return;
      tries++;
      if (check(v)) {
        o.className = "fb good";
        o.textContent = "✓ Зөв! Загвараа ашиглан өөрөө оллоо.";
        if (!t.dataset.ok) {
          t.dataset.ok = 1;
          fire(key, { v: 20, sk, sc: tries === 1 ? 100 : tries === 2 ? 70 : 50, msg: sk === "sim" ? "загвараар судаллаа" : "багажаар хэмжлээ" });
        }
      } else {
        o.className = "fb wrong";
        o.textContent = tries > 1 && hint ? "💡 " + hint : sk === "inst" ? "Дахин оролдоорой — заалтыг анхааралтай унш." : "Дахин оролдоорой — гулсуурыг хөдөлгөж шалга.";
      }
    };
  }
  const near = (c, tol) => (v) => Math.abs(num(v) - (typeof c === "function" ? c() : c)) <= tol;
  function bind(box, f) {
    const up = () => {
      const S = {};
      $$("[data-s]", box).forEach((i) => S[i.dataset.s] = +i.value);
      const out = f(S) || {};
      Object.entries(out).forEach(([k, v]) => {
        const o = $(`[data-o="${k}"]`, box);
        if (o) o.innerHTML = v;
      });
    };
    $$("[data-s]", box).forEach((i) => i.oninput = up);
    up();
  }
  const SIM = {
    seasons(box) {
      box.innerHTML = `<p>Дэлхий Нарыг тойрох замдаа тэнхлэгээ <b>23,4°</b> хазайлгасан хэвээр байдаг. Сар, өргөргөө өөрчилж, үд дундын Нарны өндөр, өдрийн урт хэрхэн өөрчлөгдөхийг ажигла.</p>
 ${sl("m", "Сар", 1, 12, 6)}${sl("f", "Өргөрөг (°)", -66, 66, 48)}<svg viewBox="0 0 520 230" class="sv"><ellipse cx="260" cy="115" rx="200" ry="80" fill="none" stroke="#b8c7d3" stroke-dasharray="4 4"/><circle cx="260" cy="115" r="26" fill="#ffd166"/><text x="260" y="120" text-anchor="middle" font-size="12">Нар</text><g id="se"></g></svg><p class="ro" data-o="r"></p>`;
      bind(box, (S) => {
        const n = (S.m - 1) * 30.4 + 15, dl = 23.44 * Math.sin(2 * Math.PI * (284 + n) / 365), a = 2 * Math.PI * (n - 172) / 365, x = 260 + 200 * Math.cos(a), y = 115 + 80 * Math.sin(a), h = 90 - Math.abs(S.f - dl);
        const c = -Math.tan(rad(S.f)) * Math.tan(rad(dl)), len = c <= -1 ? 24 : c >= 1 ? 0 : 2 * deg(Math.acos(c)) / 15;
        $("#se", box).innerHTML = `<line x1="${x - 20 * Math.sin(rad(23.4))}" y1="${y - 20}" x2="${x + 20 * Math.sin(rad(23.4))}" y2="${y + 20}" stroke="#c62828" stroke-width="2"/><circle cx="${x}" cy="${y}" r="13" fill="#3a86ff"/><path d="M${x},${y - 13}A13,13 0 0 ${Math.cos(a) > 0 ? 0 : 1} ${x},${y + 13}" fill="#0b2545" opacity=".55"/>`;
        return { m: S.m + "-р сар", f: fmt(S.f, 0) + "°", r: `Нарны хазайлт δ ≈ <b>${fmt(dl)}°</b> · үд дундын Нарны өндөр h ≈ <b>${fmt(Math.max(0, h))}°</b> · өдрийн урт ≈ <b>${fmt(len)} цаг</b> ${S.f > 0 && dl > 0 ? "(хойд хагаст зун)" : S.f > 0 ? "(хойд хагаст өвөл)" : ""}` };
      });
      task(box, "sim", "Улаанбаатар (≈ 48° х.ө.)-т <b>12-р сард</b> үд дундын Нарны өндөр ойролцоогоор хэдэн градус вэ? Гулсуураар тохируулаад уншина уу.", near(19, 2.5), "Сарыг 12, өргөргийг 48 болгоод «h»-г унш.", "sim");
    },
    timezones(box) {
      const C = [["Лондон", 0], ["Каир", 2], ["Москва", 3], ["Дели", 5.5], ["Улаанбаатар", 8], ["Токио", 9], ["Сидней", 10], ["Нью-Йорк", -5]];
      box.innerHTML = `<p>Дэлхий 24 цагт 360° эргэдэг тул <b>15° = 1 цаг</b>. Гринвичийн (UTC) цагийг өөрчилж, хотуудын цаг, өдөр–шөнийн хил хэрхэн шилжихийг ажигла.</p>${sl("u", "UTC цаг", 0, 23, 4)}<svg viewBox="0 0 520 170" class="sv"><rect x="0" y="0" width="520" height="140" fill="#9fd3ff"/><rect id="nt" y="0" height="140" fill="#0b2545" opacity=".55"/><rect id="nt2" y="0" height="140" fill="#0b2545" opacity=".55"/>${C.map((c) => `<g><circle cx="${260 + c[1] * 15 * 520 / 360}" cy="${40 + c[1] * 7 % 60}" r="4" fill="#c62828"/><text x="${260 + c[1] * 15 * 520 / 360}" y="${34 + c[1] * 7 % 60}" font-size="10" text-anchor="middle">${c[0]}</text></g>`).join("")}<text x="260" y="160" text-anchor="middle" font-size="10">0° (Гринвич)</text></svg><p class="ro" data-o="r"></p>`;
      bind(box, (S) => {
        const dx = (12 - S.u) * 15 * 520 / 360, x0 = ((260 + dx + 520 / 2) % 520 + 520) % 520, w = 260;
        const a = $("#nt", box), b = $("#nt2", box);
        a.setAttribute("x", x0);
        a.setAttribute("width", Math.min(w, 520 - x0));
        b.setAttribute("x", 0);
        b.setAttribute("width", Math.max(0, x0 + w - 520));
        return { u: String(S.u).padStart(2, "0") + ":00", r: C.map((c) => `${c[0]} <b>${String(Math.floor(((S.u + c[1]) % 24 + 24) % 24)).padStart(2, "0")}:${c[1] % 1 ? "30" : "00"}</b>`).join(" · ") };
      });
      task(box, "sim", "Улаанбаатарт <b>12:00</b> байхад Лондонд хэдэн цаг байх вэ? (зөвхөн цагийг тоогоор бич)", (v) => [4].includes(Math.round(num(v))), "УБ = UTC+8. UTC цагийг 4 болгож үз.", "sim");
    },
    plates(box) {
      box.innerHTML = `<p>Хавтангийн заагийн төрлийг сонгож хөдөлгөөнийг ажигла. Дараа нь хурд, хугацааг өөрчилж хавтан хэр хол шилжихийг тооцоол.</p>
 <div class="pb"><button data-t="d">↔ Салах</button><button data-t="c">→← Нийлэх</button><button data-t="t">⇅ Гулсах</button></div><svg viewBox="0 0 520 150" class="sv"><g id="pa"><rect x="20" y="60" width="230" height="50" fill="#a1887f"/></g><g id="pbb"><rect x="270" y="60" width="230" height="50" fill="#8d6e63"/></g><g id="pf"></g></svg><p class="ro" data-o="ft"></p>
 ${sl("v", "Хурд (см/жил)", 1, 15, 2.5, 0.5)}${sl("t", "Хугацаа (сая жил)", 1, 100, 10)}<p class="ro" data-o="d"></p>`;
      const F = { d: ["Рифт, далайн дундах нуруу, шинэ царцдас үүснэ (Атлантын дундах нуруу, Исланд)", "translateX(-14px)", "translateX(14px)"], c: ["Атираат нуруу (Гималай) эсвэл гүн суваг, галт уулын нум (Анд, Япон)", "translateX(14px)", "translateX(-14px)"], t: ["Хагарал дагуу газар хөдлөлт (Сан Андреас)", "translateY(-10px)", "translateY(10px)"] };
      $$(".pb button", box).forEach((b) => b.onclick = () => {
        const f = F[b.dataset.t];
        $$(".pb button", box).forEach((x) => x.classList.toggle("on", x === b));
        const A = $("#pa", box), Bb = $("#pbb", box);
        [A, Bb].forEach((g) => {
          g.style.transition = "none";
          g.style.transform = "none";
        });
        requestAnimationFrame(() => requestAnimationFrame(() => {
          A.style.transition = Bb.style.transition = "transform 2.5s ease";
          A.style.transform = f[1];
          Bb.style.transform = f[2];
        }));
        $('[data-o="ft"]', box).innerHTML = "Үр дүн: <b>" + f[0] + "</b>";
        $("#pf", box).innerHTML = b.dataset.t === "c" ? '<path d="M240,60 L260,20 L280,60Z" fill="#6d4c41"/>' : b.dataset.t === "d" ? '<path d="M250,60 L260,90 L270,60Z" fill="#ff7043"/>' : '<line x1="260" y1="40" x2="260" y2="130" stroke="#c62828" stroke-dasharray="5 4"/>';
      });
      bind(box, (S) => ({ v: fmt(S.v), t: S.t, d: `${fmt(S.v)} см/жил × ${S.t} сая жил = <b>${fmt(S.v * S.t * 10, 0)} км</b> (1 см/жил × 1 сая жил = 10 км)` }));
      task(box, "sim", "Атлантын далай жилд ≈ <b>2,5 см</b> тэлдэг бол <b>10 сая</b> жилд хэдэн км өргөсөх вэ?", near(250, 5), "2,5 × 10 × 10.", "sim");
    },
    atmo(box) {
      box.innerHTML = `<p>Өндөр өгсөх тусам агаарын температур тропосферт <b>км тутам ≈ 6 °C</b> буурна. Гадаргын температур, өндрийг өөрчилж, аль давхаргад байгаагаа ажигла.</p>${sl("t", "Гадаргын температур (°C)", -20, 35, 20)}${sl("h", "Өндөр (км)", 0, 50, 3, 0.5)}
 <svg viewBox="0 0 520 220" class="sv"><rect x="0" y="0" width="520" height="220" fill="#e8f4ff"/><rect x="0" y="0" width="520" height="132" fill="#d6e9ff"/><text x="8" y="215" font-size="11">Тропосфер (0–11 км)</text><text x="8" y="120" font-size="11">Стратосфер (11–50 км) · озоны давхарга</text><path id="ap" fill="none" stroke="#c62828" stroke-width="2.5"/><circle id="ad" r="6" fill="#3a86ff"/></svg><p class="ro" data-o="r"></p>`;
      const T = (t0, h) => h <= 11 ? t0 - 6 * h : h <= 20 ? t0 - 66 : t0 - 66 + (h - 20) * 2.2;
      bind(box, (S) => {
        const X = (t) => 260 + t * 3, Y = (h) => 215 - h * 4.2;
        $("#ap", box).setAttribute("d", "M" + Array.from({ length: 51 }, (_, h) => `${X(T(S.t, h))},${Y(h)}`).join("L"));
        const c = $("#ad", box);
        c.setAttribute("cx", X(T(S.t, S.h)));
        c.setAttribute("cy", Y(S.h));
        return { t: S.t, h: fmt(S.h), r: `${fmt(S.h)} км өндөрт: <b>${fmt(T(S.t, S.h))} °C</b> · ${S.h <= 11 ? "тропосфер (цаг агаар энд)" : "стратосфер"}` };
      });
      task(box, "sim", "Гадаргад <b>+20 °C</b> байхад <b>3 км</b> өндөрт (уулын оройд) агаарын температур хэд вэ?", near(2, 0.6), "20 − 3 × 6.", "sim");
    },
    profile(box) {
      const hh = (x, y) => 1e3 + 1300 * Math.exp(-((x - 120) ** 2 + (y - 110) ** 2) / 3500) + 900 * Math.exp(-((x - 235) ** 2 + (y - 150) ** 2) / 2600);
      box.innerHTML = `<p>Изогипстэй зураг дээрх <b>A</b>, <b>B</b> цэгийг чирж зүсэлтийн шугамаа тат. Доор нь хотгор гүдгэрийн зүсэлт (профиль) өөрөө зурагдана: изогипс шигүү газар налуу эгц.</p>
 <svg viewBox="0 0 340 260" class="sv" id="cm" style="touch-action:none"><rect width="340" height="260" fill="#f7f3e8"/>${[1200, 1400, 1600, 1800, 2e3, 2200].map((v) => {
        let s = "";
        [[120, 110, 1300, 3500], [235, 150, 900, 2600]].forEach(([cx, cy, A, k]) => {
          const r = Math.sqrt(-k * Math.log((v - 1e3) / A)) || 0;
          if (r > 0) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#a0522d" stroke-width="${v % 1e3 ? 1 : 1.8}"/>`;
        });
        return s;
      }).join("")}
 <text x="120" y="112" font-size="9" text-anchor="middle">▲2300</text><text x="235" y="152" font-size="9" text-anchor="middle">▲1900</text><line id="ab" stroke="#c62828" stroke-width="2"/><circle id="pA" r="8" fill="#c62828"/><circle id="pB" r="8" fill="#1d4e89"/><text id="tA" font-size="11" font-weight="700">A</text><text id="tB" font-size="11" font-weight="700">B</text></svg>
 <svg viewBox="0 0 340 130" class="sv"><path id="pr" fill="#c9b18b" stroke="#6d4c41"/><text x="4" y="12" font-size="10">өндөр, м</text></svg><p class="ro" data-o="r"></p>`;
      const P = { A: [30, 200], B: [310, 60] }, svg = $("#cm", box);
      let drag = null;
      let mx = 0;
      const draw = () => {
        const [ax, ay] = P.A, [bx, by] = P.B;
        const L = $("#ab", box);
        L.setAttribute("x1", ax);
        L.setAttribute("y1", ay);
        L.setAttribute("x2", bx);
        L.setAttribute("y2", by);
        ["A", "B"].forEach((k) => {
          $("#p" + k, box).setAttribute("cx", P[k][0]);
          $("#p" + k, box).setAttribute("cy", P[k][1]);
          $("#t" + k, box).setAttribute("x", P[k][0] + 9);
          $("#t" + k, box).setAttribute("y", P[k][1] - 9);
        });
        const pts = Array.from({ length: 61 }, (_, i) => hh(ax + (bx - ax) * i / 60, ay + (by - ay) * i / 60));
        mx = Math.max(...pts);
        $("#pr", box).setAttribute("d", "M0,130 " + pts.map((h, i) => `L${i * 340 / 60},${125 - (h - 900) / 1500 * 110}`).join(" ") + " L340,130Z");
        $('[data-o="r"]', box).innerHTML = `Шугамын дагуух хамгийн өндөр цэг ≈ <b>${Math.round(mx / 10) * 10} м</b>, өндрийн ялгаа ≈ <b>${Math.round((mx - Math.min(...pts)) / 10) * 10} м</b>`;
      };
      const pos = (ev) => {
        const r = svg.getBoundingClientRect();
        return [(ev.clientX - r.left) / r.width * 340, (ev.clientY - r.top) / r.height * 260];
      };
      svg.addEventListener("pointerdown", (ev) => {
        const [x, y] = pos(ev);
        drag = Math.hypot(x - P.A[0], y - P.A[1]) < Math.hypot(x - P.B[0], y - P.B[1]) ? "A" : "B";
        P[drag] = [x, y];
        draw();
        svg.setPointerCapture(ev.pointerId);
      });
      svg.addEventListener("pointermove", (ev) => {
        if (!drag) return;
        P[drag] = pos(ev).map((v, i) => Math.max(4, Math.min(i ? 256 : 336, v)));
        draw();
      });
      svg.addEventListener("pointerup", () => drag = null);
      draw();
      task(box, "sim", "Зүсэлтийн шугамаа <b>хоёр оргилыг хоёуланг нь</b> дайруулан тат. Шугамын дагуух хамгийн өндөр цэг хэдэн метр вэ? (±80 м)", (v) => Math.abs(num(v) - mx) <= 80 && mx > 2150, "Хоёр оргилыг (▲) хоёуланг дайруулж шугамаа тат.", "sim");
    },
    xsec(box) {
      const H = [[150, 120, 1300, 2600], [390, 150, 800, 1500]], B = 700, hh = (x, y) => B + H.reduce((s, [cx, cy, a, s2]) => s + a * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / s2), 0);
      const lv = [];
      for (let z = 800; z <= 2e3; z += 100) lv.push(z);
      const rr = (a, s2, z) => z >= B + a ? null : Math.sqrt(-s2 * Math.log((z - B) / a));
      const circ = lv.map((z) => H.map(([cx, cy, a, s2]) => {
        const r = rr(a, s2, z);
        return r && r < 150 ? `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="#8d6e63" stroke-width="${z % 500 ? 0.8 : 1.8}"/>${z % 500 ? "" : `<text x="${cx + r - 6}" y="${cy - 2}" font-size="9" fill="#5d4037">${z}</text>`}` : "";
      }).join("")).join("");
      box.innerHTML = `<p><b>Хөндлөн зүсэлтийн туршилт.</b> Масштаб 1 : 50 000 (зураг дээрх 1 px = 10 м). Изогипсийн алхам 100 м, тод шугам 500 м тутамд. A, B цэгийг чирж зүсэлтийн шугам тат. <b>Босоо өсгөлтийг</b> өөрчилж профиль хэрхэн «өндөрсөж» байгааг ажигла.</p>
 <svg viewBox="0 0 540 270" class="sv xs"><rect width="540" height="270" fill="#fbf8ef"/>${circ}<line class="xl" stroke="#c62828" stroke-width="2.5"/><circle class="xa" r="10" fill="#c62828"/><circle class="xb" r="10" fill="#1565c0"/><text class="xat" font-size="12" font-weight="800">A</text><text class="xbt" font-size="12" font-weight="800">B</text></svg>
 ${sl("ve", "Босоо өсгөлт (×)", 1, 10, 5)}<svg viewBox="0 0 540 170" class="sv xp"><path class="xpf" fill="#c8a27a" stroke="#6d4c41"/><line class="xlos" stroke="#ff1744" stroke-width="2" stroke-dasharray="6 4"/><g class="xg"></g></svg><p class="ro xinfo"></p>
 <label class="sl"><input type="checkbox" class="xlo"> 👁️ A-аас B харагдах эсэхийг (шууд харагдах шугам) харуулах</label>`;
      let A = [30, 115], Bp = [510, 160];
      const svg = $(".xs", box), P = $(".xp", box);
      const prof = () => {
        const n = 120, pts = [];
        for (let i = 0; i <= n; i++) {
          const t = i / n, x = A[0] + (Bp[0] - A[0]) * t, y = A[1] + (Bp[1] - A[1]) * t;
          pts.push(hh(x, y));
        }
        return pts;
      };
      const draw = (S) => {
        $(".xl", svg).setAttribute("x1", A[0]);
        $(".xl", svg).setAttribute("y1", A[1]);
        $(".xl", svg).setAttribute("x2", Bp[0]);
        $(".xl", svg).setAttribute("y2", Bp[1]);
        [[".xa", ".xat", A], [".xb", ".xbt", Bp]].forEach(([c, t, p]) => {
          $(c, svg).setAttribute("cx", p[0]);
          $(c, svg).setAttribute("cy", p[1]);
          $(t, svg).setAttribute("x", p[0] + 12);
          $(t, svg).setAttribute("y", p[1] - 10);
        });
        const pr = prof(), ve = S.ve, L = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]) * 10, sx = 520 / pr.length, vy = (h) => 160 - (h - 600) * ve * 0.0125;
        $(".xpf", P).setAttribute("d", "M10,165 " + pr.map((h, i) => `L${(10 + i * sx).toFixed(1)},${Math.max(4, vy(h)).toFixed(1)}`).join(" ") + ` L${10 + (pr.length - 1) * sx},165 Z`);
        const mx = Math.max(...pr), mn = Math.min(...pr), los = pr.every((h, i) => {
          const z = pr[0] + 10 + (pr[pr.length - 1] + 10 - pr[0] - 10) * i / (pr.length - 1);
          return h <= z + 1;
        });
        const lo = $(".xlo", box).checked, l = $(".xlos", P);
        l.setAttribute("x1", 10);
        l.setAttribute("y1", vy(pr[0] + 10));
        l.setAttribute("x2", 10 + (pr.length - 1) * sx);
        l.setAttribute("y2", vy(pr[pr.length - 1] + 10));
        l.style.display = lo ? "" : "none";
        l.setAttribute("stroke", los ? "#2e7d32" : "#ff1744");
        $(".xg", P).innerHTML = [800, 1200, 1600, 2e3].map((z) => `<line x1="10" x2="530" y1="${vy(z)}" y2="${vy(z)}" stroke="#0002"/><text x="12" y="${vy(z) - 2}" font-size="9">${z} м</text>`).join("");
        box.dataset.st = JSON.stringify({ a: Math.round(pr[0]), b: Math.round(pr[pr.length - 1]), L: Math.round(L), mx: Math.round(mx), los });
        return { v: fmt(S.ve, 0), d: `Зүсэлтийн урт ≈ ${fmt(L / 1e3, 2)} км · A ${Math.round(pr[0])} м · B ${Math.round(pr[pr.length - 1])} м · хамгийн өндөр ${Math.round(mx)} м · хамгийн нам ${Math.round(mn)} м${lo ? los ? " · ✓ A-аас B харагдана" : " · ✗ A-аас B харагдахгүй (саад бий)" : ""}` };
      };
      const S0 = () => ({ ve: +$('[data-s="ve"]', box).value });
      const re = () => {
        const r = draw(S0());
        $('[data-o="ve"]', box).textContent = r.v;
        $(".xinfo", box).textContent = r.d;
      };
      $('[data-s="ve"]', box).oninput = re;
      $(".xlo", box).onchange = re;
      let drag = null;
      const pt = (e) => {
        const r = svg.getBoundingClientRect(), c = e.touches ? e.touches[0] : e;
        return [Math.max(5, Math.min(535, (c.clientX - r.left) / r.width * 540)), Math.max(5, Math.min(265, (c.clientY - r.top) / r.height * 270))];
      };
      svg.addEventListener("pointerdown", (e) => {
        const p = pt(e);
        drag = Math.hypot(p[0] - A[0], p[1] - A[1]) < Math.hypot(p[0] - Bp[0], p[1] - Bp[1]) ? "a" : "b";
        svg.setPointerCapture(e.pointerId);
      });
      svg.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const p = pt(e);
        if (drag === "a") A = p;
        else Bp = p;
        re();
      });
      svg.addEventListener("pointerup", () => drag = null);
      re();
      const st = () => JSON.parse(box.dataset.st);
      task(box, "sim", "<b>Туршилт 1.</b> Хэвтээ масштаб 1 : 50 000, босоо масштаб 1 см-т 100 м (1 : 10 000) бол босоо өсгөлт хэдэн дахин бэ?", (v) => Math.abs(num(v) - 5) < 0.01, "Босоо өсгөлт = хэвтээ масштабын хуваарь ÷ босоо масштабын хуваарь = 50 000 ÷ 10 000.", "sim");
      task(box, "sim", "<b>Туршилт 2.</b> A эсвэл B-г уулын энгэр дээр чирж тавь (өндрийн зөрүү ≥150 м). Дээрх мэдээллээс A ба B-гийн өндрийн зөрүү, зүсэлтийн уртыг ашиглан <b>дундаж налуу (%)</b>-г тооцоол: налуу = өндрийн зөрүү ÷ хэвтээ зай × 100.", (v) => {
        const s = st(), k = Math.abs(s.b - s.a) / Math.max(1, s.L) * 100;
        return Math.abs(s.b - s.a) >= 150 && Math.abs(num(v) - k) <= Math.max(0.6, k * 0.08);
      }, "A ба B-гийн өндрийн зөрүү 150 м-ээс их байхаар (нэг цэгийг оргил руу) байрлуул. Жишээ: зөрүү 600 м, зай 3 000 м → 600 ÷ 3000 × 100 = 20 %. Шугамаа өөрчилбөл хариу өөрчлөгдөнө!", "sim");
      task(box, "sim", "<b>Туршилт 3.</b> A-г нэг оргилын ард, B-г нөгөө талд байрлуулж, «👁️ харагдах эсэх»-ийг асаа. A-аас B харагдахгүй байх байрлал олоод «харагдахгүй» гэж бич; харагдах бол «харагдана».", (v) => {
        const s = st(), t = String(v).toLowerCase();
        return s.los ? /харагдана/.test(t) && !/гүй/.test(t) : /харагдахгүй/.test(t);
      }, "Профиль дээрх улаан тасархай шугам газрыг огтолж байвал харагдахгүй.", "sim");
    },
    scale(box) {
      box.innerHTML = `<p>Масштаб нь зураг дээрх зай газар дээр хэд дахин багасгагдсаныг заана. Масштаб, зураг дээрх зайг өөрчилж газар дээрх бодит зайг ажигла.</p>${sl("s", "Масштаб 1 :", 0, 5, 2)}${sl("c", "Зураг дээрх зай (см)", 0.5, 20, 4.6, 0.1)}
 <svg viewBox="0 0 520 70" class="sv"><g id="ru"></g></svg><p class="ro" data-o="r"></p>`;
      const SC = [1e4, 25e3, 5e4, 1e5, 1e6, 1e7];
      bind(box, (S) => {
        const d = SC[S.s];
        $("#ru", box).innerHTML = `<rect x="10" y="20" width="${S.c * 24}" height="14" fill="#1d4e89"/>` + Array.from({ length: 21 }, (_, i) => `<line x1="${10 + i * 24}" y1="36" x2="${10 + i * 24}" y2="${i % 5 ? 42 : 48}" stroke="#17324a"/>`).join("");
        return { s: d.toLocaleString("mn-MN"), c: fmt(S.c), r: `${fmt(S.c)} см × ${d.toLocaleString("mn-MN")} = ${fmt(S.c * d / 100, 0)} м = <b>${fmt(S.c * d / 1e5, 2)} км</b> · «1 см-т ${fmt(d / 1e5, 2)} км»` };
      });
      task(box, "sim", "<b>1 : 25 000</b> масштабтай байрзүйн зурагт <b>6 см</b> зай газар дээр хэдэн км вэ?", near(1.5, 0.02), "6 × 25 000 = 150 000 см.", "sim");
    },
    pyramid(box) {
      box.innerHTML = `<p>Төрөлт, нас баралтыг өөрчилж нас хүйсийн суварга, хүн ам зүйн шилжилтийн <b>үе шат</b> хэрхэн өөрчлөгдөхийг ажигла.</p>${sl("b", "Төрөлт (‰)", 8, 48, 40)}${sl("d", "Нас баралт (‰)", 5, 35, 30)}<svg viewBox="0 0 520 230" class="sv"><g id="py"></g></svg><p class="ro" data-o="r"></p>`;
      const st = (b, d) => b < d ? 5 : b > 30 && d > 20 ? 1 : b > 30 ? 2 : b > 18 ? 3 : 4;
      bind(box, (S) => {
        const g = Array.from({ length: 17 }, (_, i) => {
          const a = i * 5;
          return Math.exp(-(S.d / 1e3) * a * 2.2) * Math.pow(S.b / S.d, 0) * (1 + (S.b - 15) / 40 * Math.max(0, (40 - a) / 40));
        });
        const m = Math.max(...g);
        $("#py", box).innerHTML = g.map((v, i) => {
          const w = v / m * 200, y = 210 - i * 12;
          return `<rect x="${260 - w}" y="${y}" width="${w}" height="10" fill="#3a86ff"/><rect x="260" y="${y}" width="${w * 0.97}" height="10" fill="#ef476f"/><text x="262" y="${y + 9}" font-size="8" fill="#fff">${i * 5}</text>`;
        }).join("");
        const s = st(S.b, S.d);
        return { b: S.b, d: S.d, r: `Байгалийн өсөлт: <b>${fmt((S.b - S.d) / 10)} %</b> жилд · Үе шат: <b>${s}</b> ${["", "(өндөр төрөлт, өндөр нас баралт)", "(нас баралт буурсан, хүн ам хурдан өснө)", "(төрөлт буурч эхэлсэн)", "(хоёулаа бага)", "(нас баралт төрөлтөөс их: хүн ам хорогдоно)"][s]}` };
      });
      task(box, "sim", "Гулсуураар <b>4-р үе шат</b>-ыг (төрөлт, нас баралт хоёулаа бага) тохируулаад, тэр үеийн төрөлтийн утгыг (‰) бич.", (v) => {
        const b = +$('[data-s="b"]', box).value, d = +$('[data-s="d"]', box).value;
        return st(b, d) === 4 && Math.abs(num(v) - b) <= 1;
      }, "Төрөлтийг 18-аас бага, нас баралтыг түүнээс бага болго.", "sim");
    },
    greenhouse(box) {
      box.innerHTML = `<p>Агаар дахь CO₂ нэмэгдэх тусам хүлэмжийн нөлөө хүчтэй болно. Ойролцоогоор: <b>ΔT ≈ 3 °C × log₂(CO₂ ÷ 280)</b> (аж үйлдвэрийн өмнөх 280 ppm-тэй харьцуулбал).</p>${sl("c", "CO₂ (ppm)", 280, 1e3, 425, 5)}
 <svg viewBox="0 0 520 170" class="sv"><rect width="520" height="170" fill="#0b2545"/><circle cx="260" cy="200" r="120" fill="#2d6a4f"/><circle id="gh" cx="260" cy="200" r="150" fill="#f2a541"/><path d="M60,10 L230,110" stroke="#ffd166" stroke-width="4"/><path id="ir" d="M300,90 L440,10" stroke="#ff595e" stroke-width="4"/></svg><p class="ro" data-o="r"></p>`;
      bind(box, (S) => {
        const dT = 3 * Math.log2(S.c / 280);
        $("#gh", box).setAttribute("opacity", Math.min(0.6, (S.c - 250) / 1200));
        $("#ir", box).setAttribute("opacity", Math.max(0.2, 1 - (S.c - 280) / 900));
        return { c: S.c, r: `Дулаарал ≈ <b>${fmt(dT)} °C</b> · ${S.c <= 430 ? "одоогийн түвшин орчим" : "Парисын 1,5–2 °C-ийн хязгаар " + (dT > 2 ? "<b>давна</b>" : "ойртоно")}` };
      });
      task(box, "sim", "CO₂ аж үйлдвэрийн өмнөхөөс <b>2 дахин</b> (560 ppm) болбол дэлхий ойролцоогоор хэдэн °C дулаарах вэ?", near(3, 0.3), "Гулсуурыг 560 болго.", "sim");
    },
    moon(box) {
      const N = ["Шинэ сар", "Хавирган (өсөх)", "Эхний хагас", "Өсөх тэргэл", "Тэргэл сар", "Хорогдох тэргэл", "Сүүлийн хагас", "Хавирган (хорогдох)"];
      box.innerHTML = `<p>Сар Дэлхийг ≈ 29,5 хоногт тойрно. Өдрийг өөрчилж сарны хувирал, Нар–Дэлхий–Сарны байрлалыг ажигла. Нар хиртэлт <b>шинэ сарын</b>, сар хиртэлт <b>тэргэл сарын</b> үед л болно.</p>${sl("d", "Сарын өдөр", 0, 29.5, 7, 0.5)}
 <svg viewBox="0 0 520 170" class="sv"><rect width="520" height="170" fill="#0b2545"/><circle cx="40" cy="85" r="22" fill="#ffd166"/><circle cx="300" cy="85" r="18" fill="#3a86ff"/><g id="mo"></g><g id="mp" transform="translate(450,85)"></g></svg><p class="ro" data-o="r"></p>`;
      bind(box, (S) => {
        const a = 2 * Math.PI * S.d / 29.53, x = 300 - 70 * Math.cos(a), y = 85 - 70 * Math.sin(a), f = (1 - Math.cos(a)) / 2, k = Math.round(S.d / 29.53 * 8) % 8;
        $("#mo", box).innerHTML = `<circle cx="${x}" cy="${y}" r="9" fill="#ddd"/>`;
        const rx = Math.abs(1 - 2 * f) * 28;
        $("#mp", box).innerHTML = `<circle r="28" fill="#333"/><path d="M0,-28 A28,28 0 0 ${S.d < 14.77 ? 1 : 0} 0,28 A${rx},28 0 0 ${f > 0.5 === S.d < 14.77 ? 1 : 0} 0,-28" fill="#eee"/>`;
        return { d: fmt(S.d), r: `<b>${N[k]}</b> · гэрэлтсэн хэсэг ≈ ${fmt(f * 100, 0)} %` };
      });
      task(box, "sim", "Сар хиртэлт болох боломжтой сарны хувирлыг гулсуураар олоод, тэр нь сарын хэддүгээр өдөр (≈) вэ?", near(14.8, 1.6), "Сар Нарны эсрэг талд, тэргэл болох өдрийг ол.", "sim");
    },
    mercator(box) {
      box.innerHTML = `<p>Меркаторын тусгагт өргөрөг ихсэх тусам объект <b>1 ÷ cos φ</b> дахин томорч харагдана (талбай нь бүр квадрат дахин). Өргөргийг өөрчилж «дөрвөлжин» хэрхэн томрохыг ажигла.</p>${sl("f", "Өргөрөг φ (°)", 0, 80, 60)}
 <svg viewBox="0 0 520 190" class="sv"><rect x="20" y="70" width="40" height="40" fill="#3a86ff"/><text x="40" y="128" font-size="10" text-anchor="middle">экватор</text><rect id="mq" fill="#ef476f"/></svg><p class="ro" data-o="r"></p>`;
      bind(box, (S) => {
        const k = 1 / Math.cos(rad(S.f)), q = $("#mq", box), w = Math.min(170, 40 * k);
        q.setAttribute("x", 200);
        q.setAttribute("y", 95 - w / 2);
        q.setAttribute("width", w);
        q.setAttribute("height", w);
        return { f: S.f + "°", r: `Урт ≈ <b>${fmt(k, 2)}</b> дахин, талбай ≈ <b>${fmt(k * k, 2)}</b> дахин томорч харагдана` };
      });
      task(box, "sim", "60° өргөрөгт орших газрын талбай Меркаторын зурагт ойролцоогоор хэд дахин томорч харагдах вэ?", near(4, 0.2), "Урт 2 дахин → талбай 2 × 2.", "sim");
    },
    water(box) {
      const st = ["Ууршилт", "Конденсац (үүл)", "Тунадас", "Гадаргын урсац", "Шүүрэлт (газрын доорх ус)"];
      const pos = [[150, 120, 150, 40], [180, 30, 330, 30], [360, 40, 360, 110], [390, 140, 240, 165], [300, 150, 330, 195]];
      box.innerHTML = `<p>Усны эргэлтийн хөдөлгөөнт загвар. Сум бүр аль үе шат вэ? Дугаар бүрт тохирохыг сонгоорой.</p><svg viewBox="0 0 520 210" class="sv"><rect width="520" height="210" fill="#e8f4ff"/><rect x="0" y="130" width="200" height="80" fill="#1d4e89"/><path d="M200,130 L300,60 L520,130 L520,210 L200,210Z" fill="#8d6e63"/><ellipse cx="260" cy="30" rx="90" ry="18" fill="#fff"/>
 ${pos.map((p, i) => `<line x1="${p[0]}" y1="${p[1]}" x2="${p[2]}" y2="${p[3]}" stroke="#c62828" stroke-width="3" stroke-dasharray="8 6"><animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite"/></line><circle cx="${(p[0] + p[2]) / 2}" cy="${(p[1] + p[3]) / 2}" r="11" fill="#fff" stroke="#c62828"/><text x="${(p[0] + p[2]) / 2}" y="${(p[1] + p[3]) / 2 + 4}" font-size="12" text-anchor="middle" font-weight="700">${i + 1}</text>`).join("")}</svg>
 <div class="wsel">${pos.map((_, i) => `<label>${i + 1}: <select data-i="${i}"><option value="">—</option>${st.map((s, j) => `<option value="${j}">${s}</option>`).join("")}</select></label>`).join(" ")}</div><button class="wgo">Шалгах</button> <span class="fb wout"></span>`;
      let tries = 0;
      $(".wgo", box).onclick = () => {
        tries++;
        const ok = $$(".wsel select", box).filter((s) => +s.value === +s.dataset.i && s.value !== "").length, o = $(".wout", box);
        if (ok === 5) {
          o.className = "fb wout good";
          o.textContent = "✓ Усны эргэлтийн бүх үе шатыг зөв таньлаа!";
          if (!box.dataset.ok) {
            box.dataset.ok = 1;
            fire("sim", { v: 20, sk: "sim", sc: tries === 1 ? 100 : 70, msg: "загвараар судаллаа" });
          }
        } else {
          o.className = "fb wout wrong";
          o.textContent = `${ok}/5 зөв. Сумны чиглэлийг (дээш/доош/хажуу) анхаар.`;
        }
      };
    }
  };
  const INST = {
    thermo(box) {
      const t = Math.round(R(-25, 30));
      box.innerHTML = `<svg viewBox="0 0 120 260" class="iv"><rect x="48" y="10" width="24" height="210" rx="12" fill="#fff" stroke="#17324a"/><circle cx="60" cy="230" r="20" fill="#c62828"/><rect x="54" y="${20 + (40 - t) * 2.5}" width="12" height="${210 - (20 + (40 - t) * 2.5)}" fill="#c62828"/>${Array.from({ length: 17 }, (_, i) => {
        const v = 40 - i * 5, y = 20 + i * 12.5;
        return `<line x1="72" y1="${y}" x2="${v % 10 ? 80 : 86}" y2="${y}" stroke="#17324a"/>${v % 10 ? "" : `<text x="90" y="${y + 4}" font-size="10">${v}</text>`}`;
      }).join("")}</svg>`;
      task(box, "inst", "Термометрийн заалтыг унш: агаарын температур хэдэн °C вэ?", near(t, 1), "Улаан баганын оройг шкалын хамгийн ойр шугамтай харьцуул (нэг жижиг хуваарь = 5 °C... шугам хооронд тооцоол).", "inst");
    },
    baro(box) {
      const p = Math.round(R(960, 1045));
      const a = rad(-135 + (p - 950) / 100 * 270);
      box.innerHTML = `<svg viewBox="0 0 220 220" class="iv"><circle cx="110" cy="110" r="100" fill="#fffdf5" stroke="#8d6e63" stroke-width="6"/>${Array.from({ length: 21 }, (_, i) => {
        const v = 950 + i * 5, b = rad(-135 + i * 13.5);
        return `<line x1="${110 + 80 * Math.sin(b)}" y1="${110 - 80 * Math.cos(b)}" x2="${110 + (i % 2 ? 88 : 92) * Math.sin(b)}" y2="${110 - (i % 2 ? 88 : 92) * Math.cos(b)}" stroke="#17324a"/>${i % 2 ? "" : `<text x="${110 + 66 * Math.sin(b)}" y="${114 - 66 * Math.cos(b)}" font-size="9" text-anchor="middle">${v}</text>`}`;
      }).join("")}<line x1="110" y1="110" x2="${110 + 75 * Math.sin(a)}" y2="${110 - 75 * Math.cos(a)}" stroke="#c62828" stroke-width="3"/><circle cx="110" cy="110" r="6"/><text x="110" y="160" font-size="11" text-anchor="middle">гПа</text></svg>`;
      task(box, "inst", "Анероид барометрийн заалт хэдэн гПа вэ? Энэ нь өндөр (≥1013) эсвэл нам даралт уу гэдгийг ч бод.", near(p, 3), "Нэг жижиг хуваарь = 5 гПа.", "inst");
    },
    rain(box) {
      const m = Math.round(R(3, 46));
      box.innerHTML = `<svg viewBox="0 0 140 260" class="iv"><path d="M20,20 L120,20 L95,50 L45,50Z" fill="#cfd8dc"/><rect x="45" y="50" width="50" height="200" fill="#fff" stroke="#17324a"/><rect x="46" y="${248 - m * 4}" width="48" height="${m * 4}" fill="#64b5f6"/>${Array.from({ length: 11 }, (_, i) => `<line x1="95" y1="${248 - i * 20}" x2="105" y2="${248 - i * 20}" stroke="#17324a"/><text x="108" y="${252 - i * 20}" font-size="9">${i * 5}</text>`).join("")}</svg>`;
      task(box, "inst", "Хур тунадас хэмжигчийн усны түвшин хэдэн мм вэ?", near(m, 1.5), "Нэг хуваарь = 5 мм.", "inst");
    },
    compass(box) {
      const tg = RI(20, 340);
      box.innerHTML = `<p>Луужингийн зүү <b>хойд зүгийг</b> заана. Азимут = хойд зүгээс цагийн зүүний дагуу объект хүртэлх өнцөг. Гулсуураар чиглэлээ 🚩 туг руу эргүүл.</p>${sl("a", "Азимут (°)", 0, 359, 0)}<svg viewBox="0 0 240 240" class="iv"><circle cx="120" cy="120" r="100" fill="#fffdf5" stroke="#17324a"/><text x="120" y="32" text-anchor="middle" font-weight="700">Х</text><text x="214" y="124" text-anchor="middle">З</text><text x="120" y="216" text-anchor="middle">Ө</text><text x="26" y="124" text-anchor="middle">Б</text><text x="${120 + 112 * Math.sin(rad(tg))}" y="${124 - 112 * Math.cos(rad(tg))}" text-anchor="middle" font-size="16">🚩</text><line id="cn" x1="120" y1="120" stroke="#c62828" stroke-width="3"/></svg>`;
      bind(box, (S) => {
        const l = $("#cn", box);
        l.setAttribute("x2", 120 + 90 * Math.sin(rad(S.a)));
        l.setAttribute("y2", 120 - 90 * Math.cos(rad(S.a)));
        return { a: S.a + "°" };
      });
      task(box, "inst", "Туг руу чиглэсэн азимутыг тодорхойлж бич (±5°).", near(tg, 5), "Улаан сумыг туг руу чиглүүлээд гулсуурын утгыг унш.", "inst");
    },
    vane(box) {
      const D8 = ["Хойд", "Зүүн хойд", "Зүүн", "Зүүн өмнөд", "Өмнөд", "Баруун өмнөд", "Баруун", "Баруун хойд"], k = RI(0, 7), a = k * 45;
      box.innerHTML = `<p><b>Флюгер</b> (салхины сэлүүр)-ийн сум салхи <b>ирж буй зүг рүү</b> заана; салхийг ирж буй зүгээр нь нэрлэдэг.</p><svg viewBox="0 0 220 220" class="iv"><circle cx="110" cy="110" r="95" fill="#f3f8fb" stroke="#9fb2c0"/>${["Х", "ЗХ", "З", "ЗӨ", "Ө", "БӨ", "Б", "БХ"].map((t, i) => `<text x="${110 + 100 * Math.sin(rad(i * 45))}" y="${114 - 100 * Math.cos(rad(i * 45))}" text-anchor="middle" font-size="11">${t}</text>`).join("")}<g transform="rotate(${a} 110 110)"><line x1="110" y1="170" x2="110" y2="50" stroke="#17324a" stroke-width="4"/><path d="M110,40 L100,60 L120,60Z" fill="#c62828"/><path d="M98,160 L122,160 L110,180Z" fill="#9fb2c0"/></g></svg>
 <p>Салхи аль зүгээс үлээж байна? <select class="vs"><option value="">—</option>${D8.map((d, i) => `<option value="${i}">${d}</option>`).join("")}</select> <button class="vgo">Шалгах</button> <span class="fb vout"></span></p>`;
      let tr = 0;
      $(".vgo", box).onclick = () => {
        tr++;
        const o = $(".vout", box);
        if (+$(".vs", box).value === k && $(".vs", box).value !== "") {
          o.className = "fb vout good";
          o.textContent = "✓ Зөв! " + D8[k] + " салхи.";
          if (!box.dataset.ok) {
            box.dataset.ok = 1;
            fire("inst", { v: 20, sk: "inst", sc: tr === 1 ? 100 : 60, msg: "багажаар хэмжлээ" });
          }
        } else {
          o.className = "fb vout wrong";
          o.textContent = "Улаан сум аль зүг рүү заасныг хар.";
        }
      };
    },
    seismo(box) {
      const dt = RI(8, 60);
      box.innerHTML = `<p><b>Сейсмограф</b> газрын хөдлөлтийг бичнэ. P долгион (хурдан) түрүүлж, S долгион (удаан) хожуу ирнэ. Хоцролтын хугацаа × ≈ 8 км ≈ голомт хүртэлх зай.</p>
 <svg viewBox="0 0 520 140" class="iv"><line x1="10" y1="70" x2="510" y2="70" stroke="#9fb2c0"/>${Array.from({ length: 11 }, (_, i) => `<line x1="${10 + i * 50}" y1="125" x2="${10 + i * 50}" y2="132" stroke="#17324a"/><text x="${10 + i * 50}" y="139" font-size="9" text-anchor="middle">${i * 10}с</text>`).join("")}
 <polyline fill="none" stroke="#17324a" points="${Array.from({ length: 500 }, (_, x) => {
        const t = x / 5, p = t > 10 ? Math.sin(t * 9) * Math.exp(-(t - 10) / 6) * 12 : 0, s = t > 10 + dt ? Math.sin(t * 4) * Math.exp(-(t - 10 - dt) / 10) * 40 : 0;
        return `${10 + x},${70 - p - s}`;
      }).join(" ")}"/><text x="${10 + 50}" y="20" font-size="11" fill="#1d4e89">P</text><text x="${10 + (10 + dt) * 5}" y="20" font-size="11" fill="#c62828">S</text></svg>`;
      task(box, "inst", "P ба S долгионы хоцролтыг уншаад голомт хүртэлх зайг (км) тооцоол.", (v) => Math.abs(num(v) - dt * 8) <= dt * 8 * 0.15 + 8, "S эхлэх секунд − P эхлэх секунд (10 с), гарсныг 8-аар үржүүл.", "inst");
    },
    hygro(box) {
      const w = RI(13, 18), T = { 20: 100, 19: 91, 18: 83, 17: 74, 16: 66, 15: 59, 14: 51, 13: 44, 12: 37 };
      box.innerHTML = `<p><b>Психрометр</b> нь хуурай ба нойтон 2 термометртэй. Нойтон термометрийн уур ууршихад хөрнө: ялгаа их байх тусам агаар хуурай.</p><table class="ht"><tr><th>Хуурай</th><th>Нойтон</th></tr><tr><td>20 °C</td><td>${w} °C</td></tr></table>
 <table class="ht"><tr><th>Нойтон (хуурай 20 °C үед)</th>${Object.keys(T).reverse().map((k) => `<th>${k}</th>`).join("")}</tr><tr><td>Харьцангуй чийг, %</td>${Object.keys(T).reverse().map((k) => `<td>${T[k]}</td>`).join("")}</tr></table>`;
      task(box, "inst", "Хүснэгтээс харьцангуй чийгийг (%) олж бич.", near(T[w], 1), "Нойтон термометрийн утгын баганыг хүснэгтээс ол.", "inst");
    },
    clino(box) {
      const a = RI(4, 28);
      box.innerHTML = `<p><b>Клинометр</b> (налуу хэмжигч) газрын налуугийн өнцгийг хэмжинэ. Налуу (%) = tan(α) × 100.</p><svg viewBox="0 0 260 150" class="iv"><path d="M10,140 L250,140 L250,${140 - 240 * Math.tan(rad(a))}Z" fill="#a1887f"/><path d="M60,140 A50,50 0 0 0 ${10 + 50 * Math.cos(rad(a)) + 0},${140 - 50 * Math.sin(rad(a))}" fill="none" stroke="#c62828"/><text x="70" y="132" font-size="12" fill="#c62828">α = ${a}°</text></svg>`;
      task(box, "inst", `Налуугийн өнцөг α = ${a}° бол налуу хэдэн хувь вэ? (tan-ийг тооны машинаар бодож болно)`, near(Math.tan(rad(a)) * 100, 1.5), "tan(α) × 100.", "inst");
    },
    gnomon(box) {
      const h = RI(15, 70), s = 1 / Math.tan(rad(h));
      box.innerHTML = `<p><b>Гномон</b> — эртний нарны цаг: босоо саваа ба сүүдэр. tan(h) = савааны өндөр ÷ сүүдрийн урт.</p><svg viewBox="0 0 300 140" class="iv"><line x1="40" y1="130" x2="40" y2="${130 - 60}" stroke="#17324a" stroke-width="4"/><line x1="40" y1="130" x2="${40 + 60 * s}" y2="130" stroke="#555" stroke-width="6" opacity=".6"/><text x="20" y="100" font-size="11">1 м</text><text x="${40 + 30 * s}" y="125" font-size="11">${fmt(s, 2)} м</text></svg>`;
      task(box, "inst", "1 м саваа <b>" + fmt(s, 2) + " м</b> сүүдэртэй бол Нарны өндөр (h) хэдэн градус вэ?", near(h, 1.5), "h = arctan(1 ÷ сүүдэр).", "inst");
    },
    gps(box) {
      const C = [["Улаанбаатар", 47.92, 106.92], ["Даланзадгад", 43.57, 104.42], ["Мөрөн", 49.64, 100.16], ["Чойбалсан", 48.07, 114.53]], k = RI(0, 3);
      box.innerHTML = `<p><b>GPS хүлээн авагч</b> дор хаяж 4 хиймэл дагуулын дохиогоор байршлыг өргөрөг, уртрагаар тогтооно.</p><div class="gpsd">📡 ${fmt(C[k][1], 2)}° х.ө. · ${fmt(C[k][2], 2)}° з.у.</div>
 <p>Аль хотод байна вэ? <select class="gs"><option value="">—</option>${C.map((c, i) => `<option value="${i}">${c[0]}</option>`).join("")}</select> <button class="ggo">Шалгах</button> <span class="fb gout"></span></p>`;
      let tr = 0;
      $(".ggo", box).onclick = () => {
        tr++;
        const o = $(".gout", box);
        if ($(".gs", box).value === String(k)) {
          o.className = "fb gout good";
          o.textContent = "✓ Зөв!";
          if (!box.dataset.ok) {
            box.dataset.ok = 1;
            fire("inst", { v: 20, sk: "inst", sc: tr === 1 ? 100 : 60, msg: "багажаар хэмжлээ" });
          }
        } else {
          o.className = "fb gout wrong";
          o.textContent = "Уртрагыг анхаар: зүүн тийш явах тусам ихсэнэ.";
        }
      };
    },
    ruler(box) {
      const sc = [25e3, 5e4, 1e5, 2e5, 1e6][RI(0, 4)], cm = RI(3, 12) + RI(0, 9) / 10, km = cm * sc / 1e5;
      box.innerHTML = `<p><b>Масштабын шугам, курвиметр</b> — газрын зураг дээрх зайг бодит зай руу шилжүүлнэ.</p><svg viewBox="0 0 320 70" class="iv"><line x1="10" y1="40" x2="${10 + cm * 24}" y2="40" stroke="#c62828" stroke-width="4"/>${Array.from({ length: 14 }, (_, i) => `<line x1="${10 + i * 24}" y1="30" x2="${10 + i * 24}" y2="50" stroke="#17324a"/><text x="${10 + i * 24}" y="64" font-size="10" text-anchor="middle">${i}</text>`).join("")}<text x="10" y="18" font-size="12">Масштаб 1:${sc.toLocaleString("en").replace(/,/g, " ")} · улаан шугам = ${fmt(cm, 1)} см</text></svg>`;
      task(box, "inst", `Улаан шугамын бодит зай хэдэн км вэ?`, near(km, Math.max(0.05, km * 0.03)), `1 см = ${sc / 1e5} км. ${fmt(cm, 1)} × ${sc / 1e5} = ?`, "inst");
    },
    altim(box) {
      const p = RI(560, 740), h = Math.round((760 - p) * 10.5);
      box.innerHTML = `<p><b>Өндөр хэмжигч (альтиметр)</b> — агаарын даралтаар өндрийг тооцно. Далайн түвшинд ≈ 760 мм м.у.б.; доод давхаргад өндөр <b>10,5 м</b> нэмэгдэх тутам даралт ≈ <b>1 мм</b> буурна.</p><div class="gpsd">🏔️ Уулын оройд: ${p} мм м.у.б.</div>`;
      task(box, "inst", "Уулын орой далайн түвшнээс хэдэн метр өндөр вэ?", near(h, Math.max(30, h * 0.04)), `(760 − ${p}) × 10,5 = ?`, "inst");
    },
    anemo(box) {
      const n = RI(8, 25), c = +R(0.5, 0.9).toFixed(2), v = n * c / 10;
      box.innerHTML = `<p><b>Анемометр</b> — салхины хурдыг аягануудын эргэлтээр хэмжинэ.</p><svg viewBox="0 0 200 140" class="iv"><g style="transform-origin:100px 70px;animation:gzspin ${(10 / n).toFixed(2)}s linear infinite"><line x1="40" y1="70" x2="160" y2="70" stroke="#17324a" stroke-width="3"/><line x1="100" y1="10" x2="100" y2="130" stroke="#17324a" stroke-width="3"/>${[[40, 70], [160, 70], [100, 10], [100, 130]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="#1b7a8c"/>`).join("")}</g><circle cx="100" cy="70" r="5"/></svg><style>@keyframes gzspin{to{transform:rotate(360deg)}}</style><p>10 секундэд <b>${n}</b> эргэлт хийсэн. Нэг эргэлтэд аяга <b>${fmt(c, 2)} м</b> зам туулна.</p>`;
      task(box, "inst", "Салхины хурд хэдэн м/с вэ?", near(v, 0.15), `(${n} × ${fmt(c, 2)}) ÷ 10 = ?`, "inst");
    },
    areo(box) {
      const rho = RI(1005, 1030), S = Math.round((rho - 1e3) * 1.4);
      box.innerHTML = `<p><b>Ареометр</b> — усны нягтаар давсжилтыг тодорхойлно. Ойролцоо дүрэм: давсжилт (‰) ≈ (нягт − 1000) × 1,4.</p><div class="gpsd">🧪 Усны нягт: ${rho} кг/м³</div>`;
      task(box, "inst", "Энэ усны давсжилт хэдэн ‰ вэ? (Дэлхийн далайн дундаж ≈ 35 ‰)", near(S, 1), `(${rho} − 1000) × 1,4`, "inst");
    },
    flow(box) {
      const L = RI(10, 30), t = RI(8, 40), w = RI(6, 40), d = +R(0.4, 2).toFixed(1), v = L / t, Q = v * w * d;
      box.innerHTML = `<p><b>Хөвүүрээр урсгалын хурд хэмжих</b>: хөвүүр ${L} м замыг <b>${t} с</b>-д туулав. Голын өргөн ${w} м, дундаж гүн ${fmt(d, 1)} м.</p>`;
      task(box, "inst", "Голын зарцуулга (Q = хурд × өргөн × гүн) хэдэн м³/с вэ?", near(Q, Math.max(0.2, Q * 0.05)), `Хурд = ${L} ÷ ${t} м/с; дараа нь × ${w} × ${fmt(d, 1)}`, "inst");
    },
    soil(box) {
      const s = RI(20, 70), c = RI(5, 40), si = 100 - s - c;
      const cls = c >= 35 ? "Шавранцар (шавар ихтэй)" : s >= 55 ? "Элсэнцэр" : "Хөнгөн шавранцар";
      box.innerHTML = `<p><b>Шигшүүрээр хөрсний механик бүрэлдэхүүн</b> тодорхойлов (100 г дээж):</p><table class="ht"><tr><th>Элс</th><th>Тоосонцор</th><th>Шавар</th></tr><tr><td>${s} г</td><td>${si} г</td><td>${c} г</td></tr></table><p>Ангилал: шавар ≥35% → шавранцар; элс ≥55% → элсэнцэр; бусад → хөнгөн шавранцар.</p>`;
      const ops = ["Шавранцар (шавар ихтэй)", "Элсэнцэр", "Хөнгөн шавранцар"];
      box.insertAdjacentHTML("beforeend", `<p>Ямар хөрс вэ? <select class="gs">${["—", ...ops].map((x, i) => `<option value="${i ? x : ""}">${x}</option>`).join("")}</select> <button class="ggo">Шалгах</button> <span class="fb gout"></span></p>`);
      let tr = 0;
      $(".ggo", box).onclick = () => {
        tr++;
        const o = $(".gout", box);
        if ($(".gs", box).value === cls) {
          o.className = "fb gout good";
          o.textContent = "✓ Зөв!";
          if (!box.dataset.ok) {
            box.dataset.ok = 1;
            fire("inst", { v: 20, sk: "inst", sc: tr === 1 ? 100 : 60, msg: "багажаар хэмжлээ" });
          }
        } else {
          o.className = "fb gout wrong";
          o.textContent = "Шаврын болон элсний хувийг дүрэмтэй харьцуул.";
        }
      };
    },
    pyrano(box) {
      const h = RI(15, 75), I = Math.round(1e3 * Math.sin(rad(h)));
      box.innerHTML = `<p><b>Пиранометр</b> — нарны цацрагийг хэмжинэ. Хэвтээ гадаргад ирэх шууд цацраг I = I₀ × sin(h), I₀ ≈ 1000 Вт/м² (h — нарны өндөр).</p><svg viewBox="0 0 220 120" class="iv"><line x1="10" y1="100" x2="210" y2="100" stroke="#17324a"/><line x1="110" y1="100" x2="${110 - 90 * Math.cos(rad(h))}" y2="${100 - 90 * Math.sin(rad(h))}" stroke="#f2a541" stroke-width="3"/><circle cx="${110 - 95 * Math.cos(rad(h))}" cy="${100 - 95 * Math.sin(rad(h))}" r="9" fill="#ffca28"/><text x="125" y="95" font-size="12">h = ${h}°</text></svg>`;
      task(box, "inst", "Хэвтээ гадаргад хэдэн Вт/м² цацраг ирэх вэ?", near(I, 15), `1000 × sin(${h}°); sin 30° = 0,5; sin 45° ≈ 0,71; sin 60° ≈ 0,87`, "inst");
    },
    planim(box) {
      const sc = RI(2, 10), n = RI(14, 40), A = n * sc * sc;
      const g = Array.from({ length: 64 }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, n);
      box.innerHTML = `<p><b>Палетка (тор)</b>-оор талбай хэмжинэ. 1 нүдний тал = ${sc} км.</p><svg viewBox="0 0 160 160" class="iv">${Array.from({ length: 64 }, (_, i) => `<rect x="${i % 8 * 20}" y="${Math.floor(i / 8) * 20}" width="20" height="20" fill="${g.includes(i) ? "#81c784" : "#fff"}" stroke="#90a4ae"/>`).join("")}</svg>`;
      task(box, "inst", "Ногоон талбай хэдэн км² вэ?", near(A, sc * sc * 0.6), `Ногоон нүдийг тоол → × ${sc} × ${sc}`, "inst");
    },
    mohs(box) {
      const M = [["Гипс", 2], ["Кальцит", 3], ["Флюорит", 4], ["Апатит", 5], ["Хээрийн жонш", 6], ["Кварц", 7], ["Топаз", 8]], k = RI(0, 6), m = M[k];
      box.innerHTML = `<p><b>Моосын хатуулгийн шатлал</b>: хумс 2,5 · зэс зоос 3,5 · шил 5,5 · ган хутга 6,5. Хатуу эрдэс зөөлнийг нь зурна.</p><div class="gpsd">🪨 Дээж: хумсаар ${m[1] < 2.5 ? "зурагдана" : "зурагдахгүй"} · зоосоор ${m[1] < 3.5 ? "зурагдана" : "зурагдахгүй"} · шилийг ${m[1] > 5.5 ? "зурна" : "зурахгүй"} · хутгаар ${m[1] < 6.5 ? "зурагдана" : "зурагдахгүй"}${m[1] >= 7 ? " · хутгыг зурна" : ""}</div>`;
      box.insertAdjacentHTML("beforeend", `<p>Аль эрдэс вэ? <select class="gs"><option value="">—</option>${M.map((x, i) => `<option value="${i}">${x[0]} (${x[1]})</option>`).join("")}</select> <button class="ggo">Шалгах</button> <span class="fb gout"></span></p>`);
      const ok = (i) => {
        const a = M[i][1];
        return a < 2.5 === m[1] < 2.5 && a < 3.5 === m[1] < 3.5 && a > 5.5 === m[1] > 5.5 && a < 6.5 === m[1] < 6.5 && a >= 7 === m[1] >= 7 && (m[1] < 7 || a === m[1]);
      };
      let tr = 0;
      $(".ggo", box).onclick = () => {
        tr++;
        const o = $(".gout", box), v = $(".gs", box).value;
        if (v !== "" && ok(+v)) {
          o.className = "fb gout good";
          o.textContent = "✓ Зөв! Туршилтын үр дүнтэй таарч байна.";
          if (!box.dataset.ok) {
            box.dataset.ok = 1;
            fire("inst", { v: 20, sk: "inst", sc: tr === 1 ? 100 : 60, msg: "багажаар хэмжлээ" });
          }
        } else {
          o.className = "fb gout wrong";
          o.textContent = "Хумс, зоос, шил, хутгатай харьцуулсан үр дүнг нэг нэгээр нь шалга.";
        }
      };
    },
    sextant(box) {
      const C = [["Улаанбаатар", 47.9], ["Мөрөн", 49.6], ["Даланзадгад", 43.6], ["Москва", 55.8], ["Бээжин", 39.9], ["Сингапур", 1.3]], k = RI(0, 5), h = C[k][1];
      box.innerHTML = `<p><b>Секстант</b> — Алтан гадас (Туйлын од)-ын тэнгэрийн хаяаас дээших өнцөг нь тухайн газрын <b>өргөрөгтэй тэнцүү</b>.</p><svg viewBox="0 0 220 130" class="iv"><line x1="10" y1="110" x2="210" y2="110" stroke="#17324a"/><line x1="40" y1="110" x2="${40 + 170 * Math.cos(rad(h))}" y2="${110 - 170 * Math.sin(rad(h))}" stroke="#1b7a8c" stroke-dasharray="4 3"/><text x="${40 + 150 * Math.cos(rad(h))}" y="${110 - 150 * Math.sin(rad(h)) - 6}" font-size="18">⭐</text><text x="70" y="104" font-size="12">${fmt(h, 1)}°</text></svg>`;
      task(box, "inst", "Ажиглагч хэдэн градусын хойд өргөрөгт байна вэ? Энэ аль хот вэ гэдгийг ч бод.", near(h, 0.6), "Од тэнгэрийн хаяанаас хэдэн градус өндөрт байна — тэр нь өргөрөг.", "inst");
    },
    trade(box) {
      const ex = RI(8, 16), im = RI(5, 12), b = ex - im;
      box.innerHTML = `<p><b>Худалдааны тэнцэл тооцоолуур</b>: экспорт ${ex} тэрбум $, импорт ${im} тэрбум $.</p>`;
      task(box, "inst", "Худалдааны тэнцэл хэд вэ (тэрбум $, ашигтай бол +, алдагдалтай бол −)?", near(b, 0.01), "Тэнцэл = экспорт − импорт", "inst");
    },
    pm25(box) {
      const v = RI(8, 320), L = [[12, "Сайн"], [35, "Дунд"], [55, "Мэдрэг бүлэгт эрүүл бус"], [150, "Эрүүл бус"], [250, "Маш эрүүл бус"], [1e9, "Аюултай"]], c = L.find((x) => v <= x[0])[1];
      box.innerHTML = `<p><b>PM2.5 мэдрэгч</b> — агаар дахь нарийн тоосонцор (мкг/м³). Ангилал: ≤12 Сайн · ≤35 Дунд · ≤55 Мэдрэг бүлэгт эрүүл бус · ≤150 Эрүүл бус · ≤250 Маш эрүүл бус · >250 Аюултай.</p><div class="gpsd">😷 Заалт: ${v} мкг/м³</div><p>Ангилал: <select class="gs">${["—", ...L.map((x) => x[1])].map((x, i) => `<option value="${i ? x : ""}">${x}</option>`).join("")}</select> <button class="ggo">Шалгах</button> <span class="fb gout"></span></p>`;
      let tr = 0;
      $(".ggo", box).onclick = () => {
        tr++;
        const o = $(".gout", box);
        if ($(".gs", box).value === c) {
          o.className = "fb gout good";
          o.textContent = "✓ Зөв!";
          if (!box.dataset.ok) {
            box.dataset.ok = 1;
            fire("inst", { v: 20, sk: "inst", sc: tr === 1 ? 100 : 60, msg: "багажаар хэмжлээ" });
          }
        } else {
          o.className = "fb gout wrong";
          o.textContent = "Заалтыг ангиллын хязгааруудтай харьцуул.";
        }
      };
    },
    popclock(box) {
      const b = RI(380, 450) / 100, d = RI(180, 220) / 100, m = RI(5, 30), inc = Math.round((b - d) * 60 * m);
      box.innerHTML = `<p><b>Дэлхийн хүн амын цаг</b>: секунд тутамд ≈ ${fmt(b, 2)} хүүхэд төрж, ≈ ${fmt(d, 2)} хүн нас бардаг.</p>`;
      task(box, "inst", `${m} минутад дэлхийн хүн ам хэдэн хүнээр нэмэгдэх вэ?`, near(inc, Math.max(3, inc * 0.02)), `(${fmt(b, 2)} − ${fmt(d, 2)}) × 60 × ${m}`, "inst");
    },
    kurvi(box) {
      const pts = [];
      let x = 10, y = 60;
      for (let i = 0; i < 9; i++) {
        x += 30;
        y = Math.max(15, Math.min(105, y + RI(-35, 35)));
        pts.push([x, y]);
      }
      const P = [[10, 60], ...pts];
      let px = 0;
      for (let i = 1; i < P.length; i++) px += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      const cm = Math.round(px / 30 * 10) / 10, sc = [5e4, 1e5, 2e5, 5e5][RI(0, 3)], km = cm * sc / 1e5;
      box.innerHTML = `<p><b>Курвиметр</b> — муруй шугамын (гол, зам, хил) уртыг дугуйгаар нь гүйлгэж хэмжинэ. Энд 1 см = 30 нэгж.</p><svg viewBox="0 0 300 120" class="iv"><polyline points="${P.map((p) => p.join(",")).join(" ")}" fill="none" stroke="#1565c0" stroke-width="4"/><text x="8" y="14" font-size="11">Курвиметрийн заалт: ${fmt(cm, 1)} см · масштаб 1:${sc.toLocaleString("en").replace(/,/g, " ")}</text></svg>`;
      task(box, "inst", "Голын бодит урт хэдэн км вэ?", near(km, Math.max(0.05, km * 0.03)), `${fmt(cm, 1)} см × ${sc / 1e5} км`, "inst");
    },
    echo(box) {
      const t = +R(0.02, 8).toFixed(2), d = Math.round(1500 * t / 2);
      box.innerHTML = `<p><b>Эхолот</b> — дууны долгион ёроолд ойж буцах хугацаагаар усны гүнийг хэмжинэ. Усанд дуу ≈ 1500 м/с хурдтай.</p><div class="gpsd">🔊 Дохио буцаж ирсэн хугацаа: ${fmt(t, 2)} с</div>`;
      task(box, "inst", "Усны гүн хэдэн метр вэ? (дуу явж, буцаж ирдгийг санаарай)", near(d, Math.max(1, d * 0.02)), `1500 × ${fmt(t, 2)} ÷ 2`, "inst");
    },
    level(box) {
      const a = +R(0.5, 2.8).toFixed(2), b = +R(0.5, 2.8).toFixed(2), h = +(a - b).toFixed(2), HA = RI(1200, 1500);
      box.innerHTML = `<p><b>Нивелир</b> — хоёр цэгийн өндрийн зөрүүг хэвтээ харалтаар хэмжинэ. Арын (А) хадаас: <b>${fmt(a, 2)} м</b>, урдын (Б) хадаас: <b>${fmt(b, 2)} м</b>. А цэгийн өндөр ${HA} м.</p>`;
      task(box, "inst", "Б цэгийн үнэмлэхүй өндөр хэдэн метр вэ?", near(HA + h, 0.03), `Б = А + (арын − урдын) = ${HA} + (${fmt(a, 2)} − ${fmt(b, 2)})`, "inst");
    },
    snow(box) {
      const h = RI(10, 60), r = RI(15, 35) / 100, w = Math.round(h * 10 * r);
      box.innerHTML = `<p><b>Цас хэмжигч</b> — цасны зузаан ба нягтаар доторх усны нөөцийг тооцно. Цасны зузаан <b>${h} см</b>, нягт <b>${fmt(r, 2)} г/см³</b>.</p>`;
      task(box, "inst", "Цас хайлбал хэдэн мм ус болох вэ?", near(w, Math.max(1, w * 0.03)), `${h} см × 10 × ${fmt(r, 2)} = ? мм`, "inst");
    },
    helio(box) {
      const s = RI(5, 8), e = RI(15, 20), g = RI(0, 3), hrs = e - s - g;
      box.innerHTML = `<p><b>Гелиограф</b> — шилэн бөмбөлөг нарны гэрлийг цаасан тууз дээр төвлөрүүлж шатаана. Түлэгдсэн мөр ${s}:00-аас ${e}:00 хүртэл, дунд нь үүлнээс болж ${g} цаг тасарсан.</p><svg viewBox="0 0 300 40" class="iv"><rect x="0" y="12" width="300" height="16" fill="#fff8e1" stroke="#8d6e63"/><rect x="${s * 12.5}" y="17" width="${(e - s) * 12.5}" height="6" fill="#5d4037"/>${g ? `<rect x="${(s + 3) * 12.5}" y="16" width="${g * 12.5}" height="8" fill="#fff8e1"/>` : ""}</svg>`;
      task(box, "inst", "Нар гийгүүлсэн үргэлжлэх хугацаа хэдэн цаг вэ?", near(hrs, 0.01), `${e} − ${s} − ${g}`, "inst");
    },
    theo(box) {
      const d = RI(50, 400), a = RI(10, 50), h = Math.round(d * Math.tan(rad(a)));
      box.innerHTML = `<p><b>Теодолит</b> — өнцөг хэмжиж объектын өндрийг тооцно. Хадны ёроол хүртэл <b>${d} м</b>, оройг харах өнцөг <b>${a}°</b>.</p><svg viewBox="0 0 240 120" class="iv"><line x1="20" y1="110" x2="200" y2="110" stroke="#17324a"/><line x1="200" y1="110" x2="200" y2="${110 - Math.min(95, 90 * Math.tan(rad(a)))}" stroke="#8d6e63" stroke-width="6"/><line x1="20" y1="110" x2="200" y2="${110 - Math.min(95, 90 * Math.tan(rad(a)))}" stroke="#1b7a8c" stroke-dasharray="4 3"/><text x="40" y="104" font-size="12">${a}°</text></svg>`;
      task(box, "inst", "Хадны өндөр хэдэн метр вэ? (h = зай × tan α)", near(h, Math.max(2, h * 0.03)), `tan 10°≈0,18; 20°≈0,36; 30°≈0,58; 45°=1; ${d} × tan ${a}°`, "inst");
    },
    tide(box) {
      const hi = +R(1, 9).toFixed(1), lo = +R(0, 0.9).toFixed(1), A = +(hi - lo).toFixed(1);
      box.innerHTML = `<p><b>Түрлэг хэмжигч (мареограф)</b>: хамгийн их түрлэг <b>${fmt(hi, 1)} м</b>, хамгийн бага татрал <b>${fmt(lo, 1)} м</b>. Түрлэг өдөрт ихэвчлэн 2 удаа болдог (Сарны таталт).</p>`;
      task(box, "inst", "Түрлэгийн далайц (зөрүү) хэдэн метр вэ?", near(A, 0.05), `${fmt(hi, 1)} − ${fmt(lo, 1)}`, "inst");
    },
    dendro(box) {
      const n = RI(18, 60), y = 2026 - n;
      box.innerHTML = `<p><b>Модны цагираг (дендрохронологи)</b> — мод жил бүр нэг цагираг ургуулна. Өргөн цагираг = чийглэг жил.</p><svg viewBox="0 0 160 160" class="iv">${Array.from({ length: Math.min(n, 40) }, (_, i) => `<circle cx="80" cy="80" r="${75 - i * 1.8}" fill="none" stroke="#8d6e63" stroke-width="${i % 5 === 0 ? 1.5 : 0.6}"/>`).join("")}</svg><p>Нийт <b>${n}</b> цагираг тоологдов (2026 онд огтолсон).</p>`;
      task(box, "inst", "Мод хэдэн онд ургаж эхэлсэн бэ?", near(y, 0), `2026 − ${n}`, "inst");
    },
    ph(box) {
      const v = +R(4, 9.5).toFixed(1), c = v < 6.5 ? "Хүчиллэг" : v <= 7.5 ? "Саармаг" : "Шүлтлэг";
      box.innerHTML = `<p><b>Хөрсний pH тууз</b>: &lt;6,5 хүчиллэг (ой, тайга) · 6,5–7,5 саармаг · &gt;7,5 шүлтлэг (говь, хээр — давс, шохойтой).</p><div class="gpsd">🧪 Заалт: pH ${fmt(v, 1)}</div><p>Хөрс: <select class="gs"><option value="">—</option><option>Хүчиллэг</option><option>Саармаг</option><option>Шүлтлэг</option></select> <button class="ggo">Шалгах</button> <span class="fb gout"></span></p>`;
      let tr = 0;
      $(".ggo", box).onclick = () => {
        tr++;
        const o = $(".gout", box);
        if ($(".gs", box).value === c) {
          o.className = "fb gout good";
          o.textContent = "✓ Зөв!";
          if (!box.dataset.ok) {
            box.dataset.ok = 1;
            fire("inst", { v: 20, sk: "inst", sc: tr === 1 ? 100 : 60, msg: "багажаар хэмжлээ" });
          }
        } else {
          o.className = "fb gout wrong";
          o.textContent = "Заалтыг хязгааруудтай харьцуул.";
        }
      };
    },
    traffic(box) {
      const m = RI(5, 15), n = RI(20, 120), h = Math.round(n / m * 60);
      box.innerHTML = `<p><b>Замын хөдөлгөөн тоологч</b>: ${m} минутад <b>${n}</b> машин өнгөрөв.</p>`;
      task(box, "inst", "Цагт дунджаар хэдэн машин өнгөрөх вэ?", near(h, Math.max(2, h * 0.02)), `${n} ÷ ${m} × 60`, "inst");
    },
    thgraph(box) {
      const mx = RI(-5, 35), mn = mx - RI(6, 22);
      box.innerHTML = `<p><b>Термограф</b> — хоногийн туршид температурыг тасралтгүй зурна.</p><svg viewBox="0 0 300 110" class="iv"><polyline fill="none" stroke="#c62828" stroke-width="2.5" points="${Array.from({ length: 25 }, (_, i) => `${i * 12},${55 - ((mn + mx) / 2 - (mx - mn) / 2 * Math.cos((i - 4) / 24 * 2 * Math.PI) - (mn + mx) / 2) * 2}`).join(" ")}"/><text x="4" y="12" font-size="11">Хамгийн их ${mx} °C · хамгийн бага ${mn} °C</text></svg>`;
      task(box, "inst", "Температурын хоногийн далайц хэдэн °C вэ?", near(mx - mn, 0.1), `${mx} − (${mn})`, "inst");
    },
    hhygro(box) {
      const e = +R(3, 15).toFixed(1), E = [[10, 12.3], [15, 17], [20, 23.4], [25, 31.7]][RI(0, 3)], f = Math.round(Math.min(e, E[1]) / E[1] * 100);
      box.innerHTML = `<p><b>Гигрометр</b>: агаарт <b>${fmt(Math.min(e, E[1]), 1)} гПа</b> усны уур байна. ${E[0]} °C-д ханасан уурын даралт ${E[1]} гПа.</p>`;
      task(box, "inst", "Харьцангуй чийг хэдэн % вэ?", near(f, 1), `${fmt(Math.min(e, E[1]), 1)} ÷ ${E[1]} × 100`, "inst");
    }
  };
  $$(".earthb").forEach((box) => {
    let P = [];
    try {
      P = JSON.parse(box.dataset.p);
    } catch (e) {
      return;
    }
    let cls = "";
    try {
      cls = localStorage.getItem("gz-last-cls") || "";
    } catch (e) {
    }
    const hs = [...cls + "|" + (D.id || "")].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
    const i = hs % P.length, j = (i + 1 + (hs >>> 3) % (P.length - 1)) % P.length, A = P[i], B = P[j];
    const hv = (a, b) => {
      const r = 6371, f1 = rad(a[1]), f2 = rad(b[1]), df = rad(b[1] - a[1]), dl = rad(b[2] - a[2]);
      return 2 * r * Math.asin(Math.sqrt(Math.sin(df / 2) ** 2 + Math.cos(f1) * Math.cos(f2) * Math.sin(dl / 2) ** 2));
    }, dist = hv(A, B);
    const ge = (p) => `https://earth.google.com/web/search/${encodeURIComponent(p[1] + "," + p[2])}`, gm = (p) => `https://www.google.com/maps/@${p[1]},${p[2]},12z/data=!3m1!1e3`;
    box.innerHTML = `<div class="st2"><b>1. ${A[0]}-г хиймэл дагуулын зургаар ажигла.</b><p><a class="ea" data-g="a" href="${ge(A)}" target="_blank" rel="noopener">🌍 Google Earth</a><a class="ea" data-g="a" href="${gm(A)}" target="_blank" rel="noopener">🛰️ Хиймэл дагуулын газрын зураг</a></p>
 <p>Юу харагдав? Барилга, зам, гол, ургамал, хөрсний өнгө, хотын хэлбэрийг 2–3 өгүүлбэрээр бич (тоо, чиг зүг оруулбал сайн).</p><textarea rows="3" class="eo"></textarea></div>
 <div class="st2"><b>2. ${A[0]} – ${B[0]} хоорондын шулуун зайг хэмж.</b><p>Google Earth-д 📏 «Зай, талбай хэмжих» хэрэгсэл, газрын зурагт баруун товшоод «Зай хэмжих»-ийг ашигла.</p><p><a class="ea" data-g="b" href="${ge(B)}" target="_blank" rel="noopener">🌍 ${B[0]}</a></p>
 Зай: <input class="ed" inputmode="text" style="width:110px"> км <button class="wgo eg">Шалгах</button> <span class="fb eout"></span></div>`;
    let away = 0, t0 = 0, opened = /* @__PURE__ */ new Set();
    $$(".ea", box).forEach((a) => a.addEventListener("click", () => {
      opened.add(a.dataset.g);
      t0 = Date.now();
    }));
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && t0) {
        away += Math.round((Date.now() - t0) / 1e3);
        t0 = 0;
      }
    });
    let tr = 0;
    const rep = (ok, v) => `${A[0]}–${B[0]}: ${v} км (бодит ≈${Math.round(dist)} км, ${ok ? "зөв" : "зөрүүтэй"}); Earth-д ${Math.round(away / 60 * 10) / 10} мин; холбоос ${opened.size}/2; ажиглалт: ${$(".eo", box).value.trim().slice(0, 220)}`;
    $(".eg", box).onclick = () => {
      const v = num($(".ed", box).value), o = $(".eout", box), txt = $(".eo", box).value.trim();
      if (isNaN(v)) return;
      tr++;
      const bad = (m) => {
        o.className = "fb eout bad";
        o.textContent = m;
        tr--;
      };
      const r = window.gzTextOk(txt, { min: 10, need: 2, vocab: [A[0], B[0]] });
      if (!r.ok) return bad("1-р алхам: " + r.msg);
      if (!opened.has("a")) return bad("Эхлээд 1-р алхмын холбоосоор «" + A[0] + "»-г нээж ажигла.");
      if (away < 45) return bad("Google Earth дээр бодитоор хэмжээгүй байна (одоогоор " + away + " сек). Холбоосоор орж, хэмжиж дуусаад буцаж ир.");
      if (Date.now() < (+box.dataset.cd || 0)) return bad("Дахин хэмжинэ үү: " + Math.ceil((+box.dataset.cd - Date.now()) / 1e3) + " секундын дараа шалгах боломжтой. Earth-д линейкээ шалгаарай.");
      const ok = Math.abs(v - dist) <= Math.max(8, dist * 0.08);
      if (ok) {
        o.className = "fb eout good";
        o.textContent = "✓ Зөв! Хэмжилт бодит зайтай таарч байна.";
        if (!box.dataset.ok) {
          box.dataset.ok = 1;
          fire("earth", { v: 30, sk: "web", sc: tr === 1 ? 100 : tr === 2 ? 80 : tr <= 4 ? 60 : 40, msg: "хиймэл дагуулын судалгаа", txt: rep(1, v) + "; оролдлого " + tr });
        }
      } else {
        o.className = "fb eout bad";
        const far = v > dist * 2 || v < dist / 2;
        o.textContent = (far ? "Маш их зөрүүтэй — нэгж (м/км) ба цэгүүдээ шалга. " : "Зөрүүтэй байна. ") + "Earth-д «" + A[0] + "» → «" + B[0] + "» шулуун шугам татаж дахин хэмж.";
        if (tr % 3 === 0) {
          box.dataset.cd = Date.now() + 6e4;
          o.textContent += " 3 удаа буруу тул 60 секундын дараа дахин шалгана.";
        }
        try {
          if (tr === 3 && ME && ME.id) {
          }
        } catch (e) {
        }
      }
    };
  });
  (function() {
    const K = D.kb || [], KW = D.kw || [];
    if (!K.length) return;
    const norm = (t) => String(t).toLowerCase().replace(/[^Ѐ-ӿa-z0-9 ]/g, " "), stem = (w) => w.length > 5 ? w.slice(0, 5) : w, toks = (t) => norm(t).split(/\s+/).filter((w) => w.length > 2).map(stem);
    const IDX = K.map((k) => new Set(toks(k.join(" "))));
    const SS = window.speechSynthesis;
    let VV = [];
    const ld = () => {
      try {
        VV = SS ? SS.getVoices() : [];
      } catch (e) {
        VV = [];
      }
    };
    ld();
    try {
      SS && SS.addEventListener("voiceschanged", ld);
    } catch (e) {
    }
    const vs = () => {
      if (!VV.length) ld();
      const pick = (rx) => VV.filter((v) => rx.test(v.lang)).sort((x, y) => (/natural|online|google/i.test(y.name) ? 1 : 0) - (/natural|online|google/i.test(x.name) ? 1 : 0))[0];
      return pick(/^mn/i) || pick(/^ru/i) || pick(/^(kk|ky|uk|bg|sr|be)/i) || null;
    };
    const tip = () => {
      if (document.getElementById("gztts")) return;
      const n = document.createElement("div");
      n.id = "gztts";
      n.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:400;max-width:min(94vw,440px);background:#fff8e1;color:#5d4200;border:2px solid #f2a541;border-radius:14px;padding:12px 14px;font:14px/1.45 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)";
      n.innerHTML = '<b>🔇 Энэ төхөөрөмж монгол хэлээр уншиж чадахгүй байна</b><br>Хөтөчид монгол/орос дуу хоолой суугаагүй. Шийдэл:<br>• <b>Microsoft Edge</b>-ээр нээвэл монгол хэлээр (Yesui, Bataa) уншина — хамгийн сайн.<br>• <b>Google Chrome</b> (интернеттэй) — орос дуу хоолойгоор уншина.<br>• Windows: Тохиргоо → Цаг ба хэл → Яриа → Дуу хоолой нэмэх → Русский.<br><button style="margin-top:8px;font:inherit;font-weight:700;border:0;border-radius:999px;padding:6px 14px;background:#f2a541;color:#fff;cursor:pointer">Ойлголоо</button>';
      document.body.appendChild(n);
      n.querySelector("button").onclick = () => n.remove();
      setTimeout(() => n.remove(), 15e3);
    };
    let busy = null;
    const say = (t, btn) => {
      try {
        if (!SS) {
          tip();
          return;
        }
        if (busy && SS.speaking) {
          SS.cancel();
          const o = busy;
          busy = null;
          if (o) o.textContent = o.dataset.l || "🔊";
          if (o === btn) return;
        }
        const v = vs();
        if (!v) {
          tip();
          return;
        }
        SS.cancel();
        const txt = String(t).replace(/≈/g, "ойролцоогоор ").replace(/%/g, " хувь").replace(/км²/g, " хавтгай дөрвөлжин километр").replace(/°C/g, " хэм").replace(/\s+/g, " ").trim();
        const parts = (txt.match(/[^.!?;:]+[.!?;:]*/g) || [txt]).reduce((a, x) => {
          const l = a[a.length - 1];
          if (l && (l + x).length < 180) a[a.length - 1] = l + x;
          else a.push(x);
          return a;
        }, []);
        busy = btn || null;
        if (btn) {
          if (!btn.dataset.l) btn.dataset.l = btn.textContent;
          btn.textContent = btn.dataset.l.length > 3 ? "⏹ Зогсоох" : "⏹";
        }
        setTimeout(() => {
          parts.forEach((x, i) => {
            const u = new SpeechSynthesisUtterance(x);
            u.lang = v.lang;
            try {
              u.voice = v;
            } catch (e) {
            }
            ;
            u.rate = /^mn/i.test(v.lang) ? 0.95 : 0.85;
            if (i === parts.length - 1) u.onend = u.onerror = () => {
              if (btn && busy === btn) {
                btn.textContent = btn.dataset.l || "🔊";
                busy = null;
              }
            };
            SS.speak(u);
          });
          setTimeout(() => {
            if (!SS.speaking && !SS.pending && btn && busy === btn) {
              btn.textContent = btn.dataset.l || "🔊";
              busy = null;
              tip();
            }
          }, 2500);
        }, 60);
      } catch (e) {
        tip();
      }
    };
    const b = document.createElement("button");
    b.id = "gzhelp";
    b.textContent = "🤖";
    b.title = "Ойлгоогүй зүйлээ асуу";
    b.style.cssText = "position:fixed;right:14px;bottom:146px;z-index:170;width:52px;height:52px;border-radius:50%;border:0;background:#1b7a8c;color:#fff;font-size:24px;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer";
    document.body.appendChild(b);
    const pn = document.createElement("div");
    pn.style.cssText = "position:fixed;right:10px;bottom:206px;z-index:171;width:min(94vw,360px);max-height:62vh;display:none;flex-direction:column;background:#fff;color:#14202a;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.3);font:15px/1.45 system-ui,sans-serif;overflow:hidden";
    pn.innerHTML = `<div style="background:#1b7a8c;color:#fff;padding:10px 12px;font-weight:800">🤖 Хичээлийн туслах <small style="font-weight:400;opacity:.85">— энэ хичээлийн материалаас хариулна</small></div><div class="hl" style="flex:1;overflow:auto;padding:10px"></div><div style="padding:8px;border-top:1px solid #e3ebf0;display:flex;gap:6px"><input placeholder="Юуг ойлгосонгүй вэ?" style="flex:1;font:inherit;padding:8px;border-radius:10px;border:2px solid #b9c9d4"><button style="font:inherit;font-weight:800;border:0;border-radius:10px;background:#1b7a8c;color:#fff;padding:0 12px">→</button></div>`;
    document.body.appendChild(pn);
    const log = $(".hl", pn), add = (h, me) => {
      const d = document.createElement("div");
      d.style.cssText = me ? "text-align:right;margin:6px 0" : "background:#f1f6f9;border-radius:12px;padding:8px 10px;margin:6px 0";
      d.innerHTML = h;
      log.appendChild(d);
      log.scrollTop = 1e9;
      return d;
    };
    const esc2 = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const chips = () => KW.map((k) => `<button class="hk" style="margin:3px;font:inherit;font-size:13px;border:1px solid #1b7a8c;color:#1b7a8c;background:#fff;border-radius:999px;padding:4px 10px">${esc2(k)}</button>`).join("");
    add(`Сайн уу! Хичээлээс ойлгоогүй үг, ойлголтоо бич эсвэл доороос сонго. Би тайлбар, жишээгээр хариулна.<br>${chips()}`);
    const ask = (q) => {
      if (!q.trim()) return;
      add(esc2(q), 1);
      const t = toks(q);
      let best = K.map((k, i) => [t.filter((w) => IDX[i].has(w)).length + (norm(k[0]).includes(norm(q).trim()) ? 3 : 0), i]).filter((x) => x[0] > 0).sort((a, b2) => b2[0] - a[0]).slice(0, 2);
      if (!best.length) {
        add(`Энэ асуулт энэ хичээлийн сэдэвтэй холбогдохгүй байна 🙂 Хичээлийн түлхүүр үгсээс сонгоод үзээрэй:<br>${chips()}`);
        bind2();
        return;
      }
      best.forEach(([, i]) => {
        const k = K[i], txt = k[1] + (k[2] ? " Жишээ: " + k[2] : "");
        const d = add(`<b>${esc2(k[0])}</b><br>${esc2(k[1])}${k[2] ? `<br><i>Жишээ:</i> ${esc2(k[2])}` : ""}<br><button class="hs" style="margin-top:4px;font:inherit;font-size:13px;border:0;background:#ffd84a;border-radius:999px;padding:3px 10px">🔊 Сонсох</button>`);
        $(".hs", d).onclick = (e) => say(k[0] + ". " + txt, e.currentTarget);
      });
      add("Ойлгомжтой болсон уу? Үгүй бол өөрөөр асуу, эсвэл багшаасаа асуугаарай.");
      fire("ask", { v: 2, msg: "асуулт асуув", txt: q.slice(0, 120) });
      bind2();
    };
    const bind2 = () => $$(".hk", pn).forEach((c) => c.onclick = () => ask(c.textContent));
    bind2();
    const inp = $("input", pn);
    $("button:last-child", pn.lastElementChild).onclick = () => {
      ask(inp.value);
      inp.value = "";
    };
    inp.onkeydown = (e) => {
      if (e.key === "Enter") {
        ask(inp.value);
        inp.value = "";
      }
    };
    b.onclick = () => {
      pn.style.display = pn.style.display === "flex" ? "none" : "flex";
    };
    try {
      speechSynthesis.getVoices();
    } catch (e) {
    }
    $$("#learn .pin, .fact, #facts .mk").slice(0, 20).forEach((c) => {
      if (c.querySelector(".hs2")) return;
      const s = document.createElement("button");
      s.className = "hs2";
      s.textContent = "🔊";
      s.title = "Сонсох";
      s.style.cssText = "float:right;border:0;background:#ffd84a;border-radius:50%;width:30px;height:30px;cursor:pointer";
      s.onclick = (e) => {
        e.stopPropagation();
        say(c.innerText.replace(/🔊|⏹/g, ""), s);
      };
      c.prepend(s);
    });
  })();
  $$(".gisb").forEach((box) => {
    const G = D.gis;
    if (!G) return;
    const CE = G.cells, LY = {};
    G.L.forEach((l) => LY[l[0]] = l);
    const IX = { h: 2, pr: 3, t: 4, dn: 5, z: 6 };
    const [Cc, Kk] = G.k, X = (lon) => (lon - 103.5) * Kk * Cc + 350, Y = (lat) => 190 - (lat - 47) * Kk, cw = 0.5 * Kk * Cc, ch = 0.5 * Kk;
    const col = (k, v) => {
      const l = LY[k];
      if (k === "z") return l[2][v];
      let i = 0;
      while (i < l[3].length && v >= l[3][i]) i++;
      return l[2][i];
    };
    let cls = "";
    try {
      cls = localStorage.getItem("gz-last-cls") || "";
    } catch (e) {
    }
    const hs = [...cls + "|" + (D.id || "")].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 11);
    const opt = (sel) => G.L.map((l) => `<option value="${l[0]}" ${l[0] === sel ? "selected" : ""}>${l[1]}</option>`).join("");
    box.innerHTML = `<div class="gctl"><label>Үндсэн давхарга <select class="ga">${opt(box.dataset.k)}</select></label><label>Дээд давхарга <select class="gb"><option value="">— байхгүй —</option>${opt("")}</select></label><label class="sl">Тунгалагшил <input type="range" class="go" min="0" max="100" value="50"></label>
 <div class="gvec">${[["riv", "🌊 Гол мөрөн"], ["rail", "🚆 Төмөр зам"], ["Хот", "🏙️ Хот"], ["Орд", "⛏️ Ашигт малтмалын орд"], ["ТХГН", "🦌 Тусгай хамгаалалттай газар"]].map((v) => `<label><input type="checkbox" data-v="${v[0]}" ${v[0] === "Хот" ? "checked" : ""}> ${v[1]}</label>`).join("")}</div></div>
 <svg viewBox="0 0 700 380" class="gsv"><defs><clipPath id="gclip"><path d="${G.mn}"/></clipPath></defs><rect width="700" height="380" fill="#dbeaf3"/><g clip-path="url(#gclip)"><g class="gA"></g><g class="gB"></g><g class="gQ"></g></g><path d="${G.mn}" fill="none" stroke="#17324a" stroke-width="1.5"/><g class="gV"></g><g class="gP"></g></svg>
 <div class="glg"></div><p class="ginfo">👆 Газрын зураг дээр дарж тухайн цэгийн утгуудыг ол (Identify хэрэгсэл).</p>
 <div class="gq"><b>🔎 Давхцуулсан шинжилгээ (нөхцөлөөр сонгох)</b>${[0, 1].map((i) => `<div class="gqr"><select class="q${i}k">${G.L.filter((l) => l[0] !== "z").map((l) => `<option value="${l[0]}">${l[1]}</option>`).join("")}</select><select class="q${i}o"><option value="<">&lt; бага</option><option value=">">&gt; их</option></select><input class="q${i}v" inputmode="text" value="${i ? 1500 : 150}" style="width:80px"></div>`).join("")}
 <label><input type="checkbox" class="q1on" checked> 2 нөхцөлийг хоёуланг нь (AND)</label> <button class="wgo gqgo">Шинжлэх</button><p class="gqout"></p></div><div class="gtasks"></div>`;
    $(".q0k", box).value = "pr";
    $(".q1k", box).value = "h";
    const svg = $(".gsv", box), gA = $(".gA", box), gB = $(".gB", box), gQ = $(".gQ", box), gV = $(".gV", box), gP = $(".gP", box);
    const paint = (g, k) => {
      g.innerHTML = k ? CE.map((c) => `<rect x="${(X(c[0]) - cw / 2).toFixed(1)}" y="${(Y(c[1]) - ch / 2).toFixed(1)}" width="${(cw + 0.4).toFixed(1)}" height="${(ch + 0.4).toFixed(1)}" fill="${col(k, c[IX[k]])}"/>`).join("") : "";
    };
    const legend = () => {
      const k = $(".ga", box).value, l = LY[k];
      $(".glg", box).innerHTML = `<b>${l[1]}:</b> ` + (k === "z" ? G.zn.map((n, i) => `<span><i style="background:${l[2][i]}"></i>${n}</span>`).join("") : l[2].map((c, i) => `<span><i style="background:${c}"></i>${i === 0 ? "< " + l[3][0] : i === l[2].length - 1 ? "≥ " + l[3][i - 1] : l[3][i - 1] + "–" + l[3][i]}</span>`).join(""));
    };
    const vec = () => {
      let h = "";
      $$(".gvec input", box).forEach((c) => {
        if (!c.checked) return;
        const v = c.dataset.v;
        if (v === "riv") h += Object.entries(G.riv).map(([n, p]) => `<polyline points="${p.map((q) => q.join(",")).join(" ")}" fill="none" stroke="#1565c0" stroke-width="2.2"><title>${n}</title></polyline>`).join("");
        else if (v === "rail") h += G.rail.map((p) => `<polyline points="${p.map((q) => q.join(",")).join(" ")}" fill="none" stroke="#212121" stroke-width="2.4" stroke-dasharray="6 4"/>`).join("");
        else {
          const s = { "Хот": ["●", "#c62828"], "Орд": ["▲", "#4e342e"], "ТХГН": ["✿", "#2e7d32"] }[v];
          h += G.pts[v].map((p) => `<text x="${p[1]}" y="${p[2]}" text-anchor="middle" dominant-baseline="middle" font-size="15" fill="${s[1]}" stroke="#fff" stroke-width=".6">${s[0]}<title>${p[0]}</title></text><text x="${p[1] + 7}" y="${p[2] - 6}" font-size="9" fill="#17324a" stroke="#fff" stroke-width="2" paint-order="stroke">${p[0]}</text>`).join("");
        }
      });
      gV.innerHTML = h;
    };
    const near2 = (x, y) => CE.reduce((b, c) => {
      const d = (X(c[0]) - x) ** 2 + (Y(c[1]) - y) ** 2;
      return d < b[0] ? [d, c] : b;
    }, [1e9, null])[1];
    const ident = (c) => `📍 ${fmt(c[1])}° х.ө., ${fmt(c[0])}° з.у. · <b>${c[7]}</b> аймаг<br>⛰️ ${c[2]} м · 🌧️ ${c[3]} мм · 🥶 ${fmt(c[4])} °C · 👥 ${c[5]} хүн/км² · 🌿 ${G.zn[c[6]]}`;
    svg.addEventListener("click", (e) => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 700, y = (e.clientY - r.top) / r.height * 380, c = near2(x, y);
      if (!c) return;
      gP.innerHTML = `<circle cx="${X(c[0])}" cy="${Y(c[1])}" r="6" fill="none" stroke="#ff1744" stroke-width="3"/>`;
      $(".ginfo", box).innerHTML = ident(c);
      box.dataset.id = JSON.stringify(c);
    });
    const d3 = document.createElement("div");
    d3.innerHTML = `<p><button class="wgo g3b">🧊 3D харагдац</button></p><div class="g3w" hidden><canvas class="g3c" width="700" height="420" style="width:100%;background:#0e2233;border-radius:12px;touch-action:none"></canvas>${sl("rot", "Эргүүлэх (°)", -180, 180, -20)}${sl("tilt", "Хазайлт (°)", 15, 80, 50)}${sl("ex", "Өндрийн өсгөлт (×)", 1, 8, 3)}<p class="sub">Чирж эргүүлнэ. Өнгө нь сонгосон үндсэн давхарга.</p></div>`;
    svg.after(d3);
    const cv = $(".g3c", d3), cx = cv.getContext("2d");
    let R3 = { rot: -20, tilt: 50, ex: 3 };
    const draw3 = () => {
      const k = $(".ga", box).value, ra = R3.rot * Math.PI / 180, ta = R3.tilt * Math.PI / 180, W = 700, Hh = 420;
      cx.clearRect(0, 0, W, Hh);
      const P = (lon, lat, h) => {
        const x = (lon - 103.75) * 6.4, y = (lat - 46.8) * 9.2, z = (h - 500) / 1e3 * R3.ex * 6;
        const xr = x * Math.cos(ra) - y * Math.sin(ra), yr = x * Math.sin(ra) + y * Math.cos(ra);
        return [W / 2 + xr * 1.9, Hh * 0.58 - yr * Math.cos(ta) * 1.9 - z * Math.sin(ta) * 1.9, yr];
      };
      const q = CE.map((c) => {
        const h = c[2], a = P(c[0] - 0.25, c[1] - 0.25, h), b = P(c[0] + 0.25, c[1] - 0.25, h), cc2 = P(c[0] + 0.25, c[1] + 0.25, h), d = P(c[0] - 0.25, c[1] + 0.25, h), g0 = P(c[0], c[1], 500);
        return { c, pts: [a, b, cc2, d], depth: a[2] + cc2[2], base: g0 };
      }).sort((u, v) => v.depth - u.depth);
      q.forEach((o) => {
        const col0 = col(k, o.c[IX[k]]);
        cx.fillStyle = col0;
        cx.strokeStyle = "rgba(0,0,0,.25)";
        const b2 = o.pts.map((p) => [p[0], p[1] + (o.c[2] - 500) / 1e3 * R3.ex * 6 * Math.sin(R3.tilt * Math.PI / 180) * 1.9]);
        cx.beginPath();
        cx.moveTo(o.pts[0][0], o.pts[0][1]);
        cx.lineTo(o.pts[1][0], o.pts[1][1]);
        cx.lineTo(b2[1][0], b2[1][1]);
        cx.lineTo(b2[0][0], b2[0][1]);
        cx.closePath();
        cx.globalAlpha = 0.75;
        cx.fill();
        cx.globalAlpha = 1;
        cx.beginPath();
        o.pts.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]));
        cx.closePath();
        cx.fill();
        cx.stroke();
      });
      cx.fillStyle = "#fff";
      cx.font = "13px system-ui";
      cx.fillText(LY[k][1] + " · өндрийг " + R3.ex + "× өсгөсөн", 12, 20);
    };
    $$("[data-s]", d3).forEach((i) => i.oninput = () => {
      R3[i.dataset.s] = +i.value;
      $('[data-o="' + i.dataset.s + '"]', d3).textContent = i.value;
      draw3();
    });
    $$("[data-s]", d3).forEach((i) => $('[data-o="' + i.dataset.s + '"]', d3).textContent = i.value);
    let dg = null;
    cv.addEventListener("pointerdown", (e) => {
      dg = [e.clientX, e.clientY, R3.rot, R3.tilt];
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      if (!dg) return;
      R3.rot = Math.max(-180, Math.min(180, dg[2] + (e.clientX - dg[0]) * 0.5));
      R3.tilt = Math.max(15, Math.min(80, dg[3] - (e.clientY - dg[1]) * 0.3));
      $('[data-s="rot"]', d3).value = R3.rot;
      $('[data-s="tilt"]', d3).value = R3.tilt;
      draw3();
    });
    cv.addEventListener("pointerup", () => dg = null);
    $(".g3b", d3).onclick = () => {
      const w = $(".g3w", d3);
      w.hidden = !w.hidden;
      if (!w.hidden) {
        draw3();
        fire("gis3d", { v: 5, sk: "map", sc: 100, msg: "3D газрын зураг" });
      }
    };
    $(".ga", box).addEventListener("change", () => {
      if (!$(".g3w", d3).hidden) draw3();
    });
    const upd = () => {
      paint(gA, $(".ga", box).value);
      const b = $(".gb", box).value;
      paint(gB, b);
      gB.setAttribute("opacity", $(".go", box).value / 100);
      legend();
      vec();
    };
    $(".ga", box).onchange = upd;
    $(".gb", box).onchange = upd;
    $(".go", box).oninput = () => gB.setAttribute("opacity", $(".go", box).value / 100);
    $$(".gvec input", box).forEach((c) => c.onchange = vec);
    upd();
    const run = () => {
      const q = [0, 1].filter((i) => i === 0 || $(".q1on", box).checked).map((i) => [$(".q" + i + "k", box).value, $(".q" + i + "o", box).value, num($(".q" + i + "v", box).value)]);
      if (q.some((x) => isNaN(x[2]))) return null;
      const sel = CE.filter((c) => q.every(([k, o, v]) => o === "<" ? c[IX[k]] < v : c[IX[k]] > v));
      gQ.innerHTML = sel.map((c) => `<rect x="${(X(c[0]) - cw / 2).toFixed(1)}" y="${(Y(c[1]) - ch / 2).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="#ffeb3b" fill-opacity=".75" stroke="#f57f17" stroke-width=".8"/>`).join("");
      const cnt = {};
      sel.forEach((c) => cnt[c[7]] = (cnt[c[7]] || 0) + 1);
      const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
      $(".gqout", box).innerHTML = `Нөхцөлийг хангасан: <b>${Math.round(sel.length / CE.length * 100)} %</b> нутаг (${sel.length} нүд). Хамгийн их: ${top.slice(0, 3).map((t) => esc3(t[0]) + " (" + t[1] + ")").join(", ") || "—"}`;
      box.dataset.q = JSON.stringify({ q, top: top.map((t) => t[0]), p: Math.round(sel.length / CE.length * 100) });
      return { q, top, p: sel.length / CE.length };
    };
    const esc3 = (s) => String(s).replace(/[<>&]/g, "");
    $(".gqgo", box).onclick = run;
    const T = $(".gtasks", box), cities = G.pts["Хот"], ci = cities[hs % cities.length], FK = box.dataset.k || "h", kk = FK === "z" ? ["pr", "t"][hs % 2] : FK, cc = near2(ci[1], ci[2]), tol = { t: 2, pr: 30, h: 150 }[kk] || Math.max(0.15, Math.abs(cc[IX[kk]]) * 0.2);
    const QSF = {
      h: [[["h", ">", 2e3], ["pr", ">", 200]], [["h", "<", 1e3], ["pr", "<", 200]], [["h", ">", 1800], ["t", "<", -20]], [["h", "<", 1200], ["t", ">", -20]]],
      pr: [[["pr", "<", 130], ["h", "<", 1500]], [["pr", ">", 300], ["t", "<", -20]], [["pr", ">", 250], ["h", "<", 1500]], [["pr", "<", 120], ["t", ">", -16]]],
      t: [[["t", "<", -25], ["h", "<", 1500]], [["t", ">", -15], ["pr", "<", 150]], [["t", "<", -22], ["pr", ">", 250]], [["t", ">", -17], ["h", ">", 1200]]],
      dn: [[["dn", ">", 2], ["pr", ">", 250]], [["dn", ">", 1.5], ["h", "<", 1300]], [["dn", "<", 1], ["pr", "<", 150]], [["dn", ">", 1.5], ["t", "<", -20]]],
      z: [[["pr", "<", 130], ["h", "<", 1500]], [["pr", ">", 300], ["t", "<", -20]], [["h", ">", 2e3], ["pr", ">", 200]], [["pr", ">", 200], ["pr", "<", 300]]]
    }, QS = QSF[FK] || QSF.h, qs = QS[(hs >>> 4) % QS.length];
    const qr = (() => {
      const sel = CE.filter((c) => qs.every(([k, o, v]) => o === "<" ? c[IX[k]] < v : c[IX[k]] > v)), cnt = {};
      sel.forEach((c) => cnt[c[7]] = (cnt[c[7]] || 0) + 1);
      return Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0];
    })();
    const others = [...new Set(CE.map((c) => c[7]))].filter((a) => a !== qr), ch3 = sshuf3([qr, ...sshuf3(others).slice(0, 3)]);
    function sshuf3(a) {
      a = a.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = (hs >>> i % 8) % (i + 1);
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
    const nm = (k) => LY[k][1].replace(/^\S+ /, "");
    const T3 = {
      z: { q: "«🌿 Байгалийн бүс» давхаргыг хур тунадас, өндрийн давхаргатай <b>тунгалагшлаар давхцуулж</b> хар. Тайга (уулын ой) голчлон ямар нөхцөлд тархсан бэ?", o: ["Хур тунадас ихтэй (≥320 мм), хойд хэсгийн уулс", "Хамгийн дулаан, нам дор газар", "Хүн амын нягтшил өндөр газар", "Хур тунадас багатай өмнөд хэсэг"], a: "1", ok: "Чийг ихтэй, сэрүүн хойд уулсад шилмүүст ой ургана.", no: "Давхаргуудыг дахин давхцуулж хар: тайга хаана ногоон харагдаж байна, тэнд хур тунадас ямар байна?" },
      h: { q: "«⛰️ Өндөр» давхаргыг асаагаад баруунаас зүүн тийш хэд хэдэн цэг дээр дарж үз. Монголын гадаргын <b>ерөнхий налуу</b> ямар чиглэлтэй вэ?", o: ["Зүүнээс баруун тийш намсна", "Баруун (хойд)-оос зүүн (өмнө) тийш намсна", "Хойноос урагш өндөрсөнө", "Гадарга бүхэлдээ тэгш, налуугүй"], a: "2", ok: "Монгол Алтай, Хангай баруунд өндөр (2000 м+), зүүн талын тал нутаг 600–1000 м — гадарга зүүн тийш намсна.", no: "Баруун хязгаар (88–96°) ба зүүн хязгаар (112–118°)-ын өндрийг харьцуулж үз." },
      pr: { q: "«🌧️ Хур тунадас» давхаргыг өндрийн давхаргатай давхцуулж хар. Хур тунадас <b>хойноос урагш</b> хэрхэн өөрчлөгдөж байна вэ?", o: ["Урагшлах тусам ихэснэ", "Хойд уулсаас өмнөд говь руу багасна", "Бүх нутагт ойролцоо адил", "Зөвхөн баруунаас зүүн тийш өөрчлөгдөнө"], a: "2", ok: "Хойд уулс 280–350 мм, говь 100 мм орчим: чийгтэй агаар хойд, баруун хойноос ирж уулсад тунадас унагадаг.", no: "50° ба 43° өргөрөгийн хэд хэдэн цэг дээр дарж хур тунадасыг харьцуул." },
      t: { q: "«🥶 1-р сарын t» давхаргыг өндрийн давхаргатай давхцуул. 1-р сард хамгийн <b>хүйтэн</b> нь ямар газар вэ?", o: ["Говийн өмнөд хэсэг", "Баруун хойд хотгорууд (Увсын хотгор) ба хойд хэсэг", "Зүүн талын тал нутаг", "Улаанбаатар хот"], a: "2", ok: "Өвөл хүйтэн хүнд агаар хотгорт хуримтлагддаг (температурын урвуу): Увсын хотгор −32 °C хүрнэ.", no: "Хамгийн хар хөх өнгөтэй хэсэг хаана байна? Тэнд дарж өндрийг нь хар." },
      dn: { q: "«👥 Хүн амын нягтшил» давхаргыг хур тунадас, төмөр замтай давхцуулж хар. Хүн ам <b>нягт суурьшсан</b> газрууд ямар онцлогтой вэ?", o: ["Говийн цөлд, хур тунадас багатай газар", "Өндөр уулын оройд", "Төв бүс, төмөр замын дагуу, харьцангуй чийглэг ойт хээр-хээрийн бүс", "Хил дагуу, хүн хүрэхэд хэцүү газар"], a: "3", ok: "Улаанбаатар–Дархан–Эрдэнэт: төмөр зам, ус, бэлчээр, үйлдвэр төвлөрсөн тул нягтшил өндөр.", no: "Хамгийн бараан ягаан хэсэг хаана байна, төмөр зам тэр хавиар өнгөрч байгаа юу?" }
    };
    T.innerHTML = `<div class="stask"><p><b>🎯 1. Identify:</b> «${ci[0]}» хот дээр дарж <b>${nm(kk)}</b>-ийн утгыг давхаргаас ол.</p><input class="t1" inputmode="text"> <button class="wgo t1b">Шалгах</button> <span class="fb t1o"></span></div>
 <div class="stask"><p><b>🎯 2. Давхцуулсан шинжилгээ:</b> «${nm(qs[0][0])} ${qs[0][1]} ${qs[0][2]}» БА «${nm(qs[1][0])} ${qs[1][1]} ${qs[1][2]}» нөхцөлийг хангасан нутгийн хамгийн их хэсэг аль аймагт байна вэ? (Дээрх шинжилгээний хэрэгслээр хий.)</p><select class="t2">${['<option value="">—</option>', ...ch3.map((a) => `<option>${a}</option>`)].join("")}</select> <button class="wgo t2b">Шалгах</button> <span class="fb t2o"></span></div>
 ${(() => {
      const t = T3[FK] || T3.z;
      return `<div class="stask"><p><b>🎯 3. Тайлбар:</b> ${t.q}</p><select class="t3"><option value="">—</option>${t.o.map((x, i) => `<option value="${i + 1}">${x}</option>`).join("")}</select><textarea class="t3w" rows="2" style="width:100%;margin-top:6px" placeholder="Яагаад? 1–2 өгүүлбэрээр (давхаргын утгаас иш тат)"></textarea><button class="wgo t3b">Шалгах</button> <span class="fb t3o"></span></div>`;
    })()}`;
    const done = /* @__PURE__ */ new Set(), fin = (n, sc, txt) => {
      if (done.has(n)) return;
      done.add(n);
      fire("gis" + n, { v: 15, sk: "map", sc, msg: "ГМС шинжилгээ", txt });
    };
    let tr = [0, 0, 0, 0];
    $(".t1b", box).onclick = () => {
      tr[1]++;
      const v = num($(".t1", box).value), o = $(".t1o", box);
      if (isNaN(v)) return;
      if (Math.abs(v - cc[IX[kk]]) <= tol) {
        o.className = "fb t1o good";
        o.textContent = "✓ Зөв! (" + cc[IX[kk]] + ")";
        fin(1, tr[1] === 1 ? 100 : 70, ci[0] + ": " + v);
      } else {
        o.className = "fb t1o bad";
        o.textContent = "Дахин шалга: хот дээр яг дарж, дээрх мэдээллийн мөрийг унш.";
      }
    };
    $(".t2b", box).onclick = () => {
      tr[2]++;
      const v = $(".t2", box).value, o = $(".t2o", box), ran = box.dataset.q;
      if (!v) return;
      if (!ran) {
        o.className = "fb t2o bad";
        o.textContent = "Эхлээд «Шинжлэх» хэрэгслээр нөхцөлөө оруулж ажиллуул.";
        return;
      }
      if (v === qr) {
        o.className = "fb t2o good";
        o.textContent = "✓ Зөв! ГМС-ийн давхцуулсан шинжилгээгээр олсон.";
        fin(2, tr[2] === 1 ? 100 : 60, "нөхцөл → " + v);
      } else {
        o.className = "fb t2o bad";
        o.textContent = "Буруу. Нөхцөлийн утга, тэмдэг (< >) зөв эсэхийг шалгаад дахин шинжил.";
      }
    };
    $(".t3b", box).onclick = () => {
      tr[3]++;
      const v = $(".t3", box).value, w = $(".t3w", box).value.trim(), o = $(".t3o", box);
      if (!v) return;
      if (w.split(/\s+/).length < 6) {
        o.className = "fb t3o bad";
        o.textContent = "Яагаад гэдгээ 1–2 өгүүлбэрээр бич.";
        return;
      }
      const t3 = T3[FK] || T3.z;
      if (v === t3.a) {
        o.className = "fb t3o good";
        o.textContent = "✓ Зөв! " + t3.ok;
        fin(3, tr[3] === 1 ? 100 : 60, w.slice(0, 200));
      } else {
        o.className = "fb t3o bad";
        o.textContent = t3.no;
      }
    };
  });
  $$("#sim .simb").forEach((b) => {
    const f = SIM[b.dataset.k];
    if (f) try {
      f(b);
    } catch (e) {
      b.textContent = "⚠ " + e.message;
    }
  });
  $$("#tools .instb").forEach((b) => {
    const f = INST[b.dataset.k];
    if (f) try {
      f(b);
    } catch (e) {
      b.textContent = "⚠ " + e.message;
    }
  });
})();
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const SRC = "#build .chip, #build2 .ml2 button, #build2 .mr2 button";
  let st = null, gh = null, mute = 0;
  const clk = (el) => el && el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  document.addEventListener("click", (e) => {
    if (Date.now() < mute) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
  document.addEventListener("pointerdown", (e) => {
    const s = e.target.closest(SRC);
    if (!s || s.classList.contains("ok") || e.button > 0) return;
    st = { s, x: e.clientX, y: e.clientY, id: e.pointerId, on: false };
  }, { passive: true });
  const hot = (t) => {
    document.querySelectorAll(".gzdrop").forEach((x) => x.classList.remove("gzdrop"));
    if (t) t.classList.add("gzdrop");
  };
  const tgt = (x, y) => {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const s = st.s;
    if (s.closest("#build")) {
      return el.closest("#build .bin") || el.closest("#build .slot") || el.closest("#build .pool");
    }
    if (s.closest(".ml2")) return el.closest("#build2 .mr2 button:not(.ok)");
    if (s.closest(".mr2")) return el.closest("#build2 .ml2 button:not(.ok)");
    return null;
  };
  document.addEventListener("pointermove", (e) => {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (!st.on) {
      if (dx * dx + dy * dy < 64) return;
      st.on = true;
      const r = st.s.getBoundingClientRect();
      st.ox = st.x - r.left;
      st.oy = st.y - r.top;
      gh = st.s.cloneNode(true);
      gh.className = st.s.className + " gzghost";
      gh.style.cssText = `position:fixed;z-index:400;pointer-events:none;width:${r.width}px;opacity:.9;transform:rotate(-2deg) scale(1.04);box-shadow:0 10px 24px rgba(0,0,0,.3);margin:0`;
      document.body.appendChild(gh);
      st.s.style.opacity = ".35";
      document.body.style.userSelect = "none";
    }
    e.preventDefault();
    gh.style.left = e.clientX - st.ox + "px";
    gh.style.top = e.clientY - st.oy + "px";
    hot(tgt(e.clientX, e.clientY));
    const m = 60;
    if (e.clientY < m) scrollBy(0, -12);
    else if (e.clientY > innerHeight - m) scrollBy(0, 12);
  }, { passive: false });
  const end = (e) => {
    if (!st) return;
    const s = st.s;
    if (st.on) {
      const t = tgt(e.clientX, e.clientY);
      gh.remove();
      gh = null;
      s.style.opacity = "";
      document.body.style.userSelect = "";
      hot(null);
      mute = Date.now() + 350;
      if (t) {
        const B = $("#build");
        if (t.classList.contains("slot")) {
          const pool = $(".pool", B), old = $(".chip", t);
          if (old && old !== s) {
            pool.appendChild(old);
            old.classList.remove("bad", "ok");
          }
          $("span", t).appendChild(s);
        } else if (t.classList.contains("pool")) {
          if (s.closest(".bin,.slot")) {
            t.appendChild(s);
            s.classList.remove("sel", "bad", "ok");
          }
        } else if (t.classList.contains("bin")) {
          t.querySelector(".in").appendChild(s);
          s.classList.remove("sel", "bad", "ok");
        } else {
          mute = 0;
          clk(s.closest(".ml2") ? s : t);
          clk(s.closest(".ml2") ? t : s);
        }
      }
    }
    st = null;
  };
  document.addEventListener("pointerup", end);
  document.addEventListener("pointercancel", (e) => {
    if (st && st.on) {
      gh && gh.remove();
      gh = null;
      st.s.style.opacity = "";
      hot(null);
    }
    st = null;
  });
  const css = document.createElement("style");
  css.textContent = "#build .chip,#build2 .ml2 button,#build2 .mr2 button{touch-action:none;cursor:grab}.gzdrop{outline:3px dashed #1b7a8c!important;outline-offset:2px;background:#e6f6f8!important}";
  document.head.appendChild(css);
})();
