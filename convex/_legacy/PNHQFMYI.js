import {
  a as n
} from "./EVCRMLF3.js";

// node_modules/convex/dist/esm/values/base64.js
var T = [], v = [], kt = Uint8Array, Ee = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (_ = 0, We = Ee.length; _ < We; ++_)
  T[_] = Ee[_], v[Ee.charCodeAt(_)] = _;
var _, We;
v[45] = 62;
v[95] = 63;
function Jt(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var r = t.indexOf("=");
  r === -1 && (r = e);
  var o = r === e ? 0 : 4 - r % 4;
  return [r, o];
}
n(Jt, "getLens");
function Lt(t, e, r) {
  return (e + r) * 3 / 4 - r;
}
n(Lt, "_byteLength");
function I(t) {
  var e, r = Jt(t), o = r[0], s = r[1], a = new kt(Lt(t, o, s)), i = 0, f = s > 0 ? o - 4 : o, p;
  for (p = 0; p < f; p += 4)
    e = v[t.charCodeAt(p)] << 18 | v[t.charCodeAt(p + 1)] << 12 | v[t.charCodeAt(p + 2)] << 6 | v[t.charCodeAt(p + 3)], a[i++] = e >> 16 & 255, a[i++] = e >> 8 & 255, a[i++] = e & 255;
  return s === 2 && (e = v[t.charCodeAt(p)] << 2 | v[t.charCodeAt(p + 1)] >> 4, a[i++] = e & 255), s === 1 && (e = v[t.charCodeAt(p)] << 10 | v[t.charCodeAt(p + 1)] << 4 | v[t.charCodeAt(p + 2)] >> 2, a[i++] = e >> 8 & 255, a[i++] = e & 255), a;
}
n(I, "toByteArray");
function Dt(t) {
  return T[t >> 18 & 63] + T[t >> 12 & 63] + T[t >> 6 & 63] + T[t & 63];
}
n(Dt, "tripletToBase64");
function Qt(t, e, r) {
  for (var o, s = [], a = e; a < r; a += 3)
    o = (t[a] << 16 & 16711680) + (t[a + 1] << 8 & 65280) + (t[a + 2] & 255), s.push(Dt(o));
  return s.join("");
}
n(Qt, "encodeChunk");
function $(t) {
  for (var e, r = t.length, o = r % 3, s = [], a = 16383, i = 0, f = r - o; i < f; i += a)
    s.push(
      Qt(
        t,
        i,
        i + a > f ? f : i + a
      )
    );
  return o === 1 ? (e = t[r - 1], s.push(T[e >> 2] + T[e << 4 & 63] + "==")) : o === 2 && (e = (t[r - 2] << 8) + t[r - 1], s.push(
    T[e >> 10] + T[e >> 4 & 63] + T[e << 2 & 63] + "="
  )), s.join("");
}
n($, "fromByteArray");

// node_modules/convex/dist/esm/common/index.js
function O(t) {
  if (t === void 0)
    return {};
  if (!W(t))
    throw new Error(
      `The arguments to a Convex function must be an object. Received: ${t}`
    );
  return t;
}
n(O, "parseArgs");
function W(t) {
  let e = typeof t == "object", r = Object.getPrototypeOf(t), o = r === null || r === Object.prototype || // Objects generated from other contexts (e.g. across Node.js `vm` modules) will not satisfy the previous
  // conditions but are still simple objects.
  r?.constructor?.name === "Object";
  return e && o;
}
n(W, "isSimpleObject");

