(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var hasGsap = typeof window.gsap !== "undefined";
  if (hasGsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }
  if (!hasGsap) {
    document.body.classList.add("no-gsap");
  }

  /* ---------- Toast Notification ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 3400);
  }

  /* ---------- Light / Dark Theme Toggle ---------- */
  var themeToggle = document.getElementById("themeToggle");
  var themeIcon = document.getElementById("themeIcon");
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("re4-theme", theme); } catch (e) {}
    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
  }
  (function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("re4-theme"); } catch (e) {}
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  })();
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var curTheme = document.documentElement.getAttribute("data-theme");
      var nextTheme = curTheme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      toast(nextTheme === "dark" ? "Switched to Midnight Obsidian theme" : "Switched to Warm Ivory theme");
    });
  }

  /* ---------- Smooth Scroll (Lenis) ---------- */
  var lenis = null;
  if (!reduced && typeof window.Lenis !== "undefined" && hasGsap) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function scrollToTarget(el) {
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  }

  document.querySelectorAll("section[id], .hwrap").forEach(function (s) {
    s.style.scrollMarginTop = "64px";
  });

  /* ---------- Navigation & Responsive Drawer ---------- */
  var nav = document.getElementById("topnav");
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  var navBackdrop = document.getElementById("navBackdrop");

  function setMenuOpen(isOpen) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    if (mobileMenu) mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    if (navBackdrop) navBackdrop.classList.toggle("open", isOpen);
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("open"));
    });
  }
  if (navBackdrop) {
    navBackdrop.addEventListener("click", function () {
      setMenuOpen(false);
    });
  }
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860 && nav && nav.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenuOpen(false);
      closeAllModals();
    }
  });

  function onScrollNav() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      setMenuOpen(false);
      scrollToTarget(target);
    });
  });

  /* ---------- Split Editorial Headline ---------- */
  document.querySelectorAll("[data-split]").forEach(function (el) {
    var nodes = Array.prototype.slice.call(el.childNodes);
    var frag = document.createDocumentFragment();
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/\s+/).filter(Boolean).forEach(function (w) {
          var mask = document.createElement("span");
          mask.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em";
          var inner = document.createElement("span");
          inner.className = "wi";
          inner.style.display = "inline-block";
          inner.textContent = w;
          mask.appendChild(inner);
          frag.appendChild(mask);
          frag.appendChild(document.createTextNode(" "));
        });
      } else if (node.nodeType === 1) {
        var mask2 = document.createElement("span");
        mask2.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.16em;margin-bottom:-.16em";
        var inner2 = document.createElement("span");
        inner2.className = "wi";
        inner2.style.display = "inline-block";
        inner2.appendChild(node.cloneNode(true));
        mask2.appendChild(inner2);
        frag.appendChild(mask2);
        frag.appendChild(document.createTextNode(" "));
      }
    });
    el.innerHTML = "";
    el.appendChild(frag);
  });

  /* ---------- Hero Showcase Slider ---------- */
  var SLIDES = [
    {
      glow: "#f5a65b",
      align: "center",
      eyebrow: "Sky Residences • 68th Floor",
      titleClass: "h-clouds",
      title: "Above<br />the Clouds",
      sub: "Elevated far beyond the city clamor — where every morning opens into panoramic cloudline serenity.",
      cta1: ["Explore Collection", "#collection"],
      cta2: ["Discover Sky Living", "#clouds"],
      cards: {
        BR: { img: "images/penthouse-sky-living.jpg", t: "Crown Sky Penthouse", s: "4,600 sq.ft • $1.85M", propId: "2" }
      }
    },
    {
      glow: "#f06ba8",
      align: "center",
      eyebrow: "Private Villas • Lush Gardens",
      titleClass: "h-getaway",
      title: 'Book Your <span class="script">Perfect Getaway</span>',
      sub: "Step directly from your glass living salon onto private emerald lawns and heated saltwater pools.",
      cta1: ["View Private Villas", "#getaway"],
      cta2: ["Schedule Tour", "#visit"],
      cards: {
        BL: { img: "images/villa-white-pool-lawn.jpg", t: "Garden Pool Villa", s: "Private Lawn • $1.15M", propId: "1" },
        BR: { img: "images/villa-tropical-lounge.jpg", t: "Sanctuary Courtyard", s: "Bali Inspired • 6,400 sq.ft", propId: "1" }
      }
    },
    {
      glow: "#e9a13b",
      align: "center",
      eyebrow: "International Portfolio",
      titleClass: "h-dubai",
      title: 'The leading <span class="pink">luxury</span> property portal in <span class="pink">Dubai</span>',
      sub: "From Palm Jumeirah crescents to Marina berths — verified architectural addresses eligible for Golden Visa.",
      cta1: ["Dubai Collection", "#dubai"],
      cta2: ["Speak With Desk", "#visit"],
      cards: {
        TR: { t: "From $780K", s: "Dubai Waterfront • Golden Visa", big: true, propId: "7" }
      }
    },
    {
      glow: "#e8873a",
      align: "left",
      eyebrow: "Biophilic Architecture • Green Living",
      titleClass: "h-nature",
      title: "Where Nature<br />Becomes Home",
      sub: "98% landscaped green corridors, mature native canopies, and solar-powered lakefront trails.",
      cta1: ["Explore Green Homes", "#nature"],
      cta2: ["Book Private Tour", "#visit"],
      cards: {
        BL: { img: "images/city-twilight-apartments.jpg", t: "Nature Edge Residences", s: "350+ Mature Trees • $420K", propId: "4" },
        BR: { t: "98%", s: "Dedicated Open Green Reserve", big: true, propId: "4" }
      }
    }
  ];

  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var bars = Array.prototype.slice.call(document.querySelectorAll(".bar"));
  var glowEl = document.getElementById("stageGlow");
  var curEl = document.getElementById("curSlide");
  var layer = document.getElementById("contentLayer");
  var heroTitle = document.getElementById("heroTitle");
  var heroEyebrow = document.getElementById("heroEyebrow");
  var heroSub = document.getElementById("heroSub");
  var cta1 = document.getElementById("cta1");
  var cta2 = document.getElementById("cta2");
  var fcEls = {
    BL: document.getElementById("fcBL"),
    BR: document.getElementById("fcBR"),
    TR: document.getElementById("fcTR")
  };
  var curSlideIdx = 0;
  var slideTimer = null;
  var SLIDE_MS = 6500;

  function setCard(key, cfg) {
    var el = fcEls[key];
    if (!el) return;
    if (!cfg) {
      el.style.display = "none";
      el.removeAttribute("data-prop-id");
      return;
    }
    el.style.display = "flex";
    if (cfg.propId) el.setAttribute("data-prop-id", cfg.propId);
    var img = el.querySelector("img");
    if (img) {
      if (cfg.img) {
        img.style.display = "";
        if (img.getAttribute("src") !== cfg.img) img.src = cfg.img;
      } else {
        img.style.display = "none";
      }
    }
    var b = el.querySelector("b");
    if (b) {
      b.textContent = cfg.t || "";
      b.classList.toggle("big", !!cfg.big);
    }
    var sp = el.querySelector("span");
    if (sp) sp.textContent = cfg.s || "";
  }

  Object.keys(fcEls).forEach(function (key) {
    var el = fcEls[key];
    if (!el) return;
    el.addEventListener("click", function () {
      var pid = el.getAttribute("data-prop-id");
      if (pid) openPropertyModalById(pid);
    });
  });

  function applySlide(i) {
    var d = SLIDES[i];
    heroEyebrow.textContent = d.eyebrow;
    heroTitle.className = d.titleClass;
    heroTitle.innerHTML = d.title;
    heroSub.textContent = d.sub;
    cta1.textContent = d.cta1[0];
    cta1.setAttribute("href", d.cta1[1]);
    cta2.textContent = d.cta2[0];
    cta2.setAttribute("href", d.cta2[1]);
    layer.classList.toggle("left", d.align === "left");
    setCard("BL", d.cards && d.cards.BL);
    setCard("BR", d.cards && d.cards.BR);
    setCard("TR", d.cards && d.cards.TR);
    if (glowEl) glowEl.style.background = d.glow;
  }

  function goToSlide(n, user) {
    var target = (n + slides.length) % slides.length;
    if (target === curSlideIdx) {
      if (user) restartAuto();
      return;
    }
    var oldSlide = slides[curSlideIdx];
    curSlideIdx = target;
    var newSlide = slides[curSlideIdx];

    function swap() {
      oldSlide.classList.remove("active");
      newSlide.classList.add("active");
      bars.forEach(function (b, idx) { b.classList.toggle("on", idx === curSlideIdx); });
      if (curEl) curEl.textContent = ("0" + (curSlideIdx + 1)).slice(-2);
      applySlide(curSlideIdx);
      restartAuto();
    }

    if (hasGsap && !reduced) {
      var items = layer.querySelectorAll("[data-canim]");
      gsap.killTweensOf(items);
      gsap.killTweensOf(".float-card");
      gsap.to(items, {
        y: -18,
        opacity: 0,
        duration: 0.28,
        stagger: 0.04,
        ease: "power2.in",
        onComplete: function () {
          swap();
          gsap.fromTo(items, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, ease: "power3.out" });
          gsap.fromTo(".float-card", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.1, ease: "power3.out", clearProps: "opacity,transform" });
        }
      });
    } else {
      swap();
    }
  }

  function restartAuto() {
    clearTimeout(slideTimer);
    bars.forEach(function (b, i) {
      if (i === curSlideIdx) {
        b.classList.remove("on");
        void b.offsetWidth;
        b.classList.add("on");
      }
    });
    if (!reduced) {
      slideTimer = setTimeout(function () { goToSlide(curSlideIdx + 1); }, SLIDE_MS);
    }
  }

  document.getElementById("nextBtn").addEventListener("click", function () { goToSlide(curSlideIdx + 1, true); });
  document.getElementById("prevBtn").addEventListener("click", function () { goToSlide(curSlideIdx - 1, true); });
  bars.forEach(function (b) {
    b.addEventListener("click", function () {
      goToSlide(parseInt(b.getAttribute("data-go"), 10), true);
    });
  });

  var stageEl = document.getElementById("stage");
  stageEl.addEventListener("pointerenter", function () { clearTimeout(slideTimer); });
  stageEl.addEventListener("pointerleave", restartAuto);
  var touchX = null;
  stageEl.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  stageEl.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) goToSlide(curSlideIdx + (dx < 0 ? 1 : -1), true);
    touchX = null;
  }, { passive: true });
  applySlide(0);

  /* ---------- Preloader + Intro ---------- */
  var loader = document.getElementById("loader");
  function intro() {
    if (hasGsap && !reduced) {
      gsap.fromTo(".hero-top .wi", { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "power4.out" });
      gsap.fromTo(".hero-tags span", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, delay: 0.3, ease: "power3.out" });
      gsap.fromTo(".stage", { y: 48, opacity: 0, scale: 0.985 }, { y: 0, opacity: 1, scale: 1, duration: 1, delay: 0.2, ease: "power3.out" });
      gsap.fromTo(".searchbar", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, delay: 0.55, ease: "power3.out" });
      gsap.fromTo(layer.querySelectorAll("[data-canim]"), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.09, ease: "power3.out", delay: 0.12 });
      gsap.fromTo(".float-card", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, delay: 0.48, ease: "power3.out", clearProps: "opacity,transform" });
    }
    restartAuto();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  var loaderIv = null;
  var loaderFailSafe = null;
  function hideLoader() {
    if (!loader || loader.dataset.done) return;
    loader.dataset.done = "1";
    clearInterval(loaderIv);
    clearTimeout(loaderFailSafe);
    if (hasGsap && !reduced) {
      gsap.timeline()
        .to("#loader .l-in", { y: -24, opacity: 0, duration: 0.35, ease: "power2.in" })
        .to(loader, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, "-=0.05")
        .set(loader, { display: "none" })
        .add(intro, "-=0.45");
    } else {
      loader.style.display = "none";
      intro();
    }
  }

  var skipLoaderBtn = document.getElementById("skipLoaderBtn");
  if (skipLoaderBtn) skipLoaderBtn.addEventListener("click", hideLoader);

  (function runLoader() {
    var num = document.getElementById("loadNum");
    var fill = document.getElementById("loadFill");
    var v = 0;
    loaderIv = setInterval(function () {
      v = Math.min(100, v + 22 + Math.random() * 18);
      if (num) num.textContent = Math.floor(v);
      if (fill) fill.style.width = v + "%";
      if (v >= 100) {
        clearInterval(loaderIv);
        setTimeout(hideLoader, 140);
      }
    }, 85);
    loaderFailSafe = setTimeout(hideLoader, 1600);
  })();

  /* ---------- Collection Filtering, Search & Shortlist ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll("#propGrid .card"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var resultCountEl = document.getElementById("resultCount");
  var emptyStateEl = document.getElementById("emptyState");
  var savedCountEl = document.getElementById("savedCount");
  var chipSavedNumEl = document.getElementById("chipSavedNum");

  var savedIds = [];
  try {
    var stored = localStorage.getItem("re4-saved");
    if (stored) savedIds = JSON.parse(stored);
  } catch (e) {}

  function syncSavedUI() {
    var n = savedIds.length;
    if (savedCountEl) savedCountEl.textContent = n;
    if (chipSavedNumEl) chipSavedNumEl.textContent = n;
    cards.forEach(function (card) {
      var id = card.getAttribute("data-id");
      var favBtn = card.querySelector(".fav");
      if (!favBtn) return;
      var loved = savedIds.indexOf(id) !== -1;
      favBtn.classList.toggle("loved", loved);
      favBtn.innerHTML = loved ? '<i class="bi bi-heart-fill"></i>' : '<i class="bi bi-heart"></i>';
    });
  }

  function toggleSaved(id) {
    var idx = savedIds.indexOf(id);
    if (idx === -1) {
      savedIds.push(id);
      toast("Added residence to your private shortlist");
    } else {
      savedIds.splice(idx, 1);
      toast("Removed residence from shortlist");
    }
    try { localStorage.setItem("re4-saved", JSON.stringify(savedIds)); } catch (e) {}
    syncSavedUI();
  }

  function filterCollection(opts, silent) {
    var type = opts.type || "all";
    var area = opts.area || "all";
    var budget = opts.budget || "all";
    var chipKey = opts.chip || type;

    chips.forEach(function (c) {
      c.classList.toggle("on", c.getAttribute("data-filter") === chipKey);
    });

    var shown = 0;
    cards.forEach(function (card) {
      var cType = card.getAttribute("data-type");
      var cArea = card.getAttribute("data-area");
      var cPrice = parseInt(card.getAttribute("data-price"), 10) || 0;
      var cId = card.getAttribute("data-id");

      var match = true;
      if (chipKey === "dubai") {
        match = cArea === "dubai";
      } else if (chipKey === "saved") {
        match = savedIds.indexOf(cId) !== -1;
      } else {
        if (type !== "all" && cType !== type) match = false;
        if (area !== "all" && cArea !== area) match = false;
        if (budget === "under500" && cPrice >= 500000) match = false;
        if (budget === "500to1200" && (cPrice < 500000 || cPrice > 1200000)) match = false;
        if (budget === "over1200" && cPrice <= 1200000) match = false;
      }

      card.style.display = match ? "" : "none";
      if (match) {
        shown++;
        if (hasGsap && !reduced) {
          gsap.fromTo(card, { opacity: 0, y: 24, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out", delay: Math.min(shown, 6) * 0.04, clearProps: "transform" });
        }
      }
    });

    if (resultCountEl) resultCountEl.textContent = "Showing " + shown + " of " + cards.length + " Residences";
    if (emptyStateEl) emptyStateEl.hidden = shown > 0;
    if (!silent) toast("Displaying " + shown + " matching residence" + (shown === 1 ? "" : "s"));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    return shown;
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-filter");
      document.getElementById("qArea").value = "all";
      document.getElementById("qBudget").value = "all";
      document.getElementById("qType").value = (f === "villa" || f === "apartment" || f === "penthouse") ? f : "all";
      filterCollection({ type: document.getElementById("qType").value, area: "all", budget: "all", chip: f });
    });
  });

  document.getElementById("searchBar").addEventListener("submit", function (e) {
    e.preventDefault();
    var area = document.getElementById("qArea").value;
    var type = document.getElementById("qType").value;
    var budget = document.getElementById("qBudget").value;
    var chipKey = area === "dubai" && type === "all" ? "dubai" : (area === "all" && budget === "all" ? type : "custom");
    filterCollection({ type: type, area: area, budget: budget, chip: chipKey });
    scrollToTarget(document.getElementById("collection"));
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", function () {
    document.getElementById("qArea").value = "all";
    document.getElementById("qType").value = "all";
    document.getElementById("qBudget").value = "all";
    filterCollection({ type: "all", area: "all", budget: "all", chip: "all" });
  });

  var savedNavBtn = document.getElementById("savedNavBtn");
  if (savedNavBtn) {
    savedNavBtn.addEventListener("click", function () {
      filterCollection({ chip: "saved" });
      scrollToTarget(document.getElementById("collection"));
    });
  }

  document.querySelectorAll("[data-jump-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-jump-filter");
      document.getElementById("qArea").value = "all";
      document.getElementById("qBudget").value = "all";
      document.getElementById("qType").value = f;
      filterCollection({ type: f, chip: f });
      scrollToTarget(document.getElementById("collection"));
    });
  });

  cards.forEach(function (card) {
    var id = card.getAttribute("data-id");
    var fav = card.querySelector(".fav");
    if (fav) {
      fav.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleSaved(id);
      });
    }
    var viewBtn = card.querySelector(".view");
    if (viewBtn) {
      viewBtn.addEventListener("click", function () {
        openPropertyModal(card);
      });
    }
  });
  syncSavedUI();

  /* ---------- Interactive Property Dossier Modal ---------- */
  var propModal = document.getElementById("propModal");
  var pmClose = document.getElementById("pmClose");
  var pmDownRange = document.getElementById("pmDownRange");
  var pmDownPct = document.getElementById("pmDownPct");
  var pmMonthly = document.getElementById("pmMonthly");
  var activePropPrice = 1000000;
  var activePropId = "1";
  var activePropTitle = "";

  function updateMortgage() {
    var downPct = parseInt(pmDownRange.value, 10) || 30;
    if (pmDownPct) pmDownPct.textContent = downPct + "%";
    var principal = activePropPrice * (1 - downPct / 100);
    var monthlyRate = 0.055 / 12; // 5.5% annual benchmark
    var n = 20 * 12; // 20 years
    var payment = (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    if (pmMonthly) pmMonthly.textContent = "$" + Math.round(payment).toLocaleString("en-US") + " / mo";
  }
  if (pmDownRange) pmDownRange.addEventListener("input", updateMortgage);

  function openPropertyModalById(id) {
    var card = document.querySelector('#propGrid .card[data-id="' + id + '"]');
    if (card) openPropertyModal(card);
  }

  function openPropertyModal(card) {
    if (!propModal || !card) return;
    activePropId = card.getAttribute("data-id");
    activePropPrice = parseInt(card.getAttribute("data-price"), 10) || 1000000;
    activePropTitle = card.getAttribute("data-title");

    document.getElementById("pmImg").src = card.querySelector("img").getAttribute("src");
    document.getElementById("pmTag").textContent = card.querySelector(".tag").textContent;
    document.getElementById("pmStatus").textContent = card.getAttribute("data-status");
    document.getElementById("pmTitle").textContent = activePropTitle;
    document.getElementById("pmLoc").innerHTML = '<i class="bi bi-geo-alt-fill"></i> ' + card.getAttribute("data-loc");
    document.getElementById("pmDesc").textContent = card.getAttribute("data-desc");

    var priceStr = card.querySelector(".price").firstChild.textContent.trim();
    document.getElementById("pmSpecs").innerHTML =
      '<div class="pm-spec-item"><span>Price</span><b>' + priceStr + '</b></div>' +
      '<div class="pm-spec-item"><span>Area</span><b>' + card.getAttribute("data-sqft") + ' sq.ft</b></div>' +
      '<div class="pm-spec-item"><span>Layout</span><b>' + card.getAttribute("data-beds") + 'B / ' + card.getAttribute("data-baths") + 'Ba</b></div>';

    var pmSaveBtn = document.getElementById("pmSaveBtn");
    var isSaved = savedIds.indexOf(activePropId) !== -1;
    pmSaveBtn.innerHTML = isSaved ? '<i class="bi bi-heart-fill" style="color:var(--pink)"></i> Saved' : '<i class="bi bi-heart"></i> Save';

    updateMortgage();
    propModal.classList.add("open");
    propModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("pmSaveBtn").addEventListener("click", function () {
    toggleSaved(activePropId);
    var isSaved = savedIds.indexOf(activePropId) !== -1;
    this.innerHTML = isSaved ? '<i class="bi bi-heart-fill" style="color:var(--pink)"></i> Saved' : '<i class="bi bi-heart"></i> Save';
  });

  document.getElementById("pmBookBtn").addEventListener("click", function () {
    closeAllModals();
    var sel = document.getElementById("formProject");
    if (sel) {
      Array.prototype.slice.call(sel.options).forEach(function (opt) {
        if (opt.text.toLowerCase().indexOf(activePropTitle.toLowerCase()) !== -1) {
          sel.value = opt.value || opt.text;
        }
      });
    }
    scrollToTarget(document.getElementById("visit"));
    toast("Selected " + activePropTitle + " for your private tour");
  });

  document.querySelectorAll("[data-jump-project]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetProj = btn.getAttribute("data-jump-project");
      var sel = document.getElementById("formProject");
      if (sel) {
        Array.prototype.slice.call(sel.options).forEach(function (opt) {
          if (opt.text.toLowerCase().indexOf("nature edge") !== -1) sel.value = opt.text;
        });
      }
      scrollToTarget(document.getElementById("visit"));
      toast("Booking Eco-Tour: " + targetProj);
    });
  });

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach(function (m) {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
  }
  if (pmClose) pmClose.addEventListener("click", closeAllModals);
  document.querySelectorAll(".modal-backdrop").forEach(function (m) {
    m.addEventListener("click", function (e) {
      if (e.target === m) closeAllModals();
    });
  });

  /* ---------- Auto-Cycling Contrast-Safe Tabs ---------- */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll(".tab-panel"));
  var tabPauseBtn = document.getElementById("tabPauseBtn");
  var tabIdx = 0;
  var tabTween = null;
  var tabPaused = false;
  var fallbackTabTimer = null;

  function updatePauseButton() {
    if (!tabPauseBtn) return;
    tabPauseBtn.setAttribute("aria-pressed", String(tabPaused));
    tabPauseBtn.innerHTML = tabPaused
      ? '<i class="bi bi-play-fill"></i> <span>Auto-Cycle Paused</span>'
      : '<i class="bi bi-pause-fill"></i> <span>Auto-Cycle On</span>';
  }

  function cycleTabs() {
    clearTimeout(fallbackTabTimer);
    if (tabPaused || reduced) return;
    var fill = tabBtns[tabIdx].querySelector(".tf");
    if (hasGsap) {
      gsap.killTweensOf(fill);
      tabTween = gsap.fromTo(fill, { scaleX: 0 }, {
        scaleX: 1,
        duration: 4.8,
        ease: "none",
        onComplete: function () {
          if (!tabPaused) showTab((tabIdx + 1) % tabBtns.length);
        }
      });
    } else {
      fallbackTabTimer = setTimeout(function () {
        if (!tabPaused) showTab((tabIdx + 1) % tabBtns.length);
      }, 4800);
    }
  }

  function showTab(i) {
    tabIdx = i;
    if (tabTween) tabTween.kill();
    tabBtns.forEach(function (b, j) {
      b.classList.toggle("on", j === i);
      b.setAttribute("aria-selected", String(j === i));
      if (hasGsap) gsap.set(b.querySelector(".tf"), { scaleX: 0 });
    });
    tabPanels.forEach(function (p, j) { p.classList.toggle("on", j === i); });
    if (hasGsap && !reduced) {
      gsap.fromTo(tabPanels[i], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" });
    }
    cycleTabs();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  tabBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      tabPaused = true;
      updatePauseButton();
      showTab(parseInt(b.getAttribute("data-tab"), 10));
    });
  });

  if (tabPauseBtn) {
    tabPauseBtn.addEventListener("click", function () {
      tabPaused = !tabPaused;
      updatePauseButton();
      if (tabPaused) {
        if (tabTween) tabTween.pause();
        clearTimeout(fallbackTabTimer);
      } else {
        cycleTabs();
      }
    });
  }

  /* ---------- Interactive Dubai Window & Vista Switcher ---------- */
  var DUBAI_VISTAS = [
    { img: "images/dubai-skyline-water.jpg", label: "Palm Jumeirah • Waterfront Skyline", desk: "Palm Crescent Sky Villa — Dubai" },
    { img: "images/villa-azure-courtyard.jpg", label: "Palm Crescent • Private Pool Deck", desk: "Palm Crescent Sky Villa — Dubai" },
    { img: "images/residence-timber-facade.jpg", label: "Dubai Marina • Evening Waterfront", desk: "Marina Harbor Residences — Dubai" }
  ];
  var winBox = document.getElementById("winBox");
  var winImg = document.getElementById("winImg");
  var winBadge = document.getElementById("winBadge");
  var playBtn = document.getElementById("playBtn");
  var playIcon = document.getElementById("playIcon");
  var tourLabel = document.getElementById("tourLabel");
  var isZoomTour = false;
  var currentDubaiDesk = DUBAI_VISTAS[0].desk;

  document.querySelectorAll(".v-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      document.querySelectorAll(".v-pill").forEach(function (p) { p.classList.remove("on"); });
      pill.classList.add("on");
      var vista = DUBAI_VISTAS[parseInt(pill.getAttribute("data-vista"), 10)] || DUBAI_VISTAS[0];
      currentDubaiDesk = vista.desk;
      if (winImg) winImg.src = vista.img;
      if (winBadge) winBadge.textContent = vista.label;
      if (winBox) winBox.classList.add("open");
    });
  });

  if (playBtn && winBox) {
    playBtn.addEventListener("click", function () {
      isZoomTour = !isZoomTour;
      winBox.classList.add("open");
      winBox.classList.toggle("zoomed", isZoomTour);
      if (playIcon) playIcon.className = isZoomTour ? "bi bi-pause-fill" : "bi bi-play-fill";
      if (tourLabel) tourLabel.textContent = isZoomTour ? "Inspecting Panorama (Active)" : "Launch Panoramic Inspection";
      if (hasGsap && !reduced) {
        gsap.to(".door.l", { rotateY: -110, duration: 1, ease: "power3.inOut" });
        gsap.to(".door.r", { rotateY: 110, duration: 1, ease: "power3.inOut" });
        gsap.to(winImg, { scale: isZoomTour ? 1.0 : 1.15, duration: 1.2, ease: "power2.inOut" });
      }
      toast(isZoomTour ? "Panoramic zoom active — inspecting Dubai vista" : "Inspection paused — choose another vista above");
    });
  }

  var dubaiDeskBtn = document.getElementById("dubaiDeskBtn");
  if (dubaiDeskBtn) {
    dubaiDeskBtn.addEventListener("click", function () {
      var sel = document.getElementById("formProject");
      if (sel) {
        Array.prototype.slice.call(sel.options).forEach(function (opt) {
          if (opt.text.toLowerCase().indexOf("dubai") !== -1) sel.value = opt.text;
        });
      }
      scrollToTarget(document.getElementById("visit"));
      toast("Connected to Dubai International Desk");
    });
  }

  /* ---------- Horizontal Gallery Manual Controls ---------- */
  var hPin = document.getElementById("hPin");
  var hPrevBtn = document.getElementById("hPrevBtn");
  var hNextBtn = document.getElementById("hNextBtn");
  if (hPrevBtn && hNextBtn && hPin) {
    hPrevBtn.addEventListener("click", function () {
      window.scrollBy({ top: -460, behavior: "smooth" });
    });
    hNextBtn.addEventListener("click", function () {
      window.scrollBy({ top: 460, behavior: "smooth" });
    });
  }

  /* ---------- Scroll Animations (GSAP + Fallbacks) ---------- */
  if (hasGsap && window.ScrollTrigger && !reduced) {
    gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.25 } });

    gsap.utils.toArray("[data-reveal]").forEach(function (el) {
      gsap.fromTo(el, { y: 40, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    });

    document.querySelectorAll(".parallax").forEach(function (img) {
      gsap.set(img, { scale: 1.12 });
      gsap.fromTo(img, { yPercent: -4 }, {
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    var mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", function () {
      var track = document.getElementById("hTrack");
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth + 44); };
      var tween = gsap.to(track, {
        x: function () { return -dist(); },
        ease: "none",
        scrollTrigger: {
          trigger: ".hwrap",
          start: "top top",
          end: function () { return "+=" + dist(); },
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });
      return function () {
        gsap.set(track, { x: 0 });
        if (tween.scrollTrigger) tween.scrollTrigger.kill();
        tween.kill();
      };
    });

    gsap.timeline({
      scrollTrigger: {
        trigger: ".window-stage",
        start: "top 80%",
        end: "top 28%",
        scrub: 1
      }
    })
      .fromTo(".door.l", { rotateY: 0 }, { rotateY: -108, ease: "none" }, 0)
      .fromTo(".door.r", { rotateY: 0 }, { rotateY: 108, ease: "none" }, 0)
      .fromTo("#winImg", { scale: 1.38 }, { scale: 1.15, ease: "none" }, 0);

    document.querySelectorAll("[data-count]").forEach(function (el) {
      var end = parseInt(el.getAttribute("data-count"), 10);
      var obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: function () {
          gsap.to(obj, {
            v: end,
            duration: 1.8,
            ease: "power2.out",
            onUpdate: function () { el.textContent = Math.round(obj.v).toLocaleString("en-US"); }
          });
        }
      });
    });

    ScrollTrigger.create({
      trigger: "#getaway",
      start: "top 78%",
      once: true,
      onEnter: function () { cycleTabs(); }
    });
  } else {
    /* Non-GSAP / Reduced-motion graceful fallbacks */
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var end = parseInt(el.getAttribute("data-count"), 10);
        cio.unobserve(el);
        if (reduced) { el.textContent = end.toLocaleString("en-US"); return; }
        var t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / 1600);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(function (el) { cio.observe(el); });

    if (winBox && !reduced) {
      var dio = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { winBox.classList.add("open"); dio.disconnect(); }
        });
      }, { threshold: 0.45 });
      dio.observe(winBox);
    }
    cycleTabs();
  }

  /* ---------- Copy Contact Buttons ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var txt = b.getAttribute("data-copy");
      function done() { toast("Copied to clipboard: " + txt); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, done);
      } else {
        done();
      }
    });
  });

  /* ---------- Dossier Download ---------- */
  var brochureBtn = document.getElementById("brochureBtn");
  if (brochureBtn) {
    brochureBtn.addEventListener("click", function () {
      var lines = [
        "ROYAL ESTATE — 2026 ARCHITECTURAL PORTFOLIO DOSSIER",
        "===================================================",
        "",
        "01. Crown Sky Penthouse        | Gulshan Avenue         | 4,600 sq.ft | $1.85M",
        "02. Villa Noam Sanctuary       | Purbachal              | 6,400 sq.ft | $1.15M",
        "03. Cantilever Twilight House  | Banani Diplomatic Zone | 7,100 sq.ft | $1.65M",
        "04. Nature Edge Residences     | Purbachal Lakeview     | 2,450 sq.ft | $420K",
        "05. Anatolia Horizon Villa     | Marine Drive           | 5,300 sq.ft | $980K",
        "06. Paradiso Terrace Suites    | Banani Road 13         | 3,080 sq.ft | $640K",
        "07. Palm Crescent Sky Villa    | Palm Jumeirah, Dubai   | 5,200 sq.ft | $2.45M",
        "08. Kensington Timber Pavilion | Gulshan 2              | 5,900 sq.ft | $1.40M",
        "09. Marina Harbor Residences   | Dubai Marina, Dubai    | 2,850 sq.ft | $780K",
        "",
        "---------------------------------------------------",
        "Royal Estate Experience Center",
        "Address : D - 408, Housing Estate, Kushtia",
        "Concierge: +880 1552-333272",
        "Email   : info@royaltechbd.com",
        "Web     : https://www.royaltechbd.com/"
      ].join("\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([lines], { type: "text/plain;charset=utf-8" }));
      a.download = "royal-estate-portfolio-2026.txt";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      toast("Downloading Royal Estate 2026 Dossier...");
    });
  }

  /* ---------- Private Viewing Booking -> .ics + Modal ---------- */
  var dateInput = document.querySelector('#bookForm input[name="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  var confirmModal = document.getElementById("confirmModal");
  var cmClose = document.getElementById("cmClose");
  if (cmClose) cmClose.addEventListener("click", closeAllModals);

  document.getElementById("bookForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(this);
    var name = (f.get("name") || "").toString().trim();
    var phone = (f.get("phone") || "").toString().trim();
    var email = (f.get("email") || "").toString().trim();
    var project = (f.get("project") || "").toString();
    var date = (f.get("date") || "").toString();
    var time = (f.get("time") || "10:00").toString();
    var chauffeur = f.get("chauffeur") ? "Yes (Chauffeur Transfer Requested)" : "Self Arrival";

    if (!name || !phone || !date) {
      toast("Please fill in your name, phone number, and preferred date.");
      return;
    }

    var start = new Date(date + "T" + time + ":00");
    var end = new Date(start.getTime() + 60 * 60 * 1000);
    function pad(n) { return String(n).padStart(2, "0"); }
    function fmt(d) {
      return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
    }

    var ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Royal Estate//Private Viewing//EN",
      "BEGIN:VEVENT",
      "UID:" + Date.now() + "@royal-estate",
      "DTSTAMP:" + fmt(new Date()),
      "DTSTART:" + fmt(start),
      "DTEND:" + fmt(end),
      "SUMMARY:Royal Estate Private Viewing — " + project,
      "DESCRIPTION:Guest: " + name + " (" + phone + " / " + email + ")\\nResidence: " + project + "\\nTransfer: " + chauffeur,
      "LOCATION:Royal Estate Experience Center\\, D - 408\\, Housing Estate\\, Kushtia",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "royal-estate-viewing.ics";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);

    var cmMsg = document.getElementById("cmMsg");
    if (cmMsg) {
      cmMsg.textContent = "Thank you, " + name + ". Your viewing pass for " + project + " (" + date + " at " + time + ") has been downloaded (.ics). Our senior advisor will reach out at " + phone + ".";
    }
    if (confirmModal) {
      confirmModal.classList.add("open");
      confirmModal.setAttribute("aria-hidden", "false");
    }
    this.reset();
  });

  /* ---------- Cursor Glow + Magnetic + 3D Card Tilt (Desktop) ---------- */
  if (finePointer && hasGsap && !reduced) {
    var glow = document.getElementById("glow");
    if (glow) {
      var gx = gsap.quickTo(glow, "x", { duration: 0.7, ease: "power3" });
      var gy = gsap.quickTo(glow, "y", { duration: 0.7, ease: "power3" });
      window.addEventListener("pointermove", function (e) {
        gsap.to(glow, { opacity: 1, duration: 0.5 });
        gx(e.clientX);
        gy(e.clientY);
      }, { passive: true });
    }

    document.querySelectorAll(".magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.24,
          y: (e.clientY - r.top - r.height / 2) * 0.28,
          duration: 0.35,
          ease: "power3.out"
        });
      });
      el.addEventListener("mouseleave", function () {
        gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.4)" });
      });
    });

    cards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -4.5;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
        gsap.to(card, { rotateX: rx, rotateY: ry, transformPerspective: 800, duration: 0.45, ease: "power2.out" });
      });
      card.addEventListener("mouseleave", function () {
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.65, ease: "power3.out" });
      });
    });
  }
})();
