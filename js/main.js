(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var S = window.SITE || {};
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function val(k) { return typeof S[k] === "string" ? S[k].trim() : ""; }

  /* ---------- 1. Dados editáveis (js/config.js) ---------- */
  $$("[data-cfg-wrap]").forEach(function (el) {
    if (!val(el.getAttribute("data-cfg-wrap"))) el.hidden = true;
    if (!val(el.getAttribute("data-cfg-wrap"))) el.style.display = "none";
  });
  $$("[data-cfg]").forEach(function (el) {
    var v = val(el.getAttribute("data-cfg"));
    if (v) el.textContent = v;
    else if (el.hasAttribute("data-empty")) el.textContent = el.getAttribute("data-empty");
  });
  var addr = val("endereco");
  if (addr) {
    $$("[data-addr]").forEach(function (el) {
      var map = val("mapa");
      if (map) {
        var a = document.createElement("a");
        a.href = map; a.target = "_blank"; a.rel = "noopener"; a.textContent = addr;
        el.textContent = ""; el.appendChild(a);
      } else el.textContent = addr;
    });
    $$("[data-addr-long]").forEach(function (el) { el.textContent = addr + ". Atendimento com hora marcada."; });
  }
  if (val("instagram")) $$("[data-ig]").forEach(function (a) { a.href = "https://instagram.com/" + val("instagram"); });
  var y = $("#ano"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- 2. WhatsApp ---------- */
  function waUrl(msg) {
    return "https://wa.me/" + (val("whatsapp") || "5545999975069") + "?text=" + encodeURIComponent(msg);
  }
  function openWa(msg) {
    var w = null;
    try { w = window.open(waUrl(msg), "_blank", "noopener"); } catch (e) { w = null; }
    if (!w) location.href = waUrl(msg);
  }
  $$("[data-wa]").forEach(function (a) {
    a.href = waUrl(a.getAttribute("data-wa"));
    a.target = "_blank"; a.rel = "noopener";
  });
  $$("[data-want]").forEach(function (b) {
    b.addEventListener("click", function () {
      var s = b.getAttribute("data-want");
      var msg = s === "Não sei qual"
        ? "Olá, Luciana! Vim pelo site. Ainda não sei qual massagem é melhor pra mim. Posso te contar o que estou sentindo?"
        : "Olá, Luciana! Vim pelo site e quero agendar: " + s + ".";
      openWa(msg);
    });
  });
  $$("[data-plan-btn]").forEach(function (b) {
    b.addEventListener("click", function () {
      openWa("Olá, Luciana! Vim pelo site e tenho interesse no(a): " + b.getAttribute("data-plan-btn") + ".");
    });
  });

  /* ---------- 3. Filtro do catálogo ---------- */
  var filters = $$(".filter");
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      var k = f.getAttribute("data-f");
      filters.forEach(function (x) { var on = x === f; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); });
      $$(".item").forEach(function (it) {
        var tags = (it.getAttribute("data-tags") || "").split(" ");
        it.classList.toggle("is-off", k !== "all" && tags.indexOf(k) < 0);
      });
    });
  });

  /* ---------- 4. Formulário → WhatsApp ---------- */
  var form = $("#form");
  if (form) {
    var nome = $("#f-nome"), obs = $("#f-obs"), err = $("#e-nome"), pv = $("#preview");
    var build = function () {
      var fd = new FormData(form);
      var n = (fd.get("nome") || "").toString().trim();
      var o = (fd.get("obs") || "").toString().trim();
      var serv = fd.get("serv"), plan = fd.get("plan"), per = fd.get("per");
      var m = "Olá, Luciana! " + (n ? "Sou " + n + ". " : "") + "Vim pelo site e quero agendar.\n" +
        "• Massagem: " + (serv === "Não sei qual" ? "ainda não sei, quero sua indicação" : serv) + "\n" +
        "• " + plan + "\n" +
        "• Melhor período: " + per;
      if (o) m += "\n• O que sinto: " + o;
      return m;
    };
    var refresh = function () { pv.textContent = build(); };
    form.addEventListener("input", refresh);
    form.addEventListener("change", refresh);
    refresh();
    nome.addEventListener("input", function () {
      if (nome.value.trim()) { nome.removeAttribute("aria-invalid"); err.textContent = ""; }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!nome.value.trim()) {
        nome.setAttribute("aria-invalid", "true");
        nome.setAttribute("aria-describedby", "e-nome");
        err.textContent = "Me diz seu nome para eu saber com quem estou falando.";
        nome.focus();
        return;
      }
      openWa(build());
    });
  }

  /* ---------- 5. Header, dock e menu ativo ---------- */
  var top = $("#top"), dock = $("#dock"), hero = $(".hero"), book = $("#agendar");
  var ticking = false;
  var onScroll = function () {
    var yy = window.scrollY || 0;
    top.classList.toggle("is-scrolled", yy > 10);
    if (dock) {
      var heroEnd = hero ? hero.offsetHeight * .7 : 400;
      var r = book ? book.getBoundingClientRect() : null;
      var inBook = r && r.top < innerHeight && r.bottom > 0;
      dock.classList.toggle("is-on", yy > heroEnd && !inBook);
    }
    if (!reduce) {
      $$("[data-parallax]").forEach(function (el) {
        var t = el.tagName === "IMG" ? el : el.querySelector("img");
        var rr = el.getBoundingClientRect();
        if (rr.bottom < 0 || rr.top > innerHeight) return;
        var k = parseFloat(el.getAttribute("data-parallax")) || .05;
        var off = (rr.top + rr.height / 2 - innerHeight / 2) * -k;
        t.style.setProperty("--py", off.toFixed(1) + "px");
      });
    }
    ticking = false;
  };
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  var links = $$(".nav a");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle("is-on", l.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (l) { var s = $(l.getAttribute("href")); if (s) spy.observe(s); });

    /* ---------- 6. Reveal ---------- */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    $$(".reveal").forEach(function (el) {
      var sib = el.parentElement ? $$(":scope > .reveal", el.parentElement) : [];
      var i = sib.indexOf(el);
      if (i > 0) el.style.setProperty("--rd", Math.min(i * .07, .42) + "s");
      io.observe(el);
    });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 7. Nome digitando no vale-presente ---------- */
  var ty = $(".typing");
  if (ty && !reduce) {
    var names = (ty.getAttribute("data-names") || "").split("|"), ni = 0, ci = names[0].length, del = true;
    var step = function () {
      var w = names[ni];
      if (del) { ci--; if (ci <= 0) { del = false; ni = (ni + 1) % names.length; } }
      else { ci++; if (ci >= names[ni].length) { del = true; ty.textContent = names[ni]; return setTimeout(step, 1600); } }
      ty.textContent = names[ni].slice(0, Math.max(ci, 0)) || "​";
      setTimeout(step, del ? 70 : 110);
    };
    setTimeout(step, 1800);
  }
})();
