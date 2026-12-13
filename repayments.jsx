import { createFileRoute, Link } from "@tanstack/react-router";
import { Receipt } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useZfQuery } from "@/hooks/useZf";
import { useLiveEntities } from "@/hooks/useLiveEntities";
import GcashHeader from "@/components/ph/GcashHeader";
import EmptyState from "@/components/ui-kit/EmptyState";
import Loading, { ErrorNote } from "@/components/ui-kit/Loading";
import { peso, shortDate } from "@/lib/format";

export const Route = createFileRoute("/_authed/repayments")({
  head: () => ({ meta: [{ title: "Payments · PHLEND" }] }),
  component: RepaymentsPage,
});

const METHOD_LABEL = { cash: "Cash", gcash: "GCash", bank_transfer: "Bank transfer" };
const METHOD_STYLE = {
  cash: "bg-[#E9F8EF] text-[#0B7A46]",
  gcash: "bg-[#EAF2FF] text-[#0068D8]",
  bank_transfer: "bg-[#F1EBFE] text-[#5B3BB8]",
};

function RepaymentsPage() {
  const { data, loading, error, refresh } = useZfQuery(async () => {
    const page = await base44.entities.Repayment.list({ sort: "-paid_at", limit: 200 });
    return { payments: page?.items ?? [] };
  });
  useLiveEntities(["Repayment"], refresh);

  const payments = data?.payments ?? [];
  const total = payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  return (
    <div className="space-y-6">
      <GcashHeader
        eyebrow="Collections"
        title="Payments"
        subtitle={`${payments.length} payment${payments.length === 1 ? "" : "s"} recorded · ${peso(total)} collected`}
      />

      {loading && !data ? (
        <Loading label="Loading payments" />
      ) : error ? (
        <ErrorNote>{error.message}</ErrorNote>
      ) : payments.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No payments yet"
          text="Record a payment from any loan to see it here."
        />
      ) : (
        <div className="surface overflow-hidden">
          <ul className="divide-y divide-[#EDF1F7]">
            {payments.map((payment) => (
              <li
                key={payment.id}
                className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#FAFCFE]"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#1B2B45]">{payment.borrower_name}</p>
                  <p className="truncate text-[11px] text-[#93A2B7]">
                    <Link
                      to="/loans/$loanId"
                      params={{ loanId: payment.loan_id }}
                      className="font-mono hover:text-[#0068D8]"
                    >
                      {payment.loan_reference}
                    </Link>{" "}
                    · {shortDate(payment.paid_at)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                      METHOD_STYLE[payment.method] ?? METHOD_STYLE.cash
                    }`}
                  >
                    {METHOD_LABEL[payment.method] ?? payment.method}
                  </span>
                  <span className="tnum text-[13px] font-semibold text-[#0B7A46]">+{peso(payment.amount)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}