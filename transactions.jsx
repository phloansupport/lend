import { createFileRoute } from "@tanstack/react-router";
import { useBorrowerAccount } from "@/hooks/useBorrowerAccount";
import PaymentRow from "@/components/borrower/PaymentRow";
import AppHeader from "@/components/borrower/AppHeader";
import { Receipt } from "lucide-react";

export const Route = createFileRoute("/app/transactions")({
  head: () => ({ meta: [{ title: "Transaction · PHLEND" }] }),
  component: TransactionsPage,
});

function TransactionsPage() {
  const { data } = useBorrowerAccount();
  const payments = data.repayments ?? [];

  return (
    <div className="pb-6">
      <AppHeader
        eyebrow="Activity"
        title="Transaction"
        subtitle="All your loan payments in one list."
      />

      <div className="-mt-8 px-4">
        <div className="divide-y divide-[#EDF1F7] rounded-2xl border border-[#E4EAF2] bg-white px-4 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
          {payments.length === 0 ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1F6FD] text-[#93A2B7]">
                <Receipt className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="mt-3 text-[12.5px] font-semibold text-[#1B2B45]">No transactions yet</p>
              <p className="mt-1 text-[11.5px] text-[#8494AA]">Your repayments will be listed here.</p>
            </div>
          ) : (
            payments.map((payment) => <PaymentRow key={payment.id} payment={payment} />)
          )}
        </div>
      </div>
    </div>
  );
}