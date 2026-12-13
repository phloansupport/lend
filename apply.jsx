import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Timer } from "lucide-react";
import ApplyWizard from "@/components/borrower/apply/ApplyWizard";
import AppHeader from "@/components/borrower/AppHeader";

export const Route = createFileRoute("/app/apply")({
  head: () => ({ meta: [{ title: "Loan application · PHLEND" }] }),
  component: ApplyPage,
});

function ApplyPage() {
  return (
    <div>
      <AppHeader
        backTo="/app"
        backLabel="Loan"
        eyebrow="Application"
        title="Loan application"
        subtitle="Complete your profile and get a decision in seconds."
      >
        <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 px-3.5 py-2.5 ring-1 ring-inset ring-white/15">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-white/75">
            <ShieldCheck className="h-3.5 w-3.5 text-[#9FD3FF]" aria-hidden="true" />
            Bank-grade encryption
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-white/75">
            <Timer className="h-3.5 w-3.5 text-[#9FD3FF]" aria-hidden="true" />
            About 3 minutes
          </span>
        </div>
      </AppHeader>

      <div className="-mt-8 px-4 sm:px-5">
        <div className="mx-auto w-full max-w-[680px]">
          <ApplyWizard />
        </div>
      </div>
    </div>
  );
}