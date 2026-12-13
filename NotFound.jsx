import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function NotFound({ children }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-28 text-center">
      <p className="font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-[#93A2B7]">
        Error 404
      </p>
      <p className="text-[56px] font-semibold leading-none tracking-[-0.04em] text-[#04204A]">404</p>
      <p className="max-w-sm text-[13.5px] leading-relaxed text-[#5B6B80]">
        {children ?? "The page you are looking for does not exist."}
      </p>
      <div className="mt-2 flex gap-2">
        <Button variant="outline" className="rounded-xl" onClick={() => window.history.back()}>
          Go back
        </Button>
        <Button asChild className="rounded-xl bg-[#04204A] hover:bg-[#0A3168]">
          <Link to="/">Start over</Link>
        </Button>
      </div>
    </div>
  );
}