import { createFileRoute } from "@tanstack/react-router";
import LivenessCheckPanel from "@/components/ph/LivenessCheckPanel";
import GcashHeader from "@/components/ph/GcashHeader";

export const Route = createFileRoute("/_authed/liveness")({
  head: () => ({ meta: [{ title: "Liveness check · PHLEND" }] }),
  component: LivenessPage,
});

function LivenessPage() {
  return (
    <div className="space-y-6">
      <GcashHeader
        eyebrow="Identity"
        title="Liveness check"
        subtitle="Run the liveness check and see the selfie it captures."
      />
      <LivenessCheckPanel />
    </div>
  );
}