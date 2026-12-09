/* @ds-bundle: {"format":4,"namespace":"VaseSignDesignSystem_f44fb7","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"DocRow","sourcePath":"components/core/DocRow.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"StatCard","sourcePath":"components/core/StatCard.jsx"},{"name":"StatusBadge","sourcePath":"components/core/StatusBadge.jsx"}],"sourceHashes":{"components/core/Button.jsx":"cce3a66e9cdf","components/core/Card.jsx":"73a7aac8ee37","components/core/DocRow.jsx":"2ba4b8db787d","components/core/Input.jsx":"c8950146687f","components/core/StatCard.jsx":"afaa9be430bd","components/core/StatusBadge.jsx":"eca9bc5bf56a","ui_kits/vasesign-app/App.jsx":"851dcc8537cf","ui_kits/vasesign-app/AppShell.jsx":"fdec31dc6f1a","ui_kits/vasesign-app/Marketing.jsx":"6d5fe638a86a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.VaseSignDesignSystem_f44fb7 = window.VaseSignDesignSystem_f44fb7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  ...props
}) {
  const base = {
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    border: 'none',
    cursor: 'pointer',
    borderRadius: 'var(--r-md)',
    transition: 'filter 150ms var(--ease-out), transform 80ms var(--ease-out), background 150ms var(--ease-out)',
    lineHeight: 1
  };
  const sizes = {
    sm: {
      height: 32,
      padding: '0 12px',
      fontSize: 13
    },
    md: {
      height: 44,
      padding: '0 18px',
      fontSize: 14
    },
    lg: {
      height: 52,
      padding: '0 24px',
      fontSize: 15
    }
  };
  const variants = {
    primary: {
      background: 'linear-gradient(180deg, var(--gold-300) 0%, var(--gold-500) 100%)',
      color: 'var(--text-on-accent)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25), 0 1px 2px rgba(0,0,0,0.3)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)'
    },
    destructive: {
      background: 'var(--danger)',
      color: '#fff'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      ...base,
      ...sizes[size],
      ...variants[variant]
    }
  }, props), icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  elevated = false,
  style,
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--bg-surface)',
      borderRadius: 'var(--r-lg)',
      border: '1px solid var(--border-hairline)',
      boxShadow: elevated ? 'var(--shadow-inset-hi), var(--shadow-raised)' : 'var(--shadow-inset-hi), var(--shadow-card)',
      padding: 'var(--layout-card-padding)',
      ...style
    }
  }, props), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  ...props
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-body)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    style: {
      width: '100%',
      height: 48,
      padding: '0 14px',
      background: 'var(--bg-surface-sunken)',
      border: `1px solid ${error ? 'var(--danger)' : 'var(--border-strong)'}`,
      borderRadius: 'var(--r-md)',
      fontSize: 14,
      color: 'var(--text-primary)',
      outline: 'none'
    }
  }, props)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 12,
      marginTop: 6,
      color: error ? 'var(--danger)' : 'var(--text-tertiary)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/StatCard.jsx
try { (() => {
function StatCard({
  label,
  value,
  change,
  trend = 'up'
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: 'var(--text-tertiary)',
      marginBottom: 8
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 32,
      fontWeight: 500,
      color: 'var(--text-primary)',
      lineHeight: 1
    }
  }, value), change && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      fontWeight: 600,
      marginTop: 8,
      color: trend === 'up' ? 'var(--success)' : 'var(--danger)'
    }
  }, trend === 'up' ? '▲' : '▼', " ", change));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/core/StatusBadge.jsx
try { (() => {
const variants = {
  signed: {
    bg: 'var(--success-soft)',
    fg: 'var(--success)',
    label: 'Signed'
  },
  pending: {
    bg: 'var(--warning-soft)',
    fg: 'var(--warning)',
    label: 'Pending'
  },
  rejected: {
    bg: 'var(--danger-soft)',
    fg: 'var(--danger)',
    label: 'Rejected'
  },
  draft: {
    bg: 'var(--bg-surface-raised)',
    fg: 'var(--text-tertiary)',
    label: 'Draft'
  },
  info: {
    bg: 'var(--info-soft)',
    fg: 'var(--info)',
    label: 'Info'
  }
};
function StatusBadge({
  status = 'draft',
  children
}) {
  const v = variants[status] || variants.draft;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      padding: '4px 10px',
      borderRadius: 'var(--r-full)',
      background: v.bg,
      color: v.fg,
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: v.fg,
      flexShrink: 0
    }
  }), children || v.label);
}
Object.assign(__ds_scope, { StatusBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatusBadge.jsx", error: String((e && e.message) || e) }); }

// components/core/DocRow.jsx
try { (() => {
function DocRow({
  name,
  meta,
  status = 'draft'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: '14px 16px',
      borderBottom: '1px solid var(--border-hairline)',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 0,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--r-md)',
      background: 'var(--accent-soft)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--accent)',
      fontSize: 14,
      flexShrink: 0
    }
  }, "\u2398"), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--text-tertiary)',
      marginTop: 4,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, meta))), /*#__PURE__*/React.createElement(__ds_scope.StatusBadge, {
    status: status
  }));
}
Object.assign(__ds_scope, { DocRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/DocRow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/vasesign-app/App.jsx
try { (() => {
// VaseSign UI Kit — root app: click-through marketing → login → dashboard → documents → signing
function DashboardScreen() {
  const {
    StatCard,
    Card,
    DocRow
  } = window.VaseSignDesignSystem_f44fb7;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Total Documents",
    value: "247",
    change: "+12%",
    trend: "up"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Sent for Signing",
    value: "38",
    change: "+8%",
    trend: "up"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Completed",
    value: "189",
    change: "+23%",
    trend: "up"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Awaiting Action",
    value: "14",
    change: "-5%",
    trend: "down"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)',
      marginBottom: 12
    }
  }, "Recent documents"), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(DocRow, {
    name: "Lease Agreement.pdf",
    meta: "Updated 2h ago",
    status: "pending"
  }), /*#__PURE__*/React.createElement(DocRow, {
    name: "NDA \u2014 Acme Partners.pdf",
    meta: "Signed 1d ago",
    status: "signed"
  }), /*#__PURE__*/React.createElement(DocRow, {
    name: "Board Resolution Q2.pdf",
    meta: "Draft",
    status: "draft"
  }))));
}
function DocumentsScreen() {
  const {
    Card,
    DocRow,
    Button
  } = window.VaseSignDesignSystem_f44fb7;
  const docs = [['Lease Agreement.pdf', 'Updated 2h ago', 'pending'], ['NDA — Acme Partners.pdf', 'Signed 1d ago', 'signed'], ['Board Resolution Q2.pdf', 'Draft', 'draft'], ['Vendor Contract — Renewal.pdf', 'Rejected by signer', 'rejected'], ['Employment Offer — J. Naidoo.pdf', 'Signed 4d ago', 'signed']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, "All documents"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm"
  }, "New document")), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 0
    }
  }, docs.map(([name, meta, status]) => /*#__PURE__*/React.createElement(DocRow, {
    key: name,
    name: name,
    meta: meta,
    status: status
  }))));
}
function SigningScreen() {
  const {
    Card,
    Button
  } = window.VaseSignDesignSystem_f44fb7;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    elevated: true,
    style: {
      maxWidth: 520,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--accent)',
      marginBottom: 8
    }
  }, "Signature required"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, "Lease Agreement.pdf"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-secondary)',
      marginTop: 4
    }
  }, "Requested by Thandiwe M. \xB7 Step 2 of 3"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      border: '2px dashed var(--border-strong)',
      borderRadius: 10,
      padding: '40px 24px',
      textAlign: 'center',
      background: 'var(--bg-surface-sunken)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--accent)'
    }
  }, "Signature field"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-tertiary)',
      marginTop: 6
    }
  }, "Click to draw or type your signature")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    style: {
      flex: 1
    }
  }, "Decline"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    style: {
      flex: 1
    }
  }, "Sign document"))));
}
function LoginScreen({
  onLogin
}) {
  const {
    Card,
    Input,
    Button
  } = window.VaseSignDesignSystem_f44fb7;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    elevated: true,
    style: {
      width: 380
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/vasesign-icon.svg",
    style: {
      width: 44,
      height: 44,
      marginBottom: 12
    },
    alt: "VaseSign"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      fontWeight: 600,
      color: 'var(--text-primary)',
      marginBottom: 4
    }
  }, "Sign in to VaseSign"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-secondary)',
      marginBottom: 20
    }
  }, "Sign with certainty"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email address",
    placeholder: "you@company.co.za"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    type: "password",
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: onLogin,
    style: {
      marginTop: 4
    }
  }, "Sign in"))));
}
function App() {
  const [screen, setScreen] = React.useState('marketing');
  const [appScreen, setAppScreen] = React.useState('dashboard');
  if (screen === 'marketing') {
    return /*#__PURE__*/React.createElement("div", {
      className: "theme-ink"
    }, /*#__PURE__*/React.createElement(MarketingNavbar, {
      onSignIn: () => setScreen('login')
    }), /*#__PURE__*/React.createElement(MarketingHero, {
      onStart: () => setScreen('login')
    }), /*#__PURE__*/React.createElement(MarketingFooter, null));
  }
  if (screen === 'login') {
    return /*#__PURE__*/React.createElement("div", {
      className: "theme-ink"
    }, /*#__PURE__*/React.createElement(LoginScreen, {
      onLogin: () => setScreen('app')
    }));
  }
  const titles = {
    dashboard: 'Dashboard',
    documents: 'Documents',
    signing: 'Signing ceremony'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "theme-ink",
    style: {
      display: 'flex',
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement(AppSidebar, {
    active: appScreen,
    onNavigate: setAppScreen
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(AppTopbar, {
    title: titles[appScreen]
  }), appScreen === 'dashboard' && /*#__PURE__*/React.createElement(DashboardScreen, null), appScreen === 'documents' && /*#__PURE__*/React.createElement(DocumentsScreen, null), appScreen === 'signing' && /*#__PURE__*/React.createElement(SigningScreen, null)));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/vasesign-app/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/vasesign-app/AppShell.jsx
try { (() => {
// VaseSign UI Kit — authenticated app shell (sidebar + topbar)
function AppSidebar({
  active,
  onNavigate
}) {
  const items = [{
    key: 'dashboard',
    label: 'Dashboard'
  }, {
    key: 'documents',
    label: 'Documents'
  }, {
    key: 'signing',
    label: 'Signing ceremony'
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 248,
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--border-hairline)',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 8px 20px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/vasesign-logo-dark.svg",
    style: {
      height: 24
    },
    alt: "VaseSign"
  })), items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.key,
    onClick: () => onNavigate(it.key),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: active === it.key ? 600 : 500,
      color: active === it.key ? 'var(--accent)' : 'var(--text-secondary)',
      background: active === it.key ? 'var(--accent-soft)' : 'transparent',
      padding: '10px 12px',
      borderRadius: 10,
      cursor: 'pointer'
    }
  }, it.label)));
}
function AppTopbar({
  title
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 64,
      borderBottom: '1px solid var(--border-hairline)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'var(--bg-surface-raised)',
      border: '1px solid var(--border-strong)'
    }
  }));
}
window.AppSidebar = AppSidebar;
window.AppTopbar = AppTopbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/vasesign-app/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/vasesign-app/Marketing.jsx
try { (() => {
// VaseSign UI Kit — Marketing surfaces (navbar, hero, footer)
function MarketingNavbar({
  onSignIn
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      background: 'rgba(11,18,32,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '0 32px',
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/vasesign-logo-dark.svg",
    style: {
      height: 28
    },
    alt: "VaseSign"
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 28,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Features"), /*#__PURE__*/React.createElement("span", null, "Industries"), /*#__PURE__*/React.createElement("span", null, "AI review"), /*#__PURE__*/React.createElement("span", null, "Feature Shop"), /*#__PURE__*/React.createElement("span", null, "Trust Center")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-primary)',
      cursor: 'pointer'
    },
    onClick: onSignIn
  }, "Sign in"), /*#__PURE__*/React.createElement("button", {
    className: "vs-btn-gold",
    onClick: onSignIn
  }, "Start signing"))));
}
function MarketingHero({
  onStart
}) {
  const stats = [{
    value: '50,000+',
    label: 'Documents signed'
  }, {
    value: '2,400+',
    label: 'Professionals on platform'
  }, {
    value: '61+',
    label: 'Features in the Feature Shop'
  }, {
    value: '< 30s',
    label: 'Typical sign time'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 32px 80px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -200,
      top: 0,
      width: 500,
      height: 500,
      borderRadius: '50%',
      background: 'var(--gold-500)',
      opacity: 0.05,
      filter: 'blur(120px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 8,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--success)',
      color: '#06281d',
      fontSize: 12,
      fontWeight: 600,
      padding: '6px 14px',
      borderRadius: 999,
      whiteSpace: 'nowrap'
    }
  }, "South African digital trust \u2014 free electronic signing included")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 56,
      fontWeight: 600,
      color: 'var(--text-primary)',
      maxWidth: 760,
      margin: '0 auto',
      lineHeight: 1.15,
      letterSpacing: '-0.02em'
    }
  }, "Prepare, sign, verify & evidence \u2014 built for South Africa"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      color: 'var(--text-secondary)',
      maxWidth: 680,
      margin: '24px auto 0',
      lineHeight: 1.7
    }
  }, "VaseSign helps South African businesses prepare, review, send, sign, verify and evidence important documents through ECTA-aware signing workflows, AI document review, and provider-enabled higher-assurance trust services."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      display: 'flex',
      justifyContent: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "vs-btn-gold",
    style: {
      height: 48,
      padding: '0 28px',
      fontSize: 15
    },
    onClick: onStart
  }, "Start signing"), /*#__PURE__*/React.createElement("button", {
    style: {
      height: 48,
      padding: '0 28px',
      borderRadius: 10,
      background: 'transparent',
      border: '1px solid var(--border-strong)',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-body)',
      fontWeight: 600,
      fontSize: 15,
      cursor: 'pointer'
    }
  }, "Explore Trust Center")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 72,
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 32,
      maxWidth: 800,
      margin: '72px auto 0'
    }
  }, stats.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 28,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, s.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-tertiary)',
      marginTop: 4
    }
  }, s.label)))));
}
function MarketingFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--border-hairline)',
      padding: '32px',
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-tertiary)'
    }
  }, "VaseSign by Stars in a Vase Digital Trust \xB7 Sign with certainty");
}
window.MarketingNavbar = MarketingNavbar;
window.MarketingHero = MarketingHero;
window.MarketingFooter = MarketingFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/vasesign-app/Marketing.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.DocRow = __ds_scope.DocRow;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.StatusBadge = __ds_scope.StatusBadge;

})();
