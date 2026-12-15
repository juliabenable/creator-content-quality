/* Shared by review.html and options.html.
   Scale: the rating control, 11 looks, same four grades every time. Scale.SHORT is the four in the prototype.
   Why:   the reason step, 5 ways to ask, same 8 categories every time. */
window.Scale = (function () {
  var W = ['bad', 'decent', 'good', 'great'];
  var L = { bad: 'Bad', decent: 'Decent', good: 'Good', great: 'Great' };
  var MEAN = {
    great: 'I would post this on our own channels',
    good: 'Happy to have it out there',
    decent: 'Fine, but I would not reuse it',
    bad: 'I would rather it was not posted'
  };
  /* k is the letter on the options board (J is the swipe demo, board only). */
  var LOOKS = [
    { id: 'words', k: 'A', name: 'Words' }, { id: 'numbers', k: 'B', name: 'Big numbers' }, { id: 'stars', k: 'C', name: 'Stars' },
    { id: 'bars', k: 'D', name: 'Bars' }, { id: 'slider', k: 'E', name: 'Slider' }, { id: 'faces', k: 'F', name: 'Faces' },
    { id: 'thumbs', k: 'G', name: 'Thumbs' }, { id: 'emoji', k: 'H', name: 'Dashboard emoji', short: 'Emoji' }, { id: 'rows', k: 'I', name: 'What it means' },
    { id: 'sides', k: 'K', name: 'Two sides' }, { id: 'barsm', k: 'L', name: 'Bars + meaning' }
  ];
  /* Julia, Dec 15 2026: "Give me A H G F in the prototype as options". Her order. */
  var SHORT = ['words', 'emoji', 'thumbs', 'faces'];
  function look(id) { for (var n = 0; n < LOOKS.length; n++) if (LOOKS[n].id === id) return LOOKS[n]; return null; }
  var STAR = '<svg viewBox="0 0 24 24" width="38" height="38"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z" stroke-linejoin="round"/></svg>';
  var THUMB = '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.3a2 2 0 0 0 2-1.7l1.4-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>';
  function thumb(size, rot) {
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' + (rot ? ' style="transform:rotate(' + rot + 'deg)"' : '') + '>' + THUMB + '</svg>';
  }
  var MOUTH = {
    bad: '<path d="M8.6 16.4c1.7-2.3 5.1-2.3 6.8 0"/>',
    decent: '<path d="M9 15.6h6"/>',
    good: '<path d="M8.6 14.4c1.7 2.3 5.1 2.3 6.8 0"/>',
    great: '<path d="M8 13.8h8c0 2.6-1.8 4.2-4 4.2s-4-1.6-4-4.2z" fill="currentColor"/>'
  };
  function face(w) {
    return '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.3"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/>' + MOUTH[w] + '</svg>';
  }
  var EMO = { bad: ['👎', 'Bad'], decent: ['😐', 'Decent'], good: ['👍', 'Good!'], great: ['🔥', 'GRREAT!'] };
  function b(w, v, inner, cls) {
    return '<button type="button" data-act="rate" data-r="' + w + '" aria-pressed="' + (v === w) + '"' + (cls ? ' class="' + cls + '"' : '') + ' aria-label="' + L[w] + '">' + inner + '</button>';
  }
  function html(look, v) {
    var i = W.indexOf(v), h = '';
    if (look === 'numbers') { W.forEach(function (w, k) { h += b(w, v, '<b>' + (k + 1) + '</b><span>' + L[w] + '</span>'); }); return '<div class="sc sc-numbers">' + h + '</div>'; }
    if (look === 'stars') { W.slice().reverse().forEach(function (w, k) { h += b(w, v, STAR, (3 - k) <= i ? 'on' : ''); }); return '<div class="sc sc-stars"><div class="st">' + h + '</div><span class="lab' + (v ? '' : ' off') + '">' + (v ? L[v] : 'Tap a star') + '</span></div>'; }
    if (look === 'bars' || look === 'barsm') {
      W.forEach(function (w, k) { h += b(w, v, '<i style="height:' + (18 + k * 12) + 'px"></i><span>' + L[w] + '</span>', k <= i ? 'on' : ''); });
      return '<div class="sc sc-bars">' + h + '</div>' + (look === 'barsm' ? '<p class="sc-mean' + (v ? '' : ' off') + '">' + (v ? '<b>' + L[v] + '.</b> ' + MEAN[v] + '.' : 'Tap a bar.') + '</p>' : '');
    }
    if (look === 'slider') { W.forEach(function (w, k) { h += b(w, v, '<i></i><span>' + L[w] + '</span>', k <= i ? 'on' : ''); }); return '<div class="sc sc-slider"><div class="val' + (v ? '' : ' off') + '">' + (v ? L[v] : 'Tap a point on the line') + '</div><div class="tr"><em style="width:' + (i < 0 ? 0 : i * 33.333) + '%"></em>' + h + '</div></div>'; }
    if (look === 'faces') { W.forEach(function (w) { h += b(w, v, face(w) + '<span>' + L[w] + '</span>'); }); return '<div class="sc sc-faces">' + h + '</div>'; }
    if (look === 'thumbs') { var T = { bad: thumb(26, 180), decent: thumb(26, -90), good: thumb(26, 0), great: thumb(21, 0) + thumb(21, 0) }; W.forEach(function (w) { h += b(w, v, '<em>' + T[w] + '</em><span>' + L[w] + '</span>'); }); return '<div class="sc sc-thumbs">' + h + '</div>'; }
    if (look === 'rows') { W.slice().reverse().forEach(function (w) { h += b(w, v, '<span><b>' + L[w] + '</b><small>' + MEAN[w] + '</small></span><i></i>'); }); return '<div class="sc sc-rows">' + h + '</div>'; }
    if (look === 'sides') {
      return '<div class="sc sc-sides"><div><small>Would not reuse</small><div class="pair">' + b('bad', v, L.bad) + b('decent', v, L.decent) + '</div></div><div><small>Would reuse</small><div class="pair">' + b('good', v, L.good) + b('great', v, L.great) + '</div></div></div>';
    }
    if (look === 'emoji') { W.forEach(function (w) { h += b(w, v, '<em>' + EMO[w][0] + '</em><span>' + EMO[w][1] + '</span>'); }); return '<div class="sc sc-emoji">' + h + '</div>'; }
    W.forEach(function (w, k) { h += b(w, v, L[w] + '<kbd>' + (k + 1) + '</kbd>'); });
    return '<div class="sc sc-words">' + h + '</div>';
  }
  return { W: W, L: L, MEAN: MEAN, LOOKS: LOOKS, SHORT: SHORT, look: look, html: html };
})();

