import { createFileRoute, Link } from "@tanstack/react-router";
import { useBorrowerAccount } from "@/hooks/useBorrowerAccount";
import { ChevronRight } from "lucide-react";
import CreditOfferCard from "@/components/borrower/CreditOfferCard";
import ApplicationStatusCard from "@/components/borrower/ApplicationStatusCard";
import DeclinedCard from "@/components/borrower/DeclinedCard";
import CreditDashboard from "@/components/borrower/CreditDashboard";
import ApprovedLimitCard from "@/components/borrower/ApprovedLimitCard";
import BorrowerAvatar from "@/components/borrower/BorrowerAvatar";
import AppHeader from "@/components/borrower/AppHeader";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Loan · PHLEND" }] }),
  component: LoanPage,
});

function LoanPage() {
  const { data } = useBorrowerAccount();
  const borrower = data.borrower;
  const loans = data.loans ?? [];
  const repayments = data.repayments ?? [];
  const applications = data.applications ?? [];
  const activeLoan = loans.find((row) => row.status === "active") ?? null;
  const pending = applications.find((row) => row.status === "pending") ?? null;
  const approved =
    !pending && applications.find((row) => row.status === "approved" && Number(row.credit_limit) > 0);
  const declined = !pending && !approved && applications.some((row) => row.status === "declined");

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="pb-6">
      <AppHeader
        eyebrow={greeting}
        title={borrower.full_name}
        right={
          <Link to="/app/profile" aria-label="Open profile">
            <BorrowerAvatar
              fileUri={borrower.selfie_uri}
              name={borrower.full_name}
              className="h-10 w-10 ring-2 ring-white/20"
              textClass="text-[13px]"
            />
          </Link>
        }
      />

      <div className="-mt-8 px-4">
        {activeLoan ? (
          <CreditDashboard loan={activeLoan} applications={applications} repayments={repayments} />
        ) : (
          <>
            {pending ? (
              <ApplicationStatusCard application={pending} />
            ) : approved ? (
              <ApprovedLimitCard application={approved} />
            ) : declined ? (
              <DeclinedCard />
            ) : (
              <CreditOfferCard />
            )}

            <Link
              to="/app/partners"
              className="mt-3 flex items-center justify-between rounded-2xl border border-[#E4EAF2] bg-white px-4 py-3.5 transition-colors hover:border-[#C9DBF1]"
            >
              <div>
                <p className="text-[13px] font-semibold text-[#0B1B33]">Need another option?</p>
                <p className="mt-0.5 text-[11px] text-[#8494AA]">Browse SEC-registered partner lenders</p>
              </div>
              <ChevronRight className="h-4 w-4 text-[#93A2B7]" aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}