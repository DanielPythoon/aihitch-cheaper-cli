#!/usr/bin/env python3
"""Deterministic fixture repo for the aihitch cheaper-CLI benchmark.
Creates a mid-size TypeScript-ish service. Exactly one file holds the answer.
"""
import os, sys, textwrap, random

ROOT = sys.argv[1]
random.seed(20260820)

MODULES = [
    ("src/http/router.ts", "Router"), ("src/http/middleware.ts", "Middleware"),
    ("src/http/errors.ts", "HttpErrors"), ("src/cart/cart.ts", "Cart"),
    ("src/cart/lineItem.ts", "LineItem"), ("src/cart/totals.ts", "Totals"),
    ("src/checkout/session.ts", "CheckoutSession"), ("src/checkout/steps.ts", "CheckoutSteps"),
    ("src/checkout/finalize.ts", "Finalize"), ("src/payment/gateway.ts", "Gateway"),
    ("src/payment/tokens.ts", "PaymentTokens"), ("src/payment/refund.ts", "Refund"),
    ("src/inventory/stock.ts", "Stock"), ("src/inventory/reserve.ts", "Reserve"),
    ("src/shipping/rates.ts", "Rates"), ("src/shipping/zones.ts", "Zones"),
    ("src/user/account.ts", "Account"), ("src/user/session.ts", "UserSession"),
    ("src/user/consent.ts", "Consent"), ("src/audit/trail.ts", "Trail"),
    ("src/audit/redact.ts", "Redact"), ("src/config/env.ts", "EnvConfig"),
    ("src/util/clock.ts", "Clock"), ("src/util/result.ts", "ResultType"),
]

FILLER = """
export interface {n}Options {{
  traceId: string;
  locale: string;
  strict?: boolean;
}}

export class {n} {{
  private readonly cache = new Map<string, unknown>();

  constructor(private readonly opts: {n}Options) {{}}

  /** Normalises an inbound record before it reaches the domain layer. */
  normalise(input: Record<string, unknown>): Record<string, unknown> {{
    const out: Record<string, unknown> = {{}};
    for (const [k, v] of Object.entries(input)) {{
      if (v === null || v === undefined) continue;
      out[k.trim().toLowerCase()] = typeof v === "string" ? v.trim() : v;
    }}
    return out;
  }}

  /** Reads a cached projection, recomputing on miss. */
  project<T>(key: string, compute: () => T): T {{
    if (this.cache.has(key)) return this.cache.get(key) as T;
    const value = compute();
    this.cache.set(key, value);
    return value;
  }}

  /** Emits a structured diagnostic for the {n} subsystem. */
  diagnose(stage: string, detail?: string): string {{
    const parts = ["{n}", stage, this.opts.traceId];
    if (detail) parts.push(detail);
    return parts.join(":");
  }}

  /** Applies the subsystem's strictness policy to a candidate value. */
  enforce(value: number, floor: number, ceiling: number): number {{
    if (!this.opts.strict) return value;
    if (value < floor) return floor;
    if (value > ceiling) return ceiling;
    return value;
  }}

  /** Builds the outbound envelope consumed by the transport layer. */
  envelope(payload: unknown): {{ kind: string; payload: unknown; locale: string }} {{
    return {{ kind: "{n}", payload, locale: this.opts.locale }};
  }}
}}

export function make{n}(traceId: string, locale = "en-GB"): {n} {{
  return new {n}({{ traceId, locale, strict: true }});
}}

export const {n}_DEFAULTS = {{
  retries: 3,
  timeoutMs: 4_000,
  backoffMs: 250,
}} as const;
"""

# The single file that actually answers the benchmark question.
ANSWER_PATH = "src/promo/redeemGuard.ts"
ANSWER = '''
import { Clock } from "../util/clock";

export type RedeemRejection =
  | "CODE_EXPIRED"
  | "CODE_ALREADY_USED"
  | "CART_BELOW_MINIMUM";

export interface RedeemContext {
  code: string;
  cartSubtotalMinor: number;
  redemptionCount: number;
  expiresAt: number;
}

/**
 * The single gate every discount code passes through before checkout is
 * allowed to finalise. Called from CheckoutSteps.applyPromotion.
 */
export function guardRedemption(
  ctx: RedeemContext,
  clock: Clock,
): { ok: true } | { ok: false; reason: RedeemRejection } {
  if (ctx.expiresAt <= clock.nowMs()) {
    return { ok: false, reason: "CODE_EXPIRED" };
  }
  if (ctx.redemptionCount >= 1) {
    return { ok: false, reason: "CODE_ALREADY_USED" };
  }
  if (ctx.cartSubtotalMinor < 2_500) {
    return { ok: false, reason: "CART_BELOW_MINIMUM" };
  }
  return { ok: true };
}
'''

def write(path, body):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w") as f:
        f.write(body.lstrip() + "\n")

for path, name in MODULES:
    write(path, FILLER.format(n=name))
write(ANSWER_PATH, ANSWER)
write("README.md", "# checkout-service\n\nInternal order pipeline. Nothing here is real.\n")
write("package.json", '{\n  "name": "checkout-service",\n  "private": true\n}\n')
print(f"{len(MODULES)+3} files written to {ROOT}")
