import { createFileRoute } from "@tanstack/react-router";
import DisburseWizard from "@/components/borrower/disburse/DisburseWizard";
import AppHeader from "@/components/borrower/AppHeader";

export const Route = createFileRoute("/app/disburse")({
  head: () => ({ meta: [{ title: "Get funds · PHLEND" }] }),
  component: DisbursePage,
});

function DisbursePage() {
  return (
    <div className="pb-6">
      <AppHeader
        backTo="/app"
        backLabel="Loan"
        eyebrow="Disbursement"
        title="Get funds"
        subtitle="Draw from your approved credit limit."
      />

      <div className="-mt-8 px-4">
        <DisburseWizard />
      </div>
    </div>
  );
}