import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useBorrowerAccount } from "@/hooks/useBorrowerAccount";
import AppHeader from "@/components/borrower/AppHeader";
import { peso, shortDate } from "@/lib/format";

export const Route = createFileRoute("/app/pay")({
  head: () => ({ meta: [{ title: "Pay loan · PHLEND" }] }),
  component: PayPage,
});

const STEPS = [
  "Open GCash or your bank app and choose Send Money.",
  "Send the amount due to the collection account given by your loan officer.",
  "Put your loan reference in the message, then keep the receipt.",
];

function PayPage() {
  const { data } = useBorrowerAccount();
  const [copied, setCopied] = useState(false);
  const loan = (data.loans ?? []).find((row) => row.status === "active");
  const amount = loan ? Math.min(Number(loan.monthly_payment || 0), Number(loan.balance || 0)) : 0;

  const copy = async () => {
    await navigator.clipboard.writeText(loan.reference);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="pb-6">
      <AppHeader
        backTo="/app"
        backLabel="Loan"
        eyebrow="Repayment"
        title="Pay your loan"
        subtitle="Settle your monthly due in a few steps."
      />

      {loan ? (
        <div className="-mt-8 space-y-3 px-4">
          <div className="rounded-2xl border border-[#E4EAF2] bg-white p-5 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#93A2B7]">Amount due</p>
            <p className="tnum mt-1 font-display text-[30px] font-bold tracking-[-0.03em] text-[#04204A]">
              {peso(amount)}
            </p>
            <p className="tnum mt-1 text-[12px] text-[#8494AA]">
              Due {shortDate(loan.due_date)} · balance {peso(loan.balance)}
            </p>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F7FAFD] px-3 py-2.5">
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#93A2B7]">
                  Your reference
                </p>
                <p className="mt-0.5 font-mono text-[13px] font-semibold text-[#1B2B45]">{loan.reference}</p>
              </div>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EF] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0068D8]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4EAF2] bg-white p-4 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
            <h2 className="text-[13px] font-semibold text-[#0B1B33]">How to pay</h2>
            <ol className="mt-3 space-y-3">
              {STEPS.map((step, index) => (
                <li key={step} className="flex gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4FF] text-[11px] font-semibold text-[#0068D8]">
                    {index + 1}
                  </span>
                  <p className="text-[12px] leading-[1.7] text-[#5B6B80]">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-3 rounded-xl bg-[#FFF5E5] px-3 py-2.5 text-[11px] leading-relaxed text-[#9A6400]">
              Payments are posted to your loan within 1 business day after your receipt is confirmed.
            </p>
          </div>
        </div>
      ) : (
        <div className="-mt-8 px-4">
          <div className="rounded-2xl border border-[#E4EAF2] bg-white p-6 text-center shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
            <p className="text-[15px] font-semibold text-[#0B1B33]">You are all paid up</p>
            <p className="mt-1 text-[12px] text-[#8494AA]">There is no active loan to pay right now.</p>
          </div>
        </div>
      )}
    </div>
  );
}