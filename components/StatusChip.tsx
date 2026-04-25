import { NutrientStatus } from "@/lib/types";

const labels: Record<NutrientStatus, string> = {
  healthy: "Healthy",
  moderate: "Moderate",
  excessive: "Excessive",
};

export function StatusChip({ status }: { status: NutrientStatus }) {
  return <span className={`status-chip status-${status}`}>{labels[status]}</span>;
}
