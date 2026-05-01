import { createScopulyPaymentLink, openScopulyPayment } from "@scopuly/deeplink-sdk";

const destination = "GCCVPYFOHY7ZB7557JKENAX62LUJQOJY53564DQQXWBQYLPACLGT6MQS";

const uri = createScopulyPaymentLink({
  destination,
  amount: "1",
  memo: "Vanilla demo",
  memoType: "MEMO_TEXT",
});

const uriEl = document.querySelector<HTMLParagraphElement>("#uri");
const payEl = document.querySelector<HTMLButtonElement>("#pay");

if (uriEl) uriEl.textContent = uri;
if (payEl) {
  payEl.addEventListener("click", () => {
    openScopulyPayment({
      destination,
      amount: "1",
      memo: "Vanilla demo",
      memoType: "MEMO_TEXT",
    });
  });
}
