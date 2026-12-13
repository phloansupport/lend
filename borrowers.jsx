import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PencilLine, Plus, Sparkles, Users } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useZfQuery } from "@/hooks/useZf";
import { useLiveEntities } from "@/hooks/useLiveEntities";
import BorrowerDialog from "@/components/ph/BorrowerDialog";
import CreditLimitDialog from "@/components/ph/CreditLimitDialog";
import DemoAccountDialog from "@/components/ph/DemoAccountDialog";
import GcashHeader from "@/components/ph/GcashHeader";
import RemoveDemoButton from "@/components/ph/RemoveDemoButton";
import EmptyState from "@/components/ui-kit/EmptyState";
import Loading, { ErrorNote } from "@/components/ui-kit/Loading";
import { btn } from "@/components/ui-kit/styles";
import { DEMO_PASSWORD } from "@/lib/demo";
import { peso } from "@/lib/format";

const monogram = (name) =>
  String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

export const Route = createFileRoute("/_authed/borrowers")({
  head: () => ({ meta: [{ title: "Borrowers · PHLEND" }] }),
  component: BorrowersPage,
});

function BorrowersPage() {
  const [open, setOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [limitFor, setLimitFor] = useState(null);

  const { data, loading, error, refresh } = useZfQuery(async () => {
    const [borrowerPage, loanPage, appPage] = await Promise.all([
      base44.entities.Borrower.list({ sort: "full_name", limit: 200 }),
      base44.entities.Loan.list({ sort: "-created_date", limit: 500 }),
      base44.entities.LoanApplication.filter({ status: "approved" }, { sort: "-created_date", limit: 300 }),
    ]);
    return {
      borrowers: borrowerPage?.items ?? [],
      loans: loanPage?.items ?? [],
      applications: appPage?.items ?? [],
    };
  });
  useLiveEntities(["Borrower", "Loan", "LoanApplication"], refresh);

  const borrowers = data?.borrowers ?? [];
  const loans = data?.loans ?? [];
  const applications = data?.applications ?? [];

  const limitFor_ = (borrowerId) => {
    const approved = applications.find((row) => row.borrower_id === borrowerId && Number(row.credit_limit) > 0);
    return Number(approved?.credit_limit || 0);
  };

  const summary = (borrowerId) => {
    const own = loans.filter((loan) => loan.borrower_id === borrowerId && loan.status === "active");
    return { count: own.length, outstanding: own.reduce((sum, loan) => sum + Number(loan.balance || 0), 0) };
  };

  const outstandingTotal = loans
    .filter((loan) => loan.status === "active")
    .reduce((sum, loan) => sum + Number(loan.balance || 0), 0);

  return (
    <div className="space-y-6">
      <GcashHeader
        eyebrow="Portfolio"
        title="Borrowers"
        subtitle={`${borrowers.length} borrower${borrowers.length === 1 ? "" : "s"} · ${peso(outstandingTotal)} outstanding`}
        action={
          <>
            <button type="button" onClick={() => setDemoOpen(true)} className={btn.secondary}>
              <Sparkles className="h-4 w-4 text-[#0068D8]" aria-hidden="true" /> Demo account
            </button>
            <button type="button" onClick={() => setOpen(true)} className={btn.primary}>
              <Plus className="h-4 w-4" aria-hidden="true" /> Add borrower
            </button>
          </>
        }
      />

      {loading && !data ? (
        <Loading label="Loading borrowers" />
      ) : error ? (
        <ErrorNote>{error.message}</ErrorNote>
      ) : borrowers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No borrowers yet"
          text="Add the first borrower to start issuing loans."
          action={
            <button type="button" onClick={() => setOpen(true)} className={btn.secondary}>
              <Plus className="h-4 w-4" aria-hidden="true" /> Add borrower
            </button>
          }
        />
      ) : (
        <ul className="grid gap-3 xl:grid-cols-2">
          {borrowers.map((borrower) => {
            const stats = summary(borrower.id);
            const limit = limitFor_(borrower.id);
            return (
              <li key={borrower.id} className="surface p-4 transition-shadow hover:shadow-lift">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#04204A] text-[12px] font-semibold text-white">
                      {monogram(borrower.full_name)}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 truncate text-[13.5px] font-semibold text-[#1B2B45]">
                        {borrower.full_name}
                        {borrower.is_demo ? (
                          <span className="rounded-md bg-[#EAF4FF] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] text-[#0068D8]">
                            Demo
                          </span>
                        ) : null}
                      </p>
                      <p className="truncate text-[11px] text-[#8494AA]">
                        {[borrower.phone, borrower.email].filter(Boolean).join(" · ") || "No contact details"}
                      </p>
                      {borrower.is_demo ? (
                        <p className="truncate text-[11px] text-[#0068D8]">Demo password {DEMO_PASSWORD}</p>
                      ) : null}
                    </div>
                  </div>
                  {borrower.is_demo ? <RemoveDemoButton borrower={borrower} onRemoved={refresh} /> : null}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-[#F7FAFD] px-3 py-2.5">
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#93A2B7]">Credit limit</p>
                    <p className="tnum mt-0.5 text-[13.5px] font-semibold text-[#1B2B45]">
                      {limit ? peso(limit) : "Not set"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F7FAFD] px-3 py-2.5">
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#93A2B7]">Outstanding</p>
                    <p className="tnum mt-0.5 text-[13.5px] font-semibold text-[#1B2B45]">{peso(stats.outstanding)}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#EDF1F7] pt-2.5">
                  <p className="text-[11px] text-[#8494AA]">
                    {stats.count} active loan{stats.count === 1 ? "" : "s"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLimitFor({ borrower, limit, outstanding: stats.outstanding })}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold text-[#0068D8] transition-colors hover:bg-[#EAF4FF]"
                  >
                    <PencilLine className="h-3.5 w-3.5" aria-hidden="true" /> Edit limit
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="text-[12px] text-[#8494AA]">
        Loans are created and managed from the{" "}
        <Link to="/loans" className="font-semibold text-[#0068D8] hover:underline">
          Loans
        </Link>{" "}
        page.
      </p>

      <BorrowerDialog open={open} onOpenChange={setOpen} onSaved={refresh} />
      <DemoAccountDialog open={demoOpen} onOpenChange={setDemoOpen} onSaved={refresh} />
      <CreditLimitDialog
        open={Boolean(limitFor)}
        onOpenChange={(next) => !next && setLimitFor(null)}
        borrower={limitFor?.borrower}
        limit={limitFor?.limit}
        outstanding={limitFor?.outstanding}
        onSaved={refresh}
      />
    </div>
  );
}