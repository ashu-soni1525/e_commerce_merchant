// // components/StatusMenu.jsx
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { apiPut } from "utils/apiFetch";
// import { allowed } from "./orderAllowedMap";

// export default function StatusMenu({ order }) {
//   const queryClient = useQueryClient();

//   const mutation = useMutation({
//     mutationFn: (newStatus) =>
//       apiPut(`/merchant/orders/${order._id}/status`, { status: newStatus }),
//     onSuccess: () => {
//       queryClient.invalidateQueries(["orders"]);
//     }
//   });

//   const nextStatuses = allowed[order.status] || [];

//   return (
//     <div className="relative group">
//       <button className="p-2 rounded hover:bg-gray-200">
//         ⋮
//       </button>

//       <div className="hidden group-hover:block absolute right-0 top-7 z-20 bg-white shadow-md rounded border w-40">
//         {nextStatuses.length ? (
//           nextStatuses.map((s) => (
//             <button
//               key={s}
//               onClick={() => mutation.mutate(s)}
//               className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
//             >
//               {s.replace(/_/g, " ")}
//             </button>
//           ))
//         ) : (
//           <p className="px-3 py-2 text-xs text-gray-400 text-center">No actions</p>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiMoreVertical, FiCheckCircle, FiTruck, FiPackage, FiXCircle } from 'react-icons/fi';

const StatusMenu = ({ order, onStatusChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const statusOptions = [
    { value: 'confirmed', label: 'Confirm Order', icon: <FiCheckCircle />, color: 'text-green-600' },
    { value: 'shipped', label: 'Mark as Shipped', icon: <FiTruck />, color: 'text-blue-600' },
    { value: 'delivered', label: 'Mark as Delivered', icon: <FiPackage />, color: 'text-purple-600' },
    { value: 'cancelled', label: 'Cancel Order', icon: <FiXCircle />, color: 'text-red-600' },
  ];

  const handleClick = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        x: rect.left + window.scrollX,
        y: rect.bottom + window.scrollY,
      });
    }
    setIsOpen(!isOpen);
  };

  const handleStatusChange = (newStatus) => {
    onStatusChange(newStatus);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && 
          buttonRef.current && !buttonRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={handleClick}
        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg relative"
        title="Change Status"
      >
        <FiMoreVertical className="w-5 h-5" />
      </button>

      {isOpen && createPortal(
        <div
          ref={menuRef}
          className="fixed z-[9999] bg-white rounded-xl shadow-lg border border-gray-200 min-w-[200px]"
          style={{
            left: `${position.x}px`,
            top: `${position.y + 5}px`,
          }}
        >
          <div className="py-2">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-semibold text-gray-900">Change Status</p>
              <p className="text-xs text-gray-500 truncate">Order #{order._id?.slice(-8)}</p>
            </div>
            
            {statusOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleStatusChange(option.value)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${option.color.replace('text-', 'bg-')} bg-opacity-10`}>
                  {React.cloneElement(option.icon, { className: `w-4 h-4 ${option.color}` })}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{option.label}</p>
                  <p className="text-xs text-gray-500 capitalize">{option.value}</p>
                </div>
              </button>
            ))}
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default StatusMenu;