/** SEP-0007 memo types for payment URIs. */
export type MemoType = "MEMO_TEXT" | "MEMO_ID" | "MEMO_HASH" | "MEMO_RETURN";

/** Parameters for a SEP-0007 `pay` URI (`web+stellar:pay?…`). */
export interface Sep7PaymentParams {
  destination: string;
  amount?: string;
  assetCode?: string;
  issuer?: string;
  memo?: string;
  memoType?: MemoType;
  msg?: string;
  callback?: string;
  networkPassphrase?: string;
  originDomain?: string;
  signature?: string;
}

/** Options shared across open/link helpers. */
export interface ScopulySdkOptions {
  /** Base URL for Scopuly web flows (swap, explorer-style shortcuts). Default `https://scopuly.com`. */
  webBaseUrl?: string;
}

/** Swap shortcut parameters (best-effort query hints for Scopuly web). */
export interface ScopulySwapParams extends ScopulySdkOptions {
  /** Asset user sells (omit issuer for native XLM). */
  selling?: StellarAssetRef;
  /** Asset user buys (omit issuer for native XLM). */
  buying?: StellarAssetRef;
  /** Optional extra query params forwarded to the swap URL. */
  extraQuery?: Record<string, string | undefined>;
}

/** Trustline shortcut parameters (best-effort query hints for Scopuly web). */
export interface ScopulyTrustlineParams extends ScopulySdkOptions {
  assetCode: string;
  issuer: string;
  extraQuery?: Record<string, string | undefined>;
}

/** Asset page shortcut parameters. */
export interface ScopulyAssetParams extends ScopulySdkOptions {
  assetCode: string;
  issuer: string;
  extraQuery?: Record<string, string | undefined>;
}

/** Account shortcut parameters. */
export interface ScopulyAccountParams extends ScopulySdkOptions {
  accountId: string;
  extraQuery?: Record<string, string | undefined>;
}

export interface StellarAssetRef {
  code: string;
  issuer?: string;
}

/** Browser / WebView behaviour when launching a URI. */
export interface OpenUriOptions {
  target?: "_self" | "_blank";
}
