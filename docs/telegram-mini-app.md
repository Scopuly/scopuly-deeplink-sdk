# Telegram Mini Apps

Telegram Mini Apps run inside Telegram’s WebView. Use Telegram’s APIs to open HTTPS payment links or SEP-0007 URIs instead of manipulating `window.location` directly.

```ts
import { createScopulyPaymentLink } from "@scopuly/deeplink-sdk";

declare const Telegram: any;

const uri = createScopulyPaymentLink({
  destination: "G…",
  amount: "10",
  memo: "tg-order-123",
  memoType: "MEMO_TEXT",
});

Telegram.WebApp.openLink(uri);
```

Tips:

- Prefer HTTPS landing pages that explain the payment when deeplinking out to wallets.
- Test both iOS and Android Telegram clients; protocol handlers behave differently across WebViews.
- Keep QR fallbacks (`createScopulyQRCodeDataUrl`) for desktop Telegram sessions without mobile wallet handoff.
