(function () {
  'use strict';

  window.C7 = window.C7 || {};

  /* -------------------------------------------------------------------------
   * 1. Self-contained CSS for Animated SVG Scenarios & Interactive Exercises
   * ---------------------------------------------------------------------- */
  function injectLessonStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('c7-lessons-styles')) return;

    var style = document.createElement('style');
    style.id = 'c7-lessons-styles';
    style.textContent = [
      '.c7-scenario-wrap { position: relative; border-radius: 14px; overflow: hidden; background: #1c1c1e; border: 1px solid var(--separator, rgba(120,120,128,0.25)); }',
      '.c7-scenario-svg { display: block; width: 100%; height: auto; }',
      '.c7-sc-play .c7-anim-car-a { animation: c7CarA 4.2s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-car-b { animation: c7CarB 4.2s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-car-c { animation: c7CarC 4.2s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-turn-right { animation: c7TurnRight 4.5s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-left-yield { animation: c7LeftYield 4.8s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-oncoming { animation: c7Oncoming 4.8s linear infinite; }',
      '.c7-sc-play .c7-anim-roundabout { animation: c7Roundabout 5s linear infinite; }',
      '.c7-sc-play .c7-anim-roundabout-wait { animation: c7RoundaboutWait 5s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-flash-red { animation: c7FlashRed 0.7s steps(2, start) infinite; }',
      '.c7-sc-play .c7-anim-flash-blue { animation: c7FlashBlue 0.7s steps(2, start) infinite; }',
      '.c7-sc-play .c7-anim-bus-stop { animation: c7BusCars 4.5s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-emer-pass { animation: c7EmerPass 4.2s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-brake-short { animation: c7BrakeShort 4s ease-out infinite; }',
      '.c7-sc-play .c7-anim-brake-long { animation: c7BrakeLong 4s ease-out infinite; }',
      '.c7-sc-play .c7-anim-zip-top { animation: c7ZipTop 4.4s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-zip-bot { animation: c7ZipBot 4.4s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-wheel-left { animation: c7WheelLeft 3.5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }',
      '.c7-sc-play .c7-anim-wheel-right { animation: c7WheelRight 3.5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }',
      '.c7-sc-play .c7-anim-train { animation: c7Train 4.5s linear infinite; }',
      '.c7-sc-play .c7-anim-cyclist { animation: c7Cyclist 4.5s linear infinite; }',
      '.c7-sc-play .c7-anim-pass-cyc { animation: c7PassCyc 4.5s ease-in-out infinite; }',
      '.c7-sc-play .c7-anim-skid { animation: c7Skid 4.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }',
      '.c7-sc-play .c7-anim-blind-drive { animation: c7BlindDrive 4.2s linear infinite; }',
      '.c7-sc-play .c7-anim-clock-sweep { animation: c7ClockSweep 4s ease-in-out infinite; transform-box: fill-box; transform-origin: bottom center; }',
      '.c7-sc-play .c7-anim-pulse { animation: c7Pulse 1.4s ease-in-out infinite; }',

      '@keyframes c7CarA { 0%,15%{transform:translate(0,0)} 45%,100%{transform:translate(0,-135px)} }',
      '@keyframes c7CarB { 0%,45%{transform:translate(0,0)} 75%,100%{transform:translate(-140px,0)} }',
      '@keyframes c7CarC { 0%,70%{transform:translate(0,0)} 95%,100%{transform:translate(0,120px)} }',
      '@keyframes c7TurnRight { 0%,25%{transform:translate(0,0) rotate(0deg)} 45%{transform:translate(0,-30px) rotate(0deg)} 75%,100%{transform:translate(68px,-65px) rotate(90deg)} }',
      '@keyframes c7LeftYield { 0%,48%{transform:translate(0,0) rotate(0deg)} 60%{transform:translate(0,-32px) rotate(0deg)} 88%,100%{transform:translate(-72px,-66px) rotate(-90deg)} }',
      '@keyframes c7Oncoming { 0%{transform:translate(0,0)} 55%,100%{transform:translate(0,220px)} }',
      '@keyframes c7Roundabout { 0%{transform:rotate(0deg)} 100%{transform:rotate(-360deg)} }',
      '@keyframes c7RoundaboutWait { 0%,40%{transform:translate(0,0)} 70%,100%{transform:translate(0,-44px)} }',
      '@keyframes c7FlashRed { 0%{opacity:1} 50%{opacity:0.2} 100%{opacity:1} }',
      '@keyframes c7FlashBlue { 0%{opacity:0.2} 50%{opacity:1} 100%{opacity:0.2} }',
      '@keyframes c7BusCars { 0%,20%{transform:translate(0,0)} 45%,100%{transform:translate(0,0)} }',
      '@keyframes c7EmerPass { 0%{transform:translate(0,0)} 50%{transform:translate(-38px,-70px)} 100%{transform:translate(-38px,-175px)} }',
      '@keyframes c7BrakeShort { 0%{transform:translate(0,0)} 55%,100%{transform:translate(115px,0)} }',
      '@keyframes c7BrakeLong { 0%{transform:translate(0,0)} 80%,100%{transform:translate(205px,0)} }',
      '@keyframes c7ZipTop { 0%,30%{transform:translate(0,0)} 70%,100%{transform:translate(160px,28px)} }',
      '@keyframes c7ZipBot { 0%,10%{transform:translate(0,0)} 55%,100%{transform:translate(165px,0)} }',
      '@keyframes c7WheelLeft { 0%,20%{transform:rotate(0deg)} 50%,100%{transform:rotate(-28deg)} }',
      '@keyframes c7WheelRight { 0%,20%{transform:rotate(0deg)} 50%,100%{transform:rotate(28deg)} }',
      '@keyframes c7Train { 0%{transform:translate(-260px,0)} 100%{transform:translate(340px,0)} }',
      '@keyframes c7Cyclist { 0%{transform:translate(0,0)} 100%{transform:translate(220px,0)} }',
      '@keyframes c7PassCyc { 0%{transform:translate(0,0)} 35%{transform:translate(75px,-32px)} 70%{transform:translate(165px,-32px)} 100%{transform:translate(230px,0)} }',
      '@keyframes c7Skid { 0%{transform:translate(0,0) rotate(0deg)} 30%{transform:translate(70px,-6px) rotate(22deg)} 60%{transform:translate(135px,0) rotate(6deg)} 100%{transform:translate(210px,0) rotate(0deg)} }',
      '@keyframes c7BlindDrive { 0%{transform:translate(0,0)} 100%{transform:translate(210px,0)} }',
      '@keyframes c7ClockSweep { 0%{transform:rotate(0deg)} 100%{transform:rotate(150deg)} }',
      '@keyframes c7Pulse { 0%,100%{opacity:0.45} 50%{opacity:1} }',

      '@media (prefers-reduced-motion: reduce) {',
      '  .c7-sc-play * { animation: none !important; transition: none !important; }',
      '}',

      /* Exercise UI */
      '.c7-ex-card { background: var(--card, #fff); border-radius: 16px; padding: 16px; border: 1px solid var(--separator, rgba(120,120,128,0.2)); }',
      '.c7-ex-prompt { font-size: 1rem; font-weight: 600; color: var(--label, #000); margin: 0 0 12px 0; line-height: 1.4; }',
      '.c7-ex-btn { min-height: 44px; padding: 10px 14px; border-radius: 12px; border: 1px solid var(--separator, rgba(120,120,128,0.25)); background: var(--fill, rgba(120,120,128,0.12)); color: var(--label, #000); font-size: 0.95rem; font-weight: 500; cursor: pointer; text-align: left; width: 100%; transition: transform 0.15s ease, background 0.15s ease; }',
      '.c7-ex-btn:active { transform: scale(0.98); }',
      '.c7-ex-btn-primary { background: var(--blue, #007aff); color: #fff; border-color: transparent; text-align: center; font-weight: 600; }',
      '.c7-ex-btn-danger { background: var(--red, #ff3b30); color: #fff; border-color: transparent; text-align: center; font-weight: 600; }',
      '.c7-ex-btn-success { background: var(--green, #34c759); color: #fff; border-color: transparent; text-align: center; font-weight: 600; }',
      '.c7-ex-btn.is-correct { background: rgba(52,199,89,0.16); border-color: var(--green, #34c759); color: var(--label, #000); }',
      '.c7-ex-btn.is-wrong { background: rgba(255,59,48,0.16); border-color: var(--red, #ff3b30); color: var(--label, #000); }',
      '.c7-ex-grid { display: grid; gap: 10px; }',
      '.c7-ex-row { display: flex; gap: 10px; align-items: center; }',
      '.c7-ex-feedback { margin-top: 12px; padding: 12px; border-radius: 12px; font-size: 0.92rem; line-height: 1.45; }',
      '.c7-ex-feedback.ok { background: rgba(52,199,89,0.14); border: 1px solid rgba(52,199,89,0.4); color: var(--label, #000); }',
      '.c7-ex-feedback.bad { background: rgba(255,149,0,0.14); border: 1px solid rgba(255,149,0,0.45); color: var(--label, #000); }',
      '.c7-ex-variant { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--separator, rgba(120,120,128,0.22)); }',
      '.c7-ex-step-pill { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 12px; background: var(--blue, #007aff); color: #fff; font-size: 0.8rem; font-weight: 700; margin-right: 8px; flex-shrink: 0; }',
      '.c7-ex-slider { width: 100%; accent-color: var(--blue, #007aff); height: 32px; cursor: pointer; }',
      '.c7-flip-card { background: var(--fill, rgba(120,120,128,0.12)); border-radius: 14px; padding: 16px; text-align: center; cursor: pointer; border: 1px dashed var(--blue, #007aff); margin-bottom: 12px; }',
      '.c7-tap-car { cursor: pointer; transition: opacity 0.15s ease; }',
      '.c7-tap-car:hover { opacity: 0.85; }'
    ].join('\n');

    document.head.appendChild(style);
  }

  /* -------------------------------------------------------------------------
   * Helper to build scenario objects with both svgHtml & render(containerEl)
   * ---------------------------------------------------------------------- */
  function makeScenario(id, title, durationMs, caption, svgHtml) {
    return {
      id: id,
      title: title,
      durationMs: durationMs,
      caption: caption,
      svgHtml: svgHtml,
      animateClass: 'c7-sc-play',
      render: function (containerEl) {
        injectLessonStyles();
        if (!containerEl) return;
        containerEl.innerHTML = '<div class="c7-scenario-wrap c7-sc-play">' + svgHtml + '</div>';
      }
    };
  }

  /* -------------------------------------------------------------------------
   * 2. window.C7.Scenarios (16 Animated SVG Scenarios)
   * ---------------------------------------------------------------------- */
  window.C7.Scenarios = {
    four_way_stop: makeScenario(
      'four_way_stop',
      '4-Way Stop Order',
      4200,
      'Car A stopped first and goes first. Cars B & C arrived together: Car B is on the right, so B goes before C.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Four-way stop order animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="115" y="0" width="90" height="200" fill="#3a3a3c"/>' +
        '<rect x="0" y="55" width="320" height="90" fill="#3a3a3c"/>' +
        '<line x1="160" y1="0" x2="160" y2="55" stroke="#ffd60a" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<line x1="160" y1="145" x2="160" y2="200" stroke="#ffd60a" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<line x1="0" y1="100" x2="115" y2="100" stroke="#ffd60a" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<line x1="205" y1="100" x2="320" y2="100" stroke="#ffd60a" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<line x1="160" y1="146" x2="204" y2="146" stroke="#fff" stroke-width="3"/>' +
        '<line x1="206" y1="56" x2="206" y2="100" stroke="#fff" stroke-width="3"/>' +
        '<line x1="116" y1="54" x2="160" y2="54" stroke="#fff" stroke-width="3"/>' +
        '<g class="c7-anim-car-a"><rect x="170" y="152" width="22" height="34" rx="5" fill="#34c759"/><text x="181" y="174" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">A</text></g>' +
        '<g class="c7-anim-car-b"><rect x="212" y="66" width="34" height="22" rx="5" fill="#007aff"/><text x="229" y="81" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">B</text></g>' +
        '<g class="c7-anim-car-c"><rect x="126" y="16" width="22" height="34" rx="5" fill="#ff9500"/><text x="137" y="38" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">C</text></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Order: 1st A (arrived first) → 2nd B (right of C) → 3rd C</text>' +
      '</svg>'
    ),

    right_on_red: makeScenario(
      'right_on_red',
      'Right Turn on Red',
      4500,
      'Come to a complete stop behind the stop line, yield to pedestrians and cross traffic, then turn into the curb lane.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Right turn on red animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="115" y="0" width="90" height="200" fill="#3a3a3c"/>' +
        '<rect x="0" y="55" width="320" height="90" fill="#3a3a3c"/>' +
        '<line x1="160" y1="146" x2="205" y2="146" stroke="#fff" stroke-width="3"/>' +
        '<rect x="212" y="150" width="18" height="36" rx="4" fill="#1c1c1e"/>' +
        '<circle cx="221" cy="160" r="5" fill="#ff3b30" class="c7-anim-pulse"/>' +
        '<circle cx="221" cy="175" r="5" fill="#48484a"/>' +
        '<g class="c7-anim-turn-right"><rect x="172" y="154" width="22" height="34" rx="5" fill="#007aff"/><text x="183" y="175" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">YOU</text></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Full Stop behind line → Check clear → Curb lane</text>' +
      '</svg>'
    ),

    unprotected_left: makeScenario(
      'unprotected_left',
      'Unprotected Left Turn',
      4800,
      'Wait with wheels straight until oncoming traffic clears, then turn into the nearest lane left of centre.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Unprotected left turn yield animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="115" y="0" width="90" height="200" fill="#3a3a3c"/>' +
        '<rect x="0" y="55" width="320" height="90" fill="#3a3a3c"/>' +
        '<line x1="160" y1="0" x2="160" y2="55" stroke="#ffd60a" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<line x1="160" y1="145" x2="160" y2="200" stroke="#ffd60a" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<g class="c7-anim-oncoming"><rect x="126" y="-25" width="22" height="34" rx="5" fill="#ff3b30"/><text x="137" y="-4" fill="#fff" font-size="9" font-weight="bold" text-anchor="middle">ON</text></g>' +
        '<g class="c7-anim-left-yield"><rect x="166" y="148" width="22" height="34" rx="5" fill="#007aff"/><text x="177" y="169" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">YOU</text></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Yield to oncoming traffic before turning left</text>' +
      '</svg>'
    ),

    roundabout: makeScenario(
      'roundabout',
      'Roundabout Entry & Exit',
      5000,
      'Yield to traffic already inside the circle (moving counter-clockwise). Signal right before your exit.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Roundabout entry and exit animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="130" y="0" width="60" height="200" fill="#3a3a3c"/>' +
        '<rect x="0" y="70" width="320" height="60" fill="#3a3a3c"/>' +
        '<circle cx="160" cy="100" r="62" fill="#3a3a3c" stroke="#8e8e93" stroke-width="2"/>' +
        '<circle cx="160" cy="100" r="28" fill="#34c759" opacity="0.35" stroke="#34c759" stroke-width="2"/>' +
        '<g transform="translate(160,100)"><g class="c7-anim-roundabout"><rect x="-10" y="-52" width="20" height="14" rx="4" fill="#ff9500"/></g></g>' +
        '<g class="c7-anim-roundabout-wait"><rect x="165" y="166" width="18" height="26" rx="4" fill="#007aff"/></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Yield to circle traffic • Signal RIGHT to exit</text>' +
      '</svg>'
    ),

    school_bus: makeScenario(
      'school_bus',
      'School Bus Flashing Reds',
      4500,
      'On an undivided road, BOTH directions must stop at least 20 m away when red lights flash.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="School bus flashing red lights animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="0" y="65" width="320" height="70" fill="#3a3a3c"/>' +
        '<line x1="0" y1="100" x2="320" y2="100" stroke="#ffd60a" stroke-width="2" stroke-dasharray="8 6"/>' +
        '<rect x="125" y="72" width="66" height="24" rx="4" fill="#ffd60a"/>' +
        '<text x="158" y="88" fill="#000" font-size="9" font-weight="bold" text-anchor="middle">SCHOOL BUS</text>' +
        '<circle cx="129" cy="76" r="4" fill="#ff3b30" class="c7-anim-flash-red"/>' +
        '<circle cx="187" cy="76" r="4" fill="#ff3b30" class="c7-anim-flash-red"/>' +
        '<line x1="95" y1="65" x2="95" y2="135" stroke="#ff3b30" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="220" y1="65" x2="220" y2="135" stroke="#ff3b30" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<rect x="42" y="73" width="34" height="20" rx="4" fill="#007aff"/>' +
        '<rect x="238" y="106" width="34" height="20" rx="4" fill="#34c759"/>' +
        '<text x="95" y="155" fill="#ff453a" font-size="10" text-anchor="middle">20m STOP</text>' +
        '<text x="220" y="155" fill="#ff453a" font-size="10" text-anchor="middle">20m STOP</text>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Undivided road: Both directions STOP &gt;= 20 m</text>' +
      '</svg>'
    ),

    emergency_vehicle: makeScenario(
      'emergency_vehicle',
      'Emergency Vehicle 60 km/h & 150 m',
      4200,
      'Slow to 60 km/h (or posted limit if lower) when passing stopped flashing emergency/tow vehicles; stay >= 150 m behind responding ones.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Emergency vehicle move-over animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="95" y="0" width="130" height="200" fill="#3a3a3c"/>' +
        '<line x1="160" y1="0" x2="160" y2="200" stroke="#fff" stroke-width="2" stroke-dasharray="8 6"/>' +
        '<rect x="186" y="76" width="24" height="40" rx="5" fill="#fff"/>' +
        '<circle cx="192" cy="84" r="4" fill="#ff3b30" class="c7-anim-flash-red"/>' +
        '<circle cx="204" cy="84" r="4" fill="#0a84ff" class="c7-anim-flash-blue"/>' +
        '<g class="c7-anim-emer-pass"><rect x="172" y="154" width="22" height="34" rx="5" fill="#007aff"/><text x="183" y="175" fill="#fff" font-size="9" font-weight="bold" text-anchor="middle">60</text></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Move over + Slow to 60 km/h • 150m behind moving</text>' +
      '</svg>'
    ),

    following_distance: makeScenario(
      'following_distance',
      '2s vs 4s Following Distance',
      4000,
      '2 seconds is minimum on dry pavement; winter ice/snow requires 4 to 6+ seconds to stop safely.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="2 second vs 4 second braking distance comparison">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="0" y="45" width="320" height="50" fill="#3a3a3c"/>' +
        '<rect x="0" y="115" width="320" height="50" fill="#30485c"/>' +
        '<text x="12" y="64" fill="#34c759" font-size="10" font-weight="bold">DRY (2s+)</text>' +
        '<text x="12" y="134" fill="#5ac8fa" font-size="10" font-weight="bold">ICE / SNOW (4-6s)</text>' +
        '<g class="c7-anim-brake-short"><rect x="75" y="60" width="32" height="20" rx="4" fill="#34c759"/></g>' +
        '<g class="c7-anim-brake-long"><rect x="75" y="130" width="32" height="20" rx="4" fill="#5ac8fa"/></g>' +
        '<line x1="225" y1="45" x2="225" y2="165" stroke="#ff3b30" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Winter doubles or triples your stopping distance</text>' +
      '</svg>'
    ),

    zipper_merge: makeScenario(
      'zipper_merge',
      'Zipper Merge',
      4400,
      'Use both lanes right up to the merge point, then alternate one vehicle from each lane like a zipper.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Zipper merge animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<path d="M0,55 L170,55 L220,90 L320,90 L320,145 L0,145 Z" fill="#3a3a3c"/>' +
        '<line x1="0" y1="100" x2="170" y2="100" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<g class="c7-anim-zip-top"><rect x="30" y="66" width="32" height="20" rx="4" fill="#ff9500"/></g>' +
        '<g class="c7-anim-zip-bot"><rect x="55" y="110" width="32" height="20" rx="4" fill="#007aff"/></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Merge at the end • Take turns 1-by-1</text>' +
      '</svg>'
    ),

    curb_parking: makeScenario(
      'curb_parking',
      'Hill Parking Wheel Direction',
      3500,
      'Uphill WITH a curb: turn wheels LEFT (away from curb). Downhill or no curb: turn wheels RIGHT (toward edge).',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Uphill and downhill curb parking wheel direction">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="15" y="45" width="135" height="135" rx="10" fill="#3a3a3c"/>' +
        '<rect x="170" y="45" width="135" height="135" rx="10" fill="#3a3a3c"/>' +
        '<rect x="128" y="45" width="14" height="135" fill="#8e8e93"/>' +
        '<rect x="283" y="45" width="14" height="135" fill="#8e8e93"/>' +
        '<text x="75" y="64" fill="#34c759" font-size="11" font-weight="bold" text-anchor="middle">UPHILL + CURB</text>' +
        '<text x="230" y="64" fill="#ff9500" font-size="11" font-weight="bold" text-anchor="middle">DOWNHILL</text>' +
        '<rect x="65" y="88" width="38" height="68" rx="8" fill="#007aff"/>' +
        '<rect x="59" y="96" width="8" height="18" rx="2" fill="#ffd60a" class="c7-anim-wheel-left"/>' +
        '<rect x="101" y="96" width="8" height="18" rx="2" fill="#ffd60a" class="c7-anim-wheel-left"/>' +
        '<rect x="220" y="88" width="38" height="68" rx="8" fill="#007aff"/>' +
        '<rect x="214" y="96" width="8" height="18" rx="2" fill="#ffd60a" class="c7-anim-wheel-right"/>' +
        '<rect x="256" y="96" width="8" height="18" rx="2" fill="#ffd60a" class="c7-anim-wheel-right"/>' +
        '<text x="12" y="22" fill="#fff" font-size="11" font-weight="600">Up, Up &amp; Away (Left) • All others Right</text>' +
      '</svg>'
    ),

    railway_crossing: makeScenario(
      'railway_crossing',
      'Railway Crossing 5m–15m',
      4500,
      'When lights flash or a train approaches, stop between 5 m and 15 m from the nearest rail.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Railway crossing stop 5 to 15 meters animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="120" y="0" width="80" height="200" fill="#3a3a3c"/>' +
        '<rect x="0" y="72" width="320" height="30" fill="#48484a"/>' +
        '<line x1="0" y1="78" x2="320" y2="78" stroke="#aeaeb2" stroke-width="3"/>' +
        '<line x1="0" y1="96" x2="320" y2="96" stroke="#aeaeb2" stroke-width="3"/>' +
        '<line x1="120" y1="125" x2="200" y2="125" stroke="#ff3b30" stroke-width="3" stroke-dasharray="5 4"/>' +
        '<text x="208" y="130" fill="#ff453a" font-size="10" font-weight="bold">5m–15m</text>' +
        '<g class="c7-anim-train"><rect x="0" y="70" width="120" height="34" rx="5" fill="#ff9500"/><text x="60" y="91" fill="#000" font-size="11" font-weight="bold" text-anchor="middle">TRAIN</text></g>' +
        '<rect x="165" y="138" width="24" height="38" rx="5" fill="#007aff"/>' +
        '<circle cx="110" cy="116" r="5" fill="#ff3b30" class="c7-anim-flash-red"/>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Stop 5 m – 15 m from nearest rail</text>' +
      '</svg>'
    ),

    school_playground_zones: makeScenario(
      'school_playground_zones',
      'School vs Playground Zones',
      4000,
      'Both are 30 km/h! School zones: school days 8:00–9:30, 11:30–1:30, 3:00–4:30. Playground zones: EVERY day 8:30 AM to 1 hr after sunset.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="School zone vs playground zone comparison">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="14" y="42" width="140" height="140" rx="12" fill="#3a3a3c"/>' +
        '<rect x="166" y="42" width="140" height="140" rx="12" fill="#3a3a3c"/>' +
        '<polygon points="84,54 114,74 104,106 64,106 54,74" fill="#d4e157" stroke="#000" stroke-width="2"/>' +
        '<text x="84" y="88" fill="#000" font-size="12" font-weight="bold" text-anchor="middle">30</text>' +
        '<text x="84" y="128" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">SCHOOL ZONE</text>' +
        '<text x="84" y="146" fill="#aeaeb2" font-size="10" text-anchor="middle">School days only</text>' +
        '<text x="84" y="162" fill="#aeaeb2" font-size="9" text-anchor="middle">8-9:30 • 11:30-1:30 • 3-4:30</text>' +
        '<polygon points="236,54 266,80 236,106 206,80" fill="#ffd60a" stroke="#000" stroke-width="2"/>' +
        '<text x="236" y="85" fill="#000" font-size="12" font-weight="bold" text-anchor="middle">30</text>' +
        '<text x="236" y="128" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">PLAYGROUND</text>' +
        '<text x="236" y="146" fill="#34c759" font-size="10" font-weight="bold" text-anchor="middle">EVERY DAY</text>' +
        '<text x="236" y="162" fill="#aeaeb2" font-size="9" text-anchor="middle">8:30 AM – 1 hr after sunset</text>' +
        '<text x="12" y="22" fill="#fff" font-size="11" font-weight="600">Unless posted otherwise, know these default hours</text>' +
      '</svg>'
    ),

    passing_cyclist: makeScenario(
      'passing_cyclist',
      'Passing a Cyclist Safely',
      4500,
      'Give cyclists a full lane or wide clearance when passing—never squeeze past in the same narrow lane.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Passing a cyclist safely animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="0" y="60" width="320" height="80" fill="#3a3a3c"/>' +
        '<line x1="0" y1="100" x2="320" y2="100" stroke="#ffd60a" stroke-width="2" stroke-dasharray="8 6"/>' +
        '<g class="c7-anim-cyclist"><circle cx="75" cy="126" r="6" fill="#34c759"/><text x="75" y="116" fill="#34c759" font-size="9" text-anchor="middle">BIKE</text></g>' +
        '<g class="c7-anim-pass-cyc"><rect x="20" y="112" width="32" height="20" rx="4" fill="#007aff"/></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Signal, change lanes when safe, leave wide space</text>' +
      '</svg>'
    ),

    black_ice_skid: makeScenario(
      'black_ice_skid',
      'Black Ice Skid Recovery',
      4600,
      'Ease off the gas (do not slam brakes), look where you want to go, and steer smoothly in that direction.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Black ice skid recovery animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="0" y="60" width="320" height="80" fill="#30485c"/>' +
        '<ellipse cx="120" cy="100" rx="46" ry="22" fill="#5ac8fa" opacity="0.28"/>' +
        '<text x="120" y="104" fill="#5ac8fa" font-size="9" text-anchor="middle">BLACK ICE</text>' +
        '<g class="c7-anim-skid"><rect x="35" y="88" width="36" height="22" rx="5" fill="#007aff"/></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Ease off gas • Look &amp; steer where you want to go</text>' +
      '</svg>'
    ),

    distracted_reaction: makeScenario(
      'distracted_reaction',
      'Distracted Driving Distance',
      4200,
      'A 2-second glance at your phone at 50 km/h means driving ~28 metres completely blind.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Distracted driving blind distance animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="0" y="75" width="320" height="55" fill="#3a3a3c"/>' +
        '<rect x="50" y="75" width="180" height="55" fill="#ff3b30" opacity="0.22"/>' +
        '<text x="140" y="148" fill="#ff453a" font-size="11" font-weight="bold" text-anchor="middle">~28 m BLIND (2 sec at 50 km/h)</text>' +
        '<g class="c7-anim-blind-drive"><rect x="35" y="92" width="34" height="20" rx="4" fill="#ff9500"/></g>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">~$390 fine + 3 demerits • Put the phone away</text>' +
      '</svg>'
    ),

    gdl_curfew: makeScenario(
      'gdl_curfew',
      'GDL Midnight–5 AM Curfew',
      4000,
      'Class 7 GDL drivers may NOT drive between midnight and 5:00 a.m., even with a qualified supervisor.',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="GDL midnight to 5 AM curfew clock">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<circle cx="160" cy="108" r="62" fill="#3a3a3c" stroke="#8e8e93" stroke-width="3"/>' +
        '<path d="M160,108 L160,46 A62,62 0 0,1 191,162 Z" fill="#ff3b30" opacity="0.38"/>' +
        '<line x1="160" y1="108" x2="160" y2="60" stroke="#fff" stroke-width="4" stroke-linecap="round" class="c7-anim-clock-sweep"/>' +
        '<text x="160" y="40" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">12 AM</text>' +
        '<text x="234" y="162" fill="#ff453a" font-size="10" font-weight="bold">5 AM</text>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Class 7: No driving 12:00 AM – 5:00 AM</text>' +
      '</svg>'
    ),

    uncontrolled_t: makeScenario(
      'uncontrolled_t',
      'Uncontrolled T-Intersection',
      4200,
      'At a T-intersection without signs, the vehicle on the road that ends (B) must yield to traffic on the through road (A).',
      '<svg class="c7-scenario-svg" viewBox="0 0 320 200" role="img" aria-label="Uncontrolled T-intersection yield animation">' +
        '<rect width="320" height="200" fill="#2c2c2e"/>' +
        '<rect x="0" y="45" width="320" height="65" fill="#3a3a3c"/>' +
        '<rect x="125" y="110" width="70" height="90" fill="#3a3a3c"/>' +
        '<line x1="0" y1="77" x2="320" y2="77" stroke="#ffd60a" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<g class="c7-anim-zip-bot"><rect x="30" y="83" width="34" height="20" rx="4" fill="#34c759"/><text x="47" y="97" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">A</text></g>' +
        '<rect x="165" y="128" width="22" height="34" rx="5" fill="#ff9500"/><text x="176" y="149" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">B</text>' +
        '<text x="12" y="20" fill="#fff" font-size="11" font-weight="600">Terminating road (B) yields to through road (A)</text>' +
      '</svg>'
    )
  };

  /* -------------------------------------------------------------------------
   * 3. window.C7.Exercises (18 Interactive Exercises across all 5 types)
   * ---------------------------------------------------------------------- */
  var EXERCISE_ITEMS = {
    ex_flip_signs_1: {
      id: 'ex_flip_signs_1',
      kind: 'flip-the-sign',
      prompt: 'Tap the sign card to reveal a shape clue, then choose its exact meaning.',
      clueTitle: '5-Sided Pentagon (Fluorescent Yellow-Green)',
      clueHint: 'Think of a little house or schoolhouse roof shape!',
      signKey: 'school_zone',
      options: ['Playground Zone (every day)', 'School Zone (school days)', 'Pedestrian Crosswalk Ahead', 'Railway Crossing'],
      answer: 1,
      tutorCorrect: 'Nailed it! A 5-sided pentagon shaped like a schoolhouse means School Zone.',
      tutorWrong: 'Easy mix-up! Playground zones use a diamond shape, while the 5-sided house-shaped pentagon is always a School Zone.',
      variant: {
        q: 'Quick check: Which shape is a Yield sign?',
        options: ['Octagon (8 sides)', 'Downward-pointing triangle', 'Diamond'],
        answer: 1,
        explanation: 'A downward-pointing red-and-white triangle is always Yield.'
      }
    },

    ex_flip_signs_2: {
      id: 'ex_flip_signs_2',
      kind: 'flip-the-sign',
      prompt: 'Tap the card to inspect the clue, then pick what this sign warns you about.',
      clueTitle: 'White X-Shaped Crossbuck',
      clueHint: 'Mounted on a post beside steel tracks.',
      signKey: 'railway_crossbuck',
      options: ['No U-Turn Permitted', 'Hospital Ahead', 'Railway Crossing (look both ways)', 'Two-Way Traffic Begins'],
      answer: 2,
      tutorCorrect: 'Spot on! The white X crossbuck marks a railway crossing—always look and listen before crossing.',
      tutorWrong: 'Not quite—a white X crossbuck always marks a railway crossing. If lights flash, stop 5 m to 15 m from the nearest rail.',
      variant: {
        q: 'Quick check: How far from the nearest rail must you stop when railway lights flash?',
        options: ['1 m to 3 m', '5 m to 15 m', 'At least 30 m'],
        answer: 1,
        explanation: 'Stop between 5 m and 15 m from the nearest rail.'
      }
    },

    ex_gap_dry: {
      id: 'ex_gap_dry',
      kind: 'set-the-gap',
      prompt: 'Slide to set a safe minimum following distance on a dry Alberta highway.',
      minSec: 1,
      maxSec: 6,
      targetMin: 2,
      targetMax: 4,
      conditionLabel: 'Dry Pavement (100 km/h)',
      tutorCorrect: 'Great spacing! 2 seconds is the bare minimum on dry roads, and 3–4 seconds gives you comfortable reaction time.',
      tutorWrong: 'At 1 second you have almost zero reaction time, and 5–6 seconds is for heavy winter ice. Aim for 2 to 4 seconds on dry pavement.',
      variant: {
        q: 'Quick check: How do you measure the 2-second rule?',
        options: ['Count 2 car lengths', 'Pick a fixed marker and count "one-thousand-one, one-thousand-two"', 'Wait until you see brake lights'],
        answer: 1,
        explanation: 'Use a fixed roadside marker (sign or pole) and count two full seconds after the car ahead passes it.'
      }
    },

    ex_stop_yellow: {
      id: 'ex_stop_yellow',
      kind: 'stop-or-go',
      prompt: 'The light turns YELLOW and you are 40 m away at 50 km/h with plenty of room to brake. What do you do?',
      sceneText: 'Traffic light just turned YELLOW • 40 m to stop line • Dry road',
      correctChoice: 'stop',
      stopLabel: 'STOP Safely',
      goLabel: 'GO Through',
      tutorCorrect: 'Smart choice! A yellow light means stop if you can do so safely before entering the intersection.',
      tutorWrong: 'Speeding up for a yellow light when you have 40 m to stop is dangerous and illegal. Only proceed if stopping would be unsafe.',
      variant: {
        q: 'Quick check: When is it okay to proceed through a yellow light?',
        options: ['Whenever you are in a hurry', 'Only when you are too close to stop safely', 'Whenever no police are nearby'],
        answer: 1,
        explanation: 'Proceed on yellow only if you cannot stop safely before the intersection.'
      }
    },

    ex_tap_4way: {
      id: 'ex_tap_4way',
      kind: 'tap-the-car',
      prompt: 'Car A (bottom) and Car B (left) arrive at a 4-way stop at the EXACT SAME TIME. Tap the car that goes first!',
      cars: [
        { id: 'A', label: 'Car A (You)', x: 170, y: 146, w: 24, h: 36, color: '#007aff' },
        { id: 'B', label: 'Car B', x: 76, y: 108, w: 36, h: 24, color: '#ff9500' }
      ],
      correctCarId: 'A',
      tutorCorrect: 'You got it! Car A is to the RIGHT of Car B, so Car A goes first.',
      tutorWrong: 'Remember the tie-breaker rule: yield to the vehicle on your RIGHT. Looking from Car B, Car A is on B’s right!',
      variant: {
        q: 'Quick check: What if Car A arrived 2 seconds BEFORE Car B?',
        options: ['First to stop goes first (Car A)', 'Car on the right always goes first'],
        answer: 0,
        explanation: 'At a 4-way stop, the first vehicle to come to a complete stop goes first.'
      }
    },

    ex_tap_left: {
      id: 'ex_tap_left',
      kind: 'tap-the-car',
      prompt: 'Green light, no left-turn arrow. Car A wants to turn left; Car B is going straight oncoming. Tap who has right-of-way!',
      cars: [
        { id: 'A', label: 'Car A (Left)', x: 168, y: 146, w: 24, h: 36, color: '#ff9500' },
        { id: 'B', label: 'Car B (Straight)', x: 128, y: 20, w: 24, h: 36, color: '#34c759' }
      ],
      correctCarId: 'B',
      tutorCorrect: 'Exact! Oncoming straight-through traffic (Car B) has the right-of-way over a left-turning vehicle.',
      tutorWrong: 'A vehicle turning left on a solid green must yield to oncoming traffic going straight or turning right.',
      variant: {
        q: 'Quick check: While waiting in the intersection to turn left, how should your front wheels point?',
        options: ['Turned left toward the street', 'Pointed straight ahead'],
        answer: 1,
        explanation: 'Keep wheels straight so a rear-end bump will not push you into oncoming traffic.'
      }
    },

    ex_order_lane_change: {
      id: 'ex_order_lane_change',
      kind: 'order-the-steps',
      prompt: 'Tap the 4 steps of a safe lane change in the exact order:',
      steps: ['Check mirrors', 'Turn on signal', 'Shoulder check blind spot', 'Steer smoothly into lane'],
      tutorCorrect: 'Textbook! Mirror → Signal → Shoulder Check → Move.',
      tutorWrong: 'Always check mirrors and signal BEFORE your shoulder check, and never steer until your blind spot is clear.',
      variant: {
        q: 'Quick check: Why do we shoulder check if we already checked our side mirror?',
        options: ['To stretch our neck', 'Mirrors have blind spots where a car or cyclist can hide'],
        answer: 1,
        explanation: 'Side mirrors cannot show the area right beside your rear quarter panel.'
      }
    },

    ex_order_left_turn: {
      id: 'ex_order_left_turn',
      kind: 'order-the-steps',
      prompt: 'Order the 4 steps for a left turn on a two-way street:',
      steps: ['Signal & move to lane nearest centre', 'Yield to oncoming traffic & pedestrians', 'Turn into nearest lane left of centre', 'Cancel signal & accelerate smoothly'],
      tutorCorrect: 'Clean! Nearest centre lane → yield → nearest centre lane.',
      tutorWrong: 'Start in the lane nearest the centre line, yield to oncoming traffic, and finish in the nearest lane left of centre.',
      variant: {
        q: 'Quick check: On an urban street, at least how far before a turn must you signal?',
        options: ['10 m', '30 m', '150 m'],
        answer: 1,
        explanation: 'Signal at least 30 m before turning in urban areas (150 m on rural highways).'
      }
    },

    ex_order_curb: {
      id: 'ex_order_curb',
      kind: 'order-the-steps',
      prompt: 'Order the steps to park UPHILL WITH A CURB:',
      steps: ['Pull parallel within 50 cm of curb', 'Turn front wheels LEFT (away from curb)', 'Roll back gently until tire touches curb', 'Set gear to Park & apply parking brake'],
      tutorCorrect: 'Awesome! "Up, Up, and Away" — wheels turned left catch the curb if the car rolls back.',
      tutorWrong: 'When parking uphill WITH a curb, turn wheels LEFT (away from curb) so the back of the front tire rests against the curb.',
      variant: {
        q: 'Quick check: Which way do wheels turn when parking DOWNHILL with a curb?',
        options: ['Left (away from curb)', 'Right (toward curb)'],
        answer: 1,
        explanation: 'Downhill always turns wheels RIGHT toward the curb or road edge.'
      }
    },

    ex_stop_crosswalk: {
      id: 'ex_stop_crosswalk',
      kind: 'stop-or-go',
      prompt: 'You spot an open space 3 metres from a fire hydrant. Can you park there for "just 2 minutes"?',
      sceneText: 'Curb space is 3 m from a Fire Hydrant',
      correctChoice: 'stop',
      stopLabel: 'NO — Illegal (< 5 m)',
      goLabel: 'YES — Quick 2 min OK',
      tutorCorrect: 'Good call! You must stay at least 5 metres away from a fire hydrant, crosswalk, or stop sign.',
      tutorWrong: 'Even for 2 minutes with hazards on, parking within 5 metres of a fire hydrant is illegal and blocks emergency access.',
      variant: {
        q: 'Quick check: What is the minimum distance you must park from a crosswalk or stop sign?',
        options: ['2 m', '5 m', '15 m'],
        answer: 1,
        explanation: 'The 5-metre rule applies to fire hydrants, crosswalks, and stop/yield signs.'
      }
    },

    ex_order_gdl: {
      id: 'ex_order_gdl',
      kind: 'order-the-steps',
      prompt: 'Order the Alberta GDL licensing milestones from start to finish:',
      steps: ['Pass Class 7 knowledge test (age 14+)', 'Hold Class 7 for 1+ year with supervisor', 'Pass Class 5-GDL road test', 'Hold Class 5-GDL for 2 years'],
      tutorCorrect: 'Perfect! Age 14+ Class 7 → 1+ year supervised → Class 5-GDL → 2 years.',
      tutorWrong: 'You start with Class 7 at 14+, hold it at least 1 year supervised, then take the Class 5 road test.',
      variant: {
        q: 'Quick check: How many demerit points trigger a suspension for a GDL driver?',
        options: ['8 demerits', '15 demerits'],
        answer: 0,
        explanation: 'GDL drivers are suspended at 8 demerits within 2 years (vs 15 for full Class 5).'
      }
    },

    ex_stop_gdl: {
      id: 'ex_stop_gdl',
      kind: 'stop-or-go',
      prompt: 'It is 12:45 AM. Your 25-year-old parent with a full Class 5 licence is in the front passenger seat. Can you drive home as a Class 7?',
      sceneText: 'Time: 12:45 AM • Supervisor: Full Class 5 (Age 25)',
      correctChoice: 'stop',
      stopLabel: 'STOP — Curfew Violation',
      goLabel: 'GO — Supervisor Present',
      tutorCorrect: 'Right! The midnight to 5:00 a.m. curfew applies to ALL Class 7 drivers, even with a supervisor.',
      tutorWrong: 'Careful! Even with a fully licensed supervisor in the car, Class 7 drivers are never allowed to drive between midnight and 5:00 a.m.',
      variant: {
        q: 'Quick check: What is the legal blood alcohol limit for a GDL driver?',
        options: ['0.00% (Zero)', '0.05%', '0.08%'],
        answer: 0,
        explanation: 'Zero tolerance: 0.00 BAC brings an immediate 30-day suspension and 7-day vehicle seizure.'
      }
    },

    ex_gap_hazard: {
      id: 'ex_gap_hazard',
      kind: 'set-the-gap',
      prompt: 'A driver behind is tailgating you closely. Adjust YOUR following gap to the car ahead to stay safe!',
      minSec: 1,
      maxSec: 6,
      targetMin: 4,
      targetMax: 6,
      conditionLabel: 'Being Tailgated — Extra Buffer Needed',
      tutorCorrect: 'Smart defensive driving! Increasing your gap ahead to 4+ seconds lets you brake gently so the tailgater doesn’t rear-end you.',
      tutorWrong: 'When tailgated, never brake-check or speed up. Instead, increase your gap ahead to 4+ seconds so you never have to slam your brakes.',
      variant: {
        q: 'Quick check: How far ahead should you scan in urban areas?',
        options: ['2 to 3 seconds', '12 to 15 seconds (about 1–1.5 blocks)'],
        answer: 1,
        explanation: 'Scanning 12–15 seconds ahead lets you spot hazards early and brake smoothly.'
      }
    },

    ex_stop_emergency: {
      id: 'ex_stop_emergency',
      kind: 'stop-or-go',
      prompt: 'A tow truck with flashing amber lights is stopped on the shoulder next to your lane (100 km/h highway). You cannot change lanes. What speed?',
      sceneText: '100 km/h Highway • Adjacent lane blocked • Stopped tow truck with flashing lights',
      correctChoice: 'stop',
      stopLabel: 'Slow to 60 km/h',
      goLabel: 'Maintain 100 km/h',
      tutorCorrect: 'Exact! Slow to 60 km/h (or posted limit if lower) when passing stopped emergency or tow vehicles in the adjacent lane.',
      tutorWrong: 'Alberta’s move-over law requires slowing to 60 km/h (or posted limit if lower) when passing stopped emergency, police, or tow vehicles with lights flashing.',
      variant: {
        q: 'Quick check: How far back must you stay behind a MOVING emergency vehicle with sirens/lights on?',
        options: ['50 m', '150 m', '500 m'],
        answer: 1,
        explanation: 'Stay at least 150 m behind a responding emergency vehicle.'
      }
    },

    ex_stop_bus: {
      id: 'ex_stop_bus',
      kind: 'stop-or-go',
      prompt: 'You are approaching a school bus from the opposite direction on an UNDIVIDED 2-lane road. Its red lights are flashing!',
      sceneText: 'Undivided 2-lane road • Oncoming School Bus • Alternating RED lights flashing',
      correctChoice: 'stop',
      stopLabel: 'STOP >= 20 m Away',
      goLabel: 'Proceed Slowly',
      tutorCorrect: 'Correct! On an undivided road, traffic in BOTH directions must stop at least 20 metres away.',
      tutorWrong: 'On an undivided highway, oncoming traffic MUST stop >= 20 m away when red lights flash. (Only a divided highway with a median exempts oncoming traffic.)',
      variant: {
        q: 'Quick check: When is oncoming traffic NOT required to stop for a school bus with flashing reds?',
        options: ['When the bus is on a divided highway with a median', 'When driving under 30 km/h'],
        answer: 0,
        explanation: 'If there is a physical median separating the lanes, oncoming traffic does not have to stop.'
      }
    },

    ex_tap_pedestrian: {
      id: 'ex_tap_pedestrian',
      kind: 'tap-the-car',
      prompt: 'Car A stopped at a crosswalk for a pedestrian. Car B is in the lane beside Car A. Tap who MUST stop too!',
      cars: [
        { id: 'A', label: 'Car A (Stopped)', x: 170, y: 130, w: 24, h: 36, color: '#34c759' },
        { id: 'B', label: 'Car B (Approaching)', x: 204, y: 150, w: 24, h: 36, color: '#ff9500' }
      ],
      correctCarId: 'B',
      tutorCorrect: 'Yes! Car B must stop and NEVER pass a vehicle that has stopped for a pedestrian at a crosswalk.',
      tutorWrong: 'Car A is already stopped—Car B is approaching and MUST also stop. Passing a car stopped at a crosswalk is a major hazard.',
      variant: {
        q: 'Quick check: Do unmarked intersections have crosswalks in Alberta?',
        options: ['Yes, unless a sign prohibits crossing', 'No, only painted lines count'],
        answer: 0,
        explanation: 'Every intersection has an unmarked crosswalk unless posted otherwise.'
      }
    },

    ex_gap_winter: {
      id: 'ex_gap_winter',
      kind: 'set-the-gap',
      prompt: 'Snow is falling and the road is icy. Slide to set a safe winter following distance!',
      minSec: 1,
      maxSec: 6,
      targetMin: 4,
      targetMax: 6,
      conditionLabel: 'Icy / Snow-Covered Road',
      tutorCorrect: 'Safe and smart! At least 4 to 6 seconds gives you the extra room needed on ice and snow.',
      tutorWrong: '2 seconds is only for dry pavement! On snow and ice, you need at least 4 to 6 seconds of following distance.',
      variant: {
        q: 'Quick check: Which road surface freezes FIRST when temperatures drop?',
        options: ['City streets', 'Bridges and overpasses'],
        answer: 1,
        explanation: 'Cold air circulates above and below bridges and overpasses, freezing them first.'
      }
    },

    ex_order_skid: {
      id: 'ex_order_skid',
      kind: 'order-the-steps',
      prompt: 'Your rear wheels start to skid on black ice. Order the 4 recovery steps:',
      steps: ['Ease off the accelerator (no slamming brakes)', 'Look where you want the car to go', 'Steer smoothly in that direction', 'Straighten wheels as traction returns'],
      tutorCorrect: 'Cool under pressure! Ease off gas → Look → Steer where you want to go → Straighten.',
      tutorWrong: 'Never slam the brakes in a skid! Ease off the gas, look where you want to go, and steer smoothly in that direction.',
      variant: {
        q: 'Quick check: Should you use cruise control on wet or icy highways?',
        options: ['Yes, it keeps speed steady', 'No, never use cruise control on slippery roads'],
        answer: 1,
        explanation: 'Cruise control can keep accelerating during a hydroplane or skid—always turn it off.'
      }
    }
  };

  /* -------------------------------------------------------------------------
   * Interactive Exercise Renderer: renderExercise(exerciseId, containerEl, onComplete)
   * ---------------------------------------------------------------------- */
  function renderVariantCheck(ex, rootEl, onComplete, attempts) {
    var v = ex.variant;
    if (!v) {
      if (onComplete) onComplete({ passed: true, attempts: attempts, usedVariant: false });
      return;
    }
    var wrap = document.createElement('div');
    wrap.className = 'c7-ex-variant';
    wrap.innerHTML = '<p class="c7-ex-prompt" style="font-size:0.95rem;">' + v.q + '</p><div class="c7-ex-grid"></div>';
    var grid = wrap.querySelector('.c7-ex-grid');

    v.options.forEach(function (opt, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'c7-ex-btn';
      btn.textContent = opt;
      btn.addEventListener('click', function () {
        var allBtns = grid.querySelectorAll('button');
        allBtns.forEach(function (b) { b.disabled = true; });
        var fb = document.createElement('div');
        if (idx === v.answer) {
          btn.classList.add('is-correct');
          fb.className = 'c7-ex-feedback ok';
          fb.textContent = '✓ Got it! ' + v.explanation;
        } else {
          btn.classList.add('is-wrong');
          allBtns[v.answer].classList.add('is-correct');
          fb.className = 'c7-ex-feedback bad';
          fb.textContent = 'Keep in mind: ' + v.explanation;
        }
        wrap.appendChild(fb);
        if (onComplete) onComplete({ passed: true, attempts: attempts + 1, usedVariant: true });
      });
      grid.appendChild(btn);
    });

    rootEl.appendChild(wrap);
  }

  function renderExercise(exerciseId, containerEl, onComplete) {
    injectLessonStyles();
    var ex = EXERCISE_ITEMS[exerciseId];
    if (!ex || !containerEl) return;

    containerEl.innerHTML = '';
    var card = document.createElement('div');
    card.className = 'c7-ex-card';

    var promptEl = document.createElement('p');
    promptEl.className = 'c7-ex-prompt';
    promptEl.textContent = ex.prompt;
    card.appendChild(promptEl);

    var bodyEl = document.createElement('div');
    card.appendChild(bodyEl);
    containerEl.appendChild(card);

    var done = false;
    function finish(isCorrect) {
      if (done) return;
      done = true;
      var fb = document.createElement('div');
      fb.className = 'c7-ex-feedback ' + (isCorrect ? 'ok' : 'bad');
      fb.textContent = isCorrect ? ('✓ ' + ex.tutorCorrect) : ('💡 ' + ex.tutorWrong);
      card.appendChild(fb);
      if (isCorrect) {
        if (onComplete) onComplete({ passed: true, attempts: 1, usedVariant: false });
      } else {
        renderVariantCheck(ex, card, onComplete, 1);
      }
    }

    if (ex.kind === 'tap-the-car') {
      var carsSvg = ex.cars.map(function (c) {
        return '<g class="c7-tap-car" data-car-id="' + c.id + '">' +
          '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="5" fill="' + c.color + '" stroke="#fff" stroke-width="1.5"/>' +
          '<text x="' + (c.x + c.w / 2) + '" y="' + (c.y + c.h / 2 + 4) + '" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">' + c.id + '</text>' +
        '</g>';
      }).join('');
      var labels = ex.cars.map(function (c, i) {
        return '<span style="font-size:0.82rem;color:var(--secondary-label,#8e8e93);"><b>' + c.id + '</b>: ' + c.label + '</span>';
      }).join(' • ');

      bodyEl.innerHTML =
        '<svg class="c7-scenario-svg" viewBox="0 0 320 200" style="border-radius:12px;background:#2c2c2e;margin-bottom:8px;">' +
          '<rect x="115" y="0" width="90" height="200" fill="#3a3a3c"/>' +
          '<rect x="0" y="55" width="320" height="90" fill="#3a3a3c"/>' +
          '<line x1="160" y1="0" x2="160" y2="200" stroke="#ffd60a" stroke-width="1.5" stroke-dasharray="5 5"/>' +
          '<line x1="0" y1="100" x2="320" y2="100" stroke="#ffd60a" stroke-width="1.5" stroke-dasharray="5 5"/>' +
          carsSvg +
        '</svg>' +
        '<div style="text-align:center;">' + labels + '</div>';

      bodyEl.querySelectorAll('.c7-tap-car').forEach(function (g) {
        g.addEventListener('click', function () {
          if (done) return;
          var chosen = g.getAttribute('data-car-id');
          finish(chosen === ex.correctCarId);
        });
      });
    } else if (ex.kind === 'order-the-steps') {
      var shuffled = ex.steps.map(function (s, idx) { return { text: s, idx: idx }; });
      shuffled.sort(function (a, b) {
        return ((a.idx * 7 + 3) % 5) - ((b.idx * 7 + 3) % 5);
      });
      var picked = [];
      var listEl = document.createElement('div');
      listEl.className = 'c7-ex-grid';

      shuffled.forEach(function (item) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'c7-ex-btn';
        btn.innerHTML = '<span class="c7-ex-step-pill" style="opacity:0.35;">?</span><span>' + item.text + '</span>';
        btn.addEventListener('click', function () {
          if (done || btn.disabled) return;
          btn.disabled = true;
          picked.push(item.idx);
          var pill = btn.querySelector('.c7-ex-step-pill');
          pill.style.opacity = '1';
          pill.textContent = String(picked.length);
          if (picked.length === ex.steps.length) {
            var allGood = picked.every(function (val, pos) { return val === pos; });
            btn.classList.add(allGood ? 'is-correct' : 'is-wrong');
            finish(allGood);
          }
        });
        listEl.appendChild(btn);
      });
      bodyEl.appendChild(listEl);
    } else if (ex.kind === 'set-the-gap') {
      var currentSec = 2;
      bodyEl.innerHTML =
        '<div style="font-size:0.85rem;color:var(--secondary-label,#8e8e93);margin-bottom:6px;">' + ex.conditionLabel + '</div>' +
        '<svg class="c7-scenario-svg" viewBox="0 0 320 96" style="border-radius:12px;background:#2c2c2e;margin-bottom:10px;">' +
          '<rect x="0" y="22" width="320" height="52" fill="#3a3a3c"/>' +
          '<rect x="250" y="38" width="34" height="20" rx="4" fill="#ff9500"/>' +
          '<rect class="c7-gap-zone" x="170" y="34" width="80" height="28" fill="#34c759" opacity="0.25"/>' +
          '<rect class="c7-gap-car" x="136" y="38" width="34" height="20" rx="4" fill="#007aff"/>' +
          '<text class="c7-gap-label" x="160" y="90" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">2 seconds</text>' +
        '</svg>' +
        '<input type="range" class="c7-ex-slider" min="' + ex.minSec + '" max="' + ex.maxSec + '" step="1" value="2" aria-label="Following distance in seconds"/>' +
        '<button type="button" class="c7-ex-btn c7-ex-btn-primary" style="margin-top:8px;">Lock In Gap</button>';

      var slider = bodyEl.querySelector('.c7-ex-slider');
      var carRect = bodyEl.querySelector('.c7-gap-car');
      var zoneRect = bodyEl.querySelector('.c7-gap-zone');
      var labelTxt = bodyEl.querySelector('.c7-gap-label');
      var lockBtn = bodyEl.querySelector('button');

      function updateGapVisual(sec) {
        currentSec = Number(sec);
        var gapPx = currentSec * 30;
        var carX = Math.max(12, 250 - gapPx - 34);
        carRect.setAttribute('x', String(carX));
        zoneRect.setAttribute('x', String(carX + 34));
        zoneRect.setAttribute('width', String(Math.max(10, 250 - (carX + 34))));
        var inZone = currentSec >= ex.targetMin && currentSec <= ex.targetMax;
        zoneRect.setAttribute('fill', inZone ? '#34c759' : '#ff9500');
        labelTxt.textContent = currentSec + ' second' + (currentSec === 1 ? '' : 's');
      }
      updateGapVisual(2);

      slider.addEventListener('input', function () {
        if (!done) updateGapVisual(slider.value);
      });
      lockBtn.addEventListener('click', function () {
        if (done) return;
        slider.disabled = true;
        lockBtn.disabled = true;
        finish(currentSec >= ex.targetMin && currentSec <= ex.targetMax);
      });
    } else if (ex.kind === 'flip-the-sign') {
      var signHtml = (window.C7.Signs && window.C7.Signs.render)
        ? '<div style="width:76px;margin:0 auto 8px;">' + window.C7.Signs.render(ex.signKey) + '</div>'
        : '';
      bodyEl.innerHTML =
        '<div class="c7-flip-card" role="button" tabindex="0">' +
          '<div class="c7-flip-front"><b>Tap to reveal clue</b><div style="font-size:0.85rem;color:var(--secondary-label,#8e8e93);margin-top:4px;">' + ex.clueTitle + '</div></div>' +
          '<div class="c7-flip-back" style="display:none;">' + signHtml + '<div style="font-size:0.9rem;">💡 ' + ex.clueHint + '</div></div>' +
        '</div>' +
        '<div class="c7-ex-grid"></div>';

      var flipCard = bodyEl.querySelector('.c7-flip-card');
      flipCard.addEventListener('click', function () {
        flipCard.querySelector('.c7-flip-front').style.display = 'none';
        flipCard.querySelector('.c7-flip-back').style.display = 'block';
      });

      var grid = bodyEl.querySelector('.c7-ex-grid');
      ex.options.forEach(function (opt, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'c7-ex-btn';
        btn.textContent = opt;
        btn.addEventListener('click', function () {
          if (done) return;
          grid.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
          btn.classList.add(idx === ex.answer ? 'is-correct' : 'is-wrong');
          finish(idx === ex.answer);
        });
        grid.appendChild(btn);
      });
    } else if (ex.kind === 'stop-or-go') {
      bodyEl.innerHTML =
        '<div style="padding:14px;border-radius:12px;background:var(--fill,rgba(120,120,128,0.12));margin-bottom:12px;font-weight:600;text-align:center;">' + ex.sceneText + '</div>' +
        '<div class="c7-ex-row">' +
          '<button type="button" class="c7-ex-btn c7-ex-btn-danger" data-choice="stop">' + ex.stopLabel + '</button>' +
          '<button type="button" class="c7-ex-btn c7-ex-btn-success" data-choice="go">' + ex.goLabel + '</button>' +
        '</div>';

      bodyEl.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (done) return;
          bodyEl.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
          finish(btn.getAttribute('data-choice') === ex.correctChoice);
        });
      });
    }
  }

  window.C7.Exercises = {
    items: EXERCISE_ITEMS,
    renderExercise: renderExercise
  };
  Object.keys(EXERCISE_ITEMS).forEach(function (k) {
    window.C7.Exercises[k] = EXERCISE_ITEMS[k];
  });

  /* -------------------------------------------------------------------------
   * 4. window.C7.Lessons (9 Complete Lessons, 10–11 Alternating Steps Each)
   * ---------------------------------------------------------------------- */
  window.C7.Lessons = {
    signs: {
      topicId: 'signs',
      title: 'Road Signs & Markings',
      subtitle: 'Decode shapes, colours, and lane lines in half a second.',
      estimatedMinutes: 6,
      takeaways: [
        'Shapes tell you the rule before you can even read the words: octagon = Stop, downward triangle = Yield, pentagon = School.',
        'Yellow pavement lines separate opposite-direction traffic; white lines separate same-direction traffic.',
        'Solid lines mean no crossing/passing; broken lines mean you may cross when safe.'
      ],
      steps: [
        {
          id: 'signs_1',
          type: 'teach',
          heading: 'Shapes Speak First',
          sign: 'stop',
          tutor: 'Here is the biggest shortcut on the test: you can recognize Alberta signs by shape and colour even in heavy snow.',
          body: 'An 8-sided red octagon always means Stop. A downward-pointing red-and-white triangle always means Yield. Yellow diamond signs warn of hazards ahead, while white or black-and-white rectangles state laws you must obey.'
        },
        {
          id: 'signs_2',
          type: 'watch',
          heading: 'School vs. Playground Shapes',
          scenarioId: 'school_playground_zones',
          caption: 'Watch how the 5-sided pentagon (School) differs from the diamond (Playground).',
          tutor: 'These two signs look similar at a glance, so let us lock in the difference right now.'
        },
        {
          id: 'signs_3',
          type: 'teach',
          heading: 'Red Circles & Prohibitions',
          sign: 'do_not_enter',
          tutor: 'A red circle with a slash means "Do NOT do this"—no guessing required.',
          body: 'Regulatory prohibition signs use a red circle with a diagonal slash over a black symbol (like No U-Turn or No Left Turn). A red circle with a white horizontal bar means Do Not Enter—common on one-way streets and highway exit ramps.'
        },
        {
          id: 'signs_4',
          type: 'exercise',
          heading: 'Decode the Sign Clue',
          exerciseId: 'ex_flip_signs_1',
          tutor: 'Tap the card for a hint, then pick the exact meaning.'
        },
        {
          id: 'signs_5',
          type: 'checkpoint',
          heading: 'Quick Check: Sign Shapes',
          topic: 'signs',
          questionTag: 'shape',
          tutor: 'Let us test that shape memory with a real exam-style question.',
          fallbackQuestion: {
            q: 'What does a fluorescent yellow-green five-sided (pentagon) sign indicate?',
            options: ['Playground zone', 'School zone', 'Construction zone', 'Hospital zone'],
            answer: 1,
            explanation: 'A five-sided pentagon shaped like a schoolhouse indicates a school zone.'
          },
          reExplain: 'Remember: a 5-sided house-shaped pentagon is a School Zone; a diamond sign is a Playground Zone.',
          variantPrompt: {
            q: 'Follow-up check: What colour are temporary construction warning signs in Alberta?',
            options: ['Orange', 'Blue', 'Green'],
            answer: 0,
            explanation: 'Orange diamond signs always warn of construction or maintenance zones.'
          }
        },
        {
          id: 'signs_6',
          type: 'teach',
          heading: 'Warning & Slippery Conditions',
          sign: 'slippery_road',
          tutor: 'Yellow diamonds give you a heads-up before you hit the hazard.',
          body: 'Yellow diamond warning signs alert you to curves, merging traffic, pedestrian crossings, or slippery pavement ahead. Orange diamonds warn of construction zones—where fines double when workers are present.'
        },
        {
          id: 'signs_7',
          type: 'watch',
          heading: 'Railway Crossbuck & Stop Zone',
          scenarioId: 'railway_crossing',
          caption: 'See where to stop (5 m to 15 m from the nearest rail) when lights flash.',
          tutor: 'A white X crossbuck means trains have the absolute right-of-way.'
        },
        {
          id: 'signs_8',
          type: 'exercise',
          heading: 'Identify the Crossbuck',
          exerciseId: 'ex_flip_signs_2',
          tutor: 'Try one more sign flip to lock in railway warnings.'
        },
        {
          id: 'signs_9',
          type: 'teach',
          heading: 'Yellow vs. White Lines',
          sign: 'two_way_traffic',
          tutor: 'Just remember: "Yellow separates fellows going opposite ways; White keeps same-way traffic tight."',
          body: 'A yellow line separates traffic moving in opposite directions. A white line separates lanes moving in the same direction. If the line on your side is solid, do not cross it to pass; if it is broken, you may pass when safe.'
        },
        {
          id: 'signs_10',
          type: 'checkpoint',
          heading: 'Quick Check: Pavement Markings',
          topic: 'signs',
          questionTag: 'markings',
          tutor: 'One last check on lane lines before we wrap up Signs!',
          fallbackQuestion: {
            q: 'What does a solid yellow line on your side of the centre line mean?',
            options: ['Passing is permitted anytime', 'Passing is unsafe and prohibited', 'One-way street ahead', 'Bus lane only'],
            answer: 1,
            explanation: 'A solid yellow line on your side means passing is prohibited.'
          },
          reExplain: 'Solid = stay in your lane (no passing). Broken = passing allowed when clear and safe.',
          variantPrompt: {
            q: 'Follow-up check: What colour line separates two lanes going in the SAME direction?',
            options: ['Yellow', 'White'],
            answer: 1,
            explanation: 'White lines separate lanes moving in the same direction.'
          }
        }
      ]
    },

    speed: {
      topicId: 'speed',
      title: 'Speed Limits & Stopping',
      subtitle: 'Master Alberta default limits, zone hours, and stopping gaps.',
      estimatedMinutes: 6,
      takeaways: [
        'Unposted defaults: 50 km/h urban, 100 km/h primary rural highway, 80 km/h secondary/gravel unless posted.',
        'School & playground zones are 30 km/h—playground zones run EVERY day from 8:30 AM to 1 hour after sunset.',
        'Construction zone fines double when workers are present.'
      ],
      steps: [
        {
          id: 'speed_1',
          type: 'teach',
          heading: 'Unposted Default Speeds',
          sign: { key: 'speed_limit', value: 50 },
          tutor: 'When there is no speed sign in sight, Alberta law still sets an exact limit.',
          body: 'Unless posted otherwise, the speed limit is 50 km/h in urban areas (cities, towns, villages), 100 km/h on primary rural highways, and 80 km/h on secondary or gravel rural roads. Always watch for posted signs that lower or raise these defaults.'
        },
        {
          id: 'speed_2',
          type: 'watch',
          heading: 'School vs. Playground Zone Hours',
          scenarioId: 'school_playground_zones',
          caption: 'Compare the 3 school-day blocks with the everyday playground schedule.',
          tutor: 'Exam writers love testing the difference between School and Playground hours!'
        },
        {
          id: 'speed_3',
          type: 'teach',
          heading: 'Construction & Advisory Speeds',
          sign: { key: 'curve_advisory', value: 40 },
          tutor: 'White speed signs are the law; yellow speed tabs are safe curve recommendations.',
          body: 'In construction zones, obey the posted orange/white speed limit—fines double when workers are present. A yellow tab under a curve warning sign (e.g., 40 km/h) shows the maximum safe speed for that curve in ideal dry conditions.'
        },
        {
          id: 'speed_4',
          type: 'exercise',
          heading: 'Set a Dry-Road Following Gap',
          exerciseId: 'ex_gap_dry',
          tutor: 'Use the slider to set a safe following distance on a dry highway.'
        },
        {
          id: 'speed_5',
          type: 'checkpoint',
          heading: 'Quick Check: Zone Hours',
          topic: 'speed',
          questionTag: 'zone',
          tutor: 'Let us check those 30 km/h zone hours!',
          fallbackQuestion: {
            q: 'When is a 30 km/h playground zone in effect in Alberta (unless posted otherwise)?',
            options: ['School days only', 'Every day from 8:30 a.m. until 1 hour after sunset', '24 hours a day', 'Weekends only'],
            answer: 1,
            explanation: 'Playground zones are 30 km/h every day from 8:30 a.m. until 1 hour after sunset.'
          },
          reExplain: 'Kids play on weekends too! Playground zones are EVERY day 8:30 AM to 1 hour after sunset.',
          variantPrompt: {
            q: 'Follow-up check: What is the default unposted speed limit in an Alberta city or town?',
            options: ['30 km/h', '50 km/h', '60 km/h'],
            answer: 1,
            explanation: '50 km/h is the default urban speed limit unless posted otherwise.'
          }
        },
        {
          id: 'speed_6',
          type: 'teach',
          heading: 'Why Speed Multiplies Stopping Distance',
          tutor: 'Doubling your speed does not double your braking distance—it quadruples it!',
          body: 'Total stopping distance equals perception distance + reaction distance + braking distance. At 100 km/h, your car travels much farther before you even touch the brake pedal, and your brakes need four times the distance compared to 50 km/h.'
        },
        {
          id: 'speed_7',
          type: 'watch',
          heading: 'Braking Distance: Dry vs. Ice',
          scenarioId: 'following_distance',
          caption: 'Notice how much longer it takes to stop when traction drops.',
          tutor: 'Watch the red stop line—2 seconds works on dry pavement, not on winter ice.'
        },
        {
          id: 'speed_8',
          type: 'exercise',
          heading: 'Yellow Light Decision',
          exerciseId: 'ex_stop_yellow',
          tutor: 'Make the split-second call at a yellow light.'
        },
        {
          id: 'speed_9',
          type: 'teach',
          heading: 'Matching Traffic Flow Safely',
          tutor: 'Driving much slower than traffic can be just as risky as speeding.',
          body: 'On multi-lane highways, keep right if you are moving slower than the flow of traffic. Never exceed the posted speed limit just to keep up, and never accelerate while another driver is passing you.'
        },
        {
          id: 'speed_10',
          type: 'checkpoint',
          heading: 'Quick Check: Construction Zones',
          topic: 'speed',
          questionTag: 'construction',
          tutor: 'Let us verify the construction zone penalty rule.',
          fallbackQuestion: {
            q: 'What happens to speeding fines in an Alberta construction zone when workers are present?',
            options: ['They stay the same', 'They are doubled', 'They are tripled'],
            answer: 1,
            explanation: 'Speeding fines double in construction zones when workers are present.'
          },
          reExplain: 'Fines double whenever workers are present in a construction zone—always slow down early.',
          variantPrompt: {
            q: 'Follow-up check: What is the default unposted speed limit on a primary rural highway?',
            options: ['80 km/h', '100 km/h', '110 km/h'],
            answer: 1,
            explanation: 'Primary rural highways default to 100 km/h unless posted otherwise.'
          }
        }
      ]
    },

    row: {
      topicId: 'row',
      title: 'Right-of-Way & Intersections',
      subtitle: 'Know who goes first at 4-way stops, T-junctions, and left turns.',
      estimatedMinutes: 7,
      takeaways: [
        '4-way stop: first to stop goes first; tie goes to the vehicle on the right.',
        'At an uncontrolled T-intersection, the road that ends yields to the through road.',
        'Left turns yield to oncoming traffic and pedestrians; right on red requires a full stop first.'
      ],
      steps: [
        {
          id: 'row_1',
          type: 'teach',
          heading: 'Right-of-Way Is Given, Never Taken',
          sign: 'yield',
          tutor: 'Even when the law says you have the right-of-way, never force your way into a crash.',
          body: 'Always yield to pedestrians in marked or unmarked crosswalks. At any intersection, your goal is to avoid collisions first and follow right-of-way rules smoothly.'
        },
        {
          id: 'row_2',
          type: 'watch',
          heading: '4-Way Stop Order',
          scenarioId: 'four_way_stop',
          caption: 'First to arrive goes first (A). Tie between B and C goes to B on the right.',
          tutor: 'Watch Car A, B, and C carefully—this exact tie-breaker shows up on almost every test.'
        },
        {
          id: 'row_3',
          type: 'teach',
          heading: 'Uncontrolled & T-Intersections',
          tutor: 'No signs and no lights? Two simple rules cover every case.',
          body: 'At an uncontrolled 4-way intersection, yield to the vehicle on your right. At an uncontrolled T-intersection, the driver on the terminating (ending) road must yield to all traffic on the through road.'
        },
        {
          id: 'row_4',
          type: 'watch',
          heading: 'Uncontrolled T-Intersection',
          scenarioId: 'uncontrolled_t',
          caption: 'Car B on the ending road yields to Car A on the through street.',
          tutor: 'See how Car B waits for the through road to clear.'
        },
        {
          id: 'row_5',
          type: 'exercise',
          heading: 'Tap Who Goes First (4-Way Tie)',
          exerciseId: 'ex_tap_4way',
          tutor: 'Your turn! Tap the car that has the right-of-way.'
        },
        {
          id: 'row_6',
          type: 'checkpoint',
          heading: 'Quick Check: Uncontrolled Rules',
          topic: 'row',
          questionTag: 'four_way',
          tutor: 'Let us lock in the 4-way stop tie-breaker.',
          fallbackQuestion: {
            q: 'Two vehicles arrive at a 4-way stop at the exact same time. Who goes first?',
            options: ['The larger vehicle', 'The vehicle on the right', 'The vehicle turning left'],
            answer: 1,
            explanation: 'When two vehicles arrive simultaneously at a 4-way stop, the vehicle on the right goes first.'
          },
          reExplain: 'Think "Right-of-way = Right side goes first" whenever two cars arrive at the same time.',
          variantPrompt: {
            q: 'Follow-up check: At a T-intersection with no signs, who must yield?',
            options: ['The vehicle on the through road', 'The vehicle on the road that ends'],
            answer: 1,
            explanation: 'The vehicle on the terminating (ending) road must yield to the through road.'
          }
        },
        {
          id: 'row_7',
          type: 'teach',
          heading: 'Left Turns & Right on Red',
          tutor: 'Keep your front wheels straight while waiting to turn left!',
          body: 'When turning left on a solid green light, yield to all oncoming traffic and pedestrians. Unless a sign prohibits it, you may turn right on a red light ONLY after coming to a complete stop behind the stop line and yielding to pedestrians and cross-traffic.'
        },
        {
          id: 'row_8',
          type: 'watch',
          heading: 'Unprotected Left Turn',
          scenarioId: 'unprotected_left',
          caption: 'Wait for oncoming traffic to clear, then turn left into the nearest lane.',
          tutor: 'Notice how the blue car waits until the red oncoming car passes.'
        },
        {
          id: 'row_9',
          type: 'exercise',
          heading: 'Tap Who Has Right-of-Way',
          exerciseId: 'ex_tap_left',
          tutor: 'Who goes first on a solid green with no turn arrow?'
        },
        {
          id: 'row_10',
          type: 'watch',
          heading: 'Right Turn on Red',
          scenarioId: 'right_on_red',
          caption: 'Stop completely behind the white line before creeping forward to turn right.',
          tutor: 'A rolling "California stop" on red is an automatic fail on a road test!'
        },
        {
          id: 'row_11',
          type: 'checkpoint',
          heading: 'Quick Check: Right on Red',
          topic: 'row',
          questionTag: 'red',
          tutor: 'Final right-of-way check!',
          fallbackQuestion: {
            q: 'Before turning right on a red light (where permitted), what must you do first?',
            options: ['Slow down to 10 km/h and turn', 'Come to a complete stop and yield to pedestrians and traffic', 'Honk and proceed'],
            answer: 1,
            explanation: 'You must come to a complete stop behind the stop line and yield before turning right on red.'
          },
          reExplain: 'Always come to a full, zero-km/h stop before checking and turning right on red.',
          variantPrompt: {
            q: 'Follow-up check: Can you turn left on a red light onto a one-way street from another one-way street (unless prohibited)?',
            options: ['Yes, after a full stop and yielding', 'No, never'],
            answer: 0,
            explanation: 'In Alberta, a left turn on red is permitted only from a one-way street onto another one-way street after stopping and yielding.'
          }
        }
      ]
    },

    lanes: {
      topicId: 'lanes',
      title: 'Lane Changes, Turns & Merging',
      subtitle: 'Signal distances, shoulder checks, zipper merges, and roundabouts.',
      estimatedMinutes: 6,
      takeaways: [
        'Signal at least 30 m before turning in urban areas and 150 m on rural highways.',
        'Always Mirror → Signal → Shoulder Check → Move when changing lanes.',
        'In a roundabout, yield to traffic already in the circle and signal right to exit.'
      ],
      steps: [
        {
          id: 'lanes_1',
          type: 'teach',
          heading: 'Signal Distances & Blind Spots',
          sign: 'merge',
          tutor: 'Your mirrors show a lot—but they always leave a blind spot beside your rear bumper.',
          body: 'Signal at least 30 metres before turning or changing lanes in urban areas, and at least 150 metres on rural highways. Always do a quick shoulder check in the direction you are moving before steering.'
        },
        {
          id: 'lanes_2',
          type: 'watch',
          heading: 'How to Zipper Merge',
          scenarioId: 'zipper_merge',
          caption: 'Drive to the merge point in both lanes, then alternate one-by-one.',
          tutor: 'Early merging creates long backups—using both lanes to the merge point keeps traffic flowing.'
        },
        {
          id: 'lanes_3',
          type: 'teach',
          heading: 'Roundabouts Made Simple',
          sign: 'roundabout',
          tutor: 'Think of a roundabout as a one-way street bent into a circle.',
          body: 'Slow down as you approach and yield to traffic already inside the roundabout (coming from your left). Never change lanes inside a multi-lane roundabout, and always signal RIGHT just before you exit.'
        },
        {
          id: 'lanes_4',
          type: 'exercise',
          heading: 'Order the Lane Change Steps',
          exerciseId: 'ex_order_lane_change',
          tutor: 'Put the 4 lane-change steps in the exact order!'
        },
        {
          id: 'lanes_5',
          type: 'checkpoint',
          heading: 'Quick Check: Signal Distance',
          topic: 'lanes',
          questionTag: 'signal',
          tutor: 'Let us test those exact Alberta signal distances.',
          fallbackQuestion: {
            q: 'On a rural highway, at least how far before a turn should you signal?',
            options: ['30 m', '75 m', '150 m', '300 m'],
            answer: 2,
            explanation: 'Signal at least 150 m before turning on rural highways (30 m in urban areas).'
          },
          reExplain: 'Higher speeds need earlier warnings: 30 m in town, 150 m on rural highways.',
          variantPrompt: {
            q: 'Follow-up check: What is the urban signal distance?',
            options: ['15 m', '30 m', '100 m'],
            answer: 1,
            explanation: 'Signal at least 30 m before turning in urban areas.'
          }
        },
        {
          id: 'lanes_6',
          type: 'teach',
          heading: 'Turning Into the Correct Lane',
          tutor: 'Easy rule: "Left to Left, Curb to Curb."',
          body: 'For a right turn, start in the right curb lane and turn into the right curb lane. For a left turn, start in the lane closest to the centre line and turn into the lane closest to the centre line on the cross street.'
        },
        {
          id: 'lanes_7',
          type: 'watch',
          heading: 'Roundabout Entry & Exit',
          scenarioId: 'roundabout',
          caption: 'Yield to circle traffic on your left, travel counter-clockwise, signal right to exit.',
          tutor: 'Watch the blue car wait for the orange car in the circle before entering.'
        },
        {
          id: 'lanes_8',
          type: 'exercise',
          heading: 'Order a Left Turn',
          exerciseId: 'ex_order_left_turn',
          tutor: 'Sequence the 4 steps of a clean left turn.'
        },
        {
          id: 'lanes_9',
          type: 'teach',
          heading: 'Passing Safely on Two-Lane Roads',
          tutor: 'Only pass when you can see clear road far ahead and the centre line is broken on your side.',
          body: 'Do not pass near hillcrests, curves, intersections, or railway crossings. Wait until you can see the passed vehicle’s headlights in your interior rearview mirror before pulling back into the right lane.'
        },
        {
          id: 'lanes_10',
          type: 'checkpoint',
          heading: 'Quick Check: Roundabouts',
          topic: 'lanes',
          questionTag: 'roundabout',
          tutor: 'Quick roundabout check!',
          fallbackQuestion: {
            q: 'When exiting a roundabout, which signal should you use?',
            options: ['Left signal', 'Right signal', 'Hazard lights', 'No signal needed'],
            answer: 1,
            explanation: 'Always signal right just before exiting a roundabout.'
          },
          reExplain: 'You are turning right off the circle when you leave—so always signal RIGHT to exit.',
          variantPrompt: {
            q: 'Follow-up check: Who has the right-of-way at a roundabout entrance?',
            options: ['Traffic already inside the roundabout', 'Traffic entering the roundabout'],
            answer: 0,
            explanation: 'Entering drivers must yield to traffic already circulating in the roundabout.'
          }
        }
      ]
    },

    parking: {
      topicId: 'parking',
      title: 'Parking, Stopping & Curbs',
      subtitle: 'Distance rules, No Parking vs. No Stopping, and hill wheel angles.',
      estimatedMinutes: 5,
      takeaways: [
        'Keep at least 5 m from fire hydrants, crosswalks, and stop/yield signs.',
        'Uphill WITH a curb: turn wheels LEFT ("Up, Up, and Away"). All other hills: turn wheels RIGHT.',
        'No Parking allows quick loading/unloading; No Stopping means zero stopping except for traffic control.'
      ],
      steps: [
        {
          id: 'parking_1',
          type: 'teach',
          heading: 'The 5-Metre Rule',
          sign: 'no_parking',
          tutor: 'One number—5 metres—covers almost every urban parking restriction.',
          body: 'Never park within 5 metres of a fire hydrant, a marked or unmarked crosswalk, or a stop/yield sign. Also never park within 1.5 metres of a driveway or garage entrance, or where you block visibility at an intersection.'
        },
        {
          id: 'parking_2',
          type: 'watch',
          heading: 'Hill Parking Wheel Angles',
          scenarioId: 'curb_parking',
          caption: 'Only uphill WITH a curb turns wheels left; downhill or no curb turns wheels right.',
          tutor: 'Watch those yellow front tires—this trick is super easy once you picture the curb!'
        },
        {
          id: 'parking_3',
          type: 'teach',
          heading: 'No Parking vs. No Stopping',
          sign: 'no_stopping',
          tutor: 'People mix these two up all the time—here is the exact difference.',
          body: 'In a No Parking zone, you may stop briefly to immediately load or unload passengers or goods, as long as you do not leave the vehicle unattended. In a No Stopping zone, you may not stop at all, except when obeying traffic lights, signs, or police.'
        },
        {
          id: 'parking_4',
          type: 'exercise',
          heading: 'Order Uphill Curb Parking',
          exerciseId: 'ex_order_curb',
          tutor: 'Put the uphill-with-curb parking steps in order.'
        },
        {
          id: 'parking_5',
          type: 'checkpoint',
          heading: 'Quick Check: Parking Distances',
          topic: 'parking',
          questionTag: 'hydrant',
          tutor: 'Let us check that 5-metre rule!',
          fallbackQuestion: {
            q: 'What is the minimum distance you must park from a fire hydrant in Alberta?',
            options: ['1.5 m', '3 m', '5 m', '10 m'],
            answer: 2,
            explanation: 'You must park at least 5 metres away from a fire hydrant.'
          },
          reExplain: '5 metres for fire hydrants, crosswalks, and stop signs; 1.5 metres for driveways.',
          variantPrompt: {
            q: 'Follow-up check: How close to a curb must you park when parallel parking?',
            options: ['Within 50 cm', 'Within 1.5 m'],
            answer: 0,
            explanation: 'Park parallel and within 50 cm of the curb.'
          }
        },
        {
          id: 'parking_6',
          type: 'teach',
          heading: 'Opening Your Door Safely',
          tutor: 'Use your far hand (the "Dutch Reach") so your body naturally turns to check behind you.',
          body: 'Before opening a car door into traffic, check your side mirror and shoulder check for approaching cyclists and cars. Never leave a vehicle unlocked or running unattended where prohibited.'
        },
        {
          id: 'parking_7',
          type: 'watch',
          heading: 'Stopping at Railway Tracks',
          scenarioId: 'railway_crossing',
          caption: 'Stop 5 m to 15 m from the nearest rail; never park on or near tracks.',
          tutor: 'Notice the 5 m–15 m stopping zone in front of the tracks.'
        },
        {
          id: 'parking_8',
          type: 'exercise',
          heading: 'Can You Park Here?',
          exerciseId: 'ex_stop_crosswalk',
          tutor: 'Make the right call near a fire hydrant.'
        },
        {
          id: 'parking_9',
          type: 'teach',
          heading: 'The "Up, Up, and Away" Trick',
          tutor: 'Say it out loud: "Up, Up, and Away" only works when there IS a curb to catch you!',
          body: 'Uphill WITH a curb: turn front wheels LEFT (away from curb). Uphill WITHOUT a curb: turn front wheels RIGHT (toward shoulder). Downhill with or without a curb: turn front wheels RIGHT.'
        },
        {
          id: 'parking_10',
          type: 'checkpoint',
          heading: 'Quick Check: Hill Wheels',
          topic: 'parking',
          questionTag: 'hill',
          tutor: 'Last check for Parking!',
          fallbackQuestion: {
            q: 'When parking uphill WITHOUT a curb, which way should you turn your front wheels?',
            options: ['Left, away from the road edge', 'Right, toward the road edge', 'Straight ahead'],
            answer: 1,
            explanation: 'Without a curb, turn wheels right so the car rolls off the road rather than into traffic.'
          },
          reExplain: 'No curb means nothing can catch the tire—so turn RIGHT so the car rolls away from traffic.',
          variantPrompt: {
            q: 'Follow-up check: Can you stop to drop off a passenger in a No Stopping zone?',
            options: ['Yes, for 30 seconds', 'No, never'],
            answer: 1,
            explanation: 'No Stopping means zero stopping except for traffic control or police.'
          }
        }
      ]
    },

    gdl: {
      topicId: 'gdl',
      title: 'Class 7 GDL Rules & Demerits',
      subtitle: 'Age, supervisor rules, midnight curfew, 0.00 BAC, and demerit limits.',
      estimatedMinutes: 6,
      takeaways: [
        'Class 7 requires age 14+, 1+ year holding period, and a supervisor 18+ with a full non-GDL Class 5+ licence.',
        'Zero alcohol/drugs (0.00 BAC) = immediate 30-day suspension + 7-day vehicle seizure; no driving midnight to 5:00 AM.',
        'GDL drivers are suspended at 8 demerits in 2 years (vs. 15 for full Class 5).'
      ],
      steps: [
        {
          id: 'gdl_1',
          type: 'teach',
          heading: 'Class 7 Basics & Supervisor Rules',
          tutor: 'Your Class 7 Learner’s Licence is the first step—let us make sure you know every rule attached to it.',
          body: 'You must be at least 14 years old to apply for Class 7 and hold it for at least 1 year before taking the Class 5 road test. You must always be accompanied in the front seat by a supervisor who is 18 or older and holds a valid full (non-GDL) Class 5 or higher licence.'
        },
        {
          id: 'gdl_2',
          type: 'watch',
          heading: 'Midnight to 5:00 AM Curfew',
          scenarioId: 'gdl_curfew',
          caption: 'Class 7 drivers cannot drive between 12:00 AM and 5:00 AM, even with a supervisor.',
          tutor: 'This curfew applies 7 nights a week with no exceptions for having a supervisor.'
        },
        {
          id: 'gdl_3',
          type: 'teach',
          heading: 'Zero Tolerance & Seatbelts',
          tutor: '0.00 means literally zero—not even one sip.',
          body: 'GDL drivers face a strict 0.00 blood alcohol/drug concentration rule. Violating it triggers an immediate 30-day licence suspension and 7-day vehicle seizure. You also may never carry more passengers than there are working seatbelts.'
        },
        {
          id: 'gdl_4',
          type: 'exercise',
          heading: 'Order the GDL Path',
          exerciseId: 'ex_order_gdl',
          tutor: 'Put the Alberta GDL licensing steps in order.'
        },
        {
          id: 'gdl_5',
          type: 'checkpoint',
          heading: 'Quick Check: Supervisor & Curfew',
          topic: 'gdl',
          questionTag: 'supervisor',
          tutor: 'Let us test those GDL supervisor and curfew rules.',
          fallbackQuestion: {
            q: 'Who may supervise a Class 7 Learner driver in the front passenger seat?',
            options: ['Anyone 18+ with a Class 5-GDL licence', 'Anyone 18+ with a full (non-GDL) Class 5 or higher licence', 'Any parent regardless of licence'],
            answer: 1,
            explanation: 'The supervisor must be 18+ and hold a full, non-GDL Class 5 or higher licence.'
          },
          reExplain: 'A Class 5-GDL driver CANNOT supervise a Class 7 learner—the supervisor must hold a full non-GDL licence and be 18+.',
          variantPrompt: {
            q: 'Follow-up check: What is the minimum holding period for a Class 7 licence?',
            options: ['6 months', '1 year', '2 years'],
            answer: 1,
            explanation: 'You must hold a Class 7 licence for at least 1 year.'
          }
        },
        {
          id: 'gdl_6',
          type: 'teach',
          heading: 'Demerit Points: 8 vs. 15',
          tutor: 'GDL drivers have a much smaller demerit margin than full Class 5 drivers.',
          body: 'A GDL driver is suspended upon accumulating 8 or more demerit points within a 2-year period (compared to 15 demerits for a full Class 5 driver). Getting suspended also resets or pauses your GDL exit clock.'
        },
        {
          id: 'gdl_7',
          type: 'watch',
          heading: 'Distracted Driving Penalty',
          scenarioId: 'distracted_reaction',
          caption: 'Distracted driving carries ~$390 fine + 3 demerits—nearly half your GDL limit!',
          tutor: 'One distracted driving ticket eats up 3 of your 8 GDL demerits right away.'
        },
        {
          id: 'gdl_8',
          type: 'exercise',
          heading: 'Curfew Decision',
          exerciseId: 'ex_stop_gdl',
          tutor: 'Can a Class 7 driver drive at 12:45 AM with a supervisor?'
        },
        {
          id: 'gdl_9',
          type: 'teach',
          heading: 'Knowledge Test Logistics',
          tutor: 'Know how test day works so there are zero surprises at the registry.',
          body: 'The Class 7 knowledge test has a $5 government fee plus a registry service charge capped at $12.60. If you do not pass, you may only attempt the test once per day—so take your time and review carefully.'
        },
        {
          id: 'gdl_10',
          type: 'checkpoint',
          heading: 'Quick Check: Demerits & BAC',
          topic: 'gdl',
          questionTag: 'demerit',
          tutor: 'Final GDL check!',
          fallbackQuestion: {
            q: 'At how many demerit points within 2 years is a GDL driver suspended?',
            options: ['5 demerits', '8 demerits', '12 demerits', '15 demerits'],
            answer: 1,
            explanation: 'GDL drivers are suspended at 8 demerit points within 2 years.'
          },
          reExplain: '8 demerits for GDL, 15 demerits for full Class 5.',
          variantPrompt: {
            q: 'Follow-up check: How many times per day can you take the Class 7 knowledge test?',
            options: ['Once per day', 'Twice per day'],
            answer: 0,
            explanation: 'You are limited to a maximum of 1 attempt per day.'
          }
        }
      ]
    },

    safety: {
      topicId: 'safety',
      title: 'Safety, Emergencies & Distraction',
      subtitle: 'Scanning ahead, airbags, move-over laws, and handling failures.',
      estimatedMinutes: 6,
      takeaways: [
        'Scan 12–15 seconds ahead in urban areas; distracted driving costs ~$390 + 3 demerits.',
        'Stay >= 150 m behind responding emergency vehicles; slow to 60 km/h when passing stopped flashing emergency/tow vehicles.',
        'Sit at least 25 cm from the steering wheel airbag; keep head restraint level with the top of your ears.'
      ],
      steps: [
        {
          id: 'safety_1',
          type: 'teach',
          heading: 'Distracted Driving & Scanning Ahead',
          tutor: 'The best drivers spot trouble 12 to 15 seconds before they reach it.',
          body: 'Scan 12 to 15 seconds ahead in cities (about 1 to 1.5 blocks) and even farther on highways. Alberta’s distracted driving law bans holding, viewing, or manipulating handheld phones, GPS, or reading—carrying about a $390 fine and 3 demerits.'
        },
        {
          id: 'safety_2',
          type: 'watch',
          heading: 'The 2-Second Blind Glance',
          scenarioId: 'distracted_reaction',
          caption: 'Looking down for 2 seconds at 50 km/h means driving ~28 metres blind.',
          tutor: '28 metres is about 6 car lengths—plenty of room for a pedestrian or brake light to appear.'
        },
        {
          id: 'safety_3',
          type: 'teach',
          heading: 'Seatbelts, Airbags & Head Restraints',
          tutor: 'Adjust your seat and head restraint BEFORE you put the car in Drive.',
          body: 'Wear your lap belt low across your hips and shoulder belt across your chest—never behind your back or under your arm. Sit at least 25 cm away from the steering wheel airbag, and adjust the head restraint so its top is level with the top of your ears.'
        },
        {
          id: 'safety_4',
          type: 'exercise',
          heading: 'Handle a Tailgater Safely',
          exerciseId: 'ex_gap_hazard',
          tutor: 'Adjust your gap ahead when someone is riding your bumper.'
        },
        {
          id: 'safety_5',
          type: 'checkpoint',
          heading: 'Quick Check: Scanning & Distraction',
          topic: 'safety',
          questionTag: 'distracted',
          tutor: 'Let us check the scanning and distracted driving rules.',
          fallbackQuestion: {
            q: 'How far ahead should you scan for hazards when driving in urban areas?',
            options: ['2 to 3 seconds', '5 to 6 seconds', '12 to 15 seconds'],
            answer: 2,
            explanation: 'Scanning 12 to 15 seconds ahead (about 1 to 1.5 blocks) gives you time to react smoothly.'
          },
          reExplain: '12–15 seconds ahead in urban areas keeps you proactive instead of reacting at the last second.',
          variantPrompt: {
            q: 'Follow-up check: How many demerit points does a distracted driving conviction carry?',
            options: ['2 demerits', '3 demerits', '6 demerits'],
            answer: 1,
            explanation: 'Distracted driving carries 3 demerit points and approximately a $390 fine.'
          }
        },
        {
          id: 'safety_6',
          type: 'teach',
          heading: 'Emergency Vehicles & Move-Over Law',
          tutor: 'Two numbers to memorize for emergency vehicles: 150 m and 60 km/h.',
          body: 'When an emergency vehicle approaches with sirens and flashing lights, pull as far right as safe and stop. Never follow closer than 150 metres behind a responding emergency vehicle. When passing stopped emergency or tow vehicles with flashing lights in the adjacent lane, slow to 60 km/h (or the posted limit if lower).'
        },
        {
          id: 'safety_7',
          type: 'watch',
          heading: 'Move Over & Slow to 60 km/h',
          scenarioId: 'emergency_vehicle',
          caption: 'Change lanes away if safe, and slow to 60 km/h when passing in the adjacent lane.',
          tutor: 'Watch how the blue car moves left and slows to 60 km/h.'
        },
        {
          id: 'safety_8',
          type: 'exercise',
          heading: 'Move-Over Speed Check',
          exerciseId: 'ex_stop_emergency',
          tutor: 'What speed do you drop to on a 100 km/h highway?'
        },
        {
          id: 'safety_9',
          type: 'teach',
          heading: 'Tire Blowouts & Brake Failure',
          tutor: 'In a mechanical emergency, stay calm and never slam the brakes during a blowout.',
          body: 'If a tire blows out, grip the steering wheel firmly, ease off the gas, let the car slow gradually, and steer onto the shoulder. If brakes fail, pump the pedal, downshift to a lower gear, and apply the parking brake gently while holding the release.'
        },
        {
          id: 'safety_10',
          type: 'checkpoint',
          heading: 'Quick Check: Emergency Vehicles',
          topic: 'safety',
          questionTag: 'emergency',
          tutor: 'Quick emergency-vehicle check!',
          fallbackQuestion: {
            q: 'What is the minimum distance you must stay behind a moving emergency vehicle with lights and sirens on?',
            options: ['30 m', '60 m', '150 m', '300 m'],
            answer: 2,
            explanation: 'Stay at least 150 metres behind a responding emergency vehicle.'
          },
          reExplain: '150 m behind a moving emergency vehicle; 60 km/h when passing a stopped one in the adjacent lane.',
          variantPrompt: {
            q: 'Follow-up check: During a tire blowout, what should you avoid doing?',
            options: ['Gripping the steering wheel firmly', 'Slamming on the brakes'],
            answer: 1,
            explanation: 'Slamming the brakes during a blowout can cause a spin; ease off the gas instead.'
          }
        }
      ]
    },

    sharing: {
      topicId: 'sharing',
      title: 'Sharing the Road',
      subtitle: 'School buses, crosswalks, cyclists, motorcycles, trucks, and trains.',
      estimatedMinutes: 6,
      takeaways: [
        'Stop >= 20 m from a school bus with flashing red lights in BOTH directions on an undivided road.',
        'Every intersection has an unmarked crosswalk; never pass a car stopped at a crosswalk.',
        'Cyclists and motorcycles are entitled to a full lane; stay out of large trucks’ No-Zone blind spots.'
      ],
      steps: [
        {
          id: 'sharing_1',
          type: 'teach',
          heading: 'School Bus Flashing Red Lights',
          sign: 'school_bus_stop',
          tutor: 'Flashing amber means prepare to stop; flashing red means STOP at least 20 metres away.',
          body: 'On an undivided highway, traffic in BOTH directions must stop at least 20 metres away when a school bus has alternating red lights flashing. On a divided highway with a physical median, traffic behind the bus must stop, but oncoming traffic on the other side does not.'
        },
        {
          id: 'sharing_2',
          type: 'watch',
          heading: 'Both Directions Stop 20 m',
          scenarioId: 'school_bus',
          caption: 'On an undivided road, both directions stop at least 20 m from the bus.',
          tutor: 'Notice the 20 m buffer zones in front of and behind the school bus.'
        },
        {
          id: 'sharing_3',
          type: 'teach',
          heading: 'Pedestrians & Unmarked Crosswalks',
          sign: 'pedestrian_crossing',
          tutor: 'Even without white painted lines, intersections are legal crosswalks!',
          body: 'Pedestrians have the right-of-way at all marked and unmarked crosswalks unless a sign prohibits crossing. Never pass another vehicle that has stopped or slowed down at a crosswalk—a pedestrian may be hidden right in front of that vehicle.'
        },
        {
          id: 'sharing_4',
          type: 'exercise',
          heading: 'School Bus Stop Decision',
          exerciseId: 'ex_stop_bus',
          tutor: 'Decide whether you must stop on an undivided 2-lane road.'
        },
        {
          id: 'sharing_5',
          type: 'checkpoint',
          heading: 'Quick Check: School Bus Rule',
          topic: 'sharing',
          questionTag: 'bus',
          tutor: 'Let us verify that 20-metre school bus rule.',
          fallbackQuestion: {
            q: 'How far away must you stop when approaching a school bus with alternating flashing red lights on an undivided road?',
            options: ['At least 5 m', 'At least 10 m', 'At least 20 m', 'At least 50 m'],
            answer: 2,
            explanation: 'You must stop at least 20 metres away from a school bus with flashing red lights.'
          },
          reExplain: '20 metres gives children plenty of safe visibility to cross the road.',
          variantPrompt: {
            q: 'Follow-up check: On a divided highway with a median, must oncoming traffic stop for a school bus?',
            options: ['Yes, always', 'No, only traffic behind the bus must stop'],
            answer: 1,
            explanation: 'Only traffic travelling in the same direction behind the bus must stop on a divided highway.'
          }
        },
        {
          id: 'sharing_6',
          type: 'teach',
          heading: 'Cyclists, Motorcycles & Big Trucks',
          tutor: 'If you cannot see a truck driver in their side mirrors, they cannot see you!',
          body: 'Cyclists and motorcyclists have the right to a full lane—change lanes or leave plenty of room when passing. Large trucks have huge blind spots ("No-Zones") directly in front, behind, and along both sides, and need wide space to turn right.'
        },
        {
          id: 'sharing_7',
          type: 'watch',
          heading: 'Passing a Cyclist Safely',
          scenarioId: 'passing_cyclist',
          caption: 'Signal, move into the adjacent lane when clear, and leave generous space.',
          tutor: 'Watch how the car gives the cyclist a full safe buffer instead of squeezing past.'
        },
        {
          id: 'sharing_8',
          type: 'exercise',
          heading: 'Crosswalk Pass Hazard',
          exerciseId: 'ex_tap_pedestrian',
          tutor: 'Tap the driver who must stop at the crosswalk.'
        },
        {
          id: 'sharing_9',
          type: 'teach',
          heading: 'Trains & Light Rail Transit',
          sign: 'railway_crossbuck',
          tutor: 'A freight train can take more than a kilometre to stop—never race a train.',
          body: 'Never enter a railway crossing unless there is room on the other side for your entire vehicle to clear the tracks. If your vehicle stalls on tracks and a train is coming, get everyone out immediately and run away at a 45-degree angle toward the oncoming train.'
        },
        {
          id: 'sharing_10',
          type: 'checkpoint',
          heading: 'Quick Check: Sharing the Road',
          topic: 'sharing',
          questionTag: 'cyclist',
          tutor: 'One last check on sharing the road!',
          fallbackQuestion: {
            q: 'What should you do if a vehicle in the lane beside you stops at a crosswalk?',
            options: ['Pass carefully on the left', 'Stop too and never pass until clear', 'Honk to warn the pedestrian'],
            answer: 1,
            explanation: 'Never pass a vehicle stopped at a crosswalk—stop and wait for pedestrians to cross safely.'
          },
          reExplain: 'A stopped car at a crosswalk blocks your view of the pedestrian—always stop beside them.',
          variantPrompt: {
            q: 'Follow-up check: When passing a cyclist, how much space should they be given?',
            options: ['As close as 30 cm', 'A full lane or wide safe clearance'],
            answer: 1,
            explanation: 'Give cyclists a full lane or wide clearance to stay safe from wind gusts and swerves.'
          }
        }
      ]
    },

    winter: {
      topicId: 'winter',
      title: 'Winter Driving & Adverse Conditions',
      subtitle: 'Stopping distances on ice, black ice skid recovery, ABS, and visibility.',
      estimatedMinutes: 6,
      takeaways: [
        'Increase following distance to at least 4–6+ seconds on snow or ice; bridges and overpasses freeze first.',
        'In a skid: ease off the gas, look where you want to go, and steer smoothly in that direction.',
        'Use low-beam headlights in fog or heavy snow, and never use cruise control on slippery roads.'
      ],
      steps: [
        {
          id: 'winter_1',
          type: 'teach',
          heading: '4 to 6 Seconds & Bridges Freeze First',
          sign: 'slippery_road',
          tutor: 'Alberta winters demand patience—give yourself at least double or triple the dry-road gap.',
          body: 'Increase your following distance from 2 seconds to at least 4 to 6 seconds on snow, slush, or ice. Watch for "black ice" near intersections and on bridges or overpasses, which freeze before regular roads because cold air flows both above and below them.'
        },
        {
          id: 'winter_2',
          type: 'watch',
          heading: '2s vs. 4–6s Winter Braking',
          scenarioId: 'following_distance',
          caption: 'See how far a car slides on ice compared to dry pavement.',
          tutor: 'This is why 2 seconds is never enough in winter!'
        },
        {
          id: 'winter_3',
          type: 'teach',
          heading: 'Recovering from a Skid',
          tutor: 'Your eyes guide your hands: look where you want to go, not at the ditch!',
          body: 'If your rear wheels skid on ice, immediately ease off the accelerator and do not slam the brakes. Look in the direction you want the front of the vehicle to travel and steer smoothly in that direction, then straighten the wheels as traction returns.'
        },
        {
          id: 'winter_4',
          type: 'watch',
          heading: 'Black Ice Skid Recovery',
          scenarioId: 'black_ice_skid',
          caption: 'Ease off gas, steer smoothly in the direction you want to go, then straighten.',
          tutor: 'Watch how smooth steering brings the car back in line.'
        },
        {
          id: 'winter_5',
          type: 'exercise',
          heading: 'Set a Winter Following Gap',
          exerciseId: 'ex_gap_winter',
          tutor: 'Slide to set a safe following distance for an icy highway.'
        },
        {
          id: 'winter_6',
          type: 'checkpoint',
          heading: 'Quick Check: Bridges & Gaps',
          topic: 'winter',
          questionTag: 'bridge',
          tutor: 'Let us check that winter surface rule.',
          fallbackQuestion: {
            q: 'Which road surfaces freeze first when temperatures drop near 0°C?',
            options: ['Downtown avenues', 'Bridges and overpasses', 'Gravel driveways'],
            answer: 1,
            explanation: 'Bridges and overpasses freeze first because cold air circulates both above and below them.'
          },
          reExplain: 'Air flows underneath bridges and overpasses, cooling them faster than ground-level pavement.',
          variantPrompt: {
            q: 'Follow-up check: What is the minimum recommended winter following distance?',
            options: ['2 seconds', '4 to 6 seconds'],
            answer: 1,
            explanation: 'At least 4 to 6 seconds is needed on snow or ice.'
          }
        },
        {
          id: 'winter_7',
          type: 'teach',
          heading: 'ABS Braking & Cruise Control',
          tutor: 'Turn cruise control OFF the moment roads get wet, snowy, or icy.',
          body: 'With Anti-lock Braking System (ABS), press and hold the brake pedal firmly and steer—do not pump ABS brakes, even if the pedal vibrates. Never use cruise control on wet, snowy, or icy roads because it can keep accelerating during a skid.'
        },
        {
          id: 'winter_8',
          type: 'exercise',
          heading: 'Order the Skid Recovery Steps',
          exerciseId: 'ex_order_skid',
          tutor: 'Put the 4 skid-recovery actions in the right sequence.'
        },
        {
          id: 'winter_9',
          type: 'teach',
          heading: 'Fog, Snowstorms & Snowplows',
          tutor: 'High beams bounce right back off fog and snow—always switch to low beams.',
          body: 'In fog or heavy falling snow, use low-beam headlights so you can see and be seen without blinding glare. Give working snowplows plenty of room, and never pass a snowplow on the right or drive blindly into its snow cloud.'
        },
        {
          id: 'winter_10',
          type: 'checkpoint',
          heading: 'Quick Check: Skid & Visibility',
          topic: 'winter',
          questionTag: 'skid',
          tutor: 'Final check for Winter Driving!',
          fallbackQuestion: {
            q: 'Which headlights should you use when driving in dense fog or heavy falling snow?',
            options: ['High beams', 'Low beams', 'Parking lights only'],
            answer: 1,
            explanation: 'Use low beams in fog or heavy snow because high beams reflect off moisture and reduce visibility.'
          },
          reExplain: 'Low beams angle downward onto the road; high beams bounce straight back into your eyes.',
          variantPrompt: {
            q: 'Follow-up check: How should you brake in an emergency if your car has ABS?',
            options: ['Pump the brake pedal rapidly', 'Press and hold the brake pedal firmly while steering'],
            answer: 1,
            explanation: 'With ABS, apply firm, continuous pressure and steer.'
          }
        }
      ]
    }
  };
})();
