# Scopuly Deeplink SDK

Open-source TypeScript SDK for integrating Scopuly Wallet and SEP-0007 Stellar flows into dApps, marketing sites, payment pages, and Telegram Mini Apps.

**Bring Stellar payments, assets, and DeFi shortcuts to your users with one click.**

## Packages

| Package                    | Purpose                                              |
| -------------------------- | ---------------------------------------------------- |
| `@scopuly/deeplink-sdk`    | SEP-0007 helpers, QR PNG data URLs, browser openers |
| `@scopuly/deeplink-react`  | Ready-made React components + hooks                  |

## Quick start

```bash
npm install @scopuly/deeplink-sdk
```

```ts
import { openScopulyPayment } from "@scopuly/deeplink-sdk";

openScopulyPayment({
  destination: "G…",
  assetCode: "USDC",
  issuer: "G…",
  amount: "25",
  memo: "Order #1024",
  memoType: "MEMO_TEXT",
});
```

### React

```bash
npm install @scopuly/deeplink-react
```

```tsx
import { ScopulyPaymentButton } from "@scopuly/deeplink-react";

export default function Checkout() {
  return (
    <ScopulyPaymentButton
      destination="G…"
      assetCode="USDC"
      issuer="G…"
      amount="25"
      memo="Order #1024"
      memoType="MEMO_TEXT"
      label="Pay with Stellar"
    />
  );
}
```

## API overview

Core helpers:

- `createScopulyPaymentLink` / `openScopulyPayment` — SEP-0007 `web+stellar:pay`
- `createScopulySwapLink` / `openScopulySwap` — Scopuly web `/swap` shortcut
- `createScopulyTrustlineLink` / `openScopulyTrustline` — Scopuly web `/receive` shortcut
- `createScopulyAssetLink` / `openScopulyAsset` — explorer-style asset shortcut
- `createScopulyAccountLink` / `openScopulyAccount` — explorer-style account shortcut
- `createScopulyQRCodeDataUrl` — PNG data URL suitable for `<img>` tags

React helpers:

- `ScopulyPaymentButton`
- `ScopulyQRCode`
- `useScopulyPaymentLink`
- `useScopulyQRCode`

## Documentation

- [`docs/payment.md`](docs/payment.md)
- [`docs/swap.md`](docs/swap.md)
- [`docs/trustline.md`](docs/trustline.md)
- [`docs/telegram-mini-app.md`](docs/telegram-mini-app.md)

## Examples

From the repo root:

```bash
npm install
npm run build
```

Run demos:

```bash
cd examples/react-vite && npm run dev
cd examples/vanilla-html && npm run dev
cd examples/nextjs && npm run dev
```

Build verification for CI:

```bash
npm run build
npm run build:examples
npm run typecheck
```

## Contributing

Issues and PRs are welcome. Please validate payment URIs against SEP-0007 and confirm Scopuly web shortcuts (`/swap`, `/receive`, explorer paths) against production URLs before relying on them in user-facing flows.

## License

MIT — see [`LICENSE`](LICENSE).
