"use node";
var Ye = Object.defineProperty;
var n = (e, t) => Ye(e, "name", { value: t, configurable: !0 });

// node_modules/convex/dist/esm/values/base64.js
var v = [], w = [], Ke = Uint8Array, ie = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (A = 0, ge = ie.length; A < ge; ++A)
  v[A] = ie[A], w[ie.charCodeAt(A)] = A;
var A, ge;
w[45] = 62;
w[95] = 63;
function Ze(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var r = e.indexOf("=");
  r === -1 && (r = t);
  var o = r === t ? 0 : 4 - r % 4;
  return [r, o];
}
n(Ze, "getLens");
function et(e, t, r) {
  return (t + r) * 3 / 4 - r;
}
n(et, "_byteLength");
function S(e) {
  var t, r = Ze(e), o = r[0], i = r[1], c = new Ke(et(e, o, i)), a = 0, p = i > 0 ? o - 4 : o, d;
  for (d = 0; d < p; d += 4)
    t = w[e.charCodeAt(d)] << 18 | w[e.charCodeAt(d + 1)] << 12 | w[e.charCodeAt(d + 2)] << 6 | w[e.charCodeAt(d + 3)], c[a++] = t >> 16 & 255, c[a++] = t >> 8 & 255, c[a++] = t & 255;
  return i === 2 && (t = w[e.charCodeAt(d)] << 2 | w[e.charCodeAt(d + 1)] >> 4, c[a++] = t & 255), i === 1 && (t = w[e.charCodeAt(d)] << 10 | w[e.charCodeAt(d + 1)] << 4 | w[e.charCodeAt(d + 2)] >> 2, c[a++] = t >> 8 & 255, c[a++] = t & 255), c;
}
n(S, "toByteArray");
function tt(e) {
  return v[e >> 18 & 63] + v[e >> 12 & 63] + v[e >> 6 & 63] + v[e & 63];
}
n(tt, "tripletToBase64");
function rt(e, t, r) {
  for (var o, i = [], c = t; c < r; c += 3)
    o = (e[c] << 16 & 16711680) + (e[c + 1] << 8 & 65280) + (e[c + 2] & 255), i.push(tt(o));
  return i.join("");
}
n(rt, "encodeChunk");
function T(e) {
  for (var t, r = e.length, o = r % 3, i = [], c = 16383, a = 0, p = r - o; a < p; a += c)
    i.push(
      rt(
        e,
        a,
        a + c > p ? p : a + c
      )
    );
  return o === 1 ? (t = e[r - 1], i.push(v[t >> 2] + v[t << 4 & 63] + "==")) : o === 2 && (t = (e[r - 2] << 8) + e[r - 1], i.push(
    v[t >> 10] + v[t >> 4 & 63] + v[t << 2 & 63] + "="
  )), i.join("");
}
n(T, "fromByteArray");

// node_modules/convex/dist/esm/common/index.js
function O(e) {
  if (e === void 0)
    return {};
  if (!U(e))
    throw new Error(
      `The arguments to a Convex function must be an object. Received: ${e}`
    );
  return e;
}
n(O, "parseArgs");
function U(e) {
  let t = typeof e == "object", r = Object.getPrototypeOf(e), o = r === null || r === Object.prototype || // Objects generated from other contexts (e.g. across Node.js `vm` modules) will not satisfy the previous
  // conditions but are still simple objects.
  r?.constructor?.name === "Object";
  return t && o;
}
n(U, "isSimpleObject");

