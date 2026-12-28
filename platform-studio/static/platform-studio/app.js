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

  // src/index-view.js
  var import_react3 = __toESM(require_react());
  var $T = (x) => x == null ? "" : x;
  var index_view_default = ($v) => (0, import_react3.createElement)(
    "div",
    { className: $v.rootCls, onKeyDown: $v.esc, style: { fontFamily: "'Instrument Sans', 'Helvetica Neue', Arial, sans-serif", fontSize: "17px", lineHeight: "1.5", color: "#ffffff" } },
    (0, import_react3.createElement)(
      "main",
      { ref: $v.root, className: "world", style: { position: "relative", overflow: "hidden", background: "#030b20" } },
      (0, import_react3.createElement)("img", { src: window.PS_AT + "images/from-the-top.jpg", alt: "", style: { position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", opacity: $v.homeP } }),
      (0, import_react3.createElement)("img", { src: window.PS_AT + "images/airfield.jpg", alt: "", style: { position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", opacity: $v.gateP } }),
      (0, import_react3.createElement)("canvas", { ref: $v.cv, "aria-hidden": "true", style: { position: "absolute", inset: "0", width: "100%", height: "100%", display: "block", opacity: $v.cvO, transition: "opacity .8s" } }),
      (0, import_react3.createElement)("canvas", { ref: $v.ink, "aria-hidden": "true", style: { position: "absolute", inset: "0", width: "100%", height: "100%", display: "block", opacity: $v.cvO, pointerEvents: "none" } }),
      (0, import_react3.createElement)("div", { ref: $v.mist, "aria-hidden": "true", style: { position: "absolute", inset: "0", background: "#a99da8", opacity: "0", pointerEvents: "none" } }),
      ($v.fnl || []).map((g, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
        "button",
        { className: "tag fnl", ref: g?.ref, onClick: g?.go, onMouseEnter: g?.on, onMouseLeave: g?.off, onFocus: g?.on, onBlur: g?.off, style: { position: "absolute", left: "0", top: "0", visibility: "hidden", padding: "6px", border: "0", background: "none", textAlign: "center" } },
        (0, import_react3.createElement)(
          "b",
          { className: "serif", style: { display: "block", maxWidth: "138px", fontSize: "24px", lineHeight: "1.04", letterSpacing: "-0.02em", fontWeight: "500", color: "#ffffff", textWrap: "balance", transition: "color .2s" } },
          g?.name
        )
      ))),
      ($v.fnt || []).map((g, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
        "button",
        { className: "tag", ref: g?.ref, onClick: g?.go, "aria-pressed": g?.sel, style: { position: "absolute", left: "0", top: "0", visibility: "hidden", padding: "3px 4px", minHeight: "34px", border: "0", background: "none", textAlign: "center" } },
        (0, import_react3.createElement)(
          "b",
          { style: { display: "block", maxWidth: "128px", fontSize: "14px", lineHeight: "1.12", fontWeight: "600", color: "#ffd2a0", textWrap: "balance" } },
          g?.name
        )
      ))),
      ($v.sysl || []).map((g, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
        "button",
        { className: "tag", ref: g?.ref, onClick: g?.go, onMouseEnter: g?.on, onMouseLeave: g?.off, onFocus: g?.on, onBlur: g?.off, style: { position: "absolute", left: "0", top: "0", visibility: "hidden", padding: "3px 5px", border: "0", background: "none", textAlign: "center" } },
        (0, import_react3.createElement)(
          "b",
          { style: { display: "block", fontSize: "19px", lineHeight: "1.15", fontWeight: "600", color: "#ffffff", whiteSpace: "nowrap", transition: "color .2s" } },
          g?.nick
        ),
        (0, import_react3.createElement)(
          "i",
          { style: { display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "1.2", fontStyle: "normal", color: "#b9d2f0", whiteSpace: "nowrap" } },
          g?.name
        )
      ))),
      $v.isApron ? (0, import_react3.createElement)(
        import_react3.Fragment,
        null,
        (0, import_react3.createElement)(
          "div",
          { className: "ahead", style: { position: "absolute", left: "8.500%", width: "50%", top: "110px", pointerEvents: "none", textShadow: "0 2px 30px rgba(3,9,28,.8)" } },
          (0, import_react3.createElement)(
            "div",
            { className: $v.headCls },
            (0, import_react3.createElement)(
              "h1",
              { className: "serif big", style: { margin: "0", fontSize: "clamp(44px, 5.600vw, 86px)", lineHeight: ".96", textWrap: "balance" } },
              $v.hello
            ),
            (0, import_react3.createElement)(
              "p",
              { className: "sub", style: { margin: "14px 0 0", fontSize: "22px", lineHeight: "1.4", color: "#d5e4f8" } },
              $v.readySay
            )
          )
        ),
        ($v.picks || []).map((k, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)("button", { className: "pin", "data-off": $v.offD, ref: k?.ref, onClick: k?.go, onMouseEnter: k?.on, onMouseLeave: k?.out, onFocus: k?.on, onBlur: k?.out, "aria-label": k?.aria, style: { position: "absolute", left: "0", top: "0", visibility: "hidden", padding: "0", border: "0", borderRadius: "12px", background: "none" } }))),
        (0, import_react3.createElement)(
          "div",
          { className: "pickrow", "data-off": $v.offD, style: { display: "none", position: "absolute", left: "16px", right: "16px", bottom: "66px", gap: "10px" } },
          ($v.picks || []).map((k, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
            "button",
            { className: "solid", onClick: k?.go, style: { flex: "1", minHeight: "86px", padding: "12px 14px", border: "0", borderRadius: "20px", background: k?.sbg, color: k?.sc, textAlign: "center" } },
            (0, import_react3.createElement)(
              "b",
              { style: { display: "block", fontSize: "19px", lineHeight: "1.2", fontWeight: "600" } },
              k?.name
            ),
            (0, import_react3.createElement)(
              "span",
              { style: { display: "block", marginTop: "3px", fontSize: "15px", lineHeight: "1.3", color: k?.sc2 } },
              k?.say
            )
          )))
        ),
        (0, import_react3.createElement)(
          "div",
          { className: "afoot", style: { position: "absolute", left: "4.500%", right: "4.500%", bottom: "20px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0 26px" } },
          $v.naming ? (0, import_react3.createElement)(
            "label",
            { htmlFor: "cardname", style: { display: "flex", alignItems: "center", gap: "12px", fontSize: "16px", color: "#d5e4f8" } },
            "Name on the card",
            (0, import_react3.createElement)("input", { id: "cardname", value: $v.nameV ?? "", onInput: $v.rename, maxLength: "22", autoComplete: "off", style: { width: "200px", boxSizing: "border-box", minHeight: "46px", padding: "0 16px", border: "1px solid #7fa6d6", borderRadius: "12px", background: "rgba(6,20,47,.8)", color: "#ffffff", fontSize: "17px" } })
          ) : null,
          $v.notNaming ? (0, import_react3.createElement)(
            "button",
            { className: "quiet", onClick: $v.startName, style: { minHeight: "44px", padding: "0", border: "0", background: "none", fontSize: "16px", color: "#b9cfec" } },
            "Not ",
            $v.who,
            "? Change the name"
          ) : null,
          (0, import_react3.createElement)(
            "span",
            { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0 26px" } },
            $v.asks ? (0, import_react3.createElement)(
              "button",
              { className: "quiet", onClick: $v.flipMove, style: { minHeight: "44px", padding: "0", border: "0", background: "none", fontSize: "16px", color: "#b9cfec" } },
              $v.moveL
            ) : null,
            $v.canReplay ? (0, import_react3.createElement)(
              "button",
              { className: "quiet", onClick: $v.replay, style: { minHeight: "44px", padding: "0", border: "0", background: "none", fontSize: "16px", color: "#b9cfec" } },
              "Play the opening again"
            ) : null,
            $v.hasLast ? (0, import_react3.createElement)(
              "button",
              { className: "quiet", onClick: $v.goLast, style: { minHeight: "44px", padding: "0", border: "0", background: "none", color: "#ffffff", fontSize: "16px", textDecoration: "underline", textUnderlineOffset: "5px", textDecorationThickness: "1px" } },
              "Back to ",
              $v.lastName
            ) : null
          )
        )
      ) : null,
      $v.isSeat ? (0, import_react3.createElement)(
        "div",
        { className: "seat", style: { position: "absolute", left: $v.seatL, top: "15%", width: "min(560px, 46%)", textShadow: "0 2px 26px rgba(3,9,28,.85)" } },
        (0, import_react3.createElement)(
          "div",
          { className: "rise3" },
          (0, import_react3.createElement)(
            "h1",
            { className: "serif big", style: { margin: "0", fontSize: "clamp(44px, 5.600vw, 86px)", lineHeight: ".96" } },
            "Tap your card"
          ),
          (0, import_react3.createElement)(
            "p",
            { className: "sub", style: { margin: "14px 0 0", maxWidth: "420px", fontSize: "21px", lineHeight: "1.42", color: "#d5e4f8" } },
            $v.seatSay
          ),
          (0, import_react3.createElement)(
            "div",
            { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 22px", marginTop: "22px" } },
            (0, import_react3.createElement)(
              "button",
              { className: "solid", onClick: $v.tap, style: { minHeight: "56px", padding: "0 30px", border: "0", borderRadius: "28px", background: "#ffffff", color: "#0a2348", fontSize: "18px", fontWeight: "600" } },
              "Tap and go"
            ),
            (0, import_react3.createElement)(
              "button",
              { className: "quiet", onClick: $v.again, style: { minHeight: "44px", padding: "0", border: "0", background: "none", fontSize: "16px", color: "#d5e4f8", textDecoration: "underline", textUnderlineOffset: "5px", textDecorationThickness: "1px" } },
              "Choose again"
            )
          )
        )
      ) : null,
      $v.hasCount ? (0, import_react3.createElement)(
        "div",
        { "aria-live": "assertive", style: { position: "absolute", left: "0", right: "0", top: "33%", transform: "translateY(-50%)", textAlign: "center", pointerEvents: "none" } },
        (0, import_react3.createElement)(
          "span",
          { className: "serif cnt", key: $v.cnt, style: { display: "inline-block", fontSize: "clamp(150px, 22vw, 320px)", lineHeight: "1", textShadow: "0 0 60px rgba(120,180,255,.55)" } },
          $v.cnt
        )
      ) : null,
      $v.isFly ? (0, import_react3.createElement)(
        import_react3.Fragment,
        null,
        (0, import_react3.createElement)(
          "div",
          { className: "capbox", "aria-live": "polite", style: { position: "absolute", left: "50%", top: $v.capT, zIndex: "2", transform: "translateX(-50%)", width: "min(820px, 90%)", textAlign: "center" } },
          $v.f?.show ? (0, import_react3.createElement)(
            "div",
            { className: "cap", key: $v.f?.key, style: { position: "relative", textShadow: "0 2px 22px rgba(4,14,36,.75), 0 0 3px rgba(4,14,36,.35)" } },
            (0, import_react3.createElement)("span", { className: "scrim", "aria-hidden": "true" }),
            (0, import_react3.createElement)(
              "h1",
              { className: "serif big", style: { margin: "0", fontSize: "clamp(42px, min(5.2vw, 8.4vh), 78px)", lineHeight: ".94", textWrap: "balance" } },
              $v.f?.big
            ),
            (0, import_react3.createElement)(
              "p",
              { className: "sub", style: { margin: "10px 0 0", fontSize: "24px", fontWeight: "500", lineHeight: "1.42", color: "#ffffff" } },
              $v.f?.say
            )
          ) : null
        ),
        $v.hasEight ? (0, import_react3.createElement)(
          import_react3.Fragment,
          null,
          (0, import_react3.createElement)("div", { "aria-hidden": "true", className: "shade fade", "data-drop": $v.dropA, style: { position: "absolute", left: "0", right: "0", bottom: "0", height: "170px", background: "linear-gradient(to top, rgba(3,10,28,.85), rgba(3,10,28,0))", pointerEvents: "none" } }),
          $v.t?.fly ? (0, import_react3.createElement)("span", { className: "spk", key: $v.t?.key, "aria-hidden": "true" }) : null,
          (0, import_react3.createElement)(
            "div",
            { className: "tk", "data-ok": $v.t?.ok, "data-drop": $v.dropA, style: { "--dx": $v.dx, "--dy": $v.dy, position: "absolute", left: "calc(50% - 126px)", bottom: "50px", width: "252px", height: "156px", boxSizing: "border-box", padding: "16px 18px 14px", borderRadius: "17px", background: "linear-gradient(135deg, #1b6fdc, #0b479f 58%, #0a2f6e)", display: "flex", flexDirection: "column", justifyContent: "space-between" } },
            (0, import_react3.createElement)(
              "div",
              { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px" } },
              (0, import_react3.createElement)(
                "span",
                { className: "serif", style: { fontSize: "22px", lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "500" } },
                $v.who2
              ),
              (0, import_react3.createElement)(
                "b",
                { style: { fontSize: "19px", lineHeight: "1.1", fontWeight: "600", fontVariantNumeric: "tabular-nums" } },
                "$4.50"
              )
            ),
            (0, import_react3.createElement)(
              "span",
              { className: "tkn swap", key: $v.t?.num, style: { fontSize: "15px", lineHeight: "1.2", color: "#d5e6fb", fontVariantNumeric: "tabular-nums", letterSpacing: ".02em" } },
              $v.t?.num
            ),
            (0, import_react3.createElement)(
              "div",
              null,
              (0, import_react3.createElement)(
                "div",
                { className: "mks2", style: { display: "flex", gap: "5px", height: "24px" } },
                ($v.t?.marks || []).map((m, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                  "span",
                  { className: "mk2", style: { width: "24px", height: "24px", borderRadius: "50%", background: m?.bg, color: m?.c, display: "flex", alignItems: "center", justifyContent: "center" } },
                  (0, import_react3.createElement)(
                    "svg",
                    { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.600", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    (0, import_react3.createElement)("path", { d: m?.d })
                  )
                )))
              ),
              (0, import_react3.createElement)(
                "b",
                { className: "tks", key: $v.t?.say, style: { display: "block", marginTop: "7px", fontSize: "16px", lineHeight: "1.15", fontWeight: "600", whiteSpace: "nowrap" } },
                $v.t?.say
              )
            )
          ),
          (0, import_react3.createElement)(
            "div",
            { className: "eight fade", "data-drop": $v.dropA, "aria-hidden": "true", style: { position: "absolute", left: "50%", bottom: "22px", transform: "translateX(-50%)", display: "flex", gap: "15px" } },
            ($v.eight || []).map((e, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)("span", { style: { width: "9px", height: "9px", borderRadius: "50%", background: e?.bg, boxShadow: e?.sh, transition: "background-color .4s, box-shadow .4s" } })))
          )
        ) : null,
        (0, import_react3.createElement)(
          "button",
          { className: "quiet skipb", onClick: $v.skip, style: { position: "absolute", right: "4.500%", bottom: "36px", minHeight: "46px", padding: "0 20px", border: "0", borderRadius: "23px", background: "rgba(10,32,72,.72)", fontSize: "16px", fontWeight: "600" } },
          "Skip to the top"
        )
      ) : null,
      $v.isHome ? (0, import_react3.createElement)(
        import_react3.Fragment,
        null,
        (0, import_react3.createElement)(
          "div",
          { className: "topleft", style: { position: "absolute", left: "4.500%", top: "100px", width: "88%", pointerEvents: "none", textShadow: "0 2px 30px rgba(4,14,36,.8)" } },
          (0, import_react3.createElement)(
            "div",
            { className: "rise" },
            (0, import_react3.createElement)(
              "h1",
              { className: "serif big", style: { margin: "0", fontSize: "clamp(42px, 5.200vw, 80px)", lineHeight: ".96", textWrap: "balance" } },
              "Every payment, in eight steps"
            ),
            (0, import_react3.createElement)(
              "p",
              { className: "sub", style: { margin: "14px 0 0", fontSize: "21px", lineHeight: "1.4", color: "#dbe7f7" } },
              "Pick a step to see the systems behind it."
            )
          )
        ),
        (0, import_react3.createElement)(
          "button",
          { className: "solid rise2 downb", onClick: $v.down, style: { position: "absolute", left: "4.500%", bottom: "30px", minHeight: "58px", padding: "0 26px 0 22px", border: "0", borderRadius: "29px", background: "#ffffff", color: "#0a2348", fontSize: "18px", fontWeight: "600", display: "flex", alignItems: "center", gap: "12px" } },
          (0, import_react3.createElement)(
            "svg",
            { width: "18", height: "18", viewBox: "0 0 20 20", fill: "none", stroke: "#0a5cc0", strokeWidth: "2.600", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
            (0, import_react3.createElement)("path", { d: "M10 3v13M4 10.500l6 6 6-6" })
          ),
          "Show me all the systems"
        )
      ) : null,
      $v.isMap ? (0, import_react3.createElement)(
        import_react3.Fragment,
        null,
        (0, import_react3.createElement)(
          "div",
          { className: "topleft", key: $v.m?.key, style: { position: "absolute", left: "4.500%", top: "98px", width: "min(860px, 74%)", pointerEvents: "none", textShadow: "0 2px 30px rgba(4,14,36,.8)" } },
          (0, import_react3.createElement)(
            "div",
            { className: "swap" },
            (0, import_react3.createElement)(
              "h1",
              { className: "serif big", style: { margin: "0", fontSize: "clamp(38px, 4.400vw, 66px)", lineHeight: ".98" } },
              $v.m?.big
            ),
            (0, import_react3.createElement)(
              "p",
              { className: "sub", style: { margin: "10px 0 0", fontSize: "20px", lineHeight: "1.4", color: "#dbe7f7" } },
              $v.m?.say,
              $v.m?.foc ? (0, import_react3.createElement)(
                import_react3.Fragment,
                null,
                " ",
                (0, import_react3.createElement)(
                  "button",
                  { className: "quiet", onClick: $v.m?.all, style: { pointerEvents: "auto", minHeight: "44px", padding: "0 4px", border: "0", background: "none", fontSize: "18px", color: "#ffd2a0", textDecoration: "underline", textUnderlineOffset: "5px", textDecorationThickness: "1px" } },
                  "Show all eight"
                )
              ) : null
            )
          )
        ),
        (0, import_react3.createElement)(
          "div",
          { className: "pager", style: { display: "none", position: "absolute", left: "16px", right: "16px", bottom: "20px", alignItems: "center", justifyContent: "space-between", gap: "12px" } },
          (0, import_react3.createElement)(
            "button",
            { className: "quiet", onClick: $v.m?.prev, "aria-label": "Step before", style: { width: "52px", height: "52px", border: "0", borderRadius: "50%", background: "rgba(30,72,140,.9)", display: "flex", alignItems: "center", justifyContent: "center" } },
            (0, import_react3.createElement)(
              "svg",
              { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "#ffffff", strokeWidth: "2.200", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
              (0, import_react3.createElement)("path", { d: "M12 4l-6 6 6 6" })
            )
          ),
          (0, import_react3.createElement)(
            "span",
            { style: { fontSize: "16px", color: "#dbe7f7" } },
            "Step ",
            $v.m?.n,
            " of 8"
          ),
          (0, import_react3.createElement)(
            "button",
            { className: "quiet", onClick: $v.m?.next, "aria-label": "Next step", style: { width: "52px", height: "52px", border: "0", borderRadius: "50%", background: "rgba(30,72,140,.9)", display: "flex", alignItems: "center", justifyContent: "center" } },
            (0, import_react3.createElement)(
              "svg",
              { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "#ffffff", strokeWidth: "2.200", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
              (0, import_react3.createElement)("path", { d: "M8 4l6 6-6 6" })
            )
          )
        )
      ) : null,
      $v.hasPaper ? (0, import_react3.createElement)(
        "div",
        { className: "day paper scroll", ref: $v.paper, "data-st": $v.st, onScroll: $v.onScroll, style: { position: "absolute", inset: "0", overflowY: "auto", overflowX: "hidden", zIndex: "3", background: "#e6eff8", color: "#10233f", "--mx": $v.mx, "--my": $v.my } },
        (0, import_react3.createElement)(
          "section",
          { className: "stage", style: { position: "relative", minHeight: "100%", boxSizing: "border-box", padding: "94px 13.500% 22px 4.500%", display: "flex", flexDirection: "column", background: "linear-gradient(to bottom, #d3e3f3, #edf4fa 55%, #f3f7fb)" } },
          (0, import_react3.createElement)(
            "div",
            { style: { display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "14px 30px" } },
            (0, import_react3.createElement)(
              "div",
              { className: "swap", key: $v.s?.id, style: { minWidth: "0" } },
              (0, import_react3.createElement)(
                "p",
                { style: { margin: "0", fontSize: "17px", fontWeight: "600", color: "#8a4a1c" } },
                $v.s?.step
              ),
              (0, import_react3.createElement)(
                "h1",
                { className: "serif sysh", style: { margin: "2px 0 0", fontSize: "clamp(44px, 4.600vw, 68px)", lineHeight: ".98" } },
                $v.s?.nick
              ),
              (0, import_react3.createElement)(
                "p",
                { className: "sysline", style: { margin: "8px 0 0", fontSize: "19px", lineHeight: "1.4", color: "#2c4264" } },
                (0, import_react3.createElement)(
                  "b",
                  { style: { fontWeight: "600", color: "#10233f" } },
                  $v.s?.name
                ),
                " ",
                $v.s?.line
              )
            ),
            (0, import_react3.createElement)(
              "div",
              { className: "sysr", style: { display: "flex", gap: "10px", flex: "none" } },
              (0, import_react3.createElement)(
                "button",
                { className: "solid", onClick: $v.d?.play, style: { minHeight: "52px", padding: "0 24px 0 20px", border: "0", borderRadius: "26px", background: "#0a5cc0", color: "#ffffff", fontSize: "17px", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", whiteSpace: "nowrap" } },
                (0, import_react3.createElement)(
                  "svg",
                  { width: "16", height: "16", viewBox: "0 0 18 18", fill: "#ffffff", "aria-hidden": "true" },
                  (0, import_react3.createElement)("path", { d: $v.d?.playD })
                ),
                $v.d?.playL
              ),
              (0, import_react3.createElement)(
                "button",
                { className: "quiet", onClick: $v.toGround, style: { minHeight: "52px", padding: "0 22px", border: "0", borderRadius: "26px", background: "#ffffff", color: "#10233f", fontSize: "17px", fontWeight: "600", whiteSpace: "nowrap", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" } },
                "Explore",
                (0, import_react3.createElement)(
                  "svg",
                  { width: "16", height: "16", viewBox: "0 0 20 20", fill: "none", stroke: "#0a5cc0", strokeWidth: "2.600", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                  (0, import_react3.createElement)("path", { d: "M10 3v13M4 10.500l6 6 6-6" })
                )
              )
            )
          ),
          (0, import_react3.createElement)(
            "div",
            { className: "plan", ref: $v.plan, "data-st": $v.st, key: $v.d?.key, style: { position: "relative", flex: "1 1 auto", minHeight: "372px", margin: "18px 0 16px", "--bx": $v.d?.ox, "--by": $v.d?.oy, "--ph": $v.d?.ph } },
            (0, import_react3.createElement)("div", { className: "bx", style: { position: "absolute", left: $v.d?.bx, top: $v.d?.by, width: $v.d?.bw, height: $v.d?.bh, boxSizing: "border-box", borderRadius: "26px", background: "#ffffff", boxShadow: "0 18px 60px rgba(28,66,120,.13)" } }),
            (0, import_react3.createElement)(
              "svg",
              { "aria-hidden": "true", width: $v.d?.w, height: $v.d?.h, style: { position: "absolute", left: "0", top: "0", overflow: "visible" }, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" },
              ($v.d?.edges || []).map((e, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                "g",
                { className: "eg", style: { animationDelay: e?.dl } },
                (0, import_react3.createElement)("path", { className: e?.cls, d: e?.d, pathLength: e?.pl, stroke: e?.c, strokeWidth: e?.w, strokeDasharray: e?.da, style: { animationDelay: e?.dl, transition: "stroke .3s" } }),
                (0, import_react3.createElement)("path", { d: e?.tip, fill: e?.c, stroke: "none", style: { transition: "fill .3s" } })
              )))
            ),
            ($v.d?.labels || []).map((l, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "span",
              { className: "eg", style: { position: "absolute", left: l?.x, top: l?.y, transform: "translate(" + $T(l?.tx) + ", " + $T(l?.ty) + ")", fontSize: "14px", lineHeight: "1.15", fontWeight: "500", color: "#35537c", whiteSpace: "nowrap", animationDelay: ".7s" } },
              l?.t
            ))),
            ($v.d?.ext || []).map((n, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "button",
              { className: "ext nd", onClick: n?.go, disabled: n?.dis, style: { position: "absolute", left: n?.x, top: n?.y, width: n?.w, height: n?.h, boxSizing: "border-box", padding: "6px 12px", border: "0", borderRadius: "16px", background: n?.bg, color: n?.c, textAlign: n?.al, display: "flex", flexDirection: n?.fd, alignItems: "center", justifyContent: n?.jc, gap: "10px", animationDelay: n?.dl, cursor: n?.cur } },
              (0, import_react3.createElement)("span", { "aria-hidden": "true", style: { flex: "none", width: "10px", height: "10px", borderRadius: "50%", background: n?.dot, boxShadow: "0 0 0 5px " + $T(n?.ring) } }),
              (0, import_react3.createElement)(
                "span",
                { style: { minWidth: "0" } },
                (0, import_react3.createElement)(
                  "b",
                  { style: { display: "block", fontSize: n?.fs, lineHeight: "1.15", fontWeight: "600" } },
                  n?.name
                ),
                (0, import_react3.createElement)(
                  "span",
                  { className: "nt", style: { display: "block", marginTop: "2px", fontSize: "13.500px", lineHeight: "1.2", color: n?.c2 } },
                  n?.sub
                )
              )
            ))),
            ($v.d?.nodes || []).map((n, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "button",
              { className: "box nd", onClick: n?.go, "aria-pressed": n?.on, style: { position: "absolute", left: n?.x, top: n?.y, width: n?.w, height: n?.h, boxSizing: "border-box", padding: n?.pad, border: "0", borderRadius: "16px", background: n?.bg, color: n?.c, boxShadow: n?.sh, textAlign: n?.al, display: "flex", flexDirection: n?.fd, alignItems: "center", justifyContent: n?.jc, gap: n?.gap, opacity: n?.o, animationDelay: n?.dl } },
              (0, import_react3.createElement)(
                "span",
                { "aria-hidden": "true", style: { flex: "none", width: n?.iw, height: n?.iw, borderRadius: "11px", background: n?.ibg, color: n?.ic, display: "flex", alignItems: "center", justifyContent: "center" } },
                (0, import_react3.createElement)(
                  "svg",
                  { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.900", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                  (0, import_react3.createElement)("path", { d: n?.icon })
                )
              ),
              (0, import_react3.createElement)(
                "span",
                { style: { minWidth: "0" } },
                (0, import_react3.createElement)(
                  "b",
                  { style: { display: "block", fontSize: n?.fs, lineHeight: "1.15", fontWeight: "600" } },
                  n?.name
                ),
                (0, import_react3.createElement)(
                  "span",
                  { className: "nt", style: { display: "block", marginTop: "2px", fontSize: "13.500px", lineHeight: "1.2", color: n?.c2 } },
                  n?.tech
                )
              )
            ))),
            $v.d?.ride ? (0, import_react3.createElement)("span", { className: "dot", key: $v.d?.rk, "aria-hidden": "true", style: { position: "absolute", left: "0", top: "0", width: "18px", height: "18px", borderRadius: "50%", background: "#ff8a3c", boxShadow: "0 0 0 6px rgba(255,138,60,.28), 0 0 22px 6px rgba(255,138,60,.5)", offsetPath: $v.d?.rp, pointerEvents: "none" } }) : null
          ),
          (0, import_react3.createElement)(
            "div",
            { className: "say", "data-on": $v.d?.onq, "aria-live": "polite", style: { flex: "none", minHeight: "98px", boxSizing: "border-box", padding: "16px 22px", borderRadius: "20px", background: $v.d?.sbg, color: $v.d?.sc, display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: "24px", alignItems: "center", transition: "background-color .3s" } },
            (0, import_react3.createElement)(
              "div",
              { className: "swap", key: $v.d?.sk },
              (0, import_react3.createElement)(
                "p",
                { style: { margin: "0", fontSize: "20px", lineHeight: "1.3", fontWeight: "600" } },
                $v.d?.sn,
                (0, import_react3.createElement)(
                  "span",
                  { style: { marginLeft: "10px", fontSize: "16px", fontWeight: "400", color: $v.d?.sc2 } },
                  $v.d?.st
                )
              ),
              (0, import_react3.createElement)(
                "p",
                { style: { margin: "4px 0 0", maxWidth: "760px", fontSize: "18px", lineHeight: "1.4", color: $v.d?.sc3 } },
                $v.d?.ss
              )
            ),
            (0, import_react3.createElement)(
              "div",
              { style: { display: "flex", alignItems: "center", gap: "10px" } },
              $v.d?.sub ? (0, import_react3.createElement)(
                "button",
                { className: "solid", onClick: $v.d?.goSub, style: { minHeight: "48px", padding: "0 22px", border: "0", borderRadius: "24px", background: "#ffffff", color: "#0a2348", fontSize: "17px", fontWeight: "600", whiteSpace: "nowrap" } },
                "Look inside"
              ) : null,
              $v.d?.isLegend ? (0, import_react3.createElement)(
                "span",
                { className: "nt", style: { display: "flex", gap: "20px", fontSize: "15px", color: "#35537c" } },
                (0, import_react3.createElement)(
                  "span",
                  { style: { display: "flex", alignItems: "center", gap: "8px" } },
                  (0, import_react3.createElement)(
                    "svg",
                    { width: "34", height: "10", viewBox: "0 0 34 10", fill: "none", stroke: "#5a86bd", strokeWidth: "2", "aria-hidden": "true" },
                    (0, import_react3.createElement)("path", { d: "M1 5h26" }),
                    (0, import_react3.createElement)("path", { d: "M26 1l7 4-7 4z", fill: "#5a86bd", stroke: "none" })
                  ),
                  "Waits for an answer"
                ),
                (0, import_react3.createElement)(
                  "span",
                  { style: { display: "flex", alignItems: "center", gap: "8px" } },
                  (0, import_react3.createElement)(
                    "svg",
                    { width: "34", height: "10", viewBox: "0 0 34 10", fill: "none", stroke: "#c07a3e", strokeWidth: "2", "aria-hidden": "true" },
                    (0, import_react3.createElement)("path", { d: "M1 5h26", strokeDasharray: "4 5" }),
                    (0, import_react3.createElement)("path", { d: "M26 1l7 4-7 4z", fill: "#c07a3e", stroke: "none" })
                  ),
                  "Sends and moves on"
                )
              ) : null,
              $v.d?.tracing ? (0, import_react3.createElement)(
                import_react3.Fragment,
                null,
                (0, import_react3.createElement)(
                  "span",
                  { style: { fontSize: "16px", color: "#cfe0f5", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" } },
                  $v.d?.tn
                ),
                (0, import_react3.createElement)(
                  "button",
                  { className: "quiet", onClick: $v.d?.prev, "aria-label": "Back one", style: { width: "48px", height: "48px", border: "0", borderRadius: "50%", background: "#1d4f97", display: "flex", alignItems: "center", justifyContent: "center" } },
                  (0, import_react3.createElement)(
                    "svg",
                    { width: "18", height: "18", viewBox: "0 0 20 20", fill: "none", stroke: "#ffffff", strokeWidth: "2.200", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    (0, import_react3.createElement)("path", { d: "M12 4l-6 6 6 6" })
                  )
                ),
                (0, import_react3.createElement)(
                  "button",
                  { className: "quiet", onClick: $v.d?.next, "aria-label": "Next", style: { width: "48px", height: "48px", border: "0", borderRadius: "50%", background: "#1d4f97", display: "flex", alignItems: "center", justifyContent: "center" } },
                  (0, import_react3.createElement)(
                    "svg",
                    { width: "18", height: "18", viewBox: "0 0 20 20", fill: "none", stroke: "#ffffff", strokeWidth: "2.200", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    (0, import_react3.createElement)("path", { d: "M8 4l6 6-6 6" })
                  )
                )
              ) : null
            )
          )
        ),
        (0, import_react3.createElement)(
          "section",
          { ref: $v.ground, "aria-label": "Explore", style: { position: "relative", background: "#f3f7fb" } },
          (0, import_react3.createElement)("img", { className: "skyline", src: window.PS_AT + "images/ground.jpg", alt: "", style: { display: "block", width: "100%", height: "300px", objectFit: "cover", objectPosition: "50% 60%", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 40%, #000 72%, transparent)", maskImage: "linear-gradient(to bottom, transparent, #000 40%, #000 72%, transparent)" } }),
          (0, import_react3.createElement)(
            "div",
            { className: "groundin", style: { padding: "8px 13.500% 64px 4.500%" } },
            (0, import_react3.createElement)(
              "h2",
              { className: "serif", style: { margin: "0", fontSize: "clamp(38px, 4.200vw, 60px)", lineHeight: "1" } },
              "Explore ",
              $v.s?.nick
            ),
            (0, import_react3.createElement)(
              "p",
              { style: { margin: "10px 0 28px", maxWidth: "620px", fontSize: "19px", lineHeight: "1.45", color: "#2c4264" } },
              "Each card opens its own page, made by the people who run this system."
            ),
            (0, import_react3.createElement)(
              "div",
              { className: "cards", style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px" } },
              ($v.s?.cards || []).map((d, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                "button",
                { className: "door", onClick: d?.go, style: { padding: "0", border: "0", borderRadius: "22px", overflow: "hidden", background: "#ffffff", color: "#10233f", textAlign: "left", boxShadow: "0 8px 26px rgba(20,44,84,.1)", display: "flex", flexDirection: "column" } },
                (0, import_react3.createElement)(
                  "span",
                  { className: "art", "aria-hidden": "true", style: { display: "block", width: "100%", height: "190px", background: d?.bg } },
                  (0, import_react3.createElement)(
                    "svg",
                    { viewBox: "0 0 280 118", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid slice", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" },
                    d?.tour ? (0, import_react3.createElement)(
                      "g",
                      null,
                      (0, import_react3.createElement)("path", { d: "M40 82C70 30 108 30 126 66S186 98 240 34", stroke: "#6fb8ff", strokeWidth: "3" }),
                      (0, import_react3.createElement)("path", { d: "M40 82C80 104 150 96 240 34", stroke: "#2f68b0", strokeWidth: "2" }),
                      (0, import_react3.createElement)("circle", { cx: "40", cy: "82", r: "9", fill: "#ffffff" }),
                      (0, import_react3.createElement)("circle", { cx: "126", cy: "66", r: "9", fill: "#ffcf9f" }),
                      (0, import_react3.createElement)("circle", { cx: "240", cy: "34", r: "9", fill: "#ffffff" }),
                      (0, import_react3.createElement)("circle", { cx: "126", cy: "66", r: "19", stroke: "#ffcf9f", strokeWidth: "1.500" })
                    ) : null,
                    d?.play ? (0, import_react3.createElement)(
                      "g",
                      null,
                      (0, import_react3.createElement)("path", { d: "M50 40H230M50 78H230", stroke: "#2f68b0", strokeWidth: "7" }),
                      (0, import_react3.createElement)("path", { d: "M50 40H164M50 78H102", stroke: "#6fb8ff", strokeWidth: "7" }),
                      (0, import_react3.createElement)("circle", { cx: "164", cy: "40", r: "15", fill: "#ffcf9f" }),
                      (0, import_react3.createElement)("circle", { cx: "102", cy: "78", r: "15", fill: "#ffffff" })
                    ) : null,
                    d?.api ? (0, import_react3.createElement)(
                      "g",
                      null,
                      (0, import_react3.createElement)("path", { d: "M46 22h108a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12H66L46 74z", fill: "#ffffff" }),
                      (0, import_react3.createElement)("path", { d: "M234 104V62a12 12 0 0 0-12-12H118", stroke: "none" }),
                      (0, import_react3.createElement)("path", { d: "M234 100l-20-14H128a12 12 0 0 1-12-12v-6h106a12 12 0 0 1 12 12z", fill: "#6fb8ff" }),
                      (0, import_react3.createElement)("path", { d: "M66 36h66M66 47h38", stroke: "#0b2c60", strokeWidth: "4" })
                    ) : null,
                    d?.events ? (0, import_react3.createElement)(
                      "g",
                      null,
                      (0, import_react3.createElement)("circle", { cx: "140", cy: "60", r: "9", fill: "#ffcf9f" }),
                      (0, import_react3.createElement)("path", { d: "M116 38a34 34 0 0 0 0 44M164 38a34 34 0 0 1 0 44", stroke: "#ffcf9f", strokeWidth: "3" }),
                      (0, import_react3.createElement)("path", { d: "M94 20a62 62 0 0 0 0 80M186 20a62 62 0 0 1 0 80", stroke: "#6fb8ff", strokeWidth: "3" }),
                      (0, import_react3.createElement)("path", { d: "M70 4a92 92 0 0 0 0 112M210 4a92 92 0 0 1 0 112", stroke: "#2f68b0", strokeWidth: "3" })
                    ) : null,
                    d?.what ? (0, import_react3.createElement)(
                      "g",
                      null,
                      (0, import_react3.createElement)("path", { d: "M36 60h74", stroke: "#ffffff", strokeWidth: "4" }),
                      (0, import_react3.createElement)("path", { d: "M110 60C150 60 150 26 196 26h36", stroke: "#6fb8ff", strokeWidth: "4" }),
                      (0, import_react3.createElement)("path", { d: "M110 60h122", stroke: "#2f68b0", strokeWidth: "4", strokeDasharray: "2 11" }),
                      (0, import_react3.createElement)("path", { d: "M110 60C150 60 150 94 196 94h36", stroke: "#ffcf9f", strokeWidth: "4" }),
                      (0, import_react3.createElement)("circle", { cx: "110", cy: "60", r: "10", fill: "#ffffff" })
                    ) : null
                  )
                ),
                (0, import_react3.createElement)(
                  "span",
                  { style: { display: "block", padding: "18px 22px 24px" } },
                  (0, import_react3.createElement)(
                    "b",
                    { style: { display: "block", fontSize: "23px", lineHeight: "1.2", fontWeight: "600" } },
                    d?.title
                  ),
                  (0, import_react3.createElement)(
                    "span",
                    { style: { display: "block", marginTop: "4px", fontSize: "17px", lineHeight: "1.4", color: "#40566f" } },
                    d?.sub
                  )
                )
              )))
            ),
            (0, import_react3.createElement)(
              "h3",
              { style: { margin: "40px 0 8px", fontSize: "19px", fontWeight: "600" } },
              "From the team that runs it"
            ),
            (0, import_react3.createElement)(
              "div",
              { className: "links", style: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0 20px" } },
              ($v.s?.links || []).map((k, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                "button",
                { className: "link", onClick: k?.go, "aria-pressed": k?.on, style: { minHeight: "68px", padding: "13px 0", border: "0", borderTop: "1px solid #c3d0de", background: "none", textAlign: "left", color: "#10233f" } },
                (0, import_react3.createElement)(
                  "b",
                  { style: { display: "block", fontSize: "18px", lineHeight: "1.3", fontWeight: "600", transition: "color .2s" } },
                  k?.name
                ),
                (0, import_react3.createElement)(
                  "span",
                  { className: "swap", key: k?.say, style: { display: "block", fontSize: "16px", lineHeight: "1.35", color: "#40566f" } },
                  k?.say
                )
              )))
            )
          )
        )
      ) : null,
      $v.isTopic ? (0, import_react3.createElement)(
        import_react3.Fragment,
        null,
        (0, import_react3.createElement)(
          "div",
          { className: "day topic sheet scroll", style: { zIndex: "5", position: "absolute", inset: "74px 0 0 0", borderRadius: "28px 28px 0 0", background: "#f7fafc", color: "#10233f", overflowY: "auto" } },
          (0, import_react3.createElement)(
            "div",
            { className: "topicin", key: $v.v?.key, style: { minHeight: "100%", boxSizing: "border-box", maxWidth: "1280px", margin: "0 auto", padding: "48px 4.500% 124px", display: "grid", gridTemplateColumns: "minmax(0, 5fr) minmax(0, 6fr)", gap: "72px", alignItems: "center" } },
            (0, import_react3.createElement)(
              "div",
              null,
              (0, import_react3.createElement)(
                "p",
                { style: { margin: "0 0 10px", fontSize: "19px", fontWeight: "600", color: "#8f4e22" } },
                $v.v?.over
              ),
              (0, import_react3.createElement)(
                "div",
                { "aria-live": "polite" },
                (0, import_react3.createElement)(
                  "h1",
                  { className: "serif big", style: { margin: "0", fontSize: "clamp(42px, 5vw, 74px)", lineHeight: ".97", color: $v.v?.col, textWrap: "balance" } },
                  (0, import_react3.createElement)(
                    "span",
                    { className: "swap", key: $v.v?.big, style: { display: "block" } },
                    $v.v?.big
                  )
                ),
                (0, import_react3.createElement)(
                  "p",
                  { className: "sub", style: { margin: "18px 0 0", fontSize: "21px", lineHeight: "1.45", color: "#2c4264" } },
                  $v.v?.say
                )
              ),
              $v.v?.isTry ? (0, import_react3.createElement)(
                "div",
                { style: { marginTop: "30px" } },
                $v.v?.isPath ? (0, import_react3.createElement)(
                  "ol",
                  { style: { margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 0" } },
                  ($v.v?.path || []).map((h2, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                    "li",
                    { className: "swap", style: { display: "flex", alignItems: "center", animationDelay: h2?.d, animationFillMode: "backwards" } },
                    (0, import_react3.createElement)(
                      "span",
                      { style: { padding: "10px 14px", borderRadius: "10px", background: h2?.bg, color: h2?.c, fontSize: "17px", lineHeight: "1.3", fontWeight: "600" } },
                      h2?.name
                    ),
                    (0, import_react3.createElement)("span", { "aria-hidden": "true", style: { width: h2?.w, height: "3px", background: "#e08a50" } })
                  )))
                ) : null,
                $v.v?.isBars ? (0, import_react3.createElement)(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: "14px" } },
                  ($v.v?.bars || []).map((b, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                    "div",
                    null,
                    (0, import_react3.createElement)(
                      "div",
                      { style: { display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "18px" } },
                      (0, import_react3.createElement)(
                        "span",
                        null,
                        b?.name
                      ),
                      (0, import_react3.createElement)(
                        "b",
                        { style: { fontWeight: "600", fontVariantNumeric: "tabular-nums" } },
                        b?.val
                      )
                    ),
                    (0, import_react3.createElement)(
                      "div",
                      { style: { marginTop: "5px", height: "16px", borderRadius: "8px", background: "#e1e9f1", overflow: "hidden" } },
                      (0, import_react3.createElement)("div", { className: "fill", style: { height: "100%", width: b?.w, borderRadius: "8px", background: b?.c, transformOrigin: "left", transition: "width .6s cubic-bezier(.16,.84,.3,1)" } })
                    )
                  )))
                ) : null,
                $v.v?.isList ? (0, import_react3.createElement)(
                  "ul",
                  { style: { margin: "0", padding: "0", listStyle: "none" } },
                  ($v.v?.list || []).map((h2, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                    "li",
                    { className: "swap", style: { padding: "9px 0", display: "flex", alignItems: "center", gap: "14px", animationDelay: h2?.d, animationFillMode: "backwards" } },
                    (0, import_react3.createElement)("span", { "aria-hidden": "true", style: { flex: "none", width: "12px", height: "12px", borderRadius: "50%", background: h2?.c } }),
                    (0, import_react3.createElement)(
                      "span",
                      { style: { flex: "1", minWidth: "0", fontSize: "18px" } },
                      h2?.name
                    ),
                    (0, import_react3.createElement)(
                      "b",
                      { style: { fontSize: "18px", fontWeight: "600", textAlign: "right" } },
                      h2?.val
                    )
                  )))
                ) : null,
                $v.v?.isMeter ? (0, import_react3.createElement)(
                  "div",
                  { role: "img", "aria-label": $v.v?.meterL, style: { position: "relative", paddingTop: "26px" } },
                  (0, import_react3.createElement)(
                    "span",
                    { style: { position: "absolute", top: "0", left: $v.v?.at, transform: "translateX(-50%)", transition: "left .6s cubic-bezier(.16,.84,.3,1)" } },
                    (0, import_react3.createElement)(
                      "svg",
                      { width: "26", height: "22", viewBox: "0 0 26 22", "aria-hidden": "true" },
                      (0, import_react3.createElement)("path", { d: "M13 22L2 4a3 3 0 0 1 2.500-4h17A3 3 0 0 1 24 4z", fill: "#10233f" })
                    )
                  ),
                  (0, import_react3.createElement)(
                    "div",
                    { style: { display: "flex", gap: "4px", height: "20px" } },
                    (0, import_react3.createElement)("span", { style: { flex: "35", borderRadius: "10px 0 0 10px", background: "#0f8a4b" } }),
                    (0, import_react3.createElement)("span", { style: { flex: "30", background: "#e0a243" } }),
                    (0, import_react3.createElement)("span", { style: { flex: "35", borderRadius: "0 10px 10px 0", background: "#c23b22" } })
                  ),
                  (0, import_react3.createElement)(
                    "div",
                    { style: { display: "flex", marginTop: "8px", fontSize: "17px" } },
                    ($v.v?.marks || []).map((m, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                      "span",
                      { style: { flex: m?.f, textAlign: "center", fontWeight: m?.wt } },
                      m?.name
                    )))
                  )
                ) : null
              ) : null
            ),
            (0, import_react3.createElement)(
              "div",
              null,
              $v.v?.isTry ? (0, import_react3.createElement)(
                "div",
                { style: { padding: "30px", borderRadius: "24px", background: "#0b2c60", color: "#ffffff" } },
                (0, import_react3.createElement)(
                  "div",
                  { className: "asks", style: { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "24px" } },
                  ($v.v?.asks || []).map((q, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                    "div",
                    { role: "group", "aria-label": q?.q },
                    (0, import_react3.createElement)(
                      "p",
                      { style: { margin: "0 0 10px", fontSize: "18px", fontWeight: "600" } },
                      q?.q
                    ),
                    (0, import_react3.createElement)(
                      "div",
                      { style: { display: "flex", flexWrap: "wrap", gap: "8px" } },
                      (q?.opts || []).map((o, $i2) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i2 }, (0, import_react3.createElement)(
                        "button",
                        { onClick: o?.pick, "aria-pressed": o?.on, style: { minHeight: "48px", padding: "0 20px", border: "0", borderRadius: "24px", background: o?.nbg, color: o?.nc, fontSize: "17px", fontWeight: "600", transition: "background-color .2s" } },
                        o?.name
                      )))
                    )
                  )))
                ),
                $v.v?.hasNote ? (0, import_react3.createElement)(
                  "p",
                  { style: { margin: "22px 0 0", fontSize: "15px", color: "#bdd5f1" } },
                  $v.v?.note
                ) : null
              ) : null,
              $v.v?.isApi ? (0, import_react3.createElement)(
                import_react3.Fragment,
                null,
                (0, import_react3.createElement)(
                  "div",
                  { style: { display: "flex", flexWrap: "wrap", gap: "8px" } },
                  ($v.v?.calls || []).map((o, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                    "button",
                    { className: "quiet", onClick: o?.pick, "aria-pressed": o?.on, style: { minHeight: "46px", padding: "8px 18px", border: "0", borderRadius: "23px", background: o?.bg, color: o?.c, fontSize: "16px", lineHeight: "1.25", fontWeight: "600", textAlign: "left" } },
                    o?.name
                  )))
                ),
                (0, import_react3.createElement)(
                  "div",
                  { className: "swap", key: $v.v?.ck, style: { marginTop: "18px", display: "flex", flexDirection: "column", gap: "12px" } },
                  ($v.v?.talk || []).map((t, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                    "div",
                    { style: { marginLeft: t?.ml, marginRight: t?.mr, padding: "18px 22px 20px", borderRadius: t?.r, background: t?.bg, color: t?.c } },
                    (0, import_react3.createElement)(
                      "b",
                      { style: { display: "block", marginBottom: "8px", fontSize: "16px", fontWeight: "600" } },
                      t?.who
                    ),
                    (t?.rows || []).map((r, $i2) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i2 }, (0, import_react3.createElement)(
                      "div",
                      { style: { display: "flex", justifyContent: "space-between", gap: "16px", padding: "4px 0", fontSize: "18px", lineHeight: "1.35" } },
                      (0, import_react3.createElement)(
                        "span",
                        { style: { fontFamily: $v.v?.font } },
                        r?.k
                      ),
                      (0, import_react3.createElement)(
                        "b",
                        { style: { fontWeight: "600", textAlign: "right" } },
                        r?.v
                      )
                    )))
                  )))
                ),
                (0, import_react3.createElement)(
                  "button",
                  { className: "quiet", onClick: $v.v?.flip, style: { marginTop: "16px", minHeight: "46px", padding: "0 18px", border: "0", borderRadius: "23px", background: "#dde8f3", fontSize: "16px", fontWeight: "600" } },
                  $v.v?.flipL
                )
              ) : null,
              $v.v?.isEvents ? (0, import_react3.createElement)(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: "10px" } },
                ($v.v?.items || []).map((e, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                  "button",
                  { className: "quiet", onClick: e?.pick, "aria-expanded": e?.on, style: { width: "100%", padding: "18px 22px", border: "0", borderRadius: "18px", background: e?.bg, color: e?.c, textAlign: "left" } },
                  (0, import_react3.createElement)(
                    "b",
                    { style: { display: "block", fontSize: "20px", lineHeight: "1.3", fontWeight: "600" } },
                    e?.name
                  ),
                  (0, import_react3.createElement)(
                    "span",
                    { style: { display: "block", marginTop: "2px", fontSize: "17px", lineHeight: "1.4", color: e?.c2 } },
                    e?.say
                  ),
                  e?.on ? (0, import_react3.createElement)(
                    "span",
                    { className: "swap", style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginTop: "14px" } },
                    (0, import_react3.createElement)(
                      "span",
                      { style: { fontSize: "16px", color: e?.c2 } },
                      "Who listens"
                    ),
                    (e?.who || []).map((w, $i2) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i2 }, (0, import_react3.createElement)(
                      "span",
                      { style: { padding: "7px 13px", borderRadius: "9px", background: "#ffffff", color: "#0b3f8c", fontSize: "16px", fontWeight: "600" } },
                      w?.name
                    )))
                  ) : null
                )))
              ) : null,
              $v.v?.isWhat ? (0, import_react3.createElement)(
                "div",
                null,
                ($v.v?.rows || []).map((r, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
                  "div",
                  { style: { padding: "22px 0", borderTop: "1px solid #c3cfdc" } },
                  (0, import_react3.createElement)(
                    "h2",
                    { className: "serif", style: { margin: "0", fontSize: "32px", lineHeight: "1.12", letterSpacing: "-0.02em" } },
                    r?.a
                  ),
                  (0, import_react3.createElement)(
                    "p",
                    { style: { margin: "8px 0 0", fontSize: "18px", lineHeight: "1.5", color: "#2c4264" } },
                    r?.b
                  )
                )))
              ) : null
            )
          )
        ),
        (0, import_react3.createElement)(
          "div",
          { className: "bar barday day", style: { zIndex: "5", position: "absolute", left: "0", right: "0", bottom: "0", padding: "18px 4.500% 26px", display: "flex", alignItems: "center", gap: "20px", color: "#10233f", background: "#f7fafc" } },
          (0, import_react3.createElement)(
            "button",
            { className: "quiet", onClick: $v.up, "aria-label": $v.upL, style: { flex: "none", width: "50px", height: "50px", border: "0", borderRadius: "50%", background: "#dde8f3", display: "flex", alignItems: "center", justifyContent: "center" } },
            (0, import_react3.createElement)(
              "svg",
              { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "#10233f", strokeWidth: "2.200", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
              (0, import_react3.createElement)("path", { d: "M16 10H4M9 5l-5 5 5 5" })
            )
          ),
          (0, import_react3.createElement)(
            "nav",
            { "aria-label": $v.navL, style: { flex: "1", minWidth: "0", display: "flex", gap: "10px" } },
            ($v.marks || []).map((m, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "button",
              { onClick: m?.go, "aria-label": m?.name, "aria-current": m?.cur, style: { flex: "1", minWidth: "0", minHeight: "46px", padding: "10px 0", border: "0", background: "none", textAlign: "left" } },
              (0, import_react3.createElement)("span", { style: { display: "block", height: m?.h, borderRadius: "3px", background: m?.dbg, transition: "background-color .3s" } }),
              (0, import_react3.createElement)(
                "span",
                { className: "lbl", style: { display: "block", marginTop: "8px", fontSize: "16px", lineHeight: "1.25", fontWeight: m?.wt } },
                m?.name
              )
            )))
          ),
          (0, import_react3.createElement)(
            "button",
            { className: "solid", onClick: $v.next, style: { flex: "none", minHeight: "50px", padding: "0 24px", border: "0", borderRadius: "25px", background: "#0a5cc0", color: "#ffffff", fontSize: "17px", fontWeight: "600" } },
            $v.nextL
          )
        )
      ) : null,
      $v.menu ? (0, import_react3.createElement)(
        "div",
        { className: "menu fade scroll", role: "dialog", "aria-label": "Find a system", style: { position: "absolute", inset: "0", background: "#071733", overflowY: "auto", zIndex: "6" } },
        (0, import_react3.createElement)(
          "div",
          { className: "in", style: { padding: "104px 4.500% 60px" } },
          (0, import_react3.createElement)(
            "label",
            { htmlFor: "find", className: "serif", style: { display: "block", fontSize: "40px", lineHeight: "1.05" } },
            "What are you looking for?"
          ),
          (0, import_react3.createElement)("input", { id: "find", ref: $v.findR, value: $v.q ?? "", onInput: $v.setQ, placeholder: "Try fraud, refund or BIN", autoComplete: "off", style: { display: "block", margin: "16px 0 34px", width: "min(560px, 100%)", boxSizing: "border-box", minHeight: "58px", padding: "0 22px", border: "1px solid #5f8cc6", borderRadius: "16px", background: "#0d2850", color: "#ffffff", fontSize: "20px" } }),
          (0, import_react3.createElement)(
            "div",
            { className: "mgrid", style: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "34px 32px" } },
            ($v.all || []).map((g, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "div",
              null,
              (0, import_react3.createElement)(
                "h2",
                { style: { margin: "0 0 6px", fontSize: "17px", lineHeight: "1.3", fontWeight: "600", color: "#ffd2a0" } },
                g?.name
              ),
              (g?.rows || []).map((r, $i2) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i2 }, (0, import_react3.createElement)(
                "button",
                { className: "row", onClick: r?.go, style: { width: "100%", minHeight: "64px", padding: "10px 0", border: "0", background: "none", textAlign: "left" } },
                (0, import_react3.createElement)(
                  "b",
                  { className: "nk", style: { display: "block", fontSize: "21px", lineHeight: "1.2", fontWeight: "600", transition: "color .2s" } },
                  r?.nick
                ),
                (0, import_react3.createElement)(
                  "span",
                  { style: { display: "block", fontSize: "16px", lineHeight: "1.35", color: "#cfe0f5" } },
                  r?.name
                )
              )))
            )))
          ),
          $v.none ? (0, import_react3.createElement)(
            "p",
            { style: { margin: "0", fontSize: "19px", color: "#cfe0f5" } },
            "Nothing matches “",
            $v.q,
            "”. Try a shorter word."
          ) : null
        )
      ) : null,
      $v.hasG ? (0, import_react3.createElement)(
        "div",
        { className: "gauge", "data-out": $v.gOut, "aria-hidden": "true", style: { position: "absolute", right: "6.200%", top: "43%", marginTop: "-150px", width: "104px", height: "300px", zIndex: "3", pointerEvents: "none" } },
        (0, import_react3.createElement)(
          "div",
          { className: "gt", style: { position: "absolute", inset: "0", overflow: "hidden" } },
          (0, import_react3.createElement)(
            "div",
            { ref: $v.tape, style: { position: "absolute", left: "0", right: "0", top: "0", height: "300px", willChange: "transform" } },
            ($v.tks || []).map((k, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "span",
              { style: { position: "absolute", right: "0", top: k?.y, width: "100%", opacity: k?.o } },
              (0, import_react3.createElement)("span", { style: { position: "absolute", right: "0", top: "-1px", width: "18px", height: "2px", background: "#a9d6ff" } }),
              (0, import_react3.createElement)("span", { style: { position: "absolute", right: "0", top: "-13.400px", width: "9px", height: "1px", background: "#a9d6ff", opacity: ".7" } }),
              (0, import_react3.createElement)("span", { style: { position: "absolute", right: "0", top: "-25.800px", width: "9px", height: "1px", background: "#a9d6ff", opacity: ".7" } }),
              (0, import_react3.createElement)("span", { style: { position: "absolute", right: "0", top: "-38.200px", width: "9px", height: "1px", background: "#a9d6ff", opacity: ".7" } }),
              (0, import_react3.createElement)("span", { style: { position: "absolute", right: "0", top: "-50.600px", width: "9px", height: "1px", background: "#a9d6ff", opacity: ".7" } }),
              (0, import_react3.createElement)(
                "span",
                { style: { position: "absolute", right: "27px", top: "-9px", fontSize: "15px", lineHeight: "18px", color: "#e3f0ff", fontVariantNumeric: "tabular-nums" } },
                k?.n
              )
            )))
          )
        ),
        (0, import_react3.createElement)(
          "div",
          { className: "gb", style: { position: "absolute", right: "-4px", top: "131px", height: "38px", minWidth: "92px", boxSizing: "border-box", padding: "0 12px", borderRadius: "9px", background: "#0b2c60", boxShadow: "0 0 0 1px rgba(150,205,255,.55), 0 0 22px rgba(80,150,255,.28)", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "5px" } },
          (0, import_react3.createElement)(
            "b",
            { ref: $v.gbox, style: { fontSize: "18px", fontWeight: "600", fontVariantNumeric: "tabular-nums" } },
            "0"
          ),
          (0, import_react3.createElement)(
            "span",
            { style: { fontSize: "14px", color: "#cfe6ff" } },
            "ft"
          )
        )
      ) : null,
      $v.hasAlt ? (0, import_react3.createElement)(
        "div",
        { className: "alt fade", role: "group", "aria-label": "How high you are", "data-day": $v.day, "data-fly": $v.flyA, "data-arr": $v.gOut2, style: { position: "absolute", right: "2.200%", top: "50%", transform: "translateY(-50%)", height: "330px", color: $v.altC, zIndex: "4" } },
        (0, import_react3.createElement)(
          "div",
          { className: "scale", style: { position: "absolute", right: "0", top: "0", bottom: "0", width: "132px" } },
          (0, import_react3.createElement)("span", { "aria-hidden": "true", style: { position: "absolute", right: "5px", top: "22px", bottom: "22px", width: "2px", borderRadius: "1px", background: "currentColor", opacity: ".35" } }),
          (0, import_react3.createElement)("span", { ref: $v.needle, "aria-hidden": "true", style: { position: "absolute", right: "0", top: "22px", width: "12px", height: "12px", marginTop: "-6px", borderRadius: "50%", background: "#ff9a4a", boxShadow: "0 0 0 5px rgba(255,154,74,.28)", zIndex: "1" } }),
          ($v.levels || []).map((l, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
            "button",
            { className: "quiet", onClick: l?.go, disabled: l?.dis, "aria-current": l?.cur, style: { position: "absolute", right: "24px", top: l?.top, transform: "translateY(-50%)", minHeight: "44px", padding: "0", border: "0", background: "none", lineHeight: "1.2", opacity: l?.o, whiteSpace: "nowrap", textAlign: "right" } },
            (0, import_react3.createElement)(
              "b",
              { style: { display: "block", fontSize: "15px", fontWeight: l?.wt } },
              l?.name
            ),
            (0, import_react3.createElement)(
              "span",
              { style: { display: "block", fontSize: "13.500px" } },
              l?.what
            )
          )))
        ),
        (0, import_react3.createElement)(
          "b",
          { className: "now", ref: $v.altN, "aria-hidden": "true", style: { position: "absolute", right: "0", top: "calc(100% + 8px)", fontSize: "17px", fontWeight: "600", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" } },
          "30,000 ft"
        )
      ) : null,
      $v.hasDark ? (0, import_react3.createElement)(
        "div",
        { className: "dark", "data-go": $v.gone, style: { position: "absolute", inset: "0", zIndex: "9", background: "#01030b", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" } },
        (0, import_react3.createElement)(
          "div",
          { className: "dk" },
          (0, import_react3.createElement)(
            "svg",
            { className: "mk", width: "300", height: "96", viewBox: "0 0 300 96", fill: "none", "aria-hidden": "true" },
            (0, import_react3.createElement)("path", { d: "M8 78C76 78 78 22 150 28S232 90 292 26", stroke: "#1c3d6e", strokeWidth: "2.500", strokeLinecap: "round" }),
            (0, import_react3.createElement)("path", { className: "mkl", d: "M8 78C76 78 78 22 150 28S232 90 292 26", pathLength: "1", stroke: "#8cc6ff", strokeWidth: "2.500", strokeLinecap: "round", strokeDasharray: "1", style: { strokeDashoffset: $v.loadW } })
          ),
          (0, import_react3.createElement)("span", { className: "mks", "aria-hidden": "true", style: { offsetDistance: $v.loadAt } }),
          (0, import_react3.createElement)(
            "h1",
            { className: "serif dkt", style: { margin: "18px 0 0", fontSize: "clamp(44px, 5vw, 72px)", lineHeight: "1", fontWeight: "400" } },
            "Platform Studio"
          ),
          (0, import_react3.createElement)(
            "p",
            { className: "dks", style: { margin: "16px 0 0", fontSize: "20px", lineHeight: "1.4", color: "#b9cfec" } },
            $v.darkSay
          ),
          (0, import_react3.createElement)(
            "div",
            { className: "dkw", style: { marginTop: "44px", minHeight: "162px" } },
            $v.loading ? (0, import_react3.createElement)(
              "p",
              { className: "dkl", role: "status", style: { margin: "0", paddingTop: "16px", fontSize: "16px", color: "#8fb0d8" } },
              "Getting your flight ready"
            ) : null,
            $v.firstTime ? (0, import_react3.createElement)(
              "div",
              { className: "dkb", style: { display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" } },
              (0, import_react3.createElement)(
                "button",
                { className: "solid", onClick: $v.goIn, style: { minHeight: "58px", padding: "0 46px", border: "0", borderRadius: "29px", background: "#ffffff", color: "#0a2348", fontSize: "19px", fontWeight: "600" } },
                "Enter"
              ),
              (0, import_react3.createElement)(
                "button",
                { className: "quiet", onClick: $v.goInSound, style: { minHeight: "46px", padding: "0 14px", border: "0", background: "none", color: "#d5e4f8", fontSize: "16px", display: "flex", alignItems: "center", gap: "9px" } },
                (0, import_react3.createElement)(
                  "svg",
                  { width: "18", height: "18", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.800", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                  (0, import_react3.createElement)("path", { d: "M3 8v4h3l4 3.500v-11L6 8zM13 7.500a4 4 0 0 1 0 5M15.500 5a7.500 7.500 0 0 1 0 10" })
                ),
                "Enter with sound"
              ),
              $v.asks ? (0, import_react3.createElement)(
                "button",
                { className: "quiet", onClick: $v.goInCalm, style: { minHeight: "46px", padding: "0 14px", border: "0", background: "none", color: "#d5e4f8", fontSize: "16px" } },
                "Enter without movement"
              ) : null
            ) : null
          )
        )
      ) : null,
      (0, import_react3.createElement)(
        "header",
        { className: "head", style: { position: "absolute", left: "0", right: "0", top: "0", height: "78px", boxSizing: "border-box", padding: "0 4.500%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", zIndex: "6", color: $v.headC, background: $v.headB, transition: "background-color .35s, color .2s" } },
        (0, import_react3.createElement)(
          "div",
          { style: { display: "flex", alignItems: "center", gap: "22px", minWidth: "0" } },
          (0, import_react3.createElement)(
            "button",
            { className: "logo", onClick: $v.again, "aria-label": "Platform Studio, back to the launch pad", style: { flex: "none", padding: "0", border: "0", background: "none", display: "flex", alignItems: "center", gap: "12px", minHeight: "44px", fontFamily: "Newsreader, Georgia, serif", fontSize: "27px", fontWeight: "500", letterSpacing: "-0.02em", whiteSpace: "nowrap" } },
            (0, import_react3.createElement)(
              "svg",
              { width: "38", height: "22", viewBox: "0 0 38 22", fill: "none", stroke: $v.logoS, strokeWidth: "2.600", strokeLinecap: "round", "aria-hidden": "true" },
              (0, import_react3.createElement)("path", { d: "M2 16C10 16 10 5 18 6S25 19 36 6" })
            ),
            "Platform Studio"
          ),
          $v.hasCrumb ? (0, import_react3.createElement)(
            "nav",
            { className: "crumb", "aria-label": "Where you are", style: { display: "flex", alignItems: "center", gap: "10px", fontSize: "16px", minWidth: "0" } },
            ($v.crumbs || []).map((c, $i) => (0, import_react3.createElement)(import_react3.Fragment, { key: $i }, (0, import_react3.createElement)(
              "button",
              { onClick: c?.go, style: { minHeight: "44px", padding: "0 2px", border: "0", background: "none", fontWeight: c?.wt, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "10px" } },
              (0, import_react3.createElement)(
                "svg",
                { width: "8", height: "14", viewBox: "0 0 8 14", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", style: { opacity: ".5" } },
                (0, import_react3.createElement)("path", { d: "M1.500 1.500L7 7l-5.500 5.500" })
              ),
              (0, import_react3.createElement)(
                "span",
                null,
                c?.name
              )
            )))
          ) : null
        ),
        (0, import_react3.createElement)(
          "div",
          { style: { display: "flex", gap: "8px", flex: "none" } },
          $v.hasSnd ? (0, import_react3.createElement)(
            "button",
            { className: "quiet snd", onClick: $v.flipSnd, "aria-pressed": $v.snd, "aria-label": $v.sndL, style: { minHeight: "44px", width: "44px", padding: "0", border: "0", borderRadius: "22px", background: "rgba(26,62,120,.7)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" } },
            (0, import_react3.createElement)(
              "svg",
              { width: "19", height: "19", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.800", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
              (0, import_react3.createElement)("path", { d: $v.sndD })
            )
          ) : null,
          $v.canUp ? (0, import_react3.createElement)(
            "button",
            { className: "quiet", onClick: $v.climb, style: { minHeight: "44px", padding: "0 20px", border: "0", borderRadius: "22px", background: $v.btnBg, color: $v.btnC, fontSize: "16px", fontWeight: "600", whiteSpace: "nowrap" } },
            $v.climbL
          ) : null,
          $v.canMenu ? (0, import_react3.createElement)(
            "button",
            { className: "quiet", onClick: $v.openMenu, "aria-expanded": $v.menu, "aria-label": $v.menuA, style: { minHeight: "44px", minWidth: "44px", padding: "0 16px", border: "0", borderRadius: "22px", background: $v.btnBg, color: $v.btnC, fontSize: "16px", fontWeight: "600", whiteSpace: "nowrap", display: "flex", alignItems: "center", justifyContent: "center", gap: "9px" } },
            (0, import_react3.createElement)(
              "svg",
              { width: "16", height: "16", viewBox: "0 0 18 18", fill: "none", stroke: "currentColor", strokeWidth: "2.200", strokeLinecap: "round", "aria-hidden": "true" },
              (0, import_react3.createElement)("path", { d: $v.menuD })
            ),
            (0, import_react3.createElement)(
              "span",
              { className: $v.menuCls },
              $v.menuL
            )
          ) : null
        )
      )
    )
  );

  // src/index.js
  var TONE = { good: "#0b6b38", bad: "#a83218", warn: "#8a5a10", calm: "#10233f" };
  var DOT = { good: "#0f8a4b", bad: "#c23b22", warn: "#e0a243", calm: "#8fa9c6" };
  var HUE = { royal: "#0a5cc0", sky: "#6fb8ff", bronze: "#d98a55", green: "#0f8a4b", sand: "#c5cfda" };
  var TEAM = [["API reference", "For the people who build with it"], ["Live health", "How it is doing right now"], ["Design documents", "How it was built, and why"], ["Who to ask", "The people behind it"]];
  var KIND = {
    door: ["M4 20V6l7-3v18l-7-1zM11 5h7a2 2 0 0 1 2 2v13h-9M8 12h.01", "#0a5cc0"],
    service: ["M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9", "#0a5cc0"],
    fn: ["M13 3L5 14h6l-1 7 8-11h-6z", "#6a45c4"],
    db: ["M4 6c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3zM4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3", "#0b7a55"],
    cache: ["M12 3a9 9 0 1 0 9 9M12 7v5l3 2M16 3l5 5M21 3v5h-5", "#0b7a55"],
    queue: ["M3 8h5v8H3zM10 8h5v8h-5zM17 8h4v8h-4z", "#b05a14"],
    stream: ["M3 7c3-3 6 3 9 0s6 3 9 0M3 12c3-3 6 3 9 0s6 3 9 0M3 17c3-3 6 3 9 0s6 3 9 0", "#b05a14"],
    store: ["M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 11h18", "#0b7a55"],
    key: ["M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 12l9-9M16 7l3 3M8 15h.01", "#a8324a"],
    clock: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2", "#6a45c4"],
    model: ["M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18", "#6a45c4"]
  };
  var store = { get(k) {
    try {
      return localStorage.getItem("platform-studio-lookdown-" + k);
    } catch (e) {
      return null;
    }
  }, set(k, v) {
    try {
      localStorage.setItem("platform-studio-lookdown-" + k, v);
    } catch (e) {
    }
  } };
  var TRIP = [["Receive", "Your $4.50 arrives.", "Received", "M4 13l5 5L20 6"], ["Identify the card", "It’s a Visa credit card.", "Visa credit, US", "M3 6h18v12H3zM3 10.500h18"], ["Check the risk", "No signs of fraud.", "Looks safe", "M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z"], ["Select the blueprint", "One route fits best.", "Route picked", "M4 18C10 18 9 6 20 6M16 2.500L20 6l-4 3.500"], ["Prepare the payment", "The card number stays secret.", "Sealed as a token", "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"], ["Approved", "Your bank says yes.", "Approved", "M4 13l5 5L20 6"], ["Notify the merchant", "The coffee is yours.", "Merchant told", "M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10.500 21.500h3"], ["Pay the merchant", "The money moves.", "Merchant paid", "M12 3v18M17 7.500C16 5.500 14 5 12 5c-3 0-5 1.300-5 3.500s2 3 5 3.500 5 1.300 5 3.500-2 3.500-5 3.500c-2 0-4-.500-5-2.500"]];
  var px = (n) => Math.round(n * 10) / 10 + "px";
  var Component = class extends DCLogic {
    constructor(p) {
      super(p);
      this.move = store.get("motion");
      this.D = window.SKY || { functions: [], systems: [], route: [], links: [], sub: {} };
      const last = store.get("last");
      this.state = { view: "dark", load: 0.08, ready: false, veh: "jet", gone: false, cnt: 0, snd: false, hv: null, late: false, mark: 0, fn: null, sys: null, sub: null, card: 0, menu: false, q: "", set: {}, code: false, live: false, off: false, step: -1, name: null, naming: false, note: null, st: null, mx: "50%", my: "50%", w: 0, h: 0, pick: null, trace: -1, playing: false, low: false, flown: store.get("flown") === "1" && !(this.asks() && !store.get("motion")), motion: store.get("motion"), last: this.D.systems.some((s) => s.id === last) ? last : null };
      this.cv = (e) => {
        this.canvas = e;
      };
      this.ink = (e) => {
        this.inkEl = e;
      };
      this.root = (e) => {
        this.rootEl = e;
      };
      this.mist = (e) => {
        this.mistEl = e;
      };
      this.needle = (e) => {
        this.needleEl = e;
        if (e) this.dial(this.alt == null ? 3e4 : this.alt);
      };
      this.altN = (e) => {
        this.altEl = e;
        if (e) this.dial(this.alt == null ? 3e4 : this.alt);
      };
      this.tape = (e) => {
        this.tapeEl = e;
      };
      this.gbox = (e) => {
        this.boxEl = e;
        if (e && this.tapeEl) this.dial(this.alt || 0);
      };
      this.paper = (e) => {
        this.paperEl = e;
      };
      this.ground = (e) => {
        this.groundEl = e;
      };
      this.findR = (e) => {
        if (e && !this.found) e.focus();
        this.found = e;
      };
      this.plan = (e) => {
        if (this.planEl === e) return;
        if (this.ro) this.ro.disconnect();
        this.planEl = e;
        if (!e) return;
        const m = () => {
          const w = e.clientWidth, h2 = e.clientHeight;
          if (w && (Math.abs(w - this.state.w) > 1 || Math.abs(h2 - this.state.h) > 1)) this.setState({ w, h: h2 });
        };
        this.ro = new ResizeObserver(m);
        this.ro.observe(e);
        setTimeout(m, 0);
      };
      const mk = (n) => Array.from({ length: n }, () => ({ el: null })), rf = (a) => a.map((l) => (e) => {
        l.el = e;
      });
      this.fl = mk(8);
      this.flr = rf(this.fl);
      this.ft = mk(8);
      this.ftr = rf(this.ft);
      this.vl = [{ id: "jet", el: null }, { id: "rocket", el: null }];
      this.vlr = rf(this.vl);
      this.sl = this.D.systems.map((s) => ({ id: s.id, el: null }));
      this.slr = rf(this.sl);
      this.wheel = (e) => {
        const S = this.state, now = Date.now();
        if (S.menu || S.view === "topic" || Math.abs(e.deltaY) < 12) return;
        const free = now - (this.wt || 0) > 1e3;
        if (S.view === "home" && e.deltaY > 0) {
          e.preventDefault();
          if (free) {
            this.wt = now;
            this.toMap(null);
          }
        } else if (S.view === "map") {
          e.preventDefault();
          if (free && e.deltaY < 0) {
            this.wt = now;
            this.toHome();
          }
        } else if (S.view === "sys" && e.deltaY < 0 && this.paperEl && this.paperEl.scrollTop <= 0) {
          if (now - (this.top || 0) > 500 && free) {
            this.wt = now;
            this.climb();
          }
          this.top = Math.max(this.top || 0, 0);
        } else if (S.view === "sys") this.top = now;
      };
    }
    small() {
      return this.rootEl && this.rootEl.clientWidth <= 820;
    }
    who() {
      return String(this.state.name != null ? this.state.name : this.props.visitor ?? "Seshu").trim();
    }
    sysOf(id) {
      return this.D.systems.find((s) => s.id === id);
    }
    fnIx(id) {
      return this.D.functions.findIndex((f) => f.sys.includes(id));
    }
    dial(a) {
      this.alt = a;
      if (this.needleEl) this.needleEl.style.top = (22 + (1 - a / 3e4) * 286).toFixed(1) + "px";
      if (this.altEl) {
        const r = a > 29700 ? 3e4 : a < 60 ? 0 : Math.abs(a - 2e4) < 150 ? 2e4 : Math.abs(a - 1e4) < 150 ? 1e4 : Math.round(a / 50) * 50;
        this.altEl.textContent = r ? r.toLocaleString("en-US") + " ft" : "On the ground";
      }
      if (this.tapeEl && this.boxEl) {
        this.tapeEl.style.transform = `translateY(${(a * 0.062).toFixed(1)}px)`;
        this.boxEl.textContent = (a > 29700 ? 3e4 : Math.round(a / 50) * 50).toLocaleString("en-US");
      }
    }
    componentDidMount() {
      if (this.rootEl) this.rootEl.addEventListener("wheel", this.wheel, { passive: false });
      let n = 0;
      const start2 = () => {
        if (this.gone) return;
        if (!window.Lookdown3D || !this.canvas) {
          if (n++ < 100) this.wait = setTimeout(start2, 100);
          else {
            this.setState({ off: true, load: 1, ready: true });
            if (this.state.view === "dark" && this.state.flown) this.auto();
          }
          return;
        }
        try {
          const D = this.D;
          this.w = window.Lookdown3D.mount(this.canvas, {
            calm: () => this.still(),
            ink: this.inkEl,
            systems: D.systems,
            functions: D.functions,
            route: D.route,
            links: D.links,
            vehLabels: this.vl,
            fnLabels: this.fl,
            fnTags: this.ft,
            sysLabels: this.sl,
            name: this.who() || "Your name",
            item: "Coffee",
            amount: "$4.50",
            start: ["dark", "apron"].includes(this.state.view) ? "dark" : "home",
            onTap: () => this.tap(),
            onVeh: (v) => this.choose(v),
            onSeat: () => {
              if (this.state.view === "board") this.setState({ view: "seat" });
              this.noise("seat");
            },
            onDrop: (x, y, W, H) => {
              const e = this.rootEl && this.rootEl.querySelector(".tk");
              if (!e) return;
              const q = e.getBoundingClientRect(), o = this.rootEl.getBoundingClientRect();
              this.setState({ drop: { x: px(x - (q.left - o.left + q.width / 2)), y: px(y - (q.top - o.top + q.height / 2)) } });
            },
            onMark: (m) => {
              this.setState({ mark: m });
              if (m) this.noise(m === 6 ? "yes" : "mark");
            },
            onCount: (c) => {
              this.setState({ cnt: c > 0 ? c : 0 });
              if (c > 0) this.noise("tick");
              if (c === -1) this.noise("rocket");
            },
            onHoverV: (v) => {
              if (v !== this.state.hv) this.setState({ hv: v });
            },
            onStep: (s) => this.stepTo(s),
            onPick: (k) => k.s ? this.enter(k.s) : this.toMap(k.f),
            mist: (o, r) => {
              if (this.mistEl) {
                this.mistEl.style.opacity = o.toFixed(3);
                this.mistEl.style.background = r === "dark" ? "#01030b" : r === "day" ? "linear-gradient(to bottom, #3c5a90, #5b74a0 55%, #8a8fae)" : "linear-gradient(to bottom, #6f82ad, #9a95ab 48%, #c09a8b 78%, #a98a88)";
              }
            },
            alt: (a) => {
              if (this.state.view !== "sys" && this.state.view !== "topic") this.dial(a);
            }
          });
          this.setState({ live: true });
          const S = this.state;
          if (S.view === "dark") {
            this.w.warm((p) => {
              if (this.gone2) return;
              if (p >= 1) this.setState({ load: 1, ready: true }, () => {
                if (this.state.view === "dark" && this.state.flown) this.auto();
              });
              else this.setState({ load: p });
            });
            return;
          }
          if (S.view === "apron") this.w.enter();
          if (S.view === "map") this.w.go({ lvl: 1, fn: S.fn });
          if (S.view === "sys") {
            this.w.go({ lvl: 1, sys: S.sys, snap: true });
            this.w.sleep(true);
          }
        } catch (e) {
          this.w = null;
          this.setState({ off: true, load: 1, ready: true });
          if (this.state.view === "dark" && this.state.flown) this.auto();
          console.warn("3D is off:", e && e.message);
        }
      };
      const soon = (f) => {
        let done = false;
        const go = () => {
          if (!done) {
            done = true;
            f();
          }
        };
        requestAnimationFrame(() => setTimeout(go, 30));
        setTimeout(go, 400);
      };
      soon(start2);
    }
    componentWillUnmount() {
      this.gone = this.gone2 = true;
      [this.wait, this.t1, this.t2, this.t3, this.t4, this.t5, this.t6, this.t7].forEach(clearTimeout);
      this.noise("off");
      if (this.ro) this.ro.disconnect();
      if (this.rootEl) this.rootEl.removeEventListener("wheel", this.wheel);
      if (this.w) this.w.dispose();
    }
    stepTo(s) {
      if (s === 8) {
        if (["fly", "up"].includes(this.state.view)) {
          this.setState({ view: "home", step: 8, flown: true, cnt: 0, arr: true });
          clearTimeout(this.t7);
          this.t7 = setTimeout(() => this.setState({ arr: false }), 1e3);
          store.set("flown", "1");
          this.noise("top");
        }
      } else this.setState({ step: s });
    }
    // the doors open once; people who come back get the short version
    auto() {
      clearTimeout(this.t5);
      this.t5 = setTimeout(() => this.goIn(false), this.still() ? 200 : 1500);
    }
    goIn(sound) {
      if (this.state.view !== "dark") return;
      if (sound) {
        this.setState({ snd: true });
        this.snd = true;
        this.noise("start");
      }
      if (this.w) this.w.enter(this.state.flown);
      this.setState({ view: "apron", gone: true, fresh: !this.state.flown });
      this.t6 = setTimeout(() => this.setState({ late: true }), 1900);
    }
    choose(v) {
      if (this.state.view !== "apron") return;
      if (!this.w) {
        this.toHome();
        return;
      }
      this.setState({ view: "board", veh: v, naming: false });
      this.w.board(v);
      this.noise("board");
    }
    tap() {
      if (this.state.view !== "seat") return;
      const j = this.state.veh === "jet";
      this.setState({ view: j ? "fly" : "up", step: -1, mark: 0, cnt: 0, drop: null });
      this.w.tap();
      this.noise("tap");
      if (j) this.noise("jet");
    }
    // sound is made here, not downloaded: a low engine, moving air and a soft chime
    noise(k) {
      try {
        if (k === "start" && !this.ac) {
          const C = window.AudioContext || window.webkitAudioContext;
          if (!C) return;
          const a2 = this.ac = new C(), len = a2.sampleRate * 3, buf = a2.createBuffer(1, len, a2.sampleRate), d = buf.getChannelData(0);
          let b = 0;
          for (let i = 0; i < len; i++) {
            const x = Math.random() * 2 - 1;
            b = (b + 0.02 * x) / 1.02;
            d[i] = b * 3.2 + x * 0.06;
          }
          for (let i = 0; i < 4e3; i++) {
            const u = i / 4e3;
            d[len - 4e3 + i] = d[len - 4e3 + i] * (1 - u) + d[i] * u;
          }
          const s = a2.createBufferSource();
          s.buffer = buf;
          s.loop = true;
          s.loopStart = 4e3 / a2.sampleRate;
          s.loopEnd = 3;
          const f = this.af = a2.createBiquadFilter();
          f.type = "lowpass";
          f.frequency.value = 180;
          const g = this.ag = a2.createGain();
          g.gain.value = 0;
          this.am = a2.createGain();
          this.am.gain.value = 0.7;
          s.connect(f);
          f.connect(g);
          g.connect(this.am);
          this.am.connect(a2.destination);
          s.start();
          this.noise("night");
          return;
        }
        if (k === "off") {
          if (this.ac) this.ac.close();
          this.ac = null;
          return;
        }
        const a = this.ac;
        if (!a) return;
        const t = a.currentTime, go = (v, hz, s) => {
          this.ag.gain.cancelScheduledValues(t);
          this.ag.gain.setTargetAtTime(v, t, s);
          this.af.frequency.cancelScheduledValues(t);
          this.af.frequency.setTargetAtTime(hz, t, s);
        }, tone = (hz, at, d, v) => {
          const o = a.createOscillator(), g = a.createGain();
          o.type = "sine";
          o.frequency.value = hz;
          g.gain.setValueAtTime(0, t + at);
          g.gain.linearRampToValueAtTime(v, t + at + 0.012);
          g.gain.exponentialRampToValueAtTime(1e-4, t + at + d);
          o.connect(g);
          g.connect(this.am);
          o.start(t + at);
          o.stop(t + at + d + 0.05);
        };
        if (k === "night") go(0.1, 240, 1.2);
        if (k === "board") go(0.16, 320, 0.8);
        if (k === "seat") go(0.12, 200, 0.8);
        if (k === "tap") {
          tone(1318, 0.5, 0.5, 0.16);
          tone(1760, 0.62, 0.9, 0.14);
        }
        if (k === "mark") tone(988 + 60 * (this.state.mark || 0), 0.34, 0.5, 0.07);
        if (k === "yes") {
          tone(1046, 0.1, 0.9, 0.13);
          tone(1318, 0.2, 1, 0.13);
          tone(1568, 0.32, 1.4, 0.13);
        }
        if (k === "tick") tone(660, 0, 0.16, 0.1);
        if (k === "jet") {
          go(0.75, 620, 1.3);
          clearTimeout(this.n1);
          this.n1 = setTimeout(() => this.noise("cruise"), 4600);
        }
        if (k === "cruise") go(0.22, 420, 2);
        if (k === "rocket") {
          go(1, 900, 0.35);
          clearTimeout(this.n1);
          this.n1 = setTimeout(() => this.noise("top"), 1700);
        }
        if (k === "top") go(0.05, 300, 1.4);
        if (k === "hush") go(0, 200, 0.5);
      } catch (e) {
      }
    }
    flipSnd() {
      const on = !this.state.snd;
      this.snd = on;
      this.setState({ snd: on });
      if (on) {
        this.noise("start");
        if (this.ac && this.ac.state === "suspended") this.ac.resume();
      } else this.noise("off");
    }
    // some machines have animations switched off. There the visitor chooses at the door, and the page remembers
    asks() {
      return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
    still() {
      return this.calm = this.asks() && this.move !== "on";
    }
    setMove(m) {
      if (!this.asks()) return;
      this.move = m;
      this.setState({ motion: m });
      store.set("motion", m);
    }
    toHome() {
      clearTimeout(this.t1);
      clearTimeout(this.t2);
      if (this.w) {
        this.w.sleep(false);
        this.w.go({});
      }
      this.setState({ view: "home", fn: null, sys: null, sub: null, st: null, menu: false, playing: false, trace: -1, pick: null });
    }
    toMap(i) {
      clearTimeout(this.t1);
      clearTimeout(this.t2);
      if (i == null && this.small()) i = 0;
      if (this.w) {
        this.w.sleep(false);
        this.w.go({ lvl: 1, fn: i });
      }
      this.setState({ view: "map", fn: i, sys: null, sub: null, st: null, menu: false, playing: false, trace: -1, pick: null });
    }
    // the light you pick becomes the box in the middle of the drawing
    enter(id) {
      this.noise("hush");
      const S = this.state, on = S.view === "sys" || S.view === "topic", base = { view: "sys", sys: id, sub: null, fn: this.fnIx(id), menu: false, pick: null, trace: -1, playing: false, note: null, low: false, last: id };
      store.set("last", id);
      clearTimeout(this.t1);
      clearTimeout(this.t2);
      clearTimeout(this.t3);
      if (on || !this.w || this.still()) {
        this.setState({ ...base, st: "on" });
        if (this.paperEl) this.paperEl.scrollTop = 0;
        if (this.w) {
          this.w.go({ lvl: 1, sys: id, snap: true });
          this.t2 = setTimeout(() => this.w && this.w.sleep(true), 200);
        }
        this.dial(1e4);
        return;
      }
      const far = !["map", "home"].includes(S.view);
      this.w.sleep(false);
      this.w.go({ lvl: 1, sys: id, snap: far });
      this.setState({ ...base, st: null });
      this.t1 = setTimeout(() => {
        const q = this.w.where(id);
        this.setState({ st: "in", mx: px(q[0]), my: px(q[1]) });
        this.dial(1e4);
        this.t2 = setTimeout(() => {
          this.setState({ st: "on" });
          this.w && this.w.sleep(true);
        }, 900);
      }, far ? 60 : 330);
    }
    climb() {
      const S = this.state;
      if (S.view === "topic") {
        this.setState({ view: "sys" });
        return;
      }
      if (S.view === "map") {
        this.toHome();
        return;
      }
      if (S.sub) {
        this.setState({ sub: null, pick: null, trace: -1, playing: false });
        return;
      }
      if (S.view !== "sys") return;
      const f = S.fn;
      if (!this.w || this.still() || S.st !== "on") {
        this.toMap(f);
        return;
      }
      clearTimeout(this.t3);
      this.w.sleep(false);
      const q = this.w.where(S.sys);
      this.setState({ st: "out", mx: px(q[0]), my: px(q[1]), playing: false });
      this.t1 = setTimeout(() => this.toMap(f), 430);
    }
    jump(k) {
      const S = this.state;
      if (k === 0) this.toHome();
      if (k === 1) this.toMap(S.fn);
      if (k === 2) this.slide(0);
      if (k === 3) this.slide(1);
    }
    slide(g) {
      if (!this.paperEl) return;
      if (this.state.view === "topic") this.setState({ view: "sys" });
      this.paperEl.scrollTo({ top: g ? this.groundEl.offsetTop + (this.small() ? 60 : 110) : 0, behavior: this.still() ? "auto" : "smooth" });
    }
    scrolled() {
      const p = this.paperEl, g = this.groundEl;
      if (!p || !g) return;
      const u = Math.min(1, p.scrollTop / Math.max(1, Math.min(g.offsetTop, p.scrollHeight - p.clientHeight)));
      this.dial(1e4 * (1 - u));
      const low = u > 0.55;
      if (low !== this.state.low) this.setState({ low });
    }
    open(i) {
      const s = this.sysOf(this.state.sys), c = s.cards[i];
      if (c.kind === "link") location.href = window.PS_AT + c.href;
      else this.setState({ view: "topic", card: i, set: { ...c.start || {} }, call: 0, ev: 0, code: false });
    }
    // follow one payment through the drawing
    play() {
      const S = this.state, go = this.arch().go;
      if (S.playing) {
        clearTimeout(this.t3);
        this.setState({ playing: false });
        return;
      }
      const i = S.trace < 0 || S.trace >= go.length - 1 ? 0 : S.trace;
      this.setState({ playing: true, trace: i, pick: null });
      this.peek();
      this.tick(i);
    }
    tick(i) {
      clearTimeout(this.t3);
      this.t3 = setTimeout(() => {
        const go = this.arch().go;
        if (!this.state.playing || !["sys"].includes(this.state.view)) return;
        if (i + 1 < go.length) {
          this.setState({ trace: i + 1 });
          this.peek();
          this.tick(i + 1);
        } else this.setState({ playing: false });
      }, 3400);
    }
    peek() {
      if (!this.small()) return;
      clearTimeout(this.t4);
      this.t4 = setTimeout(() => {
        const e = this.planEl && this.planEl.querySelector('.box[aria-pressed="true"]');
        if (e) e.scrollIntoView({ block: "center", behavior: this.still() ? "auto" : "smooth" });
      }, 60);
    }
    hop(k) {
      const go = this.arch().go, i = Math.max(0, Math.min(go.length - 1, this.state.trace + k));
      clearTimeout(this.t3);
      this.setState({ trace: i, playing: false, pick: null });
      this.peek();
    }
    arch() {
      return this.state.sub ? this.D.sub[this.state.sub] : this.sysOf(this.state.sys).arch;
    }
    // where every box and arrow goes, for the room there is
    draw() {
      const S = this.state, s = this.sysOf(S.sys), A = this.arch(), W = S.w, H = S.h, tall = W < 760;
      if (!W || !H) return { nodes: [], ext: [], edges: [], labels: [], ph: "760px" };
      const rows = Math.max(...Object.values(A.n).map((n) => n[1]), ...A.in.map((x) => x[1]), ...A.out.map((x) => x[1])) + 1, sys = (id) => this.sysOf(id), pick = S.trace >= 0 ? A.go[S.trace] : S.pick, seen = S.trace >= 0 ? A.go.slice(0, S.trace + 1) : null;
      let nw, nh, ew, eh, cx, cy, B;
      if (tall) {
        nw = Math.min(118, W / 3 - 10);
        nh = 98;
        ew = nw;
        eh = 72;
        const top = [36, 178, 324, 470, 612];
        cx = (c, r) => rows < 3 ? (r + 0.5) * W / 3 : (r + 0.5) * W / 3;
        cy = (c) => top[c];
        B = [-6, 114, W + 12, 420];
      } else {
        const wide = Math.min(W, 1500), x0 = (W - wide) / 2;
        nw = Math.min(208, wide * 0.168);
        ew = Math.min(182, wide * 0.15);
        nh = Math.min(88, H / rows * 0.64);
        eh = Math.min(78, nh);
        const pad = 26, bx = x0 + ew + wide * 0.046, bw = wide - 2 * (ew + wide * 0.046), gap = (bw - 2 * pad - 3 * nw) / 2;
        cx = (c) => c === 0 ? x0 + ew / 2 : c === 4 ? x0 + wide - ew / 2 : bx + pad + nw / 2 + (c - 1) * (nw + gap);
        cy = (c, r) => H * (r + 0.5) / rows * 0.94 + H * 0.03;
        B = [bx, 0, bw, H];
      }
      const P = {}, put = (k, c, r, w, h2) => {
        P[k] = tall ? { x: cx(c, r), y: cy(c, r), w, h: h2, c, r } : { x: cx(c, r), y: cy(c, r), w, h: h2, c, r };
      };
      Object.entries(A.n).forEach(([k, n]) => put(k, n[0], n[1], nw, nh));
      A.in.forEach((q2, i) => put("in" + i, 0, q2[1], ew, eh));
      A.out.forEach((q2, i) => put("out" + i, 4, q2[1], ew, eh));
      const res = (k, side) => {
        if (A.n[k]) return k;
        if (/^\d$/.test(k)) return "in" + k;
        if (/^(in|out)\d$/.test(k)) return k;
        const f = (L, p) => {
          const i = L.findIndex((x) => x[0] === (k === "net" ? "Card networks" : k));
          return i < 0 ? null : p + i;
        };
        return side === "a" ? f(A.in, "in") || f(A.out, "out") : f(A.out, "out") || f(A.in, "in");
      };
      const edges = [], labels = [];
      let ride = null;
      (A.e || []).forEach((str, i) => {
        if ((A.cut || []).includes(str)) return;
        const [ab, lab] = str.split(":"), m = ab.match(/^(.+?)([>~])(.+)$/), ka = res(m[1], "a"), kb = res(m[3], "b"), a = P[ka], b = P[kb];
        if (!a || !b) return;
        const soft = m[2] === "~";
        let pts;
        const same = a.c === b.c;
        if (tall ? !same : same) {
          const y = b.y > a.y ? 1 : -1;
          const xa = a.x, ya = a.y + y * a.h / 2, xb = b.x, yb = b.y - y * (b.h / 2 + 8);
          const my2 = tall ? (ya + yb) / 2 : (ya + yb) / 2;
          pts = Math.abs(xa - xb) < 2 ? [[xa, ya], [xb, yb]] : [[xa, ya], [xa, my2], [xb, my2], [xb, yb]];
        } else {
          const d2 = b.x > a.x ? 1 : -1, xa = a.x + d2 * a.w / 2, xb = b.x - d2 * (b.w / 2 + 8), mx2 = (xa + xb) / 2 + (!tall && a.c === 3 ? (B[0] + B[2] - (xa + xb) / 2) * 0 : 0);
          pts = Math.abs(a.y - b.y) < 2 ? [[xa, a.y], [xb, b.y]] : [[xa, a.y], [mx2, a.y], [mx2, b.y], [xb, b.y]];
        }
        const R2 = 12;
        let d = "M" + pts[0].map((v) => v.toFixed(1)).join(" ");
        for (let j = 1; j < pts.length; j++) {
          const p = pts[j], q2 = pts[j - 1], n = pts[j + 1];
          if (!n) {
            d += "L" + p[0].toFixed(1) + " " + p[1].toFixed(1);
            break;
          }
          const l1 = Math.hypot(p[0] - q2[0], p[1] - q2[1]), l2 = Math.hypot(n[0] - p[0], n[1] - p[1]), r = Math.min(R2, l1 / 2, l2 / 2);
          d += "L" + (p[0] + (q2[0] - p[0]) / l1 * r).toFixed(1) + " " + (p[1] + (q2[1] - p[1]) / l1 * r).toFixed(1) + "Q" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " " + (p[0] + (n[0] - p[0]) / l2 * r).toFixed(1) + " " + (p[1] + (n[1] - p[1]) / l2 * r).toFixed(1);
        }
        const e = pts[pts.length - 1], g = pts[pts.length - 2], ux = Math.sign(Math.round(e[0] - g[0])), uy = Math.sign(Math.round(e[1] - g[1])), tip = `M${(e[0] + ux * 6).toFixed(1)} ${(e[1] + uy * 6).toFixed(1)}L${(e[0] - ux * 3 - uy * 5).toFixed(1)} ${(e[1] - uy * 3 - ux * 5).toFixed(1)}L${(e[0] - ux * 3 + uy * 5).toFixed(1)} ${(e[1] - uy * 3 + ux * 5).toFixed(1)}Z`;
        const ends = [ka, kb], hot = pick ? seen ? (seen.includes(ka) || ka.startsWith("in")) && seen.includes(kb) : ends.includes(pick) : false, now = seen && kb === pick && (S.trace === 0 ? ka.startsWith("in") : seen.includes(ka)), back = seen && !now && ka === pick && seen.includes(kb) && S.trace > 0 && A.go[S.trace - 1] === kb;
        if (now && (!ride || A.go[S.trace - 1] === ka)) ride = d;
        void back;
        edges.push({ d, tip, c: hot || now ? "#e0701e" : pick ? "#bccbdc" : soft ? "#c07a3e" : "#5a86bd", w: hot || now ? 3 : 2, da: soft ? "4 6" : "1", pl: soft ? void 0 : "1", cls: soft ? "" : "ln", dl: (0.32 + i * 0.045).toFixed(2) + "s", z: hot ? 1 : 0 });
        if (lab && !tall) {
          const L = Math.max(...pts.slice(1).map((p, j) => Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]))), vert = same, room = vert ? 99 : Math.abs(pts[0][0] - e[0]);
          if (vert) labels.push({ t: lab, x: px(a.x + 10), y: px((pts[0][1] + e[1]) / 2), tx: "0", ty: "-50%" });
          else if (lab.length * 7 < room * (pts.length > 2 ? 1.6 : 1.02)) labels.push(pts.length > 2 ? { t: lab, x: px(pts[0][0] + 6), y: px(pts[0][1] - 5), tx: "0", ty: "-100%" } : { t: lab, x: px((pts[0][0] + e[0]) / 2), y: px(a.y - 6), tx: "-50%", ty: "-100%" });
          void L;
        }
      });
      edges.sort((a, b) => a.z - b.z);
      const parts = s.parts, info = (k) => {
        const n = A.n[k];
        if (!n) return null;
        if (typeof n[3] === "number") {
          const p = parts[n[3]];
          return { name: p.name, tech: n[4], say: p.say, given: p.given, back: p.back, sub: n[6] };
        }
        return { name: n[3], tech: n[4], say: n[5], sub: n[6] };
      };
      const box = (k) => ({ x: px(P[k].x - P[k].w / 2), y: px(P[k].y - P[k].h / 2), w: px(P[k].w), h: px(P[k].h) }), al = tall ? { al: "center", fd: "column", jc: "center" } : { al: "left", fd: "row", jc: "flex-start" };
      const nodes = Object.keys(A.n).map((k, i) => {
        const n = A.n[k], q2 = info(k), K = KIND[n[2]], on = pick === k, past = seen && seen.includes(k), deep = !!q2.sub;
        return { ...box(k), ...al, name: q2.name, tech: q2.tech, icon: K[0], on, bg: on ? "#0b2c60" : deep ? "#e3eefb" : "#f4f8fc", c: on ? "#ffffff" : "#10233f", c2: on ? "#cfe0f5" : "#4a617f", ibg: on ? "#ff9a4a" : K[1], ic: on ? "#2a1204" : "#ffffff", sh: on ? "0 14px 34px rgba(11,44,96,.35)" : deep ? "0 0 0 2px #7fb0ea" : "0 1px 0 rgba(16,48,98,.05), 0 4px 14px rgba(16,48,98,.09)", o: seen && !past ? 0.5 : 1, pad: tall ? "8px 4px" : "8px 12px", gap: tall ? "7px" : "12px", iw: tall ? "36px" : "40px", fs: tall ? "14px" : W < 1e3 ? "15px" : "16.500px", dl: ((S.st === "in" ? 0.42 : 0.15) + (n[0] - 1) * 0.09 + n[1] * 0.05).toFixed(2) + "s", go: () => {
          clearTimeout(this.t3);
          this.setState({ pick: S.trace < 0 && S.pick === k ? null : k, trace: -1, playing: false });
          this.peek();
        } };
      });
      const ext = [...A.in.map((q2, i) => ["in" + i, q2[0]]), ...A.out.map((q2, i) => ["out" + i, q2[0]])].map(([k, id]) => {
        const y = sys(id);
        return { ...box(k), ...al, name: y ? y.nick : id, sub: y ? y.name : k[0] === "i" ? "Asks" : "Outside", dis: !y, bg: y ? "#0b2c60" : "#dbe6f1", c: y ? "#ffffff" : "#10233f", c2: y ? "#bfd6f2" : "#4a617f", dot: y ? "#cfe6ff" : "#7d95b1", ring: y ? "rgba(140,196,255,.3)" : "rgba(125,149,177,.22)", fs: tall ? "13.500px" : "15px", cur: y ? "pointer" : "default", dl: ".55s", go: () => y && this.enter(id) };
      });
      const q = pick && info(pick), tr = S.trace >= 0, mx = parseFloat(S.mx) || 0, my = parseFloat(S.my) || 0, off = this.planEl && this.paperEl ? this.planEl.offsetTop : 0;
      return {
        key: s.id + (S.sub || "") + (tall ? "t" : "w"),
        w: W,
        h: H,
        bx: px(B[0]),
        by: px(B[1]),
        bw: px(B[2]),
        bh: px(B[3]),
        ox: px(mx - (this.planEl ? this.planEl.offsetLeft : 0) - B[0]),
        oy: px(my - off),
        ph: "652px",
        nodes,
        ext,
        edges,
        labels,
        ride: tr && !!ride,
        rk: "r" + S.trace,
        rp: ride ? `path("${ride}")` : "none",
        play: () => this.play(),
        playL: S.playing ? "Pause" : tr && S.trace < A.go.length - 1 ? "Carry on" : tr ? "Follow it again" : "Follow a payment",
        playD: S.playing ? "M3 2h4v14H3zM11 2h4v14h-4z" : "M4 2l12 7-12 7z",
        sbg: q ? "#0b2c60" : "#ffffff",
        sc: q ? "#ffffff" : "#10233f",
        sc2: q ? "#ffcf9f" : "#4a617f",
        sc3: q ? "#dbe7f7" : "#2c4264",
        sk: pick || "none" + s.id,
        sn: q ? q.name : S.sub ? A.name : "Inside " + s.nick,
        st: q ? tr ? "" : q.tech : "",
        ss: q ? q.say || "This one is a system of its own." : S.sub ? A.line : "Follow a payment through it, or pick any box to see what it does.",
        isLegend: !q,
        onq: !!q,
        tracing: tr,
        tn: S.trace + 1 + " of " + A.go.length,
        prev: () => this.hop(-1),
        next: () => this.hop(1),
        sub: !!(q && q.sub),
        goSub: () => {
          clearTimeout(this.t3);
          this.setState({ sub: q.sub, pick: null, trace: -1, playing: false });
        }
      };
    }
    renderVals() {
      const S = this.state, D = this.D, V = S.view, who = this.who() || "there", s = S.sys ? this.sysOf(S.sys) : null, onP = !!s && S.st != null && ["sys", "topic"].includes(V), day = onP && S.st !== "out" && !S.menu, pill = (on) => ({ on, bg: on ? "#10233f" : "#dde8f3", c: on ? "#ffffff" : "#10233f", nbg: on ? "#ffffff" : "#1c4a8e", nc: on ? "#0a2348" : "#ffffff" });
      let v = {}, marks = [], next = () => {
      }, nextL = "Next", navL = "";
      const cardsOf = (x) => x.cards.map((c, i) => ({ c, i })).filter((q2) => q2.c.kind !== "tour");
      if (V === "topic") {
        const c = s.cards[S.card], k = c.kind, L = cardsOf(s);
        v = { key: s.id + "t" + S.card, over: k === "try" ? c.title : s.nick, big: c.title, col: "#10233f", say: c.sub + "." };
        if (k === "try") {
          const r = c.out(S.set), w = r.view;
          Object.assign(v, {
            isTry: true,
            big: r.big,
            say: r.say,
            col: TONE[r.tone || "calm"],
            hasNote: !!c.note,
            note: c.note ? c.note + ", for illustration." : "",
            isPath: !!w.path,
            path: (w.path || []).map((x, i, a) => ({ name: x, w: i < a.length - 1 ? "20px" : "0", d: i * 0.1 + "s", bg: i === a.length - 1 ? r.tone ? TONE[r.tone] : "#0a5cc0" : "#dde8f3", c: i === a.length - 1 ? "#ffffff" : "#10233f" })),
            isBars: !!w.bars,
            bars: (w.bars || []).map((x) => ({ name: x[0], w: Math.max(0, Math.min(100, x[1])) + "%", c: HUE[x[2]], val: x[3] })),
            isList: !!w.list,
            list: (w.list || []).map((x, i) => ({ name: x[0], val: x[1], c: DOT[x[2]], d: i * 0.09 + "s" })),
            isMeter: w.meter != null,
            at: Math.max(3, Math.min(97, w.meter || 0)) + "%",
            marks: (w.marks || []).map((m, i) => ({ name: m, f: [35, 30, 35][i], wt: [w.meter < 35, w.meter >= 35 && w.meter < 65, w.meter >= 65][i] ? 600 : 400 })),
            meterL: "Score " + Math.round(w.meter || 0) + " of 100",
            asks: c.opts.map(([q2, key, list]) => ({ q: q2, opts: list.map(([val, name]) => ({ name, ...pill(S.set[key] === val), pick: () => this.setState({ set: { ...S.set, [key]: val } }) })) }))
          });
        }
        if (k === "api") {
          const i = S.call || 0, q2 = c.calls[i], row = (r) => ({ k: S.code ? r[1] : r[0], v: r[2] });
          Object.assign(v, { isApi: true, ck: i + "" + S.code, font: S.code ? "ui-monospace, Menlo, Consolas, monospace" : "inherit", calls: c.calls.map((x, j) => ({ name: x.name, ...pill(i === j), pick: () => this.setState({ call: j }) })), talk: [{ who: "They ask", ml: "0", mr: "56px", r: "20px 20px 20px 4px", bg: "#e6eef6", c: "#10233f", rows: q2.send.map(row) }, { who: "We answer", ml: "56px", mr: "0", r: "20px 20px 4px 20px", bg: "#0b4fae", c: "#ffffff", rows: q2.back.map(row) }], flip: () => this.setState({ code: !S.code }), flipL: S.code ? "Show it in plain words" : "Show the names engineers use" });
        }
        if (k === "events") Object.assign(v, { isEvents: true, items: c.items.map((x, i) => {
          const on = (S.ev || 0) === i;
          return { name: x[0], say: x[1], who: x[2].map((n) => ({ name: n })), on, bg: on ? "#0b2c60" : "#e6eef6", c: on ? "#ffffff" : "#10233f", c2: on ? "#cfe0f5" : "#40566f", pick: () => this.setState({ ev: i }) };
        }) });
        if (k === "what") Object.assign(v, { isWhat: true, rows: c.rows.map((r) => ({ a: r[0], b: r[1] })) });
        marks = L.map((q2) => ({ name: q2.c.title, i: q2.i, go: () => this.open(q2.i) }));
        navL = "More about " + s.nick;
        const nx = L.find((q2) => q2.i > S.card && q2.c.kind !== "link");
        next = () => nx ? this.open(nx.i) : this.setState({ view: "sys" });
        nextL = nx ? "Next" : "Done";
      }
      const F = D.functions, st = S.step, f = st >= 0 && st < 8 ? { show: true, key: "c" + st, big: TRIP[st][0], say: TRIP[st][1] } : st === -2 ? { show: true, key: "wait", big: "Asking the bank…", say: "Only they can say yes." } : st === -4 ? { show: true, key: "go", big: "Here it goes", say: "One $4.50 coffee." } : { show: false }, cur = st === -4 ? -1 : st === -5 ? S.mark - 1 : st === -2 ? 5 : st === -3 ? 8 : st;
      const fo = S.fn != null ? F[S.fn] : null, flown = S.flown;
      const crumbs = [{ name: "30,000 ft", go: () => this.toHome(), wt: 400 }];
      if (s) {
        crumbs.push({ name: F[this.fnIx(s.id)].name, go: () => this.toMap(this.fnIx(s.id)), wt: 400 }, { name: s.nick, go: () => {
          this.setState({ view: "sys", sub: null, pick: null, trace: -1, playing: false });
          this.slide(0);
        }, wt: V === "sys" && !S.sub ? 600 : 400 });
        if (S.sub && V === "sys") crumbs.push({ name: D.sub[S.sub].name, go: () => {
        }, wt: 600 });
        if (V === "topic") crumbs.push({ name: s.cards[S.card].title, go: () => {
        }, wt: 600 });
      }
      const lev = V === "home" ? 0 : V === "map" ? 1 : V === "sys" ? S.low ? 3 : 2 : -1, q = S.q.trim().toLowerCase(), hit = (x, g) => !q || (x.nick + " " + x.name + " " + x.line + " " + g.name).toLowerCase().includes(q) || Object.values(x.arch.n).some((n) => String(typeof n[3] === "number" ? x.parts[n[3]].name : n[3]).toLowerCase().includes(q)), all = F.map((g) => ({ name: g.name, rows: g.sys.map((id) => this.sysOf(id)).filter((x) => hit(x, g)).map((x) => ({ nick: x.nick, name: x.name, go: () => {
        this.setState({ q: "" });
        this.enter(x.id);
      } })) })).filter((g) => g.rows.length), menu = S.menu || S.off && ["home", "map"].includes(V), tint = ["#0b2c60", "#123a78", "#0b2c60"];
      const pre = ["dark", "apron", "board", "seat"].includes(V), jetS = S.veh === "jet", first = !flown;
      const picks = [["jet", "Take off", "See a payment happen, step by step"], ["rocket", "Lift off", "Go straight to the top"]].map(([id, name, say], i) => {
        const hot = S.hv === id, main = first ? i === 0 : i === 1;
        return { name, say, aria: name + ". " + say, ref: this.vlr[i], go: () => this.choose(id), on: () => {
          this.setState({ hv: id });
          if (this.w) this.w.wake(id);
        }, out: () => {
          this.setState({ hv: null });
          if (this.w) this.w.wake(null);
        }, bg: hot ? "#ffffff" : "rgba(18,48,102,.88)", c: hot ? "#0a2348" : "#ffffff", c2: hot ? "#40566f" : "#cfe0f6", sbg: main ? "#ffffff" : "rgba(30,72,140,.94)", sc: main ? "#0a2348" : "#ffffff", sc2: main ? "#40566f" : "#cfe0f6" };
      });
      return {
        cv: this.cv,
        ink: this.ink,
        root: this.root,
        mist: this.mist,
        needle: this.needle,
        altN: this.altN,
        paper: this.paper,
        ground: this.ground,
        plan: this.plan,
        findR: this.findR,
        cvO: S.live ? 1 : 0,
        homeP: !S.live && !pre ? 1 : 0,
        gateP: !S.live && pre ? 1 : 0,
        who,
        day,
        hasDark: V === "dark" || V === "apron" && !S.late,
        gone: S.gone,
        firstTime: first && S.ready,
        loading: !S.ready,
        loadW: (1 - S.load).toFixed(3),
        loadAt: (S.load * 100).toFixed(1) + "%",
        darkSay: first ? "Every payment takes a journey" : "Welcome back, " + who,
        rootCls: this.still() ? "p calm" : "p",
        asks: this.asks() && !S.off,
        goIn: () => {
          this.setMove("on");
          this.goIn(false);
        },
        goInSound: () => {
          this.setMove("on");
          this.goIn(true);
        },
        goInCalm: () => {
          this.setMove("off");
          this.goIn(false);
        },
        flipMove: () => this.setMove(this.still() ? "on" : "off"),
        moveL: this.still() ? "Turn movement on" : "Turn movement off",
        readySay: S.off ? "This browser has 3D turned off, so you’ll see still pictures." : "Your jet is ready.",
        isApron: V === "apron",
        headCls: S.fresh ? "hold" : "rise",
        offD: S.off,
        picks,
        isSeat: V === "seat",
        seatL: jetS ? "8.5%" : "13.5%",
        seatSay: jetS ? "It’s your ticket, and it pays for a $4.50 coffee. Follow the payment all the way up." : "It’s your ticket. Next stop, the top.",
        tap: () => this.tap(),
        hasCount: V === "up" && S.cnt > 0,
        cnt: S.cnt,
        hasSnd: ["apron", "board", "seat", "fly", "up"].includes(V),
        snd: S.snd,
        sndL: S.snd ? "Sound is on" : "Sound is off",
        flipSnd: () => this.flipSnd(),
        sndD: S.snd ? "M3 8v4h3l4 3.500v-11L6 8zM13 7.500a4 4 0 0 1 0 5M15.500 5a7.500 7.500 0 0 1 0 10" : "M3 8v4h3l4 3.500v-11L6 8zM13.500 8l4 4M17.500 8l-4 4",
        isFly: V === "fly",
        isHome: V === "home" && !menu,
        isMap: V === "map" && !menu,
        isTopic: V === "topic",
        hasPaper: onP,
        st: S.st,
        mx: S.mx,
        my: S.my,
        onScroll: () => this.scrolled(),
        menu,
        hello: "Welcome, " + (who === "there" ? "aboard" : who),
        replay: () => {
          clearTimeout(this.t6);
          this.setState({ view: "dark", gone: false, late: false, fresh: true, flown: false, naming: false });
          if (this.w) this.w.dark();
        },
        canReplay: flown || !S.fresh,
        hasLast: flown && !!S.last,
        lastName: S.last ? this.sysOf(S.last).nick : "",
        goLast: () => this.enter(S.last),
        naming: S.naming,
        notNaming: !S.naming,
        startName: () => this.setState({ naming: true }),
        nameV: S.name != null ? S.name : this.props.visitor ?? "Seshu",
        rename: (e) => {
          const n = e.target.value.slice(0, 22);
          this.setState({ name: n });
          if (this.w) this.w.card({ name: n.trim() || "Your name" });
        },
        f,
        capT: st === -2 || st >= 5 && st < 8 ? "44%" : "49%",
        hasEight: st !== -1,
        dropA: !!S.drop,
        dx: S.drop ? S.drop.x : "0px",
        dy: S.drop ? S.drop.y : "0px",
        who2: who === "there" ? "Your card" : who,
        t: { ok: S.mark >= 6, fly: S.mark > 0, key: "k" + S.mark, num: S.mark >= 5 ? "4895 •••• •••• 7720" : "4111 •••• •••• 1111", say: S.mark ? st === -2 ? "Waiting for the bank" : TRIP[S.mark - 1][2] : "On its way", marks: TRIP.slice(0, S.mark).map((m, i) => ({ d: m[3], bg: i === 5 ? "#3ddc97" : "#ffffff", c: i === 5 ? "#04331f" : "#0b479f" })) },
        skip: () => this.w && this.w.skip(),
        eight: F.map((x, i) => ({ name: x.name, f: i === 7 ? this.small() ? "0 0 14px" : "0 0 120px" : "1 1 0", line: i < 7 ? "block" : "none", done: cur > i ? 1 : 0, bg: cur > i ? "#ffcf9f" : cur === i ? "#ffffff" : "#35598c", sh: cur === i ? "0 0 0 5px rgba(255,207,159,.35), 0 0 18px 4px rgba(255,190,120,.7)" : "none", c: cur === i ? "#ffffff" : "#c3d6ef", wt: cur === i ? 600 : 400 })),
        fnl: F.map((x, i) => ({ name: x.name, ref: this.flr[i], go: () => this.toMap(i), on: () => this.w && this.w.hoverFn(i), off: () => this.w && this.w.hoverFn(null) })),
        fnt: F.map((x, i) => ({ name: x.name, ref: this.ftr[i], sel: S.fn === i, go: () => this.toMap(S.fn === i && !this.small() ? null : i) })),
        sysl: D.systems.map((x, i) => ({ nick: x.nick, name: x.name, ref: this.slr[i], go: () => this.enter(x.id), on: () => this.w && this.w.hover(x.id), off: () => this.w && this.w.hover(null) })),
        down: () => this.toMap(null),
        m: { key: "m" + S.fn, big: fo ? fo.name : "The systems behind it", say: fo ? fo.does : "Fifteen systems, sitting under the step they help with. Pick one to look inside.", foc: !!fo && !this.small(), all: () => this.toMap(null), n: (S.fn || 0) + 1, prev: () => this.toMap(((S.fn || 0) + 7) % 8), next: () => this.toMap(((S.fn || 0) + 1) % 8) },
        s: s ? { id: s.id + (S.sub || ""), step: "Step " + (this.fnIx(s.id) + 1) + ", " + F[this.fnIx(s.id)].name.toLowerCase(), nick: S.sub ? D.sub[S.sub].name : s.nick, name: S.sub ? "Part of " + s.nick + "." : s.name + ".", line: S.sub ? D.sub[S.sub].line : s.line, cards: cardsOf(s).map(({ c, i }, j) => ({ bg: tint[j % 3], title: c.title, sub: c.sub, tour: false, play: c.kind === "try", api: c.kind === "api", events: c.kind === "events", what: c.kind === "what" || c.kind === "link", go: () => this.open(i) })), links: TEAM.map((t, i) => ({ name: t[0], say: S.note === i ? "This opens the team’s own page" : t[1], on: S.note === i, go: () => this.setState({ note: S.note === i ? null : i }) })) } : { cards: [], links: [] },
        d: onP ? this.draw() : { nodes: [], ext: [], edges: [], labels: [] },
        toGround: () => this.slide(1),
        v,
        marks: marks.map((m) => {
          const on = m.i === S.card;
          return { ...m, cur: on ? "step" : "false", h: on ? "6px" : "3px", dbg: on ? "#0a5cc0" : "#aac3dc", wt: on ? 600 : 400 };
        }),
        next,
        nextL,
        navL,
        up: () => this.setState({ view: "sys" }),
        upL: s ? "Back to " + s.nick : "Back",
        flyA: ["fly", "up"].includes(V),
        hasG: ["fly", "up"].includes(V) || V === "home" && S.arr && !menu,
        gOut: V === "home",
        gOut2: V === "home" && !!S.arr,
        tape: this.tape,
        gbox: this.gbox,
        tks: Array.from({ length: 34 }, (_, i) => ({ y: 150 - i * 62 + "px", n: i > 30 ? "" : (i * 1e3).toLocaleString("en-US"), o: i > 30 ? 0 : 1 })),
        hasAlt: !menu && !pre && V !== "topic" && !(S.off && !onP),
        altC: day ? "#10233f" : "#ffffff",
        levels: [["30,000 ft", "The payment"], ["20,000 ft", "The systems"], ["10,000 ft", "Inside one"], ["Ground", "Explore"]].map(([nme, what], i) => {
          const dis = ["fly", "up"].includes(V) || i > 1 && !s;
          return { name: nme, what, top: [22, 117, 213, 308][i] + "px", cur: lev === i ? "step" : "false", wt: lev === i ? 700 : 500, dis, o: dis ? 0.5 : lev === i ? 1 : 0.85, go: () => this.jump(i) };
        }),
        hasCrumb: onP && !menu,
        crumbs,
        canUp: ["map", "sys", "topic"].includes(V) && !menu,
        climb: () => this.climb(),
        climbL: V === "topic" ? "Close" : "Climb",
        canMenu: !["dark", "board", "seat", "fly", "up"].includes(V),
        openMenu: () => {
          this.found = null;
          if (S.off && ["home", "map"].includes(V)) this.setState({ view: "apron", gone: true, late: true, fresh: false, menu: false });
          else this.setState({ menu: !S.menu, q: "" });
        },
        menuA: menu ? "Close" : "Find a system",
        menuL: menu ? "Close" : "Find a system",
        menuCls: menu ? "" : "crumb",
        menuD: menu ? "M3 3l12 12M15 3L3 15" : "M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM12.500 12.500L16 16",
        btnBg: day ? "#ffffff" : "rgba(26,62,120,.85)",
        btnC: day ? "#10233f" : "#ffffff",
        headC: day ? "#10233f" : "#ffffff",
        headB: day ? "rgba(217,230,243,.94)" : menu ? "#071733" : "transparent",
        logoS: day ? "#0a5cc0" : "#8cc6ff",
        again: () => {
          [this.t1, this.t2, this.t3].forEach(clearTimeout);
          this.setState({ view: "apron", gone: true, late: true, fresh: false, cnt: 0, hv: null, sys: null, sub: null, fn: null, menu: false, step: -1, st: null, playing: false, trace: -1, pick: null });
          if (this.w) this.w.apron();
          this.noise("night");
        },
        q: S.q,
        setQ: (e) => this.setState({ q: e.target.value }),
        all,
        none: !all.length,
        esc: (e) => {
          if (e.key !== "Escape") return;
          if (S.menu) this.setState({ menu: false });
          else if (["fly"].includes(V) && this.w) this.w.skip();
          else if (S.pick || S.trace >= 0) {
            clearTimeout(this.t3);
            this.setState({ pick: null, trace: -1, playing: false });
          } else if (V === "seat") {
            this.setState({ view: "apron", late: true, fresh: false });
            this.w.apron();
          } else if (!pre) this.climb();
        }
      };
    }
  };
  start(Component, index_view_default);
})();
