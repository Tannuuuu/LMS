import type { ModuleStatus } from "../helpers"

const labels: Record<ModuleStatus, { text: string; color: string }> = {
  coming_soon: { text: "Coming soon", color: "" },
  to_do: { text: "To do", color: "badge-blue" },
  late: { text: "Late", color: "badge-red" },
  submitted: { text: "In review", color: "badge-purple" },
  changes_requested: { text: "Needs changes", color: "badge-amber" },
  approved: { text: "Approved", color: "badge-green" },
}

const StatusBadge = ({ status }: { status: ModuleStatus }) => {
  return <span className={`badge ${labels[status].color}`}>{labels[status].text}</span>
}

export default StatusBadge
