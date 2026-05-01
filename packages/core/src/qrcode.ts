import QRCode from "qrcode";

/** PNG data URL encoding Stellar / wallet URIs (SEP-0007 `web+stellar:` links work well in QR scanners). */
export async function createScopulyQRCodeDataUrl(uri: string): Promise<string> {
  return QRCode.toDataURL(uri, {
    errorCorrectionLevel: "M",
    margin: 2,
    scale: 6,
    type: "image/png",
  });
}
