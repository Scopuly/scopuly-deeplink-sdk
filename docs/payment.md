# SEP-0007 payments (`web+stellar:pay`)

Payments are encoded with [SEP-0007](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0007.md) `pay` URIs so any compliant wallet (including Scopuly) can fulfill them.

```ts
import { createScopulyPaymentLink, openScopulyPayment } from "@scopuly/deeplink-sdk";

const uri = createScopulyPaymentLink({
  destination: "G…",
  amount: "25",
  assetCode: "USDC",
  issuer: "G…",
  memo: "Order #1024",
  memoType: "MEMO_TEXT",
});

openScopulyPayment({
  destination: "G…",
  amount: "25",
  assetCode: "USDC",
  issuer: "G…",
  memo: "Order #1024",
  memoType: "MEMO_TEXT",
});
```

For QR invoices, reuse the same URI with `createScopulyQRCodeDataUrl(uri)` or the `ScopulyQRCode` React component.

Optional fields such as `callback`, `originDomain`, `signature`, and `networkPassphrase` follow SEP-0007; refer to the proposal for signing rules when using `originDomain`/`signature`.
