/* Alberta Class 7 Trainer (iOS Edition) — Main Application Controller */
(function (global) {
  'use strict';

  var C7 = global.C7 = global.C7 || {};

  // DOM helpers
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // App runtime state
  var UI = {
    currentTab: 'home',
    currentView: 'tab', // 'tab' | 'quiz' | 'result' | 'lesson' | 'subview'
    subview: null,
    subviewBackTab: 'more',
    demeritState: { license: 'gdl', selected: {} },
    sandboxScenario: 'four_way_stop',
    toastTimer: null,
    typingTimer: null,
    undoTimer: null,
    autoAdvanceTimer: null,
    quizTimerInterval: null,
    lastResult: null,
    lastQuizSnapshot: null,
    onboardingStep: 0,
    onboardingDraft: null,
    flashcardState: null,
    browserFilter: { query: '', topic: 'all', pool: 'all' },
    quickSpotter: { qId: null, chosen: null, answered: false, sessionCorrect: 0, sessionTotal: 0 },
    stoppingSim: { speed: 50, surface: 'dry' },
    tipIndex: 0,
    isSpeaking: false,
    speakingQId: null,
    hudUpdated: false
  };

  /* --------------------------------------------------------------------------
   * Theme, Text Size, Toast, Confetti, Counters
   * -------------------------------------------------------------------------- */
  function applySettingsToDOM() {
    var st = C7.State.get();
    var s = st.settings || {};
    document.documentElement.setAttribute('data-theme', s.theme || 'auto');
    document.documentElement.setAttribute('data-text-size', s.textSize || 'm');
  }

  function showToast(msg, ms) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.classList.add('is-visible');
    clearTimeout(UI.toastTimer);
    UI.toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
      setTimeout(function () { el.hidden = true; }, 250);
    }, ms || 2400);
  }

  function animateCounter(el, target, suffix) {
    if (!el) return;
    var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    suffix = suffix || '';
    if (prefersReduced) {
      el.textContent = target + suffix;
      return;
    }
    var start = 0;
    var duration = 550;
    var t0 = performance.now();
    function step(now) {
      var p = Math.min(1, (now - t0) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(start + (target - start) * eased);
      el.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function launchConfetti() {
    var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    var canvas = $('#confetti-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = global.innerWidth;
    canvas.height = global.innerHeight;
    var colors = ['#007aff', '#34c759', '#ff9500', '#af52de', '#ff3b30', '#5ac8fa'];
    var pieces = [];
    for (var i = 0; i < 85; i++) {
      pieces.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 14 - 4,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.3,
        color: colors[i % colors.length],
        life: 1
      });
    }
    var frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var alive = false;
      for (var j = 0; j < pieces.length; j++) {
        var p = pieces[j];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38;
        p.rot += p.vrot;
        p.life -= 0.012;
        if (p.life > 0 && p.y < canvas.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      frame++;
      if (alive && frame < 140) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
   * Sheet / Modal System
   * -------------------------------------------------------------------------- */
  function openSheet(title, htmlContent, onMount) {
    var backdrop = $('#sheet-backdrop');
    var container = $('#sheet-container');
    var titleEl = $('#sheet-title');
    var bodyEl = $('#sheet-body');
    if (!backdrop || !container) return;
    titleEl.textContent = title || '';
    bodyEl.innerHTML = htmlContent || '';
    backdrop.hidden = false;
    container.hidden = false;
    requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
      container.classList.add('is-open');
    });
    if (typeof onMount === 'function') onMount(bodyEl);
  }

  function closeSheet() {
    var backdrop = $('#sheet-backdrop');
    var container = $('#sheet-container');
    if (!backdrop || !container) return;
    backdrop.classList.remove('is-open');
    container.classList.remove('is-open');
    setTimeout(function () {
      backdrop.hidden = true;
      container.hidden = true;
      $('#sheet-body').innerHTML = '';
    }, 260);
  }

  /* --------------------------------------------------------------------------
   * Top Bar & Tab Bar Management
   * -------------------------------------------------------------------------- */
  function setHeader(opts) {
    var title = opts.title || 'Alberta Class 7';
    var topTitle = $('#top-title');
    var compact = $('#top-compact-title');
    var leftBtn = $('#top-left-btn');
    var rightBtn = $('#top-right-btn');
    var tabBar = $('#tab-bar');

    if (topTitle) topTitle.textContent = title;
    if (compact) compact.textContent = title;

    if (leftBtn) {
      if (opts.leftLabel) {
        leftBtn.hidden = false;
        leftBtn.textContent = opts.leftLabel;
        leftBtn.onclick = opts.onLeft || null;
      } else {
        leftBtn.hidden = true;
        leftBtn.onclick = null;
      }
    }
    if (rightBtn) {
      if (opts.rightLabel) {
        rightBtn.hidden = false;
        rightBtn.textContent = opts.rightLabel;
        rightBtn.onclick = opts.onRight || null;
      } else {
        rightBtn.hidden = true;
        rightBtn.onclick = null;
      }
    }
    if (tabBar) {
      tabBar.hidden = !!opts.hideTabs;
    }
  }

  function setActiveTab(tab) {
    UI.currentTab = tab;
    UI.currentView = 'tab';
    UI.subview = null;
    $$('.tab-item').forEach(function (btn) {
      var active = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderCurrentView();
    global.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* --------------------------------------------------------------------------
   * SVG Ring Helper
   * -------------------------------------------------------------------------- */
  function renderRingSVG(percent, size, strokeWidth, colorVar, labelText) {
    size = size || 120;
    strokeWidth = strokeWidth || 10;
    var r = (size - strokeWidth) / 2;
    var c = 2 * Math.PI * r;
    var clamped = Math.max(0, Math.min(100, Number(percent) || 0));
    var offset = c - (clamped / 100) * c;
    return (
      '<div class="ring-wrap" style="width:' + size + 'px;height:' + size + 'px;">' +
        '<svg class="ring-svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
          '<circle class="ring-bg" cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + r + '" stroke-width="' + strokeWidth + '"></circle>' +
          '<circle class="ring-progress" cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + r + '" stroke-width="' + strokeWidth + '" stroke="' + (colorVar || 'var(--blue)') + '" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + c.toFixed(2) + '" data-target-offset="' + offset.toFixed(2) + '"></circle>' +
        '</svg>' +
        '<div class="ring-center">' +
          '<span class="tabular-nums ring-pct" data-target="' + Math.round(clamped) + '">' + Math.round(clamped) + '%</span>' +
          (labelText ? '<span class="ring-sub">' + esc(labelText) + '</span>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function animateRings(root) {
    var rings = $$('.ring-progress[data-target-offset]', root || document);
    if (!rings.length) return;
    var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      rings.forEach(function (el) {
        el.setAttribute('stroke-dashoffset', el.getAttribute('data-target-offset'));
      });
      return;
    }
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        rings.forEach(function (el) {
          el.setAttribute('stroke-dashoffset', el.getAttribute('data-target-offset'));
        });
      });
    });
  }

  var SVG_PATHS = {
    class: '<path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    smart: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4M5 17v2M4 18h2"/>',
    exam: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 14l2 2 4-4"/>',
    review: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    cram: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    custom: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    flashcards: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    browser: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    signs: '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    glossary: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    cheatsheet: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    about: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
    snowflake: '<line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/>'
  };

  var ICON_DEFAULT_COLORS = {
    class: 'blue',
    smart: 'purple',
    exam: 'green',
    review: 'orange',
    cram: 'red',
    custom: 'teal',
    flashcards: 'purple',
    browser: 'blue',
    signs: 'red',
    glossary: 'teal',
    cheatsheet: 'gray',
    settings: 'gray',
    about: 'blue',
    flame: 'orange',
    calendar: 'purple',
    trophy: 'green',
    snowflake: 'teal'
  };

  function svgIcon(name, size) {
    var sz = size || 18;
    var paths = SVG_PATHS[name] || SVG_PATHS.about;
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }

  function iconBadge(name, colorClass) {
    var color = colorClass || ICON_DEFAULT_COLORS[name] || 'blue';
    return '<span class="ios-icon-badge icon-' + esc(color) + '" aria-hidden="true">' + svgIcon(name, 19) + '</span>';
  }

  function topicIconBadge(topicId) {
    var map = {
      signs: ['signs', 'red'],
      speed: ['cram', 'orange'],
      row: ['review', 'blue'],
      lanes: ['custom', 'teal'],
      parking: ['exam', 'green'],
      gdl: ['class', 'purple'],
      safety: ['smart', 'red'],
      sharing: ['flashcards', 'blue'],
      winter: ['snowflake', 'teal']
    };
    var cfg = map[topicId] || ['glossary', 'blue'];
    return iconBadge(cfg[0], cfg[1]);
  }

  function topicById(id) {
    var list = C7.TOPICS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return { id: id, name: id, shortName: id, icon: '📘', description: '' };
  }

  function questionById(id) {
    var qs = C7.Questions || [];
    for (var i = 0; i < qs.length; i++) {
      if (qs[i].id === id) return qs[i];
    }
    return null;
  }

  /* --------------------------------------------------------------------------
   * ONBOARDING (6 Steps, Skippable & Re-runnable)
   * -------------------------------------------------------------------------- */
  function startOnboarding(force) {
    var st = C7.State.get();
    if (st.onboarded && !force) return;
    var defaultRatings = {};
    (C7.TOPICS || []).forEach(function (t) {
      defaultRatings[t.id] = (st.profile && st.profile.selfRatings && st.profile.selfRatings[t.id]) || 3;
    });
    UI.onboardingStep = 0;
    UI.onboardingDraft = {
      level: (st.profile && st.profile.level) || 'new',
      selfRatings: defaultRatings,
      testDate: (st.profile && st.profile.testDate) || '',
      dailyMinutes: (st.profile && st.profile.dailyMinutes) || 10
    };
    var overlay = $('#onboarding-overlay');
    if (overlay) overlay.hidden = false;
    renderOnboardingStep();
  }

  function finishOnboarding(goToClass) {
    var d = UI.onboardingDraft;
    var order = C7.State.getPlanTopicOrder(d.selfRatings, d.level);
    var goalMap = { 5: 8, 10: 15, 15: 22, 20: 30 };
    var st = C7.State.get();
    C7.State.set({
      onboarded: true,
      profile: {
        level: d.level,
        testDate: d.testDate || null,
        dailyMinutes: d.dailyMinutes,
        selfRatings: d.selfRatings,
        planTopicOrder: order
      },
      settings: Object.assign({}, st.settings, {
        dailyGoal: goalMap[d.dailyMinutes] || 15
      })
    });
    var overlay = $('#onboarding-overlay');
    if (overlay) overlay.hidden = true;
    C7.Audio.playComplete();
    if (goToClass) {
      setActiveTab('class');
      startLesson(order[0]);
    } else {
      setActiveTab('home');
    }
  }

  function renderOnboardingStep() {
    var container = $('#onboarding-content');
    if (!container) return;
    var step = UI.onboardingStep;
    var d = UI.onboardingDraft;
    var topics = C7.TOPICS || [];

    var skipBtn = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
      '<span class="badge badge-blue">Step ' + (step + 1) + ' of 6</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="ob-skip">Skip</button>' +
    '</div>';

    var body = '';
    if (step === 0) {
      body =
        '<div class="card card-padded" style="text-align:center;">' +
          '<svg viewBox="0 0 280 120" width="260" height="110" aria-hidden="true" style="margin:8px auto 12px;display:block;">' +
            '<path class="road-draw-path" d="M15 95 Q 85 25, 145 65 T 265 35" fill="none" stroke="var(--blue)" stroke-width="10" stroke-linecap="round"/>' +
            '<path d="M15 95 Q 85 25, 145 65 T 265 35" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="8 8" opacity="0.8"/>' +
            '<circle cx="245" cy="40" r="10" fill="var(--green)"/>' +
          '</svg>' +
          '<h2 style="font-size:1.65rem;margin-bottom:8px;">Alberta Class 7 Trainer</h2>' +
          '<p style="color:var(--secondary-label);margin-bottom:20px;">Everything you need to walk into the registry and pass.</p>' +
          '<button type="button" class="btn btn-primary btn-block" id="ob-next">Continue</button>' +
        '</div>';
    } else if (step === 1) {
      var levels = [
        { id: 'new', icon: 'class', color: 'blue', title: 'Starting from zero', sub: 'Start at Lesson 1 with full guided classes.' },
        { id: 'some', icon: 'smart', color: 'purple', title: 'I know some of it', sub: 'Focus classes on your weaker topics first.' },
        { id: 'ready', icon: 'trophy', color: 'green', title: 'Almost test-ready', sub: 'Take a quick 20-question placement check or jump to practice.' }
      ];
      body =
        '<div class="card card-padded">' +
          '<h2 style="margin-bottom:6px;">Where are you starting?</h2>' +
          '<p style="color:var(--secondary-label);margin-bottom:16px;">We will tailor your study plan to match.</p>' +
          '<div style="display:grid;gap:10px;margin-bottom:18px;">' +
            levels.map(function (lv) {
              var sel = d.level === lv.id;
              return '<button type="button" class="list-row list-row-interactive ob-level-btn ' + (sel ? 'is-selected' : '') + '" data-level="' + lv.id + '" style="border-radius:12px;border:1.5px solid ' + (sel ? 'var(--blue)' : 'var(--separator)') + ';padding:14px;text-align:left;width:100%;background:var(--card-elevated);">' +
                iconBadge(lv.icon, lv.color) +
                '<span class="list-row-main"><span class="list-row-title">' + esc(lv.title) + '</span><span class="list-row-subtitle">' + esc(lv.sub) + '</span></span>' +
              '</button>';
            }).join('') +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-secondary" id="ob-prev">Back</button>' +
            '<button type="button" class="btn btn-primary" id="ob-next" style="flex:1;">Next</button>' +
          '</div>' +
        '</div>';
    } else if (step === 2) {
      body =
        '<div class="card card-padded">' +
          '<h2 style="margin-bottom:6px;">Topic comfort check</h2>' +
          '<p style="color:var(--secondary-label);margin-bottom:14px;">Tap 1 (new) to 5 (confident) for each topic.</p>' +
          '<div style="display:grid;gap:10px;max-height:48vh;overflow-y:auto;padding-right:4px;margin-bottom:16px;">' +
            topics.map(function (t) {
              var val = d.selfRatings[t.id] || 3;
              return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--separator);">' +
                '<span style="font-size:0.9rem;font-weight:600;">' + esc(t.shortName) + '</span>' +
                '<div style="display:flex;gap:4px;">' +
                  [1, 2, 3, 4, 5].map(function (n) {
                    return '<button type="button" class="btn btn-sm ob-rate-btn ' + (val === n ? 'btn-primary' : 'btn-neutral') + '" data-topic="' + t.id + '" data-val="' + n + '" style="min-width:34px;min-height:36px;padding:0;">' + n + '</button>';
                  }).join('') +
                '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-secondary" id="ob-prev">Back</button>' +
            '<button type="button" class="btn btn-primary" id="ob-next" style="flex:1;">Next</button>' +
          '</div>' +
        '</div>';
    } else if (step === 3) {
      body =
        '<div class="card card-padded">' +
          '<h2 style="margin-bottom:6px;">When is your test?</h2>' +
          '<p style="color:var(--secondary-label);margin-bottom:16px;">Optional. We will pace your plan to your registry date.</p>' +
          '<label for="ob-date" style="display:block;font-weight:600;margin-bottom:6px;">Test date (optional)</label>' +
          '<input type="date" id="ob-date" value="' + esc(d.testDate) + '" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);font-size:1rem;margin-bottom:18px;">' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-secondary" id="ob-prev">Back</button>' +
            '<button type="button" class="btn btn-primary" id="ob-next" style="flex:1;">' + (d.testDate ? 'Continue' : 'Skip date') + '</button>' +
          '</div>' +
        '</div>';
    } else if (step === 4) {
      body =
        '<div class="card card-padded">' +
          '<h2 style="margin-bottom:6px;">Daily study time</h2>' +
          '<p style="color:var(--secondary-label);margin-bottom:16px;">Pick a comfortable daily target. You can change this anytime.</p>' +
          '<div class="segmented-control" style="margin-bottom:20px;">' +
            [5, 10, 15, 20].map(function (m) {
              return '<button type="button" class="segment-btn ob-min-btn ' + (d.dailyMinutes === m ? 'is-active' : '') + '" data-min="' + m + '">' + m + ' min</button>';
            }).join('') +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-secondary" id="ob-prev">Back</button>' +
            '<button type="button" class="btn btn-primary" id="ob-next" style="flex:1;">See my plan</button>' +
          '</div>' +
        '</div>';
    } else {
      var order = C7.State.getPlanTopicOrder(d.selfRatings, d.level);
      var firstTopic = topicById(order[0]);
      var dateNote = 'Mastery-driven pace — no date pressure.';
      if (d.testDate) {
        var days = Math.max(1, Math.ceil((new Date(d.testDate).getTime() - Date.now()) / 86400000));
        dateNote = 'Test in ' + days + ' day' + (days === 1 ? '' : 's') + '.';
      }
      body =
        '<div class="card card-padded">' +
          '<span class="badge badge-green" style="margin-bottom:10px;">Your Personalized Plan</span>' +
          '<h2 style="margin-bottom:8px;">' + d.dailyMinutes + ' minutes a day, starting with ' + esc(firstTopic.shortName) + '.</h2>' +
          '<p style="color:var(--secondary-label);margin-bottom:14px;">' + esc(dateNote) + ' You\'ve got this.</p>' +
          (d.level === 'ready'
            ? '<button type="button" class="btn btn-secondary btn-block" id="ob-diagnostic" style="margin-bottom:10px;">Take 20-Q Placement Check First</button>'
            : '') +
          '<button type="button" class="btn btn-primary btn-block" id="ob-start-class" style="margin-bottom:10px;">Start my first class now</button>' +
          '<button type="button" class="btn btn-ghost btn-block" id="ob-home">Go to Home</button>' +
        '</div>';
    }

    container.innerHTML = skipBtn + body;

    $('#ob-skip', container).onclick = function () { finishOnboarding(false); };
    var nextBtn = $('#ob-next', container);
    if (nextBtn) nextBtn.onclick = function () { C7.Audio.playTap(); UI.onboardingStep++; renderOnboardingStep(); };
    var prevBtn = $('#ob-prev', container);
    if (prevBtn) prevBtn.onclick = function () { C7.Audio.playTap(); UI.onboardingStep--; renderOnboardingStep(); };

    $$('.ob-level-btn', container).forEach(function (btn) {
      btn.onclick = function () {
        d.level = btn.getAttribute('data-level');
        C7.Audio.playTap();
        renderOnboardingStep();
      };
    });
    $$('.ob-rate-btn', container).forEach(function (btn) {
      btn.onclick = function () {
        d.selfRatings[btn.getAttribute('data-topic')] = Number(btn.getAttribute('data-val'));
        C7.Audio.playTap();
        renderOnboardingStep();
      };
    });
    var dateInput = $('#ob-date', container);
    if (dateInput) {
      dateInput.onchange = function () {
        d.testDate = dateInput.value;
        var nb = $('#ob-next', container);
        if (nb) nb.textContent = d.testDate ? 'Continue' : 'Skip date';
      };
    }
    $$('.ob-min-btn', container).forEach(function (btn) {
      btn.onclick = function () {
        d.dailyMinutes = Number(btn.getAttribute('data-min'));
        C7.Audio.playTap();
        renderOnboardingStep();
      };
    });
    var startClassBtn = $('#ob-start-class', container);
    if (startClassBtn) startClassBtn.onclick = function () { finishOnboarding(true); };
    var homeBtn = $('#ob-home', container);
    if (homeBtn) homeBtn.onclick = function () { finishOnboarding(false); };
    var diagBtn = $('#ob-diagnostic', container);
    if (diagBtn) diagBtn.onclick = function () {
      finishOnboarding(false);
      startQuizMode('practice', { count: 20, title: 'Placement Check' });
    };
  }

  /* --------------------------------------------------------------------------
   * TAB 1: HOME
   * -------------------------------------------------------------------------- */
  function openMetricSheet(metricKey, readiness) {
    var st = C7.State.get();
    var allQs = C7.Questions || [];
    var weakest = readiness.weakestTopic || { id: 'signs', shortName: 'Road Signs', mastery: 0 };
    var seenCount = allQs.filter(function (q) { return st.answers[q.id] && st.answers[q.id].seen > 0; }).length;
    var unseenCount = Math.max(0, allQs.length - seenCount);
    var examCount = (st.exams || []).length;

    var title = 'Metric Breakdown';
    var badge = '';
    var explanation = '';
    var weakLabel = 'Weakest Area';
    var weakValue = weakest.shortName + ' (' + weakest.mastery + '%)';
    var btnLabel = 'Start Practice';
    var onAction = null;

    if (metricKey === 'mastery') {
      title = 'Topic Mastery (' + readiness.avgMastery + '%)';
      badge = '<span class="badge badge-blue">40% of Readiness Score</span>';
      explanation = 'Computed as the average mastery across all 8 Alberta Class 7 topics, weighted by your recent accuracy and spaced-repetition reliability.';
      weakLabel = 'Weakest Topic';
      weakValue = weakest.shortName + ' · ' + weakest.mastery + '% mastery';
      btnLabel = 'Drill Weakest Topic';
      onAction = function () {
        var topicQs = allQs.filter(function (q) { return q.topic === weakest.id; });
        topicQs.sort(function () { return Math.random() - 0.5; });
        startQuizMode('practice', { queue: topicQs.slice(0, 10), title: 'Drill: ' + weakest.shortName });
      };
    } else if (metricKey === 'coverage') {
      title = 'Bank Coverage (' + readiness.coverage + '%)';
      badge = '<span class="badge badge-purple">25% of Readiness Score</span>';
      explanation = 'Tracks how much of the ' + allQs.length + '-question bank you have practiced. Reaching 90% of the bank earns 100% coverage.';
      weakLabel = 'Remaining Unseen';
      weakValue = unseenCount + ' of ' + allQs.length + ' questions unseen';
      btnLabel = 'Practice Unseen';
      onAction = function () {
        startQuizMode('practice', { count: 15, title: 'Practice Unseen' });
      };
    } else {
      title = 'Best 3 Exams (' + readiness.examScore + '%)';
      badge = '<span class="badge badge-green">35% of Readiness Score</span>';
      explanation = 'Uses your highest score from your last 3 full 30-question exam simulations. Alberta requires 83% (25/30) to pass.';
      weakLabel = 'Exam History';
      weakValue = examCount ? (examCount + ' exam' + (examCount === 1 ? '' : 's') + ' taken · Focus: ' + weakest.shortName) : 'No full exams taken yet';
      btnLabel = 'Start Exam Simulation';
      onAction = function () {
        startQuizMode('exam', { count: 30, title: 'Exam Simulation' });
      };
    }

    var sheetHtml =
      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '<div>' + badge + '</div>' +
        '<p style="color:var(--secondary-label);line-height:1.5;font-size:0.95rem;">' + esc(explanation) + '</p>' +
        '<div class="card card-padded" style="background:var(--fill-secondary);">' +
          '<div style="font-size:0.75rem;color:var(--secondary-label);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:4px;">' + esc(weakLabel) + '</div>' +
          '<div style="font-weight:700;font-size:1rem;">' + esc(weakValue) + '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-block" id="metric-sheet-action">' + esc(btnLabel) + '</button>' +
      '</div>';

    openSheet(title, sheetHtml, function (bodyEl) {
      var btn = $('#metric-sheet-action', bodyEl);
      if (btn && onAction) {
        btn.onclick = function () {
          C7.Audio.playTap();
          closeSheet();
          onAction();
        };
      }
    });
  }

  function pickQuickSpotterQuestion(excludeId) {
    var st = C7.State.get();
    var all = C7.Questions || [];
    if (!all.length) return null;
    var unseen = all.filter(function (q) { return q.id !== excludeId && (!st.answers[q.id] || !st.answers[q.id].seen); });
    if (unseen.length) return unseen[Math.floor(Math.random() * unseen.length)];
    var weak = all.filter(function (q) { return q.id !== excludeId && st.answers[q.id] && st.answers[q.id].lastResult === false; });
    if (weak.length) return weak[Math.floor(Math.random() * weak.length)];
    var pool = all.filter(function (q) { return q.id !== excludeId; });
    if (!pool.length) pool = all;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function renderQuickSpotterCardInner() {
    var qs = UI.quickSpotter;
    var q = qs.qId ? questionById(qs.qId) : null;
    if (!q) {
      q = pickQuickSpotterQuestion(null);
      if (!q) return '';
      qs.qId = q.id;
      qs.chosen = null;
      qs.answered = false;
    }
    var topic = topicById(q.topic);
    var signHtml = q.sign ? '<div style="display:flex;justify-content:center;margin:10px 0;">' + C7.Signs.render(q.sign, { size: 74 }) + '</div>' : '';
    var xpBadge = qs.sessionTotal > 0
      ? '<span class="badge badge-purple tabular-nums">+' + (qs.sessionCorrect * 10) + ' XP</span>'
      : '<span class="badge badge-blue">Daily Quick-Check</span>';

    var optionsHtml = (q.options || []).map(function (opt, idx) {
      var cls = 'quiz-option';
      if (qs.answered) {
        if (idx === q.answer) cls += ' is-correct';
        else if (idx === qs.chosen) cls += ' is-wrong';
        else cls += ' is-dimmed';
      }
      return '<button type="button" class="' + cls + ' qs-opt-btn" data-idx="' + idx + '"' + (qs.answered ? ' disabled' : '') + '>' +
        '<span class="option-key">' + (idx + 1) + '</span>' +
        '<span class="option-text">' + esc(opt) + '</span>' +
      '</button>';
    }).join('');

    var feedbackHtml = '';
    if (qs.answered) {
      var ok = qs.chosen === q.answer;
      feedbackHtml =
        '<div class="feedback-banner ' + (ok ? 'is-correct' : 'is-wrong') + '" style="margin-top:12px;padding:12px;border-radius:12px;background:' + (ok ? 'rgba(52,199,89,0.12)' : 'rgba(255,59,48,0.12)') + ';">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
            '<strong style="color:' + (ok ? 'var(--green)' : 'var(--red)') + ';">' + (ok ? 'Spot on! +10 XP' : 'Not quite — check the rule') + '</strong>' +
            '<span class="badge ' + (ok ? 'badge-green' : 'badge-orange') + '">' + esc(topic.shortName) + '</span>' +
          '</div>' +
          '<p style="font-size:0.85rem;color:var(--secondary-label);line-height:1.45;margin-bottom:10px;">' + esc(q.explain) + '</p>' +
          '<button type="button" class="btn btn-primary btn-sm btn-block" id="qs-next-btn">Next Quick Question</button>' +
        '</div>';
    }

    return (
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          iconBadge('smart', 'purple') +
          '<div>' +
            '<div style="font-weight:700;font-size:0.98rem;">Quick Spotter</div>' +
            '<div style="font-size:0.78rem;color:var(--secondary-label);">' + esc(topic.shortName) + '</div>' +
          '</div>' +
        '</div>' +
        xpBadge +
      '</div>' +
      signHtml +
      '<p style="font-weight:600;font-size:0.94rem;line-height:1.4;margin-bottom:10px;">' + esc(q.q) + '</p>' +
      '<div class="quiz-options" style="gap:8px;">' + optionsHtml + '</div>' +
      feedbackHtml
    );
  }

  function bindQuickSpotterEvents(container) {
    if (!container) return;
    $$('.qs-opt-btn', container).forEach(function (btn) {
      btn.onclick = function () {
        var qs = UI.quickSpotter;
        if (qs.answered) return;
        var q = questionById(qs.qId);
        if (!q) return;
        var chosenIdx = Number(btn.getAttribute('data-idx'));
        var isCorrect = chosenIdx === q.answer;
        qs.chosen = chosenIdx;
        qs.answered = true;
        qs.sessionTotal += 1;
        if (isCorrect) qs.sessionCorrect += 1;

        C7.State.recordAnswer(q.id, isCorrect, { mode: 'quick-spotter' });
        if (isCorrect) {
          C7.Audio.playCorrect();
          C7.Haptics.vibrate([12]);
        } else {
          C7.Audio.playWrong();
          C7.Haptics.vibrate([30, 35, 30]);
        }
        container.innerHTML = renderQuickSpotterCardInner();
        bindQuickSpotterEvents(container);
      };
    });
    var nextBtn = $('#qs-next-btn', container);
    if (nextBtn) {
      nextBtn.onclick = function () {
        C7.Audio.playTap();
        var nextQ = pickQuickSpotterQuestion(UI.quickSpotter.qId);
        UI.quickSpotter.qId = nextQ ? nextQ.id : null;
        UI.quickSpotter.chosen = null;
        UI.quickSpotter.answered = false;
        container.innerHTML = renderQuickSpotterCardInner();
        bindQuickSpotterEvents(container);
      };
    }
  }

  function renderHome() {
    setHeader({ title: 'Alberta Class 7', hideTabs: false });
    var st = C7.State.get();
    var readiness = C7.State.getReadiness();
    var streak = C7.State.getStreakStats();
    var activeSess = C7.State.getActiveSession();

    var todayStr = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
    var todayKey = new Date().toISOString().slice(0, 10);
    var todayAnswered = (st.days && st.days[todayKey] && st.days[todayKey].answered) || 0;
    var dailyGoal = (st.settings && st.settings.dailyGoal) || 15;
    var dailyPct = Math.min(100, Math.round((todayAnswered / dailyGoal) * 100));

    var order = (st.profile && st.profile.planTopicOrder && st.profile.planTopicOrder.length)
      ? st.profile.planTopicOrder
      : (C7.TOPICS || []).map(function (t) { return t.id; });
    var nextTopicId = order[0];
    for (var i = 0; i < order.length; i++) {
      if (!st.topics[order[i]] || !st.topics[order[i]].taught) {
        nextTopicId = order[i];
        break;
      }
    }
    var nextTopic = topicById(nextTopicId);
    var lessonProg = C7.State.getLessonProgress(nextTopicId);

    // Continue card
    var continueHtml = '';
    if (activeSess && activeSess.queue && activeSess.queue.length) {
      continueHtml =
        '<div class="card card-padded" style="border-left:4px solid var(--blue);margin-bottom:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
            '<div>' +
              '<span class="badge badge-blue">In Progress</span>' +
              '<h3 style="margin-top:6px;">Resume ' + esc(activeSess.title || activeSess.mode) + '</h3>' +
              '<p style="color:var(--secondary-label);font-size:0.875rem;">Question ' + (activeSess.index + 1) + ' of ' + activeSess.queue.length + '</p>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm" id="home-resume-quiz">Resume</button>' +
          '</div>' +
        '</div>';
    } else if (lessonProg && !lessonProg.completed && lessonProg.stepIndex > 0) {
      continueHtml =
        '<div class="card card-padded" style="border-left:4px solid var(--green);margin-bottom:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
            '<div>' +
              '<span class="badge badge-green">Class In Progress</span>' +
              '<h3 style="margin-top:6px;">' + esc(topicById(lessonProg.topicId || nextTopicId).shortName) + '</h3>' +
              '<p style="color:var(--secondary-label);font-size:0.875rem;">Step ' + (lessonProg.stepIndex + 1) + '</p>' +
            '</div>' +
            '<button type="button" class="btn btn-success btn-sm" id="home-resume-lesson" data-topic="' + esc(lessonProg.topicId || nextTopicId) + '">Continue</button>' +
          '</div>' +
        '</div>';
    }

    // Sub-stats for 2x2 tiles
    var unseenCount = (C7.Questions || []).filter(function (q) { return !st.answers[q.id] || !st.answers[q.id].seen; }).length;
    var bestExam = st.exams && st.exams.length
      ? Math.max.apply(null, st.exams.map(function (e) { return e.score || 0; })) + '%'
      : 'No attempts';
    var mistakesCount = Object.keys(st.answers || {}).filter(function (qid) {
      var a = st.answers[qid];
      return a && a.wrong > 0 && a.lastCorrect === false;
    }).length;
    var reviewCount = new Set([].concat(
      Object.keys(st.answers || {}).filter(function (qid) { return st.answers[qid] && st.answers[qid].lastCorrect === false; }),
      st.flags || [],
      st.bookmarks || []
    )).size;

    // Test countdown chip
    var testChip = '';
    if (st.profile && st.profile.testDate) {
      var daysLeft = Math.max(0, Math.ceil((new Date(st.profile.testDate).getTime() - Date.now()) / 86400000));
      testChip = '<span class="badge badge-purple" style="display:inline-flex;align-items:center;gap:4px;">' + svgIcon('calendar', 13) + '<span>' + daysLeft + 'd to test</span></span>';
    }

    // Recently missed
    var missedEntries = Object.keys(st.answers || {})
      .map(function (qid) { return { qid: qid, a: st.answers[qid] }; })
      .filter(function (x) { return x.a && x.a.wrong > 0 && x.a.lastCorrect === false; })
      .sort(function (a, b) { return (b.a.lastAt || 0) - (a.a.lastAt || 0); })
      .slice(0, 5);

    var isReady = readiness.score >= 83;
    var ringColor = isReady ? 'var(--green)' : (readiness.score >= 55 ? 'var(--orange)' : 'var(--blue)');
    var statusBadgeClass = isReady ? 'badge-green' : 'badge-blue';
    var statusBadgeText = isReady ? 'Test Ready' : 'In Training';
    var freezeAvail = (st.streakFreeze && st.streakFreeze.available) || 0;

    var html =
      '<div class="home-grid">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
            '<span style="color:var(--secondary-label);font-size:0.875rem;font-weight:500;">' + esc(todayStr) + '</span>' +
            '<span class="badge ' + statusBadgeClass + '">' + statusBadgeText + '</span>' +
          '</div>' +
          '<div class="card hero-card" style="flex-direction:column;align-items:stretch;margin-bottom:14px;">' +
            '<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">' +
              renderRingSVG(readiness.score, 116, 10, ringColor, 'Ready') +
              '<div class="hero-stats" style="flex:1;min-width:170px;">' +
                '<span class="badge ' + statusBadgeClass + '" style="margin-bottom:6px;">Readiness Monitor</span>' +
                '<p class="hero-verdict">' + esc(readiness.verdict) + '</p>' +
                '<p class="hero-sub" style="margin-bottom:0;">' + (isReady ? 'You are above the 83% Alberta Class 7 pass threshold.' : 'Aim for 83%+ across mastery, coverage, and practice exams.') + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="metric-pills-row">' +
              '<button type="button" class="metric-pill" data-metric="mastery" style="border:none;cursor:pointer;font:inherit;color:inherit;">' +
                '<div class="tabular-nums" style="font-weight:700;font-size:1rem;">' + readiness.avgMastery + '%</div>' +
                '<div style="font-size:0.75rem;color:var(--secondary-label);">Topic Mastery</div>' +
              '</button>' +
              '<button type="button" class="metric-pill" data-metric="coverage" style="border:none;cursor:pointer;font:inherit;color:inherit;">' +
                '<div class="tabular-nums" style="font-weight:700;font-size:1rem;">' + readiness.coverage + '%</div>' +
                '<div style="font-size:0.75rem;color:var(--secondary-label);">Bank Coverage</div>' +
              '</button>' +
              '<button type="button" class="metric-pill" data-metric="exams" style="border:none;cursor:pointer;font:inherit;color:inherit;">' +
                '<div class="tabular-nums" style="font-weight:700;font-size:1rem;">' + readiness.examScore + '%</div>' +
                '<div style="font-size:0.75rem;color:var(--secondary-label);">Best 3 Exams</div>' +
              '</button>' +
            '</div>' +
          '</div>' +
          continueHtml +
          '<div class="card card-padded" style="margin-bottom:14px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
              '<div style="display:flex;align-items:center;gap:14px;">' +
                renderRingSVG(dailyPct, 68, 6, 'var(--green)', todayAnswered + '/' + dailyGoal) +
                '<div>' +
                  '<div style="display:flex;align-items:center;gap:6px;font-weight:700;">' +
                    '<span style="color:var(--orange);display:inline-flex;">' + svgIcon('flame', 16) + '</span>' +
                    '<span>' + (streak.current || 0) + '-day streak</span>' +
                  '</div>' +
                  '<div style="display:flex;align-items:center;gap:8px;color:var(--secondary-label);font-size:0.82rem;margin-top:3px;">' +
                    '<span>Best ' + (streak.longest || 0) + 'd</span>' +
                    '<span>·</span>' +
                    '<span style="display:inline-flex;align-items:center;gap:3px;"><span style="color:var(--teal);display:inline-flex;">' + svgIcon('snowflake', 13) + '</span>' + freezeAvail + ' freeze</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              testChip +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div class="section-header"><h2 class="section-title">Start Training</h2></div>' +
          '<div class="quick-actions-grid" style="margin-bottom:16px;">' +
            '<button type="button" class="action-tile tile-pop" id="tile-class">' +
              iconBadge('class', 'blue') +
              '<span class="action-tile-title">Class Mode</span>' +
              '<span class="action-tile-meta">Next: ' + esc(nextTopic.shortName) + '</span>' +
            '</button>' +
            '<button type="button" class="action-tile tile-pop" id="tile-smart">' +
              iconBadge('smart', 'purple') +
              '<span class="action-tile-title">Smart Practice</span>' +
              '<span class="action-tile-meta">' + unseenCount + ' unseen left</span>' +
            '</button>' +
            '<button type="button" class="action-tile tile-pop" id="tile-exam">' +
              iconBadge('exam', 'green') +
              '<span class="action-tile-title">Exam Mode</span>' +
              '<span class="action-tile-meta">Best: ' + esc(bestExam) + '</span>' +
            '</button>' +
            '<button type="button" class="action-tile tile-pop" id="tile-review">' +
              iconBadge('review', 'orange') +
              '<span class="action-tile-title">Review</span>' +
              '<span class="action-tile-meta">' + reviewCount + ' queued (' + mistakesCount + ' missed)</span>' +
            '</button>' +
          '</div>' +
          '<div class="card card-padded" id="quick-spotter-card" style="margin-bottom:16px;">' +
            renderQuickSpotterCardInner() +
          '</div>' +
          (missedEntries.length
            ? '<div class="section-header"><h2 class="section-title">Recently Missed</h2></div>' +
              '<div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:8px;margin-bottom:16px;">' +
                missedEntries.map(function (m) {
                  var q = questionById(m.qid);
                  if (!q) return '';
                  return '<button type="button" class="card card-padded home-missed-card" data-qid="' + esc(q.id) + '" style="min-width:220px;max-width:240px;text-align:left;flex-shrink:0;">' +
                    '<span class="badge badge-orange" style="margin-bottom:6px;">' + esc(topicById(q.topic).shortName) + '</span>' +
                    '<div style="font-size:0.875rem;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">' + esc(q.q) + '</div>' +
                  '</button>';
                }).join('') +
              '</div>'
            : '') +
          '<div class="section-header"><h2 class="section-title">Interactive Labs &amp; Tools</h2></div>' +
          '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:8px;">' +
            '<button type="button" class="action-tile tile-pop home-lab-tile" data-sub="stopping-sim" style="padding:12px;">' +
              iconBadge('custom', 'teal') +
              '<span class="action-tile-title" style="font-size:0.9rem;">Stopping Lab</span>' +
              '<span class="action-tile-meta">Speed &amp; ice distance</span>' +
            '</button>' +
            '<button type="button" class="action-tile tile-pop home-lab-tile" data-sub="demerit-calc" style="padding:12px;">' +
              iconBadge('cram', 'red') +
              '<span class="action-tile-title" style="font-size:0.9rem;">Demerit Calc</span>' +
              '<span class="action-tile-meta">GDL 8 vs Full 15</span>' +
            '</button>' +
            '<button type="button" class="action-tile tile-pop home-lab-tile" data-sub="row-sandbox" style="padding:12px;">' +
              iconBadge('review', 'blue') +
              '<span class="action-tile-title" style="font-size:0.9rem;">Rule Sandbox</span>' +
              '<span class="action-tile-meta">8 animated scenes</span>' +
            '</button>' +
            '<button type="button" class="action-tile tile-pop home-lab-tile" data-sub="registry-checklist" style="padding:12px;">' +
              iconBadge('exam', 'green') +
              '<span class="action-tile-title" style="font-size:0.9rem;">Exam Checklist</span>' +
              '<span class="action-tile-meta">ID, fees &amp; pass rules</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var sc = $('#screen-container');
    sc.innerHTML = html;
    animateRings(sc);
    $$('.ring-pct', sc).forEach(function (el) {
      animateCounter(el, Number(el.getAttribute('data-target')), '%');
    });

    $$('.metric-pill[data-metric]', sc).forEach(function (btn) {
      btn.onclick = function () {
        C7.Audio.playTap();
        openMetricSheet(btn.getAttribute('data-metric'), readiness);
      };
    });

    bindQuickSpotterEvents($('#quick-spotter-card', sc));

    var resQuiz = $('#home-resume-quiz', sc);
    if (resQuiz) resQuiz.onclick = function () { resumeActiveQuiz(); };
    var resLesson = $('#home-resume-lesson', sc);
    if (resLesson) resLesson.onclick = function () { startLesson(resLesson.getAttribute('data-topic')); };

    $('#tile-class', sc).onclick = function () { C7.Audio.playTap(); setActiveTab('class'); };
    $('#tile-smart', sc).onclick = function () { C7.Audio.playTap(); startQuizMode('smart', { count: 15, title: 'Smart Practice' }); };
    $('#tile-exam', sc).onclick = function () { C7.Audio.playTap(); startQuizMode('exam', { count: 30, title: 'Exam Simulation' }); };
    $('#tile-review', sc).onclick = function () { C7.Audio.playTap(); startQuizMode('review', { title: 'Review Mistakes' }); };

    $$('.home-missed-card', sc).forEach(function (btn) {
      btn.onclick = function () {
        var q = questionById(btn.getAttribute('data-qid'));
        if (q) startQuizMode('practice', { queue: [q], title: 'Redo Missed Question' });
      };
    });

    $$('.home-lab-tile', sc).forEach(function (btn) {
      btn.onclick = function () {
        C7.Audio.playTap();
        openSubview(btn.getAttribute('data-sub'), 'home');
      };
    });
  }

  /* --------------------------------------------------------------------------
   * TAB 2: CLASS MODE (Lesson Map + Interactive Lesson Player)
   * -------------------------------------------------------------------------- */
  function renderClassMap() {
    setHeader({ title: 'Class Mode', hideTabs: false });
    var st = C7.State.get();
    var order = (st.profile && st.profile.planTopicOrder && st.profile.planTopicOrder.length)
      ? st.profile.planTopicOrder
      : (C7.TOPICS || []).map(function (t) { return t.id; });

    var recommendedId = order[0];
    for (var i = 0; i < order.length; i++) {
      if (!st.topics[order[i]] || !st.topics[order[i]].taught) {
        recommendedId = order[i];
        break;
      }
    }

    var cards = order.map(function (tid, idx) {
      var t = topicById(tid);
      var lesson = C7.Lessons && C7.Lessons[tid];
      var mastery = C7.State.getTopicMastery(tid);
      var taught = !!(st.topics[tid] && st.topics[tid].taught);
      var prog = C7.State.getLessonProgress(tid);
      var isRec = tid === recommendedId && !taught;
      var btnLabel = taught ? 'Review Class' : (prog && prog.stepIndex > 0 ? 'Continue' : 'Start Class');

      return '<div class="card card-padded stagger-item" style="margin-bottom:12px;' + (isRec ? 'border:2px solid var(--blue);' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">' +
          '<div style="display:flex;gap:12px;align-items:flex-start;min-width:0;flex:1;">' +
            topicIconBadge(tid) +
            '<div style="min-width:0;">' +
              '<div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;flex-wrap:wrap;">' +
                '<span class="badge ' + (taught ? 'badge-green' : (isRec ? 'badge-blue' : 'badge-neutral')) + '">' +
                  (taught ? 'Taught' : (isRec ? 'Recommended Next' : 'Lesson ' + (idx + 1))) +
                '</span>' +
                '<span style="font-size:0.8rem;color:var(--secondary-label);">' + (lesson ? lesson.estimatedMinutes : 8) + ' min</span>' +
              '</div>' +
              '<h3 style="font-size:1.05rem;">' + esc(t.name) + '</h3>' +
              '<p style="color:var(--secondary-label);font-size:0.85rem;margin-top:2px;">' + esc(lesson ? lesson.subtitle : t.description) + '</p>' +
            '</div>' +
          '</div>' +
          '<div style="text-align:right;flex-shrink:0;">' +
            '<div class="tabular-nums" style="font-weight:700;color:var(--blue);">' + mastery + '%</div>' +
            '<div style="font-size:0.75rem;color:var(--secondary-label);">Mastery</div>' +
          '</div>' +
        '</div>' +
        '<div class="progress-bar" style="margin:10px 0 12px;"><div class="progress-fill" style="width:' + mastery + '%;"></div></div>' +
        '<button type="button" class="btn ' + (isRec ? 'btn-primary' : 'btn-secondary') + ' btn-block btn-sm class-start-btn" data-topic="' + esc(tid) + '">' + btnLabel + '</button>' +
      '</div>';
    }).join('');

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="section-header"><h2 class="section-title">Guided Lessons (9 Topics)</h2></div>' +
      '<div class="desktop-grid-2">' + cards + '</div>';

    $$('.class-start-btn', sc).forEach(function (btn) {
      btn.onclick = function () {
        C7.Audio.playTap();
        startLesson(btn.getAttribute('data-topic'));
      };
    });
  }

  function startLesson(topicId) {
    var lesson = C7.Lessons && C7.Lessons[topicId];
    if (!lesson) {
      showToast('Lesson not found');
      return;
    }
    var saved = C7.State.getLessonProgress(topicId);
    var stepIndex = (saved && !saved.completed && typeof saved.stepIndex === 'number') ? saved.stepIndex : 0;
    if (stepIndex >= lesson.steps.length) stepIndex = 0;

    UI.currentView = 'lesson';
    UI.lessonSession = {
      topicId: topicId,
      lesson: lesson,
      stepIndex: stepIndex,
      xp: (saved && saved.xp) || 0,
      streak: 0,
      checksPassed: 0,
      checksTotal: 0,
      wrapupQuizMode: false
    };
    renderLessonStep();
  }

  function typeTutorText(el, fullText) {
    clearInterval(UI.typingTimer);
    var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el) return;
    if (prefersReduced) {
      el.textContent = fullText;
      return;
    }
    var words = String(fullText || '').split(' ');
    var i = 0;
    el.textContent = '';
    UI.typingTimer = setInterval(function () {
      i += 2;
      el.textContent = words.slice(0, i).join(' ');
      if (i >= words.length) {
        clearInterval(UI.typingTimer);
        el.textContent = fullText;
      }
    }, 55);
    el.onclick = function () {
      clearInterval(UI.typingTimer);
      el.textContent = fullText;
    };
  }

  function renderLessonStep() {
    var ls = UI.lessonSession;
    if (!ls) return;
    var lesson = ls.lesson;
    var st = C7.State.get();
    var order = (st.profile && st.profile.planTopicOrder && st.profile.planTopicOrder.length) ? st.profile.planTopicOrder : (C7.TOPICS || []).map(function (t) { return t.id; });
    var lessonNum = Math.max(1, order.indexOf(ls.topicId) + 1);

    setHeader({
      title: topicById(ls.topicId).shortName,
      leftLabel: 'Exit',
      onLeft: function () {
        clearInterval(UI.typingTimer);
        C7.State.saveLessonProgress(ls.topicId, {
          topicId: ls.topicId,
          stepIndex: ls.stepIndex,
          xp: ls.xp,
          completed: false
        });
        UI.currentView = 'tab';
        setActiveTab('class');
      },
      hideTabs: true
    });

    // Save current step for resume
    C7.State.saveLessonProgress(ls.topicId, {
      topicId: ls.topicId,
      stepIndex: ls.stepIndex,
      xp: ls.xp,
      completed: false
    });

    var sc = $('#screen-container');

    // Wrap-up screen if past last step
    if (ls.stepIndex >= lesson.steps.length) {
      renderLessonWrapup(ls);
      return;
    }

    var step = lesson.steps[ls.stepIndex];
    var dots = lesson.steps.map(function (_, idx) {
      var color = idx < ls.stepIndex ? 'var(--green)' : (idx === ls.stepIndex ? 'var(--blue)' : 'var(--fill)');
      return '<span style="flex:1;height:5px;border-radius:3px;background:' + color + ';transition:background 0.25s;"></span>';
    }).join('');

    var topMeta =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
        '<span class="badge badge-blue">Lesson ' + lessonNum + ' of 9 · Step ' + (ls.stepIndex + 1) + '/' + lesson.steps.length + '</span>' +
        '<div style="display:flex;gap:8px;align-items:center;">' +
          (ls.streak > 0 ? '<span class="badge badge-orange">🔥 ' + ls.streak + '</span>' : '') +
          '<span class="badge badge-green tabular-nums">+' + ls.xp + ' XP</span>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:4px;margin-bottom:14px;">' + dots + '</div>' +
      '<div class="tutor-bubble" style="margin-bottom:14px;">' +
        '<div class="tutor-avatar" aria-hidden="true">🎓</div>' +
        '<div id="lesson-tutor-text" style="flex:1;font-size:0.95rem;line-height:1.45;cursor:pointer;" title="Tap to reveal full message"></div>' +
      '</div>';

    var body = '';
    if (step.type === 'teach') {
      var signHtml = step.sign ? '<div class="quiz-sign-wrap" style="margin:14px auto;">' + C7.Signs.render(step.sign) + '</div>' : '';
      body =
        '<div class="card card-padded">' +
          '<span class="badge badge-teal" style="margin-bottom:8px;">Concept</span>' +
          '<h2 style="margin-bottom:10px;">' + esc(step.heading) + '</h2>' +
          signHtml +
          '<p style="line-height:1.6;margin-bottom:18px;">' + esc(step.body) + '</p>' +
          '<button type="button" class="btn btn-primary btn-block" id="lesson-next-btn">Next</button>' +
        '</div>';
    } else if (step.type === 'watch') {
      var scen = C7.Scenarios && C7.Scenarios[step.scenarioId];
      body =
        '<div class="card card-padded">' +
          '<span class="badge badge-purple" style="margin-bottom:8px;">Watch &amp; Notice</span>' +
          '<h2 style="margin-bottom:10px;">' + esc(step.heading) + '</h2>' +
          '<div class="scenario-stage" id="lesson-scenario-stage" style="margin-bottom:10px;"></div>' +
          '<p style="font-size:0.9rem;color:var(--secondary-label);margin-bottom:14px;">' + esc(step.caption || (scen && scen.caption) || '') + '</p>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-secondary" id="lesson-replay-btn">↻ Replay</button>' +
            '<button type="button" class="btn btn-primary" id="lesson-next-btn" style="flex:1;">Got it, Next</button>' +
          '</div>' +
        '</div>';
    } else if (step.type === 'exercise') {
      body =
        '<div class="card card-padded">' +
          '<span class="badge badge-orange" style="margin-bottom:8px;">Your Turn</span>' +
          '<h2 style="margin-bottom:10px;">' + esc(step.heading) + '</h2>' +
          '<div id="lesson-exercise-mount"></div>' +
          '<button type="button" class="btn btn-primary btn-block" id="lesson-next-btn" style="margin-top:14px;" hidden>Continue</button>' +
        '</div>';
    } else if (step.type === 'checkpoint') {
      var q = findCheckpointQuestion(step, ls.topicId);
      ls._activeCheckQ = q;
      ls._checkAttemptedWrong = false;
      body = renderCheckpointCard(step, q);
    }

    sc.innerHTML = topMeta + body;
    typeTutorText($('#lesson-tutor-text', sc), step.tutor || '');

    if (step.type === 'watch') {
      var stage = $('#lesson-scenario-stage', sc);
      var scenObj = C7.Scenarios && C7.Scenarios[step.scenarioId];
      if (scenObj && stage) {
        scenObj.render(stage);
        var rep = $('#lesson-replay-btn', sc);
        if (rep) rep.onclick = function () {
          C7.Audio.playTap();
          stage.innerHTML = '';
          requestAnimationFrame(function () { scenObj.render(stage); });
        };
      }
    }

    if (step.type === 'exercise') {
      var mount = $('#lesson-exercise-mount', sc);
      var nextBtnEx = $('#lesson-next-btn', sc);
      if (C7.Exercises && typeof C7.Exercises.renderExercise === 'function') {
        C7.Exercises.renderExercise(step.exerciseId, mount, function (passed) {
          if (passed) {
            ls.xp += 15;
            ls.streak++;
            ls.checksPassed++;
            ls.checksTotal++;
            C7.Audio.playCorrect();
            if (nextBtnEx) nextBtnEx.hidden = false;
          } else {
            ls.streak = 0;
            C7.Audio.playWrong();
          }
        });
      } else {
        if (nextBtnEx) nextBtnEx.hidden = false;
      }
    }

    if (step.type === 'checkpoint') {
      bindCheckpointHandlers(sc, ls, step);
    }

    var nextBtn = $('#lesson-next-btn', sc);
    if (nextBtn && step.type !== 'checkpoint') {
      nextBtn.onclick = function () {
        C7.Audio.playTap();
        if (step.type === 'teach' || step.type === 'watch') ls.xp += 10;
        ls.stepIndex++;
        renderLessonStep();
        global.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
  }

  function findCheckpointQuestion(step, topicId) {
    if (step.questionId) {
      var exact = questionById(step.questionId);
      if (exact) return exact;
    }
    var pool = (C7.Questions || []).filter(function (q) { return q.topic === topicId; });
    return pool[Math.floor(Math.random() * pool.length)] || (C7.Questions && C7.Questions[0]);
  }

  function renderCheckpointCard(step, q) {
    var letters = ['A', 'B', 'C', 'D'];
    return (
      '<div class="card card-padded" id="cp-card">' +
        '<span class="badge badge-blue" style="margin-bottom:8px;">Quick Check</span>' +
        '<h2 style="margin-bottom:10px;">' + esc(step.heading) + '</h2>' +
        (q.sign ? '<div class="quiz-sign-wrap" style="margin:10px auto;">' + C7.Signs.render(q.sign) + '</div>' : '') +
        '<p class="quiz-question-text" style="margin-bottom:14px;">' + esc(q.q) + '</p>' +
        '<div class="quiz-options">' +
          q.options.map(function (opt, idx) {
            return '<button type="button" class="quiz-option cp-opt-btn" data-idx="' + idx + '">' +
              '<span class="option-key">' + letters[idx] + '</span>' +
              '<span class="option-text">' + esc(opt) + '</span>' +
              '<span class="option-icon" aria-hidden="true"></span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div id="cp-feedback" style="margin-top:14px;" hidden></div>' +
      '</div>'
    );
  }

  function bindCheckpointHandlers(sc, ls, step) {
    var q = ls._activeCheckQ;
    var buttons = $$('.cp-opt-btn', sc);
    var fb = $('#cp-feedback', sc);

    buttons.forEach(function (btn) {
      btn.onclick = function () {
        var idx = Number(btn.getAttribute('data-idx'));
        var isCorrect = idx === q.answer;
        C7.State.recordAnswer(q.id, isCorrect, { mode: 'class' });

        if (isCorrect) {
          buttons.forEach(function (b) { b.disabled = true; });
          btn.classList.add('is-correct');
          $('.option-icon', btn).textContent = '✓';
          ls.xp += 15;
          ls.streak++;
          ls.checksPassed++;
          ls.checksTotal++;
          C7.Audio.playCorrect();
          C7.Haptics.vibrate([15]);
          typeTutorText($('#lesson-tutor-text', sc), 'Nice! You nailed that one.');
          fb.hidden = false;
          fb.innerHTML =
            '<div class="explanation-box">' +
              '<p style="margin-bottom:10px;">' + esc(q.explanation) + '</p>' +
              '<button type="button" class="btn btn-primary btn-block" id="cp-continue-btn">Continue</button>' +
            '</div>';
          $('#cp-continue-btn', sc).onclick = function () {
            ls._inFollowup = false;
            ls.stepIndex++;
            renderLessonStep();
          };
        } else {
          // Wrong: NEVER bounce back! Show the right answer, re-explain, and offer a follow-up or Continue
          buttons.forEach(function (b) { b.disabled = true; });
          btn.classList.add('is-wrong');
          $('.option-icon', btn).textContent = '✕';
          if (buttons[q.answer]) {
            buttons[q.answer].classList.add('is-correct');
            $('.option-icon', buttons[q.answer]).textContent = '✓';
          }
          ls.streak = 0;
          ls.checksTotal++;
          C7.Audio.playWrong();
          C7.Haptics.vibrate([30, 40, 30]);
          var reExplain = step.reExplain || q.simple || q.explanation;
          typeTutorText($('#lesson-tutor-text', sc), 'Not quite — let\'s look at it another way: ' + reExplain);

          // Offer a variant question from the same topic if not already in a follow-up
          var pool = !ls._inFollowup
            ? (C7.Questions || []).filter(function (cand) { return cand.topic === ls.topicId && cand.id !== q.id; })
            : [];
          var variantQ = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
          fb.hidden = false;
          fb.innerHTML =
            '<div class="trap-callout" style="margin-bottom:12px;">' +
              '<strong>Let\'s lock this in:</strong> ' + esc(reExplain) +
            '</div>' +
            '<div class="btn-row">' +
              (variantQ ? '<button type="button" class="btn btn-secondary" id="cp-variant-btn" style="flex:1;">Try Follow-Up Check</button>' : '') +
              '<button type="button" class="btn btn-primary" id="cp-continue-btn" style="flex:1;">Continue</button>' +
            '</div>';

          var vBtn = $('#cp-variant-btn', sc);
          if (vBtn && variantQ) {
            vBtn.onclick = function () {
              ls._inFollowup = true;
              ls._activeCheckQ = variantQ;
              $('#cp-card', sc).outerHTML = renderCheckpointCard(
                { heading: step.variantPrompt || 'Follow-up Check' },
                variantQ
              );
              bindCheckpointHandlers(sc, ls, step);
            };
          }
          var cBtn = $('#cp-continue-btn', sc);
          if (cBtn) {
            cBtn.onclick = function () {
              ls._inFollowup = false;
              ls.stepIndex++;
              renderLessonStep();
            };
          }
        }
      };
    });
  }

  function renderLessonWrapup(ls) {
    var sc = $('#screen-container');
    var takeaways = ls.lesson.takeaways || [];
    sc.innerHTML =
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<span class="badge badge-green" style="margin-bottom:8px;">Lesson Complete</span>' +
        '<h2 style="margin-bottom:10px;">' + esc(ls.lesson.title) + ' — Key Takeaways</h2>' +
        '<ul style="padding-left:20px;display:grid;gap:8px;margin-bottom:16px;">' +
          takeaways.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
        '</ul>' +
        '<div style="display:flex;gap:10px;margin-bottom:16px;">' +
          '<div class="card card-elevated card-padded" style="flex:1;text-align:center;">' +
            '<div class="tabular-nums" style="font-size:1.3rem;font-weight:700;color:var(--green);">+' + ls.xp + '</div>' +
            '<div style="font-size:0.8rem;color:var(--secondary-label);">XP Earned</div>' +
          '</div>' +
          '<div class="card card-elevated card-padded" style="flex:1;text-align:center;">' +
            '<div class="tabular-nums" style="font-size:1.3rem;font-weight:700;color:var(--blue);">' + ls.checksPassed + '/' + Math.max(1, ls.checksTotal) + '</div>' +
            '<div style="font-size:0.8rem;color:var(--secondary-label);">Checks Passed</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-block" id="wrapup-5q-btn" style="margin-bottom:10px;">Confirm with 5 Topic Questions</button>' +
        '<button type="button" class="btn btn-secondary btn-block" id="wrapup-finish-btn">Mark Taught &amp; Return to Map</button>' +
      '</div>';

    C7.State.recordClassCompletion(ls.topicId, {
      stepsDone: ls.lesson.steps.length,
      checksPassed: ls.checksPassed,
      completed: true
    });
    C7.State.saveLessonProgress(ls.topicId, { topicId: ls.topicId, stepIndex: ls.lesson.steps.length, xp: ls.xp, completed: true });
    C7.Audio.playComplete();
    launchConfetti();

    $('#wrapup-5q-btn', sc).onclick = function () {
      var pool = (C7.Questions || []).filter(function (q) { return q.topic === ls.topicId; });
      pool.sort(function () { return Math.random() - 0.5; });
      startQuizMode('practice', { queue: pool.slice(0, 5), title: topicById(ls.topicId).shortName + ' Check' });
    };
    $('#wrapup-finish-btn', sc).onclick = function () {
      setActiveTab('class');
    };
  }

  /* --------------------------------------------------------------------------
   * TAB 3: PRACTICE LAUNCHER & SHARED QUIZ ENGINE
   * -------------------------------------------------------------------------- */
  function renderPracticeLauncher() {
    setHeader({ title: 'Practice', hideTabs: false });
    var st = C7.State.get();
    var reviewCount = new Set([].concat(
      Object.keys(st.answers || {}).filter(function (qid) { return st.answers[qid] && st.answers[qid].lastCorrect === false; }),
      st.flags || [],
      st.bookmarks || []
    )).size;

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="desktop-grid-2">' +
        '<div>' +
          '<div class="section-header"><h2 class="section-title">Core Modes</h2></div>' +
          '<div class="list-group" style="margin-bottom:16px;">' +
            '<button type="button" class="list-row list-row-interactive" id="mode-smart">' +
              iconBadge('smart', 'purple') +
              '<span class="list-row-main"><span class="list-row-title">Smart Mode</span><span class="list-row-subtitle">Adaptive queue: targets mistakes &amp; weak topics live</span></span>' +
              '<span class="chevron-right">›</span>' +
            '</button>' +
            '<button type="button" class="list-row list-row-interactive" id="mode-exam">' +
              iconBadge('exam', 'green') +
              '<span class="list-row-main"><span class="list-row-title">Exam Simulation</span><span class="list-row-subtitle">30 questions · Pass at 25/30 · Auto-stops at 25 correct or 6 wrong</span></span>' +
              '<span class="chevron-right">›</span>' +
            '</button>' +
            '<button type="button" class="list-row list-row-interactive" id="mode-review">' +
              iconBadge('review', 'orange') +
              '<span class="list-row-main"><span class="list-row-title">Review Mode</span><span class="list-row-subtitle">' + reviewCount + ' missed, flagged &amp; bookmarked questions</span></span>' +
              '<span class="chevron-right">›</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div class="section-header"><h2 class="section-title">Practice Set Length</h2></div>' +
          '<div class="card card-padded" style="margin-bottom:16px;">' +
            '<p style="color:var(--secondary-label);font-size:0.875rem;margin-bottom:12px;">Instant feedback, unseen questions first, 5s Undo, and memory hooks.</p>' +
            '<div class="btn-row" style="flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-secondary prac-len-btn" data-len="10">10 Qs</button>' +
              '<button type="button" class="btn btn-secondary prac-len-btn" data-len="20">20 Qs</button>' +
              '<button type="button" class="btn btn-secondary prac-len-btn" data-len="30">30 Qs</button>' +
              '<button type="button" class="btn btn-secondary prac-len-btn" data-len="all">All (' + (C7.Questions || []).length + ')</button>' +
            '</div>' +
          '</div>' +
          '<div class="section-header"><h2 class="section-title">Special Drills</h2></div>' +
          '<div class="list-group">' +
            '<button type="button" class="list-row list-row-interactive" id="mode-cram">' +
              iconBadge('cram', 'red') +
              '<span class="list-row-main"><span class="list-row-title">Cram Mode (50 Qs)</span><span class="list-row-subtitle">Rapid-fire 0.4s flash for the night before</span></span>' +
              '<span class="chevron-right">›</span>' +
            '</button>' +
            '<button type="button" class="list-row list-row-interactive" id="mode-custom">' +
              iconBadge('custom', 'teal') +
              '<span class="list-row-main"><span class="list-row-title">Custom Quiz Builder</span><span class="list-row-subtitle">Pick topics, count, difficulty &amp; saved recipes</span></span>' +
              '<span class="chevron-right">›</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    $('#mode-smart', sc).onclick = function () { startQuizMode('smart', { count: 15, title: 'Smart Practice' }); };
    $('#mode-exam', sc).onclick = function () { startQuizMode('exam', { count: 30, title: 'Exam Simulation' }); };
    $('#mode-review', sc).onclick = function () { startQuizMode('review', { title: 'Review Mode' }); };
    $('#mode-cram', sc).onclick = function () { startQuizMode('cram', { count: 50, title: 'Cram Mode' }); };
    $('#mode-custom', sc).onclick = function () { openSubview('custom-builder'); };
    $$('.prac-len-btn', sc).forEach(function (btn) {
      btn.onclick = function () {
        var len = btn.getAttribute('data-len');
        var count = len === 'all' ? (C7.Questions || []).length : Number(len);
        startQuizMode('practice', { count: count, title: 'Practice (' + (len === 'all' ? 'All' : count + ' Qs') + ')' });
      };
    });
  }

  function buildQueueForMode(mode, opts) {
    opts = opts || {};
    if (opts.queue && opts.queue.length) return opts.queue.slice();
    var all = (C7.Questions || []).slice();
    var st = C7.State.get();

    if (mode === 'exam') {
      all.sort(function () { return Math.random() - 0.5; });
      return all.slice(0, 30);
    }
    if (mode === 'smart') {
      return C7.State.buildSmartQueue(all, opts.count || 15);
    }
    if (mode === 'review') {
      var idSet = new Set([].concat(
        Object.keys(st.answers || {}).filter(function (qid) { return st.answers[qid] && st.answers[qid].lastCorrect === false; }),
        st.flags || [],
        st.bookmarks || []
      ));
      var filtered = all.filter(function (q) { return idSet.has(q.id); });
      if (!filtered.length) return [];
      filtered.sort(function () { return Math.random() - 0.5; });
      return filtered.slice(0, opts.count || 30);
    }
    if (mode === 'cram') {
      all.sort(function () { return Math.random() - 0.5; });
      return all.slice(0, opts.count || 50);
    }
    // Practice: unseen first
    var unseen = all.filter(function (q) { return !st.answers[q.id] || !st.answers[q.id].seen; });
    var seen = all.filter(function (q) { return st.answers[q.id] && st.answers[q.id].seen; });
    unseen.sort(function () { return Math.random() - 0.5; });
    seen.sort(function () { return Math.random() - 0.5; });
    return unseen.concat(seen).slice(0, opts.count || 20);
  }

  function startQuizMode(mode, opts) {
    opts = opts || {};
    var queue = buildQueueForMode(mode, opts);
    if (!queue.length) {
      showToast('No questions in Review queue yet — great job!');
      return;
    }
    var st = C7.State.get();
    var session = {
      mode: mode,
      title: opts.title || mode,
      queue: queue.map(function (q) { return q.id; }),
      index: 0,
      responses: {}, // qId -> { chosen, isCorrect, tagged }
      flags: [],
      startedAt: Date.now(),
      zenMode: !!(st.settings && st.settings.zenMode),
      consecutiveTopicMisses: {},
      sessionStreak: 0,
      finishedEarly: false
    };
    C7.State.setActiveSession(session);
    UI.currentView = 'quiz';
    renderQuizSession();
  }

  function resumeActiveQuiz() {
    var sess = C7.State.getActiveSession();
    if (!sess || !sess.queue || !sess.queue.length) {
      showToast('No active session to resume.');
      return;
    }
    UI.currentView = 'quiz';
    renderQuizSession();
  }

  function renderQuizSession() {
    clearInterval(UI.quizTimerInterval);
    clearTimeout(UI.undoTimer);
    clearTimeout(UI.autoAdvanceTimer);

    var sess = C7.State.getActiveSession();
    if (!sess || !sess.queue || !sess.queue.length) {
      setActiveTab('practice');
      return;
    }

    var qId = sess.queue[sess.index];
    var q = questionById(qId);
    if (!q) {
      finishQuizSession(sess);
      return;
    }

    if (UI.isSpeaking && UI.speakingQId && UI.speakingQId !== qId) {
      C7.Speech.stop();
      UI.isSpeaking = false;
      UI.speakingQId = null;
    }

    var st = C7.State.get();
    var isExam = sess.mode === 'exam';
    var isCram = sess.mode === 'cram';
    var resp = sess.responses[qId];
    var isFlagged = sess.flags.indexOf(qId) !== -1 || C7.State.isFlagged(qId);
    var isBookmarked = C7.State.isBookmarked(qId);

    var correctCount = 0;
    var wrongCount = 0;
    sess.queue.forEach(function (id) {
      var r = sess.responses[id];
      if (r) {
        if (r.isCorrect) correctCount++;
        else wrongCount++;
      }
    });
    var sessionStreak = sess.sessionStreak || 0;

    setHeader({
      title: sess.title || 'Quiz',
      leftLabel: 'Exit',
      onLeft: function () { openQuizExitSheet(sess); },
      rightLabel: sess.zenMode ? 'Zen On' : 'Zen',
      onRight: function () {
        sess.zenMode = !sess.zenMode;
        C7.State.setActiveSession(sess);
        showToast(sess.zenMode ? 'Zen Mode On: timer & score hidden' : 'Zen Mode Off');
        renderQuizSession();
      },
      hideTabs: true
    });

    // Progress header (segmented color-coded cells when <= 30 questions)
    var progressHtml = '';
    if (sess.queue.length <= 30) {
      var cells = sess.queue.map(function (id, idx) {
        var r = sess.responses[id];
        var flaggedCell = sess.flags.indexOf(id) !== -1 || C7.State.isFlagged(id);
        var cls = 'progress-cell';
        var bg = 'var(--fill)';
        var extraStyle = '';
        if (sess.zenMode) {
          if (idx === sess.index) { cls += ' is-current'; bg = 'var(--blue)'; }
          else if (r) { cls += ' is-answered'; bg = 'rgba(0,122,255,0.45)'; }
        } else {
          if (idx === sess.index) { cls += ' is-current'; bg = 'var(--blue)'; }
          else if (r && r.isCorrect) { cls += ' is-correct'; bg = 'var(--green)'; }
          else if (r && !r.isCorrect) { cls += ' is-wrong'; bg = 'var(--red)'; }
          if (flaggedCell) {
            cls += ' is-flagged';
            extraStyle = 'box-shadow:0 0 0 1.5px var(--orange);';
          }
        }
        return '<span class="' + cls + '" style="flex:1;height:6px;border-radius:3px;background:' + bg + ';' + extraStyle + '"></span>';
      }).join('');
      progressHtml = '<div style="display:flex;gap:3px;margin-bottom:8px;">' + cells + '</div>';
    } else {
      var pct = Math.round(((sess.index + (resp ? 1 : 0)) / sess.queue.length) * 100);
      progressHtml = '<div class="progress-bar" style="margin-bottom:8px;"><div class="progress-fill" style="width:' + pct + '%;"></div></div>';
    }

    // Live Quiz HUD (hidden in Zen Mode)
    var hudHtml = '';
    if (!sess.zenMode) {
      var hudPopCls = UI.hudUpdated ? ' is-updated' : '';
      var correctLabel = isExam ? ('✓ ' + correctCount + '/25 to pass') : ('✓ ' + correctCount + ' Correct');
      var wrongLabel = isExam ? ('✕ ' + wrongCount + '/6 limit') : ('✕ ' + wrongCount + ' Wrong');
      var wrongPillCls = ((isExam && wrongCount >= 4) || (!isExam && wrongCount > 0)) ? 'hud-pill-red' : 'hud-pill-orange';
      var failPipsHtml = '';
      if (isExam) {
        failPipsHtml = '<span class="fail-pips" aria-label="' + wrongCount + ' of 6 wrong answers used">';
        for (var p = 0; p < 6; p++) {
          failPipsHtml += '<span class="fail-pip' + (p < wrongCount ? ' is-used' : '') + '"></span>';
        }
        failPipsHtml += '</span>';
      }
      var streakHtml = sessionStreak >= 2
        ? '<span class="hud-pill hud-pill-orange' + hudPopCls + '">🔥 ' + sessionStreak + ' in a row</span>'
        : '';
      var mapBtnHtml = '<button type="button" class="hud-pill hud-pill-blue" id="quiz-map-btn" aria-label="Open question map">⊞ Grid / Map</button>';

      var examBannerHtml = '';
      if (isExam) {
        if (wrongCount === 5) {
          examBannerHtml += '<div class="hud-pill hud-pill-red hud-pill-pulse" style="width:100%;justify-content:center;">🚨 Final warning: 1 more wrong answer ends the exam!</div>';
        } else if (wrongCount === 4) {
          examBannerHtml += '<div class="hud-pill hud-pill-red hud-pill-pulse" style="width:100%;justify-content:center;">⚠️ Careful: 2 wrong answers left before exam auto-fails at 6!</div>';
        }
        if (correctCount >= 22 && correctCount < 25) {
          examBannerHtml += '<div class="hud-pill hud-pill-green" style="width:100%;justify-content:center;">🎯 Almost there: ' + (25 - correctCount) + ' more correct to pass!</div>';
        }
      }

      hudHtml =
        '<div class="quiz-hud">' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
            '<span class="hud-pill hud-pill-green' + hudPopCls + '">' + correctLabel + '</span>' +
            '<span class="hud-pill ' + wrongPillCls + hudPopCls + '">' + wrongLabel + failPipsHtml + '</span>' +
            streakHtml +
          '</div>' +
          mapBtnHtml +
          examBannerHtml +
        '</div>';
    }
    UI.hudUpdated = false;

    var elapsedSec = Math.floor((Date.now() - sess.startedAt) / 1000);
    var paceText = '';
    if (isExam) {
      var expectedQ = Math.min(30, Math.max(1, Math.round(elapsedSec / 30)));
      var diff = (sess.index + 1) - expectedQ;
      paceText = diff >= 0 ? 'Ahead of pace' : 'Take your time';
    }

    var diffDots = [1, 2, 3].map(function (n) {
      return '<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:' + (n <= q.difficulty ? 'var(--orange)' : 'var(--fill)') + ';margin-right:3px;"></span>';
    }).join('');

    var letters = ['A', 'B', 'C', 'D'];
    var optionsHtml = q.options.map(function (opt, idx) {
      var cls = 'quiz-option';
      var icon = '';
      if (resp) {
        if (isExam) {
          if (resp.chosen === idx) cls += ' is-selected';
        } else {
          if (idx === q.answer) {
            cls += ' is-correct';
            icon = '✓';
          } else if (resp.chosen === idx) {
            cls += ' is-wrong';
            icon = '✕';
          }
        }
      }
      return '<button type="button" class="' + cls + '" data-idx="' + idx + '" ' + (!isExam && resp ? 'disabled' : '') + '>' +
        '<span class="option-key">' + letters[idx] + '</span>' +
        '<span class="option-text">' + esc(opt) + '</span>' +
        '<span class="option-icon" aria-hidden="true">' + icon + '</span>' +
      '</button>';
    }).join('');

    // Explanation panel (non-exam after answer)
    var feedbackHtml = '';
    if (!isExam && !isCram && resp) {
      var trapText = (!resp.isCorrect && q.trapFeedback && q.trapFeedback[resp.chosen]) ? q.trapFeedback[resp.chosen] : '';
      var termsHtml = (q.terms && q.terms.length)
        ? '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
            q.terms.map(function (tid) {
              return '<button type="button" class="badge badge-blue quiz-term-btn" data-term="' + esc(tid) + '" style="border:none;cursor:pointer;">📖 ' + esc(tid) + '</button>';
            }).join('') +
          '</div>'
        : '';

      feedbackHtml =
        '<div class="explanation-box" style="margin-top:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
            '<strong style="color:' + (resp.isCorrect ? 'var(--green)' : 'var(--red)') + ';">' + (resp.isCorrect ? '✓ Correct' : '✕ Not quite') + '</strong>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="quiz-simple-toggle">Explain simply</button>' +
          '</div>' +
          (trapText ? '<div class="trap-callout" style="margin-bottom:8px;">' + esc(trapText) + '</div>' : '') +
          '<p id="quiz-exp-text" style="line-height:1.5;margin-bottom:8px;">' + esc(q.explanation) + '</p>' +
          (q.mnemonic ? '<p style="font-size:0.85rem;color:var(--purple);margin-bottom:8px;"><strong>Memory hook:</strong> ' + esc(q.mnemonic) + '</p>' : '') +
          termsHtml +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px;">' +
            '<button type="button" class="btn btn-sm ' + (resp.tagged === 'knew' ? 'btn-success' : 'btn-neutral') + '" id="tag-knew-btn">Knew it</button>' +
            '<button type="button" class="btn btn-sm ' + (resp.tagged === 'guessed' ? 'btn-secondary' : 'btn-neutral') + '" id="tag-guess-btn">Guessed</button>' +
            (sess.mode === 'practice' && UI.lastQuizSnapshot
              ? '<button type="button" class="btn btn-ghost btn-sm" id="quiz-undo-btn">Undo</button>'
              : '') +
          '</div>' +
        '</div>';
    }

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="quiz-progress-header">' +
        progressHtml +
        '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.85rem;color:var(--secondary-label);">' +
          '<span>Question ' + (sess.index + 1) + ' of ' + sess.queue.length + '</span>' +
          (!sess.zenMode && isExam
            ? '<span id="quiz-timer" class="tabular-nums">' + formatDuration(elapsedSec) + ' · ' + paceText + '</span>'
            : (!sess.zenMode ? '<span>' + esc(topicById(q.topic).shortName) + '</span>' : '<span class="badge badge-purple">Zen Mode · Timer &amp; score hidden</span>')) +
        '</div>' +
      '</div>' +
      hudHtml +
      '<div class="card quiz-question-card" style="margin-top:10px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span class="badge badge-blue">' + esc(topicById(q.topic).shortName) + '</span>' +
            '<span title="Difficulty ' + q.difficulty + '/3" aria-label="Difficulty ' + q.difficulty + ' of 3">' + diffDots + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="btn btn-ghost btn-sm" id="quiz-speak-btn" aria-label="Read question aloud" aria-pressed="' + (UI.isSpeaking ? 'true' : 'false') + '">' + (UI.isSpeaking ? '⏹' : '🔊') + '</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="quiz-flag-btn" aria-label="Flag question">' + (isFlagged ? '🚩' : '⚐') + '</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="quiz-bm-btn" aria-label="Bookmark question">' + (isBookmarked ? '★' : '☆') + '</button>' +
          '</div>' +
        '</div>' +
        (q.sign
          ? '<button type="button" class="quiz-sign-wrap" id="quiz-sign-zoom" aria-label="Zoom road sign" style="border:none;background:transparent;cursor:zoom-in;display:block;margin:8px auto 12px;">' + C7.Signs.render(q.sign) + '</button>'
          : '') +
        '<p class="quiz-question-text" style="font-size:1.12rem;font-weight:600;line-height:1.45;margin-bottom:16px;">' + esc(q.q) + '</p>' +
        '<div class="quiz-options">' + optionsHtml + '</div>' +
        feedbackHtml +
      '</div>' +
      '<div class="btn-row" style="margin-top:14px;">' +
        '<button type="button" class="btn btn-secondary" id="quiz-prev-btn" ' + (sess.index === 0 ? 'disabled' : '') + '>Back</button>' +
        '<button type="button" class="btn btn-primary" id="quiz-next-btn" style="flex:1;">' +
          (sess.index === sess.queue.length - 1 ? 'Finish' : (resp ? 'Got it, Next' : 'Next')) +
        '</button>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;margin-top:10px;">' +
        '<button type="button" class="btn btn-ghost btn-sm" id="quiz-report-btn">Report question</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="quiz-shortcuts-btn">Shortcuts (?)</button>' +
      '</div>';

    // Exam live timer
    if (isExam && !sess.zenMode) {
      UI.quizTimerInterval = setInterval(function () {
        var el = $('#quiz-timer');
        if (el) {
          var sec = Math.floor((Date.now() - sess.startedAt) / 1000);
          el.textContent = formatDuration(sec) + ' · ' + paceText;
        }
      }, 1000);
    }

    // Bind options
    $$('.quiz-option', sc).forEach(function (btn) {
      btn.onclick = function () {
        handleQuizAnswer(sess, q, Number(btn.getAttribute('data-idx')));
      };
    });

    // Sign zoom
    var signBtn = $('#quiz-sign-zoom', sc);
    if (signBtn) {
      signBtn.onclick = function () {
        openSheet('Road Sign', '<div style="display:flex;justify-content:center;padding:24px;">' + C7.Signs.render(q.sign, { size: 220 }) + '</div>');
      };
    }

    // Question Map sheet
    var mapBtn = $('#quiz-map-btn', sc);
    if (mapBtn) {
      mapBtn.onclick = function () {
        var gridHtml = '<div class="qmap-grid">' +
          sess.queue.map(function (id, idx) {
            var r = sess.responses[id];
            var flaggedCell = sess.flags.indexOf(id) !== -1 || C7.State.isFlagged(id);
            var cls = 'qmap-cell';
            var mark = '';
            if (idx === sess.index) cls += ' is-current';
            if (r && r.isCorrect) { cls += ' is-correct'; mark = '✓'; }
            else if (r && !r.isCorrect) { cls += ' is-wrong'; mark = '✕'; }
            if (flaggedCell) { cls += ' is-flagged'; if (!mark) mark = '🚩'; }
            return '<button type="button" class="' + cls + '" data-qidx="' + idx + '" aria-label="Question ' + (idx + 1) + '">' +
              '<span>' + (idx + 1) + '</span>' +
              (mark ? '<span style="font-size:0.7rem;line-height:1;">' + mark + '</span>' : '') +
            '</button>';
          }).join('') +
        '</div>' +
        '<p style="color:var(--secondary-label);font-size:0.82rem;margin-top:12px;">Tap any number to jump straight to that question.</p>';
        openSheet('Question Map (' + sess.queue.length + ')', gridHtml, function (body) {
          $$('.qmap-cell', body).forEach(function (cell) {
            cell.onclick = function () {
              sess.index = Number(cell.getAttribute('data-qidx'));
              C7.State.setActiveSession(sess);
              closeSheet();
              renderQuizSession();
            };
          });
        });
      };
    }

    // Controls
    var speakBtn = $('#quiz-speak-btn', sc);
    speakBtn.onclick = function () {
      var activeSpeaking = UI.isSpeaking && (typeof global.speechSynthesis === 'undefined' || global.speechSynthesis.speaking);
      if (activeSpeaking) {
        C7.Speech.stop();
        UI.isSpeaking = false;
        UI.speakingQId = null;
        speakBtn.textContent = '🔊';
        speakBtn.setAttribute('aria-pressed', 'false');
        showToast('Stopped reading');
      } else {
        var text = q.q + '. ' + q.options.map(function (o, i) { return letters[i] + ': ' + o; }).join('. ');
        var ok = C7.Speech.speak(text, (st.settings && st.settings.readAloudSpeed) || 1);
        if (ok) {
          UI.isSpeaking = true;
          UI.speakingQId = q.id;
          speakBtn.textContent = '⏹';
          speakBtn.setAttribute('aria-pressed', 'true');
          showToast('Reading question aloud...');
        } else {
          showToast('Read-aloud not supported on this browser');
        }
      }
    };
    $('#quiz-flag-btn', sc).onclick = function () {
      C7.State.toggleFlag(q.id);
      if (sess.flags.indexOf(q.id) === -1) sess.flags.push(q.id);
      else sess.flags = sess.flags.filter(function (id) { return id !== q.id; });
      C7.State.setActiveSession(sess);
      renderQuizSession();
    };
    $('#quiz-bm-btn', sc).onclick = function () {
      C7.State.toggleBookmark(q.id);
      renderQuizSession();
    };

    var simpBtn = $('#quiz-simple-toggle', sc);
    if (simpBtn) {
      var showingSimple = false;
      simpBtn.onclick = function () {
        showingSimple = !showingSimple;
        $('#quiz-exp-text', sc).textContent = showingSimple ? (q.simple || q.explanation) : q.explanation;
        simpBtn.textContent = showingSimple ? 'Full rule' : 'Explain simply';
      };
    }

    $$('.quiz-term-btn', sc).forEach(function (tb) {
      tb.onclick = function () {
        var termId = tb.getAttribute('data-term').toLowerCase();
        var item = (C7.Glossary || []).find(function (g) {
          return g.id.toLowerCase() === termId || g.term.toLowerCase().indexOf(termId) !== -1;
        });
        if (item) {
          openSheet(item.term, '<p style="margin-bottom:10px;line-height:1.5;">' + esc(item.def) + '</p><p style="color:var(--secondary-label);font-size:0.9rem;"><strong>Example:</strong> ' + esc(item.example) + '</p>');
        }
      };
    });

    var knewBtn = $('#tag-knew-btn', sc);
    if (knewBtn) knewBtn.onclick = function () {
      resp.tagged = 'knew';
      C7.State.setActiveSession(sess);
      showToast('Tagged: Knew it');
      renderQuizSession();
    };
    var guessBtn = $('#tag-guess-btn', sc);
    if (guessBtn) guessBtn.onclick = function () {
      resp.tagged = 'guessed';
      // Re-record as guessed so mastery counts half
      if (resp.isCorrect) C7.State.recordAnswer(q.id, true, { guessed: true, mode: sess.mode });
      C7.State.setActiveSession(sess);
      showToast('Tagged: Guessed (counts 0.5×)');
      renderQuizSession();
    };

    var undoBtn = $('#quiz-undo-btn', sc);
    if (undoBtn && UI.lastQuizSnapshot) {
      undoBtn.onclick = function () {
        var prev = sess.responses[q.id];
        if (prev && prev.isCorrect) {
          sess.sessionStreak = Math.max(0, (sess.sessionStreak || 0) - 1);
        }
        C7.State.undoLastAnswer(UI.lastQuizSnapshot);
        UI.lastQuizSnapshot = null;
        delete sess.responses[q.id];
        C7.State.setActiveSession(sess);
        renderQuizSession();
      };
    }

    $('#quiz-prev-btn', sc).onclick = function () {
      if (sess.index > 0) {
        sess.index--;
        C7.State.setActiveSession(sess);
        renderQuizSession();
      }
    };
    $('#quiz-next-btn', sc).onclick = function () {
      advanceQuiz(sess);
    };

    $('#quiz-report-btn', sc).onclick = function () {
      openSheet('Report Question',
        '<p style="color:var(--secondary-label);margin-bottom:10px;">Spot an issue with this question? Save a note for your export.</p>' +
        '<textarea id="report-note-input" rows="3" placeholder="Describe what looks off..." style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);margin-bottom:12px;"></textarea>' +
        '<button type="button" class="btn btn-primary btn-block" id="report-submit-btn">Save Report</button>',
        function (body) {
          $('#report-submit-btn', body).onclick = function () {
            var note = $('#report-note-input', body).value.trim();
            C7.State.reportQuestion(q.id, 'user', note || 'Flagged by user');
            closeSheet();
            showToast('Report saved');
          };
        }
      );
    };

    $('#quiz-shortcuts-btn', sc).onclick = function () {
      openSheet('Keyboard Shortcuts',
        '<div class="list-group">' +
          '<div class="list-row"><span class="list-row-main">Select option A–D</span><strong>1 – 4</strong></div>' +
          '<div class="list-row"><span class="list-row-main">Next / Finish</span><strong>Enter</strong></div>' +
          '<div class="list-row"><span class="list-row-main">Previous / Next</span><strong>← / →</strong></div>' +
          '<div class="list-row"><span class="list-row-main">Flag question</span><strong>F</strong></div>' +
          '<div class="list-row"><span class="list-row-main">This help sheet</span><strong>?</strong></div>' +
        '</div>'
      );
    };
  }

  function handleQuizAnswer(sess, q, chosenIdx) {
    var isExam = sess.mode === 'exam';
    var isCram = sess.mode === 'cram';
    var isCorrect = chosenIdx === q.answer;

    // Record snapshot for 5s Undo in practice mode
    if (sess.mode === 'practice') {
      UI.lastQuizSnapshot = C7.State.recordAnswer(q.id, isCorrect, { mode: sess.mode });
      clearTimeout(UI.undoTimer);
      UI.undoTimer = setTimeout(function () { UI.lastQuizSnapshot = null; }, 5000);
    } else {
      C7.State.recordAnswer(q.id, isCorrect, { mode: sess.mode });
    }

    var prevResp = sess.responses[q.id];
    if (!prevResp) {
      sess.sessionStreak = isCorrect ? ((sess.sessionStreak || 0) + 1) : 0;
    } else if (!isCorrect) {
      sess.sessionStreak = 0;
    }
    UI.hudUpdated = true;

    sess.responses[q.id] = { chosen: chosenIdx, isCorrect: isCorrect, tagged: null };

    if (!isExam) {
      if (isCorrect) {
        C7.Audio.playCorrect();
        C7.Haptics.vibrate([12]);
      } else {
        C7.Audio.playWrong();
        C7.Haptics.vibrate([30, 35, 30]);
      }
    } else {
      C7.Audio.playTap();
    }

    // Smart Mode live re-sort on 2 consecutive misses on a topic
    if (sess.mode === 'smart') {
      sess.consecutiveTopicMisses = sess.consecutiveTopicMisses || {};
      if (!isCorrect) {
        sess.consecutiveTopicMisses[q.topic] = (sess.consecutiveTopicMisses[q.topic] || 0) + 1;
        if (sess.consecutiveTopicMisses[q.topic] >= 2) {
          var remainingIds = sess.queue.slice(sess.index + 1);
          var remainingQs = remainingIds.map(questionById).filter(Boolean);
          var resorted = C7.State.resortSmartQueue(remainingQs, sess.consecutiveTopicMisses);
          sess.queue = sess.queue.slice(0, sess.index + 1).concat(resorted.map(function (x) { return x.id; }));
          showToast('Smart Mode: focusing more on ' + topicById(q.topic).shortName);
        }
      } else {
        sess.consecutiveTopicMisses[q.topic] = 0;
      }
    }

    // Exam auto-stop check (25 correct or 6 wrong)
    if (isExam) {
      var correctCount = 0;
      var wrongCount = 0;
      Object.keys(sess.responses).forEach(function (id) {
        if (sess.responses[id].isCorrect) correctCount++;
        else wrongCount++;
      });
      if (correctCount >= 25 || wrongCount >= 6) {
        sess.finishedEarly = true;
        C7.State.setActiveSession(sess);
        finishQuizSession(sess);
        return;
      }
    }

    C7.State.setActiveSession(sess);

    if (isCram) {
      renderQuizSession();
      setTimeout(function () { advanceQuiz(sess); }, 420);
      return;
    }

    renderQuizSession();

    // Auto-advance in practice mode if enabled & correct
    var st = C7.State.get();
    if (sess.mode === 'practice' && isCorrect && st.settings && st.settings.autoAdvance) {
      UI.autoAdvanceTimer = setTimeout(function () { advanceQuiz(sess); }, 1200);
    }
  }

  function advanceQuiz(sess) {
    if (sess.index < sess.queue.length - 1) {
      sess.index++;
      C7.State.setActiveSession(sess);
      renderQuizSession();
    } else {
      finishQuizSession(sess);
    }
  }

  function openQuizExitSheet(sess) {
    openSheet('Leave Session?',
      '<p style="color:var(--secondary-label);margin-bottom:16px;">Your progress is saved automatically. You can resume anytime from Home.</p>' +
      '<button type="button" class="btn btn-primary btn-block" id="exit-resume-later" style="margin-bottom:10px;">Save &amp; Resume Later</button>' +
      '<button type="button" class="btn btn-danger btn-block" id="exit-discard">Discard Session</button>',
      function (body) {
        $('#exit-resume-later', body).onclick = function () {
          closeSheet();
          setActiveTab('home');
        };
        $('#exit-discard', body).onclick = function () {
          C7.State.clearActiveSession();
          closeSheet();
          setActiveTab('practice');
        };
      }
    );
  }

  function finishQuizSession(sess) {
    clearInterval(UI.quizTimerInterval);
    if (UI.isSpeaking) {
      C7.Speech.stop();
      UI.isSpeaking = false;
      UI.speakingQId = null;
    }
    var totalAnswered = Object.keys(sess.responses).length;
    var correct = 0;
    var wrong = 0;
    var longestStreak = 0;
    var curStreak = 0;
    var perTopic = {};
    var missedIds = [];

    sess.queue.forEach(function (qid) {
      var r = sess.responses[qid];
      var q = questionById(qid);
      if (!r || !q) return;
      if (!perTopic[q.topic]) perTopic[q.topic] = { c: 0, w: 0 };
      if (r.isCorrect) {
        correct++;
        curStreak++;
        if (curStreak > longestStreak) longestStreak = curStreak;
        perTopic[q.topic].c++;
      } else {
        wrong++;
        curStreak = 0;
        perTopic[q.topic].w++;
        missedIds.push(qid);
      }
    });

    var denom = sess.mode === 'exam' ? Math.max(1, totalAnswered) : Math.max(1, sess.queue.length);
    var score = Math.round((correct / denom) * 100);
    var passed = sess.mode === 'exam' ? (correct >= 25) : (score >= 83);
    var elapsedSec = Math.max(1, Math.round((Date.now() - sess.startedAt) / 1000));

    var comparisonLine = C7.State.getComparisonLine(score, sess.mode, perTopic);

    if (sess.mode === 'exam') {
      C7.State.recordExam({
        at: Date.now(),
        correct: correct,
        wrong: wrong,
        finishedEarly: !!sess.finishedEarly,
        score: score,
        perTopic: perTopic
      });
    } else {
      C7.State.recordPractice({ at: Date.now(), count: totalAnswered, correct: correct });
    }

    C7.State.clearActiveSession();
    UI.lastResult = {
      mode: sess.mode,
      title: sess.title,
      score: score,
      correct: correct,
      wrong: wrong,
      total: totalAnswered,
      passed: passed,
      finishedEarly: !!sess.finishedEarly,
      elapsedSec: elapsedSec,
      longestStreak: longestStreak,
      perTopic: perTopic,
      missedIds: missedIds,
      comparisonLine: comparisonLine
    };
    UI.currentView = 'result';
    renderResultScreen();
  }

  /* --------------------------------------------------------------------------
   * RESULT SCREEN
   * -------------------------------------------------------------------------- */
  function renderResultScreen() {
    var res = UI.lastResult;
    if (!res) { setActiveTab('home'); return; }

    setHeader({ title: 'Results', leftLabel: 'Home', onLeft: function () { setActiveTab('home'); }, hideTabs: true });

    var ringColor = res.passed ? 'var(--green)' : 'var(--orange)';
    var bannerText = res.passed ? 'Pass!' : 'Not yet';
    var earlyNote = res.finishedEarly
      ? '<p style="color:var(--secondary-label);font-size:0.875rem;margin-top:6px;">The real test would have stopped here (' + (res.correct >= 25 ? '25 correct reached' : '6 wrong reached') + ').</p>'
      : '';

    var topicRows = Object.keys(res.perTopic).map(function (tid) {
      var p = res.perTopic[tid];
      var tot = p.c + p.w;
      var pct = tot ? Math.round((p.c / tot) * 100) : 0;
      var trend = C7.State.getTopicTrend(tid);
      var arrow = trend === 'up' ? '↑' : (trend === 'down' ? '↓' : '');
      return '<div class="list-row">' +
        '<span class="list-row-main"><span class="list-row-title">' + esc(topicById(tid).shortName) + '</span>' +
        '<span class="list-row-subtitle">' + p.c + '/' + tot + ' correct</span></span>' +
        '<span class="tabular-nums" style="font-weight:700;">' + pct + '% ' + arrow + '</span>' +
      '</div>';
    }).join('');

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="card card-padded" style="text-align:center;margin-bottom:14px;">' +
        '<div style="display:flex;justify-content:center;margin-bottom:10px;">' +
          renderRingSVG(res.score, 136, 12, ringColor, bannerText) +
        '</div>' +
        '<h2 style="margin-bottom:6px;">' + res.correct + ' / ' + res.total + ' Correct</h2>' +
        '<p style="font-weight:600;color:var(--blue);margin-bottom:4px;">' + esc(res.comparisonLine) + '</p>' +
        earlyNote +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px;">' +
          '<div class="card card-elevated card-padded"><div class="tabular-nums" style="font-weight:700;">' + res.score + '%</div><div style="font-size:0.75rem;color:var(--secondary-label);">Accuracy</div></div>' +
          '<div class="card card-elevated card-padded"><div class="tabular-nums" style="font-weight:700;">' + Math.round(res.elapsedSec / Math.max(1, res.total)) + 's</div><div style="font-size:0.75rem;color:var(--secondary-label);">Per Q</div></div>' +
          '<div class="card card-elevated card-padded"><div class="tabular-nums" style="font-weight:700;">' + res.longestStreak + '</div><div style="font-size:0.75rem;color:var(--secondary-label);">Best Streak</div></div>' +
        '</div>' +
      '</div>' +
      (topicRows ? '<div class="section-header"><h2 class="section-title">Topic Breakdown</h2></div><div class="list-group" style="margin-bottom:16px;">' + topicRows + '</div>' : '') +
      '<div class="btn-row" style="flex-wrap:wrap;">' +
        (res.missedIds.length ? '<button type="button" class="btn btn-primary btn-block" id="res-review-misses">Review ' + res.missedIds.length + ' Mistakes</button>' : '') +
        '<button type="button" class="btn btn-secondary" id="res-share" style="flex:1;">Share Result</button>' +
        '<button type="button" class="btn btn-neutral" id="res-home" style="flex:1;">Home</button>' +
      '</div>';

    $$('.ring-pct', sc).forEach(function (el) {
      animateCounter(el, Number(el.getAttribute('data-target')), '%');
    });

    if (res.passed || (res.comparisonLine && res.comparisonLine.indexOf('Personal best') !== -1)) {
      C7.Audio.playComplete();
      launchConfetti();
    }

    var revBtn = $('#res-review-misses', sc);
    if (revBtn) revBtn.onclick = function () {
      var qs = res.missedIds.map(questionById).filter(Boolean);
      startQuizMode('practice', { queue: qs, title: 'Session Mistakes' });
    };
    $('#res-share', sc).onclick = function () { shareProgressCard(res); };
    $('#res-home', sc).onclick = function () { setActiveTab('home'); };
  }

  /* --------------------------------------------------------------------------
   * TAB 4: PROGRESS DASHBOARD
   * -------------------------------------------------------------------------- */
  function renderProgress() {
    setHeader({ title: 'Progress', hideTabs: false });
    var st = C7.State.get();
    var readiness = C7.State.getReadiness();
    var streak = C7.State.getStreakStats();
    var totalQs = (C7.Questions || []).length;
    var seenQs = Object.keys(st.answers || {}).filter(function (id) { return st.answers[id] && st.answers[id].seen > 0; }).length;
    var mistakesBanked = Object.keys(st.answers || {}).filter(function (id) { return st.answers[id] && st.answers[id].lastCorrect === false; }).length;
    var mistakesCleared = Object.keys(st.answers || {}).filter(function (id) { return st.answers[id] && st.answers[id].wrong > 0 && st.answers[id].lastCorrect === true; }).length;

    var topicBars = (C7.TOPICS || []).map(function (t) {
      var m = C7.State.getTopicMastery(t.id);
      var trend = C7.State.getTopicTrend(t.id);
      var arrow = trend === 'up' ? '<span style="color:var(--green);">↑</span>' : (trend === 'down' ? '<span style="color:var(--red);">↓</span>' : '');
      return '<div style="margin-bottom:10px;">' +
        '<div style="display:flex;justify-content:space-between;font-size:0.875rem;margin-bottom:4px;">' +
          '<span>' + esc(t.shortName) + '</span>' +
          '<span class="tabular-nums" style="font-weight:700;">' + m + '% ' + arrow + '</span>' +
        '</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + m + '%;"></div></div>' +
      '</div>';
    }).join('');

    var calCells = (streak.grid35 || []).map(function (day) {
      var cnt = day.count || 0;
      var level = day.intensity ? ('level-' + day.intensity) : (cnt >= 15 ? 'level-3' : (cnt >= 5 ? 'level-2' : (cnt > 0 ? 'level-1' : '')));
      var cls = 'cal-day ' + level + (day.isFreeze ? ' is-freeze' : '') + (day.isToday ? ' is-today' : '');
      return '<div class="' + cls + '" title="' + esc((day.date || '') + ': ' + cnt + ' Qs') + '">' + (day.isFreeze ? '❄️' : '') + '</div>';
    }).join('');

    var examsHtml = (st.exams && st.exams.length)
      ? st.exams.slice().reverse().slice(0, 10).map(function (ex, idx) {
          var d = new Date(ex.at).toLocaleDateString();
          var pass = ex.correct >= 25;
          var details = Object.keys(ex.perTopic || {}).map(function (tid) {
            var p = ex.perTopic[tid];
            return esc(topicById(tid).shortName) + ': ' + p.c + '/' + (p.c + p.w);
          }).join(' · ');
          return '<div class="list-row prog-exam-row" data-idx="' + idx + '" style="flex-direction:column;align-items:stretch;cursor:pointer;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span><strong>' + ex.score + '%</strong> (' + ex.correct + '/30) · ' + esc(d) + '</span>' +
              '<span class="badge ' + (pass ? 'badge-green' : 'badge-orange') + '">' + (pass ? 'Pass' : 'Not yet') + '</span>' +
            '</div>' +
            '<div class="prog-exam-detail" hidden style="font-size:0.8rem;color:var(--secondary-label);margin-top:6px;">' + (details || 'No topic details') + '</div>' +
          '</div>';
        }).join('')
      : '<div class="list-row"><span style="color:var(--secondary-label);">No exam attempts yet.</span></div>';

    var milestoneDefs = [
      { id: 'first_pass', label: 'First 25/30 Pass' },
      { id: 'streak_5', label: '5-Day Streak' },
      { id: 'seen_100', label: '100 Questions Seen' },
      { id: 'all_90', label: 'All Topics 90%+' },
      { id: 'exam_ready', label: 'Exam Ready (83%+)' },
      { id: 'lesson_5', label: '5 Lessons Done' }
    ];
    var milestonesHtml = milestoneDefs.map(function (m) {
      var unlocked = (st.milestones || []).indexOf(m.id) !== -1;
      return '<span class="badge ' + (unlocked ? 'badge-green' : 'badge-neutral') + '">' + (unlocked ? '🏆 ' : '🔒 ') + esc(m.label) + '</span>';
    }).join('');

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="progress-grid">' +
        '<div>' +
          '<div class="card card-padded" style="margin-bottom:14px;display:flex;align-items:center;gap:16px;">' +
            renderRingSVG(readiness.score, 96, 9, readiness.score >= 83 ? 'var(--green)' : 'var(--blue)', 'Ready') +
            '<div>' +
              '<h3>Readiness ' + readiness.score + '%</h3>' +
              '<p style="color:var(--secondary-label);font-size:0.85rem;">Seen: <strong class="tabular-nums">' + seenQs + '/' + totalQs + '</strong> · Active mistakes: <strong>' + mistakesBanked + '</strong> (Cleared: ' + mistakesCleared + ')</p>' +
            '</div>' +
          '</div>' +
          '<div class="section-header"><h2 class="section-title">Topic Mastery &amp; 7-Day Trend</h2></div>' +
          '<div class="card card-padded" style="margin-bottom:14px;">' + topicBars + '</div>' +
          '<div class="section-header"><h2 class="section-title">Milestones</h2></div>' +
          '<div class="card card-padded" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">' + milestonesHtml + '</div>' +
        '</div>' +
        '<div>' +
          '<div class="section-header"><h2 class="section-title">5-Week Activity</h2></div>' +
          '<div class="card card-padded" style="margin-bottom:14px;">' +
            '<div class="calendar-grid-35">' + calCells + '</div>' +
          '</div>' +
          '<div class="section-header"><h2 class="section-title">Exam History</h2></div>' +
          '<div class="list-group" style="margin-bottom:14px;">' + examsHtml + '</div>' +
          '<div class="btn-row" style="flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-primary btn-sm" id="prog-share-btn">Share Progress</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="prog-export-btn">Export JSON</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="prog-import-btn">Import JSON</button>' +
            '<button type="button" class="btn btn-danger btn-sm" id="prog-reset-btn">Reset Stats</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    $$('.ring-pct', sc).forEach(function (el) {
      animateCounter(el, Number(el.getAttribute('data-target')), '%');
    });
    $$('.prog-exam-row', sc).forEach(function (row) {
      row.onclick = function () {
        var det = $('.prog-exam-detail', row);
        if (det) det.hidden = !det.hidden;
      };
    });
    $('#prog-share-btn', sc).onclick = function () { shareProgressCard(); };
    $('#prog-export-btn', sc).onclick = exportJSON;
    $('#prog-import-btn', sc).onclick = importJSONPrompt;
    $('#prog-reset-btn', sc).onclick = resetStatsConfirm;
  }

  function shareProgressCard(res) {
    var readiness = C7.State.getReadiness();
    var streak = C7.State.getStreakStats();
    var canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 400;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0a84ff';
    ctx.fillRect(0, 0, 720, 400);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px -apple-system, sans-serif';
    ctx.fillText('Alberta Class 7 Trainer', 40, 70);
    ctx.font = '24px -apple-system, sans-serif';
    if (res) {
      ctx.fillText(res.title + ': ' + res.score + '% (' + res.correct + '/' + res.total + ')', 40, 140);
      ctx.fillText(res.comparisonLine || '', 40, 185);
    } else {
      ctx.fillText('Exam Readiness: ' + readiness.score + '%', 40, 140);
      ctx.fillText('Current Streak: ' + (streak.current || 0) + ' days', 40, 185);
    }
    ctx.font = '18px -apple-system, sans-serif';
    ctx.fillText('Practice tool · Not affiliated with the Government of Alberta', 40, 355);

    var url = canvas.toDataURL('image/png');
    openSheet('Share Card',
      '<img src="' + url + '" alt="Progress summary card" style="width:100%;border-radius:12px;margin-bottom:12px;">' +
      '<a href="' + url + '" download="alberta-class7-progress.png" class="btn btn-primary btn-block">Download PNG</a>'
    );
  }

  function exportJSON() {
    var data = JSON.stringify(C7.State.get(), null, 2);
    var blob = new Blob([data], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'alberta-class7-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported JSON backup');
  }

  function importJSONPrompt() {
    openSheet('Import JSON Backup',
      '<p style="color:var(--secondary-label);margin-bottom:10px;">Paste your exported JSON backup below.</p>' +
      '<textarea id="import-json-ta" rows="6" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);margin-bottom:12px;"></textarea>' +
      '<button type="button" class="btn btn-primary btn-block" id="import-json-go">Import</button>',
      function (body) {
        $('#import-json-go', body).onclick = function () {
          try {
            var parsed = JSON.parse($('#import-json-ta', body).value);
            var migrated = C7.State.migrate(parsed);
            C7.State.save(migrated);
            applySettingsToDOM();
            closeSheet();
            showToast('Backup imported!');
            renderCurrentView();
          } catch (e) {
            showToast('Invalid JSON');
          }
        };
      }
    );
  }

  function resetStatsConfirm() {
    openSheet('Reset All Progress?',
      '<p style="color:var(--secondary-label);margin-bottom:16px;">This permanently erases your quiz history, streaks, and lesson progress.</p>' +
      '<button type="button" class="btn btn-danger btn-block" id="reset-step1">Yes, Erase Everything</button>',
      function (body) {
        $('#reset-step1', body).onclick = function () {
          body.innerHTML =
            '<p style="font-weight:700;color:var(--red);margin-bottom:16px;">Final confirmation: this cannot be undone.</p>' +
            '<button type="button" class="btn btn-danger btn-block" id="reset-step2">Confirm Permanent Reset</button>';
          $('#reset-step2', body).onclick = function () {
            C7.State.reset();
            applySettingsToDOM();
            closeSheet();
            showToast('All stats reset');
            startOnboarding(true);
          };
        };
      }
    );
  }

  /* --------------------------------------------------------------------------
   * TAB 5: MORE & SUBVIEWS
   * -------------------------------------------------------------------------- */
  var HANDBOOK_TIPS = [
    'At an uncontrolled intersection (no signs or lights), always yield to the vehicle on your right.',
    'In a school zone, the 30 km/h limit applies on school days from 8:00–9:30 AM, 11:30 AM–1:30 PM, and 3:00–4:30 PM.',
    'Playground zones are 30 km/h every day from 8:30 AM until 1 hour after sunset.',
    'You must stop at least 5 metres back from a crosswalk or stop line when a school bus flashes alternating red lights.',
    'In Alberta, a Class 7 learner must have a supervisor (21+ with full Class 5) seated beside them at all times and 0.00% BAC.',
    'When parallel parking on a hill with a curb, turn wheels away from the curb when facing uphill, and toward the curb when facing downhill.',
    'Use your signal at least 30 metres before turning in urban areas, and 100 metres on highways.',
    'Emergency vehicles with flashing lights and sirens: pull to the right edge of the road and stop until they pass.',
    'Maintain at least a 2-second following distance in ideal dry conditions — increase to 4+ seconds on wet or icy roads.',
    'A solid yellow line on your side of the centre line means no passing is permitted.'
  ];

  function renderMoreMenu() {
    setHeader({ title: 'More', hideTabs: false });
    var st = C7.State.get();
    var allQs = C7.Questions || [];
    var readiness = C7.State.getReadiness();
    var masteredCount = allQs.filter(function (q) {
      var a = st.answers[q.id];
      return a && a.seen > 0 && a.lastResult === true;
    }).length;
    var tipIdx = ((UI.tipIndex || 0) % HANDBOOK_TIPS.length + HANDBOOK_TIPS.length) % HANDBOOK_TIPS.length;

    var items = [
      { id: 'stopping-sim', icon: 'custom', color: 'teal', title: 'Stopping Distance Lab', sub: 'Live speed slider, road surface & Alberta zones' },
      { id: 'demerit-calc', icon: 'cram', color: 'red', title: 'GDL & Demerit Calculator', sub: 'Tap infractions to check 8-demerit GDL vs 15-demerit limits' },
      { id: 'row-sandbox', icon: 'review', color: 'blue', title: 'Intersection & Rule Sandbox', sub: 'Explore 8 animated right-of-way & parking scenarios' },
      { id: 'registry-checklist', icon: 'exam', color: 'green', title: 'Exam Day Checklist', sub: 'Interactive ID, fee, vision & pass-rule prep list' },
      { id: 'flashcards', icon: 'flashcards', color: 'purple', title: 'Flashcards', sub: '3D flip decks for road signs & key rules' },
      { id: 'browser', icon: 'browser', color: 'blue', title: 'Question Browser', sub: 'Search all 260 questions & view attempt history' },
      { id: 'custom-builder', icon: 'custom', color: 'teal', title: 'Custom Quiz Builder', sub: 'Pick topics, difficulty, count & saved presets' },
      { id: 'signs', icon: 'signs', color: 'red', title: 'Sign Gallery', sub: 'Browse all 24+ Alberta road signs' },
      { id: 'glossary', icon: 'glossary', color: 'teal', title: 'Glossary', sub: 'Plain-language exam vocabulary' },
      { id: 'cheatsheet', icon: 'cheatsheet', color: 'gray', title: 'Printable Cheat Sheet', sub: 'Key numbers & rules styled for printing' },
      { id: 'settings', icon: 'settings', color: 'gray', title: 'Settings', sub: 'Theme, sound, haptics, text size & onboarding' },
      { id: 'about', icon: 'about', color: 'blue', title: 'About & Registry Fees', sub: 'Disclaimer, test rules & Alberta registry fees' }
    ];
    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="desktop-grid-2">' +
        '<div class="list-group">' +
          items.map(function (it) {
            return '<button type="button" class="list-row list-row-interactive more-nav-btn stagger-item" data-sub="' + it.id + '">' +
              iconBadge(it.icon, it.color) +
              '<span class="list-row-main"><span class="list-row-title">' + esc(it.title) + '</span><span class="list-row-subtitle">' + esc(it.sub) + '</span></span>' +
              '<span class="chevron-right">›</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div>' +
          '<div class="card card-padded stagger-item">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">' +
              '<div style="display:flex;align-items:center;gap:10px;">' +
                iconBadge('trophy', 'green') +
                '<div>' +
                  '<div style="font-weight:700;font-size:1rem;">Study Snapshot</div>' +
                  '<div style="font-size:0.8rem;color:var(--secondary-label);">' + esc(readiness.verdict) + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="badge ' + (readiness.score >= 83 ? 'badge-green' : 'badge-blue') + ' tabular-nums">' + readiness.score + '% Ready</span>' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">' +
              '<div style="background:var(--fill-secondary);border-radius:12px;padding:10px;text-align:center;">' +
                '<div class="tabular-nums" style="font-weight:700;font-size:1.15rem;">' + masteredCount + '<span style="color:var(--secondary-label);font-size:0.85rem;">/' + allQs.length + '</span></div>' +
                '<div style="font-size:0.75rem;color:var(--secondary-label);">Questions Mastered</div>' +
              '</div>' +
              '<div style="background:var(--fill-secondary);border-radius:12px;padding:10px;text-align:center;">' +
                '<div class="tabular-nums" style="font-weight:700;font-size:1.15rem;">' + readiness.avgMastery + '%</div>' +
                '<div style="font-size:0.75rem;color:var(--secondary-label);">Avg Topic Mastery</div>' +
              '</div>' +
            '</div>' +
            '<div style="background:var(--fill-secondary);border-radius:12px;padding:12px;margin-bottom:14px;">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
                '<span class="badge badge-blue">Handbook Tip #' + (tipIdx + 1) + '</span>' +
                '<button type="button" class="btn btn-ghost btn-sm" id="more-next-tip" style="padding:4px 8px;font-size:0.8rem;">Next Tip</button>' +
              '</div>' +
              '<p id="more-tip-text" style="font-size:0.88rem;line-height:1.45;color:var(--label);">' + esc(HANDBOOK_TIPS[tipIdx]) + '</p>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-block" id="more-blitz-btn">Start 10-Question Blitz</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    $$('.more-nav-btn', sc).forEach(function (btn) {
      btn.onclick = function () {
        C7.Audio.playTap();
        openSubview(btn.getAttribute('data-sub'));
      };
    });

    var nextTipBtn = $('#more-next-tip', sc);
    if (nextTipBtn) {
      nextTipBtn.onclick = function () {
        C7.Audio.playTap();
        UI.tipIndex = ((UI.tipIndex || 0) + 1) % HANDBOOK_TIPS.length;
        renderMoreMenu();
      };
    }

    var blitzBtn = $('#more-blitz-btn', sc);
    if (blitzBtn) {
      blitzBtn.onclick = function () {
        C7.Audio.playTap();
        startQuizMode('smart', { count: 10, title: '10-Question Blitz' });
      };
    }
  }

  function openSubview(name, fromTab) {
    UI.currentView = 'subview';
    UI.subview = name;
    UI.subviewBackTab = fromTab || 'more';
    renderCurrentView();
    global.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderSubview() {
    var name = UI.subview;
    var backTab = UI.subviewBackTab === 'home' ? 'home' : 'more';
    var backOpts = {
      leftLabel: backTab === 'home' ? 'Home' : 'More',
      onLeft: function () { setActiveTab(backTab); },
      hideTabs: true
    };
    if (name === 'stopping-sim') return renderStoppingSim(backOpts);
    if (name === 'registry-checklist') return renderRegistryChecklist(backOpts);
    if (name === 'demerit-calc') return renderDemeritCalc(backOpts);
    if (name === 'row-sandbox') return renderRowSandbox(backOpts);
    if (name === 'flashcards') return renderFlashcards(backOpts);
    if (name === 'browser') return renderQuestionBrowser(backOpts);
    if (name === 'custom-builder') return renderCustomBuilder(backOpts);
    if (name === 'signs') return renderSignGallery(backOpts);
    if (name === 'glossary') return renderGlossary(backOpts);
    if (name === 'cheatsheet') return renderCheatSheet(backOpts);
    if (name === 'settings') return renderSettings(backOpts);
    if (name === 'about') return renderAbout(backOpts);
    setActiveTab('more');
  }

  function computeStoppingMetrics(speedKmh, surface) {
    var vMs = speedKmh / 3.6;
    var reactionDist = vMs * 1.5;
    var mu = surface === 'ice' ? 0.15 : (surface === 'wet' ? 0.45 : 0.75);
    var brakingDist = (vMs * vMs) / (2 * mu * 9.81);
    var totalDist = reactionDist + brakingDist;

    var zone;
    if (speedKmh <= 30) {
      zone = {
        badge: 'School / Playground · 30 km/h',
        color: 'badge-green',
        desc: 'Playground zones: 30 km/h daily from 8:30 AM to 1 hour after sunset. School zones: school days 8:00–9:30 AM, 11:30 AM–1:30 PM, and 3:00–4:30 PM.'
      };
    } else if (speedKmh <= 50) {
      zone = {
        badge: 'Urban / City Streets · 50 km/h',
        color: 'badge-blue',
        desc: 'Default speed limit inside Alberta cities, towns, and villages unless a different speed limit sign is posted.'
      };
    } else if (speedKmh <= 80) {
      zone = {
        badge: 'Transition / Arterial · 60–80 km/h',
        color: 'badge-orange',
        desc: 'Posted arterial roads and urban connector highways. Watch ahead for speed reduction signs before intersections.'
      };
    } else {
      zone = {
        badge: 'Rural Highway · 100 km/h',
        color: 'badge-purple',
        desc: 'Default maximum speed on primary rural highways outside urban areas (110 km/h on select divided highways).'
      };
    }

    return {
      reaction: reactionDist,
      braking: brakingDist,
      total: totalDist,
      zone: zone
    };
  }

  function renderStoppingSim(backOpts) {
    setHeader(Object.assign({ title: 'Stopping Distance Lab' }, backOpts));
    var sim = UI.stoppingSim;
    var m = computeStoppingMetrics(sim.speed, sim.surface);
    var maxScale = 370;
    var reactPct = Math.min(100, (m.reaction / maxScale) * 100);
    var brakePct = Math.min(100, (m.braking / maxScale) * 100);
    var totalPct = Math.min(100, (m.total / maxScale) * 100);

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="desktop-grid-2">' +
        '<div class="card card-padded">' +
          '<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">' +
            iconBadge('custom', 'teal') +
            '<div>' +
              '<h3 style="margin:0;">Speed &amp; Road Surface</h3>' +
              '<p style="color:var(--secondary-label);font-size:0.85rem;margin:2px 0 0;">Drag to see how speed &amp; traction multiply stopping distance.</p>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">' +
            '<span style="font-weight:600;font-size:0.9rem;">Vehicle Speed</span>' +
            '<span id="sim-speed-val" class="tabular-nums" style="font-weight:800;font-size:1.6rem;color:var(--blue);">' + sim.speed + ' <span style="font-size:0.9rem;font-weight:600;">km/h</span></span>' +
          '</div>' +
          '<input type="range" id="sim-speed-slider" min="30" max="110" step="5" value="' + sim.speed + '" style="width:100%;accent-color:var(--blue);cursor:pointer;margin-bottom:6px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:0.75rem;color:var(--secondary-label);margin-bottom:18px;">' +
            '<span>30 km/h</span><span>50</span><span>80</span><span>110 km/h</span>' +
          '</div>' +
          '<div style="font-weight:600;font-size:0.9rem;margin-bottom:8px;">Road Surface</div>' +
          '<div class="segmented-control" id="sim-surface-ctrl">' +
            '<button type="button" class="segment-btn ' + (sim.surface === 'dry' ? 'is-active' : '') + '" data-surface="dry">Dry</button>' +
            '<button type="button" class="segment-btn ' + (sim.surface === 'wet' ? 'is-active' : '') + '" data-surface="wet">Wet</button>' +
            '<button type="button" class="segment-btn ' + (sim.surface === 'ice' ? 'is-active' : '') + '" data-surface="ice">Ice / Snow</button>' +
          '</div>' +
          '<div style="margin-top:18px;padding:12px;border-radius:12px;background:var(--fill-secondary);">' +
            '<span id="sim-zone-badge" class="badge ' + m.zone.color + '" style="margin-bottom:6px;">' + esc(m.zone.badge) + '</span>' +
            '<p id="sim-zone-desc" style="font-size:0.86rem;line-height:1.45;color:var(--secondary-label);">' + esc(m.zone.desc) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="card card-padded">' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">' +
            '<h3>Total Stopping Distance</h3>' +
            '<span id="sim-total-val" class="tabular-nums" style="font-weight:800;font-size:1.75rem;color:var(--label);">' + Math.round(m.total) + ' m</span>' +
          '</div>' +
          '<div style="margin-bottom:14px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:5px;">' +
              '<span>Reaction Distance (1.5s)</span>' +
              '<strong id="sim-react-val" class="tabular-nums">' + m.reaction.toFixed(1) + ' m</strong>' +
            '</div>' +
            '<div class="progress-bar" style="height:10px;"><div id="sim-react-bar" class="progress-fill" style="width:' + reactPct.toFixed(1) + '%;background:var(--blue);transition:width 0.25s ease;"></div></div>' +
          '</div>' +
          '<div style="margin-bottom:14px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:5px;">' +
              '<span>Braking Distance</span>' +
              '<strong id="sim-brake-val" class="tabular-nums">' + m.braking.toFixed(1) + ' m</strong>' +
            '</div>' +
            '<div class="progress-bar" style="height:10px;"><div id="sim-brake-bar" class="progress-fill" style="width:' + brakePct.toFixed(1) + '%;background:var(--orange);transition:width 0.25s ease;"></div></div>' +
          '</div>' +
          '<div style="margin-bottom:16px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:5px;">' +
              '<span>Combined Total</span>' +
              '<strong id="sim-total-sub" class="tabular-nums">' + m.total.toFixed(1) + ' m</strong>' +
            '</div>' +
            '<div class="progress-bar" style="height:12px;"><div id="sim-total-bar" class="progress-fill" style="width:' + totalPct.toFixed(1) + '%;background:var(--red);transition:width 0.25s ease;"></div></div>' +
          '</div>' +
          '<p style="font-size:0.82rem;color:var(--secondary-label);line-height:1.45;">Doubling your speed quadruples your braking distance. On ice, stopping distance can be 5× longer than on dry asphalt.</p>' +
        '</div>' +
      '</div>';

    function updateSimDOM() {
      var next = computeStoppingMetrics(UI.stoppingSim.speed, UI.stoppingSim.surface);
      $('#sim-speed-val', sc).innerHTML = UI.stoppingSim.speed + ' <span style="font-size:0.9rem;font-weight:600;">km/h</span>';
      $('#sim-total-val', sc).textContent = Math.round(next.total) + ' m';
      $('#sim-react-val', sc).textContent = next.reaction.toFixed(1) + ' m';
      $('#sim-brake-val', sc).textContent = next.braking.toFixed(1) + ' m';
      $('#sim-total-sub', sc).textContent = next.total.toFixed(1) + ' m';
      $('#sim-react-bar', sc).style.width = Math.min(100, (next.reaction / maxScale) * 100).toFixed(1) + '%';
      $('#sim-brake-bar', sc).style.width = Math.min(100, (next.braking / maxScale) * 100).toFixed(1) + '%';
      $('#sim-total-bar', sc).style.width = Math.min(100, (next.total / maxScale) * 100).toFixed(1) + '%';
      var zb = $('#sim-zone-badge', sc);
      zb.className = 'badge ' + next.zone.color;
      zb.textContent = next.zone.badge;
      $('#sim-zone-desc', sc).textContent = next.zone.desc;
    }

    var slider = $('#sim-speed-slider', sc);
    if (slider) {
      slider.oninput = function () {
        UI.stoppingSim.speed = Number(slider.value);
        updateSimDOM();
      };
    }

    $$('#sim-surface-ctrl .segment-btn', sc).forEach(function (btn) {
      btn.onclick = function () {
        C7.Audio.playTap();
        UI.stoppingSim.surface = btn.getAttribute('data-surface');
        $$('#sim-surface-ctrl .segment-btn', sc).forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        updateSimDOM();
      };
    });
  }

  var CHECKLIST_KEY = 'c7checklist_v1';
  var REGISTRY_CHECKLIST_ITEMS = [
    { id: 'id', text: 'Valid government-issued photo ID (plus birth certificate/passport if needed)' },
    { id: 'guardian', text: 'Parent or legal guardian signature (required if under 18)' },
    { id: 'payment', text: 'Payment ready: $5 knowledge test fee + registry service fee (capped at $12.60)' },
    { id: 'vision', text: 'Glasses or contact lenses (if needed for the registry vision screening)' },
    { id: 'retake', text: 'Know the 1-attempt-per-day rule after a fail' },
    { id: 'goal', text: 'Goal check: 25/30 (83%) to pass, auto-stops at 25✓ or 6✕' }
  ];

  function loadChecklistState() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(CHECKLIST_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveChecklistState(state) {
    try {
      if (global.localStorage) global.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function renderRegistryChecklist(backOpts) {
    setHeader(Object.assign({ title: 'Exam Day Checklist' }, backOpts));
    var checkedMap = loadChecklistState();
    var total = REGISTRY_CHECKLIST_ITEMS.length;
    var doneCount = REGISTRY_CHECKLIST_ITEMS.filter(function (it) { return !!checkedMap[it.id]; }).length;
    var pct = Math.round((doneCount / total) * 100);

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            iconBadge('exam', 'green') +
            '<div>' +
              '<h3 style="margin:0;">Registry Prep Progress</h3>' +
              '<p style="color:var(--secondary-label);font-size:0.84rem;margin:2px 0 0;">Saved automatically for your Alberta registry visit.</p>' +
            '</div>' +
          '</div>' +
          '<span id="chk-badge" class="badge ' + (doneCount === total ? 'badge-green' : 'badge-blue') + ' tabular-nums">' + doneCount + '/' + total + '</span>' +
        '</div>' +
        '<div class="progress-bar" style="height:10px;margin-bottom:6px;">' +
          '<div id="chk-progress-fill" class="progress-fill" style="width:' + pct + '%;background:' + (doneCount === total ? 'var(--green)' : 'var(--blue)') + ';transition:width 0.25s ease;"></div>' +
        '</div>' +
        '<div id="chk-status-text" style="font-size:0.82rem;color:var(--secondary-label);">' +
          (doneCount === total ? 'All set! You are ready for the Alberta Class 7 knowledge test.' : (total - doneCount) + ' item' + (total - doneCount === 1 ? '' : 's') + ' remaining') +
        '</div>' +
      '</div>' +
      '<div class="list-group" style="margin-bottom:14px;">' +
        REGISTRY_CHECKLIST_ITEMS.map(function (it, idx) {
          var isDone = !!checkedMap[it.id];
          return '<label class="list-row chk-item-row" data-id="' + esc(it.id) + '" style="cursor:pointer;align-items:flex-start;gap:12px;">' +
            '<input type="checkbox" class="chk-box" data-id="' + esc(it.id) + '" ' + (isDone ? 'checked' : '') + ' style="width:20px;height:20px;margin-top:2px;accent-color:var(--green);flex-shrink:0;cursor:pointer;">' +
            '<span class="list-row-main">' +
              '<span class="list-row-title" style="' + (isDone ? 'text-decoration:line-through;color:var(--secondary-label);' : '') + '">' + (idx + 1) + '. ' + esc(it.text) + '</span>' +
            '</span>' +
          '</label>';
        }).join('') +
      '</div>' +
      '<button type="button" class="btn btn-secondary btn-block" id="chk-reset-btn">Reset Checklist</button>';

    $$('.chk-box', sc).forEach(function (box) {
      box.onchange = function () {
        C7.Audio.playTap();
        var next = loadChecklistState();
        next[box.getAttribute('data-id')] = box.checked;
        saveChecklistState(next);
        renderRegistryChecklist(backOpts);
      };
    });

    $('#chk-reset-btn', sc).onclick = function () {
      C7.Audio.playTap();
      saveChecklistState({});
      showToast('Checklist reset');
      renderRegistryChecklist(backOpts);
    };
  }

  var DEMERIT_INFRACTIONS = [
    { id: 'distracted', title: 'Distracted driving', detail: '~$390 fine + 3 demerits', demerits: 3, zeroAlcohol: false },
    { id: 'speeding', title: 'Speeding 16–30 km/h over', detail: '3 demerits', demerits: 3, zeroAlcohol: false },
    { id: 'school_bus', title: 'Failing to stop for school bus', detail: '6 demerits', demerits: 6, zeroAlcohol: false },
    { id: 'red_light', title: 'Running red light', detail: '3 demerits', demerits: 3, zeroAlcohol: false },
    { id: 'tailgating', title: 'Following too closely', detail: '4 demerits', demerits: 4, zeroAlcohol: false },
    { id: 'passing', title: 'Improper passing', detail: '3 demerits', demerits: 3, zeroAlcohol: false },
    { id: 'zero_alcohol', title: 'GDL Zero Alcohol', detail: '30-day suspension + 7-day vehicle seizure', demerits: 0, zeroAlcohol: true }
  ];

  function renderDemeritCalc(backOpts) {
    setHeader(Object.assign({ title: 'GDL & Demerit Calculator' }, backOpts));
    var ds = UI.demeritState || { license: 'gdl', selected: {} };
    UI.demeritState = ds;
    var isGdl = ds.license === 'gdl';
    var limit = isGdl ? 8 : 15;
    var totalDemerits = 0;
    var hasZeroAlcohol = false;

    DEMERIT_INFRACTIONS.forEach(function (inf) {
      if (ds.selected[inf.id]) {
        totalDemerits += inf.demerits;
        if (inf.zeroAlcohol) hasZeroAlcohol = true;
      }
    });

    var pct = Math.min(100, Math.round((totalDemerits / limit) * 100));
    var isSuspended = totalDemerits >= limit || (isGdl && hasZeroAlcohol);
    var barColor = isSuspended ? 'var(--red)' : (totalDemerits >= limit - 2 ? 'var(--orange)' : 'var(--blue)');

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<div class="segmented-control" id="demerit-license-ctrl" style="margin-bottom:14px;">' +
          '<button type="button" class="segment-btn ' + (isGdl ? 'is-active' : '') + '" data-lic="gdl">Class 7 GDL (8 limit)</button>' +
          '<button type="button" class="segment-btn ' + (!isGdl ? 'is-active' : '') + '" data-lic="full">Full Class 5 (15 limit)</button>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">' +
          '<span style="font-weight:600;font-size:0.95rem;">Active Demerit Points</span>' +
          '<span class="tabular-nums" style="font-weight:800;font-size:1.5rem;color:' + (isSuspended ? 'var(--red)' : 'var(--label)') + ';">' + totalDemerits + ' <span style="font-size:0.9rem;color:var(--secondary-label);font-weight:600;">/ ' + limit + '</span></span>' +
        '</div>' +
        '<div class="progress-bar" style="height:12px;margin-bottom:10px;">' +
          '<div class="progress-fill" style="width:' + pct + '%;background:' + barColor + ';transition:width 0.25s ease;"></div>' +
        '</div>' +
        (isSuspended
          ? '<div style="padding:12px;border-radius:12px;background:rgba(255,59,48,0.14);border:1px solid rgba(255,59,48,0.4);color:var(--label);font-size:0.88rem;line-height:1.45;">' +
              '<strong>⚠ Suspension Triggered:</strong> ' +
              (isGdl && hasZeroAlcohol
                ? 'GDL Zero Alcohol violation triggers an immediate 30-day suspension + 7-day vehicle seizure' + (totalDemerits >= limit ? ' (plus ' + totalDemerits + ' demerit points).' : '.')
                : 'You reached ' + totalDemerits + ' demerits (limit ' + limit + ' for ' + (isGdl ? 'Class 7 GDL' : 'Full Class 5') + ').') +
            '</div>'
          : '<p style="font-size:0.84rem;color:var(--secondary-label);margin:0;">Tap infractions below to simulate how quickly ' + (isGdl ? 'GDL' : 'Class 5') + ' demerit points add up.</p>') +
      '</div>' +
      '<div style="display:grid;gap:10px;margin-bottom:14px;">' +
        DEMERIT_INFRACTIONS.map(function (inf) {
          var active = !!ds.selected[inf.id];
          return '<button type="button" class="card card-padded demerit-card" data-id="' + esc(inf.id) + '" style="text-align:left;display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;border:2px solid ' + (active ? 'var(--red)' : 'transparent') + ';background:' + (active ? 'rgba(255,59,48,0.08)' : 'var(--card)') + ';">' +
            '<div>' +
              '<div style="font-weight:600;font-size:0.95rem;">' + esc(inf.title) + '</div>' +
              '<div style="font-size:0.82rem;color:var(--secondary-label);margin-top:2px;">' + esc(inf.detail) + '</div>' +
            '</div>' +
            '<span class="badge ' + (active ? 'badge-red' : 'badge-neutral') + ' tabular-nums">' + (inf.zeroAlcohol ? 'Zero Tol.' : '+' + inf.demerits + ' pts') + '</span>' +
          '</button>';
        }).join('') +
      '</div>' +
      '<button type="button" class="btn btn-secondary btn-block" id="demerit-reset-btn">Clear Selection</button>';

    $$('#demerit-license-ctrl .segment-btn', sc).forEach(function (btn) {
      btn.onclick = function () {
        C7.Audio.playTap();
        UI.demeritState.license = btn.getAttribute('data-lic');
        renderDemeritCalc(backOpts);
      };
    });

    $$('.demerit-card', sc).forEach(function (card) {
      card.onclick = function () {
        C7.Audio.playTap();
        var id = card.getAttribute('data-id');
        UI.demeritState.selected[id] = !UI.demeritState.selected[id];
        renderDemeritCalc(backOpts);
      };
    });

    $('#demerit-reset-btn', sc).onclick = function () {
      C7.Audio.playTap();
      UI.demeritState.selected = {};
      renderDemeritCalc(backOpts);
    };
  }

  var SANDBOX_SCENARIOS = [
    { key: 'four_way_stop', label: '4-Way Stop', scenarioId: 'four_way_stop' },
    { key: 'right_on_red', label: 'Right on Red', scenarioId: 'right_on_red' },
    { key: 'left_turn_yield', label: 'Left Turn Yield', scenarioId: 'unprotected_left' },
    { key: 'roundabout', label: 'Roundabout', scenarioId: 'roundabout' },
    { key: 'school_bus', label: 'School Bus', scenarioId: 'school_bus' },
    { key: 'emergency_vehicle', label: 'Emergency', scenarioId: 'emergency_vehicle' },
    { key: 'zipper_merge', label: 'Zipper Merge', scenarioId: 'zipper_merge' },
    { key: 'hill_parking', label: 'Hill Parking', scenarioId: 'curb_parking' }
  ];

  function renderRowSandbox(backOpts) {
    setHeader(Object.assign({ title: 'Intersection & Rule Sandbox' }, backOpts));
    var activeKey = UI.sandboxScenario || 'four_way_stop';
    var entry = SANDBOX_SCENARIOS[0];
    for (var i = 0; i < SANDBOX_SCENARIOS.length; i++) {
      if (SANDBOX_SCENARIOS[i].key === activeKey) {
        entry = SANDBOX_SCENARIOS[i];
        break;
      }
    }
    var scen = C7.Scenarios && (C7.Scenarios[entry.key] || C7.Scenarios[entry.scenarioId]);

    var sc = $('#screen-container');
    sc.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
        SANDBOX_SCENARIOS.map(function (s) {
          var isAct = s.key === entry.key;
          return '<button type="button" class="btn btn-sm ' + (isAct ? 'btn-primary' : 'btn-neutral') + ' sandbox-chip" data-key="' + esc(s.key) + '">' + esc(s.label) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">' +
          '<h3 style="margin:0;">' + esc(scen ? scen.title : entry.label) + '</h3>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="sandbox-replay-btn">↻ Replay</button>' +
        '</div>' +
        '<div id="sandbox-stage" style="margin-bottom:14px;"></div>' +
        '<div style="padding:12px;border-radius:12px;background:var(--fill-secondary);">' +
          '<div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--blue);margin-bottom:4px;">Plain-English Rule</div>' +
          '<p style="margin:0;font-size:0.92rem;line-height:1.5;color:var(--label);">' + esc(scen ? scen.caption : 'Scenario unavailable.') + '</p>' +
        '</div>' +
      '</div>';

    var stageEl = $('#sandbox-stage', sc);
    if (scen && stageEl) {
      scen.render(stageEl);
    }

    $$('.sandbox-chip', sc).forEach(function (chip) {
      chip.onclick = function () {
        C7.Audio.playTap();
        UI.sandboxScenario = chip.getAttribute('data-key');
        renderRowSandbox(backOpts);
      };
    });

    var replayBtn = $('#sandbox-replay-btn', sc);
    if (replayBtn) {
      replayBtn.onclick = function () {
        C7.Audio.playTap();
        if (scen && stageEl) {
          stageEl.innerHTML = '';
          scen.render(stageEl);
        }
      };
    }
  }

  function renderFlashcards(backOpts) {
    setHeader(Object.assign({ title: 'Flashcards' }, backOpts));
    if (!UI.flashcardState) {
      UI.flashcardState = {
        deck: 'signs',
        cards: (C7.Signs.CATALOG || []).map(function (s) {
          return { front: C7.Signs.render(s.key, s.opts), backTitle: s.name, backText: s.meaning, qMatch: s.key };
        }),
        idx: 0,
        flipped: false,
        known: 0,
        notYet: 0
      };
    }
    var fs = UI.flashcardState;
    var card = fs.cards[fs.idx] || fs.cards[0];
    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="segmented-control" style="margin-bottom:14px;">' +
        '<button type="button" class="segment-btn ' + (fs.deck === 'signs' ? 'is-active' : '') + '" id="fc-deck-signs">Sign Deck</button>' +
        '<button type="button" class="segment-btn ' + (fs.deck === 'rules' ? 'is-active' : '') + '" id="fc-deck-rules">Rule Deck</button>' +
      '</div>' +
      '<div class="progress-bar" style="margin-bottom:8px;"><div class="progress-fill" style="width:' + Math.round(((fs.idx + 1) / fs.cards.length) * 100) + '%;"></div></div>' +
      '<p style="text-align:center;color:var(--secondary-label);font-size:0.85rem;margin-bottom:12px;">Card ' + (fs.idx + 1) + ' of ' + fs.cards.length + ' · Known: ' + fs.known + '</p>' +
      '<div class="flashcard-scene" style="margin-bottom:16px;">' +
        '<div class="flashcard ' + (fs.flipped ? 'is-flipped' : '') + '" id="fc-card" tabindex="0" role="button" aria-label="Flip flashcard">' +
          '<div class="flashcard-face">' +
            (fs.deck === 'signs' ? card.front : '<p style="font-size:1.1rem;font-weight:700;">' + esc(card.front) + '</p>') +
            '<span style="font-size:0.8rem;color:var(--secondary-label);margin-top:12px;">Tap to flip</span>' +
          '</div>' +
          '<div class="flashcard-face flashcard-back">' +
            '<h3 style="margin-bottom:8px;">' + esc(card.backTitle) + '</h3>' +
            '<p style="color:var(--secondary-label);line-height:1.5;">' + esc(card.backText) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="btn-row" style="margin-bottom:10px;">' +
        '<button type="button" class="btn btn-secondary" id="fc-notyet" style="flex:1;">Not Yet</button>' +
        '<button type="button" class="btn btn-success" id="fc-known" style="flex:1;">Known ✓</button>' +
      '</div>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-neutral btn-sm" id="fc-shuffle">Shuffle</button>' +
        '<button type="button" class="btn btn-primary btn-sm" id="fc-testme" style="flex:1;">Test Me on This Deck</button>' +
      '</div>';

    var switchDeck = function (type) {
      UI.flashcardState = {
        deck: type,
        cards: type === 'signs'
          ? (C7.Signs.CATALOG || []).map(function (s) {
              return { front: C7.Signs.render(s.key, s.opts), backTitle: s.name, backText: s.meaning, qMatch: s.key };
            })
          : (C7.Questions || []).slice(0, 30).map(function (q) {
              return { front: q.q, backTitle: q.options[q.answer], backText: q.simple || q.explanation, qId: q.id };
            }),
        idx: 0,
        flipped: false,
        known: 0,
        notYet: 0
      };
      renderFlashcards(backOpts);
    };
    $('#fc-deck-signs', sc).onclick = function () { switchDeck('signs'); };
    $('#fc-deck-rules', sc).onclick = function () { switchDeck('rules'); };
    $('#fc-card', sc).onclick = function () {
      fs.flipped = !fs.flipped;
      $('#fc-card', sc).classList.toggle('is-flipped', fs.flipped);
    };
    $('#fc-known', sc).onclick = function () {
      fs.known++;
      fs.flipped = false;
      fs.idx = (fs.idx + 1) % fs.cards.length;
      renderFlashcards(backOpts);
    };
    $('#fc-notyet', sc).onclick = function () {
      fs.notYet++;
      fs.flipped = false;
      fs.idx = (fs.idx + 1) % fs.cards.length;
      renderFlashcards(backOpts);
    };
    $('#fc-shuffle', sc).onclick = function () {
      fs.cards.sort(function () { return Math.random() - 0.5; });
      fs.idx = 0;
      fs.flipped = false;
      showToast('Deck shuffled');
      renderFlashcards(backOpts);
    };
    $('#fc-testme', sc).onclick = function () {
      var qs = fs.deck === 'signs'
        ? (C7.Questions || []).filter(function (q) { return q.topic === 'signs'; }).slice(0, 15)
        : (C7.Questions || []).slice(0, 15);
      startQuizMode('practice', { queue: qs, title: 'Flashcard Rapid Quiz' });
    };
  }

  function renderQuestionBrowser(backOpts) {
    setHeader(Object.assign({ title: 'Question Browser' }, backOpts));
    var st = C7.State.get();
    var f = UI.browserFilter;
    var filtered = (C7.Questions || []).filter(function (q) {
      if (f.topic !== 'all' && q.topic !== f.topic) return false;
      var a = st.answers && st.answers[q.id];
      if (f.pool === 'unseen' && a && a.seen > 0) return false;
      if (f.pool === 'mistakes' && (!a || a.lastCorrect !== false)) return false;
      if (f.pool === 'bookmarked' && (st.bookmarks || []).indexOf(q.id) === -1) return false;
      if (f.query && q.q.toLowerCase().indexOf(f.query.toLowerCase()) === -1) return false;
      return true;
    });

    var sc = $('#screen-container');
    sc.innerHTML =
      '<input type="search" id="qb-search" value="' + esc(f.query) + '" placeholder="Search 260 questions..." style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--separator);background:var(--card);color:var(--label);margin-bottom:10px;">' +
      '<div class="segmented-control" style="margin-bottom:10px;">' +
        ['all', 'unseen', 'mistakes', 'bookmarked'].map(function (p) {
          return '<button type="button" class="segment-btn qb-pool-btn ' + (f.pool === p ? 'is-active' : '') + '" data-pool="' + p + '">' + p.charAt(0).toUpperCase() + p.slice(1) + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;">' +
        '<button type="button" class="btn btn-sm qb-topic-btn ' + (f.topic === 'all' ? 'btn-primary' : 'btn-neutral') + '" data-topic="all">All</button>' +
        (C7.TOPICS || []).map(function (t) {
          return '<button type="button" class="btn btn-sm qb-topic-btn ' + (f.topic === t.id ? 'btn-primary' : 'btn-neutral') + '" data-topic="' + t.id + '">' + esc(t.shortName) + '</button>';
        }).join('') +
      '</div>' +
      '<p style="color:var(--secondary-label);font-size:0.85rem;margin-bottom:8px;">Showing ' + filtered.length + ' questions</p>' +
      '<div class="list-group">' +
        filtered.slice(0, 60).map(function (q) {
          var a = st.answers && st.answers[q.id];
          var badge = !a || !a.seen
            ? '<span class="badge badge-neutral">Unseen</span>'
            : (a.lastCorrect ? '<span class="badge badge-green">✓ ' + a.correct + '/' + a.seen + '</span>' : '<span class="badge badge-red">✕ ' + a.wrong + '</span>');
          return '<div class="list-row list-row-interactive qb-row" data-qid="' + esc(q.id) + '">' +
            '<span class="list-row-main"><span class="list-row-title" style="font-size:0.92rem;">' + esc(q.q) + '</span>' +
            '<span class="list-row-subtitle">' + esc(topicById(q.topic).shortName) + '</span></span>' +
            '<button type="button" class="qb-rec-btn" data-qid="' + esc(q.id) + '" style="border:none;background:transparent;cursor:pointer;">' + badge + '</button>' +
          '</div>';
        }).join('') +
      '</div>';

    var searchEl = $('#qb-search', sc);
    searchEl.oninput = function () { f.query = searchEl.value; renderQuestionBrowser(backOpts); };
    $$('.qb-pool-btn', sc).forEach(function (b) { b.onclick = function () { f.pool = b.getAttribute('data-pool'); renderQuestionBrowser(backOpts); }; });
    $$('.qb-topic-btn', sc).forEach(function (b) { b.onclick = function () { f.topic = b.getAttribute('data-topic'); renderQuestionBrowser(backOpts); }; });

    $$('.qb-rec-btn', sc).forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var qid = b.getAttribute('data-qid');
        var a = st.answers && st.answers[qid];
        openSheet('Question Record',
          a && a.seen
            ? '<p>Seen: <strong>' + a.seen + '</strong> · Correct: <strong>' + a.correct + '</strong> · Wrong: <strong>' + a.wrong + '</strong></p><p style="color:var(--secondary-label);margin-top:6px;">Last answered: ' + new Date(a.lastAt).toLocaleString() + '</p>'
            : '<p style="color:var(--secondary-label);">You have not answered this question yet.</p>'
        );
      };
    });

    $$('.qb-row', sc).forEach(function (row) {
      row.onclick = function () {
        var q = questionById(row.getAttribute('data-qid'));
        if (!q) return;
        openSheet('Question Preview',
          (q.sign ? '<div class="quiz-sign-wrap" style="margin:0 auto 12px;">' + C7.Signs.render(q.sign) + '</div>' : '') +
          '<p style="font-weight:600;margin-bottom:12px;">' + esc(q.q) + '</p>' +
          '<button type="button" class="btn btn-secondary btn-block" id="qb-reveal-btn">Reveal Answer</button>' +
          '<div id="qb-answer-box" hidden style="margin-top:12px;">' +
            '<p style="color:var(--green);font-weight:700;margin-bottom:6px;">✓ ' + esc(q.options[q.answer]) + '</p>' +
            '<p style="color:var(--secondary-label);">' + esc(q.explanation) + '</p>' +
          '</div>',
          function (body) {
            $('#qb-reveal-btn', body).onclick = function () {
              $('#qb-answer-box', body).hidden = false;
              $('#qb-reveal-btn', body).hidden = true;
            };
          }
        );
      };
    });
  }

  function renderCustomBuilder(backOpts) {
    setHeader(Object.assign({ title: 'Custom Quiz Builder' }, backOpts));
    var st = C7.State.get();
    var presets = st.customPresets || [];
    var sc = $('#screen-container');
    sc.innerHTML =
      (presets.length
        ? '<div class="section-header"><h2 class="section-title">Saved Recipes</h2></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
            presets.map(function (p, i) {
              return '<button type="button" class="btn btn-secondary btn-sm cb-preset-btn" data-idx="' + i + '">' + esc(p.label) + '</button>';
            }).join('') +
          '</div>'
        : '') +
      '<div class="card card-padded">' +
        '<h3 style="margin-bottom:10px;">Select Topics</h3>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">' +
          (C7.TOPICS || []).map(function (t) {
            return '<label class="badge badge-blue" style="cursor:pointer;padding:6px 10px;"><input type="checkbox" class="cb-topic-chk" value="' + t.id + '" checked style="margin-right:6px;">' + esc(t.shortName) + '</label>';
          }).join('') +
        '</div>' +
        '<label style="display:block;font-weight:600;margin-bottom:6px;">Question Count: <span id="cb-count-val">20</span></label>' +
        '<input type="range" id="cb-count" min="5" max="50" step="5" value="20" style="width:100%;margin-bottom:14px;">' +
        '<label style="display:block;font-weight:600;margin-bottom:6px;">Difficulty</label>' +
        '<select id="cb-diff" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);margin-bottom:14px;">' +
          '<option value="all">Mixed (All)</option>' +
          '<option value="1">Easy (1)</option>' +
          '<option value="2">Standard (2)</option>' +
          '<option value="3">Hard (3)</option>' +
        '</select>' +
        '<label style="display:block;font-weight:600;margin-bottom:6px;">Pool</label>' +
        '<select id="cb-pool" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);margin-bottom:16px;">' +
          '<option value="all">All Matching</option>' +
          '<option value="unseen">Unseen Only</option>' +
          '<option value="mistakes">My Mistakes</option>' +
        '</select>' +
        '<button type="button" class="btn btn-primary btn-block" id="cb-start">Start Custom Quiz</button>' +
      '</div>';

    var countInput = $('#cb-count', sc);
    countInput.oninput = function () { $('#cb-count-val', sc).textContent = countInput.value; };

    var launchRecipe = function (recipe) {
      var stNow = C7.State.get();
      var pool = (C7.Questions || []).filter(function (q) {
        if (recipe.topics.indexOf(q.topic) === -1) return false;
        if (recipe.diff !== 'all' && q.difficulty !== Number(recipe.diff)) return false;
        var a = stNow.answers && stNow.answers[q.id];
        if (recipe.pool === 'unseen' && a && a.seen > 0) return false;
        if (recipe.pool === 'mistakes' && (!a || a.lastCorrect !== false)) return false;
        return true;
      });
      if (!pool.length) { showToast('No questions match that filter'); return; }
      pool.sort(function () { return Math.random() - 0.5; });
      startQuizMode('practice', { queue: pool.slice(0, recipe.count), title: 'Custom Quiz' });
    };

    $$('.cb-preset-btn', sc).forEach(function (btn) {
      btn.onclick = function () {
        var rec = presets[Number(btn.getAttribute('data-idx'))];
        if (rec) launchRecipe(rec);
      };
    });

    $('#cb-start', sc).onclick = function () {
      var topics = $$('.cb-topic-chk:checked', sc).map(function (c) { return c.value; });
      if (!topics.length) { showToast('Pick at least one topic'); return; }
      var recipe = {
        topics: topics,
        count: Number(countInput.value),
        diff: $('#cb-diff', sc).value,
        pool: $('#cb-pool', sc).value,
        label: topics.length + ' topics · ' + countInput.value + ' Qs'
      };
      var nextPresets = [recipe].concat(presets.filter(function (p) { return p.label !== recipe.label; })).slice(0, 3);
      C7.State.set({ customPresets: nextPresets });
      launchRecipe(recipe);
    };
  }

  function renderSignGallery(backOpts) {
    setHeader(Object.assign({ title: 'Sign Gallery' }, backOpts));
    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="sign-grid">' +
        (C7.Signs.CATALOG || []).map(function (s) {
          return '<button type="button" class="sign-tile" data-key="' + esc(s.key) + '">' +
            C7.Signs.render(s.key, s.opts) +
            '<span style="font-size:0.85rem;font-weight:600;margin-top:8px;">' + esc(s.name) + '</span>' +
            '<span style="font-size:0.75rem;color:var(--secondary-label);">' + esc(s.category) + '</span>' +
          '</button>';
        }).join('') +
      '</div>';

    $$('.sign-tile', sc).forEach(function (btn) {
      btn.onclick = function () {
        var key = btn.getAttribute('data-key');
        var item = (C7.Signs.CATALOG || []).find(function (x) { return x.key === key; });
        if (!item) return;
        openSheet(item.name,
          '<div style="display:flex;justify-content:center;padding:12px;">' + C7.Signs.render(item.key, Object.assign({ size: 160 }, item.opts)) + '</div>' +
          '<p style="line-height:1.5;margin-top:8px;">' + esc(item.meaning) + '</p>'
        );
      };
    });
  }

  function renderGlossary(backOpts) {
    setHeader(Object.assign({ title: 'Glossary' }, backOpts));
    var sc = $('#screen-container');
    sc.innerHTML =
      '<input type="search" id="gl-search" placeholder="Filter terms..." style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--separator);background:var(--card);color:var(--label);margin-bottom:12px;">' +
      '<div id="gl-list" class="list-group">' +
        (C7.Glossary || []).map(function (g) {
          return '<div class="list-row gl-item" data-text="' + esc((g.term + ' ' + g.def).toLowerCase()) + '" style="flex-direction:column;align-items:flex-start;">' +
            '<strong>' + esc(g.term) + '</strong>' +
            '<p style="font-size:0.9rem;margin:4px 0;">' + esc(g.def) + '</p>' +
            '<p style="font-size:0.82rem;color:var(--secondary-label);">Example: ' + esc(g.example) + '</p>' +
          '</div>';
        }).join('') +
      '</div>';

    $('#gl-search', sc).oninput = function (e) {
      var q = e.target.value.toLowerCase();
      $$('.gl-item', sc).forEach(function (el) {
        el.style.display = el.getAttribute('data-text').indexOf(q) !== -1 ? '' : 'none';
      });
    };
  }

  function renderCheatSheet(backOpts) {
    setHeader(Object.assign({ title: 'Cheat Sheet', rightLabel: 'Print', onRight: function () { global.print(); } }, backOpts));
    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="no-print" style="margin-bottom:14px;">' +
        '<button type="button" class="btn btn-primary btn-block" id="cs-print-btn">🖨️ Print / Save as PDF</button>' +
      '</div>' +
      (C7.CheatSheet || []).map(function (sec) {
        return '<div class="card card-padded" style="margin-bottom:12px;">' +
          '<h3 style="margin-bottom:8px;">' + esc(sec.title) + '</h3>' +
          '<table class="cheat-table">' +
            sec.rows.map(function (r) {
              return '<tr><td><strong>' + esc(r.label) + '</strong></td><td style="color:var(--blue);font-weight:700;">' + esc(r.value) + '</td><td style="color:var(--secondary-label);">' + esc(r.note || '') + '</td></tr>';
            }).join('') +
          '</table>' +
        '</div>';
      }).join('');
    $('#cs-print-btn', sc).onclick = function () { global.print(); };
  }

  function renderSettings(backOpts) {
    setHeader(Object.assign({ title: 'Settings' }, backOpts));
    var st = C7.State.get();
    var s = st.settings || {};
    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<label style="display:block;font-weight:600;margin-bottom:8px;">Appearance</label>' +
        '<div class="segmented-control" style="margin-bottom:14px;">' +
          ['auto', 'light', 'dark'].map(function (th) {
            return '<button type="button" class="segment-btn set-theme-btn ' + (s.theme === th ? 'is-active' : '') + '" data-theme="' + th + '">' + th.charAt(0).toUpperCase() + th.slice(1) + '</button>';
          }).join('') +
        '</div>' +
        '<label style="display:block;font-weight:600;margin-bottom:8px;">Text Size</label>' +
        '<div class="segmented-control">' +
          [{ id: 's', lbl: 'Small' }, { id: 'm', lbl: 'Medium' }, { id: 'l', lbl: 'Large' }].map(function (sz) {
            return '<button type="button" class="segment-btn set-size-btn ' + (s.textSize === sz.id ? 'is-active' : '') + '" data-size="' + sz.id + '">' + sz.lbl + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="list-group" style="margin-bottom:14px;">' +
        renderToggleRow('set-sound', 'Sound Effects', !!s.sound) +
        renderToggleRow('set-haptics', 'Haptic Vibration', !!s.haptics) +
        renderToggleRow('set-zen', 'Zen Mode Default', !!s.zenMode, 'Hides timer, pace & score during quizzes to reduce test anxiety') +
        renderToggleRow('set-autoadv', 'Auto-Advance Correct (Practice)', !!s.autoAdvance) +
      '</div>' +
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<label style="display:block;font-weight:600;margin-bottom:6px;">Daily Goal: <span id="set-goal-val">' + (s.dailyGoal || 15) + '</span> questions</label>' +
        '<input type="range" id="set-goal" min="5" max="40" step="5" value="' + (s.dailyGoal || 15) + '" style="width:100%;margin-bottom:14px;">' +
        '<label style="display:block;font-weight:600;margin-bottom:6px;">Test Date</label>' +
        '<input type="date" id="set-date" value="' + esc((st.profile && st.profile.testDate) || '') + '" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);margin-bottom:14px;">' +
        '<label style="display:block;font-weight:600;margin-bottom:6px;">Read-Aloud Speed: <span id="set-speed-val">' + (s.readAloudSpeed || 1) + 'x</span></label>' +
        '<input type="range" id="set-speed" min="0.7" max="1.5" step="0.1" value="' + (s.readAloudSpeed || 1) + '" style="width:100%;">' +
      '</div>' +
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<h3 style="margin-bottom:4px;">Suggestions &amp; Feedback</h3>' +
        '<p style="color:var(--secondary-label);font-size:0.85rem;margin-bottom:12px;">Have an idea for a new feature, question fix, or UI improvement? Send it straight to our inbox.</p>' +
        '<div class="segmented-control" style="margin-bottom:10px;">' +
          ['Feature Idea', 'Question Fix', 'Bug Report', 'Design'].map(function (cat, i) {
            return '<button type="button" class="segment-btn sug-cat-btn ' + (i === 0 ? 'is-active' : '') + '" data-cat="' + esc(cat) + '">' + esc(cat) + '</button>';
          }).join('') +
        '</div>' +
        '<input type="email" id="set-sug-email" placeholder="Your email (optional, if you want a reply)" style="width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);margin-bottom:8px;">' +
        '<textarea id="set-suggestion-input" rows="3" placeholder="Share your suggestion..." style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--separator);background:var(--card-elevated);color:var(--label);margin-bottom:10px;resize:vertical;"></textarea>' +
        '<button type="button" class="btn btn-primary btn-block" id="set-sug-send" style="margin-bottom:' + ((st.suggestions && st.suggestions.length) ? '12px' : '0') + ';">Send Suggestion</button>' +
        ((st.suggestions && st.suggestions.length)
          ? '<div class="list-group" style="margin-top:8px;">' +
              st.suggestions.slice().reverse().slice(0, 5).map(function (sug) {
                return '<div class="list-row" style="flex-direction:column;align-items:flex-start;gap:4px;">' +
                  '<div style="display:flex;justify-content:space-between;width:100%;align-items:center;">' +
                    '<span class="badge badge-blue">' + esc(sug.category || 'Suggestion') + '</span>' +
                    '<span style="font-size:0.75rem;color:var(--secondary-label);">' + new Date(sug.at).toLocaleDateString() + '</span>' +
                  '</div>' +
                  '<p style="font-size:0.9rem;line-height:1.4;">' + esc(sug.text) + '</p>' +
                '</div>';
              }).join('') +
            '</div>'
          : '') +
      '</div>' +
      '<div class="btn-row" style="flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-secondary btn-block" id="set-redo-ob">Redo Onboarding</button>' +
        '<button type="button" class="btn btn-danger btn-block" id="set-reset">Reset All Progress</button>' +
      '</div>';

    var updateSettings = function (patch) {
      var cur = C7.State.get();
      C7.State.set({ settings: Object.assign({}, cur.settings, patch) });
      applySettingsToDOM();
    };

    $$('.set-theme-btn', sc).forEach(function (b) {
      b.onclick = function () { updateSettings({ theme: b.getAttribute('data-theme') }); renderSettings(backOpts); };
    });
    $$('.set-size-btn', sc).forEach(function (b) {
      b.onclick = function () { updateSettings({ textSize: b.getAttribute('data-size') }); renderSettings(backOpts); };
    });
    $('#set-sound', sc).onchange = function (e) { updateSettings({ sound: e.target.checked }); };
    $('#set-haptics', sc).onchange = function (e) { updateSettings({ haptics: e.target.checked }); };
    $('#set-zen', sc).onchange = function (e) { updateSettings({ zenMode: e.target.checked }); };
    $('#set-autoadv', sc).onchange = function (e) { updateSettings({ autoAdvance: e.target.checked }); };

    $('#set-goal', sc).oninput = function (e) {
      $('#set-goal-val', sc).textContent = e.target.value;
      updateSettings({ dailyGoal: Number(e.target.value) });
    };
    $('#set-date', sc).onchange = function (e) {
      var cur = C7.State.get();
      C7.State.set({ profile: Object.assign({}, cur.profile, { testDate: e.target.value || null }) });
      showToast('Test date updated');
    };
    $('#set-speed', sc).oninput = function (e) {
      $('#set-speed-val', sc).textContent = e.target.value + 'x';
      updateSettings({ readAloudSpeed: Number(e.target.value) });
    };
    var selectedSugCat = 'Feature Idea';
    $$('.sug-cat-btn', sc).forEach(function (b) {
      b.onclick = function () {
        selectedSugCat = b.getAttribute('data-cat');
        $$('.sug-cat-btn', sc).forEach(function (x) { x.classList.toggle('is-active', x === b); });
      };
    });
    $('#set-sug-send', sc).onclick = function () {
      var ta = $('#set-suggestion-input', sc);
      var emailEl = $('#set-sug-email', sc);
      var sendBtn = $('#set-sug-send', sc);
      var txt = ta ? ta.value.trim() : '';
      var replyTo = emailEl ? emailEl.value.trim() : '';
      if (!txt) { showToast('Please enter a suggestion first'); return; }

      sendBtn.disabled = true;
      sendBtn.textContent = 'Sending...';

      var cur = C7.State.get();
      var list = (cur.suggestions || []).slice();
      list.push({ category: selectedSugCat, text: txt, at: Date.now() });
      C7.State.set({ suggestions: list });

      fetch('https://formsubmit.co/ajax/realhussnainmuhammad999@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Alberta Class 7 Suggestion: ' + selectedSugCat,
          category: selectedSugCat,
          email: replyTo || 'anonymous@albertaclass7.vercel.app',
          message: txt
        })
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      }).then(function () {
        C7.Audio.playCorrect();
        showToast('Suggestion sent! Thank you.');
        renderSettings(backOpts);
      }).catch(function () {
        var subject = encodeURIComponent('Alberta Class 7 Suggestion (' + selectedSugCat + ')');
        var body = encodeURIComponent('Category: ' + selectedSugCat + '\n\n' + txt);
        global.location.href = 'mailto:realhussnainmuhammad999@gmail.com?subject=' + subject + '&body=' + body;
        showToast('Saved locally & opened email app');
        renderSettings(backOpts);
      });
    };
    $('#set-redo-ob', sc).onclick = function () { startOnboarding(true); };
    $('#set-reset', sc).onclick = resetStatsConfirm;
  }

  function renderToggleRow(id, label, checked, subtitle) {
    return '<label class="list-row" style="cursor:pointer;">' +
      '<span class="list-row-main">' +
        '<span class="list-row-title">' + esc(label) + '</span>' +
        (subtitle ? '<span class="list-row-subtitle">' + esc(subtitle) + '</span>' : '') +
      '</span>' +
      '<span class="ios-switch"><input type="checkbox" id="' + id + '" ' + (checked ? 'checked' : '') + '><span class="ios-switch-track"><span class="ios-switch-thumb"></span></span></span>' +
    '</label>';
  }

  function renderAbout(backOpts) {
    setHeader(Object.assign({ title: 'About & Fees' }, backOpts));
    var sc = $('#screen-container');
    sc.innerHTML =
      '<div class="card card-padded" style="margin-bottom:14px;">' +
        '<h3 style="margin-bottom:8px;">Official Alberta Class 7 Knowledge Test</h3>' +
        '<ul style="padding-left:20px;display:grid;gap:6px;line-height:1.5;">' +
          '<li><strong>Format:</strong> 30 multiple-choice questions, pass at 25/30 (83%).</li>' +
          '<li><strong>Auto-stop:</strong> Ends automatically at 25 correct or 6 wrong.</li>' +
          '<li><strong>Time limit:</strong> None, written at an Alberta registry office.</li>' +
          '<li><strong>Fee:</strong> $5 knowledge test fee plus a registry service charge capped at $12.60.</li>' +
          '<li><strong>Retakes:</strong> Maximum of 1 attempt per day after a fail.</li>' +
        '</ul>' +
      '</div>' +
      '<div class="card card-padded">' +
        '<h3 style="margin-bottom:8px;">Disclaimer</h3>' +
        '<p style="color:var(--secondary-label);line-height:1.5;">This app is an independent practice tool for the Alberta Class 7 learner\'s knowledge test. It is not affiliated with, endorsed by, or connected to the Government of Alberta or any Alberta registry agent.</p>' +
      '</div>';
  }

  /* --------------------------------------------------------------------------
   * Router & Global Listeners
   * -------------------------------------------------------------------------- */
  function renderCurrentView() {
    if (UI.currentView === 'quiz') { renderQuizSession(); animateRings($('#screen-container')); return; }
    if (UI.currentView === 'result') { renderResultScreen(); animateRings($('#screen-container')); return; }
    if (UI.currentView === 'lesson') { renderLessonStep(); animateRings($('#screen-container')); return; }
    if (UI.currentView === 'subview') { renderSubview(); animateRings($('#screen-container')); return; }

    if (UI.currentTab === 'home') renderHome();
    else if (UI.currentTab === 'class') renderClassMap();
    else if (UI.currentTab === 'practice') renderPracticeLauncher();
    else if (UI.currentTab === 'progress') renderProgress();
    else if (UI.currentTab === 'more') renderMoreMenu();
    animateRings($('#screen-container'));
  }

  function formatDuration(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function init() {
    applySettingsToDOM();

    // Tab bar clicks
    $$('.tab-item').forEach(function (btn) {
      btn.onclick = function () {
        C7.Audio.playTap();
        setActiveTab(btn.getAttribute('data-tab'));
      };
    });

    // Sheet close
    var closeBtn = $('#sheet-close-btn');
    if (closeBtn) closeBtn.onclick = closeSheet;
    var backdrop = $('#sheet-backdrop');
    if (backdrop) backdrop.onclick = closeSheet;

    // Collapsing large-title scroll
    global.addEventListener('scroll', function () {
      var bar = $('#top-bar');
      if (bar) bar.classList.toggle('is-scrolled', global.scrollY > 28);
    }, { passive: true });

    // Keyboard navigation for Quiz Mode
    document.addEventListener('keydown', function (e) {
      if (UI.currentView !== 'quiz') return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      var sess = C7.State.getActiveSession();
      if (!sess) return;
      var q = questionById(sess.queue[sess.index]);
      if (!q) return;

      if (['1', '2', '3', '4'].indexOf(e.key) !== -1) {
        var idx = Number(e.key) - 1;
        if (sess.mode === 'exam' || !sess.responses[q.id]) {
          handleQuizAnswer(sess, q, idx);
        }
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        advanceQuiz(sess);
      } else if (e.key === 'ArrowLeft') {
        if (sess.index > 0) {
          sess.index--;
          C7.State.setActiveSession(sess);
          renderQuizSession();
        }
      } else if (e.key.toLowerCase() === 'f') {
        var fb = $('#quiz-flag-btn');
        if (fb) fb.click();
      } else if (e.key === '?') {
        var sb = $('#quiz-shortcuts-btn');
        if (sb) sb.click();
      }
    });

    // Restore active quiz on refresh, or show onboarding if first launch, else Home
    var st = C7.State.get();
    var active = C7.State.getActiveSession();
    if (!st.onboarded) {
      renderHome();
      startOnboarding(false);
    } else if (active && active.queue && active.queue.length) {
      UI.currentView = 'quiz';
      renderQuizSession();
    } else {
      setActiveTab('home');
    }
  }

  C7.App = {
    init: init,
    setActiveTab: setActiveTab,
    startQuizMode: startQuizMode,
    startLesson: startLesson
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
