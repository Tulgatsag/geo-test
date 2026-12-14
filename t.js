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
{
  let hwCard2 = function() {
    if (!ME || !NS() || document.getElementById("gzhw")) return;
    const end = document.getElementById("end");
    if (!end) return;
    const c = document.createElement("div");
    c.id = "gzhw";
    let H2 = {};
    try {
      H2 = JSON.parse(end.dataset.hw || "{}");
    } catch (_) {
    }
    const K = H2.k || [], F = [];
    K.forEach((k, i) => F.push({ id: "k" + i, lb: `🔑 «${esc3(k)}» — өөрийн үгээр 1 өгүүлбэр`, min: 4, rows: 1, pre: k + ": " }));
    if (H2.f) F.push({ id: "f", lb: "✏️ Алдаатай өгүүлбэрийг зөв болгож бич", min: 4, rows: 2, pre: "Засвар: " });
    F.push({ id: "t", lb: "🏠 Хичээлийн даалгавар — гол санааг 2–3 өгүүлбэрээр", min: 8, rows: 3, pre: "Даалгавар: " });
    c.style.cssText = "background:#eef4ff;border:2px solid #b8cdf5;border-radius:16px;padding:14px;margin-top:12px";
    c.innerHTML = `<style>#gzhw label{display:block;font-weight:700;margin:10px 0 4px}#gzhw textarea{width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px;border:2px solid #b9c9d4}#gzhw textarea.okk{border-color:#2fae5f}</style><p style="margin:0 0 4px;font-weight:800;color:#1d4fa0">🏠 ГЭРИЙН ДААЛГАВАР · ⏱ 5–10 минут</p><p style="margin:4px 0;font-size:14px">Дээрх ${F.length} богино даалгаврын хариуг бич. Ногоон болсон талбар бэлэн. Хичээл дууссаны дараа ч илгээж болно.</p>${F.map((f) => `<label for="hw_${f.id}">${f.lb}</label><textarea id="hw_${f.id}" data-i="${f.id}" rows="${f.rows}" maxlength="${f.id === "t" ? 500 : 220}"></textarea>`).join("")}<p style="margin:10px 0 0"><a class="go" style="display:inline-block;background:#1d4fa0;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:800" target="_blank" rel="noopener">🏠 Гэрийн даалгавар илгээх →</a> <span class="o" style="font-weight:700"></span></p>`;
    end.appendChild(c);
    const a = c.querySelector("a.go"), o = c.querySelector(".o"), T = [...c.querySelectorAll("textarea")];
    L.hwa = L.hwa || {};
    T.forEach((t) => {
      t.value = L.hwa[t.dataset.i] || "";
    });
    if (L.hw) o.textContent = "✓ Өмнө нь илгээсэн";
    const wok = (t, min) => {
      const w = t.match(/[А-Яа-яӨөҮүЁёA-Za-z]{2,}/g) || [];
      return w.length >= min && new Set(w.map((x) => x.toLowerCase())).size >= Math.min(3, min) && (typeof window.gzTextOk !== "function" || window.gzTextOk(t, { min, need: 0 }).ok);
    };
    const hwOk = () => F.every((f, i) => wok(T[i].value, f.min)), txt = () => F.map((f, i) => f.pre + T[i].value.trim()).join(" | ");
    const mk = () => {
      var _a;
      T.forEach((t, i) => t.classList.toggle("okk", wok(t.value, F[i].min)));
      if (!hwOk()) {
        a.removeAttribute("href");
        a.style.opacity = 0.5;
        return;
      }
      a.style.opacity = 1;
      a.href = GZ.sendUrl({ id: ME.id, name: ME.name, type: "Гэрийн даалгавар", item: lid + " · " + (((_a = document.querySelector("header h1")) == null ? void 0 : _a.textContent) || ""), res: "Илгээсэн", open: txt(), code: LC });
    };
    mk();
    T.forEach((t) => t.oninput = () => {
      L.hwa[t.dataset.i] = t.value;
      L.hwt = txt();
      mk();
    });
    a.addEventListener("click", (ev) => {
      if (!hwOk()) {
        ev.preventDefault();
        const k = F.findIndex((f, i) => !wok(T[i].value, f.min));
        o.textContent = `${k + 1}-р талбарыг бүтэн өгүүлбэрээр бич (дор хаяж ${F[k].min} үг).`;
        T[k].focus();
        return;
      }
      L.hw = 1;
      L.hwt = txt();
      o.textContent = "✓ Илгээлээ";
      setTimeout(() => {
        upd2();
        award2("hw", 20, "гэрийн даалгавар");
      }, 50);
    });
  }, fbCard2 = function() {
    if (!ME || OTHER || !NS() || document.getElementById("gzfb")) return;
    const end = document.getElementById("end");
    if (!end) return;
    const c = document.createElement("div");
    c.id = "gzfb";
    c.style.cssText = "background:#fdf6ff;border:2px solid #d7b8ef;border-radius:16px;padding:14px;margin-top:12px";
    if (L.fb) {
      c.innerHTML = '<p style="margin:0;font-weight:800;color:#6a1b9a">⭐ Энэ хичээлийн талаар санал өгсөн. Баярлалаа!</p>';
      end.appendChild(c);
      return;
    }
    const U = ["Слайд", "Мэдлэг бүтээх", "Газрын зураг", "Өгөгдлийн лаб", "ГМС", "Google Earth", "Багаж", "Үзүүлэн", "Тоо бодлого", "Цахим судалгаа", "Сорил", "Туслах 🤖", "XP дэлгүүр"], H2 = ["Удаан ачаалсан", "Даалгавар ойлгомжгүй", "Хэт урт", "Хэт хэцүү", "Хэт амархан", "Утсан дээр эвгүй", "Алдаа гарсан", "Сонирхолгүй"];
    const em = (k) => `<div class="fr" data-k="${k}">${["😞", "🙁", "😐", "🙂", "🤩"].map((x, i) => `<button data-v="${i + 1}" title="${i + 1}/5">${x}</button>`).join("")}</div>`, ch = (a2, k) => `<div class="fc" data-k="${k}">${a2.map((x) => `<button>${x}</button>`).join("")}</div>`;
    c.innerHTML = `<style>#gzfb .fr button,#gzfb .fc button{font:inherit;color:#17324a!important;border:2px solid #d7c4e6;background:#fff!important;border-radius:12px;padding:6px 10px;margin:3px;cursor:pointer}#gzfb .fr button{font-size:24px}#gzfb button.on{border-color:#6a1b9a;background:#efe0fa!important}#gzfb{color:#17324a}#gzfb p{color:#17324a}#gzfb p{margin:8px 0 2px;font-weight:700}</style>
 <p style="margin:0 0 4px;font-weight:800;color:#6a1b9a">⭐ САЙТЫН ТАЛААРХ САНАЛ (хичээл бүрт 1 удаа · 30 сек). 1–3-р асуултад хариулаад илгээнэ — 4, 5-р асуулт заавал биш.</p>
 <p>1. Энэ хичээл танд хэр таалагдсан бэ?</p>${em("a")}<p>2. Сайтыг ашиглахад хэр хялбар байсан бэ?</p>${em("b")}
 <p>3. Хамгийн хэрэгтэй, сонирхолтой хэсэг (хэд хэдийг сонгож болно)</p>${ch(U, "u")}<p>4. Хүндрэлтэй байсан зүйл <span style="font-weight:400;color:#567">(байхгүй бол алгасаарай)</span></p>${ch(H2, "h")}
 <p>5. Сайтыг сайжруулах санал <span style="font-weight:400;color:#567">(санал байхгүй бол хоосон орхиж болно)</span></p><textarea rows="2" maxlength="400" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px;border:2px solid #d7c4e6" placeholder="Жишээ нь: … хэсгийг … болговол сайн байна, учир нь …"></textarea>
 <p style="margin-top:10px"><a class="go" style="display:inline-block;background:#6a1b9a;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:800;opacity:.45" target="_blank" rel="noopener">⭐ Санал илгээх →</a> <span class="o" style="font-weight:700"></span></p>`;
    end.appendChild(c);
    const st = { a: 0, b: 0, u: /* @__PURE__ */ new Set(), h: /* @__PURE__ */ new Set() }, a = c.querySelector("a.go"), o = c.querySelector(".o"), ta = c.querySelector("textarea");
    const SV = "сайт хичээл даалгавар зураг слайд газар асуулт утас компьютер хурд ачаал ойлгомж ойлго хялбар хэцүү амархан сонирхол тоглоом видео дэлгүүр оноо тест сорил дасгал хэсэг товч дүрс өнгө текст бичиг багаж лаб туслах хуудас нүүр хайлт дуу сонс нээгд гацаа алдаа гоё сайхан таалаг дуртай муу сайжруул нэм хасаа өөрчл цаг удаан хурдан ном мэдээ earth гмс график диаграм газарзүй".split(" ");
    const fbOk = () => {
      const v = ta.value.trim();
      if (!v) return false;
      const r = window.gzTextOk ? window.gzTextOk(v, { min: 5, need: 0 }) : { ok: true };
      if (r && r.ok === false) return false;
      const lo = v.toLowerCase();
      return SV.some((w) => lo.includes(w));
    };
    const ok = () => st.a && st.b && st.u.size > 0 && (!ta.value.trim() || fbOk());
    const mk = () => {
      var _a;
      a.style.opacity = ok() ? 1 : 0.45;
      if (!ok()) {
        a.removeAttribute("href");
        return;
      }
      a.href = GZ.sendUrl({ id: ME.id, name: ME.name, type: "Санал", item: lid + " · " + (((_a = document.querySelector("header h1")) == null ? void 0 : _a.textContent) || ""), res: `Таалагдсан ${st.a}/5 · Хялбар ${st.b}/5`, open: `Хэрэгтэй: ${[...st.u].join(", ") || "—"} | Хүндрэл: ${[...st.h].join(", ") || "—"} | Санал: ${ta.value.trim() || "—"}`, code: LC });
    };
    c.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const r = b.parentElement, k = r.dataset.k;
      if (r.classList.contains("fr")) {
        st[k] = +b.dataset.v;
        r.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      } else if (r.classList.contains("fc")) {
        const t = b.textContent;
        st[k].has(t) ? st[k].delete(t) : st[k].add(t);
        b.classList.toggle("on");
      }
      mk();
    });
    ta.oninput = mk;
    mk();
    a.addEventListener("click", (ev) => {
      if (!ok()) {
        ev.preventDefault();
        o.textContent = !st.a || !st.b ? "1, 2-р асуултад үнэлгээгээ өгнө үү." : !st.u.size ? "3-р асуултад дор хаяж нэгийг сонгоно уу." : "5-р асуултад санал бичсэн бол сайт, хичээлийн талаар утгатай бичнэ үү (5+ үг), эсвэл хоосон орхино уу.";
        return;
      }
      L.fb = 1;
      o.textContent = "✓ Баярлалаа!";
      const tx = [...c.querySelectorAll("textarea")].map((x) => x.value).join(" ").trim(), wd = tx.split(/\s+/).filter(Boolean), cyr = wd.filter((w) => /^[«"(]?[А-ЯӨҮЁа-яөүё-]+[»").,!?:;]*$/.test(w)).length, good = wd.length >= 8 && cyr / wd.length >= 0.85 && /^[«"(]?[А-ЯӨҮЁ]/.test(tx) && /[.!?]$/.test(tx) && !/(.)\1\1/.test(tx) && wd.every((w) => w.length <= 22) && (typeof gzTextOk !== "function" || gzTextOk(tx) !== false);
      setTimeout(() => {
        upd2();
        award2("fb", 10, "санал өглөө");
        if (good && !L.fbq) {
          L.fbq = 1;
          award2("fbq", 15, "ойлгомжтой, алдаагүй санал");
        }
        c.innerHTML = good ? '<p style="margin:0;font-weight:800;color:#1b7a3c">🏅 Талархал! Таны санал ойлгомжтой, цэгцтэй бичигдсэн байна (+15 XP). Сайтыг засахад шууд ашиглана.</p>' : '<p style="margin:0;font-weight:800;color:#6a1b9a">⭐ Санал илгээгдлээ. Баярлалаа! Дараагийн удаа бүтэн өгүүлбэрээр, том үсгээр эхэлж, цэгээр төгсгөвөл 🏅 талархал +15 XP авна.</p>';
      }, 50);
    });
  }, draw2 = function() {
    const pc = percent(), ok = isDone(), sn = CSEC.filter((s) => L.seen.includes(s)).length;
    const msg = OTHER ? `<p class="m">Энэ таны ангийн хичээл биш тул явц тоологдохгүй. <a href="../index.html">Өөрийн хичээл рүү →</a></p>` : !ME ? `<p class="m">Нэвтрээгүй тул явц хадгалагдахгүй. <a href="../index.html">Нүүр хуудаснаас нэвтэрнэ үү →</a></p>` : ok ? `<p class="m">✓ ${ME.name ? ME.name + ", энэ" : "Энэ"} хичээл дууслаа${NS() ? " · багшид " + (L.sn || 1) + " удаа илгээсэн" + ((L.sn || 1) < 3 ? ` · <a href="#" id="gzsendq">🔁 Сайжруулж дахин илгээх (${3 - (L.sn || 1)} үлдсэн)</a>` : " (дээд тал нь 3)") : ""}. <a class="go" href="${NEXT}">Дараагийн хичээл →</a> · <a href="../index.html">Нүүр хуудас</a></p>` : base() && NS() ? `<p class="m" style="font-size:16px">${core() >= 90 ? "✓ Бүх хэсэг, дасгал дууслаа." : `⚠️ Гүйцэтгэл ${Math.round(core())}% — илгээж болно. Дутуу: ${missTxt()}. Хийвэл оноо тань өснө.`} <a class="go" id="gzsendq" href="#">📨 Хичээл дуусгаж багшид илгээх</a></p>` : NS() && ME && !OTHER ? `<p class="m" style="font-weight:400">📨 Хичээлээ <b>50%</b>-иас дээш гүйцэтгэсний дараа багшид илгээх товч гарна (одоо ${Math.round(core())}%).</p>` : "";
    const tx = ME && P && GZ.xpTotal ? GZ.xpTotal(P) : null, lv = tx != null ? GZ.level(tx) : null;
    const xtra = ME && !OTHER && !ok && !base() && (L.as || 0) > 600 ? `<p class="m" style="font-weight:500">👉 Дараагийн алхам: <a href="#${nextTask()[0]}">${nextTask()[1]} →</a></p>` : "";
    bar.innerHTML = msg + xtra + `<div class="r"><a class="c keep" id="gztg" href="#" title="Хэсгүүдийг харуулах/нуух">${bar.classList.contains("min") ? "☰" : "▾ Хураах"}</a>${ME && NS() && !OTHER && (!ok || (L.sn || 1) < 3) ? `<a class="c keep snd" id="gzsnd" href="#">${ok ? '🔁<span class="lt"> Дахин</span> илгээх' : '📨<span class="lt"> Багшид илгээх</span><span class="st"> Илгээх</span>'}</a>` : ""}<span class="c" id="gztmr" title="Идэвхтэй ажилласан хугацаа">⏱ ${mmss(L.as || 0)}</span>${lv ? `<a class="gzxp" href="../index.html#me" title="${lv.name}">${lv.icon} ${tx} XP</a>` : ""}<span class="p c keep" style="background:none">${pc}%</span><a class="c ${sn === CSEC.length ? "ok" : ""}" href="#${CSEC.find((s) => !L.seen.includes(s)) || "start"}">Үзсэн ${sn}/${CSEC.length}</a>` + EX.map((e) => `<a class="c ${L.ex[e[0]] ? "ok" : ""}" href="#${e[2]}">${L.ex[e[0]] ? "✓ " : ""}${e[1]}</a>`).join("") + (ME && NS() && !OTHER ? `<a class="c ${L.hw ? "ok" : ""}" href="#gzhw">🏠 Гэрийн даалгавар${L.hw ? " ✓ илгээсэн" : ""}</a>` : "") + (ME ? `<a class="c" id="gzbug" href="#" title="Сайт ашиглахад гарсан хүндрэлээ багшид мэдэгдэх">⚠️ Хүндрэл</a>` : "") + (ME && !OTHER && !ok ? `<a class="c keep" id="gzpz" href="#" title="Явцаа хадгалаад дараа (өөр төхөөрөмж дээр ч) үргэлжлүүлнэ" style="background:#ffd84a;color:#0e4a6b;font-weight:800">⏸<span class="lt"> Түр зогсоох</span></a>` : "") + "</div>";
  }, upd2 = function() {
    if (document.getElementById("gzlock")) return;
    try {
      if (ME && P && !OTHER && typeof curSec === "function" && !L.pz) L.pos = curSec();
    } catch (e) {
    }
    if (ME && GZ.XPV && SECS.every((x) => L.seen.includes(x)) && !(L.xp && L.xp.seen)) {
      L.xp = L.xp || {};
      L.xp.seen = 20;
      toast("+20 XP · бүх хэсгийг үзлээ");
    }
    L.pct = percent();
    L.done = isDone() ? 1 : 0;
    L.t = Date.now();
    if (ME && P) {
      P.L[lid] = L;
      GZ.save(ME.id, P);
    }
    draw2();
  }, celebrate2 = function(icon, title, txt) {
    var _a;
    (_a = document.getElementById("gzcel")) == null ? void 0 : _a.remove();
    const c = document.createElement("div");
    c.id = "gzcel";
    let cf = "";
    const E = ["🎉", "⭐", "✨", "🌍", "🗺️", "🏔️"];
    for (let i = 0; i < 26; i++) cf += `<i class="cf" style="left:${Math.random() * 100}%;animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random() * 0.8}s">${E[i % E.length]}</i>`;
    c.innerHTML = cf + `<div class="b"><div class="i">${icon}</div><h3>${title}</h3><p>${txt}</p><button>Үргэлжлүүлэх</button></div>`;
    document.body.appendChild(c);
    c.querySelector("button").onclick = () => c.remove();
  }, award2 = function(k, v, msg, pre) {
    if (!ME || !P || !GZ.XPV) return;
    L.xp = L.xp || {};
    P.L[lid] = L;
    const before = GZ.xpTotal(P), had = GZ.badges(P).filter((b2) => b2.ok).map((b2) => b2.id);
    if (pre) pre();
    const cap = GZ.XPCAP[k], nv = cap != null ? Math.min(v, cap) : v, old = L.xp[k] || 0, gain = nv > old ? nv - old : 0;
    if (gain) L.xp[k] = nv;
    P.D = P.D || [];
    const d = GZ.dstr();
    if (gain && !P.D.includes(d)) {
      P.D.push(d);
      if (P.D.length > 400) P.D = P.D.slice(-400);
    }
    const after = GZ.xpTotal(P);
    if (gain) toast(`+${gain} XP${msg ? " · " + msg : ""}`);
    upd2();
    const a = GZ.level(before), b = GZ.level(after);
    if (b.i > a.i) {
      setTimeout(() => celebrate2(b.icon, "Шинэ түвшин: " + b.name + "!", `Та ${after} XP цуглуулж «${b.name}» боллоо. ${b.next ? "Дараагийн түвшин «" + b.nextName + "» — " + b.next + " XP." : "Хамгийн дээд түвшин!"}`), 900);
      return;
    }
    const nb = GZ.badges(P).filter((x) => x.ok && !had.includes(x.id));
    if (nb.length) setTimeout(() => celebrate2(nb[0].icon, "Шинэ тэмдэг: " + nb[0].name, nb[0].how + " — амжилттай!"), 900);
  }, look2 = function() {
  }, nudge2 = function() {
    if (document.getElementById("gznudge")) return;
    const [id, t] = nextTask();
    const d = document.createElement("div");
    d.id = "gznudge";
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:120px;z-index:160;background:#fff3cd;color:#5a4300;border:2px solid #f2c94c;border-radius:16px;padding:12px 14px;font:600 16px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.2)";
    d.innerHTML = `⏳ Та 1 гаруй минут юу ч хийсэнгүй. Хичээлийн цагт сул суухгүй! <br>Дараагийн даалгавар: <a href="#${id}" style="color:#0e4a6b;font-weight:800">${t} →</a>`;
    document.body.appendChild(d);
    d.querySelector("a").onclick = () => d.remove();
  }, toolsBtn2 = function() {
    if (!ME || !P || !GZ.owns || document.getElementById("gztb")) return;
    const has = ["calc", "conv", "note", "gloss", "hl", "timer", "tz", "geo", "big", "dark"].filter((k) => GZ.owns(P, k));
    if (!has.length) return;
    const SO = GZ.shopOf(P);
    SO.opt = SO.opt || {};
    const svO = () => GZ.save(ME.id, P);
    const applyOpt = () => {
      document.documentElement.style.fontSize = SO.opt.big ? "118%" : "";
      document.documentElement.style.filter = SO.opt.dark ? "invert(.92) hue-rotate(180deg)" : "";
      document.querySelectorAll("img,svg image,video,canvas,.slide img").forEach((e) => e.style.filter = SO.opt.dark ? "invert(1) hue-rotate(180deg)" : "");
    };
    applyOpt();
    const b = document.createElement("button");
    b.id = "gztb";
    b.textContent = "🧰";
    b.title = "Миний хэрэгсэл";
    b.style.cssText = "position:fixed;right:14px;bottom:86px;z-index:150;width:52px;height:52px;border-radius:50%;border:0;background:#ffd84a;font-size:24px;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer";
    document.body.appendChild(b);
    const pn = document.createElement("div");
    pn.style.cssText = "position:fixed;right:10px;bottom:206px;z-index:152;width:min(92vw,330px);max-height:70vh;overflow:auto;background:#fff;color:#14202a;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.3);padding:12px;display:none;font:15px/1.4 system-ui,sans-serif";
    document.body.appendChild(pn);
    let h = "";
    if (has.includes("calc")) h += `<b>🧮 Тооны машин</b><input id="gzc" inputmode="text" placeholder="жш: (48-12)*3/2, sqrt(16), 2^10, 15%*80" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px;border:2px solid #b9c9d4;margin:6px 0"><div id="gzco" style="font-weight:800;min-height:22px"></div>`;
    if (has.includes("conv")) h += `<hr><b>📏 Нэгж хувиргагч</b><div style="display:flex;gap:6px;margin:6px 0"><input id="gzv" inputmode="text" value="1" style="width:80px;font:inherit;padding:6px;border-radius:8px;border:2px solid #b9c9d4"><select id="gzu" style="flex:1;font:inherit;border-radius:8px">${[["km", "км → м", 1e3], ["m", "м → км", 1e-3], ["ha", "га → км²", 0.01], ["km2", "км² → га", 100], ["c", "°C → °F"], ["f", "°F → °C"], ["cmy", "см/жил → км/сая жил", 10], ["mi", "миль → км", 1.609]].map((x) => `<option value="${x[0]}" data-k="${x[2] || ""}">${x[1]}</option>`).join("")}</select></div><div id="gzvo" style="font-weight:800"></div>`;
    if (has.includes("note")) h += `<hr><b>🗒️ Тэмдэглэл (энэ хичээл)</b><textarea id="gzn" rows="5" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px;border:2px solid #b9c9d4;margin-top:6px"></textarea>`;
    if (has.includes("gloss")) {
      const K = ((() => {
        try {
          return JSON.parse(document.getElementById("gzd").textContent);
        } catch (e) {
          return {};
        }
      })().kb || []).filter((k) => k[0] && k[1]).slice(0, 25);
      h += `<hr><b>📖 Нэр томьёоны толь</b><div style="max-height:200px;overflow:auto;margin-top:6px">${K.map((k) => `<p style="margin:4px 0"><b>${esc3(k[0])}</b> — ${esc3(k[1]).slice(0, 160)}</p>`).join("") || "<i>Энэ хичээлд алга</i>"}</div>`;
    }
    if (has.includes("hl")) h += `<hr><label><input type="checkbox" class="hlon"> 🖍️ Тодруулагч асаах</label> <button class="hlc" style="font:inherit;font-size:12px">Цэвэрлэх</button>`;
    if (has.includes("timer")) h += `<hr><b>⏱️ Цаг хэмжигч</b> <span class="tmv" style="font:800 20px ui-monospace,monospace">25:00</span> <button class="tmb" style="font:inherit">▶</button> <button class="tmr" style="font:inherit">↺</button>`;
    if (has.includes("tz")) h += `<hr><b>🕐 Цагийн бүс</b><div style="margin-top:6px">Улаанбаатар: <input class="tzh" value="${(/* @__PURE__ */ new Date()).getHours()}:00" style="width:70px;font:inherit"> <select class="tzc" style="font:inherit">${[["Лондон", 0], ["Парис", 1], ["Москва", 3], ["Дубай", 4], ["Дели", 5.5], ["Бээжин", 8], ["Токио", 9], ["Сидней", 10], ["Нью-Йорк", -5], ["Лос-Анжелес", -8]].map((c2) => `<option value="${c2[1]}">${c2[0]} (UTC${c2[1] >= 0 ? "+" : ""}${c2[1]})</option>`).join("")}</select> → <b class="tzo"></b></div>`;
    if (has.includes("geo")) h += `<hr><b>🧭 Зай, азимут</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px"><input class="g1a" placeholder="1: өргөрөг (47.9)"><input class="g1o" placeholder="1: уртраг (106.9)"><input class="g2a" placeholder="2: өргөрөг"><input class="g2o" placeholder="2: уртраг"></div><b class="gout"></b>`;
    if (has.includes("big")) h += `<hr><label><input type="checkbox" class="obig" ${SO.opt.big ? "checked" : ""}> 🔠 Том үсэг</label>`;
    if (has.includes("dark")) h += `<hr><label><input type="checkbox" class="odark" ${SO.opt.dark ? "checked" : ""}> 🌙 Шөнийн горим</label>`;
    pn.innerHTML = h;
    b.onclick = () => {
      pn.style.display = pn.style.display === "none" ? "block" : "none";
    };
    const c = pn.querySelector("#gzc");
    if (c) c.oninput = () => {
      const o = pn.querySelector("#gzco");
      let x = c.value.replace(/,/g, ".").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
      x = x.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)").replace(/\^/g, "**");
      if (!x.trim()) {
        o.textContent = "";
        return;
      }
      if (!/^[\d\s+\-*/().]*(?:(?:sqrt|sin|cos|tan|log|pi)[\d\s+\-*/().]*)*$/.test(x)) {
        o.textContent = "—";
        return;
      }
      try {
        const r = Function("const sqrt=Math.sqrt,sin=a=>Math.sin(a*Math.PI/180),cos=a=>Math.cos(a*Math.PI/180),tan=a=>Math.tan(a*Math.PI/180),log=Math.log10,pi=Math.PI;return (" + x + ")")();
        o.textContent = Number.isFinite(r) ? "= " + String(Math.round(r * 1e6) / 1e6).replace(".", ",") : "—";
      } catch (e) {
        o.textContent = "…";
      }
    };
    const v = pn.querySelector("#gzv"), u = pn.querySelector("#gzu");
    if (v) {
      const f = () => {
        const n2 = parseFloat(v.value.replace(",", ".")), k = u.value, o = pn.querySelector("#gzvo");
        if (isNaN(n2)) {
          o.textContent = "";
          return;
        }
        const r = k === "c" ? n2 * 9 / 5 + 32 : k === "f" ? (n2 - 32) * 5 / 9 : n2 * parseFloat(u.selectedOptions[0].dataset.k);
        o.textContent = "= " + String(Math.round(r * 1e4) / 1e4).replace(".", ",");
      };
      v.oninput = f;
      u.onchange = f;
      f();
    }
    const q = (c2) => pn.querySelector(c2);
    if (q(".obig")) q(".obig").onchange = (e) => {
      SO.opt.big = e.target.checked;
      svO();
      applyOpt();
    };
    if (q(".odark")) q(".odark").onchange = (e) => {
      SO.opt.dark = e.target.checked;
      svO();
      applyOpt();
    };
    if (q(".hlon")) {
      L.hl = L.hl || [];
      const ps = [...document.querySelectorAll("main p, section p, li")];
      const paint = () => ps.forEach((p, i) => p.style.background = L.hl.includes(i) ? "#fff59d" : "");
      paint();
      document.addEventListener("click", (e) => {
        if (!q(".hlon").checked) return;
        const p = e.target.closest("main p, section p, li");
        if (!p || pn.contains(p)) return;
        const i = ps.indexOf(p);
        if (i < 0) return;
        L.hl = L.hl.includes(i) ? L.hl.filter((x) => x !== i) : [...L.hl, i];
        P.L[lid] = L;
        GZ.save(ME.id, P);
        paint();
      }, true);
      q(".hlc").onclick = () => {
        L.hl = [];
        P.L[lid] = L;
        GZ.save(ME.id, P);
        paint();
      };
    }
    if (q(".tmb")) {
      let left = 1500, iv = null;
      const sh = () => q(".tmv").textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
      q(".tmb").onclick = () => {
        if (iv) {
          clearInterval(iv);
          iv = null;
          q(".tmb").textContent = "▶";
          return;
        }
        q(".tmb").textContent = "⏸";
        iv = setInterval(() => {
          left--;
          sh();
          if (left <= 0) {
            clearInterval(iv);
            iv = null;
            toast("⏱️ 25 минут боллоо — 5 минут амар!");
          }
        }, 1e3);
      };
      q(".tmr").onclick = () => {
        left = 1500;
        sh();
      };
    }
    if (q(".tzh")) {
      const f = () => {
        const m = q(".tzh").value.match(/(\d{1,2})(?::(\d\d))?/);
        if (!m) {
          q(".tzo").textContent = "";
          return;
        }
        let t = +m[1] * 60 + (+m[2] || 0) + (+q(".tzc").value - 8) * 60;
        let d = "";
        if (t < 0) {
          t += 1440;
          d = " (өмнөх өдөр)";
        }
        if (t >= 1440) {
          t -= 1440;
          d = " (дараагийн өдөр)";
        }
        q(".tzo").textContent = String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0") + d;
      };
      q(".tzh").oninput = f;
      q(".tzc").onchange = f;
      f();
    }
    if (q(".g1a")) {
      const f = () => {
        const v2 = [".g1a", ".g1o", ".g2a", ".g2o"].map((c2) => parseFloat(q(c2).value.replace(",", ".")));
        if (v2.some(isNaN)) {
          q(".gout").textContent = "";
          return;
        }
        const R = Math.PI / 180, [a1, o1, a2, o2] = v2.map((x) => x * R), d = 2 * 6371 * Math.asin(Math.sqrt(Math.sin((a2 - a1) / 2) ** 2 + Math.cos(a1) * Math.cos(a2) * Math.sin((o2 - o1) / 2) ** 2)), az = (Math.atan2(Math.sin(o2 - o1) * Math.cos(a2), Math.cos(a1) * Math.sin(a2) - Math.sin(a1) * Math.cos(a2) * Math.cos(o2 - o1)) / R + 360) % 360;
        q(".gout").textContent = `Зай ≈ ${Math.round(d)} км · Азимут ≈ ${Math.round(az)}°`;
      };
      pn.querySelectorAll(".g1a,.g1o,.g2a,.g2o").forEach((e) => {
        e.style.cssText = "font:inherit;padding:5px;border-radius:8px;border:2px solid #b9c9d4;width:100%;box-sizing:border-box";
        e.inputMode = "text";
        e.oninput = f;
      });
    }
    const n = pn.querySelector("#gzn");
    if (n) {
      n.value = L.note || "";
      n.oninput = () => {
        L.note = n.value;
        P.L[lid] = L;
        GZ.save(ME.id, P);
      };
    }
  }, beacon2 = function(u) {
    if (!u || u[0] === "#") return false;
    let ok = false;
    try {
      ok = navigator.sendBeacon && navigator.sendBeacon(u);
    } catch (_) {
    }
    try {
      const i = new Image();
      i.referrerPolicy = "no-referrer";
      i.src = u;
    } catch (_) {
    }
    return ok;
  }, resumeBar2 = function() {
    if (!ME || !P || OTHER) return;
    const SY = window.GZSYNC && GZSYNC.P && GZSYNC.P[ME.id] || {}, sc2 = SY[lid.split("_")[1]];
    if (sc2 && sc2 !== L.pzs && sc2 !== L.pzm) {
      const st0 = L.seen.length;
      applyCode(sc2).then((e) => {
        if (e) return;
        L.pzm = sc2;
        upd2();
        if (L.seen.length > st0) {
          toast("☁️ Өөр төхөөрөмж дээрх явцаа сэргээлээ (" + percent() + "%)");
          const el = document.getElementById(L.pos);
          if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 400);
        }
      });
    }
    if (isDone()) return;
    const started = L.seen.length || Object.keys(L.ex || {}).length;
    const d = document.createElement("div");
    d.id = "gzres";
    d.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);top:10px;z-index:160;background:#fff;color:#14202a;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.25);padding:12px 14px;width:min(94vw,460px);font:15px/1.4 system-ui,sans-serif";
    let h = "";
    if (started && L.pos && L.pos !== SECS[0]) h += `<b>▶ Өмнө нь ${percent()}% хийсэн.</b> Зогсоосон хэсгээсээ үргэлжлүүлэх үү? <button class="r1" style="margin-left:4px;font:inherit;font-weight:800;border:0;border-radius:999px;background:#1b7a8c;color:#fff;padding:6px 12px">Үргэлжлүүлэх</button>`;
    if (!h) return;
    d.innerHTML = h + '<button class="rx" style="position:absolute;right:8px;top:4px;border:0;background:none;font-size:18px;cursor:pointer">×</button>';
    document.body.appendChild(d);
    const go = () => {
      d.remove();
      L.pz = 0;
      const el = document.getElementById(L.pos);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };
    d.querySelector(".rx").onclick = () => d.remove();
    const r1 = d.querySelector(".r1");
    if (r1) r1.onclick = go;
    const r2 = d.querySelector(".r2");
    if (r2) r2.onclick = () => __async(null, null, function* () {
      const e = yield applyCode(sc2);
      if (!e) go();
    });
    const r3 = d.querySelector(".r3");
    if (r3) r3.onclick = () => __async(null, null, function* () {
      const e = yield applyCode(d.querySelector(".rc").value);
      if (e) d.querySelector(".ro").textContent = e;
      else go();
    });
    if (h.includes("details")) setTimeout(() => {
      if (document.body.contains(d) && !d.querySelector("details").open) d.remove();
    }, 2e4);
  }, warnLeave2 = function(sec) {
    var _a;
    const n = L.lv;
    let pen = "";
    if (n >= 3 && GZ.XPV) {
      L.xp = L.xp || {};
      const before = L.xp.pen || 0;
      L.xp.pen = Math.max(-60, before - 10);
      if (L.xp.pen < before) pen = ` Идэвхийн онооноос <b>−10</b> хасагдлаа (энэ хичээлд нийт ${-L.xp.pen}).`;
    }
    (_a = document.getElementById("gzcel")) == null ? void 0 : _a.remove();
    const c = document.createElement("div");
    c.id = "gzcel";
    c.innerHTML = `<div class="b"><div class="i">${n >= 2 ? "⛔" : "⚠️"}</div><h3>Та хичээлээс ${n >= 2 ? n + " дахь удаагаа " : ""}гарлаа (${Math.round(sec)} сек)</h3><p>Хичээлийн үеэр өөр сайт, апп руу орохгүй байна уу.${n >= 2 ? pen : " 3 дахь удаагаас идэвхийн онооноос хасагдана."} Энэ нь багшид мэдэгдэнэ.</p><button>Ойлголоо, хичээлдээ орно</button><br><button class="lk" style="margin-top:8px;background:#eef2f5;color:#17324a">📱 Утас түгжигдсэн / унтарсан байсан</button></div>`;
    document.body.appendChild(c);
    c.querySelector("button").onclick = () => c.remove();
    c.querySelector(".lk").onclick = () => {
      L.lv = Math.max(0, (L.lv || 1) - 1);
      L.lk = (L.lk || 0) + 1;
      if (L.xp && L.xp.pen && n >= 3) L.xp.pen = Math.min(0, L.xp.pen + 10);
      c.remove();
      upd2();
    };
    upd2();
  }, gate2 = function(sec, kind) {
    var _a, _b;
    (_a = document.getElementById("gzcel")) == null ? void 0 : _a.remove();
    (_b = document.getElementById("gzgate")) == null ? void 0 : _b.remove();
    const n = L.lv || 0;
    let pen = "";
    if (kind === "leave" && n >= 3 && GZ.XPV) {
      L.xp = L.xp || {};
      const before = L.xp.pen || 0;
      L.xp.pen = Math.max(-60, before - 10);
      if (L.xp.pen < before) pen = ` Идэвхийн онооноос <b>−10</b> хасагдлаа (энэ хичээлд нийт ${-L.xp.pen}).`;
    }
    const g = document.createElement("div");
    g.id = "gzgate";
    g.style.cssText = "position:fixed;inset:0;z-index:500;background:rgba(8,28,42,.93);color:#fff;display:flex;align-items:center;justify-content:center;padding:18px;font:16px/1.5 system-ui,sans-serif;text-align:center";
    g.innerHTML = `<div style="max-width:440px"><div style="font-size:46px">${kind === "brk" ? "⏸" : "🚪"}</div><h3 style="margin:6px 0">${kind === "brk" ? "Хичээл түр зогссон" : "Та хичээлээс гарсан"} <span style="font-weight:400;font-size:15px">(${sec < 120 ? Math.round(sec) + " сек" : Math.round(sec / 60) + " мин"})</span></h3>
 <p>${kind === "brk" ? "Утас түгжигдсэн эсвэл удаан завсарласан тул хичээлээс гарсанд тооцлоо. Явц тань хадгалагдсан." : `Хичээлийн үеэр өөр апп, цонх, сайт руу орсон тул <b>хичээлээс бүрэн гарсанд</b> тооцогдлоо (${n} дахь удаа). Энэ нь багшид мэдэгдэнэ.${pen || (n < 3 ? " 3 дахь удаагаас идэвхийн оноо хасагдана." : "")}`}</p>
 <p style="font-size:14px;color:#cfe3e8">Хичээлд заасан сайт (цахим даалгавар, Google Earth, багшид илгээх маягт) руу орох нь тооцогдохгүй.</p>
 <button style="margin-top:8px;font:inherit;font-weight:800;border:0;border-radius:999px;padding:12px 22px;background:#ffd84a;color:#0e4a6b;cursor:pointer">↩ Хичээлд буцаж орох</button>
 ${kind === "leave" ? '<br><button class="lk" style="margin-top:10px;font:inherit;font-size:14px;border:0;border-radius:999px;padding:8px 14px;background:#ffffff22;color:#fff;cursor:pointer">📱 Утас өөрөө түгжигдсэн байсан</button>' : ""}</div>`;
    document.body.appendChild(g);
    g.querySelector("button").onclick = () => {
      g.remove();
      L.rin = (L.rin || 0) + 1;
      lastAct = Date.now();
      upd2();
    };
    const lk = g.querySelector(".lk");
    if (lk) lk.onclick = () => {
      L.lv = Math.max(0, (L.lv || 1) - 1);
      L.lk = (L.lk || 0) + 1;
      if (L.xp && L.xp.pen && n >= 3) L.xp.pen = Math.min(0, L.xp.pen + 10);
      g.remove();
      lastAct = Date.now();
      upd2();
    };
    upd2();
  }, bugBox2 = function() {
    var _a;
    (_a = document.getElementById("gzcel")) == null ? void 0 : _a.remove();
    const c = document.createElement("div");
    c.id = "gzcel";
    const T = ["Товч ажиллахгүй", "Тэмдэг (−, °, ,) бичигдэхгүй", "Хариу зөв ч буруу гэж байна", "Даалгавар ойлгомжгүй", "Зураг/слайд харагдахгүй", "Хуудас удаан/гацсан", "Бусад"];
    c.innerHTML = `<div class="b" style="text-align:left"><h3 style="text-align:center">⚠️ Хүндрэл мэдээлэх</h3><p>Юу болсон бэ?</p><select id="gzbt" style="width:100%;font:inherit;padding:8px;border-radius:10px">${T.map((t) => `<option>${t}</option>`).join("")}</select><p>Хаана, яаж гарсныг товч бич (аль хэсэг, юу дарсан):</p><textarea id="gzbx" rows="3" maxlength="600" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px;border:2px solid #b9c9d4"></textarea><p style="text-align:center"><a id="gzbs" class="go" target="_blank" rel="noopener" style="display:inline-block;background:#c62828;color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:800">Багшид илгээх →</a> <button>Болих</button></p></div>`;
    document.body.appendChild(c);
    const a = c.querySelector("#gzbs"), sec = SECS.find((id) => {
      const r = document.getElementById(id).getBoundingClientRect();
      return r.top < innerHeight / 2 && r.bottom > 0;
    }) || "";
    const mk = () => {
      a.href = GZ.sendUrl({ id: ME.id, name: ME.name, type: "Хүндрэл", item: lid + " · " + sec, res: c.querySelector("#gzbt").value, open: c.querySelector("#gzbx").value.trim() + " | " + navigator.userAgent.slice(0, 120), code: LC || "" });
    };
    mk();
    c.oninput = mk;
    c.onchange = mk;
    a.addEventListener("click", () => {
      setTimeout(() => {
        c.remove();
        toast("Баярлалаа! Багш засна.");
      }, 300);
    });
    c.querySelector("button").onclick = () => c.remove();
  }, sendBox2 = function() {
    var _a;
    (_a = document.getElementById("gzsq")) == null ? void 0 : _a.remove();
    if (NS() && !L.fb && (fbCard2(), document.getElementById("gzfb"))) {
      toast("⭐ Эхлээд хичээлийн төгсгөл дэх санал асуулгыг бөглөнө үү.");
      document.getElementById("gzfb").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if ((L.sn || 0) >= 3) {
      toast("Энэ хичээлийг 3 удаа илгээсэн — дээд хязгаар.");
      return;
    }
    const c = document.createElement("div");
    c.id = "gzsq";
    c.style.cssText = "position:fixed;inset:0;z-index:260;background:rgba(10,30,45,.6);display:flex;align-items:center;justify-content:center;padding:16px";
    const pc = Math.round(core()), miss = CSEC.filter((x) => !L.seen.includes(x)).length, mex = EX.filter((e) => !L.ex[e[0]]).map((e) => e[1]);
    const usv = SAVES().filter((x) => !x.done).map((x) => x.nm);
    c.innerHTML = `<div style="background:#fff;max-width:460px;border-radius:18px;padding:18px;font:16px/1.5 system-ui,sans-serif;color:#17324a"><h3 style="margin:0 0 8px">📨 Хичээлээ багшид илгээх үү? <span style="font-size:14px;color:#5b7180">(${(L.sn || 0) + 1}/3 дахь илгээлт)</span></h3>${L.sn ? '<p style="margin:4px 0;font-size:15px">🔁 Та дасгалаа сайжруулсан бол дахин илгээж болно — багш <b>хамгийн өндөр</b> үр дүнг тооцно.</p>' : ""}
 <p style="margin:6px 0">Таны гүйцэтгэл: <b style="font-size:20px">${pc}%</b></p>
 <p style="background:#fff6cc;border-radius:10px;padding:8px 10px;margin:8px 0">⚠️ <b>Санамж:</b> энэ хичээлийн гүйцэтгэл нь таны <b>явцын идэвх, хандлага</b>, <b>явцын оноо</b> болж багшийн дүнд орно. Илгээсний дараа хичээл дууссанд тооцогдоно.</p>
 ${pc < 90 ? `<p style="margin:6px 0;color:#8a5a00;background:#fff3e0;border-radius:10px;padding:8px 10px">⚠️ <b>Та хичээлийн ${pc}%-ийг хийсэн.</b> Дутуу: ${missTxt()}. Одоо илгээж болно, гэхдээ дутууг хийж байгаад илгээвэл оноо тань өндөр гарна.</p>` : ""}
 ${skPanel()}
 ${usv.length ? `<p style="margin:6px 0;color:#c62828">💾 Хадгалаагүй: ${usv.map(escS).join(", ")}. Эхлээд «Хадгалах» товчоор хадгалбал багшид хамт очно.</p>` : ""}
 <label style="display:flex;gap:8px;align-items:flex-start;margin:10px 0"><input type="checkbox" class="agree" style="width:22px;height:22px;margin-top:2px"> <span>Би өөрийн гүйцэтгэлийг шалгасан бөгөөд <b>өөрийн зөвшөөрлөөр</b> илгээж байна.</span></label>
 <p style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 0"><span class="sw2" style="opacity:.4;pointer-events:none">${sendA("✓ Тийм, илгээе →", "go")}</span><button class="no" style="font:inherit;font-weight:800;border:0;border-radius:999px;padding:10px 16px;background:#e3ebf0;cursor:pointer">${pc < 90 ? "Үгүй, дутууг хийе" : "Болих"}</button></p></div>`;
    document.body.appendChild(c);
    const sw = c.querySelector(".sw2");
    c.querySelector(".agree").onchange = (e) => {
      sw.style.opacity = e.target.checked ? 1 : 0.4;
      sw.style.pointerEvents = e.target.checked ? "auto" : "none";
    };
    c.querySelector(".no").onclick = () => c.remove();
    c.addEventListener("click", (e) => {
      if (e.target === c) c.remove();
    });
  }, whoChip2 = function() {
    try {
      if (!ME || OTHER || document.getElementById("gzwho")) return;
      const h = document.querySelector("header") || document.body;
      const c = document.createElement("div");
      c.id = "gzwho";
      c.style.cssText = "margin:6px auto 0;max-width:860px;font:700 15px system-ui,sans-serif;color:#0e4a6b;padding:0 12px";
      c.innerHTML = ME.k === "t" ? "👩‍🏫 Багшийн туршилт" : `👤 ${ME.name ? escS(ME.name) + " · " : ""}${escS(ME.cls)} анги №${ME.no}${ME.name ? "" : ' · <a href="../index.html">нэрээ бичих</a>'}`;
      h.after(c);
      if (!sessionStorage.getItem("gz-lo-" + lid)) {
        sessionStorage.setItem("gz-lo-" + lid, "1");
        GZ.track && GZ.track({ id: ME.id, name: ME.name || "", type: "Нэвтрэлт", item: lid + " · хичээл нээв", res: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Утас" : "Компьютер", open: "", code: "" });
      }
    } catch (_) {
    }
  }, saveNote2 = function() {
    whoChip2();
    if (!ME || OTHER || document.getElementById("gzsv")) return;
    const S = SAVES();
    try {
      if (sessionStorage.getItem("gz-sv-" + lid)) return;
    } catch (_) {
    }
    const d = document.createElement("div");
    d.id = "gzsv";
    d.style.cssText = "margin:8px auto;max-width:860px;background:#fff8e1;border:1px solid #f2c27a;border-radius:12px;padding:6px 12px;font:600 14px/1.4 system-ui,sans-serif;color:#5d4200";
    d.innerHTML = `💾 Хадгал → 📨 Багшид илгээ. 🔒 Өөр апп руу гарахгүй. <button style="border:0;background:#f2a541;color:#fff;border-radius:999px;padding:4px 12px;font-weight:800;margin-left:4px">OK</button>`;
    const h = document.querySelector("main") || document.body;
    h.insertBefore(d, h.firstChild);
    const fb = d.querySelector(".fs");
    if (fb) fb.onclick = () => {
      try {
        document.documentElement.requestFullscreen();
      } catch (_) {
      }
    };
    d.querySelector("button:not(.fs)").onclick = () => {
      d.remove();
      try {
        sessionStorage.setItem("gz-sv-" + lid, "1");
      } catch (_) {
      }
    };
    $$("main section button").forEach((b) => {
      var _a, _b;
      if (/^Хадгалах/.test(b.textContent.trim()) && !((_b = (_a = b.nextElementSibling) == null ? void 0 : _a.classList) == null ? void 0 : _b.contains("svn"))) {
        const n = document.createElement("span");
        n.className = "svn";
        n.style.cssText = "font-size:13px;color:#5b7180;margin-left:6px";
        n.textContent = "→ багшид очно";
        b.after(n);
      }
    });
  }, sentDone2 = function() {
    L.sent = 1;
    L.sn = Math.min(3, (L.sn || 0) + 1);
    setTimeout(() => {
      upd2();
      award2("sent", 20, "багшид илгээлээ");
      setNext();
      const c = document.createElement("div");
      c.id = "gzcel";
      c.innerHTML = `<div class="b"><div class="i">📨</div><h3>Багшид илгээгдлээ!</h3><p>Таны ажил багшид бүртгэгдлээ ✓</p><a class="go" href="${NEXT}" style="display:inline-block;background:#1b7a8c;color:#fff;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:800">Дараагийн хичээл рүү →</a>${L.fb ? "" : '<br><a href="#gzfb" class="fbl" style="display:inline-block;margin-top:10px;font-weight:800;color:#6a1b9a">⭐ Сайтын талаар санал өгөх (1 мин, +4 XP)</a>'}<br><button style="margin-top:10px">Энэ хичээлд үлдэх</button></div>`;
      document.body.appendChild(c);
      c.querySelector("button").onclick = () => c.remove();
      const fl = c.querySelector(".fbl");
      if (fl) fl.onclick = () => c.remove();
    }, 50);
  };
  var hwCard = hwCard2, fbCard = fbCard2, draw = draw2, upd = upd2, celebrate = celebrate2, award = award2, look = look2, nudge = nudge2, toolsBtn = toolsBtn2, beacon = beacon2, resumeBar = resumeBar2, warnLeave = warnLeave2, gate = gate2, bugBox = bugBox2, sendBox = sendBox2, whoChip = whoChip2, saveNote = saveNote2, sentDone = sentDone2;
  const lid = (location.pathname.match(/(g\d+_\d+)\.html/) || [])[1] || "";
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const SECS = $$("main section[id]").map((s) => s.id);
  const EX = [["hook", "Таамаглал", "start"], ["match", "Тааруулах", "match"], ["quiz", "Сорил", "quiz"]];
  if ($("#build")) EX.splice(1, 0, ["build", "Бүтээх", "learn"]);
  if ($("#concl")) EX.push(["concl", "Дүгнэлт", "end"]);
  let ME = null, P = null, L = { seen: [], ex: {} }, OTHER = null, LC = "";
  const css = document.createElement("style");
  css.textContent = `#gzbar{position:fixed;left:0;right:0;bottom:0;z-index:180;background:linear-gradient(135deg,#1b7a8c,#3a5fc8);color:#fff;font:600 15px/1.3 system-ui,sans-serif;padding:8px max(3vw,10px) calc(8px + env(safe-area-inset-bottom));box-shadow:0 -4px 18px rgba(0,0,0,.18);border-radius:18px 18px 0 0}
main table{display:block;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}main img,main svg,main video,main iframe{max-width:100%}main pre{white-space:pre-wrap}
#gzbar .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap;row-gap:6px}
#gzbar.min .r .c:not(.keep){display:none}#gzbar.min .lt{display:none}#gzbar .st{display:none}#gzbar.min .st{display:inline}#gzbar.min{padding-top:5px;padding-bottom:calc(5px + env(safe-area-inset-bottom))}#gzbar.min .r{flex-wrap:nowrap;justify-content:space-between}#gzbar.min .c{min-height:36px;padding:6px 12px}#gzbar.min .m{display:none}#gzbar.min .gzxp{display:none}
#gzbar .c.snd{background:#ffd84a;color:#173a6b;font-weight:800;font-size:16px;padding:9px 18px;box-shadow:0 3px 0 #d9a800}#gzbar .r::-webkit-scrollbar{display:none}
#gzbar .c{flex:none;padding:8px 13px;min-height:40px;display:inline-flex;align-items:center;border-radius:999px;background:#ffffff2e;color:#fff;text-decoration:none;white-space:nowrap}
#gzbar .c.ok{background:#2fae5f}#gzbar .p{flex:none;font:700 16px system-ui,sans-serif;min-width:3.2em}
#gzbar .m{margin:0 0 6px;font-weight:600}#gzbar .m a{color:#ffd84a}
#gzbar .m a.go{display:inline-block;background:#ffd84a;color:#0e4a6b;padding:7px 14px;border-radius:999px;text-decoration:none;font-weight:800;margin:2px 4px}
body{padding-bottom:110px}
.gzxp{flex:none;padding:6px 10px;border-radius:999px;background:#ffd84a;color:#0e4a6b;text-decoration:none;font-weight:800;white-space:nowrap}
#gztoast{position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:150;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none}
#gztoast div{background:#ffd84a;color:#0e4a6b;font:800 16px system-ui,sans-serif;padding:8px 16px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.25);animation:gzup 1.8s ease forwards}
@keyframes gzup{0%{opacity:0;transform:translateY(16px) scale(.9)}15%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}
#gzcel{position:fixed;inset:0;z-index:180;background:rgba(8,30,48,.82);display:flex;align-items:center;justify-content:center;padding:20px;overflow:hidden}
#gzcel .b{background:#fff;border-radius:22px;max-width:380px;width:100%;padding:24px;text-align:center;font:500 16px/1.45 system-ui,sans-serif;color:#17324a;position:relative;z-index:2;animation:gzpop .45s cubic-bezier(.2,1.6,.4,1)}
#gzcel .i{font-size:64px;line-height:1}#gzcel h3{margin:8px 0 4px;font-size:22px}#gzcel button{margin-top:14px;background:#0e4a6b;color:#fff;border:0;border-radius:999px;padding:12px 22px;font-weight:800;font-size:16px}
#gzcel i.cf{position:absolute;top:-30px;font-style:normal;font-size:22px;animation:gzfall linear forwards}@keyframes gzfall{to{transform:translateY(110vh) rotate(540deg)}}
@keyframes gzpop{from{transform:scale(.6);opacity:0}}
.gzre{margin-top:10px;background:#c62828!important;color:#fff}.gzmsg{background:#fdecea;color:#8a1c1c;border-radius:10px;padding:10px;margin-top:10px;font-weight:700}`;
  document.head.appendChild(css);
  const bar = document.createElement("div");
  bar.id = "gzbar";
  document.body.appendChild(bar);
  try {
    const v = sessionStorage.getItem("gz-barmin");
    if (v !== "0") bar.classList.add("min");
  } catch (_) {
    bar.classList.add("min");
  }
  const padB = () => {
    try {
      document.body.style.paddingBottom = bar.offsetHeight + 24 + "px";
    } catch (_) {
    }
  };
  try {
    new ResizeObserver(padB).observe(bar);
  } catch (_) {
    setInterval(padB, 1500);
  }
  let NEXT = "../index.html";
  const setNext = () => {
    try {
      if (ME && P && GZ.nextL) {
        const n = GZ.nextL(P, ME.g);
        if (n && n !== lid) NEXT = n + ".html";
      }
    } catch (e) {
    }
  };
  const NS = () => GZ.hasForm() && !!ME;
  const CORE = ["start", "slides", "learn", "match", "quiz", "end"], CSEC = SECS.filter((x) => CORE.includes(x));
  const missTxt = () => {
    const nm = (s) => "«" + (((document.querySelector(`nav a[href="#${s}"]`) || {}).textContent) || s) + "» хэсэг";
    const a = CSEC.filter((s) => !L.seen.includes(s)).map(nm), b = EX.filter((e) => !L.ex[e[0]]).map((e) => e[1]);
    const all = a.concat(b);
    return all.length ? all.slice(0, 5).join(", ") + (all.length > 5 ? " …" : "") : "алга";
  };
  const core = () => {
    const t = CSEC.length + EX.length;
    return t ? (CSEC.filter((s) => L.seen.includes(s)).length + EX.filter((e) => L.ex[e[0]]).length) / t * 100 : 100;
  };
  try {
    SECS.filter((x) => !CORE.includes(x)).forEach((id) => {
      const el = document.getElementById(id);
      if (!el || el.querySelector(".optb")) return;
      const nx = SECS.slice(SECS.indexOf(id) + 1).find((x) => CORE.includes(x));
      const b = document.createElement("p");
      b.className = "optb";
      b.style.cssText = "margin:0 0 8px;font:700 13px system-ui,sans-serif;color:#8a6d00;background:#fff6d6;display:inline-block;padding:4px 10px;border-radius:999px";
      b.innerHTML = "⭐ Нэмэлт — заавал биш, XP авна" + (nx ? ` · <a href="#${nx}" style="color:#0e4a6b">Алгасах ↓</a>` : "");
      el.insertBefore(b, el.firstChild);
    });
  } catch (_) {
  }
  const base = () => core() >= 50;
  const isDone = () => base() && (!NS() || !!L.sent);
  const percent = () => {
    const t = CSEC.length + EX.length + (NS() ? 1 : 0), d = CSEC.filter((s) => L.seen.includes(s)).length + EX.filter((e) => L.ex[e[0]]).length + (NS() && L.sent && base() ? 1 : 0);
    return Math.min(100, Math.round(d / t * 100));
  };
  const sendA = (t, c = "") => {
    var _a;
    return LC ? `<a id="gzsend" class="${c}" href="${GZ.sendUrl({ id: ME.id, name: ME.name, type: "Хичээл", item: lid + " · " + (((_a = document.querySelector("header h1")) == null ? void 0 : _a.textContent) || ""), res: Math.round(core()) + "%" + (GZ.xpTotal ? ` · XP ${lessonXP()} · Нийт ${GZ.xpTotal(P)}` : "") + ` · Идэвх ${Math.round((L.as || 0) / 60)} мин · Гарсан ${L.lv || 0} · Сул ${L.idl || 0} · Түгжсэн ${L.lk || 0} · Хадгалж гарсан ${L.svn || 0} · Буулгасан ${L.cp || 0} · Илгээлт ${Math.min(3, (L.sn || 0) + 1)}/3`, open: sumTxt(), code: LC })}" target="_blank" rel="noopener">${t}</a>` : "";
  };
  const sumTxt = () => {
    const w = L.wt || {}, x = L.xp || {}, a = [];
    if (x.map) a.push("Газрын зураг " + x.map + "/50");
    if (L.mc) a.push("Тоо бодолт " + L.mc + " зөв (дараалсан " + (L.bs || 0) + ")");
    ["web0", "web1"].forEach((k, i) => {
      if (w[k]) a.push("Цахим " + (i + 1) + ": " + w[k]);
    });
    if (w.news) a.push("Мэдээ: " + w.news);
    if (w.earth) a.push("Earth: " + w.earth);
    if (w.ask) a.push("Асуусан: " + w.ask);
    ["gis1", "gis2", "gis3"].forEach((k) => {
      if (w[k]) a.push("ГМС: " + w[k]);
    });
    if (w.explain) a.push("Графикийн тайлбар: " + w.explain);
    if (w.concl) a.push("Дүгнэлт: " + w.concl);
    const SN = { build: "Бүтээх", convert: "Хувиргах", chart: "График", read: "Унших", explain: "Тайлбар", concl: "Дүгнэлт", map: "Зураг", math: "Тоо", ai: "AI", quiz: "Сорил" };
    const sk = Object.entries(L.sk || {}).filter((x2) => SN[x2[0]]).map((x2) => { let ar = ""; try { const r = skTr(x2[0]); ar = r && r.avg != null ? (r.k === "up" ? " ↑" : r.k === "down" ? " ↓" : " →") : ""; } catch (_) {} return SN[x2[0]] + " " + x2[1] + ar; });
    if (sk.length) a.unshift("Чадвар: " + sk.join(", "));
    return a.join(" | ");
  };
  const tbox = () => {
    let t = document.getElementById("gztoast");
    if (!t) {
      t = document.createElement("div");
      t.id = "gztoast";
      document.body.appendChild(t);
    }
    return t;
  };
  const toast = (m) => {
    const d = document.createElement("div");
    d.textContent = String(m).replace(/\+(\d+) XP/g, (_, n) => "+" + Math.max(1, Math.round(n * (GZ.XPK || 1))) + " XP");
    tbox().appendChild(d);
    setTimeout(() => d.remove(), 1900);
  };
  const lessonXP = () => GZ.lxp ? GZ.lxp(L) : Object.values(L.xp || {}).reduce((a, b) => a + (+b || 0), 0);
  const skill = (id, sc2) => {
    if (!ME || !P) return;
    P.SK = P.SK || {};
    const a = P.SK[id] = P.SK[id] || [];
    a.push([Date.now(), Math.round(sc2), lid]);
    if (a.length > 40) a.splice(0, a.length - 40);
    L.sk = L.sk || {};
    L.sk[id] = Math.round(sc2);
    try { skNote(id); } catch (_) {}
  };
  const SKN = { build: "Мэдлэг бүтээх", convert: "Текстээс хүснэгт", chart: "График байгуулах", read: "График унших", explain: "График тайлбарлах", concl: "Дүгнэлт бичих", map: "Газрын зураг", math: "Тоо бодолт", ai: "Алдаа илрүүлэх", quiz: "Сорил", frame: "Бүтэцтэй хариулт", web: "Цахим судалгаа", choose: "Дүрслэл сонгох" };
  const SKS = { build: "learn", convert: "lab", chart: "lab", read: "lab", explain: "lab", concl: "end", map: "mapg", math: "mathg", ai: "ai", quiz: "quiz", frame: "quiz", web: "web", choose: "studio" };
  const SKH = { build: "Картын тайлбарыг анхааралтай уншаад, слайдаа дахин хар.", convert: "Текстийн тоог хүснэгтийн зөв мөрөнд бичих дээр анхаар.", chart: "Тэнхлэг, хуваарийг сайн шалга.", read: "Графикаас утгыг уншихдаа тэнхлэгийн нэгжийг хар.", explain: "Тоо, харьцуулалт, шалтгаан гурвыг заавал бич.", concl: "Түлхүүр үгээ ашиглаж, бүтэн өгүүлбэрээр бич.", map: "Өргөрөг, уртрагийн шугамаар баримжаал.", math: "Бодох аргаа алхам алхмаар бич.", ai: "Өгүүлбэр бүрийг слайдын баримттай тулгаж шалга.", quiz: "Асуултыг бүтэн уншаад, эргэлзсэн бол «Судлах» хэсгээ дахин хар.", frame: "Ойлголт бүрийн тодорхойлолт, жишээг «Судлах» хэсгээс давтаж, нэр томьёогоо цээжил.", web: "Эх сурвалжаа шалгаж, өөрийн үгээр товчил.", choose: "Зорилгодоо тохирох графикийг сонго." };
  const skTr = (id) => {
    const cur = (L.sk || {})[id];
    if (cur == null) return null;
    const prev = ((P && P.SK && P.SK[id]) || []).filter((x) => x[2] !== lid).slice(-3).map((x) => x[1]);
    if (!prev.length) return { id, cur, avg: null, d: 0, k: "new" };
    const avg = Math.round(prev.reduce((s, x) => s + x, 0) / prev.length), d = cur - avg;
    return { id, cur, avg, d, k: d >= 10 ? "up" : d <= -10 ? "down" : "flat" };
  };
  const SKI = { up: ["📈", "өсөж байна", "#1b7a3c", "#e6f4ea"], down: ["📉", "буурч байна", "#b3261e", "#fdecea"], flat: ["➖", "тогтвортой", "#5b7180", "#eef3f6"], new: ["🆕", "анхны оноо", "#0e4a6b", "#e8f1fb"] };
  const skPanel = () => {
    const rows = Object.keys(L.sk || {}).filter((k) => SKN[k]).map(skTr).filter(Boolean);
    if (!rows.length) return "";
    const dn = rows.filter((r) => r.k === "down");
    return `<div class="gzskp" style="margin:8px 0;border:1px solid #dbe4ea;border-radius:12px;padding:8px 10px;font:15px/1.45 system-ui,sans-serif;color:#17324a"><b>📊 Миний чадвар энэ хичээлд</b>` + rows.map((r) => {
      const i = SKI[r.k];
      return `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:4px;padding:4px 8px;border-radius:8px;background:${i[3]};color:${i[2]}"><span>${i[0]} ${SKN[r.id]}</span><span><b>${r.cur}%</b>${r.avg != null ? ` <small>(өмнө ${r.avg}%, ${r.d > 0 ? "+" : ""}${r.d})</small>` : ""} · ${i[1]}</span></div>`;
    }).join("") + (dn.length ? `<p style="margin:6px 0 0;color:#b3261e">💡 Анхаарах: ${dn.map((r) => `<a href="#${SKS[r.id] || "start"}">${SKN[r.id]}</a> — ${SKH[r.id] || ""}`).join(" ")}</p>` : "") + `</div>`;
  };
  const skBox = () => {
    const end = document.getElementById("end");
    if (!end || !ME || OTHER) return;
    let b = document.getElementById("gzsk");
    const h = skPanel();
    if (!h) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("div");
      b.id = "gzsk";
      const c = document.getElementById("concl");
      c ? end.insertBefore(b, c) : end.appendChild(b);
    }
    b.innerHTML = h;
  };
  const skNote = (id) => {
    if (!SKN[id]) return;
    const r = skTr(id);
    L.skn = L.skn || {};
    try { skBox(); } catch (_) {}
    if (!r || L.skn[id]) return;
    L.skn[id] = 1;
    const i = SKI[r.k];
    let m = `${i[0]} <b>${SKN[id]}</b> чадвар ${i[1]}: `;
    m += r.avg != null ? `өмнөх хичээлүүдэд дунджаар ${r.avg}% → одоо <b>${r.cur}%</b>` : `<b>${r.cur}%</b>`;
    if (r.k === "up") m += ". Гайхалтай, ингээд үргэлжлүүл! 🎉";
    if (r.k === "down") m += `. 💡 ${SKH[id] || ""} <a href="#${SKS[id] || "start"}" style="color:#b3261e;font-weight:800">Дахин харах →</a>`;
    let w = document.getElementById("gzskw");
    if (!w) {
      w = document.createElement("div");
      w.id = "gzskw";
      w.style.cssText = "position:fixed;left:12px;right:12px;top:64px;z-index:190;max-width:560px;margin:0 auto;display:flex;flex-direction:column;gap:8px";
      document.body.appendChild(w);
    }
    while (w.children.length >= 3) w.firstChild.remove();
    const d = document.createElement("div");
    d.className = "gzskn";
    d.style.cssText = `position:relative;background:${i[3]};color:${i[2]};border:2px solid ${i[2]};border-radius:14px;padding:10px 38px 10px 12px;font:600 15px/1.45 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.18)`;
    d.innerHTML = m + `<button style="position:absolute;right:8px;top:6px;border:0;background:none;font-size:20px;cursor:pointer;color:inherit" aria-label="Хаах">✕</button>`;
    d.querySelector("button").onclick = () => d.remove();
    w.appendChild(d);
    if (r.k !== "down") setTimeout(() => d.remove(), 7000);
  };
  setTimeout(() => { try { skBox(); } catch (_) {} }, 1500);
  const done1 = (k) => document.dispatchEvent(new CustomEvent("gzdone", { detail: { keys: [k] } }));
  const pass = (k) => {
    if (!L.ex[k]) {
      L.ex[k] = 1;
      upd2();
    }
    done1(k);
    if (GZ.XPV && GZ.XPV[k]) award2(k, GZ.XPV[k]);
  };
  document.addEventListener("gzx", (e) => {
    const d = e.detail || {};
    if (!ME || !P) return;
    if (d.sk) skill(d.sk, d.sc || 0);
    else if (d.k === "map") skill("map", (d.v || 0) * 2);
    else if (d.k === "web0" || d.k === "web1") skill("web", 100);
    else if (d.k === "math") skill("math", d.ok ? 100 : 0);
    if ((d.k === "build" || d.k === "concl") && !L.ex[d.k]) {
      L.ex[d.k] = 1;
    }
    if (d.k === "math") {
      if (d.ok) award2("math", (L.xp && L.xp.math || 0) + 5 + (d.streak && d.streak % 5 === 0 ? 10 : 0), d.streak >= 3 ? "🔥×" + d.streak : "", () => {
        L.mc = (L.mc || 0) + 1;
        L.bs = Math.max(L.bs || 0, d.streak || 0);
      });
      return;
    }
    if (d.txt) {
      L.wt = L.wt || {};
      L.wt[d.k] = String(d.txt).slice(0, 400);
    }
    award2(d.k, d.v, d.msg || "");
  });
  const FAST = (() => {
    try {
      return localStorage.getItem("gz-test-fast") === "1";
    } catch (e) {
      return false;
    }
  })();
  const NEED = {};
  SECS.forEach((id) => {
    const el = document.getElementById(id), w = (el && el.textContent || "").trim().split(/\s+/).length;
    NEED[id] = FAST ? 1 : Math.max(6, Math.min(40, Math.round(w / 5)));
  });
  let lastAct = Date.now(), idleShown = 0;
  ["pointerdown", "keydown", "scroll", "touchstart", "input", "wheel"].forEach((t) => addEventListener(t, () => {
    lastAct = Date.now();
    const n = document.getElementById("gznudge");
    if (n) n.remove();
  }, { passive: true, capture: true }));
  const inView = () => SECS.filter((id) => {
    const el = document.getElementById(id);
    if (!el) return false;
    const r = el.getBoundingClientRect(), v = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    return v > Math.min(innerHeight * 0.45, r.height * 0.6);
  });
  const mmss = (t) => String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
  const ROUTE = [["slides", "📽 Слайд"], ["build", "🧩 Мэдлэг бүтээх"], ["mapg", "🗺 Газрын зураг"], ["lab", "📊 Өгөгдлийн лаб"], ["mathg", "🧮 Тоо бод"], ["web", "🌐 Цахим судалгаа"], ["concl", "📝 Дүгнэлт"]];
  const RK = { slides: ["slides"], build: ["build"], mapg: ["map"], lab: ["explain"], mathg: ["math"], web: ["web0", "web1"], concl: ["concl"] };
  const nextTask = () => {
    const x = L.xp || {};
    for (const id of CSEC) if (!L.seen.includes(id)) return [id, "«" + ((document.querySelector(`nav a[href="#${id}"]`) || {}).textContent || id) + "» хэсгийг уншиж дуусгах"];
    for (const e of EX) if (!L.ex[e[0]]) return [e[2], e[1] + " дасгал"];
    for (const r of ROUTE) if (document.getElementById(r[0]) && !RK[r[0]].some((k) => x[k])) return [r[0], r[1]];
    return ["mathg", "🧮 Тооны сорилтын рекордоо ахиулах"];
  };
  setInterval(() => {
    if (document.hidden || !ME || !P || OTHER || document.getElementById("gzlock") || gateOn()) return;
    const idle = Date.now() - lastAct;
    if (idle >= 75e3 && !isDone()) {
      if (Date.now() - idleShown > 75e3) {
        idleShown = Date.now();
        L.idl = (L.idl || 0) + 1;
        nudge2();
        upd2();
      }
      return;
    }
    if (idle > 45e3) return;
    L.as = (L.as || 0) + 1;
    L.vt = L.vt || {};
    let ch = false;
    for (const id of inView()) {
      L.vt[id] = (L.vt[id] || 0) + 1;
      if (!L.seen.includes(id) && L.vt[id] >= NEED[id]) {
        L.seen.push(id);
        ch = true;
      }
    }
    if (ch || L.as % 20 === 0) upd2();
    else {
      const t = document.getElementById("gztmr");
      if (t) t.textContent = "⏱ " + mmss(L.as);
    }
  }, 1e3);
  const esc3 = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const b36 = (n) => Math.max(0, Math.round(n)).toString(36), bits = (a) => a.reduce((x, v, i) => v ? x + 2 ** i : x, 0);
  const curSec = () => SECS.find((id) => {
    const r = document.getElementById(id).getBoundingClientRect();
    return r.bottom > innerHeight * 0.3;
  }) || SECS[0];
  function autoSave(force) {
    return __async(this, null, function* () {
      var _a;
      try {
        if (!ME || OTHER || !GZ.hasForm() || !force && isDone() && L.sent) return;
        const pc = percent();
        if (!pc) return;
        if (!force && L.pbp === pc && Date.now() - (L.pbt || 0) < 3e5) return;
        if (!force && Date.now() - (L.pbt || 0) < 3e5) return;
        L.pos = L.pos || curSec();
        const code = yield pcode();
        const url = GZ.sendUrl({ id: ME.id, name: ME.name, type: "Түр зогсоосон", item: lid + " · " + (((_a = document.querySelector("header h1")) == null ? void 0 : _a.textContent) || ""), res: code, open: `${pc}% · үзсэн ${L.seen.length}/${SECS.length} · Идэвх ${Math.round((L.as || 0) / 60)} мин · автомат`, code: LC || "" });
        beacon2(url);
        L.pbt = Date.now();
        L.pbp = pc;
        L.pzs = code;
        upd2();
        return url;
      } catch (_) {
      }
    });
  }
  function pcode() {
    return __async(this, null, function* () {
      const pay = [b36(bits(SECS.map((id) => L.seen.includes(id)))), b36(bits(EX.map((e) => !!L.ex[e[0]]))), b36(lessonXP()), b36((L.as || 0) / 10), b36(Math.max(0, SECS.indexOf(L.pos || curSec())))].join(".");
      return pay + "." + (yield GZ.lcode(ME.id, lid + "|" + pay)).slice(0, 4).toLowerCase();
    });
  }
  function applyCode(code) {
    return __async(this, null, function* () {
      const m = String(code).trim().toLowerCase().replace(/\s/g, "").match(/^([0-9a-z]+)\.([0-9a-z]+)\.([0-9a-z]+)\.([0-9a-z]+)\.([0-9a-z]+)\.([0-9a-z]{4})$/);
      if (!m) return "Код буруу хэлбэртэй.";
      const pay = m.slice(1, 6).join(".");
      if ((yield GZ.lcode(ME.id, lid + "|" + pay)).slice(0, 4).toLowerCase() !== m[6]) return "Энэ код таны энэ хичээлийнх биш байна.";
      const sb = parseInt(m[1], 36), eb = parseInt(m[2], 36);
      SECS.forEach((id, i) => {
        if (sb & 2 ** i && !L.seen.includes(id)) L.seen.push(id);
      });
      EX.forEach((e, i) => {
        if (eb & 2 ** i) L.ex[e[0]] = 1;
      });
      const xp = Math.min(460, parseInt(m[3], 36));
      if (xp > lessonXP()) {
        L.xp = L.xp || {};
        L.xp.resume = (L.xp.resume || 0) + xp - lessonXP();
      }
      L.as = Math.max(L.as || 0, parseInt(m[4], 36) * 10);
      L.pos = SECS[parseInt(m[5], 36)] || L.pos;
      upd2();
      return "";
    });
  }
  function pauseBox() {
    return __async(this, null, function* () {
      var _a;
      L.pos = curSec();
      L.pz = 1;
      L.svn = (L.svn || 0) + 1;
      L.pt = Date.now();
      upd2();
      const url = yield autoSave(true);
      (_a = document.getElementById("gzcel")) == null ? void 0 : _a.remove();
      const c = document.createElement("div");
      c.id = "gzcel";
      c.innerHTML = `<div class="b"><div class="i">⏸</div><h3>Хичээл түр зогслоо</h3><p>Таны явц (<b>${percent()}%</b>) хадгалагдаж, багшид автоматаар илгээгдлээ. 👍</p><p>Дараа нь <b>энэ эсвэл өөр утас, компьютер</b> дээр нэвтэрч энэ хичээлийг нээхэд зогссон хэсгээсээ шууд үргэлжилнэ — ямар нэг код хэрэггүй.</p><p style="font-size:13px;color:#567">Өөр төхөөрөмж дээр 1 цагийн дотор (08–22 цагт) шинэчлэгдэнэ.</p>
 ${url ? `<p style="font-size:13px"><a id="gzpsend" href="${url}" target="_blank" rel="noopener">Илгээгдээгүй байж магадгүй гэж санаа зовж байвал энд дар</a></p>` : ""}
 <p style="margin-top:12px"><a href="../index.html" style="font-weight:800">Нүүр хуудас руу →</a></p><button>Буцаад үргэлжлүүлэх</button></div>`;
      document.body.appendChild(c);
      c.querySelector("button").onclick = () => {
        L.pz = 0;
        upd2();
        c.remove();
      };
    });
  }
  document.addEventListener("paste", (e) => {
    if (!ME || !P || OTHER) return;
    const t = e.target;
    if (!t || !/^(TEXTAREA|INPUT)$/.test(t.tagName)) return;
    const n = (e.clipboardData && e.clipboardData.getData("text") || "").length;
    if (n < 25) return;
    L.cp = (L.cp || 0) + 1;
    toast("📋 Буулгасан текст тэмдэглэгдлээ — өөрийн үгээр бич");
    upd2();
  }, true);
  let hidAt = 0, excuse = 0;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[target=_blank]");
    if (a && (typeof extOK !== "function" || extOK(a.href))) excuse = Date.now() + 10 * 60 * 1e3;
  }, true);
  const ALLOW = /* @__PURE__ */ new Set(["docs.google.com", "forms.gle", "earth.google.com", "www.google.com", "google.com", "claude.ai", "www.claude.ai", "gazarzui.mn", "www.gazarzui.mn", "geography.mn", "www.geography.mn"]);
  try {
    document.querySelectorAll('main a[href^="http"]').forEach((a) => {
      try {
        ALLOW.add(new URL(a.href).hostname);
      } catch (_) {
      }
    });
  } catch (_) {
  }
  const extOK = (h) => {
    try {
      const u = new URL(h, location.href);
      if (u.origin === location.origin || /^(blob|data|javascript|mailto|tel):/.test(u.protocol)) return true;
      return ALLOW.has(u.hostname) || [...ALLOW].some((d) => u.hostname.endsWith("." + d));
    } catch (_) {
      return true;
    }
  };
  ["click", "auxclick"].forEach((ev) => document.addEventListener(ev, (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || !ME || OTHER) return;
    const h = a.getAttribute("href");
    if (!h || h.startsWith("#")) return;
    if (!extOK(a.href)) {
      e.preventDefault();
      e.stopPropagation();
      toast("⛔ Хичээлийн үеэр зөвхөн хичээлд заасан сайт руу орно.");
      return;
    }
    if (new URL(a.href, location.href).origin !== location.origin) {
      excuse = Date.now() + 10 * 60 * 1e3;
    }
  }, true));
  try {
    const wo = window.open;
    window.open = function(u, ...r) {
      if (u && !extOK(String(u))) {
        toast("⛔ Хичээлийн үеэр зөвхөн хичээлд заасан сайт руу орно.");
        return null;
      }
      excuse = Date.now() + 10 * 60 * 1e3;
      return wo.call(window, u, ...r);
    };
  } catch (_) {
  }
  document.addEventListener("contextmenu", (e) => {
    if (ME && !OTHER && e.target.closest && e.target.closest('a[href^="http"]') && !extOK(e.target.closest("a").href)) e.preventDefault();
  }, true);
  const gateOn = () => !!document.getElementById("gzgate");
  const tracking = () => ME && P && !OTHER && !document.getElementById("gzlock") && !(isDone() && (L.sn || 0) >= 3);
  document.addEventListener("visibilitychange", () => {
    if (!tracking()) return;
    if (document.hidden) {
      hidAt = Date.now();
      try {
        L.out = hidAt;
        upd2();
      } catch (_) {
      }
      return;
    }
    if (!hidAt) return;
    const dt = (Date.now() - hidAt) / 1e3;
    hidAt = 0;
    if (dt < 6) return;
    if (Date.now() < excuse) {
      excuse = 0;
      return;
    }
    if (L.pz) {
      L.pz = 0;
      upd2();
      return;
    }
    if (dt > 180) {
      L.br = (L.br || 0) + 1;
      gate2(dt, "brk");
      return;
    }
    L.lv = (L.lv || 0) + 1;
    gate2(dt, "leave");
  });
  let PZU = null;
  setInterval(() => __async(null, null, function* () {
    var _a;
    try {
      if (!ME || OTHER || !GZ.hasForm() || isDone() && L.sent) return;
      const pc = percent();
      if (!pc || pc === L.pbp) return;
      L.pos = curSec();
      const code = yield pcode();
      PZU = { code, pc, url: GZ.sendUrl({ id: ME.id, name: ME.name, type: "Түр зогсоосон", item: lid + " · " + (((_a = document.querySelector("header h1")) == null ? void 0 : _a.textContent) || ""), res: code, open: `${pc}% · үзсэн ${L.seen.length}/${SECS.length} · Идэвх ${Math.round((L.as || 0) / 60)} мин · автомат`, code: LC || "" }) };
    } catch (_) {
    }
  }), 45e3);
  const flushPZ = () => {
    try {
      if (PZU && PZU.pc !== L.pbp) {
        beacon2(PZU.url);
        L.pbp = PZU.pc;
        L.pbt = Date.now();
        L.pzs = PZU.code;
        upd2();
      }
    } catch (_) {
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushPZ();
  });
  addEventListener("pagehide", () => {
    try {
      flushPZ();
      if (tracking()) {
        L.out = Date.now();
        upd2();
      }
    } catch (_) {
    }
  });
  const later = (f) => setTimeout(f, 0);
  const note = (sec, txt, reset) => {
    var _a, _b;
    const s = document.getElementById(sec);
    (_a = s.querySelector(".gzmsg")) == null ? void 0 : _a.remove();
    (_b = s.querySelector(".gzre")) == null ? void 0 : _b.remove();
    if (!txt) return;
    const m = document.createElement("p");
    m.className = "gzmsg";
    m.textContent = txt;
    s.appendChild(m);
    if (reset) {
      const b = document.createElement("button");
      b.className = "gzre";
      b.textContent = "Дахин хийх";
      b.onclick = () => {
        reset();
        note(sec, "");
      };
      s.appendChild(b);
    }
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest(".pick")) later(() => {
      var _a;
      if ((_a = $("#hookOut")) == null ? void 0 : _a.classList.contains("good")) pass("hook");
    });
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("#tool button")) later(() => {
      var _a;
      if ((_a = $("#hOut")) == null ? void 0 : _a.classList.contains("good")) pass("tool");
    });
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("#case button")) later(() => {
      var _a;
      if ((_a = $("#caseOut")) == null ? void 0 : _a.classList.contains("good")) pass("case");
    });
  });
  let mErr = false;
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".mn")) return;
    later(() => {
      const o = $("#mOut");
      if (o && o.classList.contains("wrong") && /Буруу/.test(o.textContent)) mErr = true;
      if ($$(".mn").every((b) => b.classList.contains("done"))) {
        if (!mErr) pass("match");
        else if (!L.ex.match) note("match", "Алдаатай тааруулсан тул бүгдийг дахин, алдаагүй хийнэ үү.", () => {
          $$(".mi,.mn").forEach((b) => b.classList.remove("done", "sel"));
          try {
            mDone = 0;
            mSel = null;
          } catch (_) {
          }
          mErr = false;
          const o2 = $("#mOut");
          if (o2) {
            o2.textContent = "";
            o2.className = "fb";
          }
        });
      }
    });
  });
  let aiErr = false;
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ai button");
    if (!b || b.classList.contains("gzre")) return;
    if (b.closest(".ai").dataset.t) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ai button");
    if (!b || b.classList.contains("gzre")) return;
    const d = b.closest(".ai");
    if (d.dataset.t) return;
    later(() => {
      d.dataset.t = 1;
      if (d.querySelector(".fb").classList.contains("wrong")) aiErr = true;
      if ($$(".ai").every((x) => x.dataset.t)) {
        {
          const t = $$(".ai").length, w = $$(".ai .fb.wrong").length;
          skill("ai", (t - w) / t * 100);
        }
        if (!aiErr) pass("ai");
        else if (!L.ex.ai) note("ai", "Зарим өгүүлбэрийг буруу ангилсан. Тайлбарыг уншаад дахин, бүгдийг зөв хийнэ үү.", () => {
          $$(".ai").forEach((x) => {
            delete x.dataset.t;
            const f = x.querySelector(".fb");
            f.textContent = "";
            f.className = "fb";
            x.querySelector(".why").hidden = true;
          });
          aiErr = false;
        });
      }
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".q .opt")) return;
    later(() => {
      let a = 0, s = 0, n = 0;
      try {
        a = ans;
        s = sc;
        n = N;
      } catch (_) {
        return;
      }
      if (a === n) {
        if (!qSk) {
          qSk = 1;
          skill("quiz", s / n * 100);
        }
        if (s === n) {
          pass("quiz");
          if (!qRe) award2("qfirst", 20, "эхний оролдлогоор 100%");
        } else {
          qRe = 1;
          if (!L.ex.quiz) note("quiz", `Сорилын бүх асуултад зөв хариулах ёстой (${s}/${n}). Тайлбарыг уншаад «Дахин эхлэх» дарж дахин хийнэ үү.`);
        }
      }
    });
  });
  let qRe = 0, qSk = 0;
  document.addEventListener("click", (e) => {
    if (e.target.closest("#quiz button") && /Дахин эхлэх/.test(e.target.textContent)) qSk = 0;
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("#quiz button") && /Дахин эхлэх/.test(e.target.textContent)) note("quiz", "");
  });
  bar.addEventListener("click", (e) => {
    if (e.target.id === "gzbug") {
      e.preventDefault();
      bugBox2();
      return;
    }
  });
  const escS = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const SAVES = () => {
    const out = [];
    $$("main section").forEach((sec) => {
      sec.querySelectorAll("button").forEach((b) => {
        var _a;
        if (!/^Хадгалах/.test(b.textContent.trim())) return;
        const wm = b.closest("[data-k]"), k = wm ? wm.dataset.k : sec.id === "lab" ? "explain" : sec.id;
        const nm = wm ? (((_a = wm.querySelector("b")) == null ? void 0 : _a.textContent) || "").replace(/[:：]\s*$/, "").slice(0, 40) : ((sec.querySelector("h2") || {}).textContent || sec.id).slice(0, 40);
        out.push({ k, nm, sec: sec.id, done: !!(L.wt || {})[k] });
      });
    });
    return out;
  };
  setTimeout(saveNote2, 1200);
  setTimeout(() => {
    try {
      const end = document.getElementById("end"), opt = SECS.filter((x) => !CORE.includes(x) && x !== "end").map((x) => document.getElementById(x)).filter(Boolean);
      if (!end || !opt.length || document.getElementById("gzopt")) return;
      const d = document.createElement("details");
      d.id = "gzopt";
      d.style.cssText = "margin:14px auto;max-width:900px";
      d.innerHTML = `<summary style="cursor:pointer;list-style:none;background:#fff6d6;border:2px dashed #e0b400;border-radius:16px;padding:14px 16px;font:800 17px system-ui,sans-serif;color:#5d4200">⭐ Нэмэлт даалгаврууд (${opt.length}) — заавал биш, XP авна ▾</summary>`;
      end.parentNode.insertBefore(d, end);
      try {
        const nv = document.querySelector("main nav");
        if (nv && !nv.querySelector(".gzoptl")) {
          nv.querySelectorAll("a[href^='#']").forEach((a) => { if (!CORE.includes(a.getAttribute("href").slice(1))) a.style.display = "none"; });
          const a = document.createElement("a");
          a.href = "#gzopt"; a.className = "gzoptl"; a.textContent = "⭐ Нэмэлт";
          a.onclick = () => { d.open = true; };
          const e = nv.querySelector('a[href="#end"]');
          e ? nv.insertBefore(a, e) : nv.appendChild(a);
        }
      } catch (_) {
      }
      opt.forEach((x) => {
        const b = x.querySelector(".optb");
        if (b) b.remove();
        d.appendChild(x);
      });
      const openFor = (h) => {
        const t = h && document.getElementById(h.replace(/^#/, ""));
        if (t && d.contains(t) && !d.open) d.open = true;
      };
      document.addEventListener("click", (e) => {
        const a = e.target.closest && e.target.closest('a[href^="#"]');
        if (a) openFor(a.getAttribute("href"));
      }, true);
      addEventListener("hashchange", () => openFor(location.hash));
      openFor(location.hash);
      if (L.pos && !CORE.includes(L.pos)) openFor("#" + L.pos);
    } catch (_) {
    }
  }, 0);
  setTimeout(() => {
    try {
      if (!ME) return;
      const K = "gz-dr-" + ME.id + "-" + lid, F = () => [...document.querySelectorAll("main textarea, main input[type=text]")].filter((x) => !x.closest("#mathg"));
      let D = {};
      try {
        D = JSON.parse(localStorage.getItem(K) || "{}");
      } catch (_) {
      }
      F().forEach((el, i) => {
        if (!el.value && D[i]) {
          el.value = D[i];
        }
      });
      let tm = 0;
      document.addEventListener("input", (e) => {
        const el = e.target;
        if (!el.matches || !el.matches("main textarea, main input[type=text]")) return;
        clearTimeout(tm);
        tm = setTimeout(() => {
          const o = {};
          F().forEach((x, i) => {
            if (x.value && x.value.length < 2e3) o[i] = x.value;
          });
          try {
            localStorage.setItem(K, JSON.stringify(o));
          } catch (_) {
          }
        }, 400);
      });
    } catch (_) {
    }
  }, 1500);
  document.addEventListener("click", (e) => {
    var _a;
    if (e.target.closest && e.target.closest("#gztg")) {
      e.preventDefault();
      const b = document.getElementById("gzbar");
      b.classList.toggle("min");
      try {
        sessionStorage.setItem("gz-barmin", b.classList.contains("min") ? "1" : "0");
      } catch (_) {
      }
      e.target.textContent = b.classList.contains("min") ? "☰" : "▾ Хураах";
      padB();
      return;
    }
    if (e.target.closest && e.target.closest("#gzsnd")) {
      e.preventDefault();
      if (base()) sendBox2();
      else toast(`Илгээхийн тулд гүйцэтгэл 50%-иас дээш байх ёстой (одоо ${Math.round(core())}%). Дутуу хэсгээ хийгээрэй.`);
      return;
    }
    if (e.target.id === "gzsendq") {
      e.preventDefault();
      sendBox2();
    } else if (e.target.id === "gzsend" && e.target.closest("#gzsq")) {
      beacon2(e.target.href);
      autoSave(true);
      (_a = document.getElementById("gzsq")) == null ? void 0 : _a.remove();
      sentDone2();
    }
  });
  bar.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("#gzpz")) {
      e.preventDefault();
      pauseBox();
      return;
    }
    if (e.target.id === "gzsend" && !e.target.closest("#gzsq")) {
      beacon2(e.target.href);
      autoSave(true);
      L.sent = 1;
      setTimeout(() => {
        upd2();
        award2("sent", 20, "багшид илгээлээ");
        setNext();
        const c = document.createElement("div");
        c.id = "gzcel";
        c.innerHTML = `<div class="b"><div class="i">📨</div><h3>Багшид илгээгдлээ!</h3><p>Таны ажил багшид бүртгэгдлээ ✓</p><a class="go" href="${NEXT}" style="display:inline-block;background:#1b7a8c;color:#fff;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:800">Дараагийн хичээл рүү →</a><br><button style="margin-top:10px">Энэ хичээлд үлдэх</button></div>`;
        document.body.appendChild(c);
        c.querySelector("button").onclick = () => c.remove();
      }, 50);
    }
  });
  const liveOk = () => {
    try { return !!lid && sessionStorage.getItem("gz-live-ok-" + lid) === "1"; } catch (_) { return false; }
  };
  const LVN = { start: "Эхлэх", slides: "Слайд", learn: "Судлах", match: "Тааруулах", quiz: "Сорил", gzopt: "⭐ Нэмэлт", end: "Дүгнэлт" };
  let lvLast = "";
  const fsBase = () => "https://firestore.googleapis.com/v1/projects/" + ((window.GZFB_CONFIG || {}).projectId || "") + "/databases/(default)/documents";
  let lvCur = null, pgLast = "", pgAt = 0;
  const progPut = () => __async(null, null, function* () {
    try {
      if (!ME || OTHER || !lvCur || !lvCur.on || !window.GZFB || !GZFB.state || !GZFB.state.sid || !GZFB.state.user) return;
      let sec = "";
      try { sec = typeof curSec === "function" ? curSec() : ""; } catch (_) {}
      const o = { cls: ME.cls, no: ME.no, name: ME.name || "", lid, title: (document.querySelector("header h1") || {}).textContent || lid, sec, pct: L.pct || 0, seen: (L.seen || []).length, ex: Object.keys(L.ex || {}).filter((k) => L.ex[k]), sk: L.sk || {}, wt: L.wt || {}, idle: Math.round((Date.now() - (typeof lastAct === "number" ? lastAct : Date.now())) / 1e3), lv: L.lv || 0 };
      const js = JSON.stringify(o);
      if (js === pgLast && Date.now() - pgAt < 6e4) return;
      pgLast = js; pgAt = Date.now();
      const tk = yield GZFB.state.user.getIdToken();
      yield fetch(fsBase() + "/prog/" + encodeURIComponent(GZFB.state.sid), { method: "PATCH", headers: { Authorization: "Bearer " + tk, "Content-Type": "application/json" }, body: JSON.stringify({ fields: { cls: { stringValue: ME.cls }, t: { integerValue: String(Date.now()) }, j: { stringValue: js.slice(0, 9e3) } } }) });
    } catch (_) {}
  });
  setInterval(() => { progPut(); }, 2e4);
  const showEx = (d) => {
    const old = document.getElementById("gzlvx");
    if (old) old.remove();
    if (!d || !d.on || !d.show) return;
    const x = document.createElement("div");
    x.id = "gzlvx";
    x.style.cssText = "position:fixed;inset:0;z-index:9400;background:rgba(14,40,60,.72);display:flex;align-items:center;justify-content:center;padding:18px";
    const it = (d.show.items || []).map((r) => `<div style="margin:8px 0;padding:10px 12px;border-radius:10px;background:#f3f8fa"><b style="color:#1b7a8c">${esc2(r[0])}</b><div style="margin-top:4px;white-space:pre-wrap">${esc2(r[1])}</div></div>`).join("");
    x.innerHTML = `<div style="background:#fff;max-width:720px;width:100%;max-height:86vh;overflow:auto;border-radius:18px;padding:18px 20px;font:16px/1.5 system-ui,sans-serif;color:#17324a;box-shadow:0 16px 48px rgba(0,0,0,.35)"><div style="font:800 20px system-ui,sans-serif;margin-bottom:6px">⭐ ${esc2(d.show.title || "Жишээ ажил")}</div><div style="color:#5b7180;font-size:14px;margin-bottom:8px">Багш жишээ болгон үзүүлж байна. Анхааралтай хараарай.</div>${it}</div>`;
    document.body.appendChild(x);
  };
  const liveApply = (d) => {
    lvCur = d;
    try { showEx(d); } catch (_) {}
    if (d && d.on) setTimeout(() => { progPut(); }, 1500);
    ["gzlvb", "gzlvp"].forEach((x) => { const e = document.getElementById(x); if (e) e.remove(); });
    window.__gzStay = !!(d && d.on && d.mode !== "free" && d.lid === lid);
    clearTimeout(window.__gzBack);
    $$("main section[id]").forEach((x) => { x.inert = false; x.style.opacity = ""; x.style.filter = ""; });
    if (!d || !d.on) { lvLast = ""; return; }
    const ban = (html, bg) => {
      const b = document.createElement("div");
      b.id = "gzlvb";
      b.style.cssText = `position:sticky;top:0;z-index:175;background:${bg};color:#fff;font:700 16px system-ui,sans-serif;padding:10px 14px;text-align:center`;
      b.innerHTML = html;
      document.body.insertBefore(b, document.body.firstChild);
    };
    if (d.pause) {
      const p = document.createElement("div");
      p.id = "gzlvp";
      p.style.cssText = "position:fixed;inset:0;z-index:9500;background:#0e4a6b;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font:800 34px/1.4 system-ui,sans-serif;padding:24px";
      p.innerHTML = '<div><div style="font-size:80px">👀</div>Багш руу хараарай<div style="font:400 18px system-ui,sans-serif;margin-top:8px">Багш тайлбарлаж байна. Удахгүй үргэлжилнэ.</div></div>';
      document.body.appendChild(p);
    }
    if (d.lid !== lid) {
      let t2 = d.lid;
      const oly = /^o_/.test(d.lid), lurl = oly ? "../olymp.html#" + d.lid + (d.sec ? "/" + d.sec : "") : "../l/" + d.lid + ".html";
      if (oly) t2 = "🏅 Олимпиадын бэлтгэл";
      else try { t2 = "№" + d.lid.split("_")[1] + " · " + GZ.title(d.lid); } catch (_) {}
      ban(`👩‍🏫 Багш одоо «${esc2(t2)}» хичээлийг удирдаж байна → <a id="gzlvgo" href="${esc2(lurl)}" style="color:#ffd84a">Нэгдэх</a>`, "#1b7a8c");
      const a = document.getElementById("gzlvgo");
      if (a) a.onclick = () => { try { sessionStorage.setItem("gz-live-ok-" + d.lid, "1"); } catch (_) {} };
      if (d.mode !== "free") {
        const b = document.getElementById("gzlvb");
        if (b) b.insertAdjacentHTML("beforeend", ' <span id="gzlvcd">· нээж байна…</span>');
        try { sessionStorage.setItem("gz-live-ok-" + d.lid, "1"); } catch (_) {}
        window.__gzBack = setTimeout(() => { window.__gzStay = false; location.replace(lurl); }, 1000);
      }
      return;
    }
    try { sessionStorage.setItem("gz-live-ok-" + lid, "1"); } catch (_) {}
    if (document.getElementById("gzlock") && !sessionStorage.getItem("gz-live-rl-" + lid)) {
      try { sessionStorage.setItem("gz-live-rl-" + lid, "1"); } catch (_) {}
      location.reload();
      return;
    }
    if (d.mode === "free") { ban("👩‍🏫 Багшийн удирдлагатай хичээл · одоо <b>чөлөөтэй</b> ажиллана", "#2e7d32"); return; }
    ban(`👩‍🏫 Багш удирдаж байна · одоо: <b>${esc2(LVN[d.sec] || d.sec)}</b>`, "#1b7a8c");
    const ord = ["start", "slides", "learn", "match", "quiz", "gzopt", "end"], ci = Math.max(0, ord.indexOf(d.sec));
    const opt = document.getElementById("gzopt");
    $$("main section[id]").forEach((x) => {
      const inOpt = opt && opt.contains(x), k = inOpt ? ord.indexOf("gzopt") : ord.indexOf(x.id);
      if (k > ci) { x.inert = true; x.style.opacity = ".3"; x.style.filter = "grayscale(1)"; }
    });
    if (opt) opt.open = ci >= ord.indexOf("gzopt") && d.sec === "gzopt" ? true : opt.open;
    const key = d.lid + "|" + d.sec;
    if (key !== lvLast) {
      lvLast = key;
      const tg = document.getElementById(d.sec);
      if (tg) setTimeout(() => tg.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
  };
  (() => {
    const say = () => {
      let d = document.getElementById("gzstay");
      if (!d) {
        d = document.createElement("div");
        d.id = "gzstay";
        d.style.cssText = "position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:9600;background:#b3261e;color:#fff;font:700 16px system-ui,sans-serif;padding:12px 18px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.25)";
        document.body.appendChild(d);
      }
      d.textContent = "🔒 Багшийн удирдлагатай хичээлийн үеэр хичээлээс гарах боломжгүй.";
      clearTimeout(d._t);
      d._t = setTimeout(() => d.remove(), 2500);
    };
    document.addEventListener("click", (e) => {
      if (!window.__gzStay) return;
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      const h = a.getAttribute("href") || "";
      if (h.startsWith("#") || h.startsWith("javascript:")) return;
      let u;
      try { u = new URL(h, location.href); } catch (_) { return; }
      if (u.origin === location.origin && u.pathname === location.pathname) return;
      if (a.target === "_blank" && u.origin !== location.origin) return;
      e.preventDefault();
      e.stopPropagation();
      say();
    }, true);
    try { history.pushState({ gzStay: 1 }, "", location.href); } catch (_) {}
    addEventListener("popstate", () => {
      if (!window.__gzStay) return;
      try { history.pushState({ gzStay: 1 }, "", location.href); } catch (_) {}
      say();
    });
    addEventListener("beforeunload", (e) => {
      if (!window.__gzStay) return;
      e.preventDefault();
      e.returnValue = "";
    });
  })();
  const gzLive = () => __async(null, null, function* () {
    if (!lid || !window.GZFB || !GZFB.on || !GZFB.watchLive) return;
    const s = yield GZ.cur();
    if (!s || !s.cls || /^[GT]/.test(s.id)) return;
    let n = 0;
    while (!(GZFB.state && GZFB.state.sid) && n++ < 40) yield new Promise((r) => setTimeout(r, 1500));
    if (!(GZFB.state && GZFB.state.sid)) return;
    GZFB.watchLive(s.cls, liveApply);
  });
  try {
    const st0 = document.createElement("style");
    st0.textContent = "@media (pointer:coarse){main nav a{padding:10px 14px!important;font-size:16px!important}main button,main select,main input{min-height:42px}main select{font-size:16px}}";
    document.head.appendChild(st0);
  } catch (_) {}
  setTimeout(() => { gzLive().catch(() => {}); }, 800);
  const lockScr = (h, after) => {
    var _a;
    (_a = document.getElementById("gzlock")) == null ? void 0 : _a.remove();
    const c = document.createElement("div");
    c.id = "gzlock";
    c.style.cssText = "position:fixed;inset:0;z-index:200;background:#0e4a6b;color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font:600 18px/1.5 system-ui,sans-serif;overflow:auto";
    c.innerHTML = `<div style="max-width:520px"><div style="font-size:46px">🔒</div>${h}</div>`;
    document.body.appendChild(c);
    document.body.style.overflow = "hidden";
    bar.style.display = "none";
    if (after) after(c);
  };
  const H = (t) => `<h2 style="margin:8px 0;font-size:24px;color:#fff">${t}</h2>`, Pp = (t) => `<p style="font-weight:400;color:#fff">${t}</p>`;
  const Btn = (href, t) => `<p><a href="${href}" style="display:inline-block;background:#ffd84a;color:#0e4a6b;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:800">${t}</a></p>`;
  const esc2 = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  if (lid && !GZ.isOpen(lid) && !liveOk()) {
    lockScr(H(`Энэ хичээл ${GZ.openStr(lid)}-нд нээгдэнэ`) + Pp("Хичээл бүр танай ангийн хичээлийн хуваарийн дагуу, хичээл эхлэхээс 20 минутын өмнө нээгдэнэ (eclass хуваарь).") + Btn("../index.html", "← Нүүр хуудас"));
  } else {
    draw2();
    GZ.cur().then((s) => __async(null, null, function* () {
      if (!s && lid && GZ.tch && (yield GZ.tch())) s = GZ.tme(lid.slice(1).split("_")[0]);
      if (!s && lid && GZ.gst && GZ.gst()) s = GZ.gme(lid.slice(1).split("_")[0]);
      ME = s;
      if (s && lid && s.g === lid.slice(1).split("_")[0]) {
        P = GZ.prog(s.id);
        L = Object.assign({ seen: [], ex: {} }, P.L[lid] || {});
        if (L.done && L.seen.length < SECS.length) {
          L.seen = [...SECS];
          EX.forEach((e) => L.ex[e[0]] = 1);
          L.sent = 1;
          L.pct = 100;
        }
        if (L.done && !L.xp) L.xp = { seen: 20, hook: 20, case: 30, match: 30, ai: 30, quiz: 30, sent: 20 };
      } else if (s) {
        ME = null;
        OTHER = s;
      }
      if (!s && lid) {
        lockScr(H("Эхлээд нэвтэрнэ үү") + Pp("Хичээлийг өөрийн нэр, кодоороо нэвтэрч үзнэ. Хуваарьт өдөр нь болсон бүх хичээл нээлттэй.") + Btn("../index.html", "Нэвтрэх →"));
        return;
      }
      if (ME && ME.k === "g") setTimeout(() => {
        const b = document.createElement("div");
        b.style.cssText = "position:sticky;top:0;z-index:170;background:#1b6b5a;color:#fff;font:700 14px system-ui,sans-serif;padding:8px 12px;text-align:center";
        b.innerHTML = '👀 Зочны горим · жишээ хичээл · юу ч бүртгэгдэхгүй · <a href="../index.html" style="color:#ffd84a">← Хичээлүүд</a>';
        document.body.insertBefore(b, document.body.firstChild);
      }, 300);
      if (ME && ME.k === "t") setTimeout(() => {
        const b = document.createElement("div");
        b.style.cssText = "position:sticky;top:0;z-index:170;background:#6a1b9a;color:#fff;font:700 14px system-ui,sans-serif;padding:8px 12px;text-align:center";
        b.innerHTML = '👩‍🏫 Туршилт · бүртгэгдэхгүй · санал: ⚠️ · <a href="../index.html" style="color:#ffd84a">← Багш</a>';
        document.body.insertBefore(b, document.body.firstChild);
      }, 300);
      if (ME && ME.k !== "t" && ME.k !== "g" && !GZ.avail(P, lid) && !liveOk()) {
        const nx = GZ.nextL(P, ME.g), sq = GZ.seq(lid);
        lockScr(
          H("Эхлээд өмнөх хичээлээ дуусгана") + Pp(`Хичээлүүд дарааллаараа нээгдэнэ. Одоо үзэх хичээл: <b>${nx ? "№" + nx.split("_")[1] + " · " + esc2(GZ.title(nx)) : "—"}</b>`) + (nx ? Btn("../l/" + nx + ".html", "Тэр хичээл рүү →") : Btn("../index.html", "← Нүүр хуудас")) + `<details style="margin-top:18px;font-weight:400"><summary style="cursor:pointer">Багш нээх</summary><p style="color:#fff">Багшийн кодоор энэ хичээл хүртэлх бүх хичээлийг дарааллаас үл хамааран нээнэ (жишээ нь өөр лаптоп дээр үзсэн бол).</p><input type="password" id="gztc" placeholder="Багшийн код" autocomplete="off" style="padding:10px;border-radius:8px;border:0;font-size:16px"> <button id="gztb" style="padding:10px 14px;border-radius:8px;border:0;font-weight:700">Нээх</button><p id="gztm" style="color:#fff"></p></details>`,
          (c) => {
            c.querySelector("#gztb").onclick = () => __async(null, null, function* () {
              const m = c.querySelector("#gztm");
              m.textContent = "Шалгаж байна…";
              if (yield GZ.teacher(c.querySelector("#gztc").value)) {
                P.S = P.S || {};
                P.S[sq.g] = Math.max(P.S[sq.g] || 0, sq.n);
                GZ.save(ME.id, P);
                c.remove();
                document.body.style.overflow = "";
                bar.style.display = "";
                LC = yield GZ.lcode(ME.id, lid);
                draw2();
                look2();
              } else m.textContent = "Код буруу.";
            });
          }
        );
        return;
      }
      if (ME) LC = yield GZ.lcode(ME.id, lid);
      setNext();
      draw2();
      if (!OTHER) toolsBtn2();
      resumeBar2();
      look2();
      hwCard2();
      fbCard2();
      document.dispatchEvent(new CustomEvent("gzdone", { detail: { keys: Object.keys(L.ex || {}).filter((k) => L.ex[k]).concat(Object.keys(L.xp || {})) } }));
    })).catch(() => {
      draw2();
      look2();
    });
  }
}
