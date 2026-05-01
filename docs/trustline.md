# Trustlines & receiving flows

For trustlines, the SDK routes users through Scopuly web receiving/trust UX (`https://scopuly.com/receive`) with explicit `assetCode` and `issuer` parameters.

```ts
import { createScopulyTrustlineLink, openScopulyTrustline } from "@scopuly/deeplink-sdk";

const url = createScopulyTrustlineLink({
  assetCode: "USDC",
  issuer: "G…",
});

openScopulyTrustline({ assetCode: "USDC", issuer: "G…" });
```

Advanced wallets can still construct SEP-0007 `tx` links with `ChangeTrust` XDR directly; this SDK focuses on ergonomic shortcuts for typical web integrations.
