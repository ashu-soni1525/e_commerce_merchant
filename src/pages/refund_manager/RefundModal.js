import React, { useEffect } from "react";

const RefundModal = ({ isOpen, data, onClose }) => {

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // ⬇️ SAFE to return after hooks
  if (!isOpen) return null;
console.log("data",data);
  const {
    productName,
    fullName,
    comment,
    refundAmount,
    refundType,
    status,
    qcStatus,
    date,
    images,
  } = data || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 hover:bg-gray-100 rounded-full"
        >
          ✕
        </button>

        <div className="p-8 space-y-6">
          <h2 className="text-xl font-semibold">Refund Details</h2>

          <p><b>Product:</b> {productName}</p>
          <p><b>Customer:</b> {fullName}</p>
          <p><b>Refund Amount:</b> ₹{refundAmount}</p>
          <p><b>Refund Type:</b> {refundType}</p>
          <p><b>Status:</b> {status}</p>
          <p><b>QC Status:</b> {qcStatus}</p>
          <p><b>Date:</b> {new Date(date).toLocaleString()}</p>

          <div className="bg-gray-100 p-4 rounded">
            {comment}
          </div>

          {images?.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className="h-24 w-full object-cover rounded"
                />
              ))}
            </div>
          )}

          <div className="flex justify-center pt-4">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-800 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundModal;


// const RefundModal = ({ isOpen, data, onClose }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//       <div className="bg-white w-full max-w-lg rounded-lg p-4">
//         <div className="flex justify-between mb-3">
//           <h2 className="text-lg font-semibold">Refund Details</h2>
//           <button onClick={onClose}>✕</button>
//         </div>

//         <div className="space-y-2 text-sm">
//           <p><b>Product:</b> {data.productName}</p>
//           <p><b>Customer:</b> {data.fullName}</p>
//           <p><b>Reason:</b> {data.comment}</p>
//           <p><b>Refund Amount:</b> ₹{data.refundAmount}</p>
//           <p><b>Refund Type:</b> {data.refundType}</p>
//           <p><b>Status:</b> {data.status}</p>
//           <p><b>QC Status:</b> {data.qcStatus}</p>
//           <p><b>Date:</b> {new Date(data.date).toLocaleString()}</p>
//         </div>

//         {data.images?.length > 0 && (
//           <div className="mt-3 grid grid-cols-3 gap-2">
//             {data.images.map((img, i) => (
//               <img
//                 key={i}
//                 src={img}
//                 alt=""
//                 className="w-full h-20 object-cover rounded"
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RefundModal;
