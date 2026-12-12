/* vYrda pop-up forms: waitlist (Zoho Campaigns, double opt-in) and investor contact (Zoho Forms).
   Any element with data-vyrda-form="waitlist" or data-vyrda-form="contact" opens the matching dialog.
   Without JavaScript the links keep their href (the waitlist section or a mailto). */
(function () {
  'use strict';
  if (window.__vyrdaForms) return;
  window.__vyrdaForms = true;

  var CSS = [
    '.vf-dialog{border:0;padding:0;margin:auto;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;border-radius:16px;background:#fff;color:#0a0a0a;box-shadow:0 24px 80px rgba(0,0,0,.35);font-family:"Outfit",system-ui,-apple-system,"Segoe UI",sans-serif;font-weight:400;line-height:1.5;text-align:left;letter-spacing:normal;text-transform:none}',
    '.vf-dialog::backdrop{background:rgba(10,10,10,.62)}',
    '.vf-dialog *{box-sizing:border-box}',
    '.vf-inner{position:relative;padding:32px 28px 26px}',
    '.vf-close{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#6b7280;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.vf-close:hover{background:#f3f4f6;color:#0a0a0a}',
    '.vf-title{font-family:"DM Serif Display",Georgia,serif;font-weight:400;font-size:1.75rem;line-height:1.15;letter-spacing:-.01em;margin:0 40px 8px 0;color:#0a0a0a}',
    '.vf-sub{margin:0 0 20px;color:#4b5563;font-size:1rem}',
    '.vf-title+.vf-form{margin-top:16px}',
    '.vf-btn .ico-bell{width:1.1em;height:1.1em;margin-right:.45em;flex-shrink:0}',
    '.vf-form{display:flex;flex-direction:column;gap:14px;margin:0}',
    '.vf-row{display:flex;gap:12px}.vf-row>.vf-field{flex:1;min-width:0}',
    '.vf-field{display:flex;flex-direction:column;gap:6px}',
    '.vf-label{font-size:.9rem;font-weight:500;color:#111827}',
    '.vf-label .vf-opt{font-weight:400;color:#6b7280}',
    '.vf-input{width:100%;padding:12px 14px;font:inherit;font-size:1rem;color:#0a0a0a;background:#fff;border:1px solid #d1d5db;border-radius:10px;outline:none;transition:border-color .15s}',
    'textarea.vf-input{min-height:120px;resize:vertical}',
    '.vf-input:focus{border-color:#15803d}',
    '.vf-input:focus-visible,.vf-btn:focus-visible,.vf-close:focus-visible,.vf-note a:focus-visible{outline:2px solid #15803d;outline-offset:2px}',
    '.vf-input[aria-invalid="true"]{border-color:#dc2626}',
    '.vf-err{font-size:.85rem;color:#b91c1c;min-height:0}',
    '.vf-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 28px;border:0;border-radius:100px;background:#15803d;color:#fff;font:inherit;font-size:1rem;font-weight:500;cursor:pointer;transition:background .2s}',
    '.vf-btn:hover{background:#166534}',
    '.vf-btn[disabled]{opacity:.6;cursor:default}',
    '.vf-note{margin:14px 0 0;font-size:.85rem;color:#6b7280}',
    '.vf-note a{color:inherit;text-decoration:underline}',
    '.vf-done{display:none}.vf-dialog.is-done .vf-done{display:block}.vf-dialog.is-done .vf-step{display:none}',
    '.vf-done p{margin:0 0 20px;color:#374151;font-size:1rem}',
    '.vf-sink{position:absolute;width:0;height:0;border:0;visibility:hidden}',
    'html.vf-lock,html.vf-lock body{overflow:hidden}',
    '@media (max-width:480px){.vf-inner{padding:28px 20px 22px}.vf-row{flex-direction:column}.vf-title{font-size:1.5rem}}',
    '@media (prefers-reduced-motion:no-preference){.vf-dialog[open]{animation:vf-in .18s ease-out}@keyframes vf-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}'
  ].join('\n');

  var ZC_HIDDEN = {
    submitType: 'optinCustomView', emailReportId: '', formType: 'QuickForm', zx: '14af5b65e3',
    zcvers: '2.0', oldListIds: '', mode: 'OptinCreateView', zcld: '14382ac4e58304d1', zctd: '',
    zc_trackCode: 'ZCFORMVIEW', zc_formIx: '3z6d0478c74269358f23b1c3621c20ab70fff69c3641d91d95d6a49cdc055921cd',
    scriptless: 'yes', zc_spmSubmit: 'ZCSPMSUBMIT'
  };

  function hidden(map) {
    return Object.keys(map).map(function (k) {
      return '<input type="hidden" name="' + k + '" value="' + map[k] + '">';
    }).join('');
  }

  var TEMPLATES = {
    waitlist:
      '<div class="vf-inner">' +
      '<button type="button" class="vf-close" data-vf-close aria-label="Close">×</button>' +
      '<div class="vf-step">' +
      '<h2 class="vf-title" id="vf-waitlist-title">Join the waitlist</h2>' +
      '<form class="vf-form" method="post" action="https://zcv2-zcmp.maillist-manage.eu/weboptin.zc" target="vf-waitlist-sink" novalidate>' +
      '<div class="vf-field"><label class="vf-label" for="vf-wl-email">Email</label>' +
      '<input class="vf-input" type="email" id="vf-wl-email" name="CONTACT_EMAIL" autocomplete="email" placeholder="you@example.com" required aria-describedby="vf-wl-email-err">' +
      '<span class="vf-err" id="vf-wl-email-err"></span></div>' +
      hidden(ZC_HIDDEN) +
      '<button class="vf-btn" type="submit"><svg class="ico-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>Join the waitlist</button>' +
      '</form>' +
      '<p class="vf-note">No spam · <a href="/privacy/">Privacy notice</a></p>' +
      '</div>' +
      '<div class="vf-done" role="status" aria-live="polite">' +
      '<h2 class="vf-title">Almost done</h2>' +
      '<p>Check your inbox and click the link to confirm your address.</p>' +
      '<button type="button" class="vf-btn" data-vf-close>Close</button>' +
      '</div>' +
      '<iframe name="vf-waitlist-sink" class="vf-sink" title="Waitlist signup response" tabindex="-1" aria-hidden="true"></iframe>' +
      '</div>'
  };

  var dialogs = {}, lastTrigger = null;

  function injectCSS() {
    if (document.getElementById('vf-style')) return;
    var s = document.createElement('style');
    s.id = 'vf-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function setError(input, msg) {
    var err = document.getElementById(input.getAttribute('aria-describedby'));
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }

  function check(input) {
    var v = input.validity;
    if (v.valueMissing) return input.type === 'email' ? 'Enter your email address.' : 'Fill in this field.';
    if (v.typeMismatch) return 'Enter an email address like name@example.com.';
    return '';
  }

  function build(kind) {
    if (dialogs[kind]) return dialogs[kind];
    if (!TEMPLATES[kind]) return null;
    injectCSS();
    var d = document.createElement('dialog');
    d.className = 'vf-dialog';
    d.setAttribute('aria-labelledby', 'vf-' + kind + '-title');
    d.innerHTML = TEMPLATES[kind];
    document.body.appendChild(d);

    // Keys typed inside the dialog must not reach page shortcuts (deck arrows, F for fullscreen).
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(
          d.querySelectorAll('button,a[href],input:not([type=hidden]),textarea,select'),
          function (el) { return !el.disabled && el.offsetParent !== null; });
        if (f.length) {
          var a = f[0], z = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      }
      if (e.key !== 'Escape') e.stopPropagation();
    });
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-vf-close]')) close(d);
    });
    d.addEventListener('close', function () {
      document.documentElement.classList.remove('vf-lock');
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    });

    var f = d.querySelector('form');
    var fields = f.querySelectorAll('.vf-input[required]');
    Array.prototype.forEach.call(fields, function (inp) {
      inp.addEventListener('blur', function () { if (inp.value) setError(inp, check(inp)); });
      inp.addEventListener('input', function () { setError(inp, ''); });
    });
    f.addEventListener('submit', function (e) {
      var first = null;
      Array.prototype.forEach.call(fields, function (inp) {
        var m = check(inp); setError(inp, m); if (m && !first) first = inp;
      });
      if (first) { e.preventDefault(); first.focus(); return; }
      var trap = f.querySelector('input[name="zc_spmSubmit"]');
      if (trap) trap.remove();
      var btn = f.querySelector('button[type="submit"]');
      btn.disabled = true;
      setTimeout(function () {
        d.classList.add('is-done');
        f.reset();
        btn.disabled = false;
        f.insertAdjacentHTML('beforeend', '<input type="hidden" name="zc_spmSubmit" value="ZCSPMSUBMIT">');
        var done = d.querySelector('.vf-done .vf-btn');
        if (done) done.focus();
      }, 400);
    });
    dialogs[kind] = d;
    return d;
  }

  function open(kind, trigger) {
    var d = build(kind);
    if (!d || typeof d.showModal !== 'function') return false;
    lastTrigger = trigger || document.activeElement;
    d.classList.remove('is-done');
    document.documentElement.classList.add('vf-lock');
    d.showModal();
    var first = d.querySelector('.vf-input');
    if (first) first.focus();
    return true;
  }

  function close(d) { if (d.open) d.close(); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-vyrda-form]');
    if (!t) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (open(t.getAttribute('data-vyrda-form'), t)) e.preventDefault();
  });

  window.vyrdaOpenForm = open;
})();
