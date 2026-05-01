const ACCOUNT_ID_REGEX = /^G[A-Z2-7]{55}$/;
const ISSUER_REGEX = ACCOUNT_ID_REGEX;

export function assertAccountId(value: string, fieldName = "accountId"): void {
  if (!ACCOUNT_ID_REGEX.test(value)) {
    throw new Error(`${fieldName} must be a valid Stellar account ID`);
  }
}

export function assertIssuerIfPresent(value: string | undefined): void {
  if (value === undefined || value === "") return;
  if (!ISSUER_REGEX.test(value)) {
    throw new Error("issuer must be a valid Stellar account ID");
  }
}

export function assertAssetCode(code: string): void {
  if (!code || code.length > 12) {
    throw new Error("assetCode must be a non-empty string up to 12 characters");
  }
}
