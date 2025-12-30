import { useState } from 'react';
import { allowed, statusLabels } from '../utils/allowedStatusMap';
import { useUpdateOrderStatus } from '../utils/api';
import { FiMoreVertical } from 'react-icons/fi';

const StatusMenu = ({ order }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate: updateStatus, isLoading } = useUpdateOrderStatus();

  const handleStatusChange = (newStatus) => {
    updateStatus({
      orderId: order._id,
      status: newStatus,
      comment: `Status updated to ${newStatus}`
    });
    setIsOpen(false);
  };
console.log("order.status",order.status);
  const availableStatuses = allowed[order.status] || [];
  console.log("availableStatuses",availableStatuses);

  if (availableStatuses.length === 0) {
    return (
      <div className="px-3 py-1 text-xs text-gray-500 italic">
        No actions
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        disabled={isLoading}
      >
        <FiMoreVertical className="w-5 h-5 text-gray-600" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 bottom-25 mt-2 w-48 bg-bg rounded-lg shadow-lg border z-[9999] py-1">
            <div className="px-4 py-2 text-xs font-medium text-gray-500 border-b">
              Update Status
            </div>
            {availableStatuses.map((status) => (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-bg transition-colors"
                disabled={isLoading}
              >
                {statusLabels[status]}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default StatusMenu;