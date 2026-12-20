(function (global) {
  'use strict';

  var C7 = (global.C7 = global.C7 || {});

  var STORAGE_KEY = 'c7state_v1';
  var SCHEMA_VERSION = 1;
  var DAY_MS = 24 * 60 * 60 * 1000;
  var DEFAULT_TOPIC_IDS = [
    'signs',
    'speed',
    'row',
    'lanes',
    'parking',
    'gdl',
    'safety',
    'sharing',
    'winter'
  ];

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function defaultState() {
    return {
      v: SCHEMA_VERSION,
      onboarded: false,
      profile: {
        level: 'new',
        testDate: null,
        dailyMinutes: 10,
        selfRatings: {},
        planTopicOrder: []
      },
      answers: {},
      topics: {},
      exams: [],
      practice: [],
      classes: [],
      days: {},
      flags: [],
      bookmarks: [],
      milestones: [],
      streakFreeze: { available: 1, usedDates: [] },
      questionReports: [],
      activeSession: null,
      customPresets: [],
      settings: {
        theme: 'auto',
        sound: true,
        haptics: true,
        textSize: 'm',
        dailyGoal: 15,
        zenMode: false,
        autoAdvance: false,
        readAloudSpeed: 1
      }
    };
  }

  function isPlainObject(val) {
    return val !== null && typeof val === 'object' && !Array.isArray(val);
  }

  function migrate(raw) {
    var base = defaultState();
    if (!isPlainObject(raw)) {
      return base;
    }

    var out = deepClone(base);
    out.v = SCHEMA_VERSION;
    out.onboarded = Boolean(raw.onboarded);

    if (isPlainObject(raw.profile)) {
      out.profile = Object.assign({}, base.profile, raw.profile);
      if (!isPlainObject(out.profile.selfRatings)) out.profile.selfRatings = {};
      if (!Array.isArray(out.profile.planTopicOrder)) out.profile.planTopicOrder = [];
    }

    if (isPlainObject(raw.answers)) out.answers = deepClone(raw.answers);
    if (isPlainObject(raw.topics)) out.topics = deepClone(raw.topics);
    if (Array.isArray(raw.exams)) out.exams = deepClone(raw.exams);
    if (Array.isArray(raw.practice)) out.practice = deepClone(raw.practice);
    if (Array.isArray(raw.classes)) out.classes = deepClone(raw.classes);
    if (isPlainObject(raw.days)) out.days = deepClone(raw.days);
    if (Array.isArray(raw.flags)) out.flags = raw.flags.slice();
    if (Array.isArray(raw.bookmarks)) out.bookmarks = raw.bookmarks.slice();
    if (Array.isArray(raw.milestones)) out.milestones = deepClone(raw.milestones);
    if (isPlainObject(raw.streakFreeze)) {
      out.streakFreeze = {
        available: typeof raw.streakFreeze.available === 'number' ? raw.streakFreeze.available : 1,
        usedDates: Array.isArray(raw.streakFreeze.usedDates) ? raw.streakFreeze.usedDates.slice() : []
      };
    }
    if (Array.isArray(raw.questionReports)) out.questionReports = deepClone(raw.questionReports);
    if (isPlainObject(raw.activeSession)) out.activeSession = deepClone(raw.activeSession);
    if (Array.isArray(raw.customPresets)) out.customPresets = deepClone(raw.customPresets);

    if (isPlainObject(raw.settings)) {
      out.settings = Object.assign({}, base.settings, raw.settings);
    }

    return out;
  }

  var _state = null;

  function getStorage() {
    try {
      if (typeof global.localStorage !== 'undefined') {
        return global.localStorage;
      }
    } catch (e) {}
    return null;
  }

  function load() {
    var ls = getStorage();
    if (!ls) {
      _state = defaultState();
      return _state;
    }
    try {
      var raw = ls.getItem(STORAGE_KEY);
      if (!raw) {
        _state = defaultState();
        return _state;
      }
      _state = migrate(JSON.parse(raw));
    } catch (e) {
      _state = defaultState();
    }
    return _state;
  }

  function save(nextState) {
    if (nextState) {
      _state = migrate(nextState);
    } else if (!_state) {
      _state = defaultState();
    }
    var ls = getStorage();
    if (ls) {
      try {
        ls.setItem(STORAGE_KEY, JSON.stringify(_state));
      } catch (e) {}
    }
    return _state;
  }

  function get() {
    if (!_state) {
      load();
    }
    return _state;
  }

  function set(partial) {
    var cur = get();
    if (isPlainObject(partial)) {
      Object.keys(partial).forEach(function (k) {
        if (isPlainObject(partial[k]) && isPlainObject(cur[k]) && k !== 'activeSession') {
          cur[k] = Object.assign({}, cur[k], partial[k]);
        } else {
          cur[k] = partial[k];
        }
      });
    }
    return save(cur);
  }

  function reset() {
    _state = defaultState();
    return save(_state);
  }

  function dateKey(ts) {
    var d = ts ? new Date(ts) : new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function parseDateKey(key) {
    var parts = String(key).split('-');
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])).getTime();
  }

  function getTopicsList() {
    if (Array.isArray(C7.TOPICS) && C7.TOPICS.length) {
      return C7.TOPICS;
    }
    return DEFAULT_TOPIC_IDS.map(function (id) {
      return { id: id, name: id, shortName: id };
    });
  }

  function getQuestionsList() {
    return Array.isArray(C7.Questions) ? C7.Questions : [];
  }

  function getEffectiveCorrect(entry) {
    if (!entry) return 0;
    if (typeof entry.knewIts === 'number' || typeof entry.guesses === 'number') {
      return (entry.knewIts || 0) + 0.5 * (entry.guesses || 0);
    }
    return entry.correct || 0;
  }

  function getQuestionReliability(qId) {
    var st = get();
    var entry = st.answers[qId];
    if (!entry || !entry.seen) {
      return 0.5;
    }
    var effectiveCorrect = getEffectiveCorrect(entry);
    return (effectiveCorrect + 1) / (entry.seen + 2);
  }

  function getTopicMastery(topicId, nowMs) {
    var questions = getQuestionsList().filter(function (q) {
      return q.topic === topicId;
    });
    if (!questions.length) return 0;

    var st = get();
    var now = nowMs || Date.now();
    var sevenDaysAgo = now - 7 * DAY_MS;
    var weightedSum = 0;
    var weightTotal = 0;

    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var entry = st.answers[q.id];
      var r = getQuestionReliability(q.id);
      var w = entry && entry.lastSeen && entry.lastSeen >= sevenDaysAgo ? 2 : 1;
      weightedSum += w * r;
      weightTotal += w;
    }

    return weightTotal > 0 ? Math.round((weightedSum / weightTotal) * 100) : 0;
  }

  function getTopicTrend(topicId, nowMs) {
    var questions = getQuestionsList().filter(function (q) {
      return q.topic === topicId;
    });
    if (!questions.length) return 'flat';

    var st = get();
    var now = nowMs || Date.now();
    var t7 = now - 7 * DAY_MS;
    var t14 = now - 14 * DAY_MS;

    var recentEff = 0;
    var recentCount = 0;
    var priorEff = 0;
    var priorCount = 0;

    for (var i = 0; i < questions.length; i++) {
      var entry = st.answers[questions[i].id];
      if (!entry || !Array.isArray(entry.history)) continue;
      for (var j = 0; j < entry.history.length; j++) {
        var h = entry.history[j];
        var val = h.ok ? (h.guess ? 0.5 : 1) : 0;
        if (h.ts >= t7 && h.ts <= now) {
          recentEff += val;
          recentCount += 1;
        } else if (h.ts >= t14 && h.ts < t7) {
          priorEff += val;
          priorCount += 1;
        }
      }
    }

    if (recentCount === 0 || priorCount === 0) {
      return 'flat';
    }

    var recentScore = ((recentEff + 1) / (recentCount + 2)) * 100;
    var priorScore = ((priorEff + 1) / (priorCount + 2)) * 100;
    var diff = recentScore - priorScore;

    if (diff >= 2) return 'up';
    if (diff <= -2) return 'down';
    return 'flat';
  }

  function getReadiness() {
    var st = get();
    var topics = getTopicsList();
    var questions = getQuestionsList();

    var masterySum = 0;
    var weakest = null;

    for (var i = 0; i < topics.length; i++) {
      var t = topics[i];
      var m = getTopicMastery(t.id);
      masterySum += m;
      if (!weakest || m < weakest.mastery) {
        weakest = {
          id: t.id,
          name: t.name || t.id,
          shortName: t.shortName || t.name || t.id,
          mastery: m
        };
      }
    }

    var avgMastery = topics.length ? masterySum / topics.length : 0;

    var seenCount = 0;
    for (var j = 0; j < questions.length; j++) {
      var a = st.answers[questions[j].id];
      if (a && a.seen > 0) seenCount += 1;
    }

    var totalQuestions = questions.length;
    var coverage = totalQuestions > 0 ? Math.min(1, seenCount / (0.9 * totalQuestions)) * 100 : 0;

    var last3 = (st.exams || []).slice(-3);
    var examScore = 0;
    if (last3.length > 0) {
      for (var k = 0; k < last3.length; k++) {
        var s = Number(last3[k].score || 0);
        if (s > examScore) examScore = s;
      }
    }

    var score = Math.round(0.40 * avgMastery + 0.25 * coverage + 0.35 * examScore);

    var verdict = 'Just getting started';
    if (score >= 85 && examScore >= 83) {
      verdict = 'Ready for your Class 7 test';
    } else if (score >= 70) {
      verdict = 'Getting close — polish weak spots';
    } else if (score >= 45) {
      verdict = 'Building momentum';
    }

    return {
      score: score,
      avgMastery: Math.round(avgMastery),
      coverage: Math.round(coverage),
      examScore: Math.round(examScore),
      verdict: verdict,
      weakestTopic: weakest
    };
  }

  function getPlanTopicOrder(selfRatings, level) {
    var ratings = selfRatings || {};
    var topics = getTopicsList();
    var baseOrder = DEFAULT_TOPIC_IDS;

    return topics
      .map(function (t) {
        var r = typeof ratings[t.id] === 'number' ? ratings[t.id] : 3;
        var tieIdx = baseOrder.indexOf(t.id);
        if (tieIdx === -1) tieIdx = 99;
        if (level === 'experienced' && (t.id === 'gdl' || t.id === 'winter' || t.id === 'speed')) {
          tieIdx -= 0.5;
        }
        return { id: t.id, rating: r, tie: tieIdx };
      })
      .sort(function (a, b) {
        if (a.rating !== b.rating) return a.rating - b.rating;
        return a.tie - b.tie;
      })
      .map(function (item) {
        return item.id;
      });
  }

  function buildSmartQueue(questions, count, recentMissTopics) {
    var list = Array.isArray(questions) ? questions.slice() : getQuestionsList().slice();
    var st = get();
    var missSet = {};
    if (Array.isArray(recentMissTopics)) {
      recentMissTopics.forEach(function (t) {
        missSet[t] = true;
      });
    } else if (isPlainObject(recentMissTopics)) {
      Object.keys(recentMissTopics).forEach(function (t) {
        if (recentMissTopics[t] > 0) missSet[t] = true;
      });
    }

    var flagSet = {};
    (st.flags || []).forEach(function (id) {
      flagSet[id] = true;
    });

    var topicMasteryCache = {};
    function topicMastery(tid) {
      if (topicMasteryCache[tid] == null) {
        topicMasteryCache[tid] = getTopicMastery(tid);
      }
      return topicMasteryCache[tid];
    }

    var scored = list.map(function (q, idx) {
      var ans = st.answers[q.id];
      var isFlagged = Boolean(flagSet[q.id]);
      var hasMistake = Boolean(ans && (ans.lastResult === false || ans.seen > ans.correct));
      var isGuessedOnly = Boolean(ans && ans.guesses > 0 && (ans.knewIts || 0) === 0);
      var isUnseen = !ans || !ans.seen;
      var tm = topicMastery(q.topic);
      var r = getQuestionReliability(q.id);

      // Lower bucket = higher priority
      var bucket = 3;
      if (hasMistake || isFlagged || isGuessedOnly) {
        bucket = 0;
      } else if (missSet[q.topic] || tm < 65) {
        bucket = 1;
      } else if (isUnseen) {
        bucket = 2;
      }

      var subScore = tm * 0.01 + r + (missSet[q.topic] ? -0.5 : 0);
      return { q: q, bucket: bucket, subScore: subScore, idx: idx };
    });

    scored.sort(function (a, b) {
      if (a.bucket !== b.bucket) return a.bucket - b.bucket;
      if (a.subScore !== b.subScore) return a.subScore - b.subScore;
      return a.idx - b.idx;
    });

    var result = scored.map(function (s) {
      return s.q;
    });
    if (typeof count === 'number' && count >= 0) {
      return result.slice(0, count);
    }
    return result;
  }

  function resortSmartQueue(remaining, consecutiveTopicMisses) {
    if (!Array.isArray(remaining) || !remaining.length) return [];
    var hotTopics = {};
    if (typeof consecutiveTopicMisses === 'string') {
      hotTopics[consecutiveTopicMisses] = true;
    } else if (Array.isArray(consecutiveTopicMisses)) {
      consecutiveTopicMisses.forEach(function (t) {
        hotTopics[t] = true;
      });
    } else if (isPlainObject(consecutiveTopicMisses)) {
      Object.keys(consecutiveTopicMisses).forEach(function (t) {
        if (consecutiveTopicMisses[t] >= 2) {
          hotTopics[t] = true;
        }
      });
    }

    var hotKeys = Object.keys(hotTopics);
    if (!hotKeys.length) return remaining.slice();

    var front = [];
    var rest = [];
    for (var i = 0; i < remaining.length; i++) {
      var q = remaining[i];
      if (hotTopics[q.topic]) {
        front.push(q);
      } else {
        rest.push(q);
      }
    }
    return front.concat(rest);
  }

  var MILESTONE_DEFS = [
    { id: 'first_answer', title: 'First Question', desc: 'Answered your first Class 7 question.' },
    { id: 'ten_answered', title: 'Warming Up', desc: 'Answered 10 questions.' },
    { id: 'fifty_answered', title: 'Road Scholar', desc: 'Answered 50 questions.' },
    { id: 'hundred_answered', title: 'Century Club', desc: 'Answered 100 questions.' },
    { id: 'first_exam_pass', title: 'Test Ready', desc: 'Scored 83% or higher on a Mock Exam.' },
    { id: 'streak_3', title: '3-Day Streak', desc: 'Practiced 3 days in a row.' },
    { id: 'streak_7', title: '7-Day Streak', desc: 'Practiced 7 days in a row.' }
  ];

  function hasMilestone(st, id) {
    return (st.milestones || []).some(function (m) {
      return (typeof m === 'string' ? m : m.id) === id;
    });
  }

  function unlockMilestone(st, id, now) {
    if (hasMilestone(st, id)) return null;
    var def = MILESTONE_DEFS.find(function (d) {
      return d.id === id;
    });
    if (!def) return null;
    var item = {
      id: def.id,
      title: def.title,
      desc: def.desc,
      unlockedAt: now
    };
    st.milestones.push(item);
    return item;
  }

  function checkMilestones(st, now) {
    var newly = [];
    var totalAnswered = Object.keys(st.answers).reduce(function (sum, k) {
      return sum + (st.answers[k].seen || 0);
    }, 0);

    if (totalAnswered >= 1) {
      var m1 = unlockMilestone(st, 'first_answer', now);
      if (m1) newly.push(m1);
    }
    if (totalAnswered >= 10) {
      var m10 = unlockMilestone(st, 'ten_answered', now);
      if (m10) newly.push(m10);
    }
    if (totalAnswered >= 50) {
      var m50 = unlockMilestone(st, 'fifty_answered', now);
      if (m50) newly.push(m50);
    }
    if (totalAnswered >= 100) {
      var m100 = unlockMilestone(st, 'hundred_answered', now);
      if (m100) newly.push(m100);
    }
    if ((st.exams || []).some(function (e) { return (e.score || 0) >= 83; })) {
      var me = unlockMilestone(st, 'first_exam_pass', now);
      if (me) newly.push(me);
    }

    var streak = computeStreakStatsFromState(st, now);
    if (streak.current >= 3) {
      var ms3 = unlockMilestone(st, 'streak_3', now);
      if (ms3) newly.push(ms3);
    }
    if (streak.current >= 7) {
      var ms7 = unlockMilestone(st, 'streak_7', now);
      if (ms7) {
        newly.push(ms7);
        if (st.streakFreeze.available < 2) {
          st.streakFreeze.available += 1;
        }
      }
    }
    return newly;
  }

  function recordAnswer(qId, isCorrect, meta) {
    var st = get();
    var m = meta || {};
    var now = m.now || Date.now();
    var dk = dateKey(now);

    var snapshot = {
      qId: qId,
      dayKey: dk,
      answerEntry: st.answers[qId] ? deepClone(st.answers[qId]) : null,
      dayEntry: st.days[dk] ? deepClone(st.days[dk]) : null,
      milestones: deepClone(st.milestones),
      streakFreeze: deepClone(st.streakFreeze)
    };

    var prev = st.answers[qId] || {
      seen: 0,
      correct: 0,
      knewIts: 0,
      guesses: 0,
      lastSeen: 0,
      lastResult: null,
      history: []
    };

    prev.seen += 1;
    if (isCorrect) {
      prev.correct += 1;
      if (m.guessed) {
        prev.guesses += 1;
      } else {
        prev.knewIts += 1;
      }
    }
    prev.lastSeen = now;
    prev.lastResult = Boolean(isCorrect);
    if (!Array.isArray(prev.history)) prev.history = [];
    prev.history.push({ ts: now, ok: Boolean(isCorrect), guess: Boolean(m.guessed) });
    if (prev.history.length > 30) {
      prev.history = prev.history.slice(-30);
    }
    st.answers[qId] = prev;

    var day = st.days[dk] || { answered: 0, correct: 0 };
    day.answered += 1;
    if (isCorrect) day.correct += 1;
    st.days[dk] = day;

    var newMilestones = checkMilestones(st, now);
    save(st);

    return {
      answer: deepClone(prev),
      snapshot: snapshot,
      newMilestones: newMilestones
    };
  }

  function undoLastAnswer(snapshot) {
    if (!snapshot || !snapshot.qId) return false;
    var st = get();
    if (snapshot.answerEntry) {
      st.answers[snapshot.qId] = deepClone(snapshot.answerEntry);
    } else {
      delete st.answers[snapshot.qId];
    }

    if (snapshot.dayKey) {
      if (snapshot.dayEntry) {
        st.days[snapshot.dayKey] = deepClone(snapshot.dayEntry);
      } else {
        delete st.days[snapshot.dayKey];
      }
    }

    if (Array.isArray(snapshot.milestones)) {
      st.milestones = deepClone(snapshot.milestones);
    }
    if (isPlainObject(snapshot.streakFreeze)) {
      st.streakFreeze = deepClone(snapshot.streakFreeze);
    }
    save(st);
    return true;
  }

  function getComparisonLine(score, mode, perTopic) {
    var st = get();
    var list = mode === 'exam' ? st.exams || [] : st.practice || [];
    var label = mode === 'exam' ? 'Mock Exam' : 'Practice';

    if (list.length >= 2) {
      var prev = list[list.length - 2];
      var bestPrior = 0;
      for (var i = 0; i < list.length - 1; i++) {
        if ((list[i].score || 0) > bestPrior) bestPrior = list[i].score || 0;
      }
      var diff = Math.round(score - (prev.score || 0));
      if (score > bestPrior && bestPrior > 0) {
        return 'New personal best! Up from your previous best of ' + Math.round(bestPrior) + '%.';
      }
      if (diff > 0) {
        return 'Up ' + diff + '% from your last ' + label + ' (' + Math.round(prev.score || 0) + '%).';
      }
      if (diff < 0) {
        return Math.abs(diff) + '% below your last ' + label + ' (' + Math.round(prev.score || 0) + '%) — review the missed rules below.';
      }
      return 'Matched your last ' + label + ' score of ' + Math.round(score) + '%.';
    }

    if (isPlainObject(perTopic)) {
      var topicIds = Object.keys(perTopic);
      for (var j = 0; j < topicIds.length; j++) {
        var tid = topicIds[j];
        var m = getTopicMastery(tid);
        if (m >= 80) {
          var tObj = getTopicsList().find(function (t) { return t.id === tid; });
          return (tObj ? tObj.shortName || tObj.name : tid) + ' mastery is now at ' + m + '%!';
        }
      }
    }

    return 'First ' + label + ' complete — baseline set at ' + Math.round(score) + '%.';
  }

  function computeStreakStatsFromState(st, nowMs) {
    var now = nowMs || Date.now();
    var todayStr = dateKey(now);
    var daysMap = st.days || {};
    var freezeDates = (st.streakFreeze && Array.isArray(st.streakFreeze.usedDates)) ? st.streakFreeze.usedDates : [];
    var freezeSet = {};
    freezeDates.forEach(function (d) { freezeSet[d] = true; });

    function isActiveDay(dk) {
      return Boolean((daysMap[dk] && daysMap[dk].answered > 0) || freezeSet[dk]);
    }

    // Current streak ending today or yesterday
    var current = 0;
    var cursor = now;
    if (!isActiveDay(dateKey(cursor))) {
      cursor -= DAY_MS;
    }
    while (isActiveDay(dateKey(cursor))) {
      current += 1;
      cursor -= DAY_MS;
    }

    // Longest streak across all recorded days
    var allKeys = Object.keys(daysMap)
      .filter(function (k) { return daysMap[k] && daysMap[k].answered > 0; })
      .concat(freezeDates);
    var uniqueKeys = Array.from(new Set(allKeys)).sort();
    var longest = 0;
    var run = 0;
    var prevTs = null;
    for (var i = 0; i < uniqueKeys.length; i++) {
      var ts = parseDateKey(uniqueKeys[i]);
      if (prevTs !== null && Math.round((ts - prevTs) / DAY_MS) === 1) {
        run += 1;
      } else {
        run = 1;
      }
      if (run > longest) longest = run;
      prevTs = ts;
    }
    if (current > longest) longest = current;

    // 35-day (5-week) calendar grid ending today
    var goal = (st.settings && st.settings.dailyGoal) || 15;
    var grid35 = [];
    for (var d = 34; d >= 0; d--) {
      var dayTs = now - d * DAY_MS;
      var dk = dateKey(dayTs);
      var count = (daysMap[dk] && daysMap[dk].answered) || 0;
      var isFreeze = Boolean(freezeSet[dk]);
      var intensity = 0;
      if (count > 0) {
        var ratio = count / goal;
        if (ratio >= 1) intensity = 4;
        else if (ratio >= 0.6) intensity = 3;
        else if (ratio >= 0.3) intensity = 2;
        else intensity = 1;
      }
      grid35.push({
        date: dk,
        count: count,
        intensity: intensity,
        isFreeze: isFreeze,
        isToday: dk === todayStr
      });
    }

    return {
      current: current,
      currentStreak: current,
      longest: longest,
      longestStreak: longest,
      freezesAvailable: st.streakFreeze ? st.streakFreeze.available : 0,
      freezeUsedDates: freezeDates.slice(),
      grid35: grid35,
      calendar35: grid35
    };
  }

  function getStreakStats(nowMs) {
    return computeStreakStatsFromState(get(), nowMs);
  }

  function toggleFlag(qId) {
    var st = get();
    var idx = st.flags.indexOf(qId);
    if (idx === -1) st.flags.push(qId);
    else st.flags.splice(idx, 1);
    save(st);
    return idx === -1;
  }

  function isFlagged(qId) {
    return get().flags.indexOf(qId) !== -1;
  }

  function toggleBookmark(qId) {
    var st = get();
    var idx = st.bookmarks.indexOf(qId);
    if (idx === -1) st.bookmarks.push(qId);
    else st.bookmarks.splice(idx, 1);
    save(st);
    return idx === -1;
  }

  function isBookmarked(qId) {
    return get().bookmarks.indexOf(qId) !== -1;
  }

  function reportQuestion(qId, reason, note) {
    var st = get();
    st.questionReports.push({
      qId: qId,
      reason: reason || 'other',
      note: note || '',
      ts: Date.now()
    });
    save(st);
    return true;
  }

  function setActiveSession(session) {
    var st = get();
    st.activeSession = session ? deepClone(session) : null;
    save(st);
    return st.activeSession;
  }

  function getActiveSession() {
    return get().activeSession;
  }

  function clearActiveSession() {
    return setActiveSession(null);
  }

  function saveLessonProgress(topicId, progress) {
    var st = get();
    if (!isPlainObject(st.topics[topicId])) {
      st.topics[topicId] = {};
    }
    st.topics[topicId].lessonProgress = deepClone(progress);
    save(st);
    return st.topics[topicId].lessonProgress;
  }

  function getLessonProgress(topicId) {
    var t = get().topics[topicId];
    return t && t.lessonProgress ? deepClone(t.lessonProgress) : null;
  }

  function recordExam(record) {
    var st = get();
    var entry = Object.assign({ ts: Date.now() }, record || {});
    st.exams.push(entry);
    checkMilestones(st, entry.ts);
    save(st);
    return entry;
  }

  function recordPractice(record) {
    var st = get();
    var entry = Object.assign({ ts: Date.now() }, record || {});
    st.practice.push(entry);
    checkMilestones(st, entry.ts);
    save(st);
    return entry;
  }

  function recordClassCompletion(topicId, summary) {
    var st = get();
    var entry = Object.assign({ topicId: topicId, ts: Date.now() }, summary || {});
    st.classes.push(entry);
    if (!isPlainObject(st.topics[topicId])) st.topics[topicId] = {};
    st.topics[topicId].completedAt = entry.ts;
    st.topics[topicId].lessonProgress = null;
    save(st);
    return entry;
  }

  // WebAudio Synth (lazy AudioContext on first user gesture)
  var _audioCtx = null;

  function ensureAudioCtx() {
    if (_audioCtx) {
      if (_audioCtx.state === 'suspended' && typeof _audioCtx.resume === 'function') {
        _audioCtx.resume().catch(function () {});
      }
      return _audioCtx;
    }
    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;
    try {
      _audioCtx = new Ctx();
    } catch (e) {
      _audioCtx = null;
    }
    return _audioCtx;
  }

  function playTone(freq, durationSec, type, startOffsetSec, volume) {
    if (!get().settings.sound) return;
    var ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      var start = ctx.currentTime + (startOffsetSec || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume || 0.12, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + durationSec + 0.02);
    } catch (e) {}
  }

  var AudioApi = {
    playCorrect: function () {
      playTone(523.25, 0.11, 'sine', 0, 0.12);
      playTone(659.25, 0.16, 'sine', 0.08, 0.14);
    },
    playWrong: function () {
      playTone(220, 0.12, 'triangle', 0, 0.12);
      playTone(185, 0.18, 'triangle', 0.09, 0.11);
    },
    playComplete: function () {
      playTone(523.25, 0.12, 'sine', 0, 0.12);
      playTone(659.25, 0.12, 'sine', 0.09, 0.12);
      playTone(783.99, 0.24, 'sine', 0.18, 0.15);
    },
    playTap: function () {
      playTone(440, 0.035, 'sine', 0, 0.06);
    }
  };

  // Haptics
  var HapticsApi = {
    vibrate: function (pattern) {
      if (!get().settings.haptics) return false;
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
          return navigator.vibrate(pattern || 12);
        } catch (e) {
          return false;
        }
      }
      return false;
    }
  };

  // Speech
  var SpeechApi = {
    isSupported: function () {
      return typeof global.speechSynthesis !== 'undefined' && typeof global.SpeechSynthesisUtterance !== 'undefined';
    },
    speak: function (text, rate) {
      if (!SpeechApi.isSupported() || !text) return false;
      try {
        global.speechSynthesis.cancel();
        var utter = new global.SpeechSynthesisUtterance(String(text));
        utter.lang = 'en-CA';
        utter.rate = typeof rate === 'number' ? rate : (get().settings.readAloudSpeed || 1);
        global.speechSynthesis.speak(utter);
        return true;
      } catch (e) {
        return false;
      }
    },
    stop: function () {
      if (!SpeechApi.isSupported()) return;
      try {
        global.speechSynthesis.cancel();
      } catch (e) {}
    }
  };

  C7.State = {
    STORAGE_KEY: STORAGE_KEY,
    SCHEMA_VERSION: SCHEMA_VERSION,
    load: load,
    save: save,
    get: get,
    set: set,
    reset: reset,
    migrate: migrate,
    getQuestionReliability: getQuestionReliability,
    getTopicMastery: getTopicMastery,
    getTopicTrend: getTopicTrend,
    getReadiness: getReadiness,
    getPlanTopicOrder: getPlanTopicOrder,
    buildSmartQueue: buildSmartQueue,
    resortSmartQueue: resortSmartQueue,
    recordAnswer: recordAnswer,
    undoLastAnswer: undoLastAnswer,
    getComparisonLine: getComparisonLine,
    getStreakStats: getStreakStats,
    toggleFlag: toggleFlag,
    isFlagged: isFlagged,
    toggleBookmark: toggleBookmark,
    isBookmarked: isBookmarked,
    reportQuestion: reportQuestion,
    setActiveSession: setActiveSession,
    getActiveSession: getActiveSession,
    clearActiveSession: clearActiveSession,
    saveLessonProgress: saveLessonProgress,
    getLessonProgress: getLessonProgress,
    recordExam: recordExam,
    recordPractice: recordPractice,
    recordClassCompletion: recordClassCompletion
  };

  C7.Audio = AudioApi;
  C7.Haptics = HapticsApi;
  C7.Speech = SpeechApi;
})(typeof window !== 'undefined' ? window : globalThis);
