import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useBorrowerAccount } from "@/hooks/useBorrowerAccount";
import LoanStatus from "@/components/ph/LoanStatus";
import PaymentRow from "@/components/borrower/PaymentRow";
import AppHeader from "@/components/borrower/AppHeader";
import { peso, shortDate } from "@/lib/format";

export const Route = createFileRoute("/app/loans_/$loanId")({
  head: () => ({ meta: [{ title: "Loan details · PHLEND" }] }),
  component: LoanDetailPage,
});

function LoanDetailPage() {
  const { loanId } = Route.useParams();
  const { data } = useBorrowerAccount();
  const loan = (data.loans ?? []).find((row) => row.id === loanId);
  const payments = (data.repayments ?? []).filter((payment) => payment.loan_id === loanId);

  if (!loan) {
    return (
      <div className="px-4 py-6">
        <Link to="/app/loans" className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0068D8]">
          <ArrowLeft className="h-4 w-4" /> Back to loans
        </Link>
        <p className="mt-4 rounded-2xl border border-[#E4EAF2] bg-white px-4 py-8 text-center text-[12px] text-[#8494AA]">
          This loan is not on your account.
        </p>
      </div>
    );
  }

  const total = Number(loan.total_payable || 0);
  const paid = Number(loan.amount_paid || 0);
  const progress = total ? Math.min(100, Math.round((paid / total) * 100)) : 0;

  const advance = loan.kind === "advance";
  const terms = advance
    ? [
        { label: "Amount drawn", value: peso(loan.principal) },
        { label: "Service charge", value: peso(loan.service_charge) },
        { label: "Fees", value: peso(loan.fees_total) },
        { label: "Received", value: peso(loan.net_proceeds) },
        { label: "Total payable", value: peso(loan.total_payable) },
        { label: "Paid so far", value: peso(loan.amount_paid) },
        { label: "Released", value: shortDate(loan.start_date) },
        { label: "Due date", value: shortDate(loan.due_date) },
      ]
    : [
        { label: "Principal", value: peso(loan.principal) },
        { label: "Monthly payment", value: peso(loan.monthly_payment) },
        { label: "Interest / month", value: `${loan.interest_rate}%` },
        { label: "Term", value: `${loan.term_months} months` },
        { label: "Total payable", value: peso(loan.total_payable) },
        { label: "Paid so far", value: peso(loan.amount_paid) },
        { label: "Released", value: shortDate(loan.start_date) },
        { label: "Due date", value: shortDate(loan.due_date) },
      ];

  return (
    <div className="pb-6">
      <AppHeader
        backTo="/app/loans"
        backLabel="My loans"
        eyebrow={loan.reference}
        title={peso(loan.balance)}
        subtitle={`remaining of ${peso(total)}`}
        right={
          <span className="rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ring-white/20">
            {loan.status === "active" ? (progress >= 100 ? "Paid" : "Active") : loan.status === "closed" ? "Closed" : "Cancelled"}
          </span>
        }
      >
        <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-white" style={{ width: `${progress}%` }} />
        </div>
        <p className="tnum mt-2 text-[11px] text-white/55">
          {progress}% paid · due {shortDate(loan.due_date)}
        </p>
      </AppHeader>

      <div className="-mt-8 space-y-3 px-4">
        <div className="rounded-2xl border border-[#E4EAF2] bg-white p-4 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-semibold text-[#0B1B33]">Loan details</h2>
            <LoanStatus loan={loan} />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4">
            {terms.map((item) => (
              <div key={item.label}>
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#93A2B7]">
                  {item.label}
                </dt>
                <dd className="tnum mt-0.5 text-[13px] font-semibold text-[#1B2B45]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-[#E4EAF2] bg-white px-4 py-2 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
          <h2 className="py-2.5 text-[13px] font-semibold text-[#0B1B33]">Payment history</h2>
          <div className="divide-y divide-[#EDF1F7]">
            {payments.length === 0 ? (
              <p className="py-6 text-center text-[12px] text-[#8494AA]">No payments on this loan yet.</p>
            ) : (
              payments.map((payment) => <PaymentRow key={payment.id} payment={payment} />)
            )}
          </div>
        </div>

        {loan.status === "active" ? (
          <Link
            to="/app/pay"
            className="block rounded-xl bg-[#04204A] py-3.5 text-center text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0A3168]"
          >
            Pay this loan
          </Link>
        ) : null}
      </div>
    </div>
  );
}