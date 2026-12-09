/* VaseSign — iOS device frame
 * Reference <x-import component-from-global-scope="IOSDevice" from="./ios-frame.jsx">.
 * Wraps each mobile screen (Mobile App Screens ×15) in a Dynamic-Island style
 * iPhone body sized from hint-size (defaults 410×860) with the supplied content
 * clipped inside the display.
 */
function IOSDevice({ children, dark = true, hintSize, width, height, ...rest }) {
  const w = Number(width) || 410;
  const h = Number(height) || 860;
  const shell = dark
    ? { frame: '#0B0F1A', bezel: '#05070D', edge: 'rgba(255,255,255,0.14)' }
    : { frame: '#E8E8ED', bezel: '#C9C9D1', edge: 'rgba(0,0,0,0.12)' };
  return (
    <div
      {...rest}
      style={{
        width: w,
        height: h,
        borderRadius: w * 0.13,
        background: shell.frame,
        border: `2px solid ${shell.edge}`,
        boxShadow: '0 2px 6px rgba(0,0,0,0.35), 0 24px 60px rgba(0,0,0,0.45)',
        padding: 3,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 'none',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: w * 0.11,
          background: shell.bezel,
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* status bar */}
        <div
          style={{
            height: 28,
            flex: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 22px',
            fontFamily: 'var(--font-body, "Plus Jakarta Sans", system-ui, sans-serif)',
            fontSize: 12,
            fontWeight: 700,
            color: dark ? '#EEF1F8' : '#0B1220',
          }}
        >
          <span>9:41</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }} aria-hidden="true">
            <span style={{ display: 'inline-block', width: 14, height: 9, borderRadius: 2, background: 'currentColor', opacity: 0.85 }} />
            <span style={{ display: 'inline-block', width: 9, height: 9, borderRadius: 999, background: 'currentColor', opacity: 0.85 }} />
            <span style={{ display: 'inline-block', width: 20, height: 9, borderRadius: 2.5, border: '1.5px solid currentColor', boxSizing: 'border-box', opacity: 0.85 }} />
          </span>
        </div>
        {children}
        {/* dynamic island */}
        <div
          style={{
            position: 'absolute',
            top: 6,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 118,
            height: 30,
            borderRadius: 999,
            background: '#000',
            pointerEvents: 'none',
          }}
        />
        {/* home indicator */}
        <div
          style={{
            height: 22,
            flex: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              display: 'block',
              width: 118,
              height: 5,
              borderRadius: 999,
              background: dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.45)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

if (typeof window !== 'undefined') {
  window.IOSDevice = IOSDevice;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { IOSDevice };
}