// node_modules/convex/dist/esm/values/value.js
var Ke = !0, q = BigInt("-9223372036854775808"), G = BigInt("9223372036854775807"), Te = BigInt("0"), Ht = BigInt("8"), zt = BigInt("256"), Ae = "This commit timestamp is unresolved: its value is assigned when the mutation commits. Read the document after the mutation completes to get its value.", P = class {
  static {
    n(this, "CommitTsPlaceholder");
  }
  [Symbol.toPrimitive](e) {
    if (e === "string")
      return this.toString();
    throw new Error(Ae);
  }
  valueOf() {
    throw new Error(Ae);
  }
  toJSON() {
    throw new Error(Ae);
  }
  toString() {
    return "[unresolved commit timestamp]";
  }
}, _e = new P();
function Ze(t) {
  return Number.isNaN(t) || !Number.isFinite(t) || Object.is(t, -0);
}
n(Ze, "isSpecial");
function Wt(t) {
  t < Te && (t -= q + q);
  let e = t.toString(16);
  e.length % 2 === 1 && (e = "0" + e);
  let r = new Uint8Array(new ArrayBuffer(8)), o = 0;
  for (let s of e.match(/.{2}/g).reverse())
    r.set([parseInt(s, 16)], o++), t >>= Ht;
  return $(r);
}
n(Wt, "slowBigIntToBase64");
function Gt(t) {
  let e = I(t);
  if (e.byteLength !== 8)
    throw new Error(
      `Received ${e.byteLength} bytes, expected 8 for $integer`
    );
  let r = Te, o = Te;
  for (let s of e)
    r += BigInt(s) * zt ** o, o++;
  return r > G && (r += q + q), r;
}
n(Gt, "slowBase64ToBigInt");
function Xt(t) {
  if (t < q || G < t)
    throw new Error(
      `BigInt ${t} does not fit into a 64-bit signed integer.`
    );
  let e = new ArrayBuffer(8);
  return new DataView(e).setBigInt64(0, t, !0), $(new Uint8Array(e));
}
n(Xt, "modernBigIntToBase64");
function Yt(t) {
  let e = I(t);
  if (e.byteLength !== 8)
    throw new Error(
      `Received ${e.byteLength} bytes, expected 8 for $integer`
    );
  return new DataView(e.buffer).getBigInt64(0, !0);
}
n(Yt, "modernBase64ToBigInt");
var Kt = DataView.prototype.setBigInt64 ? Xt : Wt, Zt = DataView.prototype.getBigInt64 ? Yt : Gt, Xe = 1024;
function Oe(t) {
  if (t.length > Xe)
    throw new Error(
      `Field name ${t} exceeds maximum field name length ${Xe}.`
    );
  if (t.startsWith("$"))
    throw new Error(`Field name ${t} starts with a '$', which is reserved.`);
  for (let e = 0; e < t.length; e += 1) {
    let r = t.charCodeAt(e);
    if (r < 32 || r >= 127)
      throw new Error(
        `Field name ${t} has invalid character '${t[e]}': Field names can only contain non-control ASCII characters`
      );
  }
}
n(Oe, "validateObjectField");
function m(t) {
  if (t === null || typeof t == "boolean" || typeof t == "number" || typeof t == "string")
    return t;
  if (Array.isArray(t))
    return t.map((o) => m(o));
  if (typeof t != "object")
    throw new Error(`Unexpected type of ${t}`);
  let e = Object.entries(t);
  if (e.length === 1) {
    let o = e[0][0];
    if (o === "$bytes") {
      if (typeof t.$bytes != "string")
        throw new Error(`Malformed $bytes field on ${t}`);
      return I(t.$bytes).buffer;
    }
    if (o === "$integer") {
      if (typeof t.$integer != "string")
        throw new Error(`Malformed $integer field on ${t}`);
      return Zt(t.$integer);
    }
    if (o === "$float") {
      if (typeof t.$float != "string")
        throw new Error(`Malformed $float field on ${t}`);
      let s = I(t.$float);
      if (s.byteLength !== 8)
        throw new Error(
          `Received ${s.byteLength} bytes, expected 8 for $float`
        );
      let i = new DataView(s.buffer).getFloat64(0, Ke);
      if (!Ze(i))
        throw new Error(`Float ${i} should be encoded as a number`);
      return i;
    }
    if (o === "$commitTs") {
      if (t.$commitTs !== null)
        throw new Error(`Malformed $commitTs field on ${t}`);
      return _e;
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
  for (let [o, s] of Object.entries(t))
    Oe(o), r[o] = m(s);
  return r;
}
n(m, "jsonToConvex");
var Ye = 16384;
function C(t) {
  let e = JSON.stringify(t, (r, o) => o === void 0 ? "undefined" : typeof o == "function" ? "[Function]" : typeof o == "symbol" ? String(o) : typeof o == "bigint" ? `${o.toString()}n` : o);
  if (e.length > Ye) {
    let r = "[...truncated]", o = Ye - r.length, s = e.codePointAt(o - 1);
    return s !== void 0 && s > 65535 && (o -= 1), e.substring(0, o) + r;
  }
  return e;
}
n(C, "stringifyValueForError");
function J(t, e, r, o) {
  if (t === void 0) {
    let i = r && ` (present at path ${r} in original object ${C(
      e
    )})`;
    throw new Error(
      `undefined is not a valid Convex value${i}. To learn about Convex's supported types, see https://docs.convex.dev/using/types.`
    );
  }
  if (t === null)
    return t;
  if (typeof t == "bigint") {
    if (t < q || G < t)
      throw new Error(
        `BigInt ${t} does not fit into a 64-bit signed integer.`
      );
    return { $integer: Kt(t) };
  }
  if (typeof t == "number")
    if (Ze(t)) {
      let i = new ArrayBuffer(8);
      return new DataView(i).setFloat64(0, t, Ke), { $float: $(new Uint8Array(i)) };
    } else
      return t;
  if (typeof t == "boolean" || typeof t == "string")
    return t;
  if (t instanceof ArrayBuffer)
    return { $bytes: $(new Uint8Array(t)) };
  if (t instanceof P)
    return { $commitTs: null };
  if (Array.isArray(t))
    return t.map(
      (i, f) => J(i, e, r + `[${f}]`, !1)
    );
  if (t instanceof Set)
    throw new Error(
      Se(r, "Set", [...t], e)
    );
  if (t instanceof Map)
    throw new Error(
      Se(r, "Map", [...t], e)
    );
  if (!W(t)) {
    let i = t?.constructor?.name, f = i ? `${i} ` : "";
    throw new Error(
      Se(r, f, t, e)
    );
  }
  let s = {}, a = Object.entries(t);
  a.sort(([i, f], [p, b]) => i === p ? 0 : i < p ? -1 : 1);
  for (let [i, f] of a)
    f !== void 0 ? (Oe(i), s[i] = J(f, e, r + `.${i}`, !1)) : o && (Oe(i), s[i] = et(
      f,
      e,
      r + `.${i}`
    ));
  return s;
}
n(J, "convexToJsonInternal");
function Se(t, e, r, o) {
  return t ? `${e}${C(
    r
  )} is not a supported Convex type (present at path ${t} in original object ${C(
    o
  )}). To learn about Convex's supported types, see https://docs.convex.dev/using/types.` : `${e}${C(
    r
  )} is not a supported Convex type.`;
}
n(Se, "errorMessageForUnsupportedType");
function et(t, e, r) {
  if (t === void 0)
    return { $undefined: null };
  if (e === void 0)
    throw new Error(
      `Programming error. Current value is ${C(
        t
      )} but original value is undefined`
    );
  return J(t, e, r, !1);
}
n(et, "convexOrUndefinedToJsonInternal");
function w(t) {
  return J(t, t, "", !1);
}
n(w, "convexToJson");
function E(t) {
  return et(t, t, "");
}
n(E, "convexOrUndefinedToJson");
function tt(t) {
  return J(t, t, "", !0);
}
n(tt, "patchValueToJson");

// node_modules/convex/dist/esm/values/validators.js
var er = Object.defineProperty, tr = /* @__PURE__ */ n((t, e, r) => e in t ? er(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), d = /* @__PURE__ */ n((t, e, r) => tr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), rr = "https://docs.convex.dev/error#undefined-validator";
function L(t, e) {
  let r = e !== void 0 ? ` for field "${e}"` : "";
  throw new Error(
    `A validator is undefined${r} in ${t}. This is often caused by circular imports. See ${rr} for details.`
  );
}
n(L, "throwUndefinedValidatorError");
var x = class {
  static {
    n(this, "BaseValidator");
  }
  constructor({ isOptional: e }) {
    d(this, "type"), d(this, "fieldPaths"), d(this, "isOptional"), d(this, "isConvexValidator"), this.isOptional = e, this.isConvexValidator = !0;
  }
}, X = class t extends x {
  static {
    n(this, "VId");
  }
  /**
   * Usually you'd use `v.id(tableName)` instead.
   */
  constructor({
    isOptional: e,
    tableName: r
  }) {
    if (super({ isOptional: e }), d(this, "tableName"), d(this, "kind", "id"), typeof r != "string")
      throw new Error("v.id(tableName) requires a string");
    this.tableName = r;
  }
  /** @internal */
  get json() {
    return { type: "id", tableName: this.tableName };
  }
  /** Allow this field to be validated as absent. */
  optional() {
    return new t({
      isOptional: "optional",
      tableName: this.tableName
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, D = class t extends x {
  static {
    n(this, "VFloat64");
  }
  constructor() {
    super(...arguments), d(this, "kind", "float64");
  }
  /** @internal */
  get json() {
    return { type: "number" };
  }
  /** Allow this field to be validated as absent. */
  optional() {
    return new t({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, Q = class t extends x {
  static {
    n(this, "VInt64");
  }
  constructor() {
    super(...arguments), d(this, "kind", "int64");
  }
  /** @internal */
  get json() {
    return { type: "bigint" };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({ isOptional: "optional" });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, Y = class t extends x {
  static {
    n(this, "VCommitTs");
  }
  constructor() {
    super(...arguments), d(this, "kind", "commitTs");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, K = class t extends x {
  static {
    n(this, "VFunction");
  }
  constructor({
    isOptional: e,
    fnType: r,
    args: o,
    returns: s
  }) {
    super({ isOptional: e }), d(this, "kind", "function"), d(this, "fnType"), d(this, "args"), d(this, "returns"), this.fnType = r, this.args = o, this.returns = s;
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
    return new t({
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
}, Z = class t extends x {
  static {
    n(this, "VBoolean");
  }
  constructor() {
    super(...arguments), d(this, "kind", "boolean");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, ee = class t extends x {
  static {
    n(this, "VBytes");
  }
  constructor() {
    super(...arguments), d(this, "kind", "bytes");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({ isOptional: "optional" });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, te = class t extends x {
  static {
    n(this, "VString");
  }
  constructor() {
    super(...arguments), d(this, "kind", "string");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, re = class t extends x {
  static {
    n(this, "VNull");
  }
  constructor() {
    super(...arguments), d(this, "kind", "null");
  }
  /** @internal */
  get json() {
    return { type: this.kind };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({ isOptional: "optional" });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, ne = class t extends x {
  static {
    n(this, "VAny");
  }
  constructor() {
    super(...arguments), d(this, "kind", "any");
  }
  /** @internal */
  get json() {
    return {
      type: this.kind
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({
      isOptional: "optional"
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, oe = class t extends x {
  static {
    n(this, "VObject");
  }
  /**
   * Usually you'd use `v.object({ ... })` instead.
   */
  constructor({
    isOptional: e,
    fields: r
  }) {
    super({ isOptional: e }), d(this, "fields"), d(this, "kind", "object"), globalThis.Object.entries(r).forEach(([o, s]) => {
      if (s === void 0 && L("v.object()", o), !s.isConvexValidator)
        throw new Error("v.object() entries must be validators");
    }), this.fields = r;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      value: globalThis.Object.fromEntries(
        globalThis.Object.entries(this.fields).map(([e, r]) => [
          e,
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
    return new t({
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
  omit(...e) {
    let r = { ...this.fields };
    for (let o of e)
      delete r[o];
    return new t({
      isOptional: this.isOptional,
      fields: r
    });
  }
  /**
   * Create a new VObject with only the specified fields.
   * @param fields The field names to pick from this VObject.
   */
  pick(...e) {
    let r = {};
    for (let o of e)
      r[o] = this.fields[o];
    return new t({
      isOptional: this.isOptional,
      fields: r
    });
  }
  /**
   * Create a new VObject with all fields marked as optional.
   */
  partial() {
    let e = {};
    for (let [r, o] of globalThis.Object.entries(this.fields))
      e[r] = o.asOptional();
    return new t({
      isOptional: this.isOptional,
      fields: e
    });
  }
  /**
   * Create a new VObject with additional fields merged in.
   * @param fields An object with additional validators to merge into this VObject.
   */
  extend(e) {
    return new t({
      isOptional: this.isOptional,
      fields: { ...this.fields, ...e }
    });
  }
}, se = class t extends x {
  static {
    n(this, "VLiteral");
  }
  /**
   * Usually you'd use `v.literal(value)` instead.
   */
  constructor({ isOptional: e, value: r }) {
    if (super({ isOptional: e }), d(this, "value"), d(this, "kind", "literal"), typeof r != "string" && typeof r != "boolean" && typeof r != "number" && typeof r != "bigint")
      throw new Error("v.literal(value) must be a string, number, or boolean");
    this.value = r;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      value: w(this.value)
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({
      isOptional: "optional",
      value: this.value
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, ie = class t extends x {
  static {
    n(this, "VArray");
  }
  /**
   * Usually you'd use `v.array(element)` instead.
   */
  constructor({
    isOptional: e,
    element: r
  }) {
    super({ isOptional: e }), d(this, "element"), d(this, "kind", "array"), r === void 0 && L("v.array()"), this.element = r;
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
    return new t({
      isOptional: "optional",
      element: this.element
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, ae = class t extends x {
  static {
    n(this, "VRecord");
  }
  /**
   * Usually you'd use `v.record(key, value)` instead.
   */
  constructor({
    isOptional: e,
    key: r,
    value: o
  }) {
    if (super({ isOptional: e }), d(this, "key"), d(this, "value"), d(this, "kind", "record"), r === void 0 && L("v.record()", "key"), o === void 0 && L("v.record()", "value"), r.isOptional === "optional")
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
    return new t({
      isOptional: "optional",
      key: this.key,
      value: this.value
    });
  }
  /** @internal */
  asOptional() {
    return this.optional();
  }
}, ce = class t extends x {
  static {
    n(this, "VUnion");
  }
  /**
   * Usually you'd use `v.union(...members)` instead.
   */
  constructor({ isOptional: e, members: r }) {
    super({ isOptional: e }), d(this, "members"), d(this, "kind", "union"), r.forEach((o, s) => {
      if (o === void 0 && L("v.union()", `member at index ${s}`), !o.isConvexValidator)
        throw new Error("All members of v.union() must be validators");
    }), this.members = r;
  }
  /** @internal */
  get json() {
    return {
      type: this.kind,
      value: this.members.map((e) => e.json)
    };
  }
  /** Allow this validated field to be absent. */
  optional() {
    return new t({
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
function H(t) {
  return t?.isConvexValidator === !0;
}
n(H, "isValidator");
function M(t) {
  return H(t) ? t : c.object(t);
}
n(M, "asObjectValidator");
var c = {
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
  id: /* @__PURE__ */ n((t) => new X({
    isOptional: "required",
    tableName: t
  }), "id"),
  /**
   * Validates that the value is `null`.
   *
   * Use `returns: v.null()` for functions that don't return a meaningful value.
   * JavaScript `undefined` is not a valid Convex value, it is automatically
   * converted to `null`.
   */
  null: /* @__PURE__ */ n(() => new re({ isOptional: "required" }), "null"),
  /**
   * Validates that the value is a JavaScript `number` (Convex Float64).
   *
   * Supports all IEEE-754 double-precision floating point numbers including
   * NaN and Infinity.
   *
   * Alias for `v.float64()`.
   */
  number: /* @__PURE__ */ n(() => new D({ isOptional: "required" }), "number"),
  /**
   * Validates that the value is a JavaScript `number` (Convex Float64).
   *
   * Supports all IEEE-754 double-precision floating point numbers.
   */
  float64: /* @__PURE__ */ n(() => new D({ isOptional: "required" }), "float64"),
  /**
   * @deprecated Use `v.int64()` instead.
   */
  bigint: /* @__PURE__ */ n(() => new Q({ isOptional: "required" }), "bigint"),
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
  int64: /* @__PURE__ */ n(() => new Q({ isOptional: "required" }), "int64"),
  /**
   * Validates that the value is a commit timestamp: an int64 (`bigint`)
   * assigned from the transaction's commit timestamp.
   *
   * An index on a field with this validator orders documents by commit order.
   * Accepts any int64 value; write `db.vars.commitTs` to have the field
   * resolve to the commit timestamp when the mutation commits.
   */
  commitTs: /* @__PURE__ */ n(() => new Y({ isOptional: "required" }), "commitTs"),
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
  function: /* @__PURE__ */ n((t) => new K({
    isOptional: "required",
    fnType: t?.fnType,
    args: t?.args && M(t.args),
    returns: t?.returns && M(t.returns)
  }), "function"),
  /**
   * Validates that the value is a `boolean`.
   */
  boolean: /* @__PURE__ */ n(() => new Z({ isOptional: "required" }), "boolean"),
  /**
   * Validates that the value is a `string`.
   *
   * Strings are stored as UTF-8 and their storage size is calculated as their
   * UTF-8 encoded size.
   */
  string: /* @__PURE__ */ n(() => new te({ isOptional: "required" }), "string"),
  /**
   * Validates that the value is an `ArrayBuffer` (Convex Bytes).
   *
   * Use for binary data.
   */
  bytes: /* @__PURE__ */ n(() => new ee({ isOptional: "required" }), "bytes"),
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
  literal: /* @__PURE__ */ n((t) => new se({ isOptional: "required", value: t }), "literal"),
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
  array: /* @__PURE__ */ n((t) => new ie({ isOptional: "required", element: t }), "array"),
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
  object: /* @__PURE__ */ n((t) => new oe({ isOptional: "required", fields: t }), "object"),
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
  record: /* @__PURE__ */ n((t, e) => new ae({
    isOptional: "required",
    key: t,
    value: e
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
  union: /* @__PURE__ */ n((...t) => new ce({
    isOptional: "required",
    members: t
  }), "union"),
  /**
   * A validator that accepts any Convex value without validation.
   *
   * Prefer using specific validators when possible for better type safety
   * and runtime validation.
   */
  any: /* @__PURE__ */ n(() => new ne({ isOptional: "required" }), "any"),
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
  optional: /* @__PURE__ */ n((t) => t.asOptional(), "optional"),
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
  nullable: /* @__PURE__ */ n((t) => c.union(t, c.null()), "nullable")
};

// node_modules/convex/dist/esm/values/errors.js
var nr = Object.defineProperty, or = /* @__PURE__ */ n((t, e, r) => e in t ? nr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), Ie = /* @__PURE__ */ n((t, e, r) => or(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), rt, nt, sr = Symbol.for("ConvexError"), ue = class extends (nt = Error, rt = sr, nt) {
  static {
    n(this, "ConvexError");
  }
  constructor(e) {
    super(typeof e == "string" ? e : C(e)), Ie(this, "name", "ConvexError"), Ie(this, "data"), Ie(this, rt, !0), this.data = e;
  }
};

// node_modules/convex/dist/esm/values/compare_utf8.js
var ot = /* @__PURE__ */ n(() => Array.from({ length: 4 }, () => 0), "arr"), hn = ot(), mn = ot();

// node_modules/convex/dist/esm/index.js
var y = "1.49.0";

// node_modules/convex/dist/esm/server/impl/syscall.js
function N(t, e) {
  if (typeof Convex > "u" || Convex.syscall === void 0)
    throw new Error(
      "The Convex database and auth objects are being used outside of a Convex backend. Did you mean to use `useQuery` or `useMutation` to call a Convex function?"
    );
  let r = Convex.syscall(t, JSON.stringify(e));
  return JSON.parse(r);
}
n(N, "performSyscall");
async function u(t, e) {
  if (typeof Convex > "u" || Convex.asyncSyscall === void 0)
    throw new Error(
      "The Convex database and auth objects are being used outside of a Convex backend. Did you mean to use `useQuery` or `useMutation` to call a Convex function?"
    );
  let r;
  try {
    r = await Convex.asyncSyscall(t, JSON.stringify(e));
  } catch (o) {
    if (o.data !== void 0) {
      let s = new ue(o.message);
      throw s.data = m(o.data), s;
    }
    throw new Error(o.message);
  }
  return JSON.parse(r);
}
n(u, "performAsyncSyscall");
function j(t, e) {
  if (typeof Convex > "u" || Convex.jsSyscall === void 0)
    throw new Error(
      "The Convex database and auth objects are being used outside of a Convex backend. Did you mean to use `useQuery` or `useMutation` to call a Convex function?"
    );
  return Convex.jsSyscall(t, e);
}
n(j, "performJsSyscall");

// node_modules/convex/dist/esm/server/functionName.js
var B = Symbol.for("functionName");

// node_modules/convex/dist/esm/server/components/paths.js
var st = Symbol.for("toReferencePath");
function ir(t) {
  return t[st] ?? null;
}
n(ir, "extractReferencePath");
function ar(t) {
  return t.startsWith("function://");
}
n(ar, "isFunctionHandle");
function A(t) {
  let e;
  if (typeof t == "string")
    ar(t) ? e = { functionHandle: t } : e = { name: t };
  else if (t[B])
    e = { name: t[B] };
  else {
    let r = ir(t);
    if (!r)
      throw new Error(`${t} is not a functionReference`);
    e = { reference: r };
  }
  return e;
}
n(A, "getFunctionAddress");

// node_modules/convex/dist/esm/server/impl/validate.js
function l(t, e, r, o) {
  if (t === void 0)
    throw new TypeError(
      `Must provide arg ${e} \`${o}\` to \`${r}\``
    );
}
n(l, "validateArg");
function it(t, e, r, o) {
  if (!Number.isInteger(t) || t < 0)
    throw new TypeError(
      `Arg ${e} \`${o}\` to \`${r}\` must be a non-negative integer`
    );
}
n(it, "validateArgIsNonNegativeInteger");

// node_modules/convex/dist/esm/server/impl/actions_impl.js
function $e(t, e, r) {
  return {
    ...A(e),
    args: w(O(r)),
    version: y,
    requestId: t
  };
}
n($e, "syscallArgs");
function at(t) {
  return {
    runQuery: /* @__PURE__ */ n(async (e, r) => {
      let o = await u(
        "1.0/actions/query",
        $e(t, e, r)
      );
      return m(o);
    }, "runQuery"),
    runMutation: /* @__PURE__ */ n(async (e, r) => {
      let o = await u(
        "1.0/actions/mutation",
        $e(t, e, r)
      );
      return m(o);
    }, "runMutation"),
    runAction: /* @__PURE__ */ n(async (e, r) => {
      let o = await u(
        "1.0/actions/action",
        $e(t, e, r)
      );
      return m(o);
    }, "runAction")
  };
}
n(at, "setupActionCalls");

// node_modules/convex/dist/esm/server/vector_search.js
var cr = Object.defineProperty, ur = /* @__PURE__ */ n((t, e, r) => e in t ? cr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), ct = /* @__PURE__ */ n((t, e, r) => ur(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), le = class {
  static {
    n(this, "FilterExpression");
  }
  /**
   * @internal
   */
  constructor() {
    ct(this, "_isExpression"), ct(this, "_value");
  }
};

// node_modules/convex/dist/esm/server/impl/vector_search_impl.js
var lr = Object.defineProperty, fr = /* @__PURE__ */ n((t, e, r) => e in t ? lr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), Ce = /* @__PURE__ */ n((t, e, r) => fr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField");
function ut(t) {
  return async (e, r, o) => {
    if (l(e, 1, "vectorSearch", "tableName"), l(r, 2, "vectorSearch", "indexName"), l(o, 3, "vectorSearch", "query"), !o.vector || !Array.isArray(o.vector) || o.vector.length === 0)
      throw Error("`vector` must be a non-empty Array in vectorSearch");
    return await new Pe(
      t,
      e + "." + r,
      o
    ).collect();
  };
}
n(ut, "setupActionVectorSearch");
var Pe = class {
  static {
    n(this, "VectorQueryImpl");
  }
  constructor(e, r, o) {
    Ce(this, "requestId"), Ce(this, "state"), this.requestId = e;
    let s = o.filter ? fe(o.filter(pr)) : null;
    this.state = {
      type: "preparing",
      query: {
        indexName: r,
        limit: o.limit,
        vector: o.vector,
        expressions: s
      }
    };
  }
  async collect() {
    if (this.state.type === "consumed")
      throw new Error("This query is closed and can't emit any more values.");
    let e = this.state.query;
    this.state = { type: "consumed" };
    let { results: r } = await u("1.0/actions/vectorSearch", {
      requestId: this.requestId,
      version: y,
      query: e
    });
    return r;
  }
}, U = class extends le {
  static {
    n(this, "ExpressionImpl");
  }
  constructor(e) {
    super(), Ce(this, "inner"), this.inner = e;
  }
  serialize() {
    return this.inner;
  }
};
function fe(t) {
  return t instanceof U ? t.serialize() : { $literal: E(t) };
}
n(fe, "serializeExpression");
var pr = {
  //  Comparisons  /////////////////////////////////////////////////////////////
  eq(t, e) {
    if (typeof t != "string")
      throw new Error("The first argument to `q.eq` must be a field name.");
    return new U({
      $eq: [
        fe(new U({ $field: t })),
        fe(e)
      ]
    });
  },
  //  Logic  ///////////////////////////////////////////////////////////////////
  or(...t) {
    return new U({ $or: t.map(fe) });
  }
};

// node_modules/convex/dist/esm/server/impl/authentication_impl.js
function pe(t) {
  return {
    getUserIdentity: /* @__PURE__ */ n(async () => await u("1.0/getUserIdentity", {
      requestId: t
    }), "getUserIdentity")
  };
}
n(pe, "setupAuth");
function lt(t) {
  return {
    ...pe(t),
    signJwt: /* @__PURE__ */ n(async (e) => await u("1.0/signJwt", {
      requestId: t,
      version: y,
      ...e
    }), "signJwt")
  };
}
n(lt, "setupMutationAuth");

// node_modules/convex/dist/esm/server/filter_builder.js
var dr = Object.defineProperty, hr = /* @__PURE__ */ n((t, e, r) => e in t ? dr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), ft = /* @__PURE__ */ n((t, e, r) => hr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), de = class {
  static {
    n(this, "Expression");
  }
  /**
   * @internal
   */
  constructor() {
    ft(this, "_isExpression"), ft(this, "_value");
  }
};

// node_modules/convex/dist/esm/server/impl/filter_builder_impl.js
var mr = Object.defineProperty, yr = /* @__PURE__ */ n((t, e, r) => e in t ? mr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), wr = /* @__PURE__ */ n((t, e, r) => yr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), g = class extends de {
  static {
    n(this, "ExpressionImpl");
  }
  constructor(e) {
    super(), wr(this, "inner"), this.inner = e;
  }
  serialize() {
    return this.inner;
  }
};
function h(t) {
  return t instanceof g ? t.serialize() : { $literal: E(t) };
}
n(h, "serializeExpression");
var pt = {
  //  Comparisons  /////////////////////////////////////////////////////////////
  eq(t, e) {
    return new g({
      $eq: [h(t), h(e)]
    });
  },
  neq(t, e) {
    return new g({
      $neq: [h(t), h(e)]
    });
  },
  lt(t, e) {
    return new g({
      $lt: [h(t), h(e)]
    });
  },
  lte(t, e) {
    return new g({
      $lte: [h(t), h(e)]
    });
  },
  gt(t, e) {
    return new g({
      $gt: [h(t), h(e)]
    });
  },
  gte(t, e) {
    return new g({
      $gte: [h(t), h(e)]
    });
  },
  //  Arithmetic  //////////////////////////////////////////////////////////////
  add(t, e) {
    return new g({
      $add: [h(t), h(e)]
    });
  },
  sub(t, e) {
    return new g({
      $sub: [h(t), h(e)]
    });
  },
  mul(t, e) {
    return new g({
      $mul: [h(t), h(e)]
    });
  },
  div(t, e) {
    return new g({
      $div: [h(t), h(e)]
    });
  },
  mod(t, e) {
    return new g({
      $mod: [h(t), h(e)]
    });
  },
  neg(t) {
    return new g({ $neg: h(t) });
  },
  //  Logic  ///////////////////////////////////////////////////////////////////
  and(...t) {
    return new g({ $and: t.map(h) });
  },
  or(...t) {
    return new g({ $or: t.map(h) });
  },
  not(t) {
    return new g({ $not: h(t) });
  },
  //  Other  ///////////////////////////////////////////////////////////////////
  field(t) {
    return new g({ $field: t });
  }
};

// node_modules/convex/dist/esm/server/index_range_builder.js
var gr = Object.defineProperty, xr = /* @__PURE__ */ n((t, e, r) => e in t ? gr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), br = /* @__PURE__ */ n((t, e, r) => xr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), he = class {
  static {
    n(this, "IndexRange");
  }
  /**
   * @internal
   */
  constructor() {
    br(this, "_isIndexRange");
  }
};

// node_modules/convex/dist/esm/server/impl/index_range_builder_impl.js
var vr = Object.defineProperty, Er = /* @__PURE__ */ n((t, e, r) => e in t ? vr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), dt = /* @__PURE__ */ n((t, e, r) => Er(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), me = class t extends he {
  static {
    n(this, "IndexRangeBuilderImpl");
  }
  constructor(e) {
    super(), dt(this, "rangeExpressions"), dt(this, "isConsumed"), this.rangeExpressions = e, this.isConsumed = !1;
  }
  static new() {
    return new t([]);
  }
  consume() {
    if (this.isConsumed)
      throw new Error(
        "IndexRangeBuilder has already been used! Chain your method calls like `q => q.eq(...).eq(...)`. See https://docs.convex.dev/using/indexes"
      );
    this.isConsumed = !0;
  }
  eq(e, r) {
    return this.consume(), new t(
      this.rangeExpressions.concat({
        type: "Eq",
        fieldPath: e,
        value: E(r)
      })
    );
  }
  gt(e, r) {
    return this.consume(), new t(
      this.rangeExpressions.concat({
        type: "Gt",
        fieldPath: e,
        value: E(r)
      })
    );
  }
  gte(e, r) {
    return this.consume(), new t(
      this.rangeExpressions.concat({
        type: "Gte",
        fieldPath: e,
        value: E(r)
      })
    );
  }
  lt(e, r) {
    return this.consume(), new t(
      this.rangeExpressions.concat({
        type: "Lt",
        fieldPath: e,
        value: E(r)
      })
    );
  }
  lte(e, r) {
    return this.consume(), new t(
      this.rangeExpressions.concat({
        type: "Lte",
        fieldPath: e,
        value: E(r)
      })
    );
  }
  export() {
    return this.consume(), this.rangeExpressions;
  }
};

// node_modules/convex/dist/esm/server/search_filter_builder.js
var Ar = Object.defineProperty, Sr = /* @__PURE__ */ n((t, e, r) => e in t ? Ar(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), Tr = /* @__PURE__ */ n((t, e, r) => Sr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), ye = class {
  static {
    n(this, "SearchFilter");
  }
  /**
   * @internal
   */
  constructor() {
    Tr(this, "_isSearchFilter");
  }
};

// node_modules/convex/dist/esm/server/impl/search_filter_builder_impl.js
var Or = Object.defineProperty, _r = /* @__PURE__ */ n((t, e, r) => e in t ? Or(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), ht = /* @__PURE__ */ n((t, e, r) => _r(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), we = class t extends ye {
  static {
    n(this, "SearchFilterBuilderImpl");
  }
  constructor(e) {
    super(), ht(this, "filters"), ht(this, "isConsumed"), this.filters = e, this.isConsumed = !1;
  }
  static new() {
    return new t([]);
  }
  consume() {
    if (this.isConsumed)
      throw new Error(
        "SearchFilterBuilder has already been used! Chain your method calls like `q => q.search(...).eq(...)`."
      );
    this.isConsumed = !0;
  }
  search(e, r) {
    return l(e, 1, "search", "fieldName"), l(r, 2, "search", "query"), this.consume(), new t(
      this.filters.concat({
        type: "Search",
        fieldPath: e,
        value: r
      })
    );
  }
  eq(e, r) {
    return l(e, 1, "eq", "fieldName"), arguments.length !== 2 && l(r, 2, "search", "value"), this.consume(), new t(
      this.filters.concat({
        type: "Eq",
        fieldPath: e,
        value: E(r)
      })
    );
  }
  export() {
    return this.consume(), this.filters;
  }
};

// node_modules/convex/dist/esm/server/impl/query_impl.js
var Ir = Object.defineProperty, $r = /* @__PURE__ */ n((t, e, r) => e in t ? Ir(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), Ne = /* @__PURE__ */ n((t, e, r) => $r(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), mt = 256, V = class {
  static {
    n(this, "QueryInitializerImpl");
  }
  constructor(e) {
    Ne(this, "tableName"), this.tableName = e;
  }
  withIndex(e, r) {
    l(e, 1, "withIndex", "indexName");
    let o = me.new();
    return r !== void 0 && (o = r(o)), new R({
      source: {
        type: "IndexRange",
        indexName: this.tableName + "." + e,
        range: o.export(),
        order: null
      },
      operators: []
    });
  }
  withSearchIndex(e, r) {
    l(e, 1, "withSearchIndex", "indexName"), l(r, 2, "withSearchIndex", "searchFilter");
    let o = we.new();
    return new R({
      source: {
        type: "Search",
        indexName: this.tableName + "." + e,
        filters: r(o).export()
      },
      operators: []
    });
  }
  fullTableScan() {
    return new R({
      source: {
        type: "FullTableScan",
        tableName: this.tableName,
        order: null
      },
      operators: []
    });
  }
  order(e) {
    return this.fullTableScan().order(e);
  }
  // This is internal API and should not be exposed to developers yet.
  async count() {
    let e = await u("1.0/count", {
      table: this.tableName
    });
    return m(e);
  }
  filter(e) {
    return this.fullTableScan().filter(e);
  }
  limit(e) {
    return this.fullTableScan().limit(e);
  }
  collect() {
    return this.fullTableScan().collect();
  }
  take(e) {
    return this.fullTableScan().take(e);
  }
  paginate(e) {
    return this.fullTableScan().paginate(e);
  }
  first() {
    return this.fullTableScan().first();
  }
  unique() {
    return this.fullTableScan().unique();
  }
  [Symbol.asyncIterator]() {
    return this.fullTableScan()[Symbol.asyncIterator]();
  }
};
function yt(t) {
  throw new Error(
    t === "consumed" ? "This query is closed and can't emit any more values." : "This query has been chained with another operator and can't be reused."
  );
}
n(yt, "throwClosedError");
var R = class t {
  static {
    n(this, "QueryImpl");
  }
  constructor(e) {
    Ne(this, "state"), Ne(this, "tableNameForErrorMessages"), this.state = { type: "preparing", query: e }, e.source.type === "FullTableScan" ? this.tableNameForErrorMessages = e.source.tableName : this.tableNameForErrorMessages = e.source.indexName.split(".")[0];
  }
  takeQuery() {
    if (this.state.type !== "preparing")
      throw new Error(
        "A query can only be chained once and can't be chained after iteration begins."
      );
    let e = this.state.query;
    return this.state = { type: "closed" }, e;
  }
  startQuery() {
    if (this.state.type === "executing")
      throw new Error("Iteration can only begin on a query once.");
    (this.state.type === "closed" || this.state.type === "consumed") && yt(this.state.type);
    let e = this.state.query, { queryId: r } = N("1.0/queryStream", { query: e, version: y });
    return this.state = { type: "executing", queryId: r }, r;
  }
  closeQuery() {
    if (this.state.type === "executing") {
      let e = this.state.queryId;
      N("1.0/queryCleanup", { queryId: e });
    }
    this.state = { type: "consumed" };
  }
  order(e) {
    l(e, 1, "order", "order");
    let r = this.takeQuery();
    if (r.source.type === "Search")
      throw new Error(
        "Search queries must always be in relevance order. Can not set order manually."
      );
    if (r.source.order !== null)
      throw new Error("Queries may only specify order at most once");
    return r.source.order = e, new t(r);
  }
  filter(e) {
    l(e, 1, "filter", "predicate");
    let r = this.takeQuery();
    if (r.operators.length >= mt)
      throw new Error(
        `Can't construct query with more than ${mt} operators`
      );
    return r.operators.push({
      filter: h(e(pt))
    }), new t(r);
  }
  limit(e) {
    l(e, 1, "limit", "n");
    let r = this.takeQuery();
    return r.operators.push({ limit: e }), new t(r);
  }
  [Symbol.asyncIterator]() {
    return this.startQuery(), this;
  }
  async next() {
    (this.state.type === "closed" || this.state.type === "consumed") && yt(this.state.type);
    let e = this.state.type === "preparing" ? this.startQuery() : this.state.queryId, { value: r, done: o } = await u("1.0/queryStreamNext", {
      queryId: e
    });
    return o && this.closeQuery(), { value: m(r), done: o };
  }
  return() {
    return this.closeQuery(), Promise.resolve({ done: !0, value: void 0 });
  }
  async paginate(e) {
    if (l(e, 1, "paginate", "options"), typeof e?.numItems != "number" || e.numItems < 0)
      throw new Error(
        `\`options.numItems\` must be a positive number. Received \`${e?.numItems}\`.`
      );
    let r = this.takeQuery(), o = e.numItems, s = e.cursor, a = e?.endCursor ?? null, i = e.maximumRowsRead ?? null, { page: f, isDone: p, continueCursor: b, splitCursor: k, pageStatus: ve } = await u("1.0/queryPage", {
      query: r,
      cursor: s,
      endCursor: a,
      pageSize: o,
      maximumRowsRead: i,
      maximumBytesRead: e.maximumBytesRead,
      version: y
    });
    return {
      page: f.map((Vt) => m(Vt)),
      isDone: p,
      continueCursor: b,
      splitCursor: k,
      pageStatus: ve
    };
  }
  async collect() {
    let e = [];
    for await (let r of this)
      e.push(r);
    return e;
  }
  async take(e) {
    return l(e, 1, "take", "n"), it(e, 1, "take", "n"), this.limit(e).collect();
  }
  async first() {
    let e = await this.take(1);
    return e.length === 0 ? null : e[0];
  }
  async unique() {
    let e = await this.take(2);
    if (e.length === 0)
      return null;
    if (e.length === 2)
      throw new Error(`unique() query returned more than one result from table ${this.tableNameForErrorMessages}:
 [${e[0]._id}, ${e[1]._id}, ...]`);
    return e[0];
  }
};

// node_modules/convex/dist/esm/server/impl/database_impl.js
async function je(t, e, r) {
  if (l(e, 1, "get", "id"), typeof e != "string")
    throw new Error(
      `Invalid argument \`id\` for \`db.get\`, expected string but got '${typeof e}': ${e}`
    );
  let o = {
    id: w(e),
    isSystem: r,
    version: y,
    table: t
  }, s = await u("1.0/get", o);
  return m(s);
}
n(je, "get");
function Be() {
  let t = /* @__PURE__ */ n((s = !1) => ({
    get: /* @__PURE__ */ n(async (a, i) => i !== void 0 ? await je(a, i, s) : await je(void 0, a, s), "get"),
    query: /* @__PURE__ */ n((a) => new z(a, s).query(), "query"),
    normalizeId: /* @__PURE__ */ n((a, i) => {
      l(a, 1, "normalizeId", "tableName"), l(i, 2, "normalizeId", "id");
      let f = a.startsWith("_");
      if (f !== s)
        throw new Error(
          `${f ? "System" : "User"} tables can only be accessed from db.${s ? "" : "system."}normalizeId().`
        );
      let p = N("1.0/db/normalizeId", {
        table: a,
        idString: i
      });
      return m(p).id;
    }, "normalizeId"),
    // We set the system reader on the next line
    system: null,
    table: /* @__PURE__ */ n((a) => new z(a, s), "table")
  }), "reader"), { system: e, ...r } = t(!0), o = t();
  return o.system = r, o;
}
n(Be, "setupReader");
async function wt(t, e) {
  if (t.startsWith("_"))
    throw new Error("System tables (prefixed with `_`) are read-only.");
  l(t, 1, "insert", "table"), l(e, 2, "insert", "value");
  let r = await u("1.0/insert", {
    table: t,
    value: w(e)
  });
  return m(r)._id;
}
n(wt, "insert");
async function Re(t, e, r) {
  l(e, 1, "patch", "id"), l(r, 2, "patch", "value"), await u("1.0/shallowMerge", {
    id: w(e),
    value: tt(r),
    table: t
  });
}
n(Re, "patch");
async function Fe(t, e, r) {
  l(e, 1, "replace", "id"), l(r, 2, "replace", "value"), await u("1.0/replace", {
    id: w(e),
    value: w(r),
    table: t
  });
}
n(Fe, "replace");
async function qe(t, e) {
  l(e, 1, "delete", "id"), await u("1.0/remove", {
    id: w(e),
    table: t
  });
}
n(qe, "delete_");
function gt() {
  let t = Be();
  return {
    get: t.get,
    query: t.query,
    normalizeId: t.normalizeId,
    system: t.system,
    insert: /* @__PURE__ */ n(async (e, r) => await wt(e, r), "insert"),
    patch: /* @__PURE__ */ n(async (e, r, o) => o !== void 0 ? await Re(e, r, o) : await Re(void 0, e, r), "patch"),
    replace: /* @__PURE__ */ n(async (e, r, o) => o !== void 0 ? await Fe(e, r, o) : await Fe(void 0, e, r), "replace"),
    delete: /* @__PURE__ */ n(async (e, r) => r !== void 0 ? await qe(e, r) : await qe(void 0, e), "delete"),
    table: /* @__PURE__ */ n((e) => new Me(e, !1), "table"),
    vars: {
      commitTs: _e
    }
  };
}
n(gt, "setupWriter");
var z = class {
  static {
    n(this, "TableReader");
  }
  constructor(e, r) {
    this.tableName = e, this.isSystem = r;
  }
  async get(e) {
    return je(this.tableName, e, this.isSystem);
  }
  query() {
    let e = this.tableName.startsWith("_");
    if (e !== this.isSystem)
      throw new Error(
        `${e ? "System" : "User"} tables can only be accessed from db.${this.isSystem ? "" : "system."}query().`
      );
    return new V(this.tableName);
  }
}, Me = class extends z {
  static {
    n(this, "TableWriter");
  }
  async insert(e) {
    return wt(this.tableName, e);
  }
  async patch(e, r) {
    return Re(this.tableName, e, r);
  }
  async replace(e, r) {
    return Fe(this.tableName, e, r);
  }
  async delete(e) {
    return qe(this.tableName, e);
  }
};

// node_modules/convex/dist/esm/server/impl/scheduler_impl.js
function xt() {
  return {
    runAfter: /* @__PURE__ */ n(async (t, e, r) => {
      let o = vt(t, e, r);
      return await u("1.0/schedule", o);
    }, "runAfter"),
    runAt: /* @__PURE__ */ n(async (t, e, r) => {
      let o = Et(
        t,
        e,
        r
      );
      return await u("1.0/schedule", o);
    }, "runAt"),
    cancel: /* @__PURE__ */ n(async (t) => {
      l(t, 1, "cancel", "id");
      let e = { id: w(t) };
      await u("1.0/cancel_job", e);
    }, "cancel")
  };
}
n(xt, "setupMutationScheduler");
function bt(t) {
  return {
    runAfter: /* @__PURE__ */ n(async (e, r, o) => {
      let s = {
        requestId: t,
        ...vt(e, r, o)
      };
      return await u("1.0/actions/schedule", s);
    }, "runAfter"),
    runAt: /* @__PURE__ */ n(async (e, r, o) => {
      let s = {
        requestId: t,
        ...Et(e, r, o)
      };
      return await u("1.0/actions/schedule", s);
    }, "runAt"),
    cancel: /* @__PURE__ */ n(async (e) => {
      l(e, 1, "cancel", "id");
      let r = {
        requestId: t,
        id: w(e)
      };
      return await u("1.0/actions/cancel_job", r);
    }, "cancel")
  };
}
n(bt, "setupActionScheduler");
function vt(t, e, r) {
  if (typeof t != "number")
    throw new Error("`delayMs` must be a number");
  if (!isFinite(t))
    throw new Error("`delayMs` must be a finite number");
  if (t < 0)
    throw new Error("`delayMs` must be non-negative");
  let o = O(r), s = A(e), a = (Date.now() + t) / 1e3;
  return {
    ...s,
    ts: a,
    args: w(o),
    version: y
  };
}
n(vt, "runAfterSyscallArgs");
function Et(t, e, r) {
  let o;
  if (t instanceof Date)
    o = t.valueOf() / 1e3;
  else if (typeof t == "number")
    o = t / 1e3;
  else
    throw new Error("The invoke time must a Date or a timestamp");
  let s = A(e), a = O(r);
  return {
    ...s,
    ts: o,
    args: w(a),
    version: y
  };
}
n(Et, "runAtSyscallArgs");

// node_modules/convex/dist/esm/server/impl/storage_impl.js
function Ue(t) {
  return {
    getUrl: /* @__PURE__ */ n(async (e) => (l(e, 1, "getUrl", "storageId"), await u("1.0/storageGetUrl", {
      requestId: t,
      version: y,
      storageId: e
    })), "getUrl"),
    getMetadata: /* @__PURE__ */ n(async (e) => await u("1.0/storageGetMetadata", {
      requestId: t,
      version: y,
      storageId: e
    }), "getMetadata")
  };
}
n(Ue, "setupStorageReader");
function Ve(t) {
  let e = Ue(t);
  return {
    generateUploadUrl: /* @__PURE__ */ n(async () => await u("1.0/storageGenerateUploadUrl", {
      requestId: t,
      version: y
    }), "generateUploadUrl"),
    delete: /* @__PURE__ */ n(async (r) => {
      await u("1.0/storageDelete", {
        requestId: t,
        version: y,
        storageId: r
      });
    }, "delete"),
    store: /* @__PURE__ */ n(async (r, o) => {
      if (!(r instanceof Blob))
        throw new Error(
          "store() expects a Blob. If you are trying to store a Request, `await request.blob()` will give you the correct input."
        );
      let s = new Uint8Array(await r.arrayBuffer());
      return await u("1.0/storageStore", {
        requestId: t,
        version: y,
        blob: $(s),
        contentType: r.type,
        sha256: o?.sha256
      });
    }, "store"),
    get: /* @__PURE__ */ n(async (r) => {
      let o = await u("1.0/storageGet", {
        requestId: t,
        version: y,
        storageId: r
      });
      return o === null ? null : new Blob([I(o.blob)], {
        type: o.contentType ?? ""
      });
    }, "get"),
    getUrl: e.getUrl,
    getMetadata: e.getMetadata
  };
}
n(Ve, "setupStorageWriter");
function At(t) {
  return {
    ...Ve(t),
    store: /* @__PURE__ */ n(async (r, o) => await j("storage/storeBlob", {
      requestId: t,
      version: y,
      blob: r,
      options: o
    }), "store"),
    get: /* @__PURE__ */ n(async (r) => await j("storage/getBlob", {
      requestId: t,
      version: y,
      storageId: r
    }), "get")
  };
}
n(At, "setupStorageActionWriter");

// node_modules/convex/dist/esm/server/impl/meta_impl.js
async function St() {
  let t;
  try {
    t = await u("1.0/getTransactionMetrics", {});
  } catch (e) {
    throw e.message?.includes("Unknown async operation") ? new Error(
      "getTransactionMetrics() can only be called from a query or mutation. It is not available in actions or outside of a Convex function."
    ) : e;
  }
  return m(t);
}
n(St, "getTransactionMetrics");
async function ke() {
  let { name: t, componentPath: e } = await u(
    "1.0/getFunctionMetadata",
    {}
  );
  return {
    name: t,
    componentPath: e
  };
}
n(ke, "getFunctionMetadata");
async function Je() {
  let t = await u(
    "1.0/getDeploymentMetadata",
    {}
  ), e = m(t);
  return {
    name: e.name,
    region: e.region ?? null,
    class: e.class
  };
}
n(Je, "getDeploymentMetadata");
function Tt() {
  let t = N("1.0/getSnapshotTs", {});
  return m(t);
}
n(Tt, "getSnapshotTs");
async function Ot() {
  let { ip: t, userAgent: e, requestId: r, scheduledFunctionId: o, authToken: s } = await u("1.0/getRequestMetadata", {});
  return { ip: t, userAgent: e, requestId: r, scheduledFunctionId: o, authToken: s };
}
n(Ot, "getRequestMetadata");
function _t(t) {
  return {
    getFunctionMetadata: /* @__PURE__ */ n(async () => ({
      ...await ke(),
      type: "query",
      visibility: t
    }), "getFunctionMetadata"),
    getTransactionMetrics: St,
    getDeploymentMetadata: Je,
    getSnapshotTs: Tt
  };
}
n(_t, "setupQueryMeta");
function It(t) {
  return {
    getFunctionMetadata: /* @__PURE__ */ n(async () => ({
      ...await ke(),
      type: "mutation",
      visibility: t
    }), "getFunctionMetadata"),
    getTransactionMetrics: St,
    getDeploymentMetadata: Je,
    getRequestMetadata: Ot,
    getSnapshotTs: Tt
  };
}
n(It, "setupMutationMeta");
function $t(t) {
  return {
    getFunctionMetadata: /* @__PURE__ */ n(async () => ({
      ...await ke(),
      type: "action",
      visibility: t
    }), "getFunctionMetadata"),
    getDeploymentMetadata: Je,
    getRequestMetadata: Ot
  };
}
n($t, "setupActionMeta");

// node_modules/convex/dist/esm/server/impl/registration_impl.js
async function Cr(t, e, r) {
  let s = m(JSON.parse(e)), a = {
    db: gt(),
    auth: lt(""),
    storage: Ve(""),
    scheduler: xt(),
    meta: It(r),
    runQuery: /* @__PURE__ */ n((f, p, b) => b?.useStaleSnapshot ? ge("snapshotQuery", f, p, b?.transactionLimits) : ge("query", f, p, b?.transactionLimits), "runQuery"),
    runMutation: /* @__PURE__ */ n((f, p, b) => ge("mutation", f, p, b?.transactionLimits), "runMutation")
  }, i = await Le(t, a, s);
  return Ct(i), JSON.stringify(w(i === void 0 ? null : i));
}
n(Cr, "invokeMutation");
function Ct(t) {
  if (t instanceof V || t instanceof R)
    throw new Error(
      "Return value is a Query. Results must be retrieved with `.collect()`, `.take(n), `.unique()`, or `.first()`."
    );
}
n(Ct, "validateReturnValue");
async function Le(t, e, r) {
  let o;
  try {
    o = await Promise.resolve(t(e, ...r));
  } catch (s) {
    throw Pr(s);
  }
  return o;
}
n(Le, "invokeFunction");
function De(t, e) {
  return (r, o) => (globalThis.console.warn(
    `Convex functions should not directly call other Convex functions. Consider calling a helper function instead. e.g. \`export const foo = ${t}(...); await foo(ctx);\` is not supported. See https://docs.convex.dev/production/best-practices/#use-helper-functions-to-write-shared-code`
  ), e(r, o));
}
n(De, "dontCallDirectly");
function Pr(t) {
  if (typeof t == "object" && t !== null && Symbol.for("ConvexError") in t) {
    let e = t;
    return e.data = JSON.stringify(
      w(e.data === void 0 ? null : e.data)
    ), e.ConvexErrorSymbol = Symbol.for("ConvexError"), e;
  } else
    return t;
}
n(Pr, "serializeConvexErrorData");
function Qe() {
  if (typeof window > "u" || window.__convexAllowFunctionsInBrowser)
    return;
  (Object.getOwnPropertyDescriptor(globalThis, "window")?.get?.toString().includes("[native code]") ?? !1) && console.error(
    "Convex functions should not be imported in the browser. This will throw an error in future versions of `convex`. If this is a false negative, please report it to Convex support."
  );
}
n(Qe, "assertNotBrowser");
function Pt(t, e) {
  if (e === void 0)
    throw new Error(
      `A validator is undefined for field "${t}". This is often caused by circular imports. See https://docs.convex.dev/error#undefined-validator for details.`
    );
  return e;
}
n(Pt, "strictReplacer");
function Nt(t) {
  return () => {
    let e = c.any();
    return typeof t == "object" && t.args !== void 0 && (e = M(t.args)), JSON.stringify(e.json, Pt);
  };
}
n(Nt, "exportArgs");
function jt(t) {
  return () => {
    let e;
    return typeof t == "object" && t.returns !== void 0 && (e = M(t.returns)), JSON.stringify(e ? e.json : null, Pt);
  };
}
n(jt, "exportReturns");
var Nr = /* @__PURE__ */ n(((t) => {
  let e = typeof t == "function" ? t : t.handler, r = De(
    "internalMutation",
    e
  );
  return Qe(), r.isMutation = !0, r.isInternal = !0, r.invokeMutation = (o) => Cr(e, o, "internal"), r.exportArgs = Nt(t), r.exportReturns = jt(t), r._handler = e, r;
}), "internalMutationGeneric");
async function jr(t, e, r) {
  let s = m(JSON.parse(e)), a = {
    db: Be(),
    auth: pe(""),
    storage: Ue(""),
    meta: _t(r),
    runQuery: /* @__PURE__ */ n((f, p, b) => {
      if (b?.useStaleSnapshot)
        throw new Error(
          "`useStaleSnapshot` is only supported in mutations, not queries."
        );
      return ge("query", f, p, b?.transactionLimits);
    }, "runQuery")
  }, i = await Le(t, a, s);
  return Ct(i), JSON.stringify(w(i === void 0 ? null : i));
}
n(jr, "invokeQuery");
var Rr = /* @__PURE__ */ n(((t) => {
  let e = typeof t == "function" ? t : t.handler, r = De("internalQuery", e);
  return Qe(), r.isQuery = !0, r.isInternal = !0, r.invokeQuery = (o) => jr(e, o, "internal"), r.exportArgs = Nt(t), r.exportReturns = jt(t), r._handler = e, r;
}), "internalQueryGeneric");
async function Fr(t, e) {
  let s = {
    ...at(""),
    auth: pe(""),
    storage: At(""),
    scheduler: bt(""),
    vectorSearch: ut(""),
    meta: $t("public")
  };
  return await Le(t, s, [e]);
}
n(Fr, "invokeHttpAction");
var qr = /* @__PURE__ */ n((t) => {
  let e = De("httpAction", t);
  return Qe(), e.isHttp = !0, e.invokeHttpAction = (r) => Fr(t, r), e._handler = t, e;
}, "httpActionGeneric");
async function ge(t, e, r, o) {
  let s = O(r), a = {
    udfType: t,
    args: w(s),
    ...A(e)
  };
  o && (a.transactionLimits = o);
  let i = await u("1.0/runUdf", a);
  return m(i);
}
n(ge, "runUdf");

// node_modules/convex/dist/esm/server/api.js
function Mr(t) {
  return { [B]: t };
}
n(Mr, "makeFunctionReference");
function Rt(t = []) {
  let e = {
    get(r, o) {
      if (typeof o == "string") {
        let s = [...t, o];
        return Rt(s);
      } else if (o === B) {
        if (t.length < 2) {
          let i = ["api", ...t].join(".");
          throw new Error(
            `API path is expected to be of the form \`api.moduleName.functionName\`. Found: \`${i}\``
          );
        }
        let s = t.slice(0, -1).join("/"), a = t[t.length - 1];
        return a === "default" ? s : s + ":" + a;
      } else return o === Symbol.toStringTag ? "FunctionReference" : void 0;
    }
  };
  return new Proxy({}, e);
}
n(Rt, "createApi");
var Br = Rt();

// node_modules/convex/dist/esm/server/router.js
var Ur = Object.defineProperty, Vr = /* @__PURE__ */ n((t, e, r) => e in t ? Ur(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), F = /* @__PURE__ */ n((t, e, r) => Vr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), Ft = [
  "GET",
  "POST",
  "PUT",
  "DELETE",
  "OPTIONS",
  "PATCH"
];
function kr(t) {
  return t === "HEAD" ? "GET" : t;
}
n(kr, "normalizeMethod");
var Jr = /* @__PURE__ */ n(() => new xe(), "httpRouter"), xe = class {
  static {
    n(this, "HttpRouter");
  }
  constructor() {
    F(this, "exactRoutes", /* @__PURE__ */ new Map()), F(this, "prefixRoutes", /* @__PURE__ */ new Map()), F(this, "isRouter", !0), F(this, "route", (e) => {
      if (!e.handler) throw new Error("route requires handler");
      if (!e.method) throw new Error("route requires method");
      let { method: r, handler: o } = e;
      if (!Ft.includes(r))
        throw new Error(
          `'${r}' is not an allowed HTTP method (like GET, POST, PUT etc.)`
        );
      if ("path" in e) {
        if ("pathPrefix" in e)
          throw new Error(
            "Invalid httpRouter route: cannot contain both 'path' and 'pathPrefix'"
          );
        if (!e.path.startsWith("/"))
          throw new Error(`path '${e.path}' does not start with a /`);
        if (e.path.startsWith("/.files/") || e.path === "/.files")
          throw new Error(`path '${e.path}' is reserved`);
        let s = this.exactRoutes.has(e.path) ? this.exactRoutes.get(e.path) : /* @__PURE__ */ new Map();
        if (s.has(r))
          throw new Error(
            `Path '${e.path}' for method ${r} already in use`
          );
        s.set(r, o), this.exactRoutes.set(e.path, s);
      } else if ("pathPrefix" in e) {
        if (!e.pathPrefix.startsWith("/"))
          throw new Error(
            `pathPrefix '${e.pathPrefix}' does not start with a /`
          );
        if (!e.pathPrefix.endsWith("/"))
          throw new Error(`pathPrefix ${e.pathPrefix} must end with a /`);
        if (e.pathPrefix.startsWith("/.files/"))
          throw new Error(`pathPrefix '${e.pathPrefix}' is reserved`);
        let s = this.prefixRoutes.get(r) || /* @__PURE__ */ new Map();
        if (s.has(e.pathPrefix))
          throw new Error(
            `${e.method} pathPrefix ${e.pathPrefix} is already defined`
          );
        s.set(e.pathPrefix, o), this.prefixRoutes.set(r, s);
      } else
        throw new Error(
          "Invalid httpRouter route entry: must contain either field 'path' or 'pathPrefix'"
        );
    }), F(this, "getRoutes", () => {
      let r = [...this.exactRoutes.keys()].sort().flatMap(
        (a) => [...this.exactRoutes.get(a).keys()].sort().map(
          (i) => [a, i, this.exactRoutes.get(a).get(i)]
        )
      ), s = [...this.prefixRoutes.keys()].sort().flatMap(
        (a) => [...this.prefixRoutes.get(a).keys()].sort().map(
          (i) => [
            `${i}*`,
            a,
            this.prefixRoutes.get(a).get(i)
          ]
        )
      );
      return [...r, ...s];
    }), F(this, "lookup", (e, r) => {
      r = kr(r);
      let o = this.exactRoutes.get(e)?.get(r);
      if (o) return [o, r, e];
      let a = [...(this.prefixRoutes.get(r) || /* @__PURE__ */ new Map()).entries()].sort(
        ([i, f], [p, b]) => p.length - i.length
      );
      for (let [i, f] of a)
        if (e.startsWith(i))
          return [f, r, `${i}*`];
      return null;
    }), F(this, "runRequest", async (e, r) => {
      let o = j("requestFromConvexJson", {
        convexJson: JSON.parse(e)
      }), s = r;
      (!s || typeof s != "string") && (s = new URL(o.url).pathname);
      let a = o.method, i = this.lookup(s, a);
      if (!i) {
        let ve = new Response(`No HttpAction routed for ${s}`, {
          status: 404
        });
        return JSON.stringify(
          j("convexJsonFromResponse", { response: ve })
        );
      }
      let [f, p, b] = i, k = await f.invokeHttpAction(o);
      return JSON.stringify(
        j("convexJsonFromResponse", { response: k })
      );
    });
  }
};

// node_modules/convex/dist/esm/server/pagination.js
var Bs = c.object({
  numItems: c.number(),
  cursor: c.union(c.string(), c.null()),
  endCursor: c.optional(c.union(c.string(), c.null())),
  id: c.optional(c.number()),
  maximumRowsRead: c.optional(c.number()),
  maximumBytesRead: c.optional(c.number())
});

// node_modules/convex/dist/esm/server/logVars.js
var Dr = Symbol("var.requestId"), Qr = Symbol("var.ip"), Hr = Symbol("var.userAgent"), zr = Symbol("var.now"), Wr = Symbol("var.convexActor"), Gr = {
  [Dr]: "requestId",
  [Qr]: "ip",
  [Hr]: "userAgent",
  [zr]: "now",
  [Wr]: "convexActor"
};

// node_modules/convex/dist/esm/server/schema.js
var Xr = Object.defineProperty, Yr = /* @__PURE__ */ n((t, e, r) => e in t ? Xr(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r, "__defNormalProp"), S = /* @__PURE__ */ n((t, e, r) => Yr(t, typeof e != "symbol" ? e + "" : e, r), "__publicField"), be = class {
  static {
    n(this, "TableDefinition");
  }
  /**
   * @internal
   */
  constructor(e) {
    S(this, "indexes"), S(this, "stagedDbIndexes"), S(this, "searchIndexes"), S(this, "stagedSearchIndexes"), S(this, "vectorIndexes"), S(this, "stagedVectorIndexes"), S(this, "validator"), S(this, "stagedValidator"), this.indexes = [], this.stagedDbIndexes = [], this.searchIndexes = [], this.stagedSearchIndexes = [], this.vectorIndexes = [], this.stagedVectorIndexes = [], this.validator = e;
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
  index(e, r) {
    return Array.isArray(r) ? this.indexes.push({
      indexDescriptor: e,
      fields: r
    }) : r.staged ? this.stagedDbIndexes.push({
      indexDescriptor: e,
      fields: r.fields
    }) : this.indexes.push({
      indexDescriptor: e,
      fields: r.fields
    }), this;
  }
  searchIndex(e, r) {
    return r.staged ? this.stagedSearchIndexes.push({
      indexDescriptor: e,
      searchField: r.searchField,
      filterFields: r.filterFields || []
    }) : this.searchIndexes.push({
      indexDescriptor: e,
      searchField: r.searchField,
      filterFields: r.filterFields || []
    }), this;
  }
  vectorIndex(e, r) {
    return r.staged ? this.stagedVectorIndexes.push({
      indexDescriptor: e,
      vectorField: r.vectorField,
      dimensions: r.dimensions,
      filterFields: r.filterFields || []
    }) : this.vectorIndexes.push({
      indexDescriptor: e,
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
  staged(e) {
    if (this.stagedValidator !== void 0)
      throw new Error("Table cannot have more than one staged validator.");
    if (H(e))
      this.stagedValidator = e;
    else {
      if (this.validator.kind !== "object" && this.validator.kind !== "any")
        throw new Error(
          "Specifying top-level field changes is only supported for simple table definitions. For a table defined with a union or record validator, you must stage a fully defined object or union validator."
        );
      let r = this.validator.kind === "object" ? this.validator.fields : {}, o = Object.fromEntries(
        Object.entries({ ...r, ...e }).filter(
          (s) => s[1] !== void 0
        )
      );
      this.stagedValidator = c.object(o);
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
    let e = this.validator.json;
    if (typeof e != "object")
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
      documentType: e,
      stagedDocumentType: r
    };
  }
};
function He(t) {
  return H(t) ? new be(t) : new be(c.object(t));
}
n(He, "defineTable");
function Mt(t, e) {
  switch (e.kind) {
    case "object":
      return e.extend({
        _id: c.id(t),
        _creationTime: c.number()
      });
    case "union":
      return c.union(
        ...e.members.map(
          (r) => Mt(t, r)
        )
      );
    // `v.any()` already permits the system fields.
    case "any":
      return e;
    default:
      throw new Error(
        `Invalid validator for table "${t}": a table's documents must be objects, or a union of objects (see https://docs.convex.dev/database/schemas)`
      );
  }
}
n(Mt, "addSystemFields");
function Bt(t, e) {
  return Mt(t, e.validator);
}
n(Bt, "docValidator");
function qt(t, e) {
  let r = t.tables[e];
  if (r === void 0)
    throw new Error(
      `Table "${e}" is not in this schema. Tables in this schema: ${Object.keys(
        t.tables
      ).join(", ")}`
    );
  return r;
}
n(qt, "tableInSchema");
var ze = class {
  static {
    n(this, "SchemaDefinition");
  }
  /**
   * @internal
   */
  constructor(e, r) {
    S(this, "tables"), S(this, "strictTableNameTypes"), S(this, "schemaValidation"), this.tables = e, this.schemaValidation = r?.schemaValidation === void 0 ? !0 : r.schemaValidation;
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
  doc(e) {
    return Bt(e, qt(this, e));
  }
  /**
   * The validator for IDs of a table in this schema.
   *
   * Same as `v.id(tableName)`, but only accepts tables in this schema.
   *
   * @param tableName - The name of a table in this schema.
   * @returns A validator matching IDs of that table.
   */
  id(e) {
    return qt(this, e), c.id(e);
  }
  /**
   * Export the contents of this definition.
   *
   * This is called internally by the Convex framework.
   * @internal
   */
  export() {
    return JSON.stringify({
      tables: Object.entries(this.tables).map(([e, r]) => {
        let {
          indexes: o,
          stagedDbIndexes: s,
          searchIndexes: a,
          stagedSearchIndexes: i,
          vectorIndexes: f,
          stagedVectorIndexes: p,
          documentType: b,
          stagedDocumentType: k
        } = r.export();
        return {
          tableName: e,
          indexes: o,
          stagedDbIndexes: s,
          searchIndexes: a,
          stagedSearchIndexes: i,
          vectorIndexes: f,
          stagedVectorIndexes: p,
          documentType: b,
          stagedDocumentType: k
        };
      }),
      schemaValidation: this.schemaValidation
    });
  }
};
function Ut(t, e) {
  return new ze(t, e);
}
n(Ut, "defineSchema");
var di = Ut({
  _scheduled_functions: He({
    name: c.string(),
    args: c.array(c.any()),
    scheduledTime: c.float64(),
    completedTime: c.optional(c.float64()),
    state: c.union(
      c.object({ kind: c.literal("pending") }),
      c.object({ kind: c.literal("inProgress") }),
      c.object({ kind: c.literal("success") }),
      c.object({ kind: c.literal("failed"), error: c.string() }),
      c.object({ kind: c.literal("canceled") })
    )
  }),
  _storage: He({
    sha256: c.string(),
    size: c.float64(),
    contentType: c.optional(c.string())
  })
});

export {
  c as a,
  Nr as b,
  Rr as c,
  qr as d,
  Mr as e,
  Jr as f
};

