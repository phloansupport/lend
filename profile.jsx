import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  ChevronRight,
  Download,
  FileText,
  Hash,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Receipt,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useBorrowerAccount } from "@/hooks/useBorrowerAccount";
import { shortDate } from "@/lib/format";
import ProfileStats from "@/components/borrower/ProfileStats";
import ProfileQuickActions from "@/components/borrower/ProfileQuickActions";
import BorrowerAvatar from "@/components/borrower/BorrowerAvatar";
import AppHeader from "@/components/borrower/AppHeader";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile · PHLEND" }] }),
  component: ProfilePage,
});

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF4FF] text-[#007DFE]">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#93A2B7]">{label}</p>
        <p className="mt-0.5 break-words text-[12.5px] font-medium text-[#1B2B45]">{value}</p>
      </div>
    </div>
  );
}

function MenuLink({ to, icon: Icon, label }) {
  return (
    <Link to={to} className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-[#FAFCFE]">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF4FF] text-[#0068D8]">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="flex-1 text-[13px] font-medium text-[#1B2B45]">{label}</span>
      <ChevronRight className="h-4 w-4 text-[#C3CEDD]" aria-hidden="true" />
    </Link>
  );
}

function ProfilePage() {
  const { user, logout } = useAuth();
  const { data } = useBorrowerAccount();
  const borrower = data.borrower;
  const blocked = borrower.status === "blocked";

  return (
    <div className="pb-6">
      <AppHeader eyebrow="My account" title="Profile">
        <div className="flex items-center gap-3.5">
          <BorrowerAvatar
            fileUri={borrower.selfie_uri}
            name={borrower.full_name}
            className="h-14 w-14 ring-2 ring-white/25"
            textClass="text-[17px]"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[16px] font-semibold">{borrower.full_name}</p>
            <p className="truncate text-[11.5px] text-white/60">{borrower.phone || user?.email || ""}</p>
            <span
              className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                blocked ? "bg-[#FDEFEE] text-[#B42318]" : "bg-white/12 text-white ring-1 ring-inset ring-white/20"
              }`}
            >
              <BadgeCheck className="h-3 w-3" aria-hidden="true" />
              {blocked ? "Account on hold" : "Verified account"}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/10 px-3.5 py-2.5 ring-1 ring-inset ring-white/15">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/50">PHLEND account</p>
            <p className="tnum mt-0.5 truncate text-[13px] font-semibold text-white">
              {borrower.account_number || "Pending"}
            </p>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white/80">
            Member since {shortDate(borrower.created_date)}
          </span>
        </div>
      </AppHeader>

      <div className="-mt-8 space-y-3 px-4">
        <div className="rounded-2xl border border-[#E4EAF2] bg-white p-4 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[12.5px] font-semibold text-[#0B1B33]">Your activity</p>
            <Link to="/app/loans" className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-[#007DFE]">
              View loans <ChevronRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
          <ProfileStats loans={data.loans} repayments={data.repayments} />
        </div>

        <ProfileQuickActions />

        <div className="rounded-2xl border border-[#E4EAF2] bg-white px-4 py-1 shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
          <div className="flex items-center justify-between border-b border-[#EDF1F7] py-3">
            <p className="text-[13px] font-semibold text-[#0B1B33]">Personal information</p>
            <span className="text-[10px] font-medium text-[#93A2B7]">Verified</span>
          </div>
          <div className="divide-y divide-[#EDF1F7]">
            <InfoRow icon={Phone} label="Mobile number" value={borrower.phone || "Not on file"} />
            <InfoRow icon={Hash} label="PHLEND account number" value={borrower.account_number || "Pending"} />
            <InfoRow icon={Mail} label="Email" value={borrower.email || user?.email || "Not on file"} />
            <InfoRow icon={MapPin} label="Address" value={borrower.address || "Not on file"} />
            <InfoRow icon={FileText} label="ID number" value={borrower.id_number || "Not on file"} />
          </div>
          <p className="flex items-start gap-1.5 border-t border-[#EDF1F7] py-3 text-[10px] leading-relaxed text-[#93A2B7]">
            <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-[#0B7A46]" aria-hidden="true" />
            Used only to verify your loan account. Ask your lender to update anything that changed.
          </p>
        </div>

        <div className="divide-y divide-[#EDF1F7] overflow-hidden rounded-2xl border border-[#E4EAF2] bg-white shadow-[0_1px_2px_rgba(9,30,66,0.04)]">
          <MenuLink to="/app/loans" icon={Wallet} label="My loans" />
          <MenuLink to="/app/transactions" icon={Receipt} label="Transaction history" />
          <MenuLink to="/install" icon={Download} label="Install the PHLEND app" />
        </div>

        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#E4EAF2] bg-white py-3.5 text-[13px] font-semibold text-[#B42318] shadow-[0_1px_2px_rgba(9,30,66,0.04)]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
        </button>

        <p className="pt-1 text-center text-[10px] text-[#A8B4C4]">
          PHLEND · Powered by PH Financing Ltd
        </p>
      </div>
    </div>
  );
}