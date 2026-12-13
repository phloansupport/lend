import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ClipboardCheck,
  FileCode2,
  LayoutDashboard,
  Receipt,
  ScanFace,
  Users,
  Wallet,
} from "lucide-react";
import Logo from "@/components/zf/Logo";

const NAV = [
  { to: "/", label: "Overview", short: "Home", icon: LayoutDashboard, group: "Portfolio" },
  { to: "/loans", label: "Loans", short: "Loans", icon: Wallet, group: "Portfolio" },
  { to: "/applications", label: "Applications", short: "Apps", icon: ClipboardCheck, group: "Portfolio" },
  { to: "/borrowers", label: "Borrowers", short: "Borrowers", icon: Users, group: "Portfolio" },
  { to: "/liveness", label: "Liveness check", short: "Liveness", icon: ScanFace, group: "Operations" },
  { to: "/repayments", label: "Payments", short: "Payments", icon: Receipt, group: "Operations" },
  { to: "/code", label: "Code", short: "Code", icon: FileCode2, group: "Operations", mobile: false },
];

const GROUPS = ["Portfolio", "Operations"];

function isActive(pathname, to) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

function TabLink({ item, active }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      className={`relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${
        active ? "text-[#0070E0]" : "text-[#8494AA]"
      }`}
    >
      <span
        className={`absolute inset-x-4 top-0 h-[2px] rounded-full transition-opacity ${
          active ? "bg-[#007DFE] opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />
      <Icon className={`h-[19px] w-[19px] ${active ? "text-[#007DFE]" : ""}`} aria-hidden="true" strokeWidth={2} />
      {item.short ?? item.label}
    </Link>
  );
}

function RailLink({ item, active }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      className={`group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all ${
        active
          ? "bg-[#007DFE] text-white shadow-[0_6px_16px_-10px_rgba(0,125,254,0.9)]"
          : "text-[#4A5A72] hover:bg-[#F2F6FB] hover:text-[#0B1B33]"
      }`}
    >
      <Icon
        className={`h-[17px] w-[17px] shrink-0 ${active ? "text-white" : "text-[#8494AA] group-hover:text-[#5B6B80]"}`}
        aria-hidden="true"
        strokeWidth={2}
      />
      {item.label}
    </Link>
  );
}

export default function ZfLayout({ children }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-body text-[#0B1B33]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[258px] flex-col overflow-y-auto border-r border-[#E7ECF3] bg-white lg:flex">
        <div className="flex items-center justify-between px-5 pb-4 pt-5">
          <Logo className="h-8 w-8" />
        </div>
        <p className="px-5 pb-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#93A2B7]">
          Lending console
        </p>

        <nav className="flex flex-col gap-5 px-3">
          {GROUPS.map((group) => (
            <div key={group}>
              <p className="px-3 pb-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#A3B1C4]">
                {group}
              </p>
              <div className="flex flex-col gap-1">
                {NAV.filter((item) => item.group === group).map((item) => (
                  <RailLink key={item.to} item={item} active={isActive(pathname, item.to)} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="mx-3 mt-6 rounded-xl border border-[#E7ECF3] bg-[#F8FAFD] p-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#93A2B7]">Loan book</p>
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#0B7A46]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              </span>
              Live
            </span>
          </div>
          <div className="mt-3 space-y-2 text-[11.5px]">
            <p className="flex items-center justify-between gap-2">
              <span className="text-[#7B8BA1]">Engine</span>
              <span className="font-medium text-[#1B2B45]">Internal ledger</span>
            </p>
            <p className="flex items-center justify-between gap-2">
              <span className="text-[#7B8BA1]">External API</span>
              <span className="font-medium text-[#1B2B45]">None</span>
            </p>
          </div>
        </div>

        <Link
          to="/app"
          className="mx-3 mt-3 flex items-center justify-between rounded-xl border border-[#DCE4EF] bg-white px-3.5 py-2.5 text-[12.5px] font-semibold text-[#0B1B33] transition-colors hover:border-[#C3D3E8] hover:bg-[#F7FAFD]"
        >
          Open borrower app
          <ArrowUpRight className="h-3.5 w-3.5 text-[#007DFE]" aria-hidden="true" />
        </Link>

        <div className="mt-auto border-t border-[#E7ECF3] px-4 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#007DFE] text-[11px] font-semibold text-white">
              PH
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold text-[#0B1B33]">PHLEND</p>
              <p className="truncate text-[10.5px] text-[#93A2B7]">Operator account</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[258px]">
        <header className="sticky top-0 z-20 border-b border-[#E7ECF3] bg-white/90 backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <Logo className="h-7 w-7" />
            <Link
              to="/app"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EF] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#0B1B33]"
            >
              Borrower app <ArrowUpRight className="h-3 w-3 text-[#007DFE]" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1320px] px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pb-14 lg:pt-7">
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E7ECF3] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="flex items-stretch justify-between px-1">
          {NAV.filter((item) => item.mobile !== false).map((item) => (
            <TabLink key={item.to} item={item} active={isActive(pathname, item.to)} />
          ))}
        </div>
      </nav>
    </div>
  );
}