import { statusColors, statusLabels } from '../utils/allowedStatusMap';

const StatusBadge = ({ status, className = "" }) => {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[status] || 'bg-gray-100 text-gray-800'} ${className}`}
    >
      {statusLabels[status] || status}
    </span>
  );
};

export default StatusBadge;