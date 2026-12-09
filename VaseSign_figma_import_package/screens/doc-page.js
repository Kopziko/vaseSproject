/* VaseSign — <doc-page> custom element
 * Gives the print templates (Invoice, Statement of Accounts, Compliance
 * Certificate, Evidence Templates, Consumer Feature Catalogue) real paper
 * pages on screen and correct print pagination.
 *
 *   <doc-page size="a4|letter|legal|a5" margin="0.6in" lang="en">
 *     <div slot="header">…</div>          shows at the top of the sheet
 *     <section class="page">…</section>   each one is its own sheet
 *     <div slot="footer">…</div>          shows at the bottom of the sheet
 *   </doc-page>
 *
 * Deliberately CSS-only: connectedCallback sets size custom properties and a
 * mode attribute but never moves or wraps children, so React's reconciliation
 * of the dc template stays intact.
 */
(function () {
  'use strict';

  var SIZES = {
    a4: [8.27, 11.69],
    letter: [8.5, 11],
    legal: [8.5, 14],
    a5: [5.83, 8.27]
  };
  var PX_PER_IN = 96;

  function toIn(v, fallback) {
    if (v == null || v === '') return fallback;
    var m = /^(-?[\d.]+)\s*(in|mm|cm|pt|px)?$/i.exec(String(v).trim());
    if (!m) return fallback;
    var n = parseFloat(m[1]);
    var unit = (m[2] || 'in').toLowerCase();
    if (unit === 'mm') return n / 25.4;
    if (unit === 'cm') return n / 2.54;
    if (unit === 'pt') return n / 72;
    if (unit === 'px') return n / PX_PER_IN;
    return n;
  }

  var CSS = [
    /* ---------- screen ---------- */
    'doc-page{display:flex;flex-direction:column;align-items:center;gap:24px;' +
      'background:#ECEAE2;padding:24px 0;margin:0;box-sizing:border-box;width:100%;}',
    '.theme-dark doc-page,body.void-dark doc-page{background:#0B1220;}',

    /* explicit pages: each <section class="page"> is one sheet */
    'doc-page[data-doc-page-mode="pages"] > section.page{' +
      'width:var(--dp-w);min-height:var(--dp-h);flex:none;margin:0;' +
      'box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,.10),0 12px 40px rgba(0,0,0,.16);}',
    'doc-page[data-doc-page-mode="pages"] > [slot="header"],' +
    'doc-page[data-doc-page-mode="pages"] > [slot="footer"]{display:none;}',

    /* flow mode: the doc-page itself is the sheet */
    'doc-page[data-doc-page-mode="flow"]{' +
      'display:flex;flex-direction:column;align-items:stretch;gap:0;' +
      'width:var(--dp-w);min-height:var(--dp-h);margin:24px auto;' +
      'padding:var(--dp-pad-y) var(--dp-pad-x);background:#fff;color:#0B1220;' +
      'box-shadow:0 1px 3px rgba(0,0,0,.10),0 12px 40px rgba(0,0,0,.16);}',
    'doc-page[data-doc-page-mode="flow"] > [slot="footer"]{order:10;margin-top:auto;}',

    /* ---------- print ---------- */
    '@media print{',
    '  body{background:#fff!important;margin:0!important;}',
    '  doc-page{background:none!important;padding:0!important;gap:0!important;display:block!important;',
    '    width:auto!important;min-height:0!important;margin:0!important;box-shadow:none!important;}',
    '  doc-page > section.page{width:auto!important;min-height:0!important;margin:0!important;',
    '    box-shadow:none!important;break-after:page;page-break-after:always;}',
    '  doc-page > section.page:last-child{break-after:auto;page-break-after:auto;}',
    '}'
  ].join('\n');

  function injectCss() {
    if (document.getElementById('doc-page-styles')) return;
    var s = document.createElement('style');
    s.id = 'doc-page-styles';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function DocPage() {
    return Reflect.construct(HTMLElement, [], DocPage);
  }
  DocPage.prototype = Object.create(HTMLElement.prototype);
  DocPage.prototype.constructor = DocPage;
  Object.setPrototypeOf(DocPage, HTMLElement);

  DocPage.observedAttributes = ['size', 'margin'];

  DocPage.prototype.connectedCallback = function () {
    injectCss();
    var self = this;
    this.applyGeometry();
    // Children arrive after connectedCallback when React mounts; classify then.
    if (!this.__dpScheduled) {
      this.__dpScheduled = true;
      var run = function () {
        self.__dpScheduled = false;
        self.classify();
      };
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(function () {
          requestAnimationFrame(run);
        });
      } else {
        setTimeout(run, 0);
      }
    }
  };

  DocPage.prototype.attributeChangedCallback = function () {
    if (this.isConnected) this.applyGeometry();
  };

  DocPage.prototype.applyGeometry = function () {
    var key = (this.getAttribute('size') || 'a4').toLowerCase();
    var dim = SIZES[key] || SIZES.a4;
    var pad = toIn(this.getAttribute('margin'), 0.5) * PX_PER_IN;
    this.style.setProperty('--dp-w', Math.round(dim[0] * PX_PER_IN) + 'px');
    this.style.setProperty('--dp-h', Math.round(dim[1] * PX_PER_IN) + 'px');
    this.style.setProperty('--dp-pad-y', Math.round(pad) + 'px');
    this.style.setProperty('--dp-pad-x', Math.round(pad) + 'px');
    if (this.getAttribute('lang') && !this.getAttribute('lang').match(/^[a-z]{2}(-[A-Za-z]{2,4})?$/)) {
      this.setAttribute('lang', 'en');
    }
  };

  DocPage.prototype.classify = function () {
    var pages = this.querySelectorAll(':scope > section.page');
    var mode = pages.length ? 'pages' : 'flow';
    if (this.getAttribute('data-doc-page-mode') !== mode) {
      this.setAttribute('data-doc-page-mode', mode);
    }
    if (this.getAttribute('data-doc-page-pages') !== String(pages.length || 1)) {
      this.setAttribute('data-doc-page-pages', String(pages.length || 1));
    }
  };

  if (!customElements.get('doc-page')) {
    customElements.define('doc-page', DocPage);
  }
  injectCss();
})();
