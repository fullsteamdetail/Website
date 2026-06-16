/* Full Steam Detail — interactions */
(function () {
  'use strict';

  /* ---- Year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Mobile nav ---- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.matches('a')) {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Header shadow on scroll ---- */
  var header = document.getElementById('header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Before / After slider ---- */
  var range = document.getElementById('baRange');
  var before = document.getElementById('baBefore');
  var handle = document.getElementById('baHandle');
  if (range && before && handle) {
    var setBA = function (v) {
      before.style.width = v + '%';
      handle.style.left = v + '%';
    };
    range.addEventListener('input', function () { setBA(this.value); });
    setBA(range.value);
  }

  /* ---- Booking form ---- */
  var form = document.getElementById('bookForm');
  var status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', function (e) {
      // Basic native validation gate
      if (!form.checkValidity()) { return; }

      var action = form.getAttribute('action') || '';
      var usingFormspree = action.indexOf('formspree.io') !== -1 && action.indexOf('your-form-id') === -1;

      // If a real Formspree endpoint is configured, submit via fetch for a clean UX.
      if (usingFormspree) {
        e.preventDefault();
        setStatus('Sending your request…', '');
        var data = new FormData(form);
        fetch(action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (res) {
            if (res.ok) {
              form.reset();
              setStatus('Thank you — we’ll be in touch shortly. For the fastest response, text (908) 977-5226.', 'is-success');
            } else {
              fallbackToEmail();
            }
          })
          .catch(fallbackToEmail);
        return;
      }

      // No backend configured yet: fall back to a pre-filled email so no lead is lost.
      e.preventDefault();
      fallbackToEmail();
    });
  }

  function fallbackToEmail() {
    var get = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
    var subject = 'Booking request — ' + (get('name') || 'New lead');
    var body =
      'Name: ' + get('name') + '\n' +
      'Phone: ' + get('phone') + '\n' +
      'Email: ' + get('email') + '\n' +
      'Town: ' + get('town') + '\n' +
      'Vehicle: ' + get('vehicle') + '\n' +
      'Service: ' + get('service') + '\n\n' +
      (get('message') || '');
    var href = 'mailto:fullsteamdetail@gmail.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setStatus('Opening your email to send the request… or text (908) 977-5226.', 'is-success');
    window.location.href = href;
  }

  function setStatus(msg, cls) {
    if (!status) return;
    status.textContent = msg;
    status.className = 'form__status' + (cls ? ' ' + cls : '');
  }
})();
