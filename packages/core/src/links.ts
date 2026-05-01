import type {
  ScopulyAccountParams,
  ScopulyAssetParams,
  ScopulySwapParams,
  ScopulyTrustlineParams,
  Sep7PaymentParams,
  StellarAssetRef,
} from "./types";
import { assertAccountId, assertAssetCode, assertIssuerIfPresent } from "./validators";
import { createSep7PaymentUri } from "./sep7";

export const DEFAULT_SCOPULY_WEB_BASE = "https://scopuly.com";

function normalizeBase(base?: string): string {
  const b = base?.trim() || DEFAULT_SCOPULY_WEB_BASE;
  return b.endsWith("/") ? b.slice(0, -1) : b;
}

function assetPairQuery(prefix: string, asset?: StellarAssetRef): Record<string, string> {
  if (!asset) return {};
  const codeKey = `${prefix}AssetCode`;
  const issuerKey = `${prefix}AssetIssuer`;
  const out: Record<string, string> = { [codeKey]: asset.code };
  if (asset.issuer) out[issuerKey] = asset.issuer;
  return out;
}

/** Alias matching the README API; returns SEP-0007 payment URI. */
export function createScopulyPaymentLink(params: Sep7PaymentParams): string {
  assertAccountId(params.destination, "destination");
  assertIssuerIfPresent(params.issuer);
  return createSep7PaymentUri(params);
}

/** Best-effort URL for Scopuly swap UI (`/swap`). Query keys are hints only—confirm against live Scopuly behaviour. */
export function createScopulySwapLink(params: ScopulySwapParams = {}): string {
  const base = normalizeBase(params.webBaseUrl);
  const url = new URL(`${base}/swap`);

  Object.entries(assetPairQuery("sell", params.selling)).forEach(([k, v]) =>
    url.searchParams.set(k, v),
  );
  Object.entries(assetPairQuery("buy", params.buying)).forEach(([k, v]) =>
    url.searchParams.set(k, v),
  );

  if (params.extraQuery) {
    for (const [k, v] of Object.entries(params.extraQuery)) {
      if (v !== undefined && v !== "") url.searchParams.set(k, v);
    }
  }

  return url.toString();
}

/** Best-effort URL to guide trustline flows (`/receive` surfaces receiving/trust UX on Scopuly web). */
export function createScopulyTrustlineLink(params: ScopulyTrustlineParams): string {
  assertAssetCode(params.assetCode);
  assertAccountId(params.issuer, "issuer");
  const base = normalizeBase(params.webBaseUrl);
  const url = new URL(`${base}/receive`);
  url.searchParams.set("assetCode", params.assetCode);
  url.searchParams.set("issuer", params.issuer);

  if (params.extraQuery) {
    for (const [k, v] of Object.entries(params.extraQuery)) {
      if (v !== undefined && v !== "") url.searchParams.set(k, v);
    }
  }

  return url.toString();
}

/** Deep link style asset descriptor used by explorers (`CODE-ISSUER`). */
export function formatStellarAssetDescriptor(assetCode: string, issuer: string): string {
  assertAssetCode(assetCode);
  assertAccountId(issuer, "issuer");
  return `${assetCode}-${issuer}`;
}

/** Explorer-friendly asset URL on Scopuly (`/explorer/asset/{CODE}-{ISSUER}` pattern—verify in production). */
export function createScopulyAssetLink(params: ScopulyAssetParams): string {
  assertAssetCode(params.assetCode);
  assertAccountId(params.issuer, "issuer");
  const base = normalizeBase(params.webBaseUrl);
  const descriptor = formatStellarAssetDescriptor(params.assetCode, params.issuer);
  const url = new URL(`${base}/explorer/asset/${encodeURIComponent(descriptor)}`);

  if (params.extraQuery) {
    for (const [k, v] of Object.entries(params.extraQuery)) {
      if (v !== undefined && v !== "") url.searchParams.set(k, v);
    }
  }

  return url.toString();
}

/** Explorer-friendly account URL (`/explorer/account/{G…}` pattern—verify in production). */
export function createScopulyAccountLink(params: ScopulyAccountParams): string {
  assertAccountId(params.accountId, "accountId");
  const base = normalizeBase(params.webBaseUrl);
  const url = new URL(`${base}/explorer/account/${encodeURIComponent(params.accountId)}`);

  if (params.extraQuery) {
    for (const [k, v] of Object.entries(params.extraQuery)) {
      if (v !== undefined && v !== "") url.searchParams.set(k, v);
    }
  }

  return url.toString();
}
