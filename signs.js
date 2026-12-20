(function (global) {
  'use strict';

  var C7 = (global.C7 = global.C7 || {});

  function escapeAttr(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function wrapSvg(label, inner, opts) {
    var cls = opts && opts.className ? ' class="' + escapeAttr(opts.className) + '"' : '';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="' +
      escapeAttr(label) +
      '"' +
      cls +
      '>' +
      inner +
      '</svg>'
    );
  }

  function diamond(fill, inner) {
    return (
      '<g transform="rotate(45 60 60)">' +
      '<rect x="20" y="20" width="80" height="80" rx="7" fill="' +
      fill +
      '" stroke="#111111" stroke-width="3.5"/>' +
      '<rect x="24.5" y="24.5" width="71" height="71" rx="4.5" fill="none" stroke="#111111" stroke-width="1.5"/>' +
      '</g>' +
      inner
    );
  }

  function regulatoryRect(inner) {
    return (
      '<rect x="21" y="10" width="78" height="100" rx="7" fill="#ffffff" stroke="#111111" stroke-width="3"/>' +
      '<rect x="25" y="14" width="70" height="92" rx="4.5" fill="none" stroke="#111111" stroke-width="1.5"/>' +
      inner
    );
  }

  function prohibitionRing() {
    return (
      '<circle cx="60" cy="60" r="31" fill="none" stroke="#d92027" stroke-width="8"/>' +
      '<line x1="38" y1="38" x2="82" y2="82" stroke="#d92027" stroke-width="7.5" stroke-linecap="round"/>'
    );
  }

  var RENDERERS = {
    stop: function () {
      var pts = '38,10 82,10 110,38 110,82 82,110 38,110 10,82 10,38';
      var innerPts = '40,14.5 80,14.5 105.5,40 105.5,80 80,105.5 40,105.5 14.5,80 14.5,40';
      return {
        label: 'Stop sign',
        svg:
          '<polygon points="' + pts + '" fill="#d92027" stroke="#ffffff" stroke-width="2.5"/>' +
          '<polygon points="' + innerPts + '" fill="none" stroke="#ffffff" stroke-width="2.5"/>' +
          '<text x="60" y="69" text-anchor="middle" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="25" font-weight="800" letter-spacing="1.2">STOP</text>'
      };
    },

    yield: function () {
      return {
        label: 'Yield sign',
        svg:
          '<polygon points="10,18 110,18 60,106" fill="#d92027" stroke="#d92027" stroke-width="6" stroke-linejoin="round"/>' +
          '<polygon points="22,25 98,25 60,92" fill="#ffffff" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>' +
          '<text x="60" y="45" text-anchor="middle" fill="#d92027" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="13.5" font-weight="800" letter-spacing="0.5">YIELD</text>'
      };
    },

    do_not_enter: function () {
      return {
        label: 'Do Not Enter sign',
        svg:
          '<rect x="14" y="14" width="92" height="92" rx="8" fill="#ffffff" stroke="#111111" stroke-width="2.5"/>' +
          '<circle cx="60" cy="60" r="36" fill="#d92027"/>' +
          '<rect x="33" y="52.5" width="54" height="15" rx="2" fill="#ffffff"/>'
      };
    },

    no_u_turn: function () {
      var arrow =
        '<path d="M46 84 V48 A14 14 0 0 1 74 48 V70" fill="none" stroke="#111111" stroke-width="7.5" stroke-linecap="round"/>' +
        '<polygon points="74,80 65,66 83,66" fill="#111111"/>';
      return {
        label: 'No U-Turn sign',
        svg:
          '<rect x="14" y="14" width="92" height="92" rx="8" fill="#ffffff" stroke="#111111" stroke-width="2.5"/>' +
          arrow +
          prohibitionRing()
      };
    },

    no_parking: function () {
      return {
        label: 'No Parking sign',
        svg:
          '<rect x="14" y="14" width="92" height="92" rx="8" fill="#ffffff" stroke="#111111" stroke-width="2.5"/>' +
          '<text x="60" y="76" text-anchor="middle" fill="#111111" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="48" font-weight="800">P</text>' +
          prohibitionRing()
      };
    },

    no_stopping: function () {
      return {
        label: 'No Stopping sign',
        svg:
          '<rect x="14" y="14" width="92" height="92" rx="8" fill="#ffffff" stroke="#111111" stroke-width="2.5"/>' +
          '<polygon points="51,39 69,39 81,51 81,69 69,81 51,81 39,69 39,51" fill="#111111"/>' +
          prohibitionRing()
      };
    },

    school_zone: function () {
      var pentagon =
        '<polygon points="60,11 106,44 92,107 28,107 14,44" fill="#d4f01c" stroke="#111111" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="60,16 101,46 88.5,102.5 31.5,102.5 19,46" fill="none" stroke="#111111" stroke-width="1.5" stroke-linejoin="round"/>';
      var figures =
        '<circle cx="48" cy="44" r="6" fill="#111111"/>' +
        '<path d="M48 51 L43 72 L38 92 M48 51 L53 72 L57 92 M48 56 L36 66 M48 56 L58 64" stroke="#111111" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '<circle cx="72" cy="50" r="5" fill="#111111"/>' +
        '<path d="M72 56 L68 74 L64 92 M72 56 L77 74 L81 92 M72 60 L62 67 M72 60 L82 67" stroke="#111111" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
      return {
        label: 'School Zone sign',
        svg: pentagon + figures
      };
    },

    playground_zone: function () {
      var child =
        '<circle cx="64" cy="39" r="5.5" fill="#111111"/>' +
        '<path d="M62 46 L58 64 L49 82 M58 64 L70 74 L74 87 M61 50 L48 56 M61 50 L74 56" stroke="#111111" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '<circle cx="44" cy="72" r="4.5" fill="#111111"/>';
      return {
        label: 'Playground Zone sign',
        svg: diamond('#ffcc00', child)
      };
    },

    railway_crossbuck: function () {
      return {
        label: 'Railway Crossing sign',
        svg:
          '<g transform="rotate(45 60 60)">' +
          '<rect x="10" y="49" width="100" height="22" rx="3" fill="#ffffff" stroke="#d92027" stroke-width="3.5"/>' +
          '<rect x="49" y="10" width="22" height="100" rx="3" fill="#ffffff" stroke="#d92027" stroke-width="3.5"/>' +
          '<rect x="12" y="51" width="96" height="18" rx="2" fill="#ffffff"/>' +
          '<rect x="51" y="12" width="18" height="96" rx="2" fill="#ffffff"/>' +
          '<text x="60" y="64" text-anchor="middle" fill="#111111" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="800" letter-spacing="0.4">RAILWAY</text>' +
          '</g>'
      };
    },

    traffic_signal_ahead: function () {
      var light =
        '<rect x="48" y="31" width="24" height="58" rx="6" fill="#111111"/>' +
        '<circle cx="60" cy="42" r="6.5" fill="#d92027"/>' +
        '<circle cx="60" cy="60" r="6.5" fill="#ffcc00"/>' +
        '<circle cx="60" cy="78" r="6.5" fill="#1ea84c"/>';
      return {
        label: 'Traffic Signal Ahead sign',
        svg: diamond('#ffcc00', light)
      };
    },

    merge: function () {
      var symbol =
        '<line x1="51" y1="88" x2="51" y2="38" stroke="#111111" stroke-width="6.5" stroke-linecap="round"/>' +
        '<polygon points="51,26 42,41 60,41" fill="#111111"/>' +
        '<path d="M77 82 Q66 64 52 52" fill="none" stroke="#111111" stroke-width="6" stroke-linecap="round"/>';
      return {
        label: 'Merge sign',
        svg: diamond('#ffcc00', symbol)
      };
    },

    two_way_traffic: function () {
      var arrows =
        '<line x1="47" y1="36" x2="47" y2="76" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>' +
        '<polygon points="47,87 39,73 55,73" fill="#111111"/>' +
        '<line x1="73" y1="84" x2="73" y2="44" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>' +
        '<polygon points="73,33 65,47 81,47" fill="#111111"/>';
      return {
        label: 'Two-Way Traffic sign',
        svg: diamond('#ffcc00', arrows)
      };
    },

    divided_highway_begins: function () {
      var sym =
        '<path d="M53 33 H67 L65 56 Q60 61 55 56 Z" fill="#111111"/>' +
        '<path d="M44 38 V56 Q44 64 49 69 V84" fill="none" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>' +
        '<polygon points="49,91 43,80 55,80" fill="#111111"/>' +
        '<path d="M71 86 V69 Q76 64 76 56 V44" fill="none" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>' +
        '<polygon points="76,34 70,45 82,45" fill="#111111"/>';
      return {
        label: 'Divided Highway Begins sign',
        svg: diamond('#ffcc00', sym)
      };
    },

    divided_highway_ends: function () {
      var sym =
        '<path d="M53 87 H67 L65 64 Q60 59 55 64 Z" fill="#111111"/>' +
        '<path d="M49 34 V51 Q44 56 44 64 V79" fill="none" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>' +
        '<polygon points="44,88 38,77 50,77" fill="#111111"/>' +
        '<path d="M76 84 V64 Q76 56 71 51 V41" fill="none" stroke="#111111" stroke-width="4.5" stroke-linecap="round"/>' +
        '<polygon points="71,32 65,43 77,43" fill="#111111"/>';
      return {
        label: 'Divided Highway Ends sign',
        svg: diamond('#ffcc00', sym)
      };
    },

    slippery_road: function () {
      var sym =
        '<rect x="44" y="34" width="32" height="14" rx="4" fill="#111111"/>' +
        '<polygon points="49,35 53,27 67,27 71,35" fill="#111111"/>' +
        '<circle cx="50" cy="49" r="3.5" fill="#111111"/>' +
        '<circle cx="70" cy="49" r="3.5" fill="#111111"/>' +
        '<path d="M46 56 Q56 62 46 69 Q38 76 48 84" fill="none" stroke="#111111" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M68 56 Q78 62 68 69 Q60 76 70 84" fill="none" stroke="#111111" stroke-width="4" stroke-linecap="round"/>';
      return {
        label: 'Slippery Road When Wet sign',
        svg: diamond('#ffcc00', sym)
      };
    },

    pedestrian_crossing: function () {
      var sym =
        '<circle cx="60" cy="36" r="5.5" fill="#111111"/>' +
        '<path d="M60 43 L56 60 L47 78 M56 60 L69 78 M59 48 L47 56 M59 48 L71 55" stroke="#111111" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '<line x1="36" y1="84" x2="84" y2="84" stroke="#111111" stroke-width="3" stroke-dasharray="6 4"/>';
      return {
        label: 'Pedestrian Crossing sign',
        svg: diamond('#ffcc00', sym)
      };
    },

    speed_limit: function (opts) {
      var val = (opts && (opts.value != null ? opts.value : opts.speed)) || 50;
      return {
        label: 'Maximum Speed ' + val + ' km/h sign',
        svg: regulatoryRect(
          '<text x="60" y="37" text-anchor="middle" fill="#111111" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="11.5" font-weight="800" letter-spacing="0.4">MAXIMUM</text>' +
          '<text x="60" y="81" text-anchor="middle" fill="#111111" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="' +
          (String(val).length >= 3 ? '33' : '39') +
          '" font-weight="800">' +
          escapeAttr(val) +
          '</text>' +
          '<text x="60" y="97" text-anchor="middle" fill="#111111" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="10" font-weight="700">km/h</text>'
        )
      };
    },

    curve_advisory: function (opts) {
      var spd = (opts && (opts.speed != null ? opts.speed : opts.value)) || 40;
      var inner =
        '<g transform="translate(0,-10)">' +
        '<g transform="rotate(45 60 56)">' +
        '<rect x="27" y="23" width="66" height="66" rx="6" fill="#ffcc00" stroke="#111111" stroke-width="3"/>' +
        '</g>' +
        '<path d="M51 78 V60 Q51 47 64 42 L68 41" fill="none" stroke="#111111" stroke-width="6.5" stroke-linecap="round"/>' +
        '<polygon points="78,38 64,34 67,48" fill="#111111"/>' +
        '</g>' +
        '<rect x="33" y="86" width="54" height="26" rx="4" fill="#ffcc00" stroke="#111111" stroke-width="2.5"/>' +
        '<text x="60" y="103.5" text-anchor="middle" fill="#111111" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="14" font-weight="800">' +
        escapeAttr(spd) +
        ' km/h</text>';
      return {
        label: 'Curve Advisory Speed ' + spd + ' km/h sign',
        svg: inner
      };
    },

    chevrons: function () {
      return {
        label: 'Sharp Curve Chevron sign',
        svg:
          '<rect x="18" y="24" width="84" height="72" rx="6" fill="#ffcc00" stroke="#111111" stroke-width="3.5"/>' +
          '<rect x="22" y="28" width="76" height="64" rx="4" fill="none" stroke="#111111" stroke-width="1.5"/>' +
          '<polyline points="42,37 64,60 42,83" fill="none" stroke="#111111" stroke-width="10" stroke-linecap="square" stroke-linejoin="miter"/>' +
          '<polyline points="66,37 86,60 66,83" fill="none" stroke="#111111" stroke-width="10" stroke-linecap="square" stroke-linejoin="miter"/>'
      };
    },

    construction_zone: function () {
      var worker =
        '<circle cx="63" cy="37" r="5" fill="#111111"/>' +
        '<path d="M58 43 L52 62 L46 82 M56 60 L67 82 M57 47 L43 57 L36 69" stroke="#111111" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '<line x1="34" y1="71" x2="54" y2="57" stroke="#111111" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M64 82 Q73 67 82 82 Z" fill="#111111"/>';
      return {
        label: 'Construction Zone Ahead sign',
        svg: diamond('#ff7300', worker)
      };
    },

    keep_right: function () {
      return {
        label: 'Keep Right sign',
        svg: regulatoryRect(
          '<path d="M40 32 H54 L51 64 Q47 70 43 64 Z" fill="#111111"/>' +
          '<path d="M46 88 V76 Q46 66 64 56 L72 52" fill="none" stroke="#111111" stroke-width="6.5" stroke-linecap="round"/>' +
          '<polygon points="81,46 65,46 74,59" fill="#111111"/>'
        )
      };
    },

    one_way: function () {
      return {
        label: 'One Way sign',
        svg:
          '<rect x="8" y="37" width="104" height="46" rx="6" fill="#111111" stroke="#ffffff" stroke-width="2"/>' +
          '<polygon points="20,52 72,52 72,43 102,60 72,77 72,68 20,68" fill="#ffffff"/>' +
          '<text x="48" y="63.5" text-anchor="middle" fill="#111111" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="10.5" font-weight="800" letter-spacing="0.4">ONE WAY</text>'
      };
    },

    roundabout: function () {
      var ring =
        '<path d="M60 36 A24 24 0 0 1 82 52" fill="none" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>' +
        '<polygon points="85,59 75,51 87,47" fill="#111111"/>' +
        '<path d="M81 71 A24 24 0 0 1 45 79" fill="none" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>' +
        '<polygon points="39,74 51,75 43,85" fill="#111111"/>' +
        '<path d="M37 66 A24 24 0 0 1 49 38" fill="none" stroke="#111111" stroke-width="5.5" stroke-linecap="round"/>' +
        '<polygon points="56,35 45,33 50,44" fill="#111111"/>';
      return {
        label: 'Roundabout Ahead sign',
        svg: diamond('#ffcc00', ring)
      };
    },

    school_bus_stop: function () {
      var bus =
        '<rect x="38" y="45" width="44" height="26" rx="4" fill="#111111"/>' +
        '<rect x="43" y="50" width="9" height="8" rx="1" fill="#ffcc00"/>' +
        '<rect x="55" y="50" width="9" height="8" rx="1" fill="#ffcc00"/>' +
        '<rect x="67" y="50" width="10" height="8" rx="1" fill="#ffcc00"/>' +
        '<circle cx="48" cy="73" r="4.5" fill="#111111"/>' +
        '<circle cx="72" cy="73" r="4.5" fill="#111111"/>' +
        '<circle cx="46" cy="41" r="2.8" fill="#d92027"/>' +
        '<circle cx="74" cy="41" r="2.8" fill="#d92027"/>';
      return {
        label: 'School Bus Stop Ahead sign',
        svg: diamond('#ffcc00', bus)
      };
    }
  };

  function render(keyOrObj, opts) {
    var key = keyOrObj;
    var mergedOpts = opts || {};
    if (keyOrObj && typeof keyOrObj === 'object') {
      key = keyOrObj.key;
      mergedOpts = Object.assign({}, keyOrObj, opts || {});
    }
    var fn = RENDERERS[key];
    if (!fn) {
      return wrapSvg(
        'Unknown road sign',
        '<rect x="16" y="16" width="88" height="88" rx="10" fill="#e5e5ea" stroke="#8e8e93" stroke-width="2.5"/>' +
        '<text x="60" y="68" text-anchor="middle" fill="#636366" font-family="-apple-system, sans-serif" font-size="28" font-weight="700">?</text>',
        mergedOpts
      );
    }
    var res = fn(mergedOpts);
    return wrapSvg(res.label, res.svg, mergedOpts);
  }

  var CATALOG = [
    { key: 'stop', name: 'Stop', category: 'Regulatory', meaning: 'Come to a complete stop before the stop line, crosswalk, or intersection; yield to all traffic and pedestrians.', opts: {} },
    { key: 'yield', name: 'Yield', category: 'Regulatory', meaning: 'Slow down and give right of way to traffic and pedestrians in or approaching the intersection.', opts: {} },
    { key: 'do_not_enter', name: 'Do Not Enter', category: 'Regulatory', meaning: 'Do not enter this roadway or ramp; traffic is moving toward you.', opts: {} },
    { key: 'no_u_turn', name: 'No U-Turn', category: 'Regulatory', meaning: 'U-turns are prohibited at this location.', opts: {} },
    { key: 'no_parking', name: 'No Parking', category: 'Regulatory', meaning: 'Do not park your vehicle here (briefly stopping to load/unload passengers may be allowed unless No Stopping).', opts: {} },
    { key: 'no_stopping', name: 'No Stopping', category: 'Regulatory', meaning: 'Do not stop your vehicle at any time, even momentarily, except to obey traffic controls.', opts: {} },
    { key: 'speed_limit', name: 'Maximum Speed (50 km/h)', category: 'Regulatory', meaning: 'Maximum legal speed in ideal conditions (50 km/h default urban limit unless otherwise posted).', opts: { value: 50 } },
    { key: 'keep_right', name: 'Keep Right', category: 'Regulatory', meaning: 'Keep to the right of the traffic island or median.', opts: {} },
    { key: 'one_way', name: 'One Way', category: 'Regulatory', meaning: 'Traffic flows only in the direction of the arrow.', opts: {} },
    { key: 'school_zone', name: 'School Zone', category: 'School & Playground', meaning: '30 km/h speed limit on school days during posted hours (8:00-9:30 a.m., 11:30 a.m.-1:30 p.m., 3:00-4:30 p.m. unless posted otherwise).', opts: {} },
    { key: 'playground_zone', name: 'Playground Zone', category: 'School & Playground', meaning: '30 km/h speed limit every day from 8:30 a.m. until 1 hour after sunset.', opts: {} },
    { key: 'school_bus_stop', name: 'School Bus Stop Ahead', category: 'School & Playground', meaning: 'Watch for a stopped school bus; prepare to stop at least 20 m away when its red lights flash.', opts: {} },
    { key: 'railway_crossbuck', name: 'Railway Crossing', category: 'Warning', meaning: 'Railway tracks cross the road. Look, listen, and stop 5 m to 15 m from the nearest rail if a train approaches.', opts: {} },
    { key: 'traffic_signal_ahead', name: 'Traffic Signal Ahead', category: 'Warning', meaning: 'Traffic lights are ahead; be prepared to stop.', opts: {} },
    { key: 'merge', name: 'Merge', category: 'Warning', meaning: 'Two roadways join ahead. Adjust speed and space to blend smoothly.', opts: {} },
    { key: 'two_way_traffic', name: 'Two-Way Traffic', category: 'Warning', meaning: 'The roadway ahead carries traffic moving in both directions.', opts: {} },
    { key: 'divided_highway_begins', name: 'Divided Highway Begins', category: 'Warning', meaning: 'A median begins ahead separating opposing lanes of traffic. Keep right.', opts: {} },
    { key: 'divided_highway_ends', name: 'Divided Highway Ends', category: 'Warning', meaning: 'The divided highway ends ahead; prepare for undivided two-way traffic.', opts: {} },
    { key: 'slippery_road', name: 'Slippery When Wet', category: 'Warning', meaning: 'Road surface may be slick when wet or icy. Slow down and avoid sudden braking.', opts: {} },
    { key: 'pedestrian_crossing', name: 'Pedestrian Crossing', category: 'Warning', meaning: 'Crosswalk ahead. Yield to pedestrians entering or crossing the roadway.', opts: {} },
    { key: 'curve_advisory', name: 'Curve Advisory (40 km/h)', category: 'Warning', meaning: 'Sharp curve ahead with a recommended maximum safe speed of 40 km/h.', opts: { speed: 40 } },
    { key: 'chevrons', name: 'Sharp Curve Chevron', category: 'Warning', meaning: 'Marks a sharp change in road alignment; follow the direction of the chevrons.', opts: {} },
    { key: 'roundabout', name: 'Roundabout Ahead', category: 'Warning', meaning: 'Circular intersection ahead. Slow down, yield to traffic in the circle, and travel counter-clockwise.', opts: {} },
    { key: 'construction_zone', name: 'Construction Zone', category: 'Construction & Info', meaning: 'Road work ahead. Obey temporary signs and flaggers; speeding fines double when workers are present.', opts: {} }
  ];

  C7.Signs = {
    render: render,
    CATALOG: CATALOG,
    keys: Object.keys(RENDERERS)
  };
})(typeof window !== 'undefined' ? window : globalThis);
