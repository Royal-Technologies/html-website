// Mithila Polymer — shared page behaviour.
(function () {
  var header = document.querySelector('header.site-header');

  // Header state and scroll-progress line.
  var onScroll = function () {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      header.style.setProperty('--progress', max > 0 ? Math.min(y / max, 1) : 0);
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // Mobile menu.
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('overflow-hidden', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  // Highlight the nav item for the section in view.
  var spyLinks = document.querySelectorAll('[data-spy]');
  var spyIds = [];
  spyLinks.forEach(function (a) {
    var id = a.getAttribute('data-spy');
    if (spyIds.indexOf(id) === -1 && document.getElementById(id)) spyIds.push(id);
  });
  if (spyIds.length && 'IntersectionObserver' in window) {
    var setActive = function (id) {
      spyLinks.forEach(function (a) {
        var on = a.getAttribute('data-spy') === id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spyIds.forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  // Product category filter + text search (search box is optional).
  var filters = document.querySelectorAll('[data-filter]');
  var search = document.querySelector('[data-product-search]');
  var emptyState = document.querySelector('[data-products-empty]');
  var resultCount = document.querySelector('[data-products-count]');
  var activeCat = 'all';
  var applyProductFilter = function () {
    var q = search ? search.value.trim().toLowerCase() : '';
    var shown = 0;
    document.querySelectorAll('[data-cat]').forEach(function (card) {
      var inCat = activeCat === 'all' || card.getAttribute('data-cat') === activeCat;
      var text = (card.getAttribute('data-keywords') || '') + ' ' + card.textContent;
      var show = inCat && (!q || text.toLowerCase().indexOf(q) !== -1);
      card.classList.toggle('hidden', !show);
      if (show) { card.classList.add('is-visible'); shown++; }
    });
    if (emptyState) emptyState.classList.toggle('hidden', shown !== 0);
    if (resultCount) resultCount.textContent = shown + (shown === 1 ? ' product' : ' products');
  };
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCat = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      applyProductFilter();
    });
  });
  if (search) search.addEventListener('input', applyProductFilter);

  // Quote form: validate, then send to data-endpoint if set, otherwise hand off to the email app.
  document.querySelectorAll('[data-quote-form]').forEach(function (form) {
    var status = form.querySelector('[data-form-status]');
    var showStatus = function (msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.classList.remove('hidden');
      status.classList.toggle('text-green-700', ok);
      status.classList.toggle('text-red-700', !ok);
    };
    var checkField = function (input) {
      var err = document.getElementById(input.getAttribute('aria-describedby') || '');
      var bad = !input.checkValidity();
      input.classList.toggle('is-invalid', bad);
      input.setAttribute('aria-invalid', String(bad));
      if (err) err.classList.toggle('hidden', !bad);
      return !bad;
    };
    form.querySelectorAll('input[aria-describedby]').forEach(function (input) {
      input.addEventListener('blur', function () { if (input.value) checkField(input); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      form.querySelectorAll('input[aria-describedby]').forEach(function (input) {
        if (!checkField(input) && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }
      if (form.elements.website && form.elements.website.value) return; // spam trap

      var data = new FormData(form);
      data.delete('website');
      var endpoint = form.getAttribute('data-endpoint');
      var button = form.querySelector('[type="submit"]');

      if (endpoint) {
        button.disabled = true;
        fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (res) {
            if (!res.ok) throw new Error(res.status);
            form.reset();
            showStatus('Thank you! Our sales team will contact you within one working day.', true);
          })
          .catch(function () {
            showStatus('Sorry, something went wrong. Please call Sales on +88 01332 853650.', false);
          })
          .then(function () { button.disabled = false; });
        return;
      }

      var lines = [];
      data.forEach(function (value, key) {
        if (value) lines.push(key.charAt(0).toUpperCase() + key.slice(1) + ': ' + value);
      });
      var subject = 'Quote request: ' + (data.get('product') || 'Products') + ' (' + data.get('name') + ')';
      window.location.href = 'mailto:' + form.getAttribute('data-mailto') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      showStatus('Your email app should open with the enquiry ready to send. If it doesn\'t, call Sales on +88 01332 853650.', true);
    });
  });

  // "Get a quote" on a product card pre-selects that product in the quote form.
  document.querySelectorAll('[data-quote-product]').forEach(function (link) {
    link.addEventListener('click', function () {
      var select = document.getElementById('q-product');
      if (!select) return;
      var name = link.getAttribute('data-quote-product');
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].text === name) { select.selectedIndex = i; break; }
      }
    });
  });

  // Lightbox: <a href="large.webp" data-lightbox="group" data-caption="…"> wrapping a thumbnail.
  // The page loads small responsive images; the large file is fetched only when one is opened.
  // Without JS (or without <dialog>) the link simply opens the large image.
  (function () {
    var triggers = document.querySelectorAll('a[data-lightbox]');
    if (!triggers.length || typeof HTMLDialogElement === 'undefined') return;

    var icon = function (d) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
    };
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Image viewer');
    dialog.innerHTML =
      '<figure><img alt=""><figcaption aria-live="polite"><span data-lb-caption></span><span data-lb-count></span></figcaption></figure>' +
      '<button type="button" class="lb-btn lb-close" aria-label="Close">' + icon('M6 6l12 12M18 6 6 18') + '</button>' +
      '<button type="button" class="lb-btn lb-full" aria-label="Toggle full screen" hidden>' + icon('M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7') + '</button>' +
      '<button type="button" class="lb-btn lb-prev" aria-label="Previous image">' + icon('m15 18-6-6 6-6') + '</button>' +
      '<button type="button" class="lb-btn lb-next" aria-label="Next image">' + icon('m9 18 6-6-6-6') + '</button>';
    document.body.appendChild(dialog);

    var img = dialog.querySelector('img');
    var caption = dialog.querySelector('[data-lb-caption]');
    var count = dialog.querySelector('[data-lb-count]');
    var prev = dialog.querySelector('.lb-prev');
    var next = dialog.querySelector('.lb-next');
    var fullBtn = dialog.querySelector('.lb-full');
    var items = [], index = 0, opener = null, token = 0;

    var groupItems = function (group) {
      // Only photos currently visible, so the product filter is respected.
      return Array.prototype.filter.call(
        document.querySelectorAll('a[data-lightbox="' + group + '"]'),
        function (a) { return !a.closest('.hidden'); }
      );
    };

    var show = function (i) {
      index = (i + items.length) % items.length;
      var a = items[index];
      var thumb = a.querySelector('img');
      var mine = ++token;
      // Show the thumbnail instantly (blurred), then swap in the large file when it arrives.
      img.alt = thumb ? thumb.alt : '';
      img.src = thumb ? (thumb.currentSrc || thumb.src) : a.href;
      img.classList.add('is-loading');
      var big = new Image();
      big.onload = big.onerror = function () {
        if (mine !== token) return;
        img.src = a.href;
        img.classList.remove('is-loading');
      };
      big.src = a.href;
      caption.textContent = a.getAttribute('data-caption') || (thumb ? thumb.alt : '');
      count.textContent = items.length > 1 ? (index + 1) + ' / ' + items.length : '';
      prev.hidden = next.hidden = items.length < 2;
      if (items.length > 1) { // warm the neighbours
        new Image().src = items[(index + 1) % items.length].href;
        new Image().src = items[(index - 1 + items.length) % items.length].href;
      }
    };

    var open = function (a) {
      items = groupItems(a.getAttribute('data-lightbox'));
      var i = items.indexOf(a);
      if (i < 0) return false;
      opener = a;
      fullBtn.hidden = !document.fullscreenEnabled;
      document.documentElement.classList.add('lb-open');
      isOpen = true;
      dialog.showModal();
      show(i);
      return true;
    };

    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-lightbox]');
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (open(a)) e.preventDefault();
    });

    // Cleanup runs synchronously (not from the async 'close' event) and is safe to call twice.
    var isOpen = false;
    var cleanup = function () {
      if (!isOpen) return;
      isOpen = false;
      token++;
      document.documentElement.classList.remove('lb-open');
      if (document.fullscreenElement) document.exitFullscreen();
      img.removeAttribute('src');
      if (opener) opener.focus({ preventScroll: true });
    };
    var close = function () {
      if (dialog.open) dialog.close();
      cleanup();
    };
    dialog.addEventListener('cancel', function (e) { e.preventDefault(); close(); }); // Escape key
    dialog.addEventListener('close', cleanup);

    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    dialog.querySelector('.lb-close').addEventListener('click', close);
    fullBtn.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (dialog.requestFullscreen) dialog.requestFullscreen();
    });
    // Click on the dark area (not the photo, caption or buttons) closes.
    dialog.addEventListener('click', function (e) {
      if (!e.target.closest('img, figcaption, .lb-btn')) close();
    });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    });
    // Swipe left/right on touch screens.
    var startX = null;
    dialog.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', function (e) {
      if (startX === null || items.length < 2) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    }, { passive: true });
  })();

  // Fade-in on scroll.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Glass highlight follows the pointer (mouse/pen only; skipped on touch).
  document.querySelectorAll('.glass-glow').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Copy colour values on the design-system page.
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(value).then(function () {
        var tip = btn.querySelector('[data-copied]');
        if (!tip) return;
        tip.classList.remove('opacity-0');
        setTimeout(function () { tip.classList.add('opacity-0'); }, 1200);
      });
    });
  });

  // Current year in footer.
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
