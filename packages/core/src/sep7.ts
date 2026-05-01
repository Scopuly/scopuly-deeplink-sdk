import type { Sep7PaymentParams } from "./types";

/** Build a SEP-0007 payment URI (`web+stellar:pay?…`). Works with Scopuly and other SEP-0007 wallets. */
export function createSep7PaymentUri(params: Sep7PaymentParams): string {
  const q = new URLSearchParams();
  q.set("destination", params.destination);

  if (params.amount !== undefined && params.amount !== "") {
    q.set("amount", params.amount);
  }

  const native =
    params.assetCode === undefined ||
    params.assetCode === "" ||
    params.assetCode.toUpperCase() === "XLM";

  if (!native) {
    q.set("asset_code", params.assetCode!);
    if (!params.issuer) {
      throw new Error("issuer is required when assetCode is not XLM");
    }
    q.set("asset_issuer", params.issuer);
  }

  if (params.memo !== undefined && params.memo !== "") {
    q.set("memo", params.memo);
    if (params.memoType) {
      q.set("memo_type", params.memoType);
    }
  }

  if (params.msg) q.set("msg", params.msg);
  if (params.callback) q.set("callback", params.callback);
  if (params.networkPassphrase) q.set("network_passphrase", params.networkPassphrase);
  if (params.originDomain) q.set("origin_domain", params.originDomain);
  if (params.signature) q.set("signature", params.signature);

  return `web+stellar:pay?${q.toString()}`;
}
