// Obsidian Prism -- Ch29 Native Surfaces Skin Controller (vendor/native-skin/native-skin-client.js)
// Lightweight idempotent style lifecycle controller (0 polling, 0 style.css bloat, clean destroy).
(function (root) {
  'use strict';
  const G = root || (typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null);
  if (!G) return;

  const DEFAULT_STYLE_ID = 'ag-prism-native-skin-css';
  const NO_TR = [
    ['translate', 'no'], ['data-no-translate', 'true'], ['data-ag-localization-skip', 'true'],
    ['data-agy-no-translate', 'true'], ['data-antigravity-zh-skip', '1'],
    ['data-ag-no-i18n', '1'], ['data-agi18n-ignore', 'true'], ['data-ag-owned', '1'],
  ];

  const isFn = (v) => typeof v === 'function';
  const isObj = (v) => Boolean(v && typeof v === 'object');
  const markOwned = (el) => { if (isFn(el?.setAttribute)) for (let i = 0; i < NO_TR.length; i++) el.setAttribute(NO_TR[i][0], NO_TR[i][1]); return el; };

  function createNativeSkinController(opts = {}) {
    const win = opts.win || opts.window || (typeof window !== 'undefined' ? window : G);
    const doc = opts.doc || opts.document || win?.document || (typeof document !== 'undefined' ? document : null);
    let enabled = opts.enabled !== false && opts.nativeSkin !== 'off';
    let dead = false;
    let styleEl = null;

    const getStyleId = () => opts.styleId || win?.__agPrismNativeSkinStyleId || G.__agPrismNativeSkinStyleId || DEFAULT_STYLE_ID;
    const getCss = () => opts.css || win?.__agPrismNativeSkinCss || G.__agPrismNativeSkinCss || '';

    function mountStyle() {
      if (dead || !enabled || !doc?.createElement) return null;
      const css = getCss();
      if (!css) return null;
      const sid = getStyleId();
      let st = isFn(doc.getElementById) ? doc.getElementById(sid) : null;
      if (!st) {
        st = markOwned(doc.createElement('style'));
        st.id = sid;
        st.textContent = css;
        (doc.head || doc.documentElement || doc.body)?.appendChild?.(st);
      } else if (st.textContent !== css) {
        st.textContent = css;
      }
      styleEl = st;
      try { doc.documentElement?.setAttribute?.('data-ag-prism-native-skin', '1'); } catch {}
      return st;
    }

    function unmountStyle() {
      const sid = getStyleId();
      try { (isFn(doc?.getElementById) ? doc.getElementById(sid) : styleEl)?.remove?.(); } catch {}
      styleEl = null;
      try { doc?.documentElement?.removeAttribute?.('data-ag-prism-native-skin'); } catch {}
    }

    function sync(nextCfg) {
      if (dead) return;
      if (isObj(nextCfg)) {
        if ('nativeSkin' in nextCfg) enabled = nextCfg.nativeSkin !== 'off' && nextCfg.nativeSkin !== false;
        if ('enabled' in nextCfg) enabled = nextCfg.enabled !== false && nextCfg.enabled !== 'off';
      }
      if (enabled) mountStyle();
      else unmountStyle();
    }

    function destroy() {
      if (dead) return;
      dead = true;
      enabled = false;
      unmountStyle();
    }

    if (doc && enabled) mountStyle();
    return {
      sync,
      destroy,
      isEnabled: () => !dead && enabled,
      isMounted: () => Boolean(styleEl && styleEl.isConnected !== false),
    };
  }

  try { G.__agPrismNativeSkin?.destroy?.(); } catch {}
  const inst = typeof document !== 'undefined' ? createNativeSkinController() : null;
  const api = inst ? Object.assign(inst, { createNativeSkinController }) : { createNativeSkinController };
  G.__agPrismNativeSkin = api;
  if (typeof window !== 'undefined' && window && window !== G) window.__agPrismNativeSkin = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this);
