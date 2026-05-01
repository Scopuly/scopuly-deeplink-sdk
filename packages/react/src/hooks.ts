import { useEffect, useMemo, useState } from "react";
import type { Sep7PaymentParams } from "@scopuly/deeplink-sdk";
import { createScopulyPaymentLink, createScopulyQRCodeDataUrl } from "@scopuly/deeplink-sdk";

export function useScopulyPaymentLink(params: Sep7PaymentParams): string {
  return useMemo(() => createScopulyPaymentLink(params), [
    params.amount,
    params.assetCode,
    params.callback,
    params.destination,
    params.issuer,
    params.memo,
    params.memoType,
    params.msg,
    params.networkPassphrase,
    params.originDomain,
    params.signature,
  ]);
}

export function useScopulyQRCode(uri: string | undefined): {
  dataUrl: string | undefined;
  error: Error | undefined;
} {
  const [dataUrl, setDataUrl] = useState<string | undefined>();
  const [error, setError] = useState<Error | undefined>();

  useEffect(() => {
    let cancelled = false;
    setError(undefined);

    if (!uri) {
      setDataUrl(undefined);
      return undefined;
    }

    createScopulyQRCodeDataUrl(uri)
      .then((png) => {
        if (!cancelled) setDataUrl(png);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err : new Error(String(err)));
      });

    return () => {
      cancelled = true;
    };
  }, [uri]);

  return { dataUrl, error };
}
