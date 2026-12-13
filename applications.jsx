import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ClipboardCheck } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useZfQuery } from "@/hooks/useZf";
import { useLiveEntities } from "@/hooks/useLiveEntities";
import ApplicationCard from "@/components/ph/ApplicationCard";
import GcashHeader from "@/components/ph/GcashHeader";
import EmptyState from "@/components/ui-kit/EmptyState";
import Loading, { ErrorNote } from "@/components/ui-kit/Loading";

export const Route = createFileRoute("/_authed/applications")({
  head: () => ({ meta: [{ title: "Applications · PHLEND" }] }),
  component: ApplicationsPage,
});

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "declined", label: "Declined" },
];

function ApplicationsPage() {
  const [tab, setTab] = useState("pending");
  const { data, loading, error, refresh } = useZfQuery(async () => {
    const page = await base44.entities.LoanApplication.list({ sort: "-created_date", limit: 200 });
    return { applications: page?.items ?? [] };
  });
  useLiveEntities(["LoanApplication"], refresh);

  const applications = data?.applications ?? [];
  const visible = applications.filter((row) => row.status === tab);
  const pendingCount = applications.filter((row) => row.status === "pending").length;

  return (
    <div className="space-y-6">
      <GcashHeader
        eyebrow="Underwriting"
        title="Loan applications"
        subtitle={
          pendingCount === 0
            ? "Nothing waiting for a decision."
            : `${pendingCount} application${pendingCount === 1 ? "" : "s"} waiting for a credit officer.`
        }
      />

      <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#E4EAF2] bg-white p-1">
        {TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
              tab === item.key
                ? "bg-[#04204A] text-white shadow-[0_1px_2px_rgba(9,30,66,0.16)]"
                : "text-[#5B6B80] hover:bg-[#F4F7FB] hover:text-[#0B1B33]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading && !data ? (
        <Loading label="Loading applications" />
      ) : error ? (
        <ErrorNote>{error.message}</ErrorNote>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title={`No ${tab} applications`}
          text="Applications from the borrower app land here."
        />
      ) : (
        <div className="space-y-3">
          {visible.map((application) => (
            <ApplicationCard key={application.id} application={application} onChanged={refresh} />
          ))}
        </div>
      )}
    </div>
  );
}