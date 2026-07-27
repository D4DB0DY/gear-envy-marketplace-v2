/* ==========================================================================
   Gear Envy — shared runtime
   Injects header/footer chrome (so 19 pages don't duplicate markup) and
   powers the interactive widgets: calendar, gallery, saves, toasts,
   scroll reveals, price maths. Vanilla JS, no dependencies.
   ========================================================================== */

(function () {
  'use strict';
  document.documentElement.classList.add('ge-js');

  var PAGE = document.body.dataset.page || '';
  var ROLE = document.body.dataset.role || 'public'; // public | renter | lender

  /* ----------------------------------------------------------------
     Helpers
     ---------------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function money(n) { return '$' + n.toFixed(n % 1 ? 2 : 0); }
  GE.$ = $; GE.$all = $all; GE.money = money;

  GE.findListing = function (id) { return GE.listings.filter(function (l) { return l.id === id; })[0]; };
  GE.findHost = function (id) { return GE.hosts.filter(function (h) { return h.id === id; })[0]; };

  GE.starSvg = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z"/></svg>';
  GE.heartSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2A2334" stroke-width="2" aria-hidden="true"><path d="M12 21s-7.5-4.9-9.7-9.2C.7 8.6 2.6 5 6.1 5c2.2 0 3.6 1.2 4.4 2.4l1.5 2 1.5-2C14.3 6.2 15.7 5 17.9 5c3.5 0 5.4 3.6 3.8 6.8C19.5 16.1 12 21 12 21z"/></svg>';

  GE.ratingHtml = function (rating, count) {
    return '<span class="ge-rating">' + GE.starSvg + ' ' + rating +
      (count != null ? ' <span class="ge-rating-count">(' + count + ')</span>' : '') + '</span>';
  };

  GE.tierBadge = function (tier) {
    var t = GE.tiers[tier]; if (!t) return '';
    return '<span class="ge-badge ge-badge--' + tier + '" title="' + t.desc + '">' + t.label + '</span>';
  };

  /* ----------------------------------------------------------------
     Chrome: topbar / subnav / footer
     ---------------------------------------------------------------- */
  var NAVS = {
    public: [
      ['search.html', 'Browse gear'], ['how-it-works.html', 'How it works'],
      ['trust.html', 'Trust & safety'], ['dashboard.html', 'For lenders']
    ],
    renter: [
      ['trips.html', 'Trips'], ['saved.html', 'Saved'],
      ['messages.html', 'Messages'], ['account.html', 'Account']
    ],
    lender: [
      ['dashboard.html', 'Dashboard'], ['listings.html', 'Listings'],
      ['calendar.html', 'Calendar'], ['requests.html', 'Requests'],
      ['earnings.html', 'Earnings'], ['protection.html', 'Protection']
    ]
  };

  function renderChrome() {
    var host = $('#ge-chrome-top');
    if (host) {
      var navLinks = (NAVS.public || []).map(function (n) {
        return '<a href="' + n[0] + '"' + (PAGE === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
      }).join('');

      var right;
      if (ROLE === 'public') {
        right = '<a class="ge-btn ge-btn--ghost ge-btn--small" href="auth.html">Sign in</a>' +
                '<a class="ge-btn ge-btn--small" href="auth.html?mode=join">Join Gear Envy</a>';
      } else {
        var u = ROLE === 'lender' ? GE.demoLender : GE.demoRenter;
        right = '<span class="ge-role-toggle" role="group" aria-label="Switch side of marketplace">' +
          '<a href="trips.html" aria-current="' + (ROLE === 'renter') + '">Rent</a>' +
          '<a href="dashboard.html" aria-current="' + (ROLE === 'lender') + '">Lend</a></span>' +
          '<a class="ge-avatar" href="' + (ROLE === 'lender' ? 'earnings.html' : 'account.html') + '" aria-label="' + u.name + ' — your account">' + u.initials + '</a>';
      }

      host.innerHTML =
        '<header class="ge-topbar"><div class="ge-container ge-topbar-inner">' +
        '<a class="ge-logo" href="index.html" aria-label="Gear Envy — home">' +
        '<span class="ge-logo-br ge-logo-br--l"></span>' +
        '<span class="ge-logo-name">gear envy</span>' +
        '<span class="ge-logo-br ge-logo-br--r"></span></a>' +
        '<nav class="ge-topbar-nav" aria-label="Primary">' + navLinks + '</nav>' +
        '<div class="ge-topbar-right">' + right + '</div>' +
        '</div></header>';

      if (ROLE !== 'public') {
        var sub = (NAVS[ROLE] || []).map(function (n) {
          return '<a href="' + n[0] + '"' + (PAGE === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
        }).join('');
        host.insertAdjacentHTML('beforeend',
          '<nav class="ge-subnav" aria-label="' + ROLE + ' sections"><div class="ge-container ge-subnav-inner">' + sub + '</div></nav>');
      }
    }

    var foot = $('#ge-chrome-bottom');
    if (foot) {
      foot.innerHTML =
        '<footer class="ge-footer"><div class="ge-container">' +
        '<div class="ge-footer-grid">' +
        '<div><p class="ge-footer-logo"><span class="ge-logo-br ge-logo-br--l"></span>' +
        '<span class="ge-logo-name">gear envy</span>' +
        '<span class="ge-logo-br ge-logo-br--r"></span></p>' +
        '<p class="ge-small" style="color:var(--ge-paper-muted)">Peer-to-peer rental for premium leisure, creator and adventure gear. Made in Sydney.</p></div>' +
        '<div><p class="ge-footer-title">Marketplace</p><ul class="ge-footer-list">' +
        '<li><a href="search.html">Browse gear</a></li><li><a href="how-it-works.html">How it works</a></li>' +
        '<li><a href="trust.html">Trust &amp; safety</a></li></ul></div>' +
        '<div><p class="ge-footer-title">Lenders</p><ul class="ge-footer-list">' +
        '<li><a href="dashboard.html">Lender dashboard</a></li><li><a href="listing-new.html">List your gear</a></li>' +
        '<li><a href="protection.html">Protection</a></li></ul></div>' +
        '<div><p class="ge-footer-title">Company</p><ul class="ge-footer-list">' +
        '<li><a href="how-it-works.html">About</a></li><li><a href="trust.html">Terms [PENDING LEGAL]</a></li>' +
        '<li><a href="trust.html">Privacy [PENDING LEGAL]</a></li></ul></div>' +
        '</div>' +
        '<div class="ge-footer-base"><span>© 2026 Gear Envy Pty Ltd · Sydney, Australia</span>' +
        '<span>Clickable design prototype — fictional demo data, no real transactions</span></div>' +
        '</div></footer>';
    }
  }

  /* ----------------------------------------------------------------
     Listing card renderer
     ---------------------------------------------------------------- */
  GE.listingCard = function (l) {
    var h = GE.findHost(l.host);
    return '<a class="ge-listing-card" href="listing.html?id=' + l.id + '">' +
      '<div class="ge-listing-card-media">' +
      '<img src="' + l.img + '" alt="' + l.title + '" loading="lazy">' +
      '<span class="ge-frame" aria-hidden="true"></span>' +
      '<button class="ge-listing-card-save" aria-pressed="false" aria-label="Save ' + l.title + '" data-save="' + l.id + '">' + GE.heartSvg + '</button>' +
      '<span class="ge-listing-card-avail ge-avail' + (l.available ? '' : ' ge-avail--busy') + '"><span class="ge-avail-dot"></span>' + (l.available ? 'Available' : 'Booked') + '</span>' +
      '</div>' +
      '<div class="ge-listing-card-body">' +
      '<p class="ge-listing-card-title">' + l.title + '</p>' +
      '<p class="ge-spec-line">' + l.specs.slice(0, 2).join(' · ') + '</p>' +
      '<p class="ge-owner-line">handed over by ' + h.name.toLowerCase() + ' · ' + h.reviews + ' hires</p>' +
      '<p class="ge-listing-card-meta">' + GE.ratingHtml(l.rating, l.reviews) + ' · ' + l.suburb + ' ' + GE.tierBadge(h.tier) + '</p>' +
      '<p class="ge-listing-card-price"><span><strong>' + money(l.rate) + '</strong> / day</span><span class="ge-book-tag">Book</span></p>' +
      '</div></a>';
  };

  /* ----------------------------------------------------------------
     Price maths — D-011 working default: 15% host / 0% renter
     ---------------------------------------------------------------- */
  GE.quote = function (rate, days) {
    var sub = rate * days;
    var protection = +(sub * GE.config.protectionRate).toFixed(2);
    return {
      sub: sub, protection: protection,
      total: +(sub + protection).toFixed(2),
      fee: +(sub * GE.config.serviceFeeRate).toFixed(2),
      payout: +(sub * (1 - GE.config.serviceFeeRate)).toFixed(2)
    };
  };

  /* ----------------------------------------------------------------
     Calendar widget
     Usage: <div class="ge-cal" data-cal data-booked="2026-08-01,2026-08-02"
                 data-select="range|none"></div>
     ---------------------------------------------------------------- */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  function iso(y, m, d) { return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); }

  function Cal(el) {
    this.el = el;
    this.booked = (el.dataset.booked || '').split(',').filter(Boolean);
    this.blocked = (el.dataset.blocked || '').split(',').filter(Boolean);
    this.mode = el.dataset.select || 'none';
    this.range = [];
    var now = new Date();
    this.y = now.getFullYear(); this.m = now.getMonth();
    this.render();
  }

  Cal.prototype.render = function () {
    var self = this;
    var first = new Date(this.y, this.m, 1);
    var daysIn = new Date(this.y, this.m + 1, 0).getDate();
    var offset = (first.getDay() + 6) % 7; // Monday-first
    var todayIso = iso(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

    var html = '<div class="ge-cal-head">' +
      '<button class="ge-cal-nav" data-cal-prev aria-label="Previous month">←</button>' +
      '<span class="ge-cal-title">' + MONTHS[this.m] + ' ' + this.y + '</span>' +
      '<button class="ge-cal-nav" data-cal-next aria-label="Next month">→</button></div>' +
      '<div class="ge-cal-grid">' +
      DOW.map(function (d) { return '<span class="ge-cal-dow">' + d + '</span>'; }).join('');

    for (var i = 0; i < offset; i++) html += '<span></span>';
    for (var d = 1; d <= daysIn; d++) {
      var dateIso = iso(this.y, this.m, d);
      var cls = 'ge-cal-day', disabled = false;
      if (this.booked.indexOf(dateIso) > -1) { cls += ' ge-cal-day--booked'; disabled = true; }
      if (this.blocked.indexOf(dateIso) > -1) { cls += ' ge-cal-day--blocked'; disabled = this.mode === 'range'; }
      if (dateIso === todayIso) cls += ' ge-cal-day--today';
      if (this.range.length === 2 && dateIso > this.range[0] && dateIso < this.range[1]) cls += ' ge-cal-day--range';
      if (this.range.indexOf(dateIso) > -1) cls += ' ge-cal-day--edge';
      html += '<button class="' + cls + '" data-date="' + dateIso + '"' + (disabled || this.mode === 'none' ? ' disabled' : '') + '>' + d + '</button>';
    }
    html += '</div>';
    if (this.mode === 'range') {
      html += '<div class="ge-cal-legend">' +
        '<span><span class="ge-cal-swatch" style="background:var(--ge-cal-booked-bg)"></span>Booked</span>' +
        '<span><span class="ge-cal-swatch" style="background:var(--ge-cal-range-bg)"></span>Your dates</span>' +
        '<span><span class="ge-cal-swatch" style="background:var(--ge-ink)"></span>Start / end</span></div>';
    }
    this.el.innerHTML = html;

    $all('[data-cal-prev]', this.el).forEach(function (b) { b.addEventListener('click', function () { self.m--; if (self.m < 0) { self.m = 11; self.y--; } self.render(); }); });
    $all('[data-cal-next]', this.el).forEach(function (b) { b.addEventListener('click', function () { self.m++; if (self.m > 11) { self.m = 0; self.y++; } self.render(); }); });
    if (this.mode === 'range') {
      $all('.ge-cal-day[data-date]', this.el).forEach(function (b) {
        b.addEventListener('click', function () {
          var d = b.dataset.date;
          if (self.range.length === 2 || (self.range.length === 1 && d <= self.range[0])) self.range = [d];
          else { self.range.push(d); self.range.sort(); }
          self.render();
          self.el.dispatchEvent(new CustomEvent('ge:range', { detail: self.range.slice() }));
        });
      });
    }
  };

  /* ----------------------------------------------------------------
     Widgets
     ---------------------------------------------------------------- */
  function initSaves() {
    var saved = JSON.parse(localStorage.getItem('ge-saved') || '[]');
    $all('[data-save]').forEach(function (b) {
      if (saved.indexOf(b.dataset.save) > -1) b.setAttribute('aria-pressed', 'true');
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var on = b.getAttribute('aria-pressed') === 'true';
        b.setAttribute('aria-pressed', String(!on));
        saved = JSON.parse(localStorage.getItem('ge-saved') || '[]');
        if (on) saved = saved.filter(function (x) { return x !== b.dataset.save; });
        else saved.push(b.dataset.save);
        localStorage.setItem('ge-saved', JSON.stringify(saved));
        toast(!on ? 'Saved to your shortlist' : 'Removed from shortlist');
      });
    });
  }

  function initGallery() {
    $all('[data-gallery]').forEach(function (g) {
      var main = $('.ge-gallery-main img', g);
      $all('.ge-gallery-thumb', g).forEach(function (t) {
        t.addEventListener('click', function () {
          $all('.ge-gallery-thumb', g).forEach(function (x) { x.setAttribute('aria-current', 'false'); });
          t.setAttribute('aria-current', 'true');
          main.src = $('img', t).src;
          main.alt = $('img', t).alt;
        });
      });
    });
  }

  function initReveals() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('ge-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $all('.ge-reveal, .ge-reveal-stagger').forEach(function (el) {
      $all(':scope > *', el).forEach(function (c, i) { c.style.setProperty('--ge-i', i); });
      io.observe(el);
    });
  }

  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'ge-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('ge-in'); });
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('ge-in'); }, 2400);
  }
  GE.toast = toast;

  function initChips() {
    $all('.ge-chip[data-filter]').forEach(function (c) {
      c.addEventListener('click', function () {
        var on = c.getAttribute('aria-pressed') === 'true';
        c.setAttribute('aria-pressed', String(!on));
        var evt = new CustomEvent('ge:filter', { detail: { key: c.dataset.filter, on: !on } });
        document.dispatchEvent(evt);
      });
    });
  }

  function initForms() {
    $all('form[data-demo]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var dest = f.dataset.demo;
        if (dest) { toast('Demo only — nothing was sent'); setTimeout(function () { location.href = dest; }, 700); }
        else toast('Demo only — nothing was sent');
      });
    });
  }

  /* Exposed so pages that inject markup after DOMContentLoaded can
     (re)initialise calendar widgets inside a given root. */
  GE.initCals = function (root) {
    $all('[data-cal]', root || document).forEach(function (el) {
      if (!el.dataset.calInit) { el.dataset.calInit = '1'; new Cal(el); }
    });
  };

  /* ---------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    renderChrome();
    GE.initCals();
    initSaves(); initGallery(); initReveals(); initChips(); initForms();
  });
})();
