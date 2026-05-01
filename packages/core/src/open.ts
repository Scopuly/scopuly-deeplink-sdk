import type { OpenUriOptions, Sep7PaymentParams } from "./types";
import {
  createScopulyAccountLink,
  createScopulyAssetLink,
  createScopulyPaymentLink,
  createScopulySwapLink,
  createScopulyTrustlineLink,
} from "./links";
import type {
  ScopulyAccountParams,
  ScopulyAssetParams,
  ScopulySwapParams,
  ScopulyTrustlineParams,
} from "./types";

/** Custom schemes behave like clicking `<a href>`; `location.assign` often blanks the tab. */
function openViaAnchor(uri: string, target: "_self" | "_blank"): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const a = document.createElement("a");
  a.href = uri;
  a.rel = "noopener noreferrer";
  if (target === "_blank") a.target = "_blank";

  a.style.display = "none";
  const parent = document.body ?? document.documentElement;
  parent.appendChild(a);
  a.click();
  a.remove();
}

function isSep7WalletScheme(uri: string): boolean {
  return /^web\+stellar:/i.test(uri) || /^stellar:/i.test(uri);
}

/** Navigate to a URI inside a browser or embedded WebView. */
export function openUri(uri: string, options?: OpenUriOptions): void {
  if (typeof window === "undefined") return;

  const target = options?.target ?? "_self";

  if (isSep7WalletScheme(uri)) {
    openViaAnchor(uri, target);
    return;
  }

  if (target === "_blank") {
    window.open(uri, "_blank", "noopener,noreferrer");
    return;
  }

  window.location.assign(uri);
}

export function openScopulyPayment(params: Sep7PaymentParams, options?: OpenUriOptions): void {
  openUri(createScopulyPaymentLink(params), options);
}

export function openScopulySwap(params?: ScopulySwapParams, options?: OpenUriOptions): void {
  openUri(createScopulySwapLink(params), options);
}

export function openScopulyTrustline(params: ScopulyTrustlineParams, options?: OpenUriOptions): void {
  openUri(createScopulyTrustlineLink(params), options);
}

export function openScopulyAsset(params: ScopulyAssetParams, options?: OpenUriOptions): void {
  openUri(createScopulyAssetLink(params), options);
}

export function openScopulyAccount(params: ScopulyAccountParams, options?: OpenUriOptions): void {
  openUri(createScopulyAccountLink(params), options);
}
