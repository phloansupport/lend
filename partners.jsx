import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, ShieldCheck } from "lucide-react";
import { base44 } from "@/api/base44Client";
import PartnerCard from "@/components/borrower/PartnerCard";
import AppHeader from "@/components/borrower/AppHeader";

export const Route = createFileRoute("/app/partners")({
  head: () => ({ meta: [{ title: "Partner lenders · PHLEND" }] }),
  component: PartnersPage,
});

function PartnersPage() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [term, setTerm] = useState("");

  useEffect(() => {
    let active = true;
    base44.entities.Partner.filter({ status: "active" }, { sort: "sort_order", limit: 50 })
      .then((page) => {
        if (active) setPartners(page?.items ?? []);
      })
      .catch(() => {
        if (active) setPartners([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const needle = term.trim().toLowerCase();
  const shown = needle
    ? partners.filter((row) =>
        `${row.name} ${row.tagline} ${row.description}`.toLowerCase().includes(needle),
      )
    : partners;

  return (
    <div className="pb-6">
      <AppHeader
        eyebrow="PHLEND partners"
        title="Other lenders to try"
        subtitle="Not approved with PHLEND? Apply directly with an SEC-registered partner lender."
      />

      <div className="-mt-8 px-4">
        <div className="flex items-center gap-2 rounded-xl border border-[#DCE4EF] bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
          <Search className="h-4 w-4 text-[#93A2B7]" aria-hidden="true" />
          <input
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Search partner lenders"
            className="w-full bg-transparent text-[13px] text-[#0B1B33] outline-none placeholder:text-[#9AA8BC]"
          />
        </div>
      </div>

      <div className="space-y-2.5 px-4 pt-3">
        {loading ? (
          <p className="rounded-2xl border border-[#E4EAF2] bg-white px-4 py-8 text-center text-[12px] text-[#8494AA]">
            Loading partner lenders…
          </p>
        ) : shown.length === 0 ? (
          <p className="rounded-2xl border border-[#E4EAF2] bg-white px-4 py-8 text-center text-[12px] text-[#8494AA]">
            No partner matches “{term.trim()}”.
          </p>
        ) : (
          shown.map((partner) => <PartnerCard key={partner.id} partner={partner} />)
        )}
      </div>

      <p className="mx-4 mt-4 flex items-start gap-1.5 rounded-xl bg-[#F1F6FD] px-3 py-2.5 text-[10px] leading-relaxed text-[#5B6B80]">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007DFE]" aria-hidden="true" />
        PHLEND only lists lending companies registered with the SEC. Approval, rates and terms are set by each
        partner, not by PHLEND.
      </p>
    </div>
  );
}