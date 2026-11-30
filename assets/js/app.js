(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* mobile menu */
  var nav = $('#nav'), mb = $('#menuBtn');
  mb.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    mb.setAttribute('aria-expanded', o);
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); }); });

  /* quick exit */
  $('#quickExit').addEventListener('click', function () {
    window.open('https://www.google.com', '_newtab');
    window.location.replace('https://www.google.com');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && e.shiftKey) $('#quickExit').click(); });

  /* count-up */
  var cu = $('#countUp');
  if (cu && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    var to = +cu.dataset.to, done = false;
    new IntersectionObserver(function (en, ob) {
      if (done || !en[0].isIntersecting) return; done = true; ob.disconnect();
      var t0 = performance.now();
      (function step(t) { var p = Math.min((t - t0) / 1200, 1); cu.textContent = Math.round(to * p); if (p < 1) requestAnimationFrame(step); })(t0);
    }).observe(cu);
  }

  /* tabs */
  var tabs = $$('.tabs [role=tab]');
  function selectTab(t) {
    tabs.forEach(function (b) {
      var on = b === t;
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      $('#' + b.getAttribute('aria-controls')).hidden = !on;
    });
    t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length]);
      if (e.key === 'ArrowLeft') selectTab(tabs[(i + tabs.length - 1) % tabs.length]);
    });
  });

  /* chart – figures from the handbook, out of every 100 girls */
  var DATA = [
    ['Kenya', 16.3, 15.5, 'kenya'], ['Busia County', 17.4, 16.9, 'county'],
    ['Bunyala', 19.4, 20.8], ['Butula', 18.4, 19.4], ['Matayos', 15.1, 15.1], ['Nambale', 21.1, 16.0],
    ['Samia', 20.6, 18.6], ['Teso Central', 17.3, 18.7], ['Teso North', 14.2, 13.7], ['Teso South', 14.5, 14.6]
  ];
  var year = 2025, sort = 'default', MAX = 25;
  var bars = $('#bars');
  function renderBars(animate) {
    var idx = year === 2025 ? 1 : 2;
    var rows = DATA.slice();
    if (sort === 'high') {
      var head = rows.slice(0, 2), rest = rows.slice(2).sort(function (a, b) { return b[idx] - a[idx]; });
      rows = head.concat(rest);
    }
    bars.innerHTML = rows.map(function (r) {
      return '<li class="bar ' + (r[3] || '') + '"><span>' + r[0] + '</span><span class="track"><span class="fill" data-w="' + (r[idx] / MAX * 100) + '"></span></span><span class="val">' + r[idx].toFixed(1) + '</span></li>';
    }).join('');
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      $$('.fill', bars).forEach(function (f) { f.style.width = f.dataset.w + '%'; });
    }); });
    $('#chartNote').textContent = year === 2025
      ? '2025: teenage pregnancy, out of every 100 girls. Source: Busia County handbook.'
      : '2026: teenage pregnancy, out of every 100 girls. Busia County fell from 17.4 to 16.9.';
  }
  $$('[data-year]').forEach(function (b) { b.addEventListener('click', function () {
    year = +b.dataset.year;
    $$('[data-year]').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    renderBars();
  }); });
  $$('[data-sort]').forEach(function (b) { b.addEventListener('click', function () {
    sort = b.dataset.sort;
    $$('[data-sort]').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    renderBars();
  }); });
  renderBars();

  /* red flags (not stored) */
  var flags = $$('.flag'), fr = $('#flagResult');
  flags.forEach(function (f) { f.addEventListener('click', function () {
    f.setAttribute('aria-pressed', f.getAttribute('aria-pressed') !== 'true');
    var n = flags.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; }).length;
    fr.textContent = n === 0
      ? 'Tap any warning sign that sounds familiar. Your choices stay on your device.'
      : 'These are warning signs. You owe nobody anything. Get to a safe place, tell a trusted adult and report it. It is NOT your fault. Call 116 or 1195 (free).';
  }); });

  /* myths – from the handbook */
  var MYTHS = [
    ['A girl cannot become pregnant the first time she has sex.', 'Pregnancy can occur even on the first time.'],
    ['A girl cannot become pregnant if she has not started regular periods.', 'Ovulation can occur before a first or regular period.'],
    ['You cannot get pregnant during your period.', 'Pregnancy is still possible because cycles vary and sperm can survive for several days.'],
    ['Sex is safe as long as a girl does not get pregnant.', 'Sex at a young age is risky even without pregnancy: it can bring HIV and other infections, pressure, violence, fear and emotional hurt.'],
    ['Talking to adolescents about sex encourages sex.', 'Accurate, age-appropriate information helps young people make informed decisions.'],
    ['Only girls are responsible for teenage pregnancy prevention.', 'Pregnancy prevention is a shared responsibility between boys and girls.'],
    ['A pregnant adolescent should be rejected.', 'She needs health care, protection, support and opportunities to continue her life.'],
    ['Sexual violence is the victim’s fault.', 'Sexual violence is the responsibility of the perpetrator.']
  ];
  $('#mythGrid').innerHTML = MYTHS.map(function (m, i) {
    return '<button type="button" class="flip" aria-pressed="false" aria-label="Myth ' + (i + 1) + ': ' + m[0] + ' Tap to reveal the fact."><span class="flip-in">' +
      '<span class="face front"><span class="tag">MYTH</span><strong>' + m[0] + '</strong><small>Tap to flip</small></span>' +
      '<span class="face back"><span class="tag">FACT</span><span>' + m[1] + '</span></span></span></button>';
  }).join('');
  $$('.flip').forEach(function (b) { b.addEventListener('click', function () {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  }); });

  /* quiz: each statement is a myth; answer True or Myth */
  var qz = $('#quiz'), order, qi, score;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function qStart() {
    order = MYTHS.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; });
    qi = 0; score = 0; qz.hidden = false; qShow();
    qz.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function qShow() {
    if (qi >= order.length) {
      qz.innerHTML = '<p class="q">You got ' + score + ' out of ' + order.length + '.</p><p>' +
        (score >= 6 ? 'Great work. Share what you know with a friend.' : 'Flip the cards below to learn the facts, then try again.') +
        '</p><div class="cta-row"><button class="btn btn-solid" id="qAgain" type="button">Try again</button><button class="btn btn-outline" id="qClose" type="button">Close</button></div>';
      $('#qAgain').onclick = qStart; $('#qClose').onclick = function () { qz.hidden = true; };
      return;
    }
    var m = MYTHS[order[qi]];
    qz.innerHTML = '<p class="progress">Question ' + (qi + 1) + ' of ' + order.length + '</p><p class="q">“' + esc(m[0]) + '”</p>' +
      '<div class="opts"><button class="btn btn-solid" data-a="true" type="button">This is true</button><button class="btn btn-outline" data-a="false" type="button">This is a myth</button></div><div id="fb"></div>';
    $$('[data-a]', qz).forEach(function (b) { b.onclick = function () {
      var ok = b.dataset.a === 'false'; if (ok) score++;
      $$('[data-a]', qz).forEach(function (x) { x.disabled = true; });
      $('#fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><strong>' + (ok ? 'Correct, it is a myth.' : 'Not quite, it is a myth.') + '</strong> ' + esc(m[1]) + '</div><div class="cta-row"><button class="btn btn-solid" id="qNext" type="button">' + (qi + 1 < order.length ? 'Next' : 'See score') + '</button></div>';
      $('#qNext').focus(); $('#qNext').onclick = function () { qi++; qShow(); };
    }; });
  }
  $('#quizStart').addEventListener('click', qStart);

  /* my contacts (local only) */
  var form = $('#contactForm'), KEY = 'eep-contacts';
  try { var saved = JSON.parse(store.get(KEY) || '{}'); Object.keys(saved).forEach(function (k) { if (form.elements[k]) form.elements[k].value = saved[k]; }); } catch (e) {}
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = {}; $$('input', form).forEach(function (i) { if (i.value.trim()) o[i.name] = i.value.trim(); });
    store.set(KEY, JSON.stringify(o)); $('#saveMsg').textContent = 'Saved on this device';
    setTimeout(function () { $('#saveMsg').textContent = ''; }, 2500);
  });
  $('#clearContacts').addEventListener('click', function () { form.reset(); store.del(KEY); $('#saveMsg').textContent = 'Cleared'; });

  /* active nav link */
  if ('IntersectionObserver' in window) {
    var links = $$('.nav a:not(.nav-help)');
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
    }); }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { io.observe(s); });
  }
})();
