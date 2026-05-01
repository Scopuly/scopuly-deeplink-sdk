"use client";

import { ScopulyPaymentButton } from "@scopuly/deeplink-react";

const DEMO_DESTINATION = "GCCVPYFOHY7ZB7557JKENAX62LUJQOJY53564DQQXWBQYLPACLGT6MQS";

export default function Home() {
  return (
    <main style={{ padding: "2rem", maxWidth: 640 }}>
      <h1 style={{ marginTop: 0 }}>Next.js + @scopuly/deeplink-react</h1>
      <p style={{ lineHeight: 1.6 }}>
        This page is a Client Component so payment anchors run in the browser. Keep sensitive params out of SSR.
      </p>
      <ScopulyPaymentButton
        amount="5"
        destination={DEMO_DESTINATION}
        label="Pay 5 XLM (demo)"
        memo="Next.js demo"
        memoType="MEMO_TEXT"
      />
    </main>
  );
}
