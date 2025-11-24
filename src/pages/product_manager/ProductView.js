import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import helpers from "utils/helpers";
import { IoIosArrowRoundBack } from "react-icons/io";
import ImageModal from "components/reusable/ImageModa";

export default function ProductView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const notification = useToastContext();
  const queryClient = useQueryClient();

  const [imageView, setImageView] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  // ---------------------------
  // FETCH PRODUCT DETAILS
  // ---------------------------
  const { data, isLoading, isError } = useQuery({
    queryKey: ["product-details", id],
    queryFn: async () => {
      const res = await apiGet(`${apiPath.getSingleProduct}/${id}`);
      if (!res?.data?.success) throw new Error("Failed to load product");
      return res.data.results;
    },
  });

  // ---------------------------
  // APPROVE API
  // ---------------------------
  const approveMutation = useMutation({
    mutationFn: async () =>
      apiPost(`${apiPath.productApprove}/${id}`, { action: "approve" }),
    onSuccess: (res) => {
      notification.success(res?.message || "Product Approved");
      queryClient.invalidateQueries(["product-details"]);
    },
    onError: () => notification.error("Approval Failed"),
  });

  // ---------------------------
  // REJECT API
  // ---------------------------
  const rejectMutation = useMutation({
    mutationFn: async () =>
      apiPost(`${apiPath.productReject}/${id}`, {
        action: "reject",
        reason:rejectReason,
      }),
    onSuccess: (res) => {
      notification.success(res?.message || "Product Rejected");
      setShowRejectModal(false);
      setRejectReason("");
      queryClient.invalidateQueries(["product-details"]);
    },
    onError: () => notification.error("Rejection Failed"),
  });

  if (isLoading)
    return (
      <div className="p-6 text-center text-lg font-semibold">Loading...</div>
    );

  if (isError)
    return (
      <div className="p-6 text-center text-red-500">
        Something went wrong
      </div>
    );

  const p = data; // product data

  const statusColors = {
    active: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="p-6 space-y-6">
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="px-3 py-2 bg-[btnBg] text-text flex gap-2 items-center"
      >
        <IoIosArrowRoundBack /> Back
      </button>

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Product Details
        </h1>

        <span
          className={`px-4 py-1 rounded-full text-sm font-medium ${
            statusColors[p.status] || "bg-gray-200"
          }`}
        >
          {p.status.toUpperCase()}
        </span>
      </div>

      {/* ---------- IMAGES ----------- */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold border-b pb-2">
          Product Images
        </h2>

        <div className="flex gap-4 mt-4 flex-wrap">
          {p.images?.map((img, i) => (
            <img
              key={i}
              src={img}
              className="w-32 h-32 rounded-lg border cursor-pointer object-cover"
              onClick={() => {
                setImageUrl(img);
                setImageView(true);
              }}
            />
          ))}
        </div>
      </div>

      {/* ---------- BASIC PRODUCT INFO ---------- */}
      <div className="bg-white shadow rounded-xl p-6 space-y-2">
        <h2 className="text-xl font-semibold border-b pb-2">
          Basic Information
        </h2>

        <Detail label="Title" value={p.title} />
        <Detail label="Slug" value={p.slug} />
        <Detail label="Description" value={p.description} />
        <Detail label="Short Description" value={p.shortDescription} />
        <Detail label="Type" value={p.type} />
        {/* <Detail label="Category ID" value={p.categoryId} /> */}
        {/* <Detail label="Brand ID" value={p.brandId} /> */}
      </div>

      {/* ---------- PRICE & STOCK ---------- */}
      <div className="bg-white shadow rounded-xl p-6 space-y-2">
        <h2 className="text-xl font-semibold border-b pb-2">
          Price & Inventory
        </h2>

        <Detail label="Price" value={p.price} />
        <Detail label="MRP" value={p.mrp} />
        <Detail label="Discount Percent" value={p.discountPercent} />
        <Detail label="Stock Type" value={p.stockType} />
        <Detail label="Stock" value={p.stock} />
        <Detail label="SKU" value={p.sellerSKU} />
        <Detail label="Barcode" value={p.barcode} />
        <Detail label="HSN Code" value={p.hsnCode} />
        <Detail label="GST %" value={p.gstPercent} />
      </div>

      {/* ---------- ATTRIBUTES ---------- */}
      {p.attributes?.length > 0 && (
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold border-b pb-2">
            Product Attributes
          </h2>

          <div className="grid grid-cols-2 mt-4 gap-4">
            {p.attributes.map((attr, i) => (
              <Detail
                key={i}
                label={attr.attributeId}
                value={attr.value}
              />
            ))}
          </div>
        </div>
      )}

      {/* ---------- WARRANTY ---------- */}
      {p.warranty && (
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold border-b pb-2">
            Warranty
          </h2>
          <Detail label="Duration" value={p.warranty.duration} />
          <Detail label="Type" value={p.warranty.type} />
        </div>
      )}

      {/* ---------- MANUFACTURER DETAILS ---------- */}
      {p.manufacturerDetails && (
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold border-b pb-2">
            Manufacturer Details
          </h2>
          <Detail label="Name" value={p.manufacturerDetails.name} />
          <Detail label="Address" value={p.manufacturerDetails.address} />
        </div>
      )}

      {/* ---------- DIMENSIONS ---------- */}
      {p.dimensions && (
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold border-b pb-2">
            Product Dimensions
          </h2>
          <Detail label="Length" value={p.dimensions.length} />
          <Detail label="Width" value={p.dimensions.width} />
          <Detail label="Height" value={p.dimensions.height} />
        </div>
      )}

      {/* ---------- PACKAGE DIMENSIONS ---------- */}
      {p.packageDimensions && (
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold border-b pb-2">
            Package Dimensions
          </h2>
          <Detail label="Length" value={p.packageDimensions.length} />
          <Detail label="Width" value={p.packageDimensions.width} />
          <Detail label="Height" value={p.packageDimensions.height} />
        </div>
      )}

      {/* ---------- RETURN POLICY ---------- */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold border-b pb-2">
          Return & Replacement
        </h2>
        <Detail label="Returnable" value={p.returnable ? "Yes" : "No"} />
        <Detail label="Replaceable" value={p.replaceable ? "Yes" : "No"} />
        <Detail label="Return Window (Days)" value={p.returnWindow} />
      </div>

      {/* ---------- MERCHANT INFO ---------- */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold border-b pb-2">
          Merchant Info
        </h2>
        <Detail label="Email" value={p.merchant?.email} />
        <Detail label="Mobile" value={p.merchant?.mobile} />
      </div>

      {/* ---------- IMAGE MODAL ---------- */}
      {imageView && (
        <ImageModal
          isOpen={imageView}
          imageSrc={imageUrl}
          onClose={() => setImageView(false)}
        />
      )}

      {/* ------- APPROVAL / REJECTION -------- */}
      <div className="bg-white shadow rounded-xl p-6 border-t">
        <h2 className="text-xl font-semibold border-b pb-2">
          Admin Approval
        </h2>

        <div className="mt-4 flex gap-4">
          {p.status !== "active" && (
            <button
              onClick={() =>
                helpers.alertFunction(
                  "Approve this product?",
                  p._id,
                  approveMutation.mutate
                )
              }
              className="px-5 py-2 bg-green-600 text-white rounded-lg shadow"
            >
              Approve Product
            </button>
          )}

          {p.status !== "rejected" && (
            <button
              onClick={() => setShowRejectModal(true)}
              className="px-5 py-2 bg-red-600 text-white rounded-lg shadow"
            >
              Reject Product
            </button>
          )}
        </div>
      </div>

      {/* ---------- REJECT MODAL ---------- */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-3">Reject Product</h2>

            <textarea
              className="w-full border p-2 rounded"
              rows={4}
              placeholder="Reason for rejection..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => setShowRejectModal(false)}
              >
                Cancel
              </button>

              <button
                className="px-4 py-2 bg-red-600 text-white rounded"
                onClick={() => rejectMutation.mutate()}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* Small reusable row */
function Detail({ label, value }) {
  return (
    <p className="text-gray-700">
      <span className="font-semibold">{label}: </span>
      {value ? value : "—"}
    </p>
  );
}