window.Why = (function () {
  var MODES = [
    { id: 'one', name: 'One question' }, { id: 'both', name: 'Liked and would change' }, { id: 'tap', name: 'Tap once, tap twice' },
    { id: 'top', name: 'The one thing' }, { id: 'line', name: 'Just a line' }
  ];
  var Q1 = { great: 'What made it great?', good: 'What is missing to make it great?', decent: 'What let it down?', bad: 'What let it down?' };
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function has(list, id) { return list.indexOf(id) > -1; }
  function drop(list, id) { var k = list.indexOf(id); if (k > -1) list.splice(k, 1); }
  function pol(mode, r) { return mode === 'top' ? ((r === 'great' || r === 'good') ? 'up' : 'down') : (r === 'great' ? 'up' : 'down'); }
  function chip(a, g, pressed, s) {
    return '<button type="button" class="wy-chip" data-act="chip" data-chip="' + a.id + '" data-g="' + g + '" aria-pressed="' + pressed + '"' + (s ? ' data-s="' + s + '"' : '') + '>' + esc(a.label) + '</button>';
  }
  function html(mode, rec, aspects, ask) {
    var r = rec.r, p = pol(mode, r), h = '<div class="wy">';
    if (mode === 'one') {
      h += '<p class="wy-q">' + (ask || Q1[r]) + '</p><div class="wy-chips">' + aspects.map(function (a) { return chip(a, p, has(rec[p], a.id)); }).join('') + '</div>';
    } else if (mode === 'both') {
      h += '<p class="wy-q">What did you like?</p><div class="wy-chips">' + aspects.map(function (a) { return chip(a, 'up', has(rec.up, a.id), has(rec.up, a.id) ? 'up' : ''); }).join('') + '</div>' +
        '<p class="wy-q">What would you change?</p><div class="wy-chips">' + aspects.map(function (a) { return chip(a, 'down', has(rec.down, a.id), has(rec.down, a.id) ? 'down' : ''); }).join('') + '</div>';
    } else if (mode === 'tap') {
      h += '<p class="wy-q">What stood out?</p><p class="wy-help">Tap once for what you liked, twice for what let it down.</p><div class="wy-chips">' +
        aspects.map(function (a) { var s = has(rec.up, a.id) ? 'up' : has(rec.down, a.id) ? 'down' : ''; return chip(a, 'cycle', !!s, s); }).join('') + '</div>';
    } else if (mode === 'top') {
      h += '<p class="wy-q">What mattered most?</p><p class="wy-help">Pick one.</p><div class="wy-chips">' + aspects.map(function (a) { return chip(a, 'top', has(rec[p], a.id)); }).join('') + '</div>';
    } else {
      h += '<p class="wy-q">' + Q1[r] + '</p>';
    }
    h += '<textarea id="note" placeholder="' + (mode === 'line' ? 'One line is plenty.' : 'Anything else? One line is plenty.') + '" maxlength="400">' + esc(rec.note) + '</textarea></div>';
    return h;
  }
  /* A chip was tapped. */
  function tap(mode, rec, el) {
    var id = el.dataset.chip, g = el.dataset.g, p = pol(mode, rec.r);
    if (g === 'cycle') {
      if (has(rec.up, id)) { drop(rec.up, id); rec.down.push(id); } else if (has(rec.down, id)) { drop(rec.down, id); } else { rec.up.push(id); }
    } else if (g === 'top') {
      var was = has(rec[p], id); rec.up = []; rec.down = []; if (!was) rec[p].push(id);
    } else {
      if (has(rec[g], id)) drop(rec[g], id); else rec[g].push(id);
    }
  }
  /* The rating changed: answers that pointed the other way no longer make sense. */
  function rated(mode, rec, before) {
    if ((mode === 'one' || mode === 'top') && before && pol(mode, before) !== pol(mode, rec.r)) { rec.up = []; rec.down = []; }
  }
  function ok(mode, rec) {
    if (!rec.r) return false;
    if (mode === 'line') return rec.note.trim().length > 0;
    return rec.up.length + rec.down.length > 0 || rec.note.trim().length > 0;
  }
  function hint(mode) { return mode === 'line' ? 'Write a line to continue.' : 'Pick a reason or write a line.'; }
  return { MODES: MODES, Q1: Q1, html: html, tap: tap, rated: rated, ok: ok, hint: hint };
})();
