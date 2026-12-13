import { createFileRoute } from "@tanstack/react-router";
import { useBorrowerAccount } from "@/hooks/useBorrowerAccount";
import LoanTile from "@/components/borrower/LoanTile";
import AppHeader from "@/components/borrower/AppHeader";
import { peso } from "@/lib/format";

export const Route = createFileRoute("/app/loans")({
  head: () => ({ meta: [{ title: "My loans · PHLEND" }] }),
  component: LoansPage,
});

function LoansPage() {
  const { data } = useBorrowerAccount();
  const loans = data.loans ?? [];
  const active = loans.filter((loan) => loan.status === "active");
  const outstanding = active.reduce((sum, loan) => sum + Number(loan.balance || 0), 0);

  return (
    <div className="pb-6">
      <AppHeader
        eyebrow="Borrowing"
        title="My loans"
        subtitle={`${loans.length} loan${loans.length === 1 ? "" : "s"} · ${peso(outstanding)} outstanding`}
      />

      <div className="-mt-8 space-y-2.5 px-4">
        {loans.length === 0 ? (
          <p className="rounded-2xl border border-[#E4EAF2] bg-white px-4 py-10 text-center text-[12px] text-[#8494AA]">
            You have no loans on record yet.
          </p>
        ) : (
          loans.map((loan) => <LoanTile key={loan.id} loan={loan} />)
        )}
      </div>
    </div>
  );
}