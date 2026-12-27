/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as _legacy_EVCRMLF3 from "../_legacy/EVCRMLF3.js";
import type * as _legacy_HZLXEGGW from "../_legacy/HZLXEGGW.js";
import type * as _legacy_PNHQFMYI from "../_legacy/PNHQFMYI.js";
import type * as _legacy_R2XPU4H2 from "../_legacy/R2XPU4H2.js";
import type * as _legacy_WGIPA32L from "../_legacy/WGIPA32L.js";
import type * as auth from "../auth.js";
import type * as authCrypto from "../authCrypto.js";
import type * as contacts from "../contacts.js";
import type * as hotel from "../hotel.js";
import type * as http from "../http.js";
import type * as klbAuth from "../klbAuth.js";
import type * as klbHotel from "../klbHotel.js";
import type * as klbRules from "../klbRules.js";
import type * as restaurant from "../restaurant.js";
import type * as restaurantRules from "../restaurantRules.js";
import type * as rules from "../rules.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "_legacy/EVCRMLF3": typeof _legacy_EVCRMLF3;
  "_legacy/HZLXEGGW": typeof _legacy_HZLXEGGW;
  "_legacy/PNHQFMYI": typeof _legacy_PNHQFMYI;
  "_legacy/R2XPU4H2": typeof _legacy_R2XPU4H2;
  "_legacy/WGIPA32L": typeof _legacy_WGIPA32L;
  auth: typeof auth;
  authCrypto: typeof authCrypto;
  contacts: typeof contacts;
  hotel: typeof hotel;
  http: typeof http;
  klbAuth: typeof klbAuth;
  klbHotel: typeof klbHotel;
  klbRules: typeof klbRules;
  restaurant: typeof restaurant;
  restaurantRules: typeof restaurantRules;
  rules: typeof rules;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
