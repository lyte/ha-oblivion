const Gt = "oblivion-fonts";
function ge(e) {
  try {
    const t = import.meta.url;
    return t.includes("/src/") || t.includes("@fs") || t.includes("/preview") ? `/${e}` : new URL(`./fonts/${e}`, t).href;
  } catch {
    return `/local/community/ha-oblivion/fonts/${e}`;
  }
}
function be() {
  if (typeof document > "u" || document.getElementById(Gt)) return;
  const t = [
    ["Space Grotesk", "SpaceGrotesk-Regular.woff2", "400"],
    ["Space Grotesk", "SpaceGrotesk-Medium.woff2", "500"],
    ["Space Grotesk", "SpaceGrotesk-SemiBold.woff2", "600"],
    ["Space Grotesk", "SpaceGrotesk-Bold.woff2", "700"],
    ["JetBrains Mono", "JetBrainsMono-Regular.woff2", "400"],
    ["JetBrains Mono", "JetBrainsMono-Medium.woff2", "500"],
    ["JetBrains Mono", "JetBrainsMono-Bold.woff2", "700"]
  ].map(
    ([o, s, n]) => `@font-face{font-family:'${o}';src:url('${ge(s)}') format('woff2');font-weight:${n};font-style:normal;font-display:swap;}`
  ).join(""), i = document.createElement("style");
  i.id = Gt, i.textContent = t, document.head.appendChild(i);
}
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const dt = globalThis, zt = dt.ShadowRoot && (dt.ShadyCSS === void 0 || dt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ht = Symbol(), Jt = /* @__PURE__ */ new WeakMap();
let oe = class {
  constructor(t, i, o) {
    if (this._$cssResult$ = !0, o !== Ht) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (zt && t === void 0) {
      const o = i !== void 0 && i.length === 1;
      o && (t = Jt.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), o && Jt.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ye = (e) => new oe(typeof e == "string" ? e : e + "", void 0, Ht), $e = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((o, s, n) => o + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[n + 1], e[0]);
  return new oe(i, e, Ht);
}, xe = (e, t) => {
  if (zt) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const o = document.createElement("style"), s = dt.litNonce;
    s !== void 0 && o.setAttribute("nonce", s), o.textContent = i.cssText, e.appendChild(o);
  }
}, Vt = zt ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const o of t.cssRules) i += o.cssText;
  return ye(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: _e, defineProperty: we, getOwnPropertyDescriptor: ke, getOwnPropertyNames: Ae, getOwnPropertySymbols: Ce, getPrototypeOf: Oe } = Object, gt = globalThis, Kt = gt.trustedTypes, Ee = Kt ? Kt.emptyScript : "", Me = gt.reactiveElementPolyfillSupport, X = (e, t) => e, ht = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Ee : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let i = e;
  switch (t) {
    case Boolean:
      i = e !== null;
      break;
    case Number:
      i = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(e);
      } catch {
        i = null;
      }
  }
  return i;
} }, Tt = (e, t) => !_e(e, t), qt = { attribute: !0, type: String, converter: ht, reflect: !1, useDefault: !1, hasChanged: Tt };
Symbol.metadata ??= Symbol("metadata"), gt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let K = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = qt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const o = Symbol(), s = this.getPropertyDescriptor(t, o, i);
      s !== void 0 && we(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, o) {
    const { get: s, set: n } = ke(this.prototype, t) ?? { get() {
      return this[i];
    }, set(r) {
      this[i] = r;
    } };
    return { get: s, set(r) {
      const c = s?.call(this);
      n?.call(this, r), this.requestUpdate(t, c, o);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? qt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(X("elementProperties"))) return;
    const t = Oe(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(X("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(X("properties"))) {
      const i = this.properties, o = [...Ae(i), ...Ce(i)];
      for (const s of o) this.createProperty(s, i[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [o, s] of i) this.elementProperties.set(o, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, o] of this.elementProperties) {
      const s = this._$Eu(i, o);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const o = new Set(t.flat(1 / 0).reverse());
      for (const s of o) i.unshift(Vt(s));
    } else t !== void 0 && i.push(Vt(t));
    return i;
  }
  static _$Eu(t, i) {
    const o = i.attribute;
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
    const t = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const o of i.keys()) this.hasOwnProperty(o) && (t.set(o, this[o]), delete this[o]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return xe(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, o) {
    this._$AK(t, o);
  }
  _$ET(t, i) {
    const o = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, o);
    if (s !== void 0 && o.reflect === !0) {
      const n = (o.converter?.toAttribute !== void 0 ? o.converter : ht).toAttribute(i, o.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const o = this.constructor, s = o._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const n = o.getPropertyOptions(s), r = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : ht;
      this._$Em = s;
      const c = r.fromAttribute(i, n.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, i, o, s = !1, n) {
    if (t !== void 0) {
      const r = this.constructor;
      if (s === !1 && (n = this[t]), o ??= r.getPropertyOptions(t), !((o.hasChanged ?? Tt)(n, i) || o.useDefault && o.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, o)))) return;
      this.C(t, i, o);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: o, reflect: s, wrapped: n }, r) {
    o && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, r ?? i ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || o || (i = void 0), this._$AL.set(t, i)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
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
        for (const [s, n] of this._$Ep) this[s] = n;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [s, n] of o) {
        const { wrapped: r } = n, c = this[s];
        r !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, n, c);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((o) => o.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (o) {
      throw t = !1, this._$EM(), o;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
K.elementStyles = [], K.shadowRootOptions = { mode: "open" }, K[X("elementProperties")] = /* @__PURE__ */ new Map(), K[X("finalized")] = /* @__PURE__ */ new Map(), Me?.({ ReactiveElement: K }), (gt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Lt = globalThis, Zt = (e) => e, pt = Lt.trustedTypes, Yt = pt ? pt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ne = "$lit$", R = `lit$${Math.random().toFixed(9).slice(2)}$`, re = "?" + R, Se = `<${re}>`, W = document, et = () => W.createComment(""), it = (e) => e === null || typeof e != "object" && typeof e != "function", Bt = Array.isArray, Pe = (e) => Bt(e) || typeof e?.[Symbol.iterator] == "function", xt = `[ 	
\f\r]`, Q = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Qt = /-->/g, Xt = />/g, F = RegExp(`>|${xt}(?:([^\\s"'>=/]+)(${xt}*=${xt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), te = /'/g, ee = /"/g, ae = /^(?:script|style|textarea|title)$/i, le = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), f = le(1), v = le(2), q = Symbol.for("lit-noChange"), x = Symbol.for("lit-nothing"), ie = /* @__PURE__ */ new WeakMap(), j = W.createTreeWalker(W, 129);
function ce(e, t) {
  if (!Bt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Yt !== void 0 ? Yt.createHTML(t) : t;
}
const Ne = (e, t) => {
  const i = e.length - 1, o = [];
  let s, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = Q;
  for (let c = 0; c < i; c++) {
    const a = e[c];
    let l, h, u = -1, d = 0;
    for (; d < a.length && (r.lastIndex = d, h = r.exec(a), h !== null); ) d = r.lastIndex, r === Q ? h[1] === "!--" ? r = Qt : h[1] !== void 0 ? r = Xt : h[2] !== void 0 ? (ae.test(h[2]) && (s = RegExp("</" + h[2], "g")), r = F) : h[3] !== void 0 && (r = F) : r === F ? h[0] === ">" ? (r = s ?? Q, u = -1) : h[1] === void 0 ? u = -2 : (u = r.lastIndex - h[2].length, l = h[1], r = h[3] === void 0 ? F : h[3] === '"' ? ee : te) : r === ee || r === te ? r = F : r === Qt || r === Xt ? r = Q : (r = F, s = void 0);
    const p = r === F && e[c + 1].startsWith("/>") ? " " : "";
    n += r === Q ? a + Se : u >= 0 ? (o.push(l), a.slice(0, u) + ne + a.slice(u) + R + p) : a + R + (u === -2 ? c : p);
  }
  return [ce(e, n + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), o];
};
class st {
  constructor({ strings: t, _$litType$: i }, o) {
    let s;
    this.parts = [];
    let n = 0, r = 0;
    const c = t.length - 1, a = this.parts, [l, h] = Ne(t, i);
    if (this.el = st.createElement(l, o), j.currentNode = this.el.content, i === 2 || i === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = j.nextNode()) !== null && a.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(ne)) {
          const d = h[r++], p = s.getAttribute(u).split(R), m = /([.?@])?(.*)/.exec(d);
          a.push({ type: 1, index: n, name: m[2], strings: p, ctor: m[1] === "." ? ze : m[1] === "?" ? He : m[1] === "@" ? Te : bt }), s.removeAttribute(u);
        } else u.startsWith(R) && (a.push({ type: 6, index: n }), s.removeAttribute(u));
        if (ae.test(s.tagName)) {
          const u = s.textContent.split(R), d = u.length - 1;
          if (d > 0) {
            s.textContent = pt ? pt.emptyScript : "";
            for (let p = 0; p < d; p++) s.append(u[p], et()), j.nextNode(), a.push({ type: 2, index: ++n });
            s.append(u[d], et());
          }
        }
      } else if (s.nodeType === 8) if (s.data === re) a.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(R, u + 1)) !== -1; ) a.push({ type: 7, index: n }), u += R.length - 1;
      }
      n++;
    }
  }
  static createElement(t, i) {
    const o = W.createElement("template");
    return o.innerHTML = t, o;
  }
}
function Z(e, t, i = e, o) {
  if (t === q) return t;
  let s = o !== void 0 ? i._$Co?.[o] : i._$Cl;
  const n = it(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== n && (s?._$AO?.(!1), n === void 0 ? s = void 0 : (s = new n(e), s._$AT(e, i, o)), o !== void 0 ? (i._$Co ??= [])[o] = s : i._$Cl = s), s !== void 0 && (t = Z(e, s._$AS(e, t.values), s, o)), t;
}
class De {
  constructor(t, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: i }, parts: o } = this._$AD, s = (t?.creationScope ?? W).importNode(i, !0);
    j.currentNode = s;
    let n = j.nextNode(), r = 0, c = 0, a = o[0];
    for (; a !== void 0; ) {
      if (r === a.index) {
        let l;
        a.type === 2 ? l = new lt(n, n.nextSibling, this, t) : a.type === 1 ? l = new a.ctor(n, a.name, a.strings, this, t) : a.type === 6 && (l = new Le(n, this, t)), this._$AV.push(l), a = o[++c];
      }
      r !== a?.index && (n = j.nextNode(), r++);
    }
    return j.currentNode = W, s;
  }
  p(t) {
    let i = 0;
    for (const o of this._$AV) o !== void 0 && (o.strings !== void 0 ? (o._$AI(t, o, i), i += o.strings.length - 2) : o._$AI(t[i])), i++;
  }
}
class lt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, o, s) {
    this.type = 2, this._$AH = x, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = o, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && t?.nodeType === 11 && (t = i.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, i = this) {
    t = Z(this, t, i), it(t) ? t === x || t == null || t === "" ? (this._$AH !== x && this._$AR(), this._$AH = x) : t !== this._$AH && t !== q && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Pe(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== x && it(this._$AH) ? this._$AA.nextSibling.data = t : this.T(W.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: o } = t, s = typeof o == "number" ? this._$AC(t) : (o.el === void 0 && (o.el = st.createElement(ce(o.h, o.h[0]), this.options)), o);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const n = new De(s, this), r = n.u(this.options);
      n.p(i), this.T(r), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = ie.get(t.strings);
    return i === void 0 && ie.set(t.strings, i = new st(t)), i;
  }
  k(t) {
    Bt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let o, s = 0;
    for (const n of t) s === i.length ? i.push(o = new lt(this.O(et()), this.O(et()), this, this.options)) : o = i[s], o._$AI(n), s++;
    s < i.length && (this._$AR(o && o._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const o = Zt(t).nextSibling;
      Zt(t).remove(), t = o;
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
  constructor(t, i, o, s, n) {
    this.type = 1, this._$AH = x, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = n, o.length > 2 || o[0] !== "" || o[1] !== "" ? (this._$AH = Array(o.length - 1).fill(new String()), this.strings = o) : this._$AH = x;
  }
  _$AI(t, i = this, o, s) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = Z(this, t, i, 0), r = !it(t) || t !== this._$AH && t !== q, r && (this._$AH = t);
    else {
      const c = t;
      let a, l;
      for (t = n[0], a = 0; a < n.length - 1; a++) l = Z(this, c[o + a], i, a), l === q && (l = this._$AH[a]), r ||= !it(l) || l !== this._$AH[a], l === x ? t = x : t !== x && (t += (l ?? "") + n[a + 1]), this._$AH[a] = l;
    }
    r && !s && this.j(t);
  }
  j(t) {
    t === x ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ze extends bt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === x ? void 0 : t;
  }
}
class He extends bt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== x);
  }
}
class Te extends bt {
  constructor(t, i, o, s, n) {
    super(t, i, o, s, n), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = Z(this, t, i, 0) ?? x) === q) return;
    const o = this._$AH, s = t === x && o !== x || t.capture !== o.capture || t.once !== o.once || t.passive !== o.passive, n = t !== x && (o === x || s);
    s && this.element.removeEventListener(this.name, this, o), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Le {
  constructor(t, i, o) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = o;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Z(this, t);
  }
}
const Be = Lt.litHtmlPolyfillSupport;
Be?.(st, lt), (Lt.litHtmlVersions ??= []).push("3.3.3");
const Ue = (e, t, i) => {
  const o = i?.renderBefore ?? t;
  let s = o._$litPart$;
  if (s === void 0) {
    const n = i?.renderBefore ?? null;
    o._$litPart$ = s = new lt(t.insertBefore(et(), n), n, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ut = globalThis;
class tt extends K {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Ue(i, this.renderRoot, this.renderOptions);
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
tt._$litElement$ = !0, tt.finalized = !0, Ut.litElementHydrateSupport?.({ LitElement: tt });
const Re = Ut.litElementPolyfillSupport;
Re?.({ LitElement: tt });
(Ut.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const S = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fe = { attribute: !0, type: String, converter: ht, reflect: !1, hasChanged: Tt }, je = (e = Fe, t, i) => {
  const { kind: o, metadata: s } = i;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), o === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(i.name, e), o === "accessor") {
    const { name: r } = i;
    return { set(c) {
      const a = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(r, a, e, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, e, c), c;
    } };
  }
  if (o === "setter") {
    const { name: r } = i;
    return function(c) {
      const a = this[r];
      t.call(this, c), this.requestUpdate(r, a, e, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + o);
};
function Rt(e) {
  return (t, i) => typeof i == "object" ? je(e, t, i) : ((o, s, n) => {
    const r = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, o), r ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function B(e) {
  return Rt({ ...e, state: !0, attribute: !1 });
}
const Ie = $e`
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
var We = Object.defineProperty, Ft = (e, t, i, o) => {
  for (var s = void 0, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(t, i, s) || s);
  return s && We(t, i, s), s;
};
class _ extends tt {
  constructor() {
    super(...arguments), this.preview = !1;
  }
  static {
    this.styles = [Ie];
  }
  setConfig(t) {
    this.config = { ...t };
  }
  get lite() {
    if (this.config?.lite === !0) return !0;
    if (this.config?.lite === !1) return !1;
    const t = this.renderRoot instanceof ShadowRoot ? this : this, i = getComputedStyle(t).getPropertyValue("--oblivion-lite").trim();
    return i === "1" || i === "true";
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
Ft([
  Rt({ attribute: !1 })
], _.prototype, "hass");
Ft([
  B()
], _.prototype, "config");
Ft([
  Rt({ type: Boolean, reflect: !0 })
], _.prototype, "preview");
function P(e, t, i) {
  customElements.get(e) || customElements.define(e, t);
  const o = window;
  o.customCards = o.customCards || [], o.customCards.some((s) => s.type === e) || o.customCards.push({
    type: e,
    name: i.name,
    description: i.description,
    preview: !0,
    documentationURL: "https://github.com/lyte/ha-oblivion",
    getEntitySuggestion: i.getEntitySuggestion
  });
}
const N = {
  name: "lite",
  selector: { boolean: {} }
}, z = {
  name: "title",
  selector: { text: {} }
};
function y(e, t, i = !1) {
  return {
    name: e,
    required: i,
    selector: { entity: t ? { domain: t } : {} }
  };
}
function G(e) {
  return !e || e === "unavailable" || e === "unknown";
}
function $(e) {
  if (!e || G(e.state)) return null;
  const t = Number(e.state);
  return Number.isFinite(t) ? t : null;
}
function yt(e, t, i) {
  const o = e?.states[t];
  return o && e?.formatEntityName ? e.formatEntityName(o) : o?.attributes.friendly_name ? String(o.attributes.friendly_name) : t.split(".")[1]?.replace(/_/g, " ") ?? t;
}
function M(e, t, i, o) {
  const s = (o - 90) * Math.PI / 180;
  return [e + i * Math.cos(s), t + i * Math.sin(s)];
}
function I(e, t, i, o, s) {
  const [n, r] = M(e, t, i, o), [c, a] = M(e, t, i, s), l = s - o > 180 ? 1 : 0;
  return `M${n.toFixed(1)},${r.toFixed(1)} A${i},${i} 0 ${l} 1 ${c.toFixed(1)},${a.toFixed(1)}`;
}
function H(e, t, i, o, s = 0) {
  return [e + (i - o) * 1.05, t + (i + o) * 0.5 - s];
}
function Ge(e, t, i) {
  return Math.min(i, Math.max(t, e));
}
function J(e, t = 1) {
  return e === null ? "—" : `${e < 0 ? "−" : ""}${Math.abs(e).toFixed(t)}`;
}
var Je = Object.getOwnPropertyDescriptor, Ve = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Je(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
let kt = class extends _ {
  setConfig(e) {
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []];
    return {
      title: "HOME COMMAND",
      location: "HOME",
      indoor_temp: o.find((s) => s.includes("temp")) ?? "sensor.indoor_temperature",
      outdoor_temp: "sensor.outdoor_temperature",
      solar: o.find((s) => s.includes("solar")) ?? "sensor.solar_power"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
        { name: "location", selector: { text: {} } },
        y("indoor_temp", "sensor"),
        y("outdoor_temp", "sensor"),
        y("solar", "sensor"),
        { name: "lights", selector: { entity: { domain: "light", multiple: !0 } } },
        { name: "alerts", selector: { entity: { multiple: !0 } } },
        N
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
    }).toUpperCase(), s = $(e.indoor_temp ? t?.states[e.indoor_temp] : void 0), n = $(e.outdoor_temp ? t?.states[e.outdoor_temp] : void 0), r = $(e.solar ? t?.states[e.solar] : void 0), c = (e.lights ?? Object.keys(t?.states ?? {}).filter((d) => d.startsWith("light."))).filter(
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
              · <span>${s === null ? "—" : `${J(s)} °C`} inside</span>
              · <span>${n === null ? "—" : `${J(n, 0)} °C`} outside</span>
              · <span style="color:var(--ob-mint);">Solar ${r === null ? "—" : `${r.toFixed(2)} kW`}</span>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
};
kt = Ve([
  S("oblivion-compass-header")
], kt);
P("oblivion-compass-header", kt, {
  name: "Oblivion Compass Header",
  description: "Compass ruler strip with home status readout."
});
const ot = /* @__PURE__ */ new Set();
let ut = 0, nt = typeof document < "u" ? document.hidden : !1, de = typeof window < "u" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function he() {
  if (ut = 0, nt || ot.size === 0) return;
  const e = /* @__PURE__ */ new Date();
  for (const t of ot) t(e);
  ut = requestAnimationFrame(he);
}
function pe() {
  !ut && !nt && ot.size && (ut = requestAnimationFrame(he));
}
typeof document < "u" && (document.addEventListener("visibilitychange", () => {
  nt = document.hidden, nt || pe();
}), window.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener?.("change", (e) => {
  de = e.matches;
}));
function ue(e) {
  return ot.add(e), pe(), e(/* @__PURE__ */ new Date()), () => {
    ot.delete(e);
  };
}
function me(e) {
  return e || de || nt;
}
function _t(e, t) {
  return Number(e.find((i) => i.type === t)?.value ?? 0);
}
function Ke(e, t) {
  const i = new Intl.DateTimeFormat("en-GB", {
    timeZone: t || void 0,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(e), o = _t(i, "hour");
  return {
    hour: o === 24 ? 0 : o,
    minute: _t(i, "minute"),
    second: _t(i, "second")
  };
}
function wt(e, t, i, o) {
  return e.toLocaleTimeString(t, {
    ...o,
    ...i ? { timeZone: i } : {}
  });
}
function qe(e, t, i, o) {
  return e.toLocaleDateString(t, {
    ...o,
    ...i ? { timeZone: i } : {}
  });
}
var Ze = Object.defineProperty, Ye = Object.getOwnPropertyDescriptor, jt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Ye(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Ze(t, i, s), s;
};
let Y = class extends _ {
  constructor() {
    super(...arguments), this.now = /* @__PURE__ */ new Date(), this.forecast = [];
  }
  setConfig(e) {
    if (!e.weather) throw new Error("Set a weather entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    return {
      title: "HUD Clock & Weather",
      weather: [...t ?? [], ...i ?? []].find((s) => s.startsWith("weather.")) ?? "weather.home",
      sun: "sun.sun"
    };
  }
  static getConfigForm() {
    return {
      schema: [z, y("weather", "weather", !0), y("sun", "sun"), N]
    };
  }
  static getEntitySuggestion(e, t) {
    return t.startsWith("weather.") ? { config: { type: "custom:oblivion-hud-clock", weather: t } } : null;
  }
  getGridOptions() {
    return { columns: 6, rows: 6, min_rows: 4, min_columns: 3 };
  }
  connectedCallback() {
    super.connectedCallback(), this.unsubClock = ue((e) => {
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
            (i) => {
              this.forecast = i.forecast ?? [];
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
    const e = this.lite || me(this.lite), t = 100, i = 100, o = Ke(this.now, this.hass?.config?.time_zone), s = o.hour, n = o.minute, r = e ? 0 : o.second, c = (s % 12 + n / 60) * 30, a = (n + r / 60) * 6, l = r * 6, h = [];
    for (let w = 0; w < 60; w++) {
      const k = w * 6;
      if (w % 5 === 0) {
        const [A, T] = M(t, i, 88, k), [D, L] = M(t, i, 80, k);
        h.push(v`<line x1=${A} y1=${T} x2=${D} y2=${L} stroke=${w % 15 === 0 ? "var(--ob-ink-2)" : "var(--ob-ink-3)"} stroke-width=${w % 15 === 0 ? 1.6 : 1.1}></line>`);
      } else {
        const [A, T] = M(t, i, 85, k);
        h.push(v`<circle cx=${A} cy=${T} r="0.85" fill="var(--ob-line-strong)"></circle>`);
      }
    }
    const [u, d] = M(t, i, 44, c), [p, m] = M(t, i, 65, a), [g, b] = M(t, i, 72, l), [O, E] = M(t, i, 16, l + 180);
    return v`
      <svg viewBox="0 0 200 200" width="168" height="168" role="img" aria-label="Analog clock">
        ${h}
        <circle cx="100" cy="100" r="74" fill="none" stroke="var(--ob-line)" stroke-width="0.9"></circle>
        ${e ? "" : v`<circle cx="100" cy="100" r="52" fill="none" stroke="var(--ob-line)" stroke-width="0.7" stroke-dasharray="2 4"></circle>`}
        <path d=${I(t, i, 66, 264, 360)} fill="none" stroke="var(--ob-cyan)" stroke-width="4.5" stroke-opacity="0.32"></path>
        <path d=${I(t, i, 66, 0, 131)} fill="none" stroke="var(--ob-mint)" stroke-width="4.5" stroke-opacity="0.28"></path>
        ${[["12", 0], ["3", 90], ["6", 180], ["9", 270]].map(([w, k]) => {
      const [A, T] = M(t, i, 96, Number(k));
      return v`<text x=${A} y=${T + 3} text-anchor="middle" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="9.5">${w}</text>`;
    })}
        <line x1="100" y1="100" x2=${u} y2=${d} stroke="var(--ob-ink)" stroke-width="2.8" stroke-linecap="round"></line>
        <line x1="100" y1="100" x2=${p} y2=${m} stroke="var(--ob-cyan)" stroke-width="1.9" stroke-linecap="round"></line>
        ${e ? "" : v`<line x1=${O} y1=${E} x2=${g} y2=${b} stroke="var(--ob-alert)" stroke-width="1" stroke-linecap="round"></line>`}
        <circle cx="100" cy="100" r="4.2" fill="var(--ob-panel)" stroke="var(--ob-ink)" stroke-width="1.6"></circle>
      </svg>
    `;
  }
  render() {
    const e = this.config, t = e?.weather ? this.hass?.states[e.weather] : void 0, i = this.hass?.states[e?.sun ?? "sun.sun"], o = t ? Number(t.attributes.temperature) : NaN, s = this.hass?.language ?? "en", n = this.hass?.config?.time_zone, r = wt(this.now, s, n, {
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: this.lite ? void 0 : "short"
    }), c = this.forecast.slice(0, 5);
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
                    <div class="mono" style="font-size:11px;font-weight:600;color:var(--ob-cyan);padding:2px 9px;border:1px solid var(--ob-line-strong);border-radius:2px;background:var(--ob-panel-2);">${r}</div>
                  </div>
                  <div style="flex:1;min-width:140px;">
                    <div class="mono" style="font-size:42px;font-weight:600;line-height:1;">${Number.isFinite(o) ? `${J(o, 0)} °C` : "—"}</div>
                    <div style="font-size:14px;font-weight:600;margin:6px 0;">${String(t.state).replace(/_/g, " ")}</div>
                    <div class="mono muted" style="font-size:10.5px;line-height:1.65;">
                      Wind ${t.attributes.wind_bearing ?? ""} ${t.attributes.wind_speed ?? "—"} ·
                      Pressure ${t.attributes.pressure ?? "—"}<br />
                      Sun ${i?.attributes.next_rising ? wt(new Date(String(i.attributes.next_rising)), s, n, { hour: "2-digit", minute: "2-digit" }) : "—"}
                      –
                      ${i?.attributes.next_setting ? wt(new Date(String(i.attributes.next_setting)), s, n, { hour: "2-digit", minute: "2-digit" }) : "—"}
                    </div>
                  </div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(${Math.max(c.length, 1)},1fr);gap:6px;margin-top:12px;">
                  ${c.map((a) => {
      const l = qe(new Date(a.datetime), s, n, { weekday: "short" }).toUpperCase();
      return f`<div style="text-align:center;border:1px solid var(--ob-line);border-radius:2px;padding:6px 2px;">
                      <div class="mono fine" style="font-size:9px;">${l}</div>
                      <div class="mono" style="font-size:11px;font-weight:600;">${a.temperature ?? "—"}°</div>
                      <div class="mono fine" style="font-size:9.5px;">${a.templow ?? ""}°</div>
                    </div>`;
    })}
                </div>
              `}
        </div>
      </ha-card>
    `;
  }
};
jt([
  B()
], Y.prototype, "now", 2);
jt([
  B()
], Y.prototype, "forecast", 2);
Y = jt([
  S("oblivion-hud-clock")
], Y);
P("oblivion-hud-clock", Y, {
  name: "Oblivion HUD Clock",
  description: "Analog HUD clock with weather and daily forecast.",
  getEntitySuggestion: Y.getEntitySuggestion
});
function Qe(e, t) {
  e.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId: t },
      bubbles: !0,
      composed: !0
    })
  );
}
async function At(e, t, i, o) {
  if (!t) return;
  const s = i ?? { action: "more-info" }, n = s.entity ?? o;
  switch (s.action) {
    case "none":
      return;
    case "toggle":
      n && await t.callService("homeassistant", "toggle", { entity_id: n });
      return;
    case "navigate":
      s.navigation_path && (history.pushState(null, "", s.navigation_path), window.dispatchEvent(new CustomEvent("location-changed")));
      return;
    case "call-service":
    case "perform-action": {
      const r = s.perform_action ?? s.service;
      if (!r) return;
      const [c, a] = r.split(".");
      await t.callService(c, a, {
        ...s.target ?? {},
        ...s.data ?? {},
        ...n ? { entity_id: n } : {}
      });
      return;
    }
    case "more-info":
    default:
      n && Qe(e, n);
  }
}
var Xe = Object.getOwnPropertyDescriptor, ti = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Xe(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
let Ct = class extends _ {
  constructor() {
    super(...arguments), this.onTap = () => {
      const e = this.config, t = e.lights?.[0];
      At(this, this.hass, e.tap_action ?? { action: "toggle", entity: t }, t);
    }, this.onHold = () => {
      const e = this.config;
      At(this, this.hass, e.hold_action ?? { action: "more-info", entity: e.temperature }, e.temperature);
    };
  }
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []];
    return {
      title: "Room",
      lights: o.filter((s) => s.startsWith("light.")).slice(0, 4),
      temperature: o.find((s) => s.includes("temp")) ?? "sensor.indoor_temperature",
      humidity: o.find((s) => s.includes("humid")) ?? "sensor.humidity"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
        { name: "subtitle", selector: { text: {} } },
        { name: "lights", selector: { entity: { domain: "light", multiple: !0 } } },
        y("temperature", "sensor"),
        y("humidity", "sensor"),
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 3, rows: 2, min_columns: 3, min_rows: 2 };
  }
  render() {
    const e = this.config ?? {}, t = (e.lights ?? []).map((l) => this.hass?.states[l]).filter(Boolean), i = t.filter((l) => l?.state === "on"), o = i.length ? Math.round(
      i.reduce((l, h) => l + Number(h?.attributes.brightness ?? 255) / 255 * 100, 0) / i.length
    ) : 0, s = e.temperature ? this.hass?.states[e.temperature] : void 0, n = e.humidity ? this.hass?.states[e.humidity] : void 0, r = $(s), c = $(n), a = e.temperature && G(s?.state) || e.humidity && G(n?.state);
    return f`
      <ha-card>
        <button class="panel" style="width:100%;height:100%;text-align:left;border:0;background:transparent;padding:14px 16px;"
          @click=${this.onTap} @contextmenu=${(l) => {
      l.preventDefault(), this.onHold();
    }}>
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <div>
              <div style="font-size:14px;font-weight:600;">${e.title ?? "Room"}</div>
              <div class="mono fine" style="font-size:9.5px;margin-top:2px;">${e.subtitle ?? `${i.length} of ${t.length} lights`}</div>
            </div>
            <div class="mono" style="display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:2px;border:1px solid ${i.length ? "var(--ob-cyan)" : "var(--ob-line-strong)"};color:${i.length ? "var(--ob-cyan)" : "var(--ob-ink-3)"};background:${i.length ? "var(--ob-cyan-tint)" : "var(--ob-panel-2)"};font-size:10px;font-weight:600;">
              ${i.length ? `${i.length} ON · ${o}%` : "OFF"}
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
Ct = ti([
  S("oblivion-room-tile")
], Ct);
P("oblivion-room-tile", Ct, {
  name: "Oblivion Room Tile",
  description: "Room lights, temperature, humidity, tap and hold actions."
});
var ei = Object.getOwnPropertyDescriptor, ii = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? ei(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
let Ot = class extends _ {
  setConfig(e) {
    if (!e.gauges?.length) throw new Error("Add 1–3 gauges");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []].filter((s) => s.startsWith("sensor."));
    return {
      title: "Pitch-Ladder Gauges",
      gauges: (o.slice(0, 3).length ? o.slice(0, 3) : ["sensor.indoor_temperature"]).map((s) => ({
        entity: s,
        min: 0,
        max: 100
      }))
    };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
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
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 3, min_rows: 4 };
  }
  render() {
    const e = this.config, t = (e.gauges ?? []).slice(0, 3), i = 480, o = 258, s = i / Math.max(t.length, 1);
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Pitch-Ladder Gauges"}</span>
            <span class="note">NORMAL BAND + TARGET</span>
          </div>
          <svg viewBox="0 0 ${i} ${o}" width="100%" role="img" aria-label="Pitch ladder gauges">
            ${t.map((n, r) => this.renderGauge(n, r, s, o))}
          </svg>
        </div>
      </ha-card>
    `;
  }
  renderGauge(e, t, i, o) {
    const s = this.hass?.states[e.entity], n = $(s), r = e.min ?? 0, c = e.max ?? 100, a = i * t + i / 2, l = 40, h = o - 30, u = (w) => h - Ge((w - r) / (c - r || 1), 0, 1) * (h - l), d = Math.min(56, i * 0.36), p = a - d, m = a + d, g = t === 1 ? "var(--ob-mint)" : "var(--ob-cyan)";
    if (!s || G(s.state) || n === null)
      return v`<text x=${a} y="120" text-anchor="middle" fill="var(--ob-silver)" font-family="JetBrains Mono" font-size="11">UNKNOWN</text>`;
    const b = u(n), O = e.alert_high !== void 0 && n >= e.alert_high || e.alert_low !== void 0 && n <= e.alert_low ? "ALERT" : e.normal_min !== void 0 && e.normal_max !== void 0 && n >= e.normal_min && n <= e.normal_max ? t === 1 ? "OPTIMAL" : "NOMINAL" : "STEADY", E = e.unit ?? String(s.attributes.unit_of_measurement ?? "");
    return v`
      <text x=${a} y="15" text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10" font-weight="600">${(e.name ?? e.entity).toUpperCase()}</text>
      <text x=${a} y="28" text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="8.5">${e.alert_high !== void 0 ? `WARN ${e.alert_high}` : e.target !== void 0 ? `TGT ${e.target}${E === "%" ? "%" : E === "°C" ? "°" : ""}` : ""}</text>
      <path d="M${p + 7},${l} H${p} V${h} H${p + 7}" fill="none" stroke="var(--ob-line-strong)"></path>
      <path d="M${m - 7},${l} H${m} V${h} H${m - 7}" fill="none" stroke="var(--ob-line-strong)"></path>
      ${e.normal_min !== void 0 && e.normal_max !== void 0 ? v`<rect x=${p + 2} y=${u(e.normal_max)} width=${m - p - 4} height=${u(e.normal_min) - u(e.normal_max)} fill="var(--ob-cyan-tint)"></rect>` : ""}
      ${Array.from({ length: 11 }, (w, k) => {
      const A = l + k / 10 * (h - l), T = k % 2 === 0, D = T ? 14 : 7;
      return v`<line x1=${p + 4} y1=${A} x2=${p + 4 + D} y2=${A} stroke=${T ? "var(--ob-line-strong)" : "var(--ob-line)"}></line>
          <line x1=${m - 4 - D} y1=${A} x2=${m - 4} y2=${A} stroke=${T ? "var(--ob-line-strong)" : "var(--ob-line)"}></line>`;
    })}
      ${e.target !== void 0 ? v`<line x1=${p + 4} y1=${u(e.target)} x2=${m - 4} y2=${u(e.target)} stroke="var(--ob-mint)" stroke-dasharray="3 2.5"></line>` : ""}
      ${e.alert_high !== void 0 ? v`<line x1=${p + 4} y1=${u(e.alert_high)} x2=${m - 4} y2=${u(e.alert_high)} stroke="var(--ob-alert)" stroke-dasharray="3 2.5"></line>` : ""}
      <line x1=${p - 4} y1=${b} x2=${a - 26} y2=${b} stroke=${g} stroke-width="1.6"></line>
      <line x1=${a + 26} y1=${b} x2=${m + 4} y2=${b} stroke=${g} stroke-width="1.6"></line>
      <rect x=${a - 27} y=${b - 11} width="54" height="22" rx="2" fill="var(--ob-badge)" stroke=${g}></rect>
      <text x=${a} y=${b + 4} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="10.5" font-weight="600">${n}${E === "%" ? "%" : E === "°C" ? "°" : E === "kW" ? "kW" : ""}</text>
      <text x=${a} y=${o - 10} text-anchor="middle" fill=${O === "ALERT" ? "var(--ob-alert)" : g} font-family="JetBrains Mono" font-size="8.5">${O}</text>
    `;
  }
};
Ot = ii([
  S("oblivion-pitch-ladder")
], Ot);
P("oblivion-pitch-ladder", Ot, {
  name: "Oblivion Pitch-Ladder Gauge",
  description: "Vertical cockpit scales with normal band, target, and alert limits."
});
var si = Object.getOwnPropertyDescriptor, oi = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? si(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
let Et = class extends _ {
  static getStubConfig(e, t, i) {
    return {
      triggers: [{ entity: [...t ?? [], ...i ?? []].find((n) => n.startsWith("binary_sensor.") || n.startsWith("cover.")) ?? "binary_sensor.garage_door", state: ["on", "open", "opening"] }],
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
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 12, rows: 1, min_rows: 1, min_columns: 6 };
  }
  active() {
    return (this.config.triggers ?? []).filter((t) => {
      const i = this.hass?.states[t.entity]?.state;
      if (!i) return !1;
      const o = t.state ?? ["on", "open", "unlocked", "unavailable"];
      return (Array.isArray(o) ? o : String(o).split(",").map((n) => n.trim())).includes(i);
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
      (i) => f`<div>
                <span style="font-weight:600;">${i.label ?? yt(this.hass, i.entity)}</span>
                <span class="mono muted" style="font-size:10.5px;margin-left:8px;">${i.detail ?? this.hass?.states[i.entity]?.state}</span>
              </div>`
    )}
          </div>
          <div style="display:flex;gap:8px;">
            ${(e.actions ?? []).map(
      (i) => f`<button @click=${() => At(this, this.hass, i.tap_action)}>${i.label}</button>`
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
Et = oi([
  S("oblivion-alert-strip")
], Et);
P("oblivion-alert-strip", Et, {
  name: "Oblivion Alert Strip",
  description: "Coral alert banner with a calm ALL CLEAR state."
});
var ni = Object.getOwnPropertyDescriptor, ri = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? ni(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
function ai(e, t) {
  const i = e?.states[t.entity];
  if (!i) return "dim";
  if (i.state === "unavailable") return "off";
  if (i.state === "unknown") return "unk";
  const o = $(i);
  return o !== null && t.warn_above !== void 0 && o >= t.warn_above ? "hi" : (t.ok ?? ["on", "home", "online", "ok"]).includes(i.state) || o !== null && o > 0 && i.state !== "off" ? o !== null && o >= 80 ? "hi" : "ok" : ["off", "offline", "problem"].includes(i.state) ? "off" : "ok";
}
let Mt = class extends _ {
  setConfig(e) {
    if (!e.rows?.length) throw new Error("Add at least one device row");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    const s = [...t ?? [], ...i ?? []].filter((n) => n.startsWith("binary_sensor.") || n.startsWith("sensor."))[0] ?? "binary_sensor.gateway";
    return {
      title: "Device Telemetry LED Matrix",
      columns: ["PING", "CPU", "MEM"],
      rows: [{ name: "Node", checks: [{ entity: s }, { entity: s }, { entity: s }] }]
    };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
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
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 6, min_columns: 6, min_rows: 4 };
  }
  render() {
    const e = this.config, t = e.columns ?? ["PING", "CPU", "MEM", "DISK", "NET", "UP"], i = (e.rows ?? []).map((r) => {
      const c = r.checks.map(
        (a) => typeof a == "string" ? { entity: a } : a
      );
      return { ...r, checks: c };
    }), o = { online: 0, offline: 0, unknown: 0, offlineName: "", unknownName: "" }, s = i.map((r) => {
      const c = t.map((l, h) => r.checks[h] ? ai(this.hass, r.checks[h]) : "dim"), a = r.name ?? yt(this.hass, r.checks[0]?.entity ?? "");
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
              ${s.map(
      (r) => f`<div class="mono" style="display:grid;grid-template-columns:140px repeat(${t.length}, 1fr);gap:4px;align-items:center;margin-bottom:6px;">
                  <span style="font-size:10px;color:${r.cells[0] === "off" ? "var(--ob-alert-hi)" : "var(--ob-ink)"};">${r.name}</span>
                  ${r.cells.map((c) => f`<span title=${c} style="height:14px;border-radius:1.5px;background:${n(c)};opacity:${c === "dim" ? 0.35 : 0.85};border:1px solid ${n(c)};"></span>`)}
                </div>`
    )}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:110px;">
              <div style="padding:8px;border:1px solid var(--ob-cyan);background:var(--ob-cyan-tint);border-radius:2px;">
                <div class="mono" style="font-size:8.5px;color:var(--ob-cyan);">ONLINE</div>
                <div class="mono" style="font-size:20px;font-weight:600;">${o.online} / ${i.length}</div>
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
Mt = ri([
  S("oblivion-telemetry-matrix")
], Mt);
P("oblivion-telemetry-matrix", Mt, {
  name: "Oblivion Telemetry Matrix",
  description: "Device health LED matrix with online, offline, and unknown summaries."
});
var li = Object.getOwnPropertyDescriptor, ci = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? li(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
let St = class extends _ {
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []];
    return {
      title: "Energy Flow · Ballistic Arcs",
      solar: o.find((s) => s.includes("solar")) ?? "sensor.solar_power",
      grid: o.find((s) => s.includes("grid")) ?? "sensor.grid_power",
      battery: o.find((s) => s.includes("battery")) ?? "sensor.battery_power",
      home: o.find((s) => s.includes("load") || s.includes("home")) ?? "sensor.home_load"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
        y("solar", "sensor"),
        y("battery", "sensor"),
        y("battery_soc", "sensor"),
        y("grid", "sensor"),
        y("home", "sensor"),
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  render() {
    const e = this.config ?? {}, t = $(e.solar ? this.hass?.states[e.solar] : void 0) ?? 0, i = $(e.battery ? this.hass?.states[e.battery] : void 0) ?? 0, o = $(e.grid ? this.hass?.states[e.grid] : void 0) ?? 0, s = $(e.home ? this.hass?.states[e.home] : void 0) ?? 0, n = $(e.battery_soc ? this.hass?.states[e.battery_soc] : void 0), r = 680, c = 276, a = c - 56, l = [
      { name: "SOLAR", x: 96, val: t, sub: "PV", col: "var(--ob-mint)" },
      { name: "BATTERY", x: r * 0.37, val: Math.abs(i), sub: n === null ? "SoC —" : `${Math.round(n)}% SoC`, col: "var(--ob-cyan)" },
      { name: "GRID", x: r * 0.63, val: Math.abs(o), sub: o >= 0 ? "Import" : "Export", col: "var(--ob-silver)" },
      { name: "HOME", x: r - 96, val: s, sub: "Load", col: "var(--ob-ink)" }
    ], h = Math.max(t, Math.abs(i), Math.abs(o), s, 0.2), u = [
      { s: 0, d: 3, p: Math.max(0, t - Math.max(0, -i)), col: "var(--ob-mint)", lbl: "HOME" },
      { s: 0, d: 1, p: Math.max(0, -i) > 0 ? Math.min(t, Math.max(0, -i)) : 0, col: "var(--ob-mint)", lbl: "CHG" },
      { s: 1, d: 3, p: Math.max(0, i), col: "var(--ob-cyan)", lbl: "HOME" },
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
      const p = l[d.s].x, m = l[d.d].x, g = (p + m) / 2, b = 40 + d.p / h * 120, O = a - b * 1.45, E = a - b * 0.725, w = 1.4 + d.p / h * 2.6;
      return v`
                ${this.lite ? "" : v`<path class="glow" d="M${p},${a} Q${g},${O} ${m},${a}" fill="none" stroke=${d.col} stroke-width=${w + 3.5} stroke-opacity="0.14"></path>`}
                <path d="M${p},${a} Q${g},${O} ${m},${a}" fill="none" stroke=${d.col} stroke-width=${w} stroke-linecap="round"></path>
                <rect x=${g - 48} y=${E - 10} width="96" height="18" rx="2" fill="var(--ob-badge)" stroke=${d.col}></rect>
                <text x=${g} y=${E + 3} text-anchor="middle" fill=${d.col} font-family="JetBrains Mono" font-size="8.8">${d.p.toFixed(2)} kW → ${d.lbl}</text>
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
St = ci([
  S("oblivion-energy-flow")
], St);
P("oblivion-energy-flow", St, {
  name: "Oblivion Energy Flow",
  description: "Ballistic arcs for solar, battery, grid, and home power."
});
var di = Object.defineProperty, hi = Object.getOwnPropertyDescriptor, It = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? hi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && di(t, i, s), s;
};
let rt = class extends _ {
  constructor() {
    super(...arguments), this.series = [], this.error = "";
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Set a history entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    return { title: "Topographic History", entity: [...t ?? [], ...i ?? []].find((s) => s.startsWith("sensor.")) ?? "sensor.home_load" };
  }
  static getConfigForm() {
    return { schema: [z, y("entity", "sensor", !0), N] };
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
    const t = /* @__PURE__ */ new Date(), i = new Date(t.getTime() - 168 * 3600 * 1e3);
    try {
      const s = (await this.hass.callWS({
        type: "history/history_during_period",
        start_time: i.toISOString(),
        end_time: t.toISOString(),
        entity_ids: [e],
        minimal_response: !0,
        no_attributes: !0
      }))[e] ?? [];
      this.series = s.length ? this.bucket(s, i) : this.demoSeries(), this.error = "";
    } catch {
      this.series = this.demoSeries(), this.error = "";
    }
  }
  bucket(e, t) {
    const i = Array.from({ length: 7 }, () => Array(24).fill(0));
    for (const o of e) {
      const s = o.lu ? o.lu * 1e3 : Date.parse(o.last_updated ?? ""), n = Number(o.s ?? o.state);
      if (!Number.isFinite(s) || !Number.isFinite(n)) continue;
      const r = Math.min(6, Math.max(0, Math.floor((s - t.getTime()) / 864e5))), c = new Date(s).getHours();
      i[r][c] = n;
    }
    return i;
  }
  demoSeries() {
    return Array.from(
      { length: 7 },
      (e, t) => Array.from({ length: 24 }, (i, o) => {
        const s = o / 23, n = 0.68 + 0.32 * Math.sin(t * 0.9 + 0.5);
        return Math.exp(-((s - 0.31) ** 2) / 9e-3) * (3.6 * n) + Math.exp(-((s - 0.78) ** 2) / 0.013) * (4.4 * (0.72 + 0.28 * Math.cos(t * 0.6))) + 0.6;
      })
    );
  }
  render() {
    const e = this.config, t = 740, i = 270, o = this.series.length ? this.series : this.demoSeries(), s = Math.max(...o.flat(), 1), n = o.map((c, a) => {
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
          <svg viewBox="0 0 ${t} ${i}" width="100%" role="img" aria-label="Seven day topographic history">
            ${o.map((c, a) => {
      const l = 60 + a * ((i - 96) / 6), h = c.map((p, m) => {
        const g = 58 + m / 23 * (t - 82), b = l - p / s * 36;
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
      return v`<text x=${l} y=${i - 10} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="9">${c}</text>`;
    })}
          </svg>
        </div>
      </ha-card>
    `;
  }
};
It([
  B()
], rt.prototype, "series", 2);
It([
  B()
], rt.prototype, "error", 2);
rt = It([
  S("oblivion-topographic-history")
], rt);
P("oblivion-topographic-history", rt, {
  name: "Oblivion Topographic History",
  description: "Seven-day by 24-hour ridgeline history with peak callouts."
});
var pi = Object.getOwnPropertyDescriptor, ui = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? pi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
let Pt = class extends _ {
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []];
    return {
      title: "Prism Room Overview",
      rooms: [
        { name: "Living", temperature: o.find((s) => s.includes("temp")) ?? "sensor.living_temperature", lights: o.filter((s) => s.startsWith("light.")).slice(0, 2) },
        { name: "Kitchen", temperature: "sensor.kitchen_temperature" }
      ]
    };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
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
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  render() {
    const e = this.config, t = e.rooms ?? [], i = 620, o = 270, s = i * 0.48, n = o * 0.56, r = Math.ceil(Math.sqrt(Math.max(t.length, 1))), c = 70;
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Prism Room Overview"}</span>
            <span class="note">COLUMN HEIGHT = THERMAL / LOAD</span>
          </div>
          <svg viewBox="0 0 ${i} ${o}" width="100%" role="img" aria-label="Isometric room overview">
            ${t.map((a, l) => {
      const h = l % r - (r - 1) / 2, u = Math.floor(l / r) - (Math.ceil(t.length / r) - 1) / 2, d = h * c - c / 2, p = u * c - c / 2, m = d + c * 0.9, g = p + c * 0.9, b = $(a.temperature ? this.hass?.states[a.temperature] : void 0), O = (a.lights ?? []).filter(($t) => this.hass?.states[$t]?.state === "on").length, E = a.alert ? this.hass?.states[a.alert]?.state : void 0, w = E && !["off", "closed", "locked", "unavailable"].includes(E), k = w ? "var(--ob-alert)" : O ? "var(--ob-cyan)" : "var(--ob-silver)", A = 18 + Math.max(0, ((b ?? 18) - 16) * 8) + O * 8, T = [H(s, n, d, p), H(s, n, m, p), H(s, n, m, g), H(s, n, d, g)], D = (d + m) / 2, L = (p + g) / 2, C = 10, ct = [H(s, n, D - C, L - C), H(s, n, D + C, L - C), H(s, n, D + C, L + C), H(s, n, D - C, L + C)], U = [H(s, n, D - C, L - C, A), H(s, n, D + C, L - C, A), H(s, n, D + C, L + C, A), H(s, n, D - C, L + C, A)], V = H(s, n, D, L, A);
      return v`
                <polygon points=${T.map(($t) => $t.join(",")).join(" ")} fill="var(--ob-cyan-tint)" stroke=${k} stroke-opacity="0.7"></polygon>
                <polygon points="${ct[3]} ${ct[2]} ${U[2]} ${U[3]}" fill=${k} fill-opacity="0.22" stroke=${k}></polygon>
                <polygon points="${ct[2]} ${ct[1]} ${U[1]} ${U[2]}" fill=${k} fill-opacity="0.34" stroke=${k}></polygon>
                <polygon points="${U[0]} ${U[1]} ${U[2]} ${U[3]}" fill=${k} fill-opacity="0.55" stroke=${k}></polygon>
                <circle cx=${V[0]} cy=${V[1]} r="2.2" fill="var(--ob-ink)"></circle>
                <text x=${V[0]} y=${V[1] - 10} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="9" font-weight="600">${a.name.toUpperCase()}</text>
                <text x=${V[0]} y=${V[1] + 2} text-anchor="middle" fill=${k} font-family="JetBrains Mono" font-size="8.5">${b === null ? "—" : `${J(b)}°`} · ${w ? "ALERT" : `${O} ON`}</text>
              `;
    })}
          </svg>
        </div>
      </ha-card>
    `;
  }
};
Pt = ui([
  S("oblivion-prism-overview")
], Pt);
P("oblivion-prism-overview", Pt, {
  name: "Oblivion Prism Overview",
  description: "2.5D isometric rooms with extruded columns."
});
var mi = Object.defineProperty, fi = Object.getOwnPropertyDescriptor, fe = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? fi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && mi(t, i, s), s;
};
let mt = class extends _ {
  constructor() {
    super(...arguments), this.sweep = 40;
  }
  setConfig(e) {
    if (!e.entities?.length) throw new Error("Add person or device_tracker entities");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []].filter((s) => s.startsWith("person.") || s.startsWith("device_tracker."));
    return { title: "Orbital Presence Radar", entities: o.slice(0, 4).length ? o.slice(0, 4) : ["person.owner"] };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
        { name: "entities", required: !0, selector: { entity: { multiple: !0, domain: ["person", "device_tracker"] } } },
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  connectedCallback() {
    super.connectedCallback(), ue(() => {
      me(this.lite) || (this.sweep = (this.sweep + 1.6) % 360);
    });
  }
  render() {
    const e = this.config, t = (e.entities ?? []).map((l, h) => {
      const u = this.hass?.states[l], d = u?.state ?? "unknown", p = d === "home", g = p ? 22 : d === "not_home" || d === "away" ? 104 : 70, b = (h * 67 + 20) % 360, O = !u || d === "unavailable" || d === "unknown" ? "var(--ob-silver)" : p ? "var(--ob-mint)" : "var(--ob-cyan)";
      return { id: l, name: yt(this.hass, l).toUpperCase(), state: d, r: g, deg: b, col: O, home: p };
    }), i = t.filter((l) => l.home).length, o = 160, s = 150, [n, r] = M(o, s, 114, this.sweep), [c, a] = M(o, s, 114, this.sweep + 42);
    return f`
      <ha-card>
        <div class="panel">
          <div class="head">
            <span class="title">${e.title ?? "Orbital Presence Radar"}</span>
            <span class="note">GEOFENCE RINGS</span>
          </div>
          <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;">
            <svg viewBox="0 0 320 300" width="100%" role="img" aria-label="Presence radar">
              ${[34, 64, 92, 114].map((l, h) => v`<circle cx=${o} cy=${s} r=${l} fill="none" stroke="var(--ob-line)"></circle>
                <text x=${o + 4} y=${s - l + 10} fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="7.5">${["HOME", "1 KM", "10 KM", "AWAY"][h]}</text>`)}
              ${this.lite ? "" : v`<path d="M${o},${s} L${n},${r} A114,114 0 0 1 ${c},${a} Z" fill="var(--ob-mint)" opacity="0.18"></path>`}
              ${t.map((l) => {
      const [h, u] = M(o, s, l.r, l.deg);
      return v`<circle cx=${h} cy=${u} r="8" fill=${l.col} fill-opacity="0.16" stroke=${l.col}></circle>
                  <circle cx=${h} cy=${u} r="3" fill=${l.col}></circle>
                  <text x=${h + 11} y=${u + 3} fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="8.5">${l.name}</text>`;
    })}
            </svg>
            <div>
              <div style="padding:10px;border:1px solid var(--ob-mint);background:var(--ob-mint-tint);border-radius:2px;margin-bottom:8px;">
                <div class="mono" style="font-size:9px;color:var(--ob-mint);">OCCUPANCY</div>
                <div class="mono" style="font-size:17px;font-weight:600;">${i} HOME · ${t.length - i} AWAY</div>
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
fe([
  B()
], mt.prototype, "sweep", 2);
mt = fe([
  S("oblivion-orbital-radar")
], mt);
P("oblivion-orbital-radar", mt, {
  name: "Oblivion Orbital Radar",
  description: "Presence radar with geofence rings and occupancy summary."
});
var vi = Object.getOwnPropertyDescriptor, gi = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? vi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
let ft = class extends _ {
  setConfig(e) {
    if (!e.entity) throw new Error("Set a climate entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    return { title: "Compass Vernier Thermostat", entity: [...t ?? [], ...i ?? []].find((s) => s.startsWith("climate.")) ?? "climate.home" };
  }
  static getConfigForm() {
    return { schema: [z, y("entity", "climate", !0), y("outdoor", "sensor"), N] };
  }
  static getEntitySuggestion(e, t) {
    return t.startsWith("climate.") ? { config: { type: "custom:oblivion-vernier-thermostat", entity: t } } : null;
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  async bump(e) {
    const t = this.config, i = this.hass?.states[t.entity], o = Number(i?.attributes.temperature);
    !Number.isFinite(o) || !t.entity || await this.hass?.callService("climate", "set_temperature", { entity_id: t.entity, temperature: o + e });
  }
  render() {
    const e = this.config, t = e.entity ? this.hass?.states[e.entity] : void 0;
    if (!t || G(t.state))
      return f`<ha-card><div class="panel"><div class="unavailable">CLIMATE UNAVAILABLE</div></div></ha-card>`;
    const i = e.min ?? 14, o = e.max ?? 26, s = Number(t.attributes.current_temperature), n = Number(t.attributes.temperature), r = $(e.outdoor ? this.hass?.states[e.outdoor] : void 0), c = String(t.attributes.hvac_action ?? t.state).toUpperCase(), a = (u) => -135 + (u - i) / (o - i) * 270, l = 160, h = 150;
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
      const p = -135 + d / 48 * 270, m = d % 4 === 0, [g, b] = M(l, h, 114, p), [O, E] = M(l, h, m ? 101 : 107, p);
      return v`<line x1=${g} y1=${b} x2=${O} y2=${E} stroke=${m ? "var(--ob-ink-2)" : "var(--ob-line-strong)"}></line>`;
    })}
              <path d=${I(l, h, 88, -135, 135)} fill="none" stroke="var(--ob-line)" stroke-width="6"></path>
              ${Number.isFinite(s) ? v`<path d=${I(l, h, 88, -135, a(s))} fill="none" stroke="var(--ob-cyan)" stroke-width="6" stroke-opacity="0.45"></path>` : ""}
              ${Number.isFinite(s) && Number.isFinite(n) ? v`<path d=${I(l, h, 88, Math.min(a(s), a(n)), Math.max(a(s), a(n)))} fill="none" stroke="var(--ob-alert)" stroke-width="6"></path>` : ""}
              <text x=${l} y=${h - 18} text-anchor="middle" fill="var(--ob-alert)" font-family="JetBrains Mono" font-size="10">${c}</text>
              <text x=${l} y=${h + 16} text-anchor="middle" fill="var(--ob-ink)" font-family="Space Grotesk" font-size="36" font-weight="600">${Number.isFinite(s) ? `${J(s)}°` : "—"}</text>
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
ft = gi([
  S("oblivion-vernier-thermostat")
], ft);
P("oblivion-vernier-thermostat", ft, {
  name: "Oblivion Vernier Thermostat",
  description: "270 degree climate dial with setpoint control.",
  getEntitySuggestion: ft.getEntitySuggestion
});
var bi = Object.defineProperty, yi = Object.getOwnPropertyDescriptor, ve = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? yi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && bi(t, i, s), s;
};
let vt = class extends _ {
  constructor() {
    super(...arguments), this.tick = Date.now();
  }
  setConfig(e) {
    if (!e.entity) throw new Error("Set a camera entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    return { title: "Tactical Camera Reticle", entity: [...t ?? [], ...i ?? []].find((s) => s.startsWith("camera.")) ?? "camera.driveway" };
  }
  static getConfigForm() {
    return { schema: [z, y("entity", "camera", !0), y("motion", "binary_sensor"), N] };
  }
  getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 4 };
  }
  connectedCallback() {
    super.connectedCallback(), this.lite || window.setInterval(() => this.tick = Date.now(), 5e3);
  }
  render() {
    const e = this.config, t = e.entity ? this.hass?.states[e.entity] : void 0, i = e.motion ? this.hass?.states[e.motion]?.state === "on" : !1, o = t?.attributes.access_token ? `&token=${t.attributes.access_token}` : "", s = e.entity ? `/api/camera_proxy/${e.entity}?t=${this.tick}${o}` : "";
    return f`
      <ha-card>
        <div class="panel" style="padding:10px;">
          <div class="head">
            <span class="title">${e.title ?? "Tactical Camera Reticle"}</span>
            <span class="note">${t?.state ?? "UNAVAILABLE"}</span>
          </div>
          <div style="position:relative;background:#04080D;border:1px solid var(--ob-line-strong);min-height:220px;">
            ${t ? f`<img src=${s} alt=${e.title ?? "Camera"} style="width:100%;height:240px;object-fit:cover;display:block;background:#04080D;filter:${this.lite ? "none" : "saturate(0.7) contrast(1.05)"};"
                  @error=${(n) => {
      n.target.style.display = "none";
    }} />
                <div class="mono fine" style="position:absolute;left:16px;top:16px;font-size:10px;">CAM · ${e.entity}</div>` : f`<div class="unavailable">CAMERA UNAVAILABLE</div>`}
            <svg viewBox="0 0 700 310" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
              <path d="M36,50 V32 H54 M664,50 V32 H646 M36,260 V278 H54 M664,260 V278 H646" fill="none" stroke="var(--ob-cyan)" stroke-width="1.6"></path>
              <circle cx="350" cy="155" r="36" fill="none" stroke="var(--ob-cyan)" stroke-dasharray="4 4" opacity="0.65"></circle>
              <path d="M302,155 H324 M376,155 H398 M350,107 V129 M350,181 V203" stroke="var(--ob-cyan)" opacity="0.7"></path>
              ${i ? f`<rect x="448" y="132" width="112" height="96" fill="rgba(242,84,53,0.08)" stroke="var(--ob-alert)" stroke-dasharray="5 3"></rect>
                    <rect x="448" y="114" width="112" height="18" fill="var(--ob-alert)"></rect>
                    <text x="454" y="126" fill="#05090E" font-family="JetBrains Mono" font-size="9" font-weight="700">MOTION</text>` : ""}
            </svg>
          </div>
          <div class="mono muted" style="display:flex;justify-content:space-between;margin-top:8px;font-size:9px;">
            <span>${e.entity}</span>
            <span style="color:${i ? "var(--ob-alert)" : "var(--ob-mint)"};">${i ? "MOTION DETECTED" : "CLEAR"}</span>
          </div>
        </div>
      </ha-card>
    `;
  }
};
ve([
  B()
], vt.prototype, "tick", 2);
vt = ve([
  S("oblivion-camera-reticle")
], vt);
P("oblivion-camera-reticle", vt, {
  name: "Oblivion Camera Reticle",
  description: "Camera feed with L-brackets, reticle, and optional motion box."
});
var $i = Object.getOwnPropertyDescriptor, xi = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? $i(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
function se(e) {
  const t = Math.max(0, Math.floor(e));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
let Nt = class extends _ {
  setConfig(e) {
    if (!e.entity) throw new Error("Set a media_player entity");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    return { title: "Concentric Orbital Media", entity: [...t ?? [], ...i ?? []].find((s) => s.startsWith("media_player.")) ?? "media_player.living_room" };
  }
  static getConfigForm() {
    return { schema: [z, y("entity", "media_player", !0), N] };
  }
  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 6, min_rows: 3 };
  }
  async svc(e, t = {}) {
    const i = this.config.entity;
    i && await this.hass?.callService("media_player", e, { entity_id: i, ...t });
  }
  render() {
    const e = this.config, t = e.entity ? this.hass?.states[e.entity] : void 0;
    if (!t || G(t.state))
      return f`<ha-card><div class="panel"><div class="unavailable">MEDIA UNAVAILABLE</div></div></ha-card>`;
    const i = Number(t.attributes.media_duration ?? 0), o = Number(t.attributes.media_position ?? 0), s = Number(t.attributes.volume_level ?? 0), n = i ? o / i * 360 : 0, r = t.state === "playing", c = 120, a = 120;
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
              <path d=${I(c, a, 82, 0, Math.max(s * 360, 1))} fill="none" stroke="var(--ob-mint)" stroke-width="2.2"></path>
              <text x=${c} y=${a} text-anchor="middle" fill="var(--ob-ink)" font-family="JetBrains Mono" font-size="16">${se(o)}</text>
              <text x=${c} y=${a + 16} text-anchor="middle" fill="var(--ob-ink-3)" font-family="JetBrains Mono" font-size="9">/ ${se(i)}</text>
            </svg>
            <div>
              <div class="mono" style="color:var(--ob-cyan);font-size:9px;letter-spacing:0.1em;">${t.attributes.friendly_name ?? e.entity}</div>
              <div style="font-size:22px;font-weight:600;margin:6px 0;">${t.attributes.media_title ?? "Idle"}</div>
              <div class="mono muted">${t.attributes.media_artist ?? ""}</div>
              <div style="display:flex;align-items:flex-end;gap:3px;height:48px;margin:12px 0;">
                ${Array.from({ length: 28 }, (l, h) => {
      const u = 6 + 18 * Math.abs(Math.sin(h * 0.42 + o / 30));
      return f`<span style="width:4px;height:${u}px;background:${h / 28 < o / (i || 1) ? "var(--ob-cyan)" : "var(--ob-line-strong)"};"></span>`;
    })}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button @click=${() => this.svc("media_previous_track")}>PREV</button>
                <button @click=${() => this.svc("media_play_pause")}>${r ? "PAUSE" : "PLAY"}</button>
                <button @click=${() => this.svc("media_next_track")}>NEXT</button>
                <button @click=${() => this.svc("volume_set", { volume_level: Math.min(1, s + 0.05) })}>VOL ${Math.round(s * 100)}%</button>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }
};
Nt = xi([
  S("oblivion-orbital-media")
], Nt);
P("oblivion-orbital-media", Nt, {
  name: "Oblivion Orbital Media",
  description: "Media player with nested progress and volume rings."
});
var _i = Object.getOwnPropertyDescriptor, wi = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? _i(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = r(s) || s);
  return s;
};
function ki(e) {
  return !e || e === "unavailable" || e === "unknown" ? "offline" : ["on", "open", "unlocked", "opening", "unlocking"].includes(e) ? "open" : "sealed";
}
let Dt = class extends _ {
  setConfig(e) {
    if (!e.entities?.length) throw new Error("Add door, window, or lock entities");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []].filter(
      (s) => ["binary_sensor.", "lock.", "cover."].some((n) => s.startsWith(n))
    );
    return { title: "Perimeter Door & Lock Bitmask", entities: o.slice(0, 8).length ? o.slice(0, 8) : ["lock.front_door"] };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
        { name: "entities", required: !0, selector: { entity: { multiple: !0, domain: ["binary_sensor", "lock", "cover"] } } },
        N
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
      const i = this.hass?.states[t], o = ki(i?.state), s = o === "open" ? "var(--ob-alert)" : o === "offline" ? "var(--ob-silver)" : "var(--ob-cyan)", n = o === "sealed" ? 10 : o === "open" ? 6 : 3;
      return f`<div style="display:grid;grid-template-columns:140px 1fr 90px;gap:8px;align-items:center;padding:6px 8px;margin-bottom:6px;border:1px solid ${o === "open" ? s : "var(--ob-line)"};background:${o === "open" ? "var(--ob-alert-tint)" : "var(--ob-panel-2)"};border-radius:2px;">
              <span class="mono" style="font-size:10.5px;font-weight:600;border-left:6px solid ${s};padding-left:8px;">${yt(this.hass, t).toUpperCase()}</span>
              <span style="display:flex;gap:3px;">${Array.from({ length: 12 }, (r, c) => f`<span style="width:12px;height:11px;border-radius:1px;background:${c < n ? s : "var(--ob-cell-off, var(--ob-line))"};opacity:${c < n ? 0.8 : 1};"></span>`)}</span>
              <span class="mono" style="text-align:right;color:${s};font-size:10px;font-weight:600;">${(i?.state ?? "unknown").toUpperCase()}</span>
            </div>`;
    })}
        </div>
      </ha-card>
    `;
  }
};
Dt = wi([
  S("oblivion-perimeter-bitmask")
], Dt);
P("oblivion-perimeter-bitmask", Dt, {
  name: "Oblivion Perimeter Bitmask",
  description: "Doors, windows, and locks as sealed, open, or offline rows."
});
var Ai = Object.defineProperty, Ci = Object.getOwnPropertyDescriptor, Wt = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Ci(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Ai(t, i, s), s;
};
let at = class extends _ {
  constructor() {
    super(...arguments), this.downHist = [], this.upHist = [];
  }
  setConfig(e) {
    if (!e.download || !e.upload) throw new Error("Set download and upload sensors");
    super.setConfig(e);
  }
  static getStubConfig(e, t, i) {
    const o = [...t ?? [], ...i ?? []];
    return {
      title: "Network Throughput Sonar",
      download: o.find((s) => s.includes("download")) ?? "sensor.download_speed",
      upload: o.find((s) => s.includes("upload")) ?? "sensor.upload_speed"
    };
  }
  static getConfigForm() {
    return {
      schema: [
        z,
        y("download", "sensor", !0),
        y("upload", "sensor", !0),
        y("ping", "sensor"),
        y("blocked", "sensor"),
        N
      ]
    };
  }
  getGridOptions() {
    return { columns: 6, rows: 4, min_columns: 6, min_rows: 3 };
  }
  updated(e) {
    if (super.updated(e), !e.has("hass") && !e.has("config")) return;
    const t = this.config, i = $(t?.download ? this.hass?.states[t.download] : void 0), o = $(t?.upload ? this.hass?.states[t.upload] : void 0);
    i !== null && this.downHist[this.downHist.length - 1] !== i && (this.downHist = [...this.downHist.slice(-47), i]), o !== null && this.upHist[this.upHist.length - 1] !== o && (this.upHist = [...this.upHist.slice(-47), o]);
  }
  render() {
    const e = this.config, t = $(e.download ? this.hass?.states[e.download] : void 0), i = $(e.upload ? this.hass?.states[e.upload] : void 0), o = $(e.ping ? this.hass?.states[e.ping] : void 0), s = $(e.blocked ? this.hass?.states[e.blocked] : void 0), n = 700, r = 280, c = 140, a = this.downHist.length > 2 ? this.downHist : Array.from({ length: 48 }, (p, m) => (t ?? 40) * (0.55 + 0.45 * Math.abs(Math.sin(m * 0.24 + 0.5))) + (m > 24 && m < 32 ? 40 : 0)), l = this.upHist.length > 2 ? this.upHist : Array.from({ length: 48 }, (p, m) => (i ?? 18) * (0.5 + 0.5 * Math.abs(Math.cos(m * 0.29)))), h = Math.max(...a, ...l, 1), u = Math.max(...a), d = a.indexOf(u);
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
            <text x="48" y=${r - 16} fill="var(--ob-mint)" font-family="JetBrains Mono" font-size="9">▼ UPLINK · ${i === null ? "—" : `${i.toFixed(0)}`}</text>
            <text x=${n - 28} y=${r - 16} text-anchor="end" fill="var(--ob-ink-2)" font-family="JetBrains Mono" font-size="9">
              ${o === null ? "" : `PING ${o.toFixed(0)} ms`} ${s === null ? "" : ` · BLOCKED ${s}`}
            </text>
            ${this.lite ? "" : v`<text x=${44 + d / Math.max(a.length - 1, 1) * (n - 68)} y="48" text-anchor="middle" fill="var(--ob-cyan)" font-family="JetBrains Mono" font-size="9">PEAK DL · ${u.toFixed(0)}</text>`}
          </svg>
        </div>
      </ha-card>
    `;
  }
};
Wt([
  B()
], at.prototype, "downHist", 2);
Wt([
  B()
], at.prototype, "upHist", 2);
at = Wt([
  S("oblivion-throughput-sonar")
], at);
P("oblivion-throughput-sonar", at, {
  name: "Oblivion Throughput Sonar",
  description: "Download and upload sonar around a zero horizon."
});
be();
console.info(
  "%c OBLIVION %c ha-oblivion cards · futuristicvlad ",
  "background:#4FD1E8;color:#05090E;font-weight:700;",
  "background:#0A111A;color:#EAF3FA;"
);
