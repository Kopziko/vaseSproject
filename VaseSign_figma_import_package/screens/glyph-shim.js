/* VaseSign — glyph shim
 * Swaps the Unicode symbols the screens use as icons (✓ ✕ → ← ⋯ ⏱ ▲ …) for
 * Lucide glyphs from ./icons/. The brand families do not carry those codepoints,
 * so on machines without an OS symbol font (headless renderers, Figma import
 * pipelines) they render as tofu boxes.
 *
 * Runs after the dc-runtime paints and again on DOM mutations, so icons rendered
 * by React templates are covered. The original character is preserved in
 * data-glyph / aria-label so layer names and text stay meaningful.
 */
(function () {
  'use strict';

  var MAP = {
    '\u2713': 'check',
    '\u2715': 'x',
    '\u2192': 'arrow-right',
    '\u2190': 'arrow-left',
    '\u2197': 'arrow-up-right',
    '\u25CF': 'circle',
    '\u2726': 'sparkle',
    '\u26A0': 'warning',
    '\u2315': 'search',
    '\u22EF': 'more',
    '\u23F1': 'time',
    '\u2398': 'copy',
    '\u29C9': 'copy-alt',
    '\u25B2': 'up',
    '\u25BC': 'down',
    '\u2039': 'prev',
    '\u203A': 'next',
    '\uFF0B': 'plus',
    '\u2264': 'less-equal'
  };
  var RE = /[\u2713\u2715\u2192\u2190\u2197\u25CF\u2726\u26A0\u2315\u22EF\u23F1\u2398\u29C9\u25B2\u25BC\u2039\u203A\uFF0B\u2264]/;
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  var skipTags = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };

  function swap(node) {
    var text = node.nodeValue;
    if (!text || !RE.test(text)) return;
    var parent = node.parentNode;
    if (!parent || skipTags[parent.nodeName]) return;
    if (parent.nodeType === 1 && parent.classList && parent.classList.contains('vs-glyph')) return;

    var frag = document.createDocumentFragment();
    var changed = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      var name = MAP[ch];
      if (!name) {
        frag.appendChild(document.createTextNode(ch));
        continue;
      }
      var span = document.createElement('span');
      span.className = 'vs-glyph vs-glyph-' + name;
      span.setAttribute('data-glyph', ch);
      span.setAttribute('role', 'img');
      span.setAttribute('aria-label', name.replace(/-/g, ' '));
      frag.appendChild(span);
      changed = true;
    }
    if (!changed) return;
    if (seen) seen.add(frag);
    parent.replaceChild(frag, node);
  }

  function walk(root) {
    if (!root || root.nodeType === 3) {
      if (root && root.nodeType === 3) swap(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(swap);
  }

  var scheduled = false;
  function rescan() {
    if (scheduled) return;
    scheduled = true;
    (window.requestAnimationFrame || window.setTimeout)(function () {
      scheduled = false;
      walk(document.body);
    }, 16);
  }

  function start() {
    walk(document.body);
    if (typeof MutationObserver === 'function') {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === 'childList' && m.addedNodes.length) {
            rescan();
            return;
          }
          if (m.type === 'characterData') {
            rescan();
            return;
          }
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    // Catch late paints (fonts, x-import resolution, doc-page pagination).
    [80, 400, 1200, 2500].forEach(function (t) {
      setTimeout(function () {
        walk(document.body);
      }, t);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
