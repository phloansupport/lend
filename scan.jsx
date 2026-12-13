import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { phPayQr } from "@/lib/loan-fns";
import { parseQrPayload } from "@/lib/qr-payload";
import QrScanner from "@/components/borrower/scan/QrScanner";
import PayAmountCard from "@/components/borrower/scan/PayAmountCard";
import PayConfirmCard from "@/components/borrower/scan/PayConfirmCard";
import PayReceiptCard from "@/components/borrower/scan/PayReceiptCard";
import AppHeader from "@/components/borrower/AppHeader";

export const Route = createFileRoute("/app/scan")({
  head: () => ({ meta: [{ title: "Scan to pay · PHLEND" }] }),
  component: ScanPage,
});

const STEPS = ["scan", "amount", "confirm", "receipt"];

const TITLES = {
  scan: "Scan to pay",
  amount: "Enter amount",
  confirm: "Confirm payment",
  receipt: "Payment sent",
};

function ScanPage() {
  const navigate = useNavigate();

  const [step, setStep] = useState("scan");
  const [qrString, setQrString] = useState("");
  const [payload, setPayload] = useState(null);
  const [amount, setAmount] = useState("");
  const [txn, setTxn] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const recipient = payload?.account_name || payload?.institution || "Scanned recipient";

  const handleResult = (value) => {
    const text = String(value || "").trim();
    const parsed = parseQrPayload(text) ?? (/^000201/.test(text) ? { account_name: "", institution: "", account_number: "", amount: null } : null);
    if (!parsed) {
      setNotice("That code is not a payment QR. Try a QR Ph, GCash, Maya or bank code.");
      return;
    }
    setQrString(text);
    setPayload(parsed);
    setNotice("");
    setError("");
    setAmount(parsed.amount ? String(parsed.amount) : "");
    setStep("amount");
  };

  const pay = async () => {
    setBusy(true);
    setError("");
    try {
      const result = await phPayQr({
        data: { qr_string: qrString, amount: Number(amount), description: `QR payment to ${recipient}` },
      });
      setTxn(result);
      setStep("receipt");
    } catch (err) {
      setError(err?.message || "The payment could not be sent.");
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setStep("scan");
    setQrString("");
    setPayload(null);
    setAmount("");
    setTxn(null);
    setError("");
    setNotice("");
  };

  return (
    <div className="pb-6">
      <AppHeader
        eyebrow="Pay by QR"
        title={TITLES[step]}
        subtitle={
          step === "scan"
            ? "Point your camera at any QR Ph, GCash, Maya or bank code."
            : "Pay straight from your PHLEND account."
        }
        right={
          <span className="rounded-full bg-white/12 px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ring-white/20">
            {STEPS.indexOf(step) + 1} of {STEPS.length}
          </span>
        }
      >
        <div className="flex gap-1.5">
          {STEPS.map((item) => (
            <span
              key={item}
              className={`h-1 flex-1 rounded-full ${STEPS.indexOf(item) <= STEPS.indexOf(step) ? "bg-white" : "bg-white/20"}`}
            />
          ))}
        </div>
      </AppHeader>

      <div className="-mt-8 space-y-3 px-4">
        {step === "scan" ? <QrScanner onResult={handleResult} notice={notice} /> : null}

        {step === "amount" ? (
          <PayAmountCard
            recipient={recipient}
            amount={amount}
            setAmount={setAmount}
            error={error}
            onContinue={() => {
              setError("");
              setStep("confirm");
            }}
          />
        ) : null}

        {step === "confirm" ? (
          <PayConfirmCard
            payload={payload}
            recipient={recipient}
            amount={Number(amount)}
            busy={busy}
            error={error}
            onPay={pay}
            onCancel={() => setStep("amount")}
          />
        ) : null}

        {step === "receipt" && txn ? (
          <PayReceiptCard txn={txn} recipient={recipient} onDone={reset} />
        ) : null}

        {step !== "scan" && step !== "receipt" ? (
          <button
            type="button"
            onClick={() => navigate({ to: "/app" })}
            className="w-full rounded-xl py-2.5 text-[12px] font-semibold text-[#5B6B80]"
          >
            Back to home
          </button>
        ) : null}
      </div>
    </div>
  );
}