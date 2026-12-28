(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // lib:react
  var require_react = __commonJS({
    "lib:react"(exports, module) {
      module.exports = window.PSReact;
    }
  });

  // lib:react-dom/client
  var require_client = __commonJS({
    "lib:react-dom/client"(exports, module) {
      module.exports = window.PSReact;
    }
  });

  // src/base.js
  var import_react = __toESM(require_react());
  var import_client = __toESM(require_client());
  var import_react2 = __toESM(require_react());
  var DCLogic = class {
    constructor(p) {
      this.props = p;
      this.state = {};
    }
    setState(n, cb) {
      const s = this.state;
      this.state = { ...s, ...typeof n === "function" ? n(s) : n };
      this.host && this.host.setState((x) => ({ v: x.v + 1 }), cb);
    }
    componentDidMount() {
    }
    componentDidUpdate() {
    }
    componentWillUnmount() {
    }
    renderVals() {
      return {};
    }
  };
  var me = document.currentScript && document.currentScript.src;
  window.PS_AT = me ? me.replace(/[^/]*$/, "") : "";
  var HOME = "platform-studio-home";
  var home = document.getElementById("platform-studio").dataset.page !== "routing";
  var h0 = null;
  try {
    if (home) sessionStorage.setItem(HOME, location.href.split("#")[0]);
    else h0 = sessionStorage.getItem(HOME);
  } catch (e) {
  }
  window.PS_HOME = h0 || window.PS_AT + "index.html";
  if (/[?&]speed/.test(location.search)) {
    const e = document.body.appendChild(document.createElement("div"));
    e.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);max-width:44vw;z-index:99;padding:8px 14px;border-radius:10px;background:#fff;color:#10233f;font:600 15px/1.3 sans-serif;pointer-events:none";
    let gpu = "no 3D";
    try {
      const g = document.createElement("canvas").getContext("webgl"), x = g.getExtension("WEBGL_debug_renderer_info");
      gpu = g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER);
    } catch (x) {
    }
    let n = 0, t0 = performance.now();
    const f = (t) => {
      n++;
      if (t - t0 > 1e3) {
        e.textContent = Math.round(n * 1e3 / (t - t0)) + " frames a second. " + gpu;
        n = 0;
        t0 = t;
      }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
  var start = (Logic, View) => {
    const el = document.getElementById("platform-studio");
    class Host extends import_react.Component {
      constructor(p) {
        super(p);
        this.state = { v: 0 };
        this.l = new Logic(p);
      }
      componentDidMount() {
        this.l.host = this;
        this.l.componentDidMount();
      }
      componentDidUpdate(p) {
        this.l.componentDidUpdate(p);
      }
      componentWillUnmount() {
        this.l.componentWillUnmount();
      }
      render() {
        return View({ ...this.props, ...this.l.renderVals() });
      }
    }
    (0, import_client.createRoot)(el).render((0, import_react2.createElement)(Host, { visitor: el.dataset.visitor || (window.PLATFORM_STUDIO || {}).userName || void 0 }));
  };

  // src/routing-view.js
  var import_react3 = __toESM(require_react());
  var $T = (x) => x == null ? "" : x;
  var routing_view_default = ($v) => (0, import_react3.createElement)(
    "div",
    { className: "rt", style: { fontFamily: "'Schibsted Grotesk', 'Helvetica Neue', Arial, sans-serif", color: "#e8f1f0", background: "#0a1d24", fontSize: "16px", lineHeight: "1.5", minHeight: "1180px" } },
    (0, import_react3.createElement)(
      "header",
      { style: { minHeight: "72px", boxSizing: "border-box", padding: "12px 28px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 28px", borderBottom: "1px solid #24434c" } },
      (0, import_react3.createElement)(
        "a",
        { href: window.PS_HOME, style: { minHeight: "44px", display: "flex", alignItems: "center", gap: "12px", fontSize: "19px", fontWeight: "700", letterSpacing: "-0.01em", color: "#e8f1f0", textDecoration: "none" } },
        (0, import_react3.createElement)(
          "svg",
          { width: "30", height: "30", viewBox: "0 0 30 30", fill: "none", stroke: "#ffb84d", strokeWidth: "1.8", "aria-hidden": "true" },
          (0, import_react3.createElement)("path", { d: "M15 2C23 2 28 8 28 15S22 28 14 28 2 22 2 14 7 2 15 2Z" }),
          (0, import_react3.createElement)("path", { d: "M16 8c4 0 6 3 6 7s-3 7-7 7-7-3-7-7 4-7 8-7Z" }),
          (0, import_react3.createElement)("circle", { cx: "15.500", cy: "15", r: "2", fill: "#ffb84d" })
        ),
        "Platform Studio"
      ),
      (0, import_react3.createElement)(
        "nav",
        { "aria-label": "Where you are", style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0 12px", fontSize: "15px", color: "#9db5b8" } },
        (0, import_react3.createElement)(
          "a",
          { href: window.PS_HOME, style: { color: "#9db5b8", textDecoration: "none", lineHeight: "44px" } },
          "Platform map"
        ),
        (0, import_react3.createElement)(
          "span",
          { "aria-hidden": "true" },
          "/"
        ),
        (0, import_react3.createElement)(
          "span",
          null,
          "Payment Processing"
        ),
        (0, import_react3.createElement)(
          "span",
          { "aria-hidden": "true" },
          "/"
        ),
        (0, import_react3.createElement)(
          "span",
          { style: { color: "#e8f1f0", fontWeight: "600" } },
          "Routing blueprints"
        )
      )
    ),
    (0, import_react3.createElement)(
      "div",
      { style: { padding: "44px 28px 56px", maxWidth: "1560px", margin: "0 auto" } },
      (0, import_react3.createElement)(
        "div",
        { style: { display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 64px", marginBottom: "36px" } },
        (0, import_react3.createElement)(
          "h1",
          { style: { margin: "0", flex: "1 1 420px", fontSize: "clamp(38px, 4.4vw, 60px)", lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "600", textWrap: "balance" } },
          "Every payment takes one of seven blueprints"
        ),
        (0, import_react3.createElement)(
          "p",
          { style: { margin: "0", flex: "1 1 380px", maxWidth: "540px", fontSize: "18px", color: "#b4c8ca" } },
          "A blueprint is one route through the platform: the main API, one of three adapters, then one of three backends. Change the payment and watch the route change, or pick a blueprint to see a payment that takes it."
        )
      ),
      (0, import_react3.createElement)(
        "div",
        { style: { display: "flex", flexWrap: "wrap", gap: "32px" } },
        (0, import_react3.createElement)(
          "section",
          { "aria-label": "The payment", style: { flex: "1 1 270px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" } },
          ($v.groups || []).map((g, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
            "div",
            { role: "group", "aria-label": g?.name },
            (0, import_react3.createElement)(
              "div",
              { style: { fontSize: "15px", fontWeight: "600", color: "#9db5b8", marginBottom: "9px" } },
              g?.name
            ),
            (0, import_react3.createElement)(
              "div",
              { style: { display: "grid", gridTemplateColumns: g?.cols, gap: "8px" } },
              (g?.opts || []).map((o, $i2) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i2 }, (0, import_react3.createElement)(
                "button",
                { className: "opt box", onClick: o?.pick, "aria-pressed": o?.on, disabled: o?.dis, style: { minHeight: "46px", padding: "6px 4px", borderRadius: "12px", border: "1.5px solid " + $T(o?.bd), background: o?.bg, color: o?.c, fontWeight: "600", fontSize: "15px", opacity: o?.op } },
                o?.name
              )))
            )
          ))),
          (0, import_react3.createElement)(
            "button",
            { className: "solid", onClick: $v.send, style: { minHeight: "54px", border: "0", borderRadius: "27px", background: "#ffb84d", color: "#14242a", fontWeight: "700", fontSize: "17px" } },
            $v.sendL
          )
        ),
        (0, import_react3.createElement)(
          "section",
          { "aria-label": "Route", style: { flex: "999 1 600px", minWidth: "0", overflowX: "auto" } },
          (0, import_react3.createElement)(
            "div",
            { style: { position: "relative", minWidth: "720px", aspectRatio: "800/500" } },
            (0, import_react3.createElement)(
              "svg",
              { viewBox: "0 0 800 500", preserveAspectRatio: "none", "aria-hidden": "true", style: { position: "absolute", inset: "0", width: "100%", height: "100%", fill: "none", overflow: "visible" } },
              ($v.all || []).map((w, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)("path", { d: w?.d, stroke: "#4d828b", strokeWidth: "1.300", opacity: w?.o }))),
              (0, import_react3.createElement)("path", { d: $v.route, stroke: "#ffb84d", strokeWidth: "4", strokeLinejoin: "round" }),
              (0, import_react3.createElement)("path", { className: "flow", d: $v.route, pathLength: "100", stroke: "#fff3dc", strokeWidth: "10", strokeLinecap: "round", strokeDasharray: "0.010 99.990" })
            ),
            ($v.heads || []).map((h2, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "div",
              { style: { position: "absolute", top: "0", left: h2?.l, width: "160px", marginLeft: "-80px", textAlign: "center", fontSize: "15px", fontWeight: "600", color: "#9db5b8" } },
              h2?.t
            ))),
            ($v.boxes || []).map((b, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "div",
              { className: "box", style: { position: "absolute", left: b?.l, top: b?.t, width: "150px", height: "88px", margin: "-44px 0 0 -75px", boxSizing: "border-box", padding: "8px 10px", borderRadius: "16px", border: "1.5px solid " + $T(b?.bd), background: b?.bg, color: b?.c, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" } },
              (0, import_react3.createElement)(
                "b",
                { style: { fontSize: "17px", lineHeight: "1.25", fontWeight: "600" } },
                b?.name
              ),
              (0, import_react3.createElement)(
                "span",
                { style: { fontSize: "14px", lineHeight: "1.3", color: b?.c2 } },
                b?.sub
              )
            )))
          )
        ),
        (0, import_react3.createElement)(
          "section",
          { "aria-label": "Why this route", "aria-live": "polite", style: { flex: "1 1 290px", boxSizing: "border-box", background: "#0f2932", borderRadius: "20px", padding: "26px 24px", alignSelf: "flex-start" } },
          (0, import_react3.createElement)(
            "div",
            { className: "swap", key: $v.bp?.id },
            (0, import_react3.createElement)(
              "p",
              { style: { margin: "0", color: "#9db5b8", fontSize: "15px" } },
              "This payment takes"
            ),
            (0, import_react3.createElement)(
              "h2",
              { style: { margin: "2px 0 8px", fontSize: "32px", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600", color: "#ffc46b" } },
              $v.bp?.name
            ),
            (0, import_react3.createElement)(
              "p",
              { style: { margin: "0 0 22px", fontSize: "16px", color: "#b4c8ca" } },
              $v.bp?.about
            )
          ),
          (0, import_react3.createElement)(
            "h3",
            { style: { margin: "0 0 4px", fontSize: "16px", fontWeight: "600" } },
            "Why this route"
          ),
          ($v.why || []).map((y, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
            "div",
            { style: { borderTop: "1px solid #2b4f59", padding: "11px 0" } },
            (0, import_react3.createElement)(
              "div",
              { style: { fontSize: "14px", color: "#9db5b8" } },
              y?.q
            ),
            (0, import_react3.createElement)(
              "div",
              { style: { fontWeight: "600", fontSize: "15px", lineHeight: "1.4" } },
              y?.a
            )
          ))),
          (0, import_react3.createElement)(
            "div",
            { style: { borderTop: "1px solid #2b4f59", paddingTop: "14px", fontWeight: "600", minHeight: "26px", color: $v.stC } },
            $v.status
          )
        )
      ),
      (0, import_react3.createElement)(
        "section",
        { style: { marginTop: "52px" } },
        (0, import_react3.createElement)(
          "h2",
          { style: { margin: "0 0 6px", fontSize: "28px", lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" } },
          "All the combinations"
        ),
        (0, import_react3.createElement)(
          "p",
          { style: { margin: "0 0 20px", color: "#b4c8ca" } },
          "Three adapters and three backends could make nine routes. Seven are in use."
        ),
        (0, import_react3.createElement)(
          "div",
          { style: { overflowX: "auto", padding: "3px" } },
          (0, import_react3.createElement)(
            "div",
            { style: { minWidth: "760px", display: "grid", gridTemplateColumns: "170px repeat(3, minmax(0, 1fr))", gap: "10px" } },
            (0, import_react3.createElement)("span", null),
            ($v.mh || []).map((h2, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "div",
              { style: { padding: "0 4px 4px", fontWeight: "600", color: h2?.c } },
              h2?.t
            ))),
            ($v.cells || []).map((c, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, c?.head ? (0, import_react3.createElement)(
              "div",
              { style: { display: "flex", flexDirection: "column", justifyContent: "center", fontWeight: "600", color: c?.c } },
              c?.name
            ) : null, c?.used ? (0, import_react3.createElement)(
              "button",
              { className: "cell box", onClick: c?.pick, "aria-pressed": c?.on, style: { textAlign: "left", minHeight: "76px", padding: "12px 18px", borderRadius: "14px", border: "1.5px solid " + $T(c?.bd), background: c?.bg, color: c?.c } },
              (0, import_react3.createElement)(
                "span",
                { style: { display: "block", fontWeight: "600", fontSize: "17px", lineHeight: "1.3" } },
                c?.name
              ),
              (0, import_react3.createElement)(
                "span",
                { style: { display: "block", fontSize: "14px", lineHeight: "1.35", color: c?.c2 } },
                c?.sub
              )
            ) : null, c?.none ? (0, import_react3.createElement)(
              "div",
              { style: { minHeight: "76px", boxSizing: "border-box", padding: "12px 18px", borderRadius: "14px", border: "1.5px dashed #2f525b", display: "flex", alignItems: "center", color: "#8da6aa", fontSize: "15px" } },
              "Not used"
            ) : null))
          )
        )
      )
    )
  );

  // src/routing.js
  var A = [["Adapter A", "Online messages"], ["Adapter B", "Store messages"], ["Adapter C", "Special formats"]];
  var K = [["Core One", "Mostly online credit"], ["Core Two", "Mostly debit"], ["Direct", "Straight to the network"]];
  var E = [["Gift card host", "Holds the balance"], ["Card networks", "Visa, Mastercard and more"], ["Debit networks", "PIN and online debit"]];
  var YS = [95, 270, 445];
  var XS = [86, 296, 506, 714];
  var B = [
    { id: "oc", a: 0, k: 0, e: 1, name: "Online credit", sub: "Credit cards, paid online", about: "The everyday route for credit cards used online.", ex: { kind: "online", fund: "credit", brand: "Visa", mer: "std" } },
    { id: "od", a: 0, k: 1, e: 2, name: "Online debit", sub: "Debit cards, paid online", about: "Debit cards used online, handled by the debit core.", ex: { kind: "online", fund: "debit", brand: "Visa", mer: "std" } },
    { id: "sc", a: 1, k: 0, e: 1, name: "Store credit", sub: "Credit cards, in store", about: "Credit cards tapped, dipped or swiped in a store.", ex: { kind: "store", fund: "credit", brand: "Visa", mer: "std" } },
    { id: "sd", a: 1, k: 1, e: 2, name: "Store debit", sub: "Debit cards, in store", about: "Debit cards used in a store, with or without a PIN.", ex: { kind: "store", fund: "debit", brand: "Mastercard", mer: "std" } },
    { id: "ds", a: 1, k: 2, e: 1, name: "Direct store", sub: "Store credit, direct merchants", about: "Skips the cores. The store adapter talks to the network itself.", ex: { kind: "store", fund: "credit", brand: "Visa", mer: "dir" } },
    { id: "gc", a: 2, k: 0, e: 0, name: "Gift card", sub: "Gift cards, anywhere", about: "Gift cards never reach a card network. The gift card host checks the balance.", ex: { kind: "gift", fund: "credit", brand: "Visa", mer: "std" } },
    { id: "do", a: 2, k: 2, e: 1, name: "Direct online", sub: "Online credit, direct merchants", about: "Skips the cores. Adapter C speaks the network’s own format.", ex: { kind: "online", fund: "credit", brand: "Visa", mer: "dir" } }
  ];
  var canDirect = (b) => b === "Visa" || b === "Mastercard";
  var debitOk = (b) => b !== "Amex";
  var find = (p) => {
    if (p.kind === "gift") return "gc";
    const o = p.kind === "online";
    if (p.fund === "debit") return o ? "od" : "sd";
    if (p.mer === "dir" && canDirect(p.brand)) return o ? "do" : "ds";
    return o ? "oc" : "sc";
  };
  var seg = (x1, y1, x2, y2) => {
    const m = (x1 + x2) / 2;
    return `C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
  };
  var Component = class extends DCLogic {
    constructor(p) {
      super(p);
      this.state = { pay: { ...B[0].ex }, hop: 4 };
    }
    componentWillUnmount() {
      clearTimeout(this.t);
    }
    set(o) {
      clearTimeout(this.t);
      const pay = { ...this.state.pay, ...o };
      if (!debitOk(pay.brand)) pay.fund = "credit";
      this.setState({ pay, hop: 4 });
    }
    send() {
      clearTimeout(this.t);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        this.setState({ hop: 5 });
        return;
      }
      const go = (h2) => {
        this.setState({ hop: h2 });
        if (h2 < 3) this.t = setTimeout(() => go(h2 + 1), 620);
        else if (h2 === 3) this.t = setTimeout(() => this.setState({ hop: 5 }), 850);
      };
      go(0);
    }
    renderVals() {
      const p = this.state.pay, hop = this.state.hop, gift = p.kind === "gift", b = B.find((x) => x.id === find(p));
      const opt = (key, v, name, dis) => {
        const on = p[key] === v && !dis;
        return { name, on, dis: !!dis, op: dis ? 0.45 : 1, bd: on ? "#ffb84d" : "#3a5d66", bg: on ? "#3a3420" : "transparent", c: on ? "#ffd391" : "#e8f1f0", pick: () => this.set({ [key]: v }) };
      };
      const groups = [
        { name: "How is it paid?", cols: "repeat(3, minmax(0, 1fr))", opts: [opt("kind", "online", "Online"), opt("kind", "store", "In store"), opt("kind", "gift", "Gift card")] },
        { name: "Credit or debit?", cols: "repeat(2, minmax(0, 1fr))", opts: [opt("fund", "credit", "Credit", gift), opt("fund", "debit", "Debit", gift || !debitOk(p.brand))] },
        { name: "Which brand?", cols: "repeat(2, minmax(0, 1fr))", opts: ["Visa", "Mastercard", "Amex", "Discover"].map((x) => opt("brand", x, x, gift)) },
        { name: "Merchant setup", cols: "repeat(2, minmax(0, 1fr))", opts: [opt("mer", "std", "Standard", gift), opt("mer", "dir", "Direct", gift)] }
      ];
      const pt = [[XS[0], YS[1]], [XS[1], YS[b.a]], [XS[2], YS[b.k]], [XS[3], YS[b.e]]];
      const lit = (i) => hop >= 4 || i <= hop;
      const n = hop >= 4 ? 3 : hop;
      let route = `M${pt[0][0]} ${pt[0][1]}`;
      for (let i = 0; i < Math.min(n + (hop < 3 ? 1 : 0), 3); i++) route += seg(pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1]);
      const uniq = {};
      B.forEach((x) => {
        [[0, 1, 1, x.a], [1, x.a, 2, x.k], [2, x.k, 3, x.e]].forEach((q) => {
          uniq[q.join()] = `M${XS[q[0]]} ${YS[q[1]]}${seg(XS[q[0]], YS[q[1]], XS[q[2]], YS[q[3]])}`;
        });
      });
      const box = (col, row, d, on) => ({ name: d[0], sub: d[1], l: XS[col] / 8 + "%", t: YS[row] / 5 + "%", bd: on ? "#ffb84d" : "#355c66", bg: on ? "#ffb84d" : "#0f2932", c: on ? "#14242a" : "#e8f1f0", c2: on ? "#3d3115" : "#9db5b8" });
      const boxes = [box(0, 1, ["Main API", "One front door"], lit(0))].concat(A.map((d, i) => box(1, i, d, i === b.a && lit(1))), K.map((d, i) => box(2, i, d, i === b.k && lit(2))), E.map((d, i) => box(3, i, d, i === b.e && lit(3))));
      const why = gift ? [{ q: "Is it a gift card?", a: "Yes, so nothing else matters" }] : [{ q: "Is it a gift card?", a: "No" }, { q: "Online or in store?", a: p.kind === "store" ? "In store, so Adapter B" : b.a === 2 ? "Online" : "Online, so Adapter A" }].concat(p.fund === "debit" ? [{ q: "Credit or debit?", a: "Debit, so always Core Two" }] : [{ q: "Credit or debit?", a: "Credit" }, { q: "Can it go direct?", a: p.mer !== "dir" ? "Not set up, so Core One" : canDirect(p.brand) ? b.a === 2 ? "Yes, so Adapter C and no core" : "Yes, so no core" : p.brand + " has no direct link, so Core One" }]);
      const cells = [];
      A.forEach((d, i) => {
        cells.push({ head: true, name: d[0], c: i === b.a ? "#ffc46b" : "#9db5b8" });
        K.forEach((_, j) => {
          const x = B.find((y) => y.a === i && y.k === j);
          if (!x) {
            cells.push({ none: true });
            return;
          }
          const on = x.id === b.id;
          cells.push({ used: true, name: x.name, sub: x.sub, on, bd: on ? "#ffb84d" : "#2f525b", bg: on ? "#ffb84d" : "#0f2932", c: on ? "#14242a" : "#e8f1f0", c2: on ? "#3d3115" : "#9db5b8", pick: () => this.set({ ...x.ex }) });
        });
      });
      const ends = ["The main API has it", A[b.a][0] + " is translating it", K[b.k][0] + (b.k === 2 ? " connection has it" : " has it"), "Waiting for " + E[b.e][0].toLowerCase()];
      return {
        groups,
        boxes,
        why,
        cells,
        route,
        bp: b,
        all: Object.values(uniq).map((d) => ({ d, o: 0.75 })),
        heads: ["Entry", "Adapter", "Backend", "Who approves"].map((t, i) => ({ t, l: XS[i] / 8 + "%" })),
        mh: K.map((k, i) => ({ t: k[0], c: i === b.k ? "#ffc46b" : "#9db5b8" })),
        send: () => this.send(),
        sendL: hop < 4 ? "Sending" : hop === 5 ? "Send it again" : "Send this payment",
        status: hop === 5 ? "Approved" : hop === 4 ? "Ready to send" : ends[hop],
        stC: hop === 5 ? "#8fe0b0" : hop === 4 ? "#9db5b8" : "#ffc46b"
      };
    }
  };
  start(Component, routing_view_default);
})();
