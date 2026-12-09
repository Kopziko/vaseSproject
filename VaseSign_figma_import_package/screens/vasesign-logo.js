/* VaseSign — logo component
 * Reconstructs the Vessel & Verdict mark (vase-as-signature) + wordmark lockup
 * used by 62 <x-import component-from-global-scope="vasesign-logo"> mounts.
 *
 *   <x-import component-from-global-scope="vasesign-logo" from="./vasesign-logo.js"
 *             variant="full|mark" theme="dark|light" surface="dark|light" height="40" />
 *
 * The dc-runtime executes this file with (React, module, exports, require) and
 * resolves the component from module.exports / window.vasesign-logo.
 * Colours come from tokens/colors.css --brand-* so a theme swap recolours it.
 */
(function (React) {
  'use strict';

  var h = React.createElement;

  var C = {
    inkDeep: 'var(--brand-ink-deep, #0A1230)',
    inkLight: 'var(--brand-ink-light, #16224F)',
    gold: 'var(--brand-gold, #C9A24B)',
    goldHi: 'var(--brand-gold-highlight, #EED9A0)',
    navy: 'var(--brand-wordmark-navy, #101A3F)',
    slate: 'var(--brand-slate, #8B93AD)',
    ivory: 'var(--ivory-50, #FFFFFF)'
  };

  var uid = 0;

  function Mark(_ref) {
    var size = _ref.size || 40;
    var theme = _ref.theme || 'dark';
    uid += 1;
    var id = 'vsmark' + uid;
    // On ivory surfaces the navy tile still reads well; keep the brand tile.
    var tile = C.inkDeep;
    var tileTop = C.inkLight;
    var stroke = C.gold;
    var strokeHi = C.goldHi;

    return h(
      'svg',
      {
        width: size,
        height: size,
        viewBox: '0 0 40 40',
        role: 'img',
        'aria-label': 'VaseSign',
        style: { display: 'block', flex: 'none' }
      },
      h(
        'defs',
        null,
        h(
          'linearGradient',
          { id: id + '-tile', x1: '0', y1: '0', x2: '0', y2: '1' },
          h('stop', { offset: '0', stopColor: tileTop }),
          h('stop', { offset: '1', stopColor: tile })
        ),
        h(
          'linearGradient',
          { id: id + '-gold', x1: '0', y1: '0', x2: '1', y2: '1' },
          h('stop', { offset: '0', stopColor: strokeHi }),
          h('stop', { offset: '0.55', stopColor: stroke }),
          h('stop', { offset: '1', stopColor: C.gold })
        )
      ),
      // Ink tile
      h('rect', { x: 0, y: 0, width: 40, height: 40, rx: 10, fill: 'url(#' + id + '-tile)' }),
      // Signature flourish under the vase
      h('path', {
        d: 'M9 29.5c4.6 2.2 9.4 2.4 14.1.7 1.5-.5 2.9-1.2 4.2-2.1',
        fill: 'none',
        stroke: 'url(#' + id + '-gold)',
        strokeWidth: 1.6,
        strokeLinecap: 'round',
        opacity: 0.95
      }),
      // Vase body (asymmetric — reads as an initials vessel, not a letter)
      h('path', {
        d: 'M15.4 11.6h9.2c0 4.6-1.1 8.4-3.3 11.3l-.6.8c-.5.7-1.4.7-1.9 0l-.6-.8c-2.2-2.9-3.3-6.7-3.3-11.3Z',
        fill: 'none',
        stroke: 'url(#' + id + '-gold)',
        strokeWidth: 1.7,
        strokeLinejoin: 'round'
      }),
      // Rim
      h('path', {
        d: 'M13.9 11.6h12.2',
        fill: 'none',
        stroke: strokeHi,
        strokeWidth: 1.7,
        strokeLinecap: 'round'
      }),
      // Stem of the flourish rising from the mouth
      h('path', {
        d: 'M20 11.6V8.2',
        fill: 'none',
        stroke: stroke,
        strokeWidth: 1.4,
        strokeLinecap: 'round',
        opacity: 0.8
      })
    );
  }

  function Wordmark(_ref) {
    var height = _ref.height || 30;
    // Prefer the page palette so runtime theme toggles recolour the lockup;
    // fall back to the explicit theme prop.
    var theme = _ref.theme || _ref.surface || 'dark';
    var color = 'var(--text-primary)';
    var sub = 'var(--text-tertiary)';
    var fs = height * 0.62;

    return h(
      'span',
      {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: Math.round(height * 0.28),
          height: height,
          lineHeight: 1,
          flex: 'none'
        }
      },
      h(Mark, { size: height, theme: theme }),
      h(
        'span',
        {
          style: {
            display: 'inline-flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: Math.max(1, Math.round(height * 0.06))
          }
        },
        h(
          'span',
          {
            style: {
              fontFamily: "var(--font-wordmark, 'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif)",
              fontSize: fs,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              color: color,
              whiteSpace: 'nowrap'
            }
          },
          'Vase',
          h('span', { style: { color: C.gold } }, 'Sign')
        ),
        height >= 34
          ? h(
              'span',
              {
                style: {
                  fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                  fontSize: Math.max(6, Math.round(height * 0.17)),
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: sub,
                  whiteSpace: 'nowrap'
                }
              },
              'Digital trust'
            )
          : null
      )
    );
  }

  function VaseSignLogo(props) {
    var p = props || {};
    // `surface` wins when both are passed (18 mounts use surface only).
    var theme = p.theme || p.surface || 'dark';
    var height = typeof p.height === 'number' ? p.height : parseInt(p.height, 10) || 32;
    var variant = p.variant || p.variantName || (height <= 32 && p.variant !== 'full' ? 'full' : 'full');
    if (p.variant === 'mark') variant = 'mark';
    if (variant === 'mark') return h(Mark, { size: height, theme: theme });
    return h(Wordmark, { height: height, theme: theme });
  }

  if (typeof window !== 'undefined') {
    window['vasesign-logo'] = VaseSignLogo;
    window.VaseSignLogo = VaseSignLogo;
  }
})(React);
