(function () {
  "use strict";

  /* ─── Helpers ─── */
  var $ = function(sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function(sel, scope) { return Array.from((scope || document).querySelectorAll(sel)); };
  var escHTML = function(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c];
    });
  };
  var fmtPrice = function(n) { return "$" + n.toLocaleString("es-AR"); };
  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  var data = window.__BRAND__ || {};

  /* ─── Nav ─── */
  function initNav() {
    var nav = $(".nav");
    var burger = $(".nav__burger");
    var mobileMenu = $(".nav__mobile");
    if (!nav) return;

    var onScroll = function() {
      nav.classList.toggle("is-solid", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (burger && mobileMenu) {
      burger.addEventListener("click", function() {
        var open = burger.classList.toggle("is-open");
        mobileMenu.classList.toggle("is-open", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
      $$(".nav__mobile a").forEach(function(a) {
        a.addEventListener("click", function() {
          burger.classList.remove("is-open");
          mobileMenu.classList.remove("is-open");
          document.body.style.overflow = "";
        });
      });
    }

    /* Smooth anchor scroll */
    document.addEventListener("click", function(e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth"
      });
    });
  }

  /* ─── Hero parallax ─── */
  function initParallax() {
    var heroBg = $(".hero__bg");
    if (!heroBg) return;
    var ticking = false;
    window.addEventListener("scroll", function() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function() {
        var scrolled = window.scrollY;
        var shift = Math.min(scrolled * 0.25, 120);
        heroBg.style.transform = "translateY(" + shift + "px)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ─── Hero GSAP reveal ─── */
  function initHeroReveal() {
    if (!window.gsap) return;
    var els = $$(".hero__kicker, .hero__title, .hero__sub, .hero__actions");
    if (!els.length) return;
    gsap.fromTo(els, {
      opacity: 0, y: 30
    }, {
      opacity: 1, y: 0,
      duration: 1,
      stagger: 0.15,
      ease: "expo.out",
      delay: 0.25
    });
  }

  /* ─── Scroll reveals (IntersectionObserver) ─── */
  function initReveals() {
    var items = $$(".reveal, .stagger, .reveal-fade");
    if (!items.length) return;

    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -3% 0px" });

    items.forEach(function(el) { io.observe(el); });

    /* Safety net: force-reveal anything still hidden at 6s */
    setTimeout(function() {
      $$(".reveal:not(.is-visible), .stagger:not(.is-visible), .reveal-fade:not(.is-visible)").forEach(function(el) {
        if (el.getBoundingClientRect().top < window.innerHeight + 200) {
          el.classList.add("is-visible");
        }
      });
    }, 6000);
  }

  /* ─── Count-up ─── */
  function initCountUp() {
    var els = $$("[data-count-to]");
    if (!els.length) return;

    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target;
        var target = parseFloat(el.dataset.countTo);
        var isFloat = target % 1 !== 0;
        var duration = 1800;
        var start = performance.now();
        function tick(now) {
          var t = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - t, 3);
          var val = target * eased;
          el.textContent = isFloat ? val.toFixed(1) : Math.round(val).toLocaleString("es-AR");
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString("es-AR");
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.3 });

    els.forEach(function(el) { io.observe(el); });
  }

  /* ─── Mount featured cards (index.html) ─── */
  function mountFeatured() {
    var grid = $("[data-featured]");
    if (!grid || grid.children.length > 0 || !data.featured) return;
    grid.innerHTML = data.featured.map(function(item) {
      return '<article class="card">' +
        '<div class="card__img"><img src="' + escHTML(item.img) + '" alt="' + escHTML(item.name) + '" loading="lazy" decoding="async"></div>' +
        '<div class="card__body">' +
          '<h3 class="card__name">' + escHTML(item.name) + '</h3>' +
          '<p class="card__desc">' + escHTML(item.desc) + '</p>' +
          '<span class="card__price">' + fmtPrice(item.price) + '</span>' +
        '</div>' +
      '</article>';
    }).join("");
  }

  /* ─── Mount sucursales preview (index.html) ─── */
  function mountLocsPreview() {
    var grid = $("[data-locs-preview]");
    if (!grid || grid.children.length > 0 || !data.sucursales) return;
    grid.innerHTML = data.sucursales.map(function(loc) {
      var hoursHtml = loc.horarios.map(function(h) {
        var closed = h.hora === "Cerrado";
        return '<div class="loc-card__hours-row">' +
          '<span class="loc-card__hours-day">' + escHTML(h.dias) + '</span>' +
          '<span class="loc-card__hours-time' + (closed ? ' is-closed' : '') + '">' + escHTML(h.hora) + '</span>' +
        '</div>';
      }).join("");
      return '<div class="loc-card">' +
        '<h3 class="loc-card__barrio">' + escHTML(loc.name) + '</h3>' +
        '<p class="loc-card__address">' + escHTML(loc.address) + '</p>' +
        '<div class="loc-card__hours">' + hoursHtml + '</div>' +
        '<a href="' + escHTML(loc.phoneHref) + '" class="loc-card__phone">' + escHTML(loc.phone) + '</a>' +
      '</div>';
    }).join("");
  }

  /* ─── Mount full menu (menu.html) ─── */
  function mountMenu() {
    var container = $("[data-menu-container]");
    if (!container || container.children.length > 0 || !data.menu) return;
    container.innerHTML = data.menu.map(function(cat) {
      var itemsHtml = cat.items.map(function(item) {
        var tagHtml = item.tag === "promo" ? '<span class="card__tag">Promo</span>' : '';
        return '<article class="card menu-card">' +
          '<div class="card__img">' + tagHtml + '<img src="' + escHTML(item.img) + '" alt="' + escHTML(item.name) + '" loading="lazy" decoding="async"></div>' +
          '<div class="card__body">' +
            '<h3 class="card__name">' + escHTML(item.name) + '</h3>' +
            (item.desc ? '<p class="card__desc">' + escHTML(item.desc) + '</p>' : '<p class="card__desc"></p>') +
            '<span class="card__price">' + fmtPrice(item.price) + '</span>' +
          '</div>' +
        '</article>';
      }).join("");

      return '<section class="menu-cat" data-cat="' + escHTML(cat.id) + '" id="cat-' + escHTML(cat.id) + '">' +
        '<div class="menu-cat__header">' +
          '<span class="menu-cat__emoji">' + escHTML(cat.emoji) + '</span>' +
          '<h2 class="menu-cat__name">' + escHTML(cat.name) + '</h2>' +
        '</div>' +
        '<div class="menu-grid stagger">' + itemsHtml + '</div>' +
      '</section>';
    }).join("");

    /* Trigger reveals for newly inserted elements */
    safe(initReveals, "initReveals-menu");
  }

  /* ─── Mount filter tabs (menu.html) ─── */
  function mountFilterTabs() {
    var bar = $("[data-filter-bar]");
    if (!bar || !data.menu) return;

    var tabs = [{ id: "todos", name: "Todo" }].concat(
      data.menu.map(function(c) { return { id: c.id, name: c.emoji + " " + c.name }; })
    );

    bar.innerHTML = tabs.map(function(t) {
      return '<button class="filter-btn' + (t.id === "todos" ? " is-active" : "") + '" data-filter="' + escHTML(t.id) + '">' +
        escHTML(t.name) +
      '</button>';
    }).join("");

    bar.addEventListener("click", function(e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      var filter = btn.dataset.filter;
      $$(".filter-btn").forEach(function(b) { b.classList.toggle("is-active", b === btn); });
      $$(".menu-cat").forEach(function(cat) {
        var match = filter === "todos" || cat.dataset.cat === filter;
        if (match) {
          delete cat.dataset.hidden;
        } else {
          cat.dataset.hidden = "1";
        }
      });
      /* Scroll to top of menu */
      var menuPage = $(".menu-page");
      if (menuPage) {
        window.scrollTo({ top: menuPage.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
      }
    });
  }

  /* ─── Mount sucursales full (sucursales.html) ─── */
  function mountLocsFull() {
    var container = $("[data-locs-full]");
    if (!container || container.children.length > 0 || !data.sucursales) return;

    /* Get current hour for "open now" badge */
    var now = new Date();
    var dow = now.getDay(); /* 0=Sun, 6=Sat */
    var hour = now.getHours() + now.getMinutes() / 60;

    function isOpenNow(loc) {
      /* Simple heuristic: check if current day + hour is within schedule */
      var schedule = loc.horarios;
      var dayRow;
      if (dow === 0) dayRow = schedule[2]; /* domingo */
      else if (dow === 6) dayRow = schedule[1]; /* sabado */
      else dayRow = schedule[0]; /* lun-vie */
      if (!dayRow || dayRow.hora === "Cerrado") return false;
      var parts = dayRow.hora.split("—");
      if (parts.length < 2) return false;
      var parseTime = function(s) {
        var t = s.trim().split(":"); return parseFloat(t[0]) + (parseFloat(t[1]) || 0) / 60;
      };
      return hour >= parseTime(parts[0]) && hour < parseTime(parts[1]);
    }

    container.innerHTML = data.sucursales.map(function(loc) {
      var open = isOpenNow(loc);
      var hoursHtml = loc.horarios.map(function(h) {
        var closed = h.hora === "Cerrado";
        return '<div class="loc-full__row">' +
          '<span class="loc-full__row-day">' + escHTML(h.dias) + '</span>' +
          '<span class="loc-full__row-time' + (closed ? " is-closed" : "") + '">' + escHTML(h.hora) + '</span>' +
        '</div>';
      }).join("");

      return '<article class="loc-full reveal">' +
        '<div class="loc-full__head">' +
          (open ? '<span class="loc-card__badge">● Abierto ahora</span>' : '') +
          '<h2 class="loc-full__barrio">' + escHTML(loc.name) + '</h2>' +
          '<p class="loc-full__address">' + escHTML(loc.address) + '</p>' +
        '</div>' +
        '<div class="loc-full__divider"></div>' +
        '<div class="loc-full__hours">' +
          '<h4>Horarios</h4>' + hoursHtml +
        '</div>' +
        '<div class="loc-full__divider"></div>' +
        '<div class="loc-full__actions">' +
          '<a href="' + escHTML(loc.phoneHref) + '" class="btn btn--outline">📞 ' + escHTML(loc.phone) + '</a>' +
          '<a href="' + escHTML(loc.mapsUrl) + '" target="_blank" rel="noopener" class="btn btn--outline">🗺 Ver en mapa</a>' +
        '</div>' +
      '</article>';
    }).join("");

    safe(initReveals, "initReveals-locs");
  }

  /* ─── Promos form ─── */
  function initPromoForm() {
    var form = $("[data-promo-form]");
    if (!form) return;
    var successEl = $("[data-form-success]");
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      var emailInput = form.querySelector('input[type="email"]');
      if (!emailInput || !emailInput.value) return;
      /* Animate button */
      var btn = form.querySelector("button[type='submit']");
      if (btn) { btn.textContent = "Enviando…"; btn.disabled = true; }
      /* Simulate or real Formspree submit */
      var formData = new FormData(form);
      var action = form.action || (data.formspree || "");
      if (action && action.indexOf("YOUR_FORM_ID") === -1) {
        fetch(action, {
          method: "POST", body: formData, headers: { "Accept": "application/json" }
        }).then(function(r) {
          if (r.ok) showSuccess();
          else { if (btn) { btn.textContent = "Suscribirme"; btn.disabled = false; } }
        }).catch(function() {
          if (btn) { btn.textContent = "Suscribirme"; btn.disabled = false; }
        });
      } else {
        /* No real endpoint configured — show success anyway */
        setTimeout(showSuccess, 600);
      }
      function showSuccess() {
        form.style.display = "none";
        if (successEl) successEl.classList.add("is-visible");
      }
    });
  }

  /* ─── Boot ─── */
  function boot() {
    safe(mountFeatured,    "mountFeatured");
    safe(mountLocsPreview, "mountLocsPreview");
    safe(mountMenu,        "mountMenu");
    safe(mountFilterTabs,  "mountFilterTabs");
    safe(mountLocsFull,    "mountLocsFull");

    safe(initNav,        "initNav");
    safe(initParallax,   "initParallax");
    safe(initHeroReveal, "initHeroReveal");
    safe(initReveals,    "initReveals");
    safe(initCountUp,    "initCountUp");
    safe(initPromoForm,  "initPromoForm");

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
