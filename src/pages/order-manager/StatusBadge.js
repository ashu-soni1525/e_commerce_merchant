// components/StatusBadge.jsx

export default function StatusBadge({ status }) {
  const colors = {
    created: "bg-gray-200 text-gray-700",
    confirmed: "bg-green-100 text-green-700",
    processing: "bg-blue-100 text-blue-700",
    packed: "bg-yellow-100 text-yellow-700",
    shipped: "bg-purple-100 text-purple-700",
    out_for_delivery: "bg-indigo-100 text-indigo-700",
    delivered: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-red-100 text-red-700",
    returned: "bg-orange-100 text-orange-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[status]}`}
    >
      {status.replace(/_/g, " ").toUpperCase()}
    </span>
  );
}