// node_modules/convex/dist/esm/values/value.js
var Ee = !0, $ = BigInt("-9223372036854775808"), V = BigInt("9223372036854775807"), ue = BigInt("0"), nt = BigInt("8"), ot = BigInt("256"), ae = "This commit timestamp is unresolved: its value is assigned when the mutation commits. Read the document after the mutation completes to get its value.", I = class {
  static {
    n(this, "CommitTsPlaceholder");
  }
  [Symbol.toPrimitive](t) {
    if (t === "string")
      return this.toString();
    throw new Error(ae);
  }
  valueOf() {
    throw new Error(ae);
  }
  toJSON() {
    throw new Error(ae);
  }
  toString() {
    return "[unresolved commit timestamp]";
  }
}, Ae = new I();
function Se(e) {
  return Number.isNaN(e) || !Number.isFinite(e) || Object.is(e, -0);
}
n(Se, "isSpecial");
function st(e) {
  e < ue && (e -= $ + $);
  let t = e.toString(16);
  t.length % 2 === 1 && (t = "0" + t);
  let r = new Uint8Array(new ArrayBuffer(8)), o = 0;
  for (let i of t.match(/.{2}/g).reverse())
    r.set([parseInt(i, 16)], o++), e >>= nt;
  return T(r);
}
n(st, "slowBigIntToBase64");
function it(e) {
  let t = S(e);
  if (t.byteLength !== 8)
    throw new Error(
      `Received ${t.byteLength} bytes, expected 8 for $integer`
    );
  let r = ue, o = ue;
  for (let i of t)
    r += BigInt(i) * ot ** o, o++;
  return r > V && (r += $ + $), r;
}
n(it, "slowBase64ToBigInt");
function at(e) {
  if (e < $ || V < e)
    throw new Error(
      `BigInt ${e} does not fit into a 64-bit signed integer.`
    );
  let t = new ArrayBuffer(8);
  return new DataView(t).setBigInt64(0, e, !0), T(new Uint8Array(t));
}
n(at, "modernBigIntToBase64");
function ct(e) {
  let t = S(e);
  if (t.byteLength !== 8)
    throw new Error(
      `Received ${t.byteLength} bytes, expected 8 for $integer`
    );
  return new DataView(t.buffer).getBigInt64(0, !0);
}
n(ct, "modernBase64ToBigInt");
var ut = DataView.prototype.setBigInt64 ? at : st, lt = DataView.prototype.getBigInt64 ? ct : it, be = 1024;
function le(e) {
  if (e.length > be)
    throw new Error(
      `Field name ${e} exceeds maximum field name length ${be}.`
    );
  if (e.startsWith("$"))
    throw new Error(`Field name ${e} starts with a '$', which is reserved.`);
  for (let t = 0; t < e.length; t += 1) {
    let r = e.charCodeAt(t);
    if (r < 32 || r >= 127)
      throw new Error(
        `Field name ${e} has invalid character '${e[t]}': Field names can only contain non-control ASCII characters`
      );
  }
}
n(le, "validateObjectField");
function m(e) {
  if (e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string")
    return e;
  if (Array.isArray(e))
    return e.map((o) => m(o));
  if (typeof e != "object")
    throw new Error(`Unexpected type of ${e}`);
  let t = Object.entries(e);
  if (t.length === 1) {
    let o = t[0][0];
    if (o === "$bytes") {
      if (typeof e.$bytes != "string")
        throw new Error(`Malformed $bytes field on ${e}`);
      return S(e.$bytes).buffer;
    }
    if (o === "$integer") {
      if (typeof e.$integer != "string")
        throw new Error(`Malformed $integer field on ${e}`);
      return lt(e.$integer);
    }
    if (o === "$float") {
      if (typeof e.$float != "string")
        throw new Error(`Malformed $float field on ${e}`);
      let i = S(e.$float);
      if (i.byteLength !== 8)
        throw new Error(
          `Received ${i.byteLength} bytes, expected 8 for $float`
        );
      let a = new DataView(i.buffer).getFloat64(0, Ee);
      if (!Se(a))
        throw new Error(`Float ${a} should be encoded as a number`);
      return a;
    }
    if (o === "$commitTs") {
      if (e.$commitTs !== null)
        throw new Error(`Malformed $commitTs field on ${e}`);
      return Ae;
    }
    if (o === "$set")
      throw new Error(
        "Received a Set which is no longer supported as a Convex type."
      );
    if (o === "$map")
      throw new Error(
        "Received a Map which is no longer supported as a Convex type."
      );
  }
  let r = {};
  for (let [o, i] of Object.entries(e))
    le(o), r[o] = m(i);
  return r;
}
n(m, "jsonToConvex");
var ve = 16384;
function _(e) {
  let t = JSON.stringify(e, (r, o) => o === void 0 ? "undefined" : typeof o == "function" ? "[Function]" : typeof o == "symbol" ? String(o) : typeof o == "bigint" ? `${o.toString()}n` : o);
  if (t.length > ve) {
    let r = "[...truncated]", o = ve - r.length, i = t.codePointAt(o - 1);
    return i !== void 0 && i > 65535 && (o -= 1), t.substring(0, o) + r;
  }
  return t;
}
n(_, "stringifyValueForError");
function k(e, t, r, o) {
  if (e === void 0) {
    let a = r && ` (present at path ${r} in original object ${_(
      t
    )})`;
    throw new Error(
      `undefined is not a valid Convex value${a}. To learn about Convex's supported types, see https://docs.convex.dev/using/types.`
    );
  }
  if (e === null)
    return e;
  if (typeof e == "bigint") {
    if (e < $ || V < e)
      throw new Error(
        `BigInt ${e} does not fit into a 64-bit signed integer.`
      );
    return { $integer: ut(e) };
  }
  if (typeof e == "number")
    if (Se(e)) {
      let a = new ArrayBuffer(8);
      return new DataView(a).setFloat64(0, e, Ee), { $float: T(new Uint8Array(a)) };
    } else
      return e;
  if (typeof e == "boolean" || typeof e == "string")
    return e;
  if (e instanceof ArrayBuffer)
    return { $bytes: T(new Uint8Array(e)) };
  if (e instanceof I)
    return { $commitTs: null };
  if (Array.isArray(e))
    return e.map(
      (a, p) => k(a, t, r + `[${p}]`, !1)
    );
  if (e instanceof Set)
    throw new Error(
      ce(r, "Set", [...e], t)
    );
  if (e instanceof Map)
    throw new Error(
      ce(r, "Map", [...e], t)
    );
  if (!U(e)) {
    let a = e?.constructor?.name, p = a ? `${a} ` : "";
    throw new Error(
      ce(r, p, e, t)
    );
  }
  let i = {}, c = Object.entries(e);
  c.sort(([a, p], [d, we]) => a === d ? 0 : a < d ? -1 : 1);
  for (let [a, p] of c)
    p !== void 0 ? (le(a), i[a] = k(p, t, r + `.${a}`, !1)) : o && (le(a), i[a] = Te(
      p,
      t,
      r + `.${a}`
    ));
  return i;
}
n(k, "convexToJsonInternal");
function ce(e, t, r, o) {
  return e ? `${t}${_(
    r
  )} is not a supported Convex type (present at path ${e} in original object ${_(
    o
  )}). To learn about Convex's supported types, see https://docs.convex.dev/using/types.` : `${t}${_(
    r
  )} is not a supported Convex type.`;
}
n(ce, "errorMessageForUnsupportedType");
function Te(e, t, r) {
  if (e === void 0)
    return { $undefined: null };
  if (t === void 0)
    throw new Error(
      `Programming error. Current value is ${_(
        e
      )} but original value is undefined`
    );
  return k(e, t, r, !1);
}
n(Te, "convexOrUndefinedToJsonInternal");
function y(e) {
  return k(e, e, "", !1);
}
n(y, "convexToJson");
function F(e) {
  return Te(e, e, "");
}
n(F, "convexOrUndefinedToJson");

// node_modules/convex/dist/esm/values/validators.js
var ft = Object.defineProperty, pt = /* @__PURE__ */ n((e, t, r) => t in e ? ft(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, "__defNormalProp"), u = /* @__PURE__ */ n((e, t, r) => pt(e, typeof t != "symbol" ? t + "" : t, r), "__publicField"), dt = "https://docs.convex.dev/error#undefined-validator";
function R(e, t) {
  let r = t !== void 0 ? ` for field "${t}"` : "";
  throw new Error(
    `A validator is undefined${r} in ${e}. This is often caused by circular imports. See ${dt} for details.`
  );
}
n(R, "throwUndefinedValidatorError");
var h = class {
  static {
    n(this, "BaseValidator");
  }
  constructor({ isOptional: t }) {
    u(this, "type"), u(this, "fieldPaths"), u(this, "isOptional"), u(this, "isConvexValidator"), this.isOptional = t, this.isConvexValidator = !0;
  }
}, J = class e extends h {
  static {
    n(this, "VId");
  }
  /**
   * Usually you'd use `v.id(tableName)` instead.
   */
  constructor({
    isOptional: t,
    tableName: r
  }) {
    if (super({ isOptional: t }), u(this, "tableName"), u(this, "kind", "id"), typeof r != "string")
      throw new Error("v.id(tableName) requires a string");
    this.tableName = r;
  }
  /** @internal */
  get json() {
    return { type: "id", tableName: this.tableName };
  }
  /** Allow this field to be validated as absent. */
  optional() {
    return new e({
      isOptional: "optional",
      tableName: this.tableName
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, M = class e extends h {
  static {
    n(this, "VFloat64");
  }
  constructor() {
    super(...arguments), u(this, "kind", "float64");
  }
  /** @internal */
  get json() {
    return { type: "number" };
  }
  /** Allow this field to be validated as absent. */
  optional() {
    return new e({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, q = class e extends h {
  static {
    n(this, "VInt64");
  }
  constructor() {
    super(...arguments), u(this, "kind", "int64");
  }
  /** @internal */
  get json() {
    return { type: "bigint" };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({ isOptional: "optional" });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, L = class e extends h {
  static {
    n(this, "VCommitTs");
  }
  constructor() {
    super(...arguments), u(this, "kind", "commitTs");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, D = class e extends h {
  static {
    n(this, "VFunction");
  }
  constructor({
    isOptional: t,
    fnType: r,
    args: o,
    returns: i
  }) {
    super({ isOptional: t }), u(this, "kind", "function"), u(this, "fnType"), u(this, "args"), u(this, "returns"), this.fnType = r, this.args = o, this.returns = i;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      ...this.fnType === void 0 ? {} : { fnType: this.fnType },
      ...this.args === void 0 ? {} : { args: this.args.json },
      ...this.returns === void 0 ? {} : { returns: this.returns.json }
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional",
      fnType: this.fnType,
      args: this.args,
      returns: this.returns
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, H = class e extends h {
  static {
    n(this, "VBoolean");
  }
  constructor() {
    super(...arguments), u(this, "kind", "boolean");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, Q = class e extends h {
  static {
    n(this, "VBytes");
  }
  constructor() {
    super(...arguments), u(this, "kind", "bytes");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({ isOptional: "optional" });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, z = class e extends h {
  static {
    n(this, "VString");
  }
  constructor() {
    super(...arguments), u(this, "kind", "string");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, G = class e extends h {
  static {
    n(this, "VNull");
  }
  constructor() {
    super(...arguments), u(this, "kind", "null");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({ isOptional: "optional" });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, W = class e extends h {
  static {
    n(this, "VAny");
  }
  constructor() {
    super(...arguments), u(this, "kind", "any");
  }
  /** @internal */
  get json() {
    return {
      type: this.kind
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, X = class e extends h {
  static {
    n(this, "VObject");
  }
  /**
   * Usually you'd use `v.object({ ... })` instead.
   */
  constructor({
    isOptional: t,
    fields: r
  }) {
    super({ isOptional: t }), u(this, "fields"), u(this, "kind", "object"), globalThis.Object.entries(r).forEach(([o, i]) => {
      if (i === void 0 && R("v.object()", o), !i.isConvexValidator)
        throw new Error("v.object() entries must be validators");
    }), this.fields = r;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      value: globalThis.Object.fromEntries(
        globalThis.Object.entries(this.fields).map(([t, r]) => [
          t,
          {
            fieldType: r.json,
            optional: r.isOptional === "optional"
          }
        ])
      )
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional",
      fields: this.fields
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
  /**
   * Create a new VObject with the specified fields omitted.
   * @param fields The field names to omit from this VObject.
   */
  omit(...t) {
    let r = { ...this.fields };
    for (let o of t)
      delete r[o];
    return new e({
      isOptional: this.isOptional,
      fields: r
    });
  }
  /**
   * Create a new VObject with only the specified fields.
   * @param fields The field names to pick from this VObject.
   */
  pick(...t) {
    let r = {};
    for (let o of t)
      r[o] = this.fields[o];
    return new e({
      isOptional: this.isOptional,
      fields: r
    });
  }
  /**
   * Create a new VObject with all fields marked as optional.
   */
  partial() {
    let t = {};
    for (let [r, o] of globalThis.Object.entries(this.fields))
      t[r] = o.asOptional();
    return new e({
      isOptional: this.isOptional,
      fields: t
    });
  }
  /**
   * Create a new VObject with additional fields merged in.
   * @param fields An object with additional validators to merge into this VObject.
   */
  extend(t) {
    return new e({
      isOptional: this.isOptional,
      fields: { ...this.fields, ...t }
    });
  }
}, Y = class e extends h {
  static {
    n(this, "VLiteral");
  }
  /**
   * Usually you'd use `v.literal(value)` instead.
   */
  constructor({ isOptional: t, value: r }) {
    if (super({ isOptional: t }), u(this, "value"), u(this, "kind", "literal"), typeof r != "string" && typeof r != "boolean" && typeof r != "number" && typeof r != "bigint")
      throw new Error("v.literal(value) must be a string, number, or boolean");
    this.value = r;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      value: y(this.value)
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional",
      value: this.value
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, K = class e extends h {
  static {
    n(this, "VArray");
  }
  /**
   * Usually you'd use `v.array(element)` instead.
   */
  constructor({
    isOptional: t,
    element: r
  }) {
    super({ isOptional: t }), u(this, "element"), u(this, "kind", "array"), r === void 0 && R("v.array()"), this.element = r;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      value: this.element.json
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional",
      element: this.element
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, Z = class e extends h {
  static {
    n(this, "VRecord");
  }
  /**
   * Usually you'd use `v.record(key, value)` instead.
   */
  constructor({
    isOptional: t,
    key: r,
    value: o
  }) {
    if (super({ isOptional: t }), u(this, "key"), u(this, "value"), u(this, "kind", "record"), r === void 0 && R("v.record()", "key"), o === void 0 && R("v.record()", "value"), r.isOptional === "optional")
      throw new Error("Record validator cannot have optional keys");
    if (o.isOptional === "optional")
      throw new Error("Record validator cannot have optional values");
    if (!r.isConvexValidator || !o.isConvexValidator)
      throw new Error("Key and value of v.record() must be validators");
    this.key = r, this.value = o;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      // This cast is needed because TypeScript thinks the key type is too wide
      keys: this.key.json,
      values: {
        fieldType: this.value.json,
        optional: !1
      }
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional",
      key: this.key,
      value: this.value
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, ee = class e extends h {
  static {
    n(this, "VUnion");
  }
  /**
   * Usually you'd use `v.union(...members)` instead.
   */
  constructor({ isOptional: t, members: r }) {
    super({ isOptional: t }), u(this, "members"), u(this, "kind", "union"), r.forEach((o, i) => {
      if (o === void 0 && R("v.union()", `member at index ${i}`), !o.isConvexValidator)
        throw new Error("All members of v.union() must be validators");
    }), this.members = r;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      value: this.members.map((t) => t.json)
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new e({
      isOptional: "optional",
      members: this.members
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
};

// node_modules/convex/dist/esm/values/validator.js
function B(e) {
  return e?.isConvexValidator === !0;
}
n(B, "isValidator");
function C(e) {
  return B(e) ? e : s.object(e);
}
n(C, "asObjectValidator");
var s = {
  /**
   * Validates that the value is a document ID for the given table.
   *
   * IDs are strings at runtime but are typed as `Id<"tableName">` in
   * TypeScript for type safety.
   *
   * @example
   * ```typescript
   * args: { userId: v.id("users") }
   * ```
   *
   * @param tableName The name of the table.
   */
  id: /* @__PURE__ */ n((e) => new J({
    isOptional: "required",
    tableName: e
  }), "id"),
  /**
   * Validates that the value is `null`.
   *
   * Use `returns: v.null()` for functions that don't return a meaningful value.
   * JavaScript `undefined` is not a valid Convex value, it is automatically
   * converted to `null`.
   */
  null: /* @__PURE__ */ n(() => new G({ isOptional: "required" }), "null"),
  /**
   * Validates that the value is a JavaScript `number` (Convex Float64).
   *
   * Supports all IEEE-754 double-precision floating point numbers including
   * NaN and Infinity.
   *
   * Alias for `v.float64()`.
   */
  number: /* @__PURE__ */ n(() => new M({ isOptional: "required" }), "number"),
  /**
   * Validates that the value is a JavaScript `number` (Convex Float64).
   *
   * Supports all IEEE-754 double-precision floating point numbers.
   */
  float64: /* @__PURE__ */ n(() => new M({ isOptional: "required" }), "float64"),
  /**
   * @deprecated Use `v.int64()` instead.
   */
  bigint: /* @__PURE__ */ n(() => new q({ isOptional: "required" }), "bigint"),
  /**
   * Validates that the value is a JavaScript `bigint` (Convex Int64).
   *
   * Supports BigInts between -2^63 and 2^63-1.
   *
   * @example
   * ```typescript
   * args: { timestamp: v.int64() }
   * // Usage: createDoc({ timestamp: 1234567890n })
   * ```
   */
  int64: /* @__PURE__ */ n(() => new q({ isOptional: "required" }), "int64"),
  /**
   * Validates that the value is a commit timestamp: an int64 (`bigint`)
   * assigned from the transaction's commit timestamp.
   *
   * An index on a field with this validator orders documents by commit order.
   * Accepts any int64 value; write `db.vars.commitTs` to have the field
   * resolve to the commit timestamp when the mutation commits.
   */
  commitTs: /* @__PURE__ */ n(() => new L({ isOptional: "required" }), "commitTs"),
  /**
   * Validates that the value is a function handle, as returned by
   * {@link server.createFunctionHandle}. The validated type is a
   * {@link server.FunctionHandle_future}.
   *
   * Note that this does not validate that the function handle is for a valid function at runtime, as functions may be deleted during code push.
   *
   * The `fnType`, `args`, and `returns` provide types for typechecking and codegen. They will not be enforced at runtime.
   *
   * @example
   * ```typescript
   * args: {
   *   onComplete: v.function({
   *     fnType: "mutation",
   *     args: { jobId: v.string() },
   *     returns: v.null(),
   *   }),
   * }
   * ```
   */
  function: /* @__PURE__ */ n((e) => new D({
    isOptional: "required",
    fnType: e?.fnType,
    args: e?.args && C(e.args),
    returns: e?.returns && C(e.returns)
  }), "function"),
  /**
   * Validates that the value is a `boolean`.
   */
  boolean: /* @__PURE__ */ n(() => new H({ isOptional: "required" }), "boolean"),
  /**
   * Validates that the value is a `string`.
   *
   * Strings are stored as UTF-8 and their storage size is calculated as their
   * UTF-8 encoded size.
   */
  string: /* @__PURE__ */ n(() => new z({ isOptional: "required" }), "string"),
  /**
   * Validates that the value is an `ArrayBuffer` (Convex Bytes).
   *
   * Use for binary data.
   */
  bytes: /* @__PURE__ */ n(() => new Q({ isOptional: "required" }), "bytes"),
  /**
   * Validates that the value is exactly equal to the given literal.
   *
   * Useful for discriminated unions and enum-like patterns.
   *
   * @example
   * ```typescript
   * // Discriminated union pattern:
   * v.union(
   *   v.object({ kind: v.literal("error"), message: v.string() }),
   *   v.object({ kind: v.literal("success"), value: v.number() }),
   * )
   * ```
   *
   * @param literal The literal value to compare against.
   */
  literal: /* @__PURE__ */ n((e) => new Y({ isOptional: "required", value: e }), "literal"),
  /**
   * Validates that the value is an `Array` where every element matches the
   * given validator.
   *
   * Arrays can have at most 8192 elements.
   *
   * @example
   * ```typescript
   * args: { tags: v.array(v.string()) }
   * args: { coordinates: v.array(v.number()) }
   * args: { items: v.array(v.object({ name: v.string(), qty: v.number() })) }
   * ```
   *
   * @param element The validator for the elements of the array.
   */
  array: /* @__PURE__ */ n((e) => new K({ isOptional: "required", element: e }), "array"),
  /**
   * Validates that the value is an `Object` with the specified properties.
   *
   * Objects can have at most 1024 entries. Field names must be non-empty and
   * must not start with `"$"` or `"_"` (`_` is reserved for system fields
   * like `_id` and `_creationTime`; `$` is reserved for Convex internal use).
   *
   * @example
   * ```typescript
   * args: {
   *   user: v.object({
   *     name: v.string(),
   *     email: v.string(),
   *     age: v.optional(v.number()),
   *   })
   * }
   * ```
   *
   * @param fields An object mapping property names to their validators.
   */
  object: /* @__PURE__ */ n((e) => new X({ isOptional: "required", fields: e }), "object"),
  /**
   * Validates that the value is a `Record` (object with dynamic keys).
   *
   * Records are objects at runtime but allow dynamic keys, unlike `v.object()`
   * which requires known property names. Keys must be ASCII characters only,
   * non-empty, and not start with `"$"` or `"_"`.
   *
   * @example
   * ```typescript
   * // Map of user IDs to scores:
   * args: { scores: v.record(v.id("users"), v.number()) }
   *
   * // Map of string keys to string values:
   * args: { metadata: v.record(v.string(), v.string()) }
   * ```
   *
   * @param keys The validator for the keys of the record.
   * @param values The validator for the values of the record.
   */
  record: /* @__PURE__ */ n((e, t) => new Z({
    isOptional: "required",
    key: e,
    value: t
  }), "record"),
  /**
   * Validates that the value matches at least one of the given validators.
   *
   * @example
   * ```typescript
   * // Allow string or number:
   * args: { value: v.union(v.string(), v.number()) }
   *
   * // Discriminated union (recommended pattern):
   * v.union(
   *   v.object({ kind: v.literal("text"), body: v.string() }),
   *   v.object({ kind: v.literal("image"), url: v.string() }),
   * )
   *
   * // Nullable value:
   * returns: v.union(v.object({ ... }), v.null())
   * ```
   *
   * @param members The validators to match against.
   */
  union: /* @__PURE__ */ n((...e) => new ee({
    isOptional: "required",
    members: e
  }), "union"),
  /**
   * A validator that accepts any Convex value without validation.
   *
   * Prefer using specific validators when possible for better type safety
   * and runtime validation.
   */
  any: /* @__PURE__ */ n(() => new W({ isOptional: "required" }), "any"),
  /**
   * Makes a property optional in an object validator.
   *
   * An optional property can be omitted entirely when creating a document or
   * calling a function. This is different from `v.nullable()` which requires
   * the property to be present but allows `null`.
   *
   * @example
   * ```typescript
   * v.object({
   *   name: v.string(),              // required
   *   nickname: v.optional(v.string()), // can be omitted
   * })
   *
   * // Valid: { name: "Alice" }
   * // Valid: { name: "Alice", nickname: "Ali" }
   * // Invalid: { name: "Alice", nickname: null }  - use v.nullable() for this
   * ```
   *
   * @param value The property value validator to make optional.
   */
  optional: /* @__PURE__ */ n((e) => e.asOptional(), "optional"),
  /**
   * Allows a value to be either the given type or `null`.
   *
   * This is shorthand for `v.union(value, v.null())`. Unlike `v.optional()`,
   * the property must still be present, but may be `null`.
   *
   * @example
   * ```typescript
   * v.object({
   *   name: v.string(),
   *   deletedAt: v.nullable(v.number()), // must be present, can be null
   * })
   *
   * // Valid: { name: "Alice", deletedAt: null }
   * // Valid: { name: "Alice", deletedAt: 1234567890 }
   * // Invalid: { name: "Alice" }  - deletedAt is required
   * ```
   */
  nullable: /* @__PURE__ */ n((e) => s.union(e, s.null()), "nullable")
};

// node_modules/convex/dist/esm/values/errors.js
var ht = Object.defineProperty, mt = /* @__PURE__ */ n((e, t, r) => t in e ? ht(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, "__defNormalProp"), fe = /* @__PURE__ */ n((e, t, r) => mt(e, typeof t != "symbol" ? t + "" : t, r), "__publicField"), Oe, _e, yt = Symbol.for("ConvexError"), te = class extends (_e = Error, Oe = yt, _e) {
  static {
    n(this, "ConvexError");
  }
  constructor(t) {
    super(typeof t == "string" ? t : _(t)), fe(this, "name", "ConvexError"), fe(this, "data"), fe(this, Oe, !0), this.data = t;
  }
};

// node_modules/convex/dist/esm/values/compare_utf8.js
var Ie = /* @__PURE__ */ n(() => Array.from({ length: 4 }, () => 0), "arr"), pr = Ie(), dr = Ie();

// node_modules/convex/dist/esm/index.js
var f = "1.49.0";

// node_modules/convex/dist/esm/server/impl/syscall.js
async function l(e, t) {
  if (typeof Convex > "u" || Convex.asyncSyscall === void 0)
    throw new Error(
      "The Convex database and auth objects are being used outside of a Convex backend. Did you mean to use `useQuery` or `useMutation` to call a Convex function?"
    );
  let r;
  try {
    r = await Convex.asyncSyscall(e, JSON.stringify(t));
  } catch (o) {
    if (o.data !== void 0) {
      let i = new te(o.message);
      throw i.data = m(o.data), i;
    }
    throw new Error(o.message);
  }
  return JSON.parse(r);
}
n(l, "performAsyncSyscall");
function re(e, t) {
  if (typeof Convex > "u" || Convex.jsSyscall === void 0)
    throw new Error(
      "The Convex database and auth objects are being used outside of a Convex backend. Did you mean to use `useQuery` or `useMutation` to call a Convex function?"
    );
  return Convex.jsSyscall(e, t);
}
n(re, "performJsSyscall");

// node_modules/convex/dist/esm/server/functionName.js
var P = Symbol.for("functionName");

// node_modules/convex/dist/esm/server/components/paths.js
var $e = Symbol.for("toReferencePath");
function wt(e) {
  return e[$e] ?? null;
}
n(wt, "extractReferencePath");
function gt(e) {
  return e.startsWith("function://");
}
n(gt, "isFunctionHandle");
function x(e) {
  let t;
  if (typeof e == "string")
    gt(e) ? t = { functionHandle: e } : t = { name: e };
  else if (e[P])
    t = { name: e[P] };
  else {
    let r = wt(e);
    if (!r)
      throw new Error(`${e} is not a functionReference`);
    t = { reference: r };
  }
  return t;
}
n(x, "getFunctionAddress");

// node_modules/convex/dist/esm/server/impl/validate.js
function g(e, t, r, o) {
  if (e === void 0)
    throw new TypeError(
      `Must provide arg ${t} \`${o}\` to \`${r}\``
    );
}
n(g, "validateArg");

// node_modules/convex/dist/esm/server/impl/actions_impl.js
function pe(e, t, r) {
  return {
    ...x(t),
    args: y(O(r)),
    version: f,
    requestId: e
  };
}
n(pe, "syscallArgs");
function Ce(e) {
  return {
    runQuery: /* @__PURE__ */ n(async (t, r) => {
      let o = await l(
        "1.0/actions/query",
        pe(e, t, r)
      );
      return m(o);
    }, "runQuery"),
    runMutation: /* @__PURE__ */ n(async (t, r) => {
      let o = await l(
        "1.0/actions/mutation",
        pe(e, t, r)
      );
      return m(o);
    }, "runMutation"),
    runAction: /* @__PURE__ */ n(async (t, r) => {
      let o = await l(
        "1.0/actions/action",
        pe(e, t, r)
      );
      return m(o);
    }, "runAction")
  };
}
n(Ce, "setupActionCalls");

// node_modules/convex/dist/esm/server/vector_search.js
var xt = Object.defineProperty, bt = /* @__PURE__ */ n((e, t, r) => t in e ? xt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, "__defNormalProp"), Pe = /* @__PURE__ */ n((e, t, r) => bt(e, typeof t != "symbol" ? t + "" : t, r), "__publicField"), ne = class {
  static {
    n(this, "FilterExpression");
  }
  /**
   * @internal
   */
  constructor() {
    Pe(this, "_isExpression"), Pe(this, "_value");
  }
};

// node_modules/convex/dist/esm/server/impl/vector_search_impl.js
var vt = Object.defineProperty, Et = /* @__PURE__ */ n((e, t, r) => t in e ? vt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, "__defNormalProp"), de = /* @__PURE__ */ n((e, t, r) => Et(e, typeof t != "symbol" ? t + "" : t, r), "__publicField");
function Ne(e) {
  return async (t, r, o) => {
    if (g(t, 1, "vectorSearch", "tableName"), g(r, 2, "vectorSearch", "indexName"), g(o, 3, "vectorSearch", "query"), !o.vector || !Array.isArray(o.vector) || o.vector.length === 0)
      throw Error("`vector` must be a non-empty Array in vectorSearch");
    return await new he(
      e,
      t + "." + r,
      o
    ).collect();
  };
}
n(Ne, "setupActionVectorSearch");
var he = class {
  static {
    n(this, "VectorQueryImpl");
  }
  constructor(t, r, o) {
    de(this, "requestId"), de(this, "state"), this.requestId = t;
    let i = o.filter ? oe(o.filter(At)) : null;
    this.state = {
      type: "preparing",
      query: {
        indexName: r,
        limit: o.limit,
        vector: o.vector,
        expressions: i
      }
    };
  }
  async collect() {
    if (this.state.type === "consumed")
      throw new Error("This query is closed and can't emit any more values.");
    let t = this.state.query;
    this.state = { type: "consumed" };
    let { results: r } = await l("1.0/actions/vectorSearch", {
      requestId: this.requestId,
      version: f,
      query: t
    });
    return r;
  }
}, N = class extends ne {
  static {
    n(this, "ExpressionImpl");
  }
  constructor(t) {
    super(), de(this, "inner"), this.inner = t;
  }
  serialize() {
    return this.inner;
  }
};
function oe(e) {
  return e instanceof N ? e.serialize() : { $literal: F(e) };
}
n(oe, "serializeExpression");
var At = {
  //  Comparisons  /////////////////////////////////////////////////////////////
  eq(e, t) {
    if (typeof e != "string")
      throw new Error("The first argument to `q.eq` must be a field name.");
    return new N({
      $eq: [
        oe(new N({ $field: e })),
        oe(t)
      ]
    });
  },
  //  Logic  ///////////////////////////////////////////////////////////////////
  or(...e) {
    return new N({ $or: e.map(oe) });
  }
};

// node_modules/convex/dist/esm/server/impl/authentication_impl.js
function je(e) {
  return {
    getUserIdentity: /* @__PURE__ */ n(async () => await l("1.0/getUserIdentity", {
      requestId: e
    }), "getUserIdentity")
  };
}
n(je, "setupAuth");

// node_modules/convex/dist/esm/server/impl/scheduler_impl.js
function Re(e) {
  return {
    runAfter: /* @__PURE__ */ n(async (t, r, o) => {
      let i = {
        requestId: e,
        ...Tt(t, r, o)
      };
      return await l("1.0/actions/schedule", i);
    }, "runAfter"),
    runAt: /* @__PURE__ */ n(async (t, r, o) => {
      let i = {
        requestId: e,
        ...Ot(t, r, o)
      };
      return await l("1.0/actions/schedule", i);
    }, "runAt"),
    cancel: /* @__PURE__ */ n(async (t) => {
      g(t, 1, "cancel", "id");
      let r = {
        requestId: e,
        id: y(t)
      };
      return await l("1.0/actions/cancel_job", r);
    }, "cancel")
  };
}
n(Re, "setupActionScheduler");
function Tt(e, t, r) {
  if (typeof e != "number")
    throw new Error("`delayMs` must be a number");
  if (!isFinite(e))
    throw new Error("`delayMs` must be a finite number");
  if (e < 0)
    throw new Error("`delayMs` must be non-negative");
  let o = O(r), i = x(t), c = (Date.now() + e) / 1e3;
  return {
    ...i,
    ts: c,
    args: y(o),
    version: f
  };
}
n(Tt, "runAfterSyscallArgs");
function Ot(e, t, r) {
  let o;
  if (e instanceof Date)
    o = e.valueOf() / 1e3;
  else if (typeof e == "number")
    o = e / 1e3;
  else
    throw new Error("The invoke time must a Date or a timestamp");
  let i = x(t), c = O(r);
  return {
    ...i,
    ts: o,
    args: y(c),
    version: f
  };
}
n(Ot, "runAtSyscallArgs");

// node_modules/convex/dist/esm/server/impl/storage_impl.js
function Me(e) {
  return {
    getUrl: /* @__PURE__ */ n(async (t) => (g(t, 1, "getUrl", "storageId"), await l("1.0/storageGetUrl", {
      requestId: e,
      version: f,
      storageId: t
    })), "getUrl"),
    getMetadata: /* @__PURE__ */ n(async (t) => await l("1.0/storageGetMetadata", {
      requestId: e,
      version: f,
      storageId: t
    }), "getMetadata")
  };
}
n(Me, "setupStorageReader");
function qe(e) {
  let t = Me(e);
  return {
    generateUploadUrl: /* @__PURE__ */ n(async () => await l("1.0/storageGenerateUploadUrl", {
      requestId: e,
      version: f
    }), "generateUploadUrl"),
    delete: /* @__PURE__ */ n(async (r) => {
      await l("1.0/storageDelete", {
        requestId: e,
        version: f,
        storageId: r
      });
    }, "delete"),
    store: /* @__PURE__ */ n(async (r, o) => {
      if (!(r instanceof Blob))
        throw new Error(
          "store() expects a Blob. If you are trying to store a Request, `await request.blob()` will give you the correct input."
        );
      let i = new Uint8Array(await r.arrayBuffer());
      return await l("1.0/storageStore", {
        requestId: e,
        version: f,
        blob: T(i),
        contentType: r.type,
        sha256: o?.sha256
      });
    }, "store"),
    get: /* @__PURE__ */ n(async (r) => {
      let o = await l("1.0/storageGet", {
        requestId: e,
        version: f,
        storageId: r
      });
      return o === null ? null : new Blob([S(o.blob)], {
        type: o.contentType ?? ""
      });
    }, "get"),
    getUrl: t.getUrl,
    getMetadata: t.getMetadata
  };
}
n(qe, "setupStorageWriter");
function Be(e) {
  return {
    ...qe(e),
    store: /* @__PURE__ */ n(async (r, o) => await re("storage/storeBlob", {
      requestId: e,
      version: f,
      blob: r,
      options: o
    }), "store"),
    get: /* @__PURE__ */ n(async (r) => await re("storage/getBlob", {
      requestId: e,
      version: f,
      storageId: r
    }), "get")
  };
}
n(Be, "setupStorageActionWriter");

// node_modules/convex/dist/esm/server/impl/meta_impl.js
async function _t() {
  let { name: e, componentPath: t } = await l(
    "1.0/getFunctionMetadata",
    {}
  );
  return {
    name: e,
    componentPath: t
  };
}
n(_t, "getFunctionMetadata");
async function It() {
  let e = await l(
    "1.0/getDeploymentMetadata",
    {}
  ), t = m(e);
  return {
    name: t.name,
    region: t.region ?? null,
    class: t.class
  };
}
n(It, "getDeploymentMetadata");
async function $t() {
  let { ip: e, userAgent: t, requestId: r, scheduledFunctionId: o, authToken: i } = await l("1.0/getRequestMetadata", {});
  return { ip: e, userAgent: t, requestId: r, scheduledFunctionId: o, authToken: i };
}
n($t, "getRequestMetadata");
function Ue(e) {
  return {
    getFunctionMetadata: /* @__PURE__ */ n(async () => ({
      ...await _t(),
      type: "action",
      visibility: e
    }), "getFunctionMetadata"),
    getDeploymentMetadata: It,
    getRequestMetadata: $t
  };
}
n(Ue, "setupActionMeta");

// node_modules/convex/dist/esm/server/impl/registration_impl.js
async function Ct(e, t, r) {
  let o;
  try {
    o = await Promise.resolve(e(t, ...r));
  } catch (i) {
    throw Nt(i);
  }
  return o;
}
n(Ct, "invokeFunction");
function Pt(e, t) {
  return (r, o) => (globalThis.console.warn(
    `Convex functions should not directly call other Convex functions. Consider calling a helper function instead. e.g. \`export const foo = ${e}(...); await foo(ctx);\` is not supported. See https://docs.convex.dev/production/best-practices/#use-helper-functions-to-write-shared-code`
  ), t(r, o));
}
n(Pt, "dontCallDirectly");
function Nt(e) {
  if (typeof e == "object" && e !== null && Symbol.for("ConvexError") in e) {
    let t = e;
    return t.data = JSON.stringify(
      y(t.data === void 0 ? null : t.data)
    ), t.ConvexErrorSymbol = Symbol.for("ConvexError"), t;
  } else
    return e;
}
n(Nt, "serializeConvexErrorData");
function jt() {
  if (typeof window > "u" || window.__convexAllowFunctionsInBrowser)
    return;
  (Object.getOwnPropertyDescriptor(globalThis, "window")?.get?.toString().includes("[native code]") ?? !1) && console.error(
    "Convex functions should not be imported in the browser. This will throw an error in future versions of `convex`. If this is a false negative, please report it to Convex support."
  );
}
n(jt, "assertNotBrowser");
function ke(e, t) {
  if (t === void 0)
    throw new Error(
      `A validator is undefined for field "${e}". This is often caused by circular imports. See https://docs.convex.dev/error#undefined-validator for details.`
    );
  return t;
}
n(ke, "strictReplacer");
function Ft(e) {
  return () => {
    let t = s.any();
    return typeof e == "object" && e.args !== void 0 && (t = C(e.args)), JSON.stringify(t.json, ke);
  };
}
n(Ft, "exportArgs");
function Rt(e) {
  return () => {
    let t;
    return typeof e == "object" && e.returns !== void 0 && (t = C(e.returns)), JSON.stringify(t ? t.json : null, ke);
  };
}
n(Rt, "exportReturns");
async function Mt(e, t, r, o) {
  let i = m(JSON.parse(r)), a = {
    ...Ce(t),
    auth: je(t),
    scheduler: Re(t),
    storage: Be(t),
    vectorSearch: Ne(t),
    meta: Ue(o)
  }, p = await Ct(e, a, i);
  return JSON.stringify(y(p === void 0 ? null : p));
}
n(Mt, "invokeAction");
var j = /* @__PURE__ */ n(((e) => {
  let t = typeof e == "function" ? e : e.handler, r = Pt("internalAction", t);
  return jt(), r.isAction = !0, r.isInternal = !0, r.invokeAction = (o, i) => Mt(t, o, i, "internal"), r.exportArgs = Ft(e), r.exportReturns = Rt(e), r._handler = t, r;
}), "internalActionGeneric");

// node_modules/convex/dist/esm/server/pagination.js
var Qo = s.object({
  numItems: s.number(),
  cursor: s.union(s.string(), s.null()),
  endCursor: s.optional(s.union(s.string(), s.null())),
  id: s.optional(s.number()),
  maximumRowsRead: s.optional(s.number()),
  maximumBytesRead: s.optional(s.number())
});

// node_modules/convex/dist/esm/server/api.js
function E(e) {
  return { [P]: e };
}
n(E, "makeFunctionReference");
function Ve(e = []) {
  let t = {
    get(r, o) {
      if (typeof o == "string") {
        let i = [...e, o];
        return Ve(i);
      } else if (o === P) {
        if (e.length < 2) {
          let a = ["api", ...e].join(".");
          throw new Error(
            `API path is expected to be of the form \`api.moduleName.functionName\`. Found: \`${a}\``
          );
        }
        let i = e.slice(0, -1).join("/"), c = e[e.length - 1];
        return c === "default" ? i : i + ":" + c;
      } else return o === Symbol.toStringTag ? "FunctionReference" : void 0;
    }
  };
  return new Proxy({}, t);
}
n(Ve, "createApi");
var qt = Ve();

// node_modules/convex/dist/esm/server/logVars.js
var Ut = Symbol("var.requestId"), kt = Symbol("var.ip"), Vt = Symbol("var.userAgent"), Jt = Symbol("var.now"), Lt = Symbol("var.convexActor"), Dt = {
  [Ut]: "requestId",
  [kt]: "ip",
  [Vt]: "userAgent",
  [Jt]: "now",
  [Lt]: "convexActor"
};

// node_modules/convex/dist/esm/server/schema.js
var Ht = Object.defineProperty, Qt = /* @__PURE__ */ n((e, t, r) => t in e ? Ht(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, "__defNormalProp"), b = /* @__PURE__ */ n((e, t, r) => Qt(e, typeof t != "symbol" ? t + "" : t, r), "__publicField"), se = class {
  static {
    n(this, "TableDefinition");
  }
  /**
   * @internal
   */
  constructor(t) {
    b(this, "indexes"), b(this, "stagedDbIndexes"), b(this, "searchIndexes"), b(this, "stagedSearchIndexes"), b(this, "vectorIndexes"), b(this, "stagedVectorIndexes"), b(this, "validator"), b(this, "stagedValidator"), this.indexes = [], this.stagedDbIndexes = [], this.searchIndexes = [], this.stagedSearchIndexes = [], this.vectorIndexes = [], this.stagedVectorIndexes = [], this.validator = t;
  }
  /**
   * This API is experimental: it may change or disappear.
   *
   * Returns indexes defined on this table.
   * Intended for the advanced use cases of dynamically deciding which index to use for a query.
   */
  " indexes"() {
    return this.indexes;
  }
  index(t, r) {
    return Array.isArray(r) ? this.indexes.push({
      indexDescriptor: t,
      fields: r
    }) : r.staged ? this.stagedDbIndexes.push({
      indexDescriptor: t,
      fields: r.fields
    }) : this.indexes.push({
      indexDescriptor: t,
      fields: r.fields
    }), this;
  }
  searchIndex(t, r) {
    return r.staged ? this.stagedSearchIndexes.push({
      indexDescriptor: t,
      searchField: r.searchField,
      filterFields: r.filterFields || []
    }) : this.searchIndexes.push({
      indexDescriptor: t,
      searchField: r.searchField,
      filterFields: r.filterFields || []
    }), this;
  }
  vectorIndex(t, r) {
    return r.staged ? this.stagedVectorIndexes.push({
      indexDescriptor: t,
      vectorField: r.vectorField,
      dimensions: r.dimensions,
      filterFields: r.filterFields || []
    }) : this.vectorIndexes.push({
      indexDescriptor: t,
      vectorField: r.vectorField,
      dimensions: r.dimensions,
      filterFields: r.filterFields || []
    }), this;
  }
  /**
   * Stage changes to this table's document validator.
   *
   * Convex validates the staged validator against the table's existing
   * documents in the background, while the validator passed to
   * {@link defineTable} remains the one enforced on writes. Once
   * the background validation succeeds, apply the staged changes
   * and remove `.staged()`.
   *
   * For an object validator, pass only the fields to add or replace. Fields
   * omitted from the changes keep their enforced validators.
   * Set a field to `undefined` to remove it from the staged validator.
   * For nested objects, you must specify the full object validator.
   *
   * ```ts
   * defineTable({
   *   apple: v.string(),
   *   banana: v.number(),
   *   legacy: v.optional(v.string()),
   * }).staged({
   *   banana: v.union(v.string(), v.number()),
   *   legacy: undefined,
   * })
   * ```
   *
   * See [Staged validators](https://docs.convex.dev/database/schemas#staged-validators).
   *
   * @param documentSchema - Field changes for a table defined as an object or
   * `v.any()`, or a full schema validator specifying the proposed next document
   * type. Use a full schema validator for a table defined as a union.
   * @returns A {@link TableDefinition} with the staged validator attached.
   */
  staged(t) {
    if (this.stagedValidator !== void 0)
      throw new Error("Table cannot have more than one staged validator.");
    if (B(t))
      this.stagedValidator = t;
    else {
      if (this.validator.kind !== "object" && this.validator.kind !== "any")
        throw new Error(
          "Specifying top-level field changes is only supported for simple table definitions. For a table defined with a union or record validator, you must stage a fully defined object or union validator."
        );
      let r = this.validator.kind === "object" ? this.validator.fields : {}, o = Object.fromEntries(
        Object.entries({ ...r, ...t }).filter(
          (i) => i[1] !== void 0
        )
      );
      this.stagedValidator = s.object(o);
    }
    return this.self();
  }
  /**
   * Work around for https://github.com/microsoft/TypeScript/issues/57035
   */
  self() {
    return this;
  }
  /**
   * Export the contents of this definition.
   *
   * This is called internally by the Convex framework.
   * @internal
   */
  export() {
    let t = this.validator.json;
    if (typeof t != "object")
      throw new Error(
        "Invalid validator: please make sure that the parameter of `defineTable` is valid (see https://docs.convex.dev/database/schemas)"
      );
    let r;
    if (this.stagedValidator !== void 0 && (r = this.stagedValidator.json, typeof r != "object"))
      throw new Error(
        "Invalid staged validator: please make sure that the parameter of `.staged()` is valid (see https://docs.convex.dev/database/schemas)"
      );
    return {
      indexes: this.indexes,
      stagedDbIndexes: this.stagedDbIndexes,
      searchIndexes: this.searchIndexes,
      stagedSearchIndexes: this.stagedSearchIndexes,
      vectorIndexes: this.vectorIndexes,
      stagedVectorIndexes: this.stagedVectorIndexes,
      documentType: t,
      stagedDocumentType: r
    };
  }
};
function me(e) {
  return B(e) ? new se(e) : new se(s.object(e));
}
n(me, "defineTable");
function Le(e, t) {
  switch (t.kind) {
    case "object":
      return t.extend({
        _id: s.id(e),
        _creationTime: s.number()
      });
    case "union":
      return s.union(
        ...t.members.map(
          (r) => Le(e, r)
        )
      );
    // `v.any()` already permits the system fields.
    case "any":
      return t;
    default:
      throw new Error(
        `Invalid validator for table "${e}": a table's documents must be objects, or a union of objects (see https://docs.convex.dev/database/schemas)`
      );
  }
}
n(Le, "addSystemFields");
function De(e, t) {
  return Le(e, t.validator);
}
n(De, "docValidator");
function Je(e, t) {
  let r = e.tables[t];
  if (r === void 0)
    throw new Error(
      `Table "${t}" is not in this schema. Tables in this schema: ${Object.keys(
        e.tables
      ).join(", ")}`
    );
  return r;
}
n(Je, "tableInSchema");
var ye = class {
  static {
    n(this, "SchemaDefinition");
  }
  /**
   * @internal
   */
  constructor(t, r) {
    b(this, "tables"), b(this, "strictTableNameTypes"), b(this, "schemaValidation"), this.tables = t, this.schemaValidation = r?.schemaValidation === void 0 ? !0 : r.schemaValidation;
  }
  /**
   * The validator for whole documents of a table in this schema: the table's
   * own validator with the `_id` and `_creationTime` system fields added.
   *
   * @example
   * ```ts
   * export const get = query({
   *   args: { id: schema.id("messages") },
   *   returns: v.union(schema.doc("messages"), v.null()),
   *   handler: (ctx, args) => ctx.db.get(args.id),
   * });
   * ```
   *
   * @param tableName - The name of a table in this schema.
   * @returns A validator matching documents of that table.
   */
  doc(t) {
    return De(t, Je(this, t));
  }
  /**
   * The validator for IDs of a table in this schema.
   *
   * Same as `v.id(tableName)`, but only accepts tables in this schema.
   *
   * @param tableName - The name of a table in this schema.
   * @returns A validator matching IDs of that table.
   */
  id(t) {
    return Je(this, t), s.id(t);
  }
  /**
   * Export the contents of this definition.
   *
   * This is called internally by the Convex framework.
   * @internal
   */
  export() {
    return JSON.stringify({
      tables: Object.entries(this.tables).map(([t, r]) => {
        let {
          indexes: o,
          stagedDbIndexes: i,
          searchIndexes: c,
          stagedSearchIndexes: a,
          vectorIndexes: p,
          stagedVectorIndexes: d,
          documentType: we,
          stagedDocumentType: Xe
        } = r.export();
        return {
          tableName: t,
          indexes: o,
          stagedDbIndexes: i,
          searchIndexes: c,
          stagedSearchIndexes: a,
          vectorIndexes: p,
          stagedVectorIndexes: d,
          documentType: we,
          stagedDocumentType: Xe
        };
      }),
      schemaValidation: this.schemaValidation
    });
  }
};
function He(e, t) {
  return new ye(e, t);
}
n(He, "defineSchema");
var Is = He({
  _scheduled_functions: me({
    name: s.string(),
    args: s.array(s.any()),
    scheduledTime: s.float64(),
    completedTime: s.optional(s.float64()),
    state: s.union(
      s.object({ kind: s.literal("pending") }),
      s.object({ kind: s.literal("inProgress") }),
      s.object({ kind: s.literal("success") }),
      s.object({ kind: s.literal("failed"), error: s.string() }),
      s.object({ kind: s.literal("canceled") })
    )
  }),
  _storage: me({
    sha256: s.string(),
    size: s.float64(),
    contentType: s.optional(s.string())
  })
});

// convex/authCrypto.js
import { randomBytes as Qe, scryptSync as ze, timingSafeEqual as zt, createHash as Gt } from "node:crypto";
var Ge = /* @__PURE__ */ n((e) => Gt("sha256").update(e).digest("hex"), "hash"), We = /* @__PURE__ */ n((e) => {
  let t = Qe(16).toString("hex");
  return t + ":" + ze(e, t, 64).toString("hex");
}, "passwordHash");
function Wt(e, t) {
  let [r, o] = t.split(":");
  try {
    return zt(Buffer.from(o, "hex"), ze(e, r, 64));
  } catch {
    return !1;
  }
}
n(Wt, "verified");
var hi = j({ args: { email: s.string(), name: s.string(), password: s.string(), role: s.optional(s.union(s.literal("Super Admin"), s.literal("Admin"), s.literal("Delivery"), s.literal("Driver"))), phone: s.optional(s.string()) }, handler: /* @__PURE__ */ n(async (e, t) => {
  if (t.password.length < 12 || t.password.length > 256) throw Error("Password must be 12\u2013256 characters");
  let { password: r, ...o } = t;
  return e.runMutation(E("auth:create"), { ...o, email: t.email.trim().toLowerCase(), role: t.role || "Super Admin", passwordHash: We(r) });
}, "handler") }), mi = j({ args: { email: s.string(), password: s.string() }, handler: /* @__PURE__ */ n(async (e, t) => {
  let r = t.email.trim().toLowerCase();
  if (r.length > 150 || t.password.length > 256) throw Error("Invalid credentials");
  if (!await e.runMutation(E("auth:limit"), { key: "login:" + r, max: 8, windowMs: 6e5 })) throw Error("Too many login attempts");
  let o = await e.runQuery(E("auth:find"), { email: r });
  if (!o?.enabled || !Wt(t.password, o.passwordHash)) throw Error("Invalid credentials");
  let i = Qe(32).toString("hex");
  return await e.runMutation(E("auth:createSession"), { staffId: o._id, tokenHash: Ge(i) }), { success: !0, token: i, admin: { id: o._id, name: o.name, email: o.email, role: o.role, phone: o.phone } };
}, "handler") }), yi = j({ args: { token: s.string() }, handler: /* @__PURE__ */ n(async (e, { token: t }) => Ge(t), "handler") }), wi = j({ args: { tokenHash: s.string(), email: s.string(), name: s.string(), password: s.string(), role: s.union(s.literal("Admin"), s.literal("Delivery"), s.literal("Driver")), phone: s.optional(s.string()) }, handler: /* @__PURE__ */ n(async (e, t) => {
  if ((await e.runQuery(E("auth:verify"), { tokenHash: t.tokenHash })).role !== "Super Admin") throw Error("Forbidden");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email) || t.email.length > 150 || !t.name.trim() || t.name.length > 100 || t.password.length < 12 || t.password.length > 256) throw Error("Enter a valid email, name and password of at least 12 characters");
  let { tokenHash: o, password: i, ...c } = t, a = t.phone?.replace(/\D/g, "");
  if (a && a.length < 10) throw Error("Invalid phone number");
  return e.runMutation(E("auth:create"), { ...c, email: t.email.trim().toLowerCase(), passwordHash: We(i), ...a ? { phone: a } : {} });
}, "handler") });
export {
  hi as bootstrap,
  wi as createStaff,
  yi as hashToken,
  mi as login
};

