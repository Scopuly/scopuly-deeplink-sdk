import { ScopulyPaymentButton, ScopulyQRCode } from "@scopuly/deeplink-react";
import {
  createScopulyPaymentLink,
  createScopulySwapLink,
  openScopulyPayment,
} from "@scopuly/deeplink-sdk";

const DEMO_DESTINATION = "GCCVPYFOHY7ZB7557JKENAX62LUJQOJY53564DQQXWBQYLPACLGT6MQS";

export default function App() {
  const paymentUri = createScopulyPaymentLink({
    destination: DEMO_DESTINATION,
    amount: "25",
    assetCode: "USDC",
    issuer: "GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN",
    memo: "SDK demo — replace with real accounts",
    memoType: "MEMO_TEXT",
  });

  return (
    <main style={{ fontFamily: "system-ui", padding: "2rem", maxWidth: 520 }}>
      <h1 style={{ marginTop: 0 }}>Scopuly Deeplink SDK</h1>
      <p style={{ lineHeight: 1.6 }}>
        Replace the demo Stellar accounts with yours before shipping. Payments use SEP-0007 (
        <code>web+stellar:pay</code>), which Scopuly and other wallets can handle.
      </p>

      <section style={{ marginTop: "2rem" }}>
        <h2>Payment button</h2>
        <ScopulyPaymentButton
          amount="25"
          assetCode="USDC"
          destination={DEMO_DESTINATION}
          issuer="GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN"
          label="Pay 25 USDC"
          memo="SDK demo — replace with real accounts"
          memoType="MEMO_TEXT"
        />
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>QR for the same URI</h2>
        <ScopulyQRCode uri={paymentUri} style={{ width: 220, height: 220 }} />
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Programmatic open</h2>
        <button
          type="button"
          onClick={() =>
            openScopulyPayment({
              destination: DEMO_DESTINATION,
              amount: "10",
              memo: "Button-triggered demo",
              memoType: "MEMO_TEXT",
            })
          }
        >
          Send 10 XLM (demo)
        </button>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Swap shortcut link</h2>
        <p style={{ fontSize: 14, opacity: 0.85 }}>
          Best-effort URL for Scopuly web ({createScopulySwapLink()}).
        </p>
      </section>
    </main>
  );
}
