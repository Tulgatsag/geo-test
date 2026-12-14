if (typeof window.gzTextOk !== "function") {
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
}
/*gzc*/var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
let ME = null, PR = null;
const ttl = (e) => e.title.replace(/^Газарзүй [IVX]+ · /, "");
const lessonLink = (l) => `l/${l}.html`;
const hid = (id) => "e-" + id.replace(/_/g, "-");
const go = (id) => {
  if (location.hash.slice(1) === hid(id)) start(id);
  else location.hash = hid(id);
};
const back = () => {
  history.replaceState(null, "", location.pathname);
  home();
};
const btnCss = "display:inline-block;padding:12px 18px;border-radius:10px;text-decoration:none;margin:8px 8px 0 0;background:var(--acc);color:#fff;font-weight:700";
const box = (bg, fg, html) => `<p style="background:${bg};color:${fg};border-radius:10px;padding:10px">${html}</p>`;
const warn = () => `<p id="gzw" style="background:#fdecea;color:#8a1c1c;border-radius:10px;padding:10px;font-weight:700">Дүнгээ заавал багшид илгээнэ үү — илгээгээгүй бол дүн бүртгэгдэхгүй.</p>`;
const isTerm = (id) => GZ.kind(id) === "term";
function sendLink(id, e) {
  const r = PR.R[id];
  if (!r || !GZ.hasForm()) return null;
  const n = r.n || 1;
  return GZ.sendUrl({ id: ME.id, name: ME.name, type: "Шалгалт" + (n > 1 ? ` (${n}-р оролдлого)` : ""), item: `${e.title} · ${id}`, res: r.s + ` · Хувилбар ${r.vl || "A"}` + (r.m != null ? ` · ${r.m} мин` : ""), code: r.code, open: r.open || "" });
}
function sendBtn(id, e) {
  const u = sendLink(id, e);
  if (!u) return null;
  const a = document.createElement("a");
  a.href = u;
  a.target = "_blank";
  a.rel = "noopener";
  a.className = "pri";
  a.style.cssText = btnCss;
  const lab = () => {
    a.textContent = PR.R[id].sent ? "Багшид илгээсэн ✓ (дахин илгээж болно)" : "Дүнгээ багшид илгээх →";
  };
  lab();
  a.addEventListener("click", () => {
    PR.R[id].sent = 1;
    GZ.save(ME.id, PR);
    setTimeout(() => {
      lab();
      const w = document.getElementById("gzw");
      if (w) w.remove();
      const rb = document.getElementById("rt");
      if (rb) rb.disabled = false;
    }, 200);
  });
  return a;
}
function status(e) {
  const id = e.id, s = GZ.exam(PR, id), r = PR.R[id], u = GZ.used(PR, id), lf = GZ.left(PR, id);
  if (PR.A[id]) return "Эхэлсэн — үргэлжлүүлэх";
  if (u) return (r ? "Өгсөн: " + esc(r.s) : "Өгсөн") + (GZ.hasForm() && r && !r.sent ? " · багшид илгээгээгүй!" : "") + (lf > 0 ? " · сайжруулах 1 оролдлого" : "");
  const dm = s.miss.length ? ` · ⚠️ ${s.miss.length} хичээл дутуу` : " · ✓ бүх хичээл дууссан";
  if (s.st === "before") return `📅 ${GZ.exDay(s)}-нд нээгдэнэ${dm}`;
  if (s.st === "after" && !s.open) return "⛔ Шалгалтын өдөр өнгөрсөн — багштайгаа уулз";
  if (!s.open) return `${s.req.length - s.miss.length}/${s.req.length} хичээл дууссан`;
  return (isTerm(id) ? "Нээлттэй · багшийн кодоор эхэлнэ" : "🟢 Өнөөдөр нээлттэй") + dm;
}
function home() {
  st = { g: null, ex: null, name: "", ans: {}, order: {}, done: false, t0: 0 };
  const tp = `<details class="card"><summary>Багш: өнөөдрийн шалгалтын код</summary><p class="mut">Аль ч шалгалтыг (нэгжийн, улирлын) хүссэн үедээ нээхдээ тухайн ангийн өнөөдрийн кодыг самбарт бичнэ — сурагч кодоор шалгалтаа шууд эхлүүлнэ. Код өдөр бүр өөрчлөгдөнө. Багшийн кодоо (эсвэл кабинетийн нууц үгээ) оруулж харна.</p><input type="password" id="dc" placeholder="Багшийн код" autocomplete="off"><button id="dcb">Харах</button><div id="dcm" class="mut"></div></details>`;
  if (!ME) {
    app.innerHTML = `<h1>Газарзүйн шалгалт</h1><div class="card"><h2>Эхлээд нэвтэрнэ үү</h2><p class="mut">Шалгалтыг зөвхөн өөрийн нэр, кодоороо нэвтэрсэн сурагч өгнө.</p><p><a class="pri" style="${btnCss}" href="index.html">Нэвтрэх хуудас руу →</a></p></div>${tp}`;
    bindDay();
    return;
  }
  PR = GZ.prog(ME.id);
  const L = EX.filter((e) => String(e.g) === ME.g).filter((e) => GZ.soon(GZ.exam(PR, e.id).req) || GZ.used(PR, e.id) || PR.U[e.id]);
  app.innerHTML = `<h1>Газарзүйн шалгалт</h1><p class="mut">${esc(ME.name)} · ${esc(ME.cls)} анги, №${ME.no} · <a href="index.html">Нүүр хуудас</a></p>
 <p class="mut">Шалгалт бүр A, B, C хувилбартай. <b>Бүх шалгалтыг нэг л удаа өгнө.</b> Нэгжийн шалгалт танай ангийн хуваарийн дагуу <b>зөвхөн шалгалтын өдөр</b> нээгдэнэ — тэр өдрөөс өмнө дутуу хичээлээ нөхөөрэй.</p>
 <div class="card list"><h2>Шалгалтаа сонго</h2>${L.map((e) => {
    const s = GZ.exam(PR, e.id), u = GZ.used(PR, e.id);
    return `<button data-e="${e.id}"><b>${u ? "✓ " : s.open || PR.A[e.id] ? "" : "🔒 "}${esc(ttl(e))}</b><br><span class="mut">${status(e)}</span></button>`;
  }).join("")}</div>${tp}`;
  document.querySelectorAll("[data-e]").forEach((b) => b.onclick = () => go(b.dataset.e));
  bindDay();
}
function bindDay() {
  const b = document.getElementById("dcb");
  if (!b) return;
  b.onclick = () => __async(null, null, function* () {
    const m = document.getElementById("dcm"), v = document.getElementById("dc").value;
    m.textContent = "Шалгаж байна…";
    const C = yield GZ.dayCodes(v);
    if (!C) {
      m.textContent = "Код буруу.";
      return;
    }
    const td = GZ.today(), rows = ["7", "8", "9", "10", "11"].map((g, i) => `<b>${g}-р анги:</b> <span class="code">${(C[td] || [])[i] || "—"}</span>`);
    m.innerHTML = `<p style="margin:10px 0 4px">Өнөөдрийн (${GZ.today ? GZ.today() : ""}) код:</p><p style="line-height:2.2">${rows.join("<br>")}</p><p class="mut">Тухайн ангийн кодыг самбарт бичнэ. Маргааш шинэ код гарна.</p>`;
  });
}
function list() {
  home();
}
function teacherBox(label, hint, ok) {
  return [
    `<details class="card"><summary>${label}</summary><p class="mut">${hint}</p><input type="password" id="tc" placeholder="Багшийн код" autocomplete="off"><button id="tb">Нээх</button><p id="tm" class="mut"></p></details>`,
    () => {
      document.getElementById("tb").onclick = () => __async(null, null, function* () {
        const m = document.getElementById("tm");
        m.textContent = "Шалгаж байна…";
        if (yield GZ.teacher(document.getElementById("tc").value)) ok();
        else m.textContent = "Код буруу.";
      });
    }
  ];
}
function start(id) {
  const e = EX.find((x) => x.id === id);
  if (!e) {
    home();
    return;
  }
  st = { g: null, ex: e, name: "", ans: {}, order: {}, done: false, t0: 0 };
  if (!ME) {
    GZ.next.set("#" + hid(id));
    home();
    return;
  }
  PR = GZ.prog(ME.id);
  if (String(e.g) !== ME.g) {
    app.innerHTML = `<p><button id="bk">← Буцах</button></p><div class="card"><h2>Энэ шалгалт ${e.g}-р ангийнх</h2><p class="mut">Та ${esc(ME.cls)} ангид бүртгэлтэй.</p></div>`;
    document.getElementById("bk").onclick = back;
    return;
  }
  const seed = [...ME.id].reduce((a2, c) => a2 + c.charCodeAt(0), 7), VV = e.v && e.v.length ? e.v : [e.q], vix = (n) => ((parseInt(ME.no, 10) || 0) + Math.max(1, n) - 1) % VV.length, begin = (n) => {
    st.vi = vix(n);
    st.vl = "ABC"[st.vi];
    st.ex = Object.assign({}, e, { q: VV[st.vi] });
    st.name = `${ME.name || "Сурагч"} (${ME.cls}, №${ME.no}) · Хувилбар ${st.vl}`;
    st.ex.q.forEach((q, i) => {
      if (q.o) st.order[i] = shuf(q.o.length, seed + i * 31 + st.vi * 7);
    });
  };
  const a = PR.A[id];
  if (a) {
    st.n = a.n || GZ.used(PR, id) + 1;
    begin(st.n);
    st.t0 = a.t0;
    st.resume = a.v || {};
    render();
    return;
  }
  const s = GZ.exam(PR, id), u = GZ.used(PR, id), lf = GZ.left(PR, id), r = PR.R[id];
  const prev = () => r ? `<div class="big">${esc(r.s)}</div><p><b>${esc(ME.name)}</b> · ${esc(ME.cls)} анги, №${ME.no}<br>${new Date(r.t).toLocaleString("mn-MN")}${r.m != null ? ` · ${r.m} мин` : ""}${(r.n || 1) > 1 ? ` · ${r.n}-р оролдлого` : ""}<br>Шалгах код: <span class="code">${esc(r.code)}</span></p>` : `<p>Энэ шалгалтыг өөр төхөөрөмж дээр өгсөн байна. Дүн нь багшид бүртгэгдсэн.</p>`;
  if (u && lf <= 0) {
    const [tb0, bind0] = teacherBox("Багш: дүн сайжруулах нэг оролдлого олгох", "Сурагч дүнгээ сайжруулахыг хүсвэл багш өөрийн кодоор ӨӨР ХУВИЛБАРААР зөвхөн нэг удаа дахин өгөх эрх нээнэ. Илүү өндөр дүн тооцогдоно.", () => {
      PR.G[id] = 1;
      GZ.save(ME.id, PR);
      start(id);
    });
    const canG = false, tb = "", bind = () => {
    };
    app.innerHTML = `<p><button id="bk">← Буцах</button></p><h1>${esc(e.title)}</h1>
  <div class="card" style="border-color:var(--acc)"><h2>✓ Та энэ шалгалтыг өгсөн</h2>${prev()}${GZ.hasForm() && r && !r.sent ? warn() : ""}<div id="sb"></div>
  <p class="mut">Шалгалтыг нэг л удаа өгнө. Дүн тань багшид бүртгэгдсэн.</p></div>${tb}`;
    const sb2 = r && sendBtn(id, e);
    if (sb2) document.getElementById("sb").appendChild(sb2);
    document.getElementById("bk").onclick = back;
    bind();
    return;
  }
  if (!s.open && !u) {
    const [tb, bind] = teacherBox("Багш нээх", "Багш өөрийн кодоор энэ сурагчид шалгалтыг нээж болно (жишээ нь өөр лаптоп дээр хичээлээ үзсэн бол).", () => {
      PR.U[id] = 1;
      GZ.save(ME.id, PR);
      start(id);
    });
    const ml = s.miss.map((l) => GZ.isOpen(l) ? `<a class="lk" href="${lessonLink(l)}">№${l.split("_")[1]} · ${esc(GZ.title(l))} <span class="mut">${GZ.pct(PR, l)}%</span></a>` : `<span class="lk" style="opacity:.6">№${l.split("_")[1]} · ${esc(GZ.title(l))} <span class="mut">${GZ.openStr(l)}-нд нээгдэнэ</span></span>`).join("");
    const head = s.st === "before" ? `<h2>📅 ${GZ.exDay(s)}-нд нээгдэнэ</h2><p>Нэгжийн шалгалт танай ангийн хуваарийн дагуу <b>зөвхөн тэр өдөр</b> нээгдэж, <b>нэг л удаа</b> өгнө. ${s.miss.length ? `Тэр болтол доорх <b>${s.miss.length}</b> дутуу хичээлээ нөхөөрэй (${s.req.length - s.miss.length}/${s.req.length} дууссан).` : "✓ Бүх хичээл дууссан — бэлэн байна!"}</p>` : s.st === "after" ? `<h2>⛔ Шалгалтын өдөр (${GZ.exDay(s)}) өнгөрсөн</h2><p>Та энэ шалгалтыг өгөөгүй байна. Нөхөж өгөх бол багштайгаа уулзана — багш өөрийн кодоор нээж өгнө.</p>` : `<h2>Шалгалт хаалттай</h2><p>Энэ шалгалт нээгдэхийн тулд доорх <b>${s.miss.length}</b> хичээлийг бүрэн үзэж, багшид илгээнэ (${s.req.length - s.miss.length}/${s.req.length} дууссан).</p>`;
    const ob = `<div class="card" style="border:2px solid #3a6ea5"><h2>🔑 Багш нээсэн үү?</h2><p class="mut">Багш шалгалтыг хүссэн үедээ нээж, өнөөдрийн кодыг самбарт бичнэ. Кодоо оруулаад шалгалтаа шууд эхлүүлнэ.</p><input id="oc" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="10" placeholder="Өнөөдрийн код" style="font-size:18px;padding:10px;border-radius:8px;border:1px solid #c9d3da;margin:6px 8px 6px 0;letter-spacing:.1em"><button class="pri" id="ocb">Нээх</button><p id="ocm" class="mut"></p></div>`;
    app.innerHTML = `<p><button id="bk">← Буцах</button></p><h1>🔒 ${esc(e.title)}</h1>${ob}<div class="card">${head}${ml ? `<h3 style="margin:10px 0 4px">Дутуу хичээлүүд</h3><div class="list">${ml}</div>` : ""}</div>${tb}`;
    document.getElementById("ocb").onclick = () => __async(null, null, function* () {
      const m = document.getElementById("ocm"), v = document.getElementById("oc").value;
      if (!v.trim()) return;
      m.textContent = "Шалгаж байна…";
      if ((yield GZ.checkDay(ME.g, v)) || (yield GZ.teacher(v))) {
        PR.U[id] = 1;
        PR.UC = PR.UC || {};
        PR.UC[id] = v.trim().toUpperCase();
        GZ.save(ME.id, PR);
        start(id);
      } else m.textContent = "Код буруу эсвэл өнөөдрийнх биш. Багшаасаа асууна уу.";
    });
    document.getElementById("bk").onclick = back;
    bind();
    return;
  }
  const term = isTerm(id), retake = u > 0, mustSend = retake && r && GZ.hasForm() && !r.sent;
  app.innerHTML = `<p><button id="bk">← Буцах</button></p><h1>${esc(e.title)}</h1><p class="mut" style="white-space:pre-line">${esc(e.desc)}</p>
 ${retake ? `<div class="card"><h2>Өмнөх дүн</h2>${prev()}${mustSend ? warn() : ""}<div id="sb"></div>${box("#e8f4ec", "#1e5b34", "<b>Дүнгээ сайжруулах оролдлого:</b> та өөр хувилбараар нэг л удаа дахин өгнө. Хоёр дүн хоёулаа багшид очих ба <b>илүү өндөр нь</b> тооцогдоно.")}</div>` : ""}
 <div class="card"><h2>${esc(ME.name)}</h2><p class="mut">${esc(ME.cls)} анги, №${ME.no}</p>
 ${box("#fff4d6", "#5a4300", `<b>Анхаар:</b> энэ шалгалтыг <b>нэг л удаа</b> өгнө${term ? ", багшийн өгсөн кодоор эхлүүлнэ" : ""}. Сайтар бэлдэж, анхааралтай хариулаарай. Эхэлсний дараа хуудсаа хаасан ч хариулт тань хадгалагдаж, дахин нээхэд үргэлжилнэ. Дуусгаад «Илгээж дүнгээ харах», дараа нь «Дүнгээ багшид илгээх» товчийг дарна.`)}
 ${term ? '<label for="xc" style="display:block;font-weight:700;margin-top:6px">Шалгалтын код (багшаас)</label><input id="xc" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="10" style="font-size:18px;padding:10px;border-radius:8px;border:1px solid #c9d3da;margin:6px 8px 6px 0;letter-spacing:.1em">' : ""}
 <button class="pri" id="rt"${mustSend ? " disabled" : ""}>${retake ? "Давтлага эхлэх" : "Шалгалт эхлэх"}</button><p id="xm" class="mut"></p>${mustSend ? '<p class="mut">Эхлээд өмнөх дүнгээ багшид илгээнэ.</p>' : ""}</div>`;
  const sb = mustSend && sendBtn(id, e);
  if (sb) document.getElementById("sb").appendChild(sb);
  document.getElementById("bk").onclick = back;
  document.getElementById("rt").onclick = () => __async(null, null, function* () {
    try { const el = document.documentElement; if (el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(() => {}); } catch (_) {}
    const m = document.getElementById("xm");
    if (term && !(PR.UC && PR.UC[id] && (yield GZ.checkDay(ME.g, PR.UC[id])))) {
      const v = document.getElementById("xc").value;
      m.textContent = "Шалгаж байна…";
      if (!(yield GZ.checkDay(ME.g, v)) && !(yield GZ.teacher(v))) {
        m.textContent = "Код буруу эсвэл өнөөдрийнх биш. Багшаасаа асууна уу.";
        return;
      }
    }
    PR = GZ.prog(ME.id);
    if (PR.R[id]) {
      (PR.H[id] = PR.H[id] || []).push(PR.R[id]);
      delete PR.R[id];
    }
    st.n = u + 1;
    begin(st.n);
    st.t0 = Date.now();
    PR.A[id] = { t0: st.t0, n: st.n, v: {}, vi: st.vi };
    GZ.save(ME.id, PR);
    render();
  });
}

const gzGuard = (e) => {
  if (st.mon) return;
  st.mon = 1;
  const id = e.id;
  PR = GZ.prog(ME.id);
  st.lv = (PR.A[id] && PR.A[id].lv) || 0;
  let away = 0, lock = 0;
  const save = () => {
    try {
      const P2 = GZ.prog(ME.id);
      if (P2.A[id]) { P2.A[id].lv = st.lv; GZ.save(ME.id, P2); }
    } catch (_) {}
  };
  const ov = (html, btn) => {
    let d = document.getElementById("gzxl");
    if (!d) {
      d = document.createElement("div");
      d.id = "gzxl";
      d.style.cssText = "position:fixed;inset:0;z-index:9000;background:rgba(14,30,45,.94);color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font:600 19px/1.5 system-ui,sans-serif";
      document.body.appendChild(d);
    }
    d.innerHTML = `<div style="max-width:520px">${html}${btn ? `<p><button id="gzxb" style="font:inherit;font-weight:800;border:0;border-radius:999px;padding:12px 20px;background:#ffd84a;color:#0e4a6b;cursor:pointer">${btn}</button></p>` : ""}</div>`;
    const b = document.getElementById("gzxb");
    if (b) b.onclick = () => { fs(); d.remove(); };
  };
  const fs = () => {
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => {});
    } catch (_) {}
  };
  const left = () => {
    if (st.done || lock) return;
    st.lv++;
    save();
    if (st.lv === 1) {
      ov(`<div style="font-size:46px">⚠️</div><h2 style="margin:6px 0">Шалгалтаас гарсан байна (1/3)</h2><p style="font-weight:400">Шалгалтын үед өөр хуудас, апп руу шилжихийг хориглоно. <b>Дахин гарвал 30 секунд түгжинэ</b>, 3 дахь удаад шалгалт <b>автоматаар илгээгдэж</b>, багшид мэдэгдэнэ.</p>`, "Ойлголоо, үргэлжлүүлэх");
    } else if (st.lv === 2) {
      lock = 1;
      let t = 30;
      const tick = () => {
        ov(`<div style="font-size:46px">🔒</div><h2 style="margin:6px 0">Шалгалт түгжигдлээ (2/3)</h2><p style="font-weight:400">Та дахин гарсан тул <b>${t}</b> секунд хүлээнэ. Дахиад нэг удаа гарвал шалгалт тань автоматаар илгээгдэнэ.</p>`);
        if (t-- <= 0) {
          lock = 0;
          ov(`<div style="font-size:46px">⏱</div><h2 style="margin:6px 0">Үргэлжлүүлж болно</h2><p style="font-weight:400">Энэ бол сүүлчийн анхааруулга.</p>`, "Үргэлжлүүлэх");
          return;
        }
        setTimeout(tick, 1000);
      };
      tick();
    } else {
      st.done = 1;
      const d = document.getElementById("gzxl");
      if (d) d.remove();
      try { if (document.fullscreenElement) document.exitFullscreen(); } catch (_) {}
      grade();
      const box = document.createElement("div");
      box.style.cssText = "margin:10px 0;padding:12px;border-radius:12px;background:#fdecea;color:#b3261e;font-weight:700";
      box.textContent = "⛔ Та шалгалтын үед 3 удаа өөр хуудас руу гарсан тул шалгалт автоматаар илгээгдлээ. Энэ тухай багшид мэдэгдэв.";
      const big = app.querySelector(".big");
      (big && big.parentNode ? big.parentNode : app).insertBefore(box, big ? big.nextSibling : app.firstChild);
    }
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) left(); });
  addEventListener("blur", () => {
    clearTimeout(away);
    away = setTimeout(() => { if (!document.hasFocus() && !document.hidden) left(); }, 1500);
  });
  addEventListener("focus", () => clearTimeout(away));
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && !st.done && !lock && !document.getElementById("gzxl")) ov(`<div style="font-size:40px">🖥</div><h2 style="margin:6px 0">Бүтэн дэлгэцээс гарлаа</h2><p style="font-weight:400">Шалгалтыг бүтэн дэлгэцээр үргэлжлүүлнэ үү.</p>`, "Бүтэн дэлгэц рүү буцах");
  });
  ["copy", "cut", "paste", "contextmenu"].forEach((k) => app.addEventListener(k, (ev) => { if (!st.done) ev.preventDefault(); }));
  if (st.lv >= 1) ov(`<div style="font-size:40px">⚠️</div><h2 style="margin:6px 0">Анхааруулга: ${st.lv}/3</h2><p style="font-weight:400">Та энэ шалгалтын үед ${st.lv} удаа гарсан байна. Гарах бүрийг бүртгэж байна.</p>`, "Үргэлжлүүлэх");
};
const _render = render;
render = function() {
  _render();
  const e = st.ex, id = e.id, qs = document.getElementById("qs");
  try { gzGuard(e); } catch (_) {}
  const v = st.resume;
  if (v) {
    e.q.forEach((q, i) => {
      const x = v[i];
      if (x == null) return;
      if (q.fr) {
        frSet(q, i, x);
        return;
      }
      if (q.o) [].concat(x).forEach((k) => {
        const inp = app.querySelector(`[name=q${i}][value="${k}"]`);
        if (inp) inp.checked = true;
      });
      else {
        const t = app.querySelector(`[data-t="${i}"]`);
        if (t) t.value = x;
      }
    });
    delete st.resume;
    qs.dispatchEvent(new Event("change"));
    const n = document.createElement("p");
    n.className = "mut";
    n.textContent = "Өмнө эхэлсэн шалгалтаа үргэлжлүүлж байна. Хариултууд хадгалагдсан.";
    app.querySelector(".bar").after(n);
  }
  const keep = () => {
    const o = {};
    e.q.forEach((q, i) => {
      if (q.fr) {
        if (frDone(q, i)) o[i] = frVal(q, i);
        return;
      }
      if (q.o) {
        const c = [...app.querySelectorAll(`[name=q${i}]:checked`)].map((x) => +x.value);
        if (c.length) o[i] = Array.isArray(q.a) ? c : c[0];
      } else {
        const t = app.querySelector(`[data-t="${i}"]`);
        if (t && t.value) o[i] = t.value;
      }
    });
    PR = GZ.prog(ME.id);
    if (PR.R[id] && !PR.A[id]) return;
    PR.A[id] = { t0: st.t0, n: st.n, v: o, vi: st.vi, lv: st.lv || 0 };
    GZ.save(ME.id, PR);
  };
  let tk = 0;
  const later = () => {
    clearTimeout(tk);
    tk = setTimeout(keep, 400);
  };
  qs.addEventListener("change", keep);
  qs.addEventListener("input", later);
  const sub = document.getElementById("sub"), orig = sub && sub.onclick;
  if (sub && orig) sub.onclick = () => {
    const bad = e.q.map((q, i) => {
      if (q.o || q.fr) return 0;
      const v = ((app.querySelector(`[data-t="${i}"]`) || {}).value || "").trim();
      return v && !window.gzTextOk(v, { min: 6, need: 0 }).ok ? i + 1 : 0;
    }).filter(Boolean);
    if (bad.length && !sub.dataset.ow) {
      sub.dataset.ow = 1;
      sub.textContent = `⚠️ ${bad.join(", ")}-р асуултын хариулт утгагүй эсвэл хэт богино — тооцогдохгүй. Засаад илгээ (дахин дарвал тэр чигт нь илгээнэ)`;
      const t = app.querySelector(`[data-t="${bad[0] - 1}"]`);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    orig();
  };
};
const _grade = grade;
grade = function() {
  st.done = 1;
  _grade();
  try {
    const e = st.ex, id = e.id, big = app.querySelector(".big"), code = app.querySelector(".code");
    const okw = (q, i) => {
      const t = ((app.querySelector(`[data-t="${i}"]`) || {}).value || "").toLowerCase();
      const kw = (q.kw || []).map((k) => String(k).toLowerCase().slice(0, 5)).filter(Boolean);
      if (!t.trim()) return "0";
      if (!window.gzTextOk(t, { min: 6, need: 0 }).ok) return "-";
      if (!kw.length) return ".";
      const w = t.split(/\s+/).filter((x) => x.length > 2);
      if (w.length < 6) return "-";
      const h = kw.filter((k) => t.includes(k)).length;
      return h >= Math.ceil(kw.length / 2) ? "+" : h ? "~" : "-";
    };
    const ia = e.q.map((q, i) => {
      if (q.fr) {
        if (!frDone(q, i)) return "0";
        const r = frScore(q, i, false) / (q.p || 1);
        return r >= 0.99 ? "+" : r > 0 ? "~" : "-";
      }
      if (!q.o) return okw(q, i);
      const c = [...app.querySelectorAll(`[name=q${i}]:checked`)].map((x) => +x.value);
      if (!c.length) return "0";
      return (Array.isArray(q.a) ? c.length === q.a.length && q.a.every((a) => c.includes(a)) : c[0] === q.a) ? "+" : "-";
    }).join("");
    try {
      const BLN = ["Мэдлэг", "Ойлголт", "Хэрэглээ", "Задлан шинжлэх", "Үнэлэх", "Бүтээх"], A = [0, 0, 0, 0, 0, 0], N = [0, 0, 0, 0, 0, 0];
      e.q.forEach((q, i) => {
        const c = ia[i];
        if (!q.b || c === ".") return;
        N[q.b - 1]++;
        A[q.b - 1] += c === "+" ? 1 : c === "~" ? 0.5 : 0;
      });
      const old = app.querySelector("#gzbl");
      if (old) old.remove();
      const d = document.createElement("div");
      d.id = "gzbl";
      d.style.cssText = "margin:14px 0;padding:12px 14px;border-radius:12px;background:#f3f8fa;border:1px solid #cfe3e8;font-size:15px";
      d.innerHTML = "<b>🧠 Сэтгэх түвшин бүрээр (Блүүмийн таксономи)</b>" + BLN.map((b, k) => N[k] ? `<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="width:120px">${b}</span><span style="flex:1;height:10px;background:#dde8ec;border-radius:6px;overflow:hidden"><span style="display:block;height:100%;width:${Math.round(A[k] / N[k] * 100)}%;background:${A[k] / N[k] >= 0.7 ? "#2e7d32" : A[k] / N[k] >= 0.5 ? "#f2a541" : "#c62828"}"></span></span><b style="width:44px;text-align:right">${Math.round(A[k] / N[k] * 100)}%</b></div>` : "").join("") + '<div style="margin-top:8px;color:#555;font-size:14px">Улаан мөр — давтах шаардлагатай түвшин. Нээлттэй даалгаврыг багш нэмж үнэлнэ.</div>';
      (big && big.parentNode ? big.parentNode : app).insertBefore(d, big ? big.nextSibling : app.firstChild);
    } catch (_) {
    }
    const oflag = (i) => {
      const v = ((app.querySelector(`[data-t="${i}"]`) || {}).value || "").trim();
      return !v ? "[ХООСОН] " : !window.gzTextOk(v, { min: 6, need: 0 }).ok ? "[УТГАГҮЙ] " : "";
    };
    e.q.forEach((q, i) => {
      if (q.o || q.fr) return;
      const ta = app.querySelector(`[data-t="${i}"]`);
      if (!ta) return;
      const v = ta.value.trim(), r = window.gzTextOk(v, { min: 6, need: 0 }), d = document.createElement("div");
      d.className = "fb";
      d.style.cssText = v && r.ok ? "color:#1e5b34" : "color:#b3261e;font-weight:700";
      d.textContent = !v ? "⚠️ Хоосон үлдээсэн — энэ асуултад оноо авахгүй." : !r.ok ? "⚠️ Хариулт тооцогдохгүй: " + r.msg + " Багш шалгана." : "✓ Хариулт хүлээн авлаа — багш шалгуураар үнэлнэ.";
      ta.after(d);
    });
    const open = "[АШ:" + ia + "]" + (st.lv ? `[ГАРСАН:${st.lv}]` : "") + "\n" + e.q.map((q, i) => q.o || q.fr ? null : `${i + 1}) ${oflag(i)}${(app.querySelector(`[data-t="${i}"]`) || {}).value || "—"}`).filter(Boolean).join("\n");
    PR = GZ.prog(ME.id);
    const n = st.n || GZ.used(PR, id) + 1;
    delete PR.A[id];
    if (PR.R[id]) {
      (PR.H[id] = PR.H[id] || []).push(PR.R[id]);
    }
    PR.R[id] = { lv: st.lv || 0, s: big ? big.textContent : "", code: code ? code.textContent : "", t: Date.now(), m: Math.round((Date.now() - st.t0) / 6e4), open: open.slice(0, 1200), n, vl: st.vl || "A", sent: 0 };
    GZ.save(ME.id, PR);
    try {
      const au = sendLink(id, e);
      if (au && /^https:/.test(au) && window.fetch) fetch(au, { mode: "no-cors", credentials: "omit" }).then(() => {
        try {
          const P2 = GZ.prog(ME.id);
          if (P2.R[id]) { P2.R[id].sent = 1; P2.R[id].auto = 1; GZ.save(ME.id, P2); PR = P2; }
          const w = document.getElementById("gzw");
          if (w) w.outerHTML = '<p style="background:#e8f4ec;color:#1e5b34;border-radius:10px;padding:10px;font-weight:700">✓ Дүн багшид автоматаар илгээгдлээ.</p>';
        } catch (_) {}
      }).catch(() => {});
    } catch (_) {}
    const card = big.closest(".card");
    if (GZ.hasForm()) [...card.querySelectorAll("p.mut")].filter((p) => /screenshot/.test(p.textContent)).forEach((p) => p.remove());
    const ag = document.getElementById("again");
    if (GZ.hasForm()) {
      ag.insertAdjacentHTML("beforebegin", warn());
      const a = sendBtn(id, e);
      if (a) ag.parentNode.insertBefore(a, ag);
    }
    if (false) ag.insertAdjacentHTML("beforebegin", box("#e8f4ec", "#1e5b34", "Дүнгээ сайжруулахыг хүсвэл илгээсний дараа өөр хувилбараар нэг удаа дахин өгч болно. Илүү өндөр дүн тооцогдоно."));
    ag.onclick = back;
  } catch (_) {
  }
};
const gate = () => {
  const h = location.hash.slice(1), m = h.match(/^e-(.+)$/);
  if (m) {
    const id = m[1].replace(/^(g\d+)-/, "$1_").replace("ind-dev-geo-B", "ind_dev_geo_B").replace("ind-dev-geo", "ind_dev_geo");
    if (EX.find((z) => z.id === id)) {
      start(id);
      return;
    }
  }
  home();
};
GZ.cur().then((s) => {
  ME = s;
  if (s) PR = GZ.prog(s.id);
  gate();
  addEventListener("hashchange", gate);
}).catch(() => home());
