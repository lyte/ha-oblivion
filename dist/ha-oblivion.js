const It = "oblivion-fonts";
function fe(e) {
  try {
    const t = import.meta.url;
    return t.includes("/src/") || t.includes("@fs") || t.includes("/preview") ? `/${e}` : new URL(`./fonts/${e}`, t).href;
  } catch {
    return `/local/community/ha-oblivion/fonts/${e}`;
  }
}
function ve() {
  if (typeof document > "u" || document.getElementById(It)) return;
  const t = [
    ["Space Grotesk", "SpaceGrotesk-Regular.woff2", "400"],
    ["Space Grotesk", "SpaceGrotesk-Medium.woff2", "500"],
    ["Space Grotesk", "SpaceGrotesk-SemiBold.woff2", "600"],
    ["Space Grotesk", "SpaceGrotesk-Bold.woff2", "700"],
    ["JetBrains Mono", "JetBrainsMono-Regular.woff2", "400"],
    ["JetBrains Mono", "JetBrainsMono-Medium.woff2", "500"],
    ["JetBrains Mono", "JetBrainsMono-Bold.woff2", "700"]
  ].map(
    ([o, i, n]) => `@font-face{font-family:'${o}';src:url('${fe(i)}') format('woff2');font-weight:${n};font-style:normal;font-display:swap;}`
  ).join(""), s = document.createElement("style");
  s.id = It, s.textContent = t, document.head.appendChild(s);
}
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const dt = globalThis, Nt = dt.ShadowRoot && (dt.ShadyCSS === void 0 || dt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Dt = Symbol(), Wt = /* @__PURE__ */ new WeakMap();
let se = class {
  constructor(t, s, o) {
    if (this._$cssResult$ = !0, o !== Dt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (Nt && t === void 0) {
      const o = s !== void 0 && s.length === 1;
      o && (t = Wt.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), o && Wt.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ge = (e) => new se(typeof e == "string" ? e : e + "", void 0, Dt), be = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((o, i, n) => o + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + e[n + 1], e[0]);
  return new se(s, e, Dt);
}, ye = (e, t) => {
  if (Nt) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const o = document.createElement("style"), i = dt.litNonce;
    i !== void 0 && o.setAttribute("nonce", i), o.textContent = s.cssText, e.appendChild(o);
  }
}, Gt = Nt ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const o of t.cssRules) s += o.cssText;
  return ge(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: $e, defineProperty: xe, getOwnPropertyDescriptor: we, getOwnPropertyNames: _e, getOwnPropertySymbols: ke, getPrototypeOf: Ae } = Object, gt = globalThis, Jt = gt.trustedTypes, Ce = Jt ? Jt.emptyScript : "", Oe = gt.reactiveElementPolyfillSupport, X = (e, t) => e, ht = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Ce : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let s = e;
  switch (t) {
    case Boolean:
      s = e !== null;
      break;
    case Number:
      s = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(e);
      } catch {
        s = null;
      }
  }
  return s;
} }, Ht = (e, t) => !$e(e, t), Vt = { attribute: !0, type: String, converter: ht, reflect: !1, useDefault: !1, hasChanged: Ht };
Symbol.metadata ??= Symbol("metadata"), gt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let K = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = Vt) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const o = Symbol(), i = this.getPropertyDescriptor(t, o, s);
      i !== void 0 && xe(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, s, o) {
    const { get: i, set: n } = we(this.prototype, t) ?? { get() {
      return this[s];
    }, set(r) {
      this[s] = r;
    } };
    return { get: i, set(r) {
      const c = i?.call(this);
      n?.call(this, r), this.requestUpdate(t, c, o);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Vt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(X("elementProperties"))) return;
    const t = Ae(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(X("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(X("properties"))) {
      const s = this.properties, o = [..._e(s), ...ke(s)];
      for (const i of o) this.createProperty(i, s[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const s = litPropertyMetadata.get(t);
      if (s !== void 0) for (const [o, i] of s) this.elementProperties.set(o, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, o] of this.elementProperties) {
      const i = this._$Eu(s, o);
      i !== void 0 && this._$Eh.set(i, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const s = [];
    if (Array.isArray(t)) {
      const o = new Set(t.flat(1 / 0).reverse());
      for (const i of o) s.unshift(Gt(i));
    } else t !== void 0 && s.push(Gt(t));
    return s;
  }
  static _$Eu(t, s) {
    const o = s.attribute;
    return o === !1 ? void 0 : typeof o == "string" ? o : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const o of s.keys()) this.hasOwnProperty(o) && (t.set(o, this[o]), delete this[o]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ye(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, s, o) {
    this._$AK(t, o);
  }
  _$ET(t, s) {
    const o = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, o);
    if (i !== void 0 && o.reflect === !0) {
      const n = (o.converter?.toAttribute !== void 0 ? o.converter : ht).toAttribute(s, o.type);
      this._$Em = t, n == null ? this.removeAttribute(i) : this.setAttribute(i, n), this._$Em = null;
    }
  }
  _$AK(t, s) {
    const o = this.constructor, i = o._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const n = o.getPropertyOptions(i), r = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : ht;
      this._$Em = i;
      const c = r.fromAttribute(s, n.type);
      this[i] = c ?? this._$Ej?.get(i) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, s, o, i = !1, n) {
    if (t !== void 0) {
      const r = this.constructor;
      if (i === !1 && (n = this[t]), o ??= r.getPropertyOptions(t), !((o.hasChanged ?? Ht)(n, s) || o.useDefault && o.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, o)))) return;
      this.C(t, s, o);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, s, { useDefault: o, reflect: i, wrapped: n }, r) {
    o && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, r ?? s ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || o || (s = void 0), this._$AL.set(t, s)), i === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [i, n] of this._$Ep) this[i] = n;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [i, n] of o) {
        const { wrapped: r } = n, c = this[i];
        r !== !0 || this._$AL.has(i) || c === void 0 || this.C(i, void 0, n, c);
      }
    }
    let t = !1;
    const s = this._$AL;
    try {
      t = this.shouldUpdate(s), t ? (this.willUpdate(s), this._$EO?.forEach((o) => o.hostUpdate?.()), this.update(s)) : this._$EM();
    } catch (o) {
      throw t = !1, this._$EM(), o;
    }
    t && this._$AE(s);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((s) => s.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((s) => this._$ET(s, this[s])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
K.elementStyles = [], K.shadowRootOptions = { mode: "open" }, K[X("elementProperties")] = /* @__PURE__ */ new Map(), K[X("finalized")] = /* @__PURE__ */ new Map(), Oe?.({ ReactiveElement: K }), (gt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const zt = globalThis, Kt = (e) => e, pt = zt.trustedTypes, qt = pt ? pt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ie = "$lit$", U = `lit$${Math.random().toFixed(9).slice(2)}$`, oe = "?" + U, Ee = `<${oe}>`, W = document, et = () => W.createComment(""), st = (e) => e === null || typeof e != "object" && typeof e != "function", Lt = Array.isArray, Me = (e) => Lt(e) || typeof e?.[Symbol.iterator] == "function", xt = `[ 	
\f\r]`, Q = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Yt = /-->/g, Zt = />/g, F = RegExp(`>|${xt}(?:([^\\s"'>=/]+)(${xt}*=${xt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Qt = /'/g, Xt = /"/g, ne = /^(?:script|style|textarea|title)$/i, re = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), f = re(1), v = re(2), q = Symbol.for("lit-noChange"), w = Symbol.for("lit-nothing"), te = /* @__PURE__ */ new WeakMap(), j = W.createTreeWalker(W, 129);
function ae(e, t) {
  if (!Lt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return qt !== void 0 ? qt.createHTML(t) : t;
}
const Se = (e, t) => {
  const s = e.length - 1, o = [];
  let i, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = Q;
  for (let c = 0; c < s; c++) {
    const a = e[c];
    let l, h, u = -1, d = 0;
    for (; d < a.length && (r.lastIndex = d, h = r.exec(a), h !== null); ) d = r.lastIndex, r === Q ? h[1] === "!--" ? r = Yt : h[1] !== void 0 ? r = Zt : h[2] !== void 0 ? (ne.test(h[2]) && (i = RegExp("</" + h[2], "g")), r = F) : h[3] !== void 0 && (r = F) : r === F ? h[0] === ">" ? (r = i ?? Q, u = -1) : h[1] === void 0 ? u = -2 : (u = r.lastIndex - h[2].length, l = h[1], r = h[3] === void 0 ? F : h[3] === '"' ? Xt : Qt) : r === Xt || r === Qt ? r = F : r === Yt || r === Zt ? r = Q : (r = F, i = void 0);
    const p = r === F && e[c + 1].startsWith("/>") ? " " : "";
    n += r === Q ? a + Ee : u >= 0 ? (o.push(l), a.slice(0, u) + ie + a.slice(u) + U + p) : a + U + (u === -2 ? c : p);
  }
  return [ae(e, n + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), o];
};
class it {
  constructor({ strings: t, _$litType$: s }, o) {
    let i;
    this.parts = [];
    let n = 0, r = 0;
    const c = t.length - 1, a = this.parts, [l, h] = Se(t, s);
    if (this.el = it.createElement(l, o), j.currentNode = this.el.content, s === 2 || s === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (i = j.nextNode()) !== null && a.length < c; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const u of i.getAttributeNames()) if (u.endsWith(ie)) {
          const d = h[r++], p = i.getAttribute(u).split(U), m = /([.?@])?(.*)/.exec(d);
          a.push({ type: 1, index: n, name: m[2], strings: p, ctor: m[1] === "." ? Ne : m[1] === "?" ? De : m[1] === "@" ? He : bt }), i.removeAttribute(u);
        } else u.startsWith(U) && (a.push({ type: 6, index: n }), i.removeAttribute(u));
        if (ne.test(i.tagName)) {
          const u = i.textContent.split(U), d = u.length - 1;
          if (d > 0) {
            i.textContent = pt ? pt.emptyScript : "";
            for (let p = 0; p < d; p++) i.append(u[p], et()), j.nextNode(), a.push({ type: 2, index: ++n });
            i.append(u[d], et());
          }
        }
      } else if (i.nodeType === 8) if (i.data === oe) a.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = i.data.indexOf(U, u + 1)) !== -1; ) a.push({ type: 7, index: n }), u += U.length - 1;
      }
      n++;
    }
  }
  static createElement(t, s) {
    const o = W.createElement("template");
    return o.innerHTML = t, o;
  }
}
function Y(e, t, s = e, o) {
  if (t === q) return t;
  let i = o !== void 0 ? s._$Co?.[o] : s._$Cl;
  const n = st(t) ? void 0 : t._$litDirective$;
  return i?.constructor !== n && (i?._$AO?.(!1), n === void 0 ? i = void 0 : (i = new n(e), i._$AT(e, s, o)), o !== void 0 ? (s._$Co ??= [])[o] = i : s._$Cl = i), i !== void 0 && (t = Y(e, i._$AS(e, t.values), i, o)), t;
}
class Pe {
  constructor(t, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: s }, parts: o } = this._$AD, i = (t?.creationScope ?? W).importNode(s, !0);
    j.currentNode = i;
    let n = j.nextNode(), r = 0, c = 0, a = o[0];
    for (; a !== void 0; ) {
      if (r === a.index) {
        let l;
        a.type === 2 ? l = new lt(n, n.nextSibling, this, t) : a.type === 1 ? l = new a.ctor(n, a.name, a.strings, this, t) : a.type === 6 && (l = new ze(n, this, t)), this._$AV.push(l), a = o[++c];
      }
      r !== a?.index && (n = j.nextNode(), r++);
    }
    return j.currentNode = W, i;
  }
  p(t) {
    let s = 0;
    for (const o of this._$AV) o !== void 0 && (o.strings !== void 0 ? (o._$AI(t, o, s), s += o.strings.length - 2) : o._$AI(t[s])), s++;
  }
}
class lt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, s, o, i) {
    this.type = 2, this._$AH = w, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = o, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && t?.nodeType === 11 && (t = s.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, s = this) {
    t = Y(this, t, s), st(t) ? t === w || t == null || t === "" ? (this._$AH !== w && this._$AR(), this._$AH = w) : t !== this._$AH && t !== q && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Me(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== w && st(this._$AH) ? this._$AA.nextSibling.data = t : this.T(W.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: s, _$litType$: o } = t, i = typeof o == "number" ? this._$AC(t) : (o.el === void 0 && (o.el = it.createElement(ae(o.h, o.h[0]), this.options)), o);
    if (this._$AH?._$AD === i) this._$AH.p(s);
    else {
      const n = new Pe(i, this), r = n.u(this.options);
      n.p(s), this.T(r), this._$AH = n;
    }
  }
  _$AC(t) {
    let s = te.get(t.strings);
    return s === void 0 && te.set(t.strings, s = new it(t)), s;
  }
  k(t) {
    Lt(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let o, i = 0;
    for (const n of t) i === s.length ? s.push(o = new lt(this.O(et()), this.O(et()), this, this.options)) : o = s[i], o._$AI(n), i++;
    i < s.length && (this._$AR(o && o._$AB.nextSibling, i), s.length = i);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    for (this._$AP?.(!1, !0, s); t !== this._$AB; ) {
      const o = Kt(t).nextSibling;
      Kt(t).remove(), t = o;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class bt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, o, i, n) {
    this.type = 1, this._$AH = w, this._$AN = void 0, this.element = t, this.name = s, this._$AM = i, this.options = n, o.length > 2 || o[0] !== "" || o[1] !== "" ? (this._$AH = Array(o.length - 1).fill(new String()), this.strings = o) : this._$AH = w;
  }
  _$AI(t, s = this, o, i) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = Y(this, t, s, 0), r = !st(t) || t !== this._$AH && t !== q, r && (this._$AH = t);
    else {
      const c = t;
      let a, l;
      for (t = n[0], a = 0; a < n.length - 1; a++) l = Y(this, c[o + a], s, a), l === q && (l = this._$AH[a]), r ||= !st(l) || l !== this._$AH[a], l === w ? t = w : t !== w && (t += (l ?? "") + n[a + 1]), this._$AH[a] = l;
    }
    r && !i && this.j(t);
  }
  j(t) {
    t === w ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ne extends bt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === w ? void 0 : t;
  }
}
class De extends bt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== w);
  }
}
class He extends bt {
  constructor(t, s, o, i, n) {
    super(t, s, o, i, n), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = Y(this, t, s, 0) ?? w) === q) return;
    const o = this._$AH, i = t === w && o !== w || t.capture !== o.capture || t.once !== o.once || t.passive !== o.passive, n = t !== w && (o === w || i);
    i && this.element.removeEventListener(this.name, this, o), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ze {
  constructor(t, s, o) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = o;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Y(this, t);
  }
}
const Le = zt.litHtmlPolyfillSupport;
Le?.(it, lt), (zt.litHtmlVersions ??= []).push("3.3.3");
const Te = (e, t, s) => {
  const o = s?.renderBefore ?? t;
  let i = o._$litPart$;
  if (i === void 0) {
    const n = s?.renderBefore ?? null;
    o._$litPart$ = i = new lt(t.insertBefore(et(), n), n, void 0, s ?? {});
  }
  return i._$AI(e), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Tt = globalThis;
class tt extends K {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Te(s, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return q;
  }
}
tt._$litElement$ = !0, tt.finalized = !0, Tt.litElementHydrateSupport?.({ LitElement: tt });
const Be = Tt.litElementPolyfillSupport;
Be?.({ LitElement: tt });
(Tt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const M = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ue = { attribute: !0, type: String, converter: ht, reflect: !1, hasChanged: Ht }, Re = (e = Ue, t, s) => {
  const { kind: o, metadata: i } = s;
  let n = globalThis.litPropertyMetadata.get(i);
  if (n === void 0 && globalThis.litPropertyMetadata.set(i, n = /* @__PURE__ */ new Map()), o === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(s.name, e), o === "accessor") {
    const { name: r } = s;
    return { set(c) {
      const a = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(r, a, e, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, e, c), c;
    } };
  }
  if (o === "setter") {
    const { name: r } = s;
    return function(c) {
      const a = this[r];
      t.call(this, c), this.requestUpdate(r, a, e, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + o);
};
function Bt(e) {
  return (t, s) => typeof s == "object" ? Re(e, t, s) : ((o, i, n) => {
    const r = i.hasOwnProperty(n);
    return i.constructor.createProperty(n, o), r ? Object.getOwnPropertyDescriptor(i, n) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function T(e) {
  return Bt({ ...e, state: !0, attribute: !1 });
}
const Fe = be`
  :host {
    display: block;
    --ob-bg: var(--oblivion-bg, var(--primary-background-color, #05090e));
    --ob-panel: var(--oblivion-panel, var(--ha-card-background, var(--card-background-color, #0a111a)));
    --ob-panel-2: var(--oblivion-panel-2, var(--secondary-background-color, #0e1723));
    --ob-ink: var(--oblivion-ink, var(--primary-text-color, #eaf3fa));
    --ob-ink-2: var(--oblivion-ink-2, var(--secondary-text-color, #93acc2));
    --ob-ink-3: var(--oblivion-ink-3, var(--disabled-text-color, #5a738a));
    --ob-cyan: var(--oblivion-cyan, var(--primary-color, #4fd1e8));
    --ob-mint: var(--oblivion-mint, var(--success-color, #5eead4));
    --ob-alert: var(--oblivion-alert, var(--error-color, #f25435));
    --ob-alert-hi: var(--oblivion-alert-hi, var(--warning-color, #ff846b));
    --ob-silver: var(--oblivion-silver, var(--disabled-color, #8399ae));
    --ob-line: var(--oblivion-line, var(--divider-color, rgba(206, 228, 246, 0.13)));
    --ob-line-strong: var(--oblivion-line-strong, rgba(206, 228, 246, 0.26));
    --ob-cyan-tint: var(--oblivion-cyan-tint, rgba(79, 209, 232, 0.16));
    --ob-mint-tint: var(--oblivion-mint-tint, rgba(94, 234, 212, 0.14));
    --ob-alert-tint: var(--oblivion-alert-tint, rgba(242, 84, 53, 0.16));
    --ob-silver-tint: var(--oblivion-silver-tint, rgba(131, 153, 174, 0.18));
    --ob-badge: var(--oblivion-badge-bg, rgba(6, 12, 20, 0.92));
    --ob-bracket: var(--oblivion-bracket-color, rgba(130, 215, 240, 0.64));
    --ob-bracket-far: var(--oblivion-bracket-far, rgba(130, 215, 240, 0.44));
    --ob-font: var(--oblivion-font, var(--ha-font-family-body, "Space Grotesk", system-ui, sans-serif));
    --ob-mono: var(--oblivion-mono, var(--ha-font-family-code, "JetBrains Mono", ui-monospace, monospace));
    color: var(--ob-ink);
    font-family: var(--ob-font);
    height: 100%;
  }
  ha-card, .panel {
    position: relative;
    display: block;
    height: 100%;
    box-sizing: border-box;
    background: var(--ob-panel);
    border: 1px solid var(--ob-line);
    border-radius: 3px;
    box-shadow: none;
    color: var(--ob-ink);
    overflow: hidden;
  }
  .panel { padding: 14px 16px; }
  .panel::before, .panel::after, ha-card::before, ha-card::after {
    content: "";
    position: absolute;
    width: 10px;
    height: 10px;
    pointer-events: none;
    z-index: 2;
  }
  .panel::before, ha-card::before {
    top: -1px; left: -1px;
    border-top: 1.5px solid var(--ob-bracket);
    border-left: 1.5px solid var(--ob-bracket);
  }
  .panel::after, ha-card::after {
    bottom: -1px; right: -1px;
    border-bottom: 1.5px solid var(--ob-bracket-far);
    border-right: 1.5px solid var(--ob-bracket-far);
  }
  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .title { font-size: 13.5px; font-weight: 600; }
  .note, .mono {
    font-family: var(--ob-mono);
    font-variant-numeric: tabular-nums;
  }
  .note { font-size: 10px; color: var(--ob-ink-3); }
  .muted { color: var(--ob-ink-2); }
  .fine { color: var(--ob-ink-3); }
  .unavailable {
    padding: 18px 8px;
    color: var(--ob-silver);
    font-family: var(--ob-mono);
    font-size: 12px;
    letter-spacing: 0.06em;
  }
  button {
    font-family: var(--ob-mono);
    font-size: 10px;
    font-weight: 600;
    color: var(--ob-ink);
    border: 1px solid var(--ob-line-strong);
    background: var(--ob-panel-2);
    padding: 5px 10px;
    border-radius: 2px;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 2px solid var(--ob-cyan);
    outline-offset: 2px;
  }
  :host([lite]) .glow, :host([data-lite="1"]) .glow { display: none; }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
`;
var je = Object.defineProperty, Ut = (e, t, s, o) => {
  for (var i = void 0, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(t, s, i) || i);
  return i && je(t, s, i), i;
};
class _ extends tt {
  constructor() {
    super(...arguments), this.preview = !1;
  }
  static {
    this.styles = [Fe];
  }
  setConfig(t) {
    this.config = { ...t };
  }
  get lite() {
    if (this.config?.lite === !0) return !0;
    if (this.config?.lite === !1) return !1;
    const t = this.renderRoot instanceof ShadowRoot ? this : this, s = getComputedStyle(t).getPropertyValue("--oblivion-lite").trim();
    return s === "1" || s === "true";
  }
  updated(t) {
    this.toggleAttribute("lite", this.lite), this.dataset.lite = this.lite ? "1" : "0";
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return { columns: 6, rows: "auto", min_columns: 3 };
  }
  unavailable(t = "UNAVAILABLE") {
    return this.renderUnavailable(t);
  }
  renderUnavailable(t) {
    return t;
  }
}
Ut([
  Bt({ attribute: !1 })
], _.prototype, "hass");
Ut([
  T()
], _.prototype, "config");
Ut([
  Bt({ type: Boolean, reflect: !0 })
], _.prototype, "preview");
function S(e, t, s) {
  customElements.get(e) || customElements.define(e, t);
  const o = window;
  o.customCards = o.customCards || [], o.customCards.some((i) => i.type === e) || o.customCards.push({
    type: e,
    name: s.name,
    description: s.description,
    preview: !0,
    documentationURL: "https://github.com/lyte/ha-oblivion",
    getEntitySuggestion: s.getEntitySuggestion
  });
}
const P = {
  name: "lite",
  selector: { boolean: {} }
}, H = {
  name: "title",
  selector: { text: {} }
};
function $(e, t, s = !1) {
  return {
    name: e,
    required: s,
    selector: { entity: t ? { domain: t } : {} }
  };
}
function G(e) {
  return !e || e === "unavailable" || e === "unknown";
}
function x(e) {
  if (!e || G(e.state)) return null;
  const t = Number(e.state);
  return Number.isFinite(t) ? t : null;
}
function yt(e, t, s) {
  const o = e?.states[t];
  return o && e?.formatEntityName ? e.formatEntityName(o) : o?.attributes.friendly_name ? String(o.attributes.friendly_name) : t.split(".")[1]?.replace(/_/g, " ") ?? t;
}
function E(e, t, s, o) {
  const i = (o - 90) * Math.PI / 180;
  return [e + s * Math.cos(i), t + s * Math.sin(i)];
}
function I(e, t, s, o, i) {
  const [n, r] = E(e, t, s, o), [c, a] = E(e, t, s, i), l = i - o > 180 ? 1 : 0;
  return `M${n.toFixed(1)},${r.toFixed(1)} A${s},${s} 0 ${l} 1 ${c.toFixed(1)},${a.toFixed(1)}`;
}
function z(e, t, s, o, i = 0) {
  return [e + (s - o) * 1.05, t + (s + o) * 0.5 - i];
}
function Ie(e, t, s) {
  return Math.min(s, Math.max(t, e));
}
function J(e, t = 1) {
  return e === null ? "—" : `${e < 0 ? "−" : ""}${Math.abs(e).toFixed(t)}`;
}
var We = Object.getOwnPropertyDescriptor, Ge = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? We(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
let wt = class extends _ {
  setConfig(e) {
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []];
    return {
      title: "HOME COMMAND",
      location: "HOME",
      indoor_temp: o.find((i) => i.includes("temp")) ?? "sensor.indoor_temperature",
      outdoor_temp: "sensor.outdoor_temperature",
      solar: o.find((i) => i.includes("solar")) ?? "sensor.solar_power"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        { name: "location", selector: { text: {} } },
        $("indoor_temp", "sensor"),
        $("outdoor_temp", "sensor"),
        $("solar", "sensor"),
        { name: "lights", selector: { entity: { domain: "light", multiple: !0 } } },
        { name: "alerts", selector: { entity: { multiple: !0 } } },
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 12, rows: 2, min_rows: 2, min_columns: 6 };
  }
  getCardSize() {
    return 2;
  }
  render() {
    const e = this.config ?? {}, t = this.hass, o = (/* @__PURE__ */ new Date()).toLocaleDateString(t?.language ?? "en", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    }).toUpperCase(), i = x(e.indoor_temp ? t?.states[e.indoor_temp] : void 0), n = x(e.outdoor_temp ? t?.states[e.outdoor_temp] : void 0), r = x(e.solar ? t?.states[e.solar] : void 0), c = (e.lights ?? Object.keys(t?.states ?? {}).filter((d) => d.startsWith("light."))).filter(
      (d) => t?.states[d]?.state === "on"
    ).length, a = (e.alerts ?? []).filter((d) => {
      const p = t?.states[d]?.state;
      return p && p !== "off" && p !== "closed" && p !== "locked" && p !== "unavailable";
    }).length, l = 1200, h = 26, u = [];
    for (let d = 0; d <= l / 20; d++) {
      const p = d * 20, m = d % 5 === 0, g = d % 2 === 0;
      if (u.push(v`<line x1=${p} y1=${m ? 14 : g ? 17 : 19} x2=${p} y2="22" stroke=${m ? "var(--ob-ink-3)" : g ? "var(--ob-line-strong)" : "var(--ob-line)"} stroke-width=${m ? 1 : 0.8}></line>`), m) {
        const b = d * 5 % 360;
        u.push(v`<text x=${p + 3} y="12" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${String(b).padStart(3, "0")}</text>`);
      }
    }
    return f`
      <ha-card>
        <div class="panel" style="padding:10px 16px 12px;">
          <svg viewBox="0 0 ${l} ${h}" width="100%" height="26" aria-hidden="true">
            <line x1="0" y1="22" x2=${l} y2="22" stroke="var(--ob-line-strong)"></line>
            ${u}
            <polygon points="${l / 2 - 4.5},25 ${l / 2 + 4.5},25 ${l / 2},19" fill="var(--ob-alert)"></polygon>
          </svg>
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:8px;">
            <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;">
              <span style="font-size:20px;font-weight:600;letter-spacing:0.06em;">${e.title ?? "HOME COMMAND"}</span>
              <span class="mono" style="font-size:11px;color:var(--ob-cyan);">${o}${e.location ? ` · ${e.location}` : ""}</span>
            </div>
            <div class="mono" style="font-size:11.5px;color:var(--ob-ink-2);">
              <span style="color:var(--ob-cyan);font-weight:600;">${c} lights on</span>
              ·
              <span style="color:${a ? "var(--ob-alert-hi)" : "var(--ob-mint)"};font-weight:600;">${a} alerts</span>
              · <span>${i === null ? "—" : `${J(i)} °C`} inside</span>
              · <span>${n === null ? "—" : `${J(n, 0)} °C`} outside</span>
              · <span style="color:var(--ob-mint);">Solar ${r === null ? "—" : `${r.toFixed(2)} kW`}</span>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
};
wt = Ge([
  M("oblivion-compass-header")
], wt);
S("oblivion-compass-header", wt, {
  name: "Oblivion Compass Header",
  description: "Compass ruler strip with home status readout."
});
const ot = /* @__PURE__ */ new Set();
let ut = 0, nt = typeof document < "u" ? document.hidden : !1, le = typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function ce() {
  if (ut = 0, nt || ot.size === 0) return;
  const e = /* @__PURE__ */ new Date();
  for (const t of ot) t(e);
  ut = requestAnimationFrame(ce);
}
function de() {
  !ut && !nt && ot.size && (ut = requestAnimationFrame(ce));
}
typeof document < "u" && (document.addEventListener("visibilitychange", () => {
  nt = document.hidden, nt || de();
}), window.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener?.("change", (e) => {
  le = e.matches;
}));
function he(e) {
  return ot.add(e), de(), e(/* @__PURE__ */ new Date()), () => {
    ot.delete(e);
  };
}
function pe(e) {
  return e || le || nt;
}
var Je = Object.defineProperty, Ve = Object.getOwnPropertyDescriptor, Rt = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Ve(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = (o ? r(t, s, i) : r(i)) || i);
  return o && i && Je(t, s, i), i;
};
let Z = class extends _ {
  constructor() {
    super(...arguments), this.now = /* @__PURE__ */ new Date(), this.forecast = [];
  }
  setConfig(e) {
    if (!e.weather) throw new Error("Set a weather entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    return {
      title: "HUD Clock & Weather",
      weather: [...t ?? [], ...s ?? []].find((i) => i.startsWith("weather.")) ?? "weather.home",
      sun: "sun.sun"
    };
  }
  static getConfigForm() {
    return {
      schema: [H, $("weather", "weather", !0), $("sun", "sun"), P]
    };
  }
  static getEntitySuggestion(e, t) {
    return t.startsWith("weather.") ? { config: { type: "custom:oblivion-hud-clock", weather: t } } : null;
  }
  getGridOptions() {
    return { columns: 6, rows: 6, min_rows: 4, min_columns: 3 };
  }
  connectedCallback() {
    super.connectedCallback(), this.unsubClock = he((e) => {
      this.lite && e.getSeconds() !== 0 && this.now.getMinutes() === e.getMinutes() || (this.now = e);
    }), this.loadForecast();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.unsubClock?.(), this.unsubForecast?.();
  }
  async loadForecast() {
    const e = this.config?.weather;
    if (!(!e || !this.hass))
      try {
        if (this.hass.connection?.subscribeMessage) {
          this.unsubForecast = await this.hass.connection.subscribeMessage(
            (s) => {
              this.forecast = s.forecast ?? [];
            },
            { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: e }
          );
          return;
        }
        const t = await this.hass.callService("weather", "get_forecasts", {
          type: "daily",
          entity_id: e
        });
        this.forecast = t?.response?.[e]?.forecast ?? [];
      } catch {
        this.forecast = [];
      }
  }
  updated(e) {
    super.updated(e), e.has("hass") && this.forecast.length === 0 && this.loadForecast();
  }
  clockSvg() {
    const e = this.lite || pe(this.lite), t = 100, s = 100, o = this.now.getHours(), i = this.now.getMinutes(), n = e ? 0 : this.now.getSeconds(), r = (o % 12 + i / 60) * 30, c = (i + n / 60) * 6, a = n * 6, l = [];
    for (let y = 0; y < 60; y++) {
      const N = y * 6;
      if (y % 5 === 0) {
        const [k, A] = E(t, s, 88, N), [R, D] = E(t, s, 80, N);
        l.push(v`<line x1=${k} y1=${A} x2=${R} y2=${D} stroke=${y % 15 === 0 ? "var(--ob-ink-2)" : "var(--ob-ink-3)"} stroke-width=${y % 15 === 0 ? 1.6 : 1.1}></line>`);
      } else {
        const [k, A] = E(t, s, 85, N);
        l.push(v`<circle cx=${k} cy=${A} r="0.85" fill="var(--ob-line-strong)"></circle>`);
      }
    }
    const [h, u] = E(t, s, 44, r), [d, p] = E(t, s, 65, c), [m, g] = E(t, s, 72, a), [b, O] = E(t, s, 16, a + 180);
    return v`
      <svg viewBox="0 0 200 200" width="168" height="168" role="img" aria-label="Analog clock">
        ${l}
        <circle cx="100" cy="100" r="74" fill="none" stroke="var(--ob-line)" stroke-width="0.9"></circle>
        ${e ? "" : v`<circle cx="100" cy="100" r="52" fill="none" stroke="var(--ob-line)" stroke-width="0.7" stroke-dasharray="2 4"></circle>`}
        <path d=${I(t, s, 66, 264, 360)} fill="none" stroke="var(--ob-cyan)" stroke-width="4.5" stroke-opacity="0.32"></path>
        <path d=${I(t, s, 66, 0, 131)} fill="none" stroke="var(--ob-mint)" stroke-width="4.5" stroke-opacity="0.28"></path>
        ${[["12", 0], ["3", 90], ["6", 180], ["9", 270]].map(([y, N]) => {
      const [k, A] = E(t, s, 96, Number(N));
      return v`<text x=${k} y=${A + 3} text-anchor="middle" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="9.5">${y}</text>`;
    })}
        <line x1="100" y1="100" x2=${h} y2=${u} stroke="var(--ob-ink)" stroke-width="2.8" stroke-linecap="round"></line>
        <line x1="100" y1="100" x2=${d} y2=${p} stroke="var(--ob-cyan)" stroke-width="1.9" stroke-linecap="round"></line>
        ${e ? "" : v`<line x1=${b} y1=${O} x2=${m} y2=${g} stroke="var(--ob-alert)" stroke-width="1" stroke-linecap="round"></line>`}
        <circle cx="100" cy="100" r="4.2" fill="var(--ob-panel)" stroke="var(--ob-ink)" stroke-width="1.6"></circle>
      </svg>
    `;
  }
  render() {
    const e = this.config, t = e?.weather ? this.hass?.states[e.weather] : void 0, s = this.hass?.states[e?.sun ?? "sun.sun"], o = t ? Number(t.attributes.temperature) : NaN, i = this.now.toLocaleTimeString(this.hass?.language ?? "en", {
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: this.lite ? void 0 : "short"
    }), n = this.forecast.slice(0, 5);
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e?.title ?? "HUD Clock & Weather"}</span>
            <span class="note">${t?.attributes.attribution ?? ""}</span>
          </div>
          ${!t || G(t.state) ? f`<div class="unavailable">WEATHER UNAVAILABLE</div>` : f`
                <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
                  <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
                    ${this.clockSvg()}
                    <div class="mono" style="font-size:11px;font-weight:600;color:var(--ob-cyan);padding:2px 9px;border:1px solid var(--ob-line-strong);border-radius:2px;background:var(--ob-panel-2);">${i}</div>
                  </div>
                  <div style="flex:1;min-width:140px;">
                    <div class="mono" style="font-size:42px;font-weight:600;line-height:1;">${Number.isFinite(o) ? `${J(o, 0)} °C` : "—"}</div>
                    <div style="font-size:14px;font-weight:600;margin:6px 0;">${String(t.state).replace(/_/g, " ")}</div>
                    <div class="mono muted" style="font-size:10.5px;line-height:1.65;">
                      Wind ${t.attributes.wind_bearing ?? ""} ${t.attributes.wind_speed ?? "—"} ·
                      Pressure ${t.attributes.pressure ?? "—"}<br />
                      Sun ${s?.attributes.next_rising ? new Date(String(s.attributes.next_rising)).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—"}
                      –
                      ${s?.attributes.next_setting ? new Date(String(s.attributes.next_setting)).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—"}
                    </div>
                  </div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(${Math.max(n.length, 1)},1fr);gap:6px;margin-top:12px;">
                  ${n.map((r) => {
      const c = new Date(r.datetime).toLocaleDateString(this.hass?.language ?? "en", { weekday: "short" }).toUpperCase();
      return f`<div style="text-align:center;border:1px solid var(--ob-line);border-radius:2px;padding:6px 2px;">
                      <div class="mono fine" style="font-size:9px;">${c}</div>
                      <div class="mono" style="font-size:11px;font-weight:600;">${r.temperature ?? "—"}°</div>
                      <div class="mono fine" style="font-size:9.5px;">${r.templow ?? ""}°</div>
                    </div>`;
    })}
                </div>
              `}
        </div>
      </ha-card>
    `;
  }
};
Rt([
  T()
], Z.prototype, "now", 2);
Rt([
  T()
], Z.prototype, "forecast", 2);
Z = Rt([
  M("oblivion-hud-clock")
], Z);
S("oblivion-hud-clock", Z, {
  name: "Oblivion HUD Clock",
  description: "Analog HUD clock with weather and daily forecast.",
  getEntitySuggestion: Z.getEntitySuggestion
});
function Ke(e, t) {
  e.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId: t },
      bubbles: !0,
      composed: !0
    })
  );
}
async function _t(e, t, s, o) {
  if (!t) return;
  const i = s ?? { action: "more-info" }, n = i.entity ?? o;
  switch (i.action) {
    case "none":
      return;
    case "toggle":
      n && await t.callService("homeassistant", "toggle", { entity_id: n });
      return;
    case "navigate":
      i.navigation_path && (history.pushState(null, "", i.navigation_path), window.dispatchEvent(new CustomEvent("location-changed")));
      return;
    case "call-service":
    case "perform-action": {
      const r = i.perform_action ?? i.service;
      if (!r) return;
      const [c, a] = r.split(".");
      await t.callService(c, a, {
        ...i.target ?? {},
        ...i.data ?? {},
        ...n ? { entity_id: n } : {}
      });
      return;
    }
    case "more-info":
    default:
      n && Ke(e, n);
  }
}
var qe = Object.getOwnPropertyDescriptor, Ye = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? qe(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
let kt = class extends _ {
  constructor() {
    super(...arguments), this.onTap = () => {
      const e = this.config, t = e.lights?.[0];
      _t(this, this.hass, e.tap_action ?? { action: "toggle", entity: t }, t);
    }, this.onHold = () => {
      const e = this.config;
      _t(this, this.hass, e.hold_action ?? { action: "more-info", entity: e.temperature }, e.temperature);
    };
  }
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []];
    return {
      title: "Room",
      lights: o.filter((i) => i.startsWith("light.")).slice(0, 4),
      temperature: o.find((i) => i.includes("temp")) ?? "sensor.indoor_temperature",
      humidity: o.find((i) => i.includes("humid")) ?? "sensor.humidity"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        { name: "subtitle", selector: { text: {} } },
        { name: "lights", selector: { entity: { domain: "light", multiple: !0 } } },
        $("temperature", "sensor"),
        $("humidity", "sensor"),
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 3, rows: 2, min_columns: 3, min_rows: 2 };
  }
  render() {
    const e = this.config ?? {}, t = (e.lights ?? []).map((l) => this.hass?.states[l]).filter(Boolean), s = t.filter((l) => l?.state === "on"), o = s.length ? Math.round(
      s.reduce((l, h) => l + Number(h?.attributes.brightness ?? 255) / 255 * 100, 0) / s.length
    ) : 0, i = e.temperature ? this.hass?.states[e.temperature] : void 0, n = e.humidity ? this.hass?.states[e.humidity] : void 0, r = x(i), c = x(n), a = e.temperature && G(i?.state) || e.humidity && G(n?.state);
    return f`
      <ha-card>
        <button class="panel" style="width:100%;height:100%;text-align:left;border:0;background:transparent;padding:14px 16px;"
          @click=${this.onTap} @contextmenu=${(l) => {
      l.preventDefault(), this.onHold();
    }}>
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <div>
              <div style="font-size:14px;font-weight:600;">${e.title ?? "Room"}</div>
              <div class="mono fine" style="font-size:9.5px;margin-top:2px;">${e.subtitle ?? `${s.length} of ${t.length} lights`}</div>
            </div>
            <div class="mono" style="display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:2px;border:1px solid ${s.length ? "var(--ob-cyan)" : "var(--ob-line-strong)"};color:${s.length ? "var(--ob-cyan)" : "var(--ob-ink-3)"};background:${s.length ? "var(--ob-cyan-tint)" : "var(--ob-panel-2)"};font-size:10px;font-weight:600;">
              ${s.length ? `${s.length} ON · ${o}%` : "OFF"}
            </div>
          </div>
          ${a ? f`<div class="unavailable">SENSOR UNAVAILABLE</div>` : f`<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:12px;padding-top:8px;border-top:1px solid var(--ob-line);">
                <div class="mono" style="font-size:22px;font-weight:600;">${r === null ? "—" : `${J(r)} °C`}</div>
                <div class="mono muted">${c === null ? "—" : `${Math.round(c)}% RH`}</div>
              </div>
              <div style="height:3px;background:var(--ob-line);margin-top:8px;border-radius:1px;">
                <div style="height:3px;width:${o}%;background:var(--ob-cyan);"></div>
              </div>`}
        </button>
      </ha-card>
    `;
  }
};
kt = Ye([
  M("oblivion-room-tile")
], kt);
S("oblivion-room-tile", kt, {
  name: "Oblivion Room Tile",
  description: "Room lights, temperature, humidity, tap and hold actions."
});
var Ze = Object.getOwnPropertyDescriptor, Qe = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Ze(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
let At = class extends _ {
  setConfig(e) {
    if (!e.gauges?.length) throw new Error("Add 1–3 gauges");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []].filter((i) => i.startsWith("sensor."));
    return {
      title: "Pitch-Ladder Gauges",
      gauges: (o.slice(0, 3).length ? o.slice(0, 3) : ["sensor.indoor_temperature"]).map((i) => ({
        entity: i,
        min: 0,
        max: 100
      }))
    };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        {
          name: "gauges",
          selector: {
            object: {
              multiple: !0,
              fields: {
                entity: { selector: { entity: { domain: "sensor" } } },
                name: { selector: { text: {} } },
                min: { selector: { number: { mode: "box" } } },
                max: { selector: { number: { mode: "box" } } },
                target: { selector: { number: { mode: "box" } } },
                normal_min: { selector: { number: { mode: "box" } } },
                normal_max: { selector: { number: { mode: "box" } } },
                alert_high: { selector: { number: { mode: "box" } } },
                unit: { selector: { text: {} } }
              }
            }
          }
        },
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 3, min_rows: 4 };
  }
  render() {
    const e = this.config, t = (e.gauges ?? []).slice(0, 3), s = 480, o = 258, i = s / Math.max(t.length, 1);
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Pitch-Ladder Gauges"}</span>
            <span class="note">NORMAL BAND + TARGET</span>
          </div>
          <svg viewBox="0 0 ${s} ${o}" width="100%" role="img" aria-label="Pitch ladder gauges">
            ${t.map((n, r) => this.renderGauge(n, r, i, o))}
          </svg>
        </div>
      </ha-card>
    `;
  }
  renderGauge(e, t, s, o) {
    const i = this.hass?.states[e.entity], n = x(i), r = e.min ?? 0, c = e.max ?? 100, a = s * t + s / 2, l = 40, h = o - 30, u = (N) => h - Ie((N - r) / (c - r || 1), 0, 1) * (h - l), d = Math.min(56, s * 0.36), p = a - d, m = a + d, g = t === 1 ? "var(--ob-mint)" : "var(--ob-cyan)";
    if (!i || G(i.state) || n === null)
      return v`<text x=${a} y="120" text-anchor="middle" fill="var(--ob-silver)" font-family="JetBrains Mono" font-size="11">UNKNOWN</text>`;
    const b = u(n), O = e.alert_high !== void 0 && n >= e.alert_high || e.alert_low !== void 0 && n <= e.alert_low ? "ALERT" : e.normal_min !== void 0 && e.normal_max !== void 0 && n >= e.normal_min && n <= e.normal_max ? t === 1 ? "OPTIMAL" : "NOMINAL" : "STEADY", y = e.unit ?? String(i.attributes.unit_of_measurement ?? "");
    return v`
      <text x=${a} y="15" text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10" font-weight="600">${(e.name ?? e.entity).toUpperCase()}</text>
      <text x=${a} y="28" text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${e.alert_high !== void 0 ? `WARN ${e.alert_high}` : e.target !== void 0 ? `TGT ${e.target}${y === "%" ? "%" : y === "°C" ? "°" : ""}` : ""}</text>
      <path d="M${p + 7},${l} H${p} V${h} H${p + 7}" fill="none" stroke="var(--ob-line-strong)"></path>
      <path d="M${m - 7},${l} H${m} V${h} H${m - 7}" fill="none" stroke="var(--ob-line-strong)"></path>
      ${e.normal_min !== void 0 && e.normal_max !== void 0 ? v`<rect x=${p + 2} y=${u(e.normal_max)} width=${m - p - 4} height=${u(e.normal_min) - u(e.normal_max)} fill="var(--ob-cyan-tint)"></rect>` : ""}
      ${Array.from({ length: 11 }, (N, k) => {
      const A = l + k / 10 * (h - l), R = k % 2 === 0, D = R ? 14 : 7;
      return v`<line x1=${p + 4} y1=${A} x2=${p + 4 + D} y2=${A} stroke=${R ? "var(--ob-line-strong)" : "var(--ob-line)"}></line>
          <line x1=${m - 4 - D} y1=${A} x2=${m - 4} y2=${A} stroke=${R ? "var(--ob-line-strong)" : "var(--ob-line)"}></line>`;
    })}
      ${e.target !== void 0 ? v`<line x1=${p + 4} y1=${u(e.target)} x2=${m - 4} y2=${u(e.target)} stroke="var(--ob-mint)" stroke-dasharray="3 2.5"></line>` : ""}
      ${e.alert_high !== void 0 ? v`<line x1=${p + 4} y1=${u(e.alert_high)} x2=${m - 4} y2=${u(e.alert_high)} stroke="var(--ob-alert)" stroke-dasharray="3 2.5"></line>` : ""}
      <line x1=${p - 4} y1=${b} x2=${a - 26} y2=${b} stroke=${g} stroke-width="1.6"></line>
      <line x1=${a + 26} y1=${b} x2=${m + 4} y2=${b} stroke=${g} stroke-width="1.6"></line>
      <rect x=${a - 27} y=${b - 11} width="54" height="22" rx="2" fill="var(--ob-badge)" stroke=${g}></rect>
      <text x=${a} y=${b + 4} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10.5" font-weight="600">${n}${y === "%" ? "%" : y === "°C" ? "°" : y === "kW" ? "kW" : ""}</text>
      <text x=${a} y=${o - 10} text-anchor="middle" fill=${O === "ALERT" ? "var(--ob-alert)" : g} font-family="JetBrains Mono" font-size="8.5">${O}</text>
    `;
  }
};
At = Qe([
  M("oblivion-pitch-ladder")
], At);
S("oblivion-pitch-ladder", At, {
  name: "Oblivion Pitch-Ladder Gauge",
  description: "Vertical cockpit scales with normal band, target, and alert limits."
});
var Xe = Object.getOwnPropertyDescriptor, ts = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? Xe(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
let Ct = class extends _ {
  static getStubConfig(e, t, s) {
    return {
      triggers: [{ entity: [...t ?? [], ...s ?? []].find((n) => n.startsWith("binary_sensor.") || n.startsWith("cover.")) ?? "binary_sensor.garage_door", state: ["on", "open", "opening"] }],
      hide_when_clear: !1,
      clear_message: "All systems nominal"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        {
          name: "triggers",
          selector: {
            object: {
              multiple: !0,
              fields: {
                entity: { selector: { entity: {} } },
                state: { selector: { text: {} } },
                label: { selector: { text: {} } },
                detail: { selector: { text: {} } }
              }
            }
          }
        },
        { name: "hide_when_clear", selector: { boolean: {} } },
        { name: "clear_message", selector: { text: {} } },
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 12, rows: 1, min_rows: 1, min_columns: 6 };
  }
  active() {
    return (this.config.triggers ?? []).filter((t) => {
      const s = this.hass?.states[t.entity]?.state;
      if (!s) return !1;
      const o = t.state ?? ["on", "open", "unlocked", "unavailable"];
      return (Array.isArray(o) ? o : String(o).split(",").map((n) => n.trim())).includes(s);
    });
  }
  render() {
    const e = this.config ?? {}, t = this.active();
    return !t.length && e.hide_when_clear ? (this.style.display = "none", f``) : (this.style.display = "", t.length ? f`
      <ha-card>
        <div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-color:rgba(242,84,53,0.40);background:linear-gradient(90deg, var(--ob-alert-tint), var(--ob-panel) 28%);padding-left:22px;">
          <div style="position:absolute;left:0;top:0;bottom:0;width:10px;background:repeating-linear-gradient(-45deg, var(--ob-alert), var(--ob-alert) 3px, var(--ob-panel) 3px, var(--ob-panel) 7px);"></div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            <span class="mono" style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:var(--ob-alert-hi);background:var(--ob-alert-tint);border:1px solid rgba(242,84,53,0.40);padding:3px 8px;border-radius:2px;">${t.length} ACTIVE ALERT${t.length === 1 ? "" : "S"}</span>
            ${t.map(
      (s) => f`<div>
                <span style="font-weight:600;">${s.label ?? yt(this.hass, s.entity)}</span>
                <span class="mono muted" style="font-size:10.5px;margin-left:8px;">${s.detail ?? this.hass?.states[s.entity]?.state}</span>
              </div>`
    )}
          </div>
          <div style="display:flex;gap:8px;">
            ${(e.actions ?? []).map(
      (s) => f`<button @click=${() => _t(this, this.hass, s.tap_action)}>${s.label}</button>`
    )}
          </div>
        </div>
      </ha-card>
    ` : f`
        <ha-card>
          <div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-color:rgba(94,234,212,0.34);background:linear-gradient(90deg, var(--ob-mint-tint), var(--ob-panel) 28%);">
            <div style="display:flex;align-items:center;gap:12px;">
              <span class="mono" style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:var(--ob-mint);background:var(--ob-mint-tint);border:1px solid rgba(94,234,212,0.34);padding:2px 8px;border-radius:2px;">ALL CLEAR</span>
              <span style="font-weight:600;">${e.clear_message ?? "All systems nominal"}</span>
            </div>
            <span class="mono" style="font-size:10px;color:var(--ob-mint);">LAST CHECK · LIVE</span>
          </div>
        </ha-card>
      `);
  }
};
Ct = ts([
  M("oblivion-alert-strip")
], Ct);
S("oblivion-alert-strip", Ct, {
  name: "Oblivion Alert Strip",
  description: "Coral alert banner with a calm ALL CLEAR state."
});
var es = Object.getOwnPropertyDescriptor, ss = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? es(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
function is(e, t) {
  const s = e?.states[t.entity];
  if (!s) return "dim";
  if (s.state === "unavailable") return "off";
  if (s.state === "unknown") return "unk";
  const o = x(s);
  return o !== null && t.warn_above !== void 0 && o >= t.warn_above ? "hi" : (t.ok ?? ["on", "home", "online", "ok"]).includes(s.state) || o !== null && o > 0 && s.state !== "off" ? o !== null && o >= 80 ? "hi" : "ok" : ["off", "offline", "problem"].includes(s.state) ? "off" : "ok";
}
let Ot = class extends _ {
  setConfig(e) {
    if (!e.rows?.length) throw new Error("Add at least one device row");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    const i = [...t ?? [], ...s ?? []].filter((n) => n.startsWith("binary_sensor.") || n.startsWith("sensor."))[0] ?? "binary_sensor.gateway";
    return {
      title: "Device Telemetry LED Matrix",
      columns: ["PING", "CPU", "MEM"],
      rows: [{ name: "Node", checks: [{ entity: i }, { entity: i }, { entity: i }] }]
    };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        { name: "columns", selector: { text: { multiple: !0 } } },
        {
          name: "rows",
          selector: {
            object: {
              multiple: !0,
              fields: {
                name: { selector: { text: {} } },
                subtitle: { selector: { text: {} } },
                checks: { selector: { entity: { multiple: !0 } } }
              }
            }
          }
        },
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 6, min_columns: 6, min_rows: 4 };
  }
  render() {
    const e = this.config, t = e.columns ?? ["PING", "CPU", "MEM", "DISK", "NET", "UP"], s = (e.rows ?? []).map((r) => {
      const c = r.checks.map(
        (a) => typeof a == "string" ? { entity: a } : a
      );
      return { ...r, checks: c };
    }), o = { online: 0, offline: 0, unknown: 0, offlineName: "", unknownName: "" }, i = s.map((r) => {
      const c = t.map((l, h) => r.checks[h] ? is(this.hass, r.checks[h]) : "dim"), a = r.name ?? yt(this.hass, r.checks[0]?.entity ?? "");
      return c[0] === "off" || c.every((l) => l === "off") ? (o.offline += 1, o.offlineName = a) : c.includes("unk") ? (o.unknown += 1, o.unknownName = a) : o.online += 1, { name: a, subtitle: r.subtitle, cells: c };
    }), n = (r) => r === "off" ? "var(--ob-alert)" : r === "hi" ? "var(--ob-mint)" : r === "unk" ? "var(--ob-silver)" : r === "dim" ? "var(--ob-cell-off, var(--ob-line))" : "var(--ob-cyan)";
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Device Telemetry LED Matrix"}</span>
            <span class="note">CYAN ONLINE · CORAL OFFLINE · SILVER UNKNOWN</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr auto;gap:12px;">
            <div>
              <div class="mono fine" style="display:grid;grid-template-columns:140px repeat(${t.length}, 1fr);gap:4px;font-size:8.5px;margin-bottom:6px;">
                <span></span>${t.map((r) => f`<span style="text-align:center;">${r}</span>`)}
              </div>
              ${i.map(
      (r) => f`<div class="mono" style="display:grid;grid-template-columns:140px repeat(${t.length}, 1fr);gap:4px;align-items:center;margin-bottom:6px;">
                  <span style="font-size:10px;color:${r.cells[0] === "off" ? "var(--ob-alert-hi)" : "var(--ob-ink)"};">${r.name}</span>
                  ${r.cells.map((c) => f`<span title=${c} style="height:14px;border-radius:1.5px;background:${n(c)};opacity:${c === "dim" ? 0.35 : 0.85};border:1px solid ${n(c)};"></span>`)}
                </div>`
    )}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:110px;">
              <div style="padding:8px;border:1px solid var(--ob-cyan);background:var(--ob-cyan-tint);border-radius:2px;">
                <div class="mono" style="font-size:8.5px;color:var(--ob-cyan);">ONLINE</div>
                <div class="mono" style="font-size:20px;font-weight:600;">${o.online} / ${s.length}</div>
              </div>
              <div style="padding:8px;border:1px solid var(--ob-alert);background:var(--ob-alert-tint);border-radius:2px;">
                <div class="mono" style="font-size:8.5px;color:var(--ob-alert);">OFFLINE</div>
                <div class="mono" style="font-size:20px;font-weight:600;">${o.offline}</div>
                <div class="mono muted" style="font-size:9px;">${o.offlineName}</div>
              </div>
              <div style="padding:8px;border:1px solid var(--ob-silver);background:var(--ob-silver-tint);border-radius:2px;">
                <div class="mono" style="font-size:8.5px;color:var(--ob-silver);">UNKNOWN</div>
                <div class="mono" style="font-size:20px;font-weight:600;">${o.unknown}</div>
                <div class="mono muted" style="font-size:9px;">${o.unknownName}</div>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
};
Ot = ss([
  M("oblivion-telemetry-matrix")
], Ot);
S("oblivion-telemetry-matrix", Ot, {
  name: "Oblivion Telemetry Matrix",
  description: "Device health LED matrix with online, offline, and unknown summaries."
});
var os = Object.getOwnPropertyDescriptor, ns = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? os(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
let Et = class extends _ {
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []];
    return {
      title: "Energy Flow · Ballistic Arcs",
      solar: o.find((i) => i.includes("solar")) ?? "sensor.solar_power",
      grid: o.find((i) => i.includes("grid")) ?? "sensor.grid_power",
      battery: o.find((i) => i.includes("battery")) ?? "sensor.battery_power",
      home: o.find((i) => i.includes("load") || i.includes("home")) ?? "sensor.home_load"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        $("solar", "sensor"),
        $("battery", "sensor"),
        $("battery_soc", "sensor"),
        $("grid", "sensor"),
        $("home", "sensor"),
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  render() {
    const e = this.config ?? {}, t = x(e.solar ? this.hass?.states[e.solar] : void 0) ?? 0, s = x(e.battery ? this.hass?.states[e.battery] : void 0) ?? 0, o = x(e.grid ? this.hass?.states[e.grid] : void 0) ?? 0, i = x(e.home ? this.hass?.states[e.home] : void 0) ?? 0, n = x(e.battery_soc ? this.hass?.states[e.battery_soc] : void 0), r = 680, c = 276, a = c - 56, l = [
      { name: "SOLAR", x: 96, val: t, sub: "PV", col: "var(--ob-mint)" },
      { name: "BATTERY", x: r * 0.37, val: Math.abs(s), sub: n === null ? "SoC —" : `${Math.round(n)}% SoC`, col: "var(--ob-cyan)" },
      { name: "GRID", x: r * 0.63, val: Math.abs(o), sub: o >= 0 ? "Import" : "Export", col: "var(--ob-silver)" },
      { name: "HOME", x: r - 96, val: i, sub: "Load", col: "var(--ob-ink)" }
    ], h = Math.max(t, Math.abs(s), Math.abs(o), i, 0.2), u = [
      { s: 0, d: 3, p: Math.max(0, t - Math.max(0, -s)), col: "var(--ob-mint)", lbl: "HOME" },
      { s: 0, d: 1, p: Math.max(0, -s) > 0 ? Math.min(t, Math.max(0, -s)) : 0, col: "var(--ob-mint)", lbl: "CHG" },
      { s: 1, d: 3, p: Math.max(0, s), col: "var(--ob-cyan)", lbl: "HOME" },
      { s: 2, d: 3, p: Math.max(0, o), col: "var(--ob-silver)", lbl: o >= 0 ? "GRID" : "EXPORT" }
    ].filter((d) => d.p > 0.01);
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Energy Flow · Ballistic Arcs"}</span>
            <span class="note">ARC HEIGHT & WEIGHT = POWER</span>
          </div>
          <svg viewBox="0 0 ${r} ${c}" width="100%" role="img" aria-label="Energy flow ballistic arcs">
            ${[1, 2, 3].map((d) => {
      const p = a - d / 3 * (c - 84);
      return v`<line x1="28" y1=${p} x2=${r - 28} y2=${p} stroke="var(--ob-grid-color, var(--ob-line))" stroke-dasharray="2 4"></line>
                <text x="28" y=${p - 4} fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${d.toFixed(1)} kW</text>`;
    })}
            <line x1="24" y1=${a} x2=${r - 24} y2=${a} stroke="var(--ob-line-strong)"></line>
            ${u.map((d) => {
      const p = l[d.s].x, m = l[d.d].x, g = (p + m) / 2, b = 40 + d.p / h * 120, O = a - b * 1.45, y = a - b * 0.725, N = 1.4 + d.p / h * 2.6;
      return v`
                ${this.lite ? "" : v`<path class="glow" d="M${p},${a} Q${g},${O} ${m},${a}" fill="none" stroke=${d.col} stroke-width=${N + 3.5} stroke-opacity="0.14"></path>`}
                <path d="M${p},${a} Q${g},${O} ${m},${a}" fill="none" stroke=${d.col} stroke-width=${N} stroke-linecap="round"></path>
                <rect x=${g - 48} y=${y - 10} width="96" height="18" rx="2" fill="var(--ob-badge)" stroke=${d.col}></rect>
                <text x=${g} y=${y + 3} text-anchor="middle" fill=${d.col} font-family="JetBrains Mono" font-size="8.8">${d.p.toFixed(2)} kW → ${d.lbl}</text>
              `;
    })}
            ${l.map(
      (d) => v`
                <circle cx=${d.x} cy=${a} r="7.5" fill="var(--ob-panel)" stroke=${d.col} stroke-width="1.6"></circle>
                <circle cx=${d.x} cy=${a} r="2.8" fill=${d.col}></circle>
                <text x=${d.x} y=${a + 19} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10" font-weight="600">${d.name}</text>
                <text x=${d.x} y=${a + 32} text-anchor="middle" fill=${d.col} font-family="JetBrains Mono" font-size="10.5">${d.val.toFixed(2)} kW</text>
                <text x=${d.x} y=${a + 44} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${d.sub}</text>
              `
    )}
          </svg>
        </div>
      </ha-card>
    `;
  }
};
Et = ns([
  M("oblivion-energy-flow")
], Et);
S("oblivion-energy-flow", Et, {
  name: "Oblivion Energy Flow",
  description: "Ballistic arcs for solar, battery, grid, and home power."
});
var rs = Object.defineProperty, as = Object.getOwnPropertyDescriptor, Ft = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? as(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = (o ? r(t, s, i) : r(i)) || i);
  return o && i && rs(t, s, i), i;
};
let rt = class extends _ {
  constructor() {
    super(...arguments), this.series = [], this.error = "";
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Set a history entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    return { title: "Topographic History", entity: [...t ?? [], ...s ?? []].find((i) => i.startsWith("sensor.")) ?? "sensor.home_load" };
  }
  static getConfigForm() {
    return { schema: [H, $("entity", "sensor", !0), P] };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  connectedCallback() {
    super.connectedCallback(), this.load();
  }
  updated(e) {
    super.updated(e), e.has("hass") && !this.series.length && this.load();
  }
  async load() {
    const e = this.config?.entity;
    if (!e || !this.hass?.callWS) {
      this.series = this.demoSeries();
      return;
    }
    const t = /* @__PURE__ */ new Date(), s = new Date(t.getTime() - 168 * 3600 * 1e3);
    try {
      const i = (await this.hass.callWS({
        type: "history/history_during_period",
        start_time: s.toISOString(),
        end_time: t.toISOString(),
        entity_ids: [e],
        minimal_response: !0,
        no_attributes: !0
      }))[e] ?? [];
      this.series = i.length ? this.bucket(i, s) : this.demoSeries(), this.error = "";
    } catch {
      this.series = this.demoSeries(), this.error = "";
    }
  }
  bucket(e, t) {
    const s = Array.from({ length: 7 }, () => Array(24).fill(0));
    for (const o of e) {
      const i = o.lu ? o.lu * 1e3 : Date.parse(o.last_updated ?? ""), n = Number(o.s ?? o.state);
      if (!Number.isFinite(i) || !Number.isFinite(n)) continue;
      const r = Math.min(6, Math.max(0, Math.floor((i - t.getTime()) / 864e5))), c = new Date(i).getHours();
      s[r][c] = n;
    }
    return s;
  }
  demoSeries() {
    return Array.from(
      { length: 7 },
      (e, t) => Array.from({ length: 24 }, (s, o) => {
        const i = o / 23, n = 0.68 + 0.32 * Math.sin(t * 0.9 + 0.5);
        return Math.exp(-((i - 0.31) ** 2) / 9e-3) * (3.6 * n) + Math.exp(-((i - 0.78) ** 2) / 0.013) * (4.4 * (0.72 + 0.28 * Math.cos(t * 0.6))) + 0.6;
      })
    );
  }
  render() {
    const e = this.config, t = 740, s = 270, o = this.series.length ? this.series : this.demoSeries(), i = Math.max(...o.flat(), 1), n = o.map((c, a) => {
      const l = /* @__PURE__ */ new Date();
      return l.setDate(l.getDate() - (6 - a)), l.toLocaleDateString("en", { month: "short", day: "numeric" }).toUpperCase();
    });
    let r = { hour: 19, val: 0 };
    return o.forEach(
      (c, a) => c.forEach((l, h) => {
        l > r.val && (r = { day: a, hour: h, val: l });
      })
    ), f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Topographic History"}</span>
            <span class="note">7D × 24H</span>
          </div>
          <svg viewBox="0 0 ${t} ${s}" width="100%" role="img" aria-label="Seven day topographic history">
            ${o.map((c, a) => {
      const l = 60 + a * ((s - 96) / 6), h = c.map((p, m) => {
        const g = 58 + m / 23 * (t - 82), b = l - p / i * 36;
        return `${g.toFixed(1)},${b.toFixed(1)}`;
      }), u = a === o.length - 1, d = u ? "var(--ob-mint)" : a >= o.length - 3 ? "var(--ob-cyan)" : "var(--ob-ink-3)";
      return v`
                ${this.lite ? "" : v`<path d="M58,${l + 14} L${h.join(" L")} L${t - 22},${l + 14} Z" fill="var(--ob-panel-2)" opacity="0.78"></path>`}
                <polyline points=${h.join(" ")} fill="none" stroke=${d} stroke-width=${u ? 1.8 : 1.1}></polyline>
                <text x="48" y=${l + 2} text-anchor="end" fill=${u ? "var(--ob-mint)" : "var(--ob-ink-3)"} font-family="JetBrains Mono" font-size="8.5">${n[a]}</text>
              `;
    })}
            ${this.lite ? "" : v`<rect x="200" y="8" width="150" height="19" rx="2" fill="var(--ob-badge)" stroke="var(--ob-cyan)"></rect>
                    <text x="275" y="21" text-anchor="middle" fill="var(--ob-cyan)" font-family="JetBrains Mono" font-size="8.8">${String(r.hour).padStart(2, "0")}:00 PEAK · ${r.val.toFixed(1)}</text>`}
            ${["00:00", "06:00", "12:00", "18:00", "24:00"].map((c, a) => {
      const l = 58 + a / 4 * (t - 82);
      return v`<text x=${l} y=${s - 10} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="9">${c}</text>`;
    })}
          </svg>
        </div>
      </ha-card>
    `;
  }
};
Ft([
  T()
], rt.prototype, "series", 2);
Ft([
  T()
], rt.prototype, "error", 2);
rt = Ft([
  M("oblivion-topographic-history")
], rt);
S("oblivion-topographic-history", rt, {
  name: "Oblivion Topographic History",
  description: "Seven-day by 24-hour ridgeline history with peak callouts."
});
var ls = Object.getOwnPropertyDescriptor, cs = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? ls(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
let Mt = class extends _ {
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []];
    return {
      title: "Prism Room Overview",
      rooms: [
        { name: "Living", temperature: o.find((i) => i.includes("temp")) ?? "sensor.living_temperature", lights: o.filter((i) => i.startsWith("light.")).slice(0, 2) },
        { name: "Kitchen", temperature: "sensor.kitchen_temperature" }
      ]
    };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        {
          name: "rooms",
          selector: {
            object: {
              multiple: !0,
              fields: {
                name: { selector: { text: {} } },
                temperature: { selector: { entity: { domain: "sensor" } } },
                lights: { selector: { entity: { domain: "light", multiple: !0 } } },
                alert: { selector: { entity: {} } }
              }
            }
          }
        },
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  render() {
    const e = this.config, t = e.rooms ?? [], s = 620, o = 270, i = s * 0.48, n = o * 0.56, r = Math.ceil(Math.sqrt(Math.max(t.length, 1))), c = 70;
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Prism Room Overview"}</span>
            <span class="note">COLUMN HEIGHT = THERMAL / LOAD</span>
          </div>
          <svg viewBox="0 0 ${s} ${o}" width="100%" role="img" aria-label="Isometric room overview">
            ${t.map((a, l) => {
      const h = l % r - (r - 1) / 2, u = Math.floor(l / r) - (Math.ceil(t.length / r) - 1) / 2, d = h * c - c / 2, p = u * c - c / 2, m = d + c * 0.9, g = p + c * 0.9, b = x(a.temperature ? this.hass?.states[a.temperature] : void 0), O = (a.lights ?? []).filter(($t) => this.hass?.states[$t]?.state === "on").length, y = a.alert ? this.hass?.states[a.alert]?.state : void 0, N = y && !["off", "closed", "locked", "unavailable"].includes(y), k = N ? "var(--ob-alert)" : O ? "var(--ob-cyan)" : "var(--ob-silver)", A = 18 + Math.max(0, ((b ?? 18) - 16) * 8) + O * 8, R = [z(i, n, d, p), z(i, n, m, p), z(i, n, m, g), z(i, n, d, g)], D = (d + m) / 2, L = (p + g) / 2, C = 10, ct = [z(i, n, D - C, L - C), z(i, n, D + C, L - C), z(i, n, D + C, L + C), z(i, n, D - C, L + C)], B = [z(i, n, D - C, L - C, A), z(i, n, D + C, L - C, A), z(i, n, D + C, L + C, A), z(i, n, D - C, L + C, A)], V = z(i, n, D, L, A);
      return v`
                <polygon points=${R.map(($t) => $t.join(",")).join(" ")} fill="var(--ob-cyan-tint)" stroke=${k} stroke-opacity="0.7"></polygon>
                <polygon points="${ct[3]} ${ct[2]} ${B[2]} ${B[3]}" fill=${k} fill-opacity="0.22" stroke=${k}></polygon>
                <polygon points="${ct[2]} ${ct[1]} ${B[1]} ${B[2]}" fill=${k} fill-opacity="0.34" stroke=${k}></polygon>
                <polygon points="${B[0]} ${B[1]} ${B[2]} ${B[3]}" fill=${k} fill-opacity="0.55" stroke=${k}></polygon>
                <circle cx=${V[0]} cy=${V[1]} r="2.2" fill="var(--ob-ink)"></circle>
                <text x=${V[0]} y=${V[1] - 10} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="9" font-weight="600">${a.name.toUpperCase()}</text>
                <text x=${V[0]} y=${V[1] + 2} text-anchor="middle" fill=${k} font-family="JetBrains Mono" font-size="8.5">${b === null ? "—" : `${J(b)}°`} · ${N ? "ALERT" : `${O} ON`}</text>
              `;
    })}
          </svg>
        </div>
      </ha-card>
    `;
  }
};
Mt = cs([
  M("oblivion-prism-overview")
], Mt);
S("oblivion-prism-overview", Mt, {
  name: "Oblivion Prism Overview",
  description: "2.5D isometric rooms with extruded columns."
});
var ds = Object.defineProperty, hs = Object.getOwnPropertyDescriptor, ue = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? hs(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = (o ? r(t, s, i) : r(i)) || i);
  return o && i && ds(t, s, i), i;
};
let mt = class extends _ {
  constructor() {
    super(...arguments), this.sweep = 40;
  }
  setConfig(e) {
    if (!e.entities?.length) throw new Error("Add person or device_tracker entities");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []].filter((i) => i.startsWith("person.") || i.startsWith("device_tracker."));
    return { title: "Orbital Presence Radar", entities: o.slice(0, 4).length ? o.slice(0, 4) : ["person.owner"] };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        { name: "entities", required: !0, selector: { entity: { multiple: !0, domain: ["person", "device_tracker"] } } },
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  connectedCallback() {
    super.connectedCallback(), he(() => {
      pe(this.lite) || (this.sweep = (this.sweep + 1.6) % 360);
    });
  }
  render() {
    const e = this.config, t = (e.entities ?? []).map((l, h) => {
      const u = this.hass?.states[l], d = u?.state ?? "unknown", p = d === "home", g = p ? 22 : d === "not_home" || d === "away" ? 104 : 70, b = (h * 67 + 20) % 360, O = !u || d === "unavailable" || d === "unknown" ? "var(--ob-silver)" : p ? "var(--ob-mint)" : "var(--ob-cyan)";
      return { id: l, name: yt(this.hass, l).toUpperCase(), state: d, r: g, deg: b, col: O, home: p };
    }), s = t.filter((l) => l.home).length, o = 160, i = 150, [n, r] = E(o, i, 114, this.sweep), [c, a] = E(o, i, 114, this.sweep + 42);
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Orbital Presence Radar"}</span>
            <span class="note">GEOFENCE RINGS</span>
          </div>
          <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;">
            <svg viewBox="0 0 320 300" width="100%" role="img" aria-label="Presence radar">
              ${[34, 64, 92, 114].map((l, h) => v`<circle cx=${o} cy=${i} r=${l} fill="none" stroke="var(--ob-line)"></circle>
                <text x=${o + 4} y=${i - l + 10} fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="7.5">${["HOME", "1 KM", "10 KM", "AWAY"][h]}</text>`)}
              ${this.lite ? "" : v`<path d="M${o},${i} L${n},${r} A114,114 0 0 1 ${c},${a} Z" fill="var(--ob-mint)" opacity="0.18"></path>`}
              ${t.map((l) => {
      const [h, u] = E(o, i, l.r, l.deg);
      return v`<circle cx=${h} cy=${u} r="8" fill=${l.col} fill-opacity="0.16" stroke=${l.col}></circle>
                  <circle cx=${h} cy=${u} r="3" fill=${l.col}></circle>
                  <text x=${h + 11} y=${u + 3} fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="8.5">${l.name}</text>`;
    })}
            </svg>
            <div>
              <div style="padding:10px;border:1px solid var(--ob-mint);background:var(--ob-mint-tint);border-radius:2px;margin-bottom:8px;">
                <div class="mono" style="font-size:9px;color:var(--ob-mint);">OCCUPANCY</div>
                <div class="mono" style="font-size:17px;font-weight:600;">${s} HOME · ${t.length - s} AWAY</div>
              </div>
              ${t.map(
      (l) => f`<div style="display:flex;justify-content:space-between;padding:8px;border:1px solid var(--ob-line);margin-bottom:6px;border-radius:2px;">
                  <span class="mono" style="font-size:10px;"><span style="color:${l.col}">●</span> ${l.name}</span>
                  <span class="mono muted" style="font-size:9.5px;">${l.state}</span>
                </div>`
    )}
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
};
ue([
  T()
], mt.prototype, "sweep", 2);
mt = ue([
  M("oblivion-orbital-radar")
], mt);
S("oblivion-orbital-radar", mt, {
  name: "Oblivion Orbital Radar",
  description: "Presence radar with geofence rings and occupancy summary."
});
var ps = Object.getOwnPropertyDescriptor, us = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? ps(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
let ft = class extends _ {
  setConfig(e) {
    if (!e.entity) throw new Error("Set a climate entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    return { title: "Compass Vernier Thermostat", entity: [...t ?? [], ...s ?? []].find((i) => i.startsWith("climate.")) ?? "climate.home" };
  }
  static getConfigForm() {
    return { schema: [H, $("entity", "climate", !0), $("outdoor", "sensor"), P] };
  }
  static getEntitySuggestion(e, t) {
    return t.startsWith("climate.") ? { config: { type: "custom:oblivion-vernier-thermostat", entity: t } } : null;
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  async bump(e) {
    const t = this.config, s = this.hass?.states[t.entity], o = Number(s?.attributes.temperature);
    !Number.isFinite(o) || !t.entity || await this.hass?.callService("climate", "set_temperature", { entity_id: t.entity, temperature: o + e });
  }
  render() {
    const e = this.config, t = e.entity ? this.hass?.states[e.entity] : void 0;
    if (!t || G(t.state))
      return f`<ha-card><div class="panel"><div class="unavailable">CLIMATE UNAVAILABLE</div></div></ha-card>`;
    const s = e.min ?? 14, o = e.max ?? 26, i = Number(t.attributes.current_temperature), n = Number(t.attributes.temperature), r = x(e.outdoor ? this.hass?.states[e.outdoor] : void 0), c = String(t.attributes.hvac_action ?? t.state).toUpperCase(), a = (u) => -135 + (u - s) / (o - s) * 270, l = 160, h = 150;
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Compass Vernier Thermostat"}</span>
            <span class="note">${c}</span>
          </div>
          <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:12px;align-items:center;">
            <svg viewBox="0 0 320 280" width="100%" role="img" aria-label="Thermostat dial">
              ${Array.from({ length: 49 }, (u, d) => {
      const p = -135 + d / 48 * 270, m = d % 4 === 0, [g, b] = E(l, h, 114, p), [O, y] = E(l, h, m ? 101 : 107, p);
      return v`<line x1=${g} y1=${b} x2=${O} y2=${y} stroke=${m ? "var(--ob-ink-2)" : "var(--ob-line-strong)"}></line>`;
    })}
              <path d=${I(l, h, 88, -135, 135)} fill="none" stroke="var(--ob-line)" stroke-width="6"></path>
              ${Number.isFinite(i) ? v`<path d=${I(l, h, 88, -135, a(i))} fill="none" stroke="var(--ob-cyan)" stroke-width="6" stroke-opacity="0.45"></path>` : ""}
              ${Number.isFinite(i) && Number.isFinite(n) ? v`<path d=${I(l, h, 88, Math.min(a(i), a(n)), Math.max(a(i), a(n)))} fill="none" stroke="var(--ob-alert)" stroke-width="6"></path>` : ""}
              <text x=${l} y=${h - 18} text-anchor="middle" fill="var(--ob-alert)" font-family="JetBrains Mono" font-size="10">${c}</text>
              <text x=${l} y=${h + 16} text-anchor="middle" fill="var(--ob-ink)" font-family="Space Grotesk" font-size="36" font-weight="600">${Number.isFinite(i) ? `${J(i)}°` : "—"}</text>
              <text x=${l} y=${h + 36} text-anchor="middle" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="10">TARGET ${Number.isFinite(n) ? n.toFixed(1) : "—"} °C</text>
            </svg>
            <div>
              <div style="padding:10px;border:1px solid var(--ob-line);margin-bottom:8px;">
                <div class="mono fine" style="font-size:8.5px;">OUTDOOR REF</div>
                <div class="mono" style="color:var(--ob-cyan);font-size:16px;">${r === null ? "—" : `${J(r)} °C`}</div>
              </div>
              <div style="display:flex;gap:8px;">
                <button @click=${() => this.bump(-0.5)} aria-label="Lower setpoint">−</button>
                <button @click=${() => this.bump(0.5)} aria-label="Raise setpoint">+</button>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
};
ft = us([
  M("oblivion-vernier-thermostat")
], ft);
S("oblivion-vernier-thermostat", ft, {
  name: "Oblivion Vernier Thermostat",
  description: "270 degree climate dial with setpoint control.",
  getEntitySuggestion: ft.getEntitySuggestion
});
var ms = Object.defineProperty, fs = Object.getOwnPropertyDescriptor, me = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? fs(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = (o ? r(t, s, i) : r(i)) || i);
  return o && i && ms(t, s, i), i;
};
let vt = class extends _ {
  constructor() {
    super(...arguments), this.tick = Date.now();
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Set a camera entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    return { title: "Tactical Camera Reticle", entity: [...t ?? [], ...s ?? []].find((i) => i.startsWith("camera.")) ?? "camera.driveway" };
  }
  static getConfigForm() {
    return { schema: [H, $("entity", "camera", !0), $("motion", "binary_sensor"), P] };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  connectedCallback() {
    super.connectedCallback(), this.lite || window.setInterval(() => this.tick = Date.now(), 5e3);
  }
  render() {
    const e = this.config, t = e.entity ? this.hass?.states[e.entity] : void 0, s = e.motion ? this.hass?.states[e.motion]?.state === "on" : !1, o = t?.attributes.access_token ? `&token=${t.attributes.access_token}` : "", i = e.entity ? `/api/camera_proxy/${e.entity}?t=${this.tick}${o}` : "";
    return f`
      <ha-card>
        <div class="panel" style="padding:10px;">
          <div class="head">
            <span class="title">${e.title ?? "Tactical Camera Reticle"}</span>
            <span class="note">${t?.state ?? "UNAVAILABLE"}</span>
          </div>
          <div style="position:relative;background:#04080D;border:1px solid var(--ob-line-strong);min-height:220px;">
            ${t ? f`<img src=${i} alt=${e.title ?? "Camera"} style="width:100%;height:240px;object-fit:cover;display:block;background:#04080D;filter:${this.lite ? "none" : "saturate(0.7) contrast(1.05)"};"
                  @error=${(n) => {
      n.target.style.display = "none";
    }} />
                <div class="mono fine" style="position:absolute;left:16px;top:16px;font-size:10px;">CAM · ${e.entity}</div>` : f`<div class="unavailable">CAMERA UNAVAILABLE</div>`}
            <svg viewBox="0 0 700 310" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
              <path d="M36,50 V32 H54 M664,50 V32 H646 M36,260 V278 H54 M664,260 V278 H646" fill="none" stroke="var(--ob-cyan)" stroke-width="1.6"></path>
              <circle cx="350" cy="155" r="36" fill="none" stroke="var(--ob-cyan)" stroke-dasharray="4 4" opacity="0.65"></circle>
              <path d="M302,155 H324 M376,155 H398 M350,107 V129 M350,181 V203" stroke="var(--ob-cyan)" opacity="0.7"></path>
              ${s ? f`<rect x="448" y="132" width="112" height="96" fill="rgba(242,84,53,0.08)" stroke="var(--ob-alert)" stroke-dasharray="5 3"></rect>
                    <rect x="448" y="114" width="112" height="18" fill="var(--ob-alert)"></rect>
                    <text x="454" y="126" fill="#05090E" font-family="JetBrains Mono" font-size="9" font-weight="700">MOTION</text>` : ""}
            </svg>
          </div>
          <div class="mono muted" style="display:flex;justify-content:space-between;margin-top:8px;font-size:9px;">
            <span>${e.entity}</span>
            <span style="color:${s ? "var(--ob-alert)" : "var(--ob-mint)"};">${s ? "MOTION DETECTED" : "CLEAR"}</span>
          </div>
        </div>
      </ha-card>
    `;
  }
};
me([
  T()
], vt.prototype, "tick", 2);
vt = me([
  M("oblivion-camera-reticle")
], vt);
S("oblivion-camera-reticle", vt, {
  name: "Oblivion Camera Reticle",
  description: "Camera feed with L-brackets, reticle, and optional motion box."
});
var vs = Object.getOwnPropertyDescriptor, gs = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? vs(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
function ee(e) {
  const t = Math.max(0, Math.floor(e));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
let St = class extends _ {
  setConfig(e) {
    if (!e.entity) throw new Error("Set a media_player entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    return { title: "Concentric Orbital Media", entity: [...t ?? [], ...s ?? []].find((i) => i.startsWith("media_player.")) ?? "media_player.living_room" };
  }
  static getConfigForm() {
    return { schema: [H, $("entity", "media_player", !0), P] };
  }
  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 6, min_rows: 3 };
  }
  async svc(e, t = {}) {
    const s = this.config.entity;
    s && await this.hass?.callService("media_player", e, { entity_id: s, ...t });
  }
  render() {
    const e = this.config, t = e.entity ? this.hass?.states[e.entity] : void 0;
    if (!t || G(t.state))
      return f`<ha-card><div class="panel"><div class="unavailable">MEDIA UNAVAILABLE</div></div></ha-card>`;
    const s = Number(t.attributes.media_duration ?? 0), o = Number(t.attributes.media_position ?? 0), i = Number(t.attributes.volume_level ?? 0), n = s ? o / s * 360 : 0, r = t.state === "playing", c = 120, a = 120;
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Concentric Orbital Media"}</span>
            <span class="note">${t.state.toUpperCase()}</span>
          </div>
          <div style="display:grid;grid-template-columns:200px 1fr;gap:12px;align-items:center;">
            <svg viewBox="0 0 240 240" width="180" height="180" role="img" aria-label="Media progress rings">
              ${[110, 96, 82, 62, 44].map((l) => v`<circle cx=${c} cy=${a} r=${l} fill="none" stroke="var(--ob-line)"></circle>`)}
              <path d=${I(c, a, 96, 0, Math.max(n, 1))} fill="none" stroke="var(--ob-cyan)" stroke-width="4.5" stroke-linecap="round"></path>
              <path d=${I(c, a, 82, 0, Math.max(i * 360, 1))} fill="none" stroke="var(--ob-mint)" stroke-width="2.2"></path>
              <text x=${c} y=${a} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="16">${ee(o)}</text>
              <text x=${c} y=${a + 16} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="9">/ ${ee(s)}</text>
            </svg>
            <div>
              <div class="mono" style="color:var(--ob-cyan);font-size:9px;letter-spacing:0.1em;">${t.attributes.friendly_name ?? e.entity}</div>
              <div style="font-size:22px;font-weight:600;margin:6px 0;">${t.attributes.media_title ?? "Idle"}</div>
              <div class="mono muted">${t.attributes.media_artist ?? ""}</div>
              <div style="display:flex;align-items:flex-end;gap:3px;height:48px;margin:12px 0;">
                ${Array.from({ length: 28 }, (l, h) => {
      const u = 6 + 18 * Math.abs(Math.sin(h * 0.42 + o / 30));
      return f`<span style="width:4px;height:${u}px;background:${h / 28 < o / (s || 1) ? "var(--ob-cyan)" : "var(--ob-line-strong)"};"></span>`;
    })}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button @click=${() => this.svc("media_previous_track")}>PREV</button>
                <button @click=${() => this.svc("media_play_pause")}>${r ? "PAUSE" : "PLAY"}</button>
                <button @click=${() => this.svc("media_next_track")}>NEXT</button>
                <button @click=${() => this.svc("volume_set", { volume_level: Math.min(1, i + 0.05) })}>VOL ${Math.round(i * 100)}%</button>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
};
St = gs([
  M("oblivion-orbital-media")
], St);
S("oblivion-orbital-media", St, {
  name: "Oblivion Orbital Media",
  description: "Media player with nested progress and volume rings."
});
var bs = Object.getOwnPropertyDescriptor, ys = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? bs(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = r(i) || i);
  return i;
};
function $s(e) {
  return !e || e === "unavailable" || e === "unknown" ? "offline" : ["on", "open", "unlocked", "opening", "unlocking"].includes(e) ? "open" : "sealed";
}
let Pt = class extends _ {
  setConfig(e) {
    if (!e.entities?.length) throw new Error("Add door, window, or lock entities");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []].filter(
      (i) => ["binary_sensor.", "lock.", "cover."].some((n) => i.startsWith(n))
    );
    return { title: "Perimeter Door & Lock Bitmask", entities: o.slice(0, 8).length ? o.slice(0, 8) : ["lock.front_door"] };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        { name: "entities", required: !0, selector: { entity: { multiple: !0, domain: ["binary_sensor", "lock", "cover"] } } },
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 3 };
  }
  render() {
    const e = this.config;
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Perimeter Door & Lock Bitmask"}</span>
            <span class="note">SEALED · OPEN · OFFLINE</span>
          </div>
          ${(e.entities ?? []).map((t) => {
      const s = this.hass?.states[t], o = $s(s?.state), i = o === "open" ? "var(--ob-alert)" : o === "offline" ? "var(--ob-silver)" : "var(--ob-cyan)", n = o === "sealed" ? 10 : o === "open" ? 6 : 3;
      return f`<div style="display:grid;grid-template-columns:140px 1fr 90px;gap:8px;align-items:center;padding:6px 8px;margin-bottom:6px;border:1px solid ${o === "open" ? i : "var(--ob-line)"};background:${o === "open" ? "var(--ob-alert-tint)" : "var(--ob-panel-2)"};border-radius:2px;">
              <span class="mono" style="font-size:10.5px;font-weight:600;border-left:6px solid ${i};padding-left:8px;">${yt(this.hass, t).toUpperCase()}</span>
              <span style="display:flex;gap:3px;">${Array.from({ length: 12 }, (r, c) => f`<span style="width:12px;height:11px;border-radius:1px;background:${c < n ? i : "var(--ob-cell-off, var(--ob-line))"};opacity:${c < n ? 0.8 : 1};"></span>`)}</span>
              <span class="mono" style="text-align:right;color:${i};font-size:10px;font-weight:600;">${(s?.state ?? "unknown").toUpperCase()}</span>
            </div>`;
    })}
        </div>
      </ha-card>
    `;
  }
};
Pt = ys([
  M("oblivion-perimeter-bitmask")
], Pt);
S("oblivion-perimeter-bitmask", Pt, {
  name: "Oblivion Perimeter Bitmask",
  description: "Doors, windows, and locks as sealed, open, or offline rows."
});
var xs = Object.defineProperty, ws = Object.getOwnPropertyDescriptor, jt = (e, t, s, o) => {
  for (var i = o > 1 ? void 0 : o ? ws(t, s) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (i = (o ? r(t, s, i) : r(i)) || i);
  return o && i && xs(t, s, i), i;
};
let at = class extends _ {
  constructor() {
    super(...arguments), this.downHist = [], this.upHist = [];
  }
  setConfig(e) {
    if (!e.download || !e.upload) throw new Error("Set download and upload sensors");
    super.setConfig(e);
  }
  static getStubConfig(e, t, s) {
    const o = [...t ?? [], ...s ?? []];
    return {
      title: "Network Throughput Sonar",
      download: o.find((i) => i.includes("download")) ?? "sensor.download_speed",
      upload: o.find((i) => i.includes("upload")) ?? "sensor.upload_speed"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        H,
        $("download", "sensor", !0),
        $("upload", "sensor", !0),
        $("ping", "sensor"),
        $("blocked", "sensor"),
        P
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 6, min_rows: 3 };
  }
  updated(e) {
    if (super.updated(e), !e.has("hass") && !e.has("config")) return;
    const t = this.config, s = x(t?.download ? this.hass?.states[t.download] : void 0), o = x(t?.upload ? this.hass?.states[t.upload] : void 0);
    s !== null && this.downHist[this.downHist.length - 1] !== s && (this.downHist = [...this.downHist.slice(-47), s]), o !== null && this.upHist[this.upHist.length - 1] !== o && (this.upHist = [...this.upHist.slice(-47), o]);
  }
  render() {
    const e = this.config, t = x(e.download ? this.hass?.states[e.download] : void 0), s = x(e.upload ? this.hass?.states[e.upload] : void 0), o = x(e.ping ? this.hass?.states[e.ping] : void 0), i = x(e.blocked ? this.hass?.states[e.blocked] : void 0), n = 700, r = 280, c = 140, a = this.downHist.length > 2 ? this.downHist : Array.from({ length: 48 }, (p, m) => (t ?? 40) * (0.55 + 0.45 * Math.abs(Math.sin(m * 0.24 + 0.5))) + (m > 24 && m < 32 ? 40 : 0)), l = this.upHist.length > 2 ? this.upHist : Array.from({ length: 48 }, (p, m) => (s ?? 18) * (0.5 + 0.5 * Math.abs(Math.cos(m * 0.29)))), h = Math.max(...a, ...l, 1), u = Math.max(...a), d = a.indexOf(u);
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Network Throughput Sonar"}</span>
            <span class="note">DOWNLOAD ABOVE · UPLOAD BELOW</span>
          </div>
          <svg viewBox="0 0 ${n} ${r}" width="100%" role="img" aria-label="Network throughput sonar">
            <line x1="44" y1=${c} x2=${n - 24} y2=${c} stroke="var(--ob-line-strong)"></line>
            ${a.map((p, m) => {
      const g = 44 + m / Math.max(a.length - 1, 1) * (n - 68), b = c - p / h * 90;
      return v`<line x1=${g} y1=${c} x2=${g} y2=${b} stroke="var(--ob-cyan)" stroke-opacity="0.35"></line>`;
    })}
            ${l.map((p, m) => {
      const g = 44 + m / Math.max(l.length - 1, 1) * (n - 68), b = c + p / h * 90;
      return v`<line x1=${g} y1=${c} x2=${g} y2=${b} stroke="var(--ob-mint)" stroke-opacity="0.35"></line>`;
    })}
            <polyline fill="none" stroke="var(--ob-cyan)" stroke-width="1.8" points=${a.map((p, m) => `${44 + m / Math.max(a.length - 1, 1) * (n - 68)},${c - p / h * 90}`).join(" ")}></polyline>
            <polyline fill="none" stroke="var(--ob-mint)" stroke-width="1.8" points=${l.map((p, m) => `${44 + m / Math.max(l.length - 1, 1) * (n - 68)},${c + p / h * 90}`).join(" ")}></polyline>
            <text x="48" y="28" fill="var(--ob-cyan)" font-family="JetBrains Mono" font-size="9">▲ DOWNLINK · ${t === null ? "—" : `${t.toFixed(0)}`}</text>
            <text x="48" y=${r - 16} fill="var(--ob-mint)" font-family="JetBrains Mono" font-size="9">▼ UPLINK · ${s === null ? "—" : `${s.toFixed(0)}`}</text>
            <text x=${n - 28} y=${r - 16} text-anchor="end" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="9">
              ${o === null ? "" : `PING ${o.toFixed(0)} ms`} ${i === null ? "" : ` · BLOCKED ${i}`}
            </text>
            ${this.lite ? "" : v`<text x=${44 + d / Math.max(a.length - 1, 1) * (n - 68)} y="48" text-anchor="middle" fill="var(--ob-cyan)" font-family="JetBrains Mono" font-size="9">PEAK DL · ${u.toFixed(0)}</text>`}
          </svg>
        </div>
      </ha-card>
    `;
  }
};
jt([
  T()
], at.prototype, "downHist", 2);
jt([
  T()
], at.prototype, "upHist", 2);
at = jt([
  M("oblivion-throughput-sonar")
], at);
S("oblivion-throughput-sonar", at, {
  name: "Oblivion Throughput Sonar",
  description: "Download and upload sonar around a zero horizon."
});
ve();
console.info(
  "%c OBLIVION %c ha-oblivion cards · futuristicvlad ",
  "background:#4FD1E8;color:#05090E;font-weight:700;",
  "background:#0A111A;color:#EAF3FA;"
);
