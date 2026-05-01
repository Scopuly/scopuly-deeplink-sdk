import type { CSSProperties } from "react";
import { useScopulyQRCode } from "./hooks";

export interface ScopulyQRCodeProps {
  /** Typically a SEP-0007 URI (`web+stellar:pay?…`). */
  uri: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
}

export function ScopulyQRCode({ uri, alt = "Stellar payment QR", className, style }: ScopulyQRCodeProps) {
  const { dataUrl, error } = useScopulyQRCode(uri);

  if (error) {
    return (
      <div className={className} style={style}>
        Failed to render QR code
      </div>
    );
  }

  if (!dataUrl) {
    return (
      <div className={className} style={style}>
        Generating QR…
      </div>
    );
  }

  return <img alt={alt} className={className} src={dataUrl} style={style} />;
}
