import React from "react";
import { AiFillEye } from "react-icons/ai";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPut ,apiPost} from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import { isEmpty } from "lodash";

const RefundTable = ({ attributes = [], page = 1, setReviewModalVisibility }) => {
  const notification = useToastContext();
  const queryClient = useQueryClient();

  const docs = attributes?.[0]?.docs || [];

  /* ================= QC UPDATE MUTATION ================= */
  const qcUpdateMutation = useMutation({
    mutationFn: ({ returnId, qcStatus, productId, variantId }) =>
      apiPost(
        `${apiPath.refundApprove}/${returnId}/qc`,
        {
          qcStatus,
          productId,
          variantId,
        }
      ),
    onSuccess: () => {
      notification.success("QC status updated successfully");
      queryClient.invalidateQueries(["refund-requests"]);
    },
    onError: () => {
      notification.error("QC update failed");
    },
  });

  const handleApprove = (row) => {
    console.log("row",row);
    qcUpdateMutation.mutate({
      returnId: row.returnId,
      qcStatus: "PASSED",
      productId: row.productId,
      variantId: row.variantId || null,
    });
  };

  const handleReject = (row) => {
    qcUpdateMutation.mutate({
      returnId: row._id,
      qcStatus: "FAILED",
      productId: row.productId,
      variantId: row.variantId || null,
    });
  };

  return (
    <div className="rounded-lg overflow-x-auto border">
      <table className="w-full text-xs text-left">
        <thead className="bg-bg text-text">
          <tr>
            <th className="px-3 py-2">S.NO</th>
            <th className="px-3 py-2">Product</th>
            <th className="px-3 py-2">Customer</th>
            <th className="px-3 py-2">Refund Amount</th>
            <th className="px-3 py-2">Refund Type</th>
            <th className="px-3 py-2">Status</th>
            <th className="px-3 py-2">QC Status</th>
            <th className="px-3 py-2">Date</th>
            <th className="px-3 py-2 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {docs.map((a, idx) => (
            <tr key={a._id} className="border-b text-text">
              <td className="px-3 py-2">
                {idx + 1 + 10 * (page - 1)}
              </td>

              <td className="px-3 py-2">
                <div className="flex items-center gap-2">
                  <img
                    src={a.image}
                    alt=""
                    className="w-8 h-8 rounded object-cover"
                  />
                  <span className="line-clamp-1">{a.productName}</span>
                </div>
              </td>

              <td className="px-3 py-2">{a.fullName}</td>

              <td className="px-3 py-2 font-medium">
                ₹{a.refundAmount}
              </td>

              <td className="px-3 py-2">{a.preferredRefundType}</td>

              <td className="px-3 py-2">
                <span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-700">
                  {a.status}
                </span>
              </td>

              <td className="px-3 py-2">
                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                  {a.qcStatus}
                </span>
              </td>

              <td className="px-3 py-2">
                {new Date(a.date).toLocaleString()}
              </td>

              {/* ACTIONS */}
              <td className="px-3 py-2">
                <div className="flex justify-center gap-2">
                  {/* VIEW */}
                  <button
                    onClick={() => setReviewModalVisibility(a)}
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <AiFillEye />
                  </button>

                  {/* APPROVE */}
                  <button
                    disabled={qcUpdateMutation.isLoading || a.qcStatus !== "PENDING"}
                    onClick={() => handleApprove(a)}
                    className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded disabled:opacity-50"
                  >
                    Approve
                  </button>

                  {/* REJECT */}
                  <button
                    disabled={qcUpdateMutation.isLoading || a.qcStatus !== "PENDING"}
                    onClick={() => handleReject(a)}
                    className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {isEmpty(docs) && (
            <tr>
              <td colSpan={9} className="text-center py-4">
                No refund requests found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RefundTable;
