/* Нүүр хуудас: багш хичээл эхлүүлсэн бол мэдэгдэх */
(function () {
  var n = 0;
  var go = function () {
    if (!(window.GZFB && GZFB.on && GZFB.watchLive && typeof GZ !== "undefined")) { if (n++ < 40) setTimeout(go, 1500); return; }
    GZ.cur().then(function (s) {
      if (!s || !s.cls || /^[GT]/.test(s.id)) return;
      var k = 0;
      var w = function () {
        if (!(GZFB.state && GZFB.state.sid)) { if (k++ < 40) setTimeout(w, 1500); return; }
        GZFB.watchLive(s.cls, function (d) {
          var b = document.getElementById("gzlvi");
          if (b) b.remove();
          clearTimeout(window.__gzBack);
          if (!d || !d.on || !d.lid) return;
          var t = d.lid, oly = /^o_/.test(d.lid), url = oly ? "olymp.html#" + d.lid + (d.sec ? "/" + d.sec : "") : "l/" + d.lid + ".html";
          if (oly) t = "🏅 Олимпиадын бэлтгэл";
          else try { t = "№" + d.lid.split("_")[1] + " · " + GZ.title(d.lid); } catch (e) {}
          b = document.createElement("a");
          b.id = "gzlvi";
          b.href = url;
          b.onclick = function () { try { sessionStorage.setItem("gz-live-ok-" + d.lid, "1"); } catch (e) {} };
          b.style.cssText = "position:sticky;top:0;z-index:180;display:block;background:#1b7a8c;color:#fff;font:800 18px system-ui,sans-serif;padding:14px;text-align:center;text-decoration:none";
          b.textContent = "👩‍🏫 Багш «" + t + "» хичээлийг эхлүүлсэн — энд дарж нэгдэнэ үү →";
          document.body.insertBefore(b, document.body.firstChild);
          clearTimeout(window.__gzBack);
          if (d.mode !== "free") {
            b.textContent = "👩‍🏫 Багш «" + t + "» хичээлийг удирдаж байна — нээж байна…";
            try { sessionStorage.setItem("gz-live-ok-" + d.lid, "1"); } catch (e) {}
            window.__gzBack = setTimeout(function () { location.replace(url); }, 1000);
          }
        });
      };
      w();
    });
  };
  setTimeout(go, 1000);
})();
