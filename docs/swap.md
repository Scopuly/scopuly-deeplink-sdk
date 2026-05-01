# Swap shortcuts

`createScopulySwapLink` opens the public Scopuly swap surface (`https://scopuly.com/swap`) with optional query hints for selling/buying assets.

```ts
import { createScopulySwapLink, openScopulySwap } from "@scopuly/deeplink-sdk";

const url = createScopulySwapLink({
  selling: { code: "XLM" },
  buying: { code: "USDC", issuer: "G…" },
});

openScopulySwap({
  selling: { code: "XLM" },
  buying: { code: "USDC", issuer: "G…" },
});
```

Query parameter names are **best-effort hints** and may evolve with the Scopuly web app. Override `webBaseUrl` when pointing to staging environments.
