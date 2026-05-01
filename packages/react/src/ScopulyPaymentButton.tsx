import type { Sep7PaymentParams } from "@scopuly/deeplink-sdk";
import { createScopulyPaymentLink } from "@scopuly/deeplink-sdk";

export interface ScopulyPaymentButtonProps extends Sep7PaymentParams {
  /** Visible label for the anchor element. */
  label?: string;
  /** Passed through to the rendered `<a>` element. */
  className?: string;
  /** Opens SEP-0007 URI in a new browsing context when supported. */
  openInNewTab?: boolean;
}

export function ScopulyPaymentButton({
  label = "Pay with Stellar",
  className,
  openInNewTab,
  ...payment
}: ScopulyPaymentButtonProps) {
  const href = createScopulyPaymentLink(payment);

  return (
    <a
      className={className}
      href={href}
      rel="noopener noreferrer"
      target={openInNewTab ? "_blank" : "_self"}
    >
      {label}
    </a>
  );
}
