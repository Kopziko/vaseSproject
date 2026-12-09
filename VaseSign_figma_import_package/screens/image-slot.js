/* VaseSign — image-slot component
 * A droppable logo/image placeholder used by Branding Admin, Board Document
 * Templates and the Consumer Feature Catalogue.
 *
 *   <x-import component-from-global-scope="image-slot" from="./image-slot.js"
 *             id="bdt-logo" shape="rect|circle" fit="contain|cover"
 *             placeholder="Drop your logo" hint-size="100%,84px" />
 *
 * Renders the VaseSign mark by default (so screens look branded, not empty);
 * clicking it opens a file picker and swaps in the chosen image. Selection is
 * kept in localStorage under `vasesign:image-slot:<id>` so imports are stable.
 *
 * Two load paths, both supported:
 *  - x-import: the dc-runtime calls factory(React) and reads the component back
 *    from window["image-slot"] / window.ImageSlot.
 *  - classic <script src>: React may not have landed yet, so registration is
 *    retried until window.React appears (no top-level React dereference).
 */
(function () {
  'use strict';

  function factory(React) {
    var h = React.createElement;

    var store = {
      get: function (k) {
        try {
          return window.localStorage.getItem('vasesign:image-slot:' + k);
        } catch (e) {
          return null;
        }
      },
      set: function (k, v) {
        try {
          window.localStorage.setItem('vasesign:image-slot:' + k, v);
        } catch (e) {
          /* private mode — ignore */
        }
      }
    };

    function defaultMark(size) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 40 40', style: { display: 'block', opacity: 0.9 } },
        h(
          'defs',
          null,
          h(
            'linearGradient',
            { id: 'is-tile', x1: '0', y1: '0', x2: '0', y2: '1' },
            h('stop', { offset: '0', stopColor: '#16224F' }),
            h('stop', { offset: '1', stopColor: '#0A1230' })
          )
        ),
        h('rect', { width: 40, height: 40, rx: 10, fill: 'url(#is-tile)' }),
        h('path', {
          d: 'M15.4 11.6h9.2c0 4.6-1.1 8.4-3.3 11.3l-.6.8c-.5.7-1.4.7-1.9 0l-.6-.8c-2.2-2.9-3.3-6.7-3.3-11.3Z',
          fill: 'none',
          stroke: '#C9A24B',
          strokeWidth: 1.7,
          strokeLinejoin: 'round'
        }),
        h('path', { d: 'M13.9 11.6h12.2', stroke: '#EED9A0', strokeWidth: 1.7, strokeLinecap: 'round' }),
        h('path', {
          d: 'M9 29.5c4.6 2.2 9.4 2.4 14.1.7 1.5-.5 2.9-1.2 4.2-2.1',
          fill: 'none',
          stroke: '#C9A24B',
          strokeWidth: 1.6,
          strokeLinecap: 'round'
        })
      );
    }

    function parseSize(hint) {
      if (!hint) return null;
      var out = {};
      String(hint)
        .split(',')
        .forEach(function (p) {
          var m = /^\s*([\d.]+)\s*px?\s*$/.exec(p);
          if (m) {
            if (out.w == null) out.w = parseFloat(m[1]);
            else out.h = parseFloat(m[1]);
          }
        });
      return out.w || out.h ? out : null;
    }

    function ImageSlot(props) {
      var p = props || {};
      var id = String(p.id || 'slot');
      var hint = parseSize(p.hintSize || p['hint-size']);
      var shape = p.shape === 'circle' ? '50%' : p.radius || '10px';
      var fit = p.fit === 'cover' ? 'cover' : 'contain';
      var label = p.placeholder || 'Drop your logo';

      var state = React.useState ? React.useState(store.get(id)) : [store.get(id), function () {}];
      var src = state[0];
      var setSrc = state[1];
      var inputRef = React.useRef ? React.useRef(null) : { current: null };

      function pick() {
        if (inputRef.current) inputRef.current.click();
      }

      function onFile(e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          store.set(id, String(reader.result));
          setSrc(String(reader.result));
        };
        reader.readAsDataURL(file);
      }

      var box = {
        position: 'relative',
        width: hint && hint.w ? hint.w + 'px' : '100%',
        height: hint && hint.h ? hint.h + 'px' : '100%',
        minHeight: hint && hint.h ? hint.h + 'px' : 64,
        borderRadius: shape,
        border: '1px dashed var(--border-strong, rgba(255,255,255,0.18))',
        background: 'var(--bg-surface-sunken, #070C18)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        cursor: 'pointer',
        boxSizing: 'border-box'
      };

      return h(
        'div',
        {
          role: 'button',
          tabIndex: 0,
          title: label,
          'aria-label': label,
          onClick: pick,
          onKeyDown: function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              pick();
            }
          },
          style: box
        },
        src
          ? h('img', { src: src, alt: label, style: { width: '100%', height: '100%', objectFit: fit, display: 'block' } })
          : h(
              'div',
              {
                style: {
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  padding: 8,
                  textAlign: 'center'
                }
              },
              defaultMark(hint && hint.h ? Math.min(hint.h * 0.5, 40) : 28),
              h(
                'span',
                {
                  style: {
                    fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                    fontSize: 9,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--text-tertiary, #5B6472)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '100%'
                  }
                },
                label
              )
            ),
        h('input', { ref: inputRef, type: 'file', accept: 'image/*', onChange: onFile, style: { display: 'none' } })
      );
    }

    ImageSlot.displayName = 'image-slot';
    return ImageSlot;
  }

  function register() {
    if (!window.React) return false;
    var C = factory(window.React);
    window['image-slot'] = C;
    window.ImageSlot = C;
    return true;
  }

  if (typeof window !== 'undefined') {
    window.__imageSlotFactory = factory;
    if (!register()) {
      var tries = 0;
      var t = setInterval(function () {
        tries += 1;
        if (register() || tries > 120) clearInterval(t);
      }, 50);
    }
  }
})();
