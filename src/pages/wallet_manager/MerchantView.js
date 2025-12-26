import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import helpers from "utils/helpers";
import { useNavigate } from "react-router-dom";
import { IoIosArrowRoundBack } from "react-icons/io";
import ImageModal from "components/reusable/ImageModa";

export default function MerchantView() {
    const { id } = useParams();
    const notification = useToastContext();
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const [rejectReason, setRejectReason] = useState("");
    const [imageView,setImageView] = useState(false);
    const [imageUrl,setImageUrl] = useState(null);
    const [showRejectModal, setShowRejectModal] = useState(false);

    // ---------------------------
    // FETCH MERCHANT DETAIL
    // ---------------------------
    const { data, isLoading, isError } = useQuery({
        queryKey: ["merchant-details", id],
        queryFn: async () => {
            const res = await apiGet(`${apiPath.merchantSingle}/${id}`);
            if (!res?.data?.success) throw new Error("Failed to load merchant");
            return res.data.results;
        },
    });

    // ---------------------------
    // APPROVAL API
    // ---------------------------
    const approveMutation = useMutation({
        mutationFn: async () => {
            const res = await apiPost(`${apiPath.merchantApproval}/${id}`, {
                action: "approve",
            });
            return res.data;
        },
        onSuccess: (res) => {
            notification.success("Merchant Approved Successfully");
            queryClient.invalidateQueries(["merchant-details"]);
        },
        onError: () => notification.error("Approval Failed"),
    });

    // ---------------------------
    // REJECT API
    // ---------------------------
    const rejectMutation = useMutation({
        mutationFn: async () => {
            const res = await apiPost(`${apiPath.merchantApproval}/${id}`, {
                action: "reject",
                rejectionReason: rejectReason,
            });
            return res.data;
        },
        onSuccess: () => {
            notification.success("Merchant Rejected");
            setShowRejectModal(false);
            setRejectReason("");
            queryClient.invalidateQueries(["merchant-details"]);
        },
        onError: () => notification.error("Rejection Failed"),
    });

    if (isLoading)
        return <div className="p-6 text-center text-lg font-semibold">Loading...</div>;

    if (isError)
        return <div className="p-6 text-center text-red-500">Something went wrong</div>;

    const m = data;
    console.log("m", m);

    // STATUS BADGE COLORS
    const statusColors = {
        active: "bg-green-100 text-green-700",
        pending: "bg-yellow-100 text-yellow-700",
        rejected: "bg-red-100 text-red-700",
    };

    return (
        <div className="p-6 space-y-6">

            {/* HEADER */}
            <button onClick={() => {
                navigate(-1);
            }
            } className="px-3 py-2 bg-[btnBg] text-text flex gap-2 items-center"> <IoIosArrowRoundBack />
                Back</button>
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">
                    Merchant Details
                </h1>

                <span
                    className={`px-4 py-1 rounded-full text-sm font-medium ${statusColors[m.status] || "bg-gray-200"
                        }`}
                >
                    {m.status.toUpperCase()}
                </span>
            </div>

            {/* -------- BUSINESS CARD -------- */}
            <div className="bg-white shadow rounded-xl p-6 space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">
                    Business Information
                </h2>

                <div className="grid grid-cols-2 gap-4">
                    <Detail label="Business Name" value={m.businessName} />
                    <Detail label="Business Type" value={m.businessType} />
                    <Detail label="Owner Name" value={m.ownerName} />
                    <Detail label="Legal Name" value={m.legalName} />
                    <Detail label="Email" value={m.email} />
                    <Detail label="Phone" value={`${m.countryCode} ${m.mobile}`} />
                </div>

                {m.status === "rejected" && (
                    <div className="mt-2 p-3 bg-red-50 rounded-md border border-red-200">
                        <strong className="text-red-700">Rejection Reason:</strong>{" "}
                        {m.rejectionReason}
                    </div>
                )}
            </div>

            {/* -------- ADDRESS CARD -------- */}
            {m.businessAddress && (
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-xl font-semibold border-b pb-2">Business Address</h2>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <Detail label="Label" value={m.businessAddress.label} />
                        <Detail
                            label="Address"
                            value={`${m.businessAddress.addressLine1}, ${m.businessAddress.addressLine2}`}
                        />
                        <Detail label="City" value={m.businessAddress.city} />
                        <Detail label="State" value={m.businessAddress.state} />
                        <Detail label="Country" value={m.businessAddress.country} />
                        <Detail label="Pincode" value={m.businessAddress.pinCode} />
                    </div>
                </div>
            )}

            {/* -------- TAX CARD -------- */}
            {m.tax && (
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-xl font-semibold border-b pb-2">Tax Information</h2>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <Detail label="GST Number" value={m.tax.gstNumber} />
                        <Detail label="CIN" value={m.tax.CIN} />
                        <Detail label="TAN" value={m.tax.TAN} />
                        <Detail
                            label="Business Registration No"
                            value={m.tax.businessRegistrationNumber}
                        />
                    </div>

                    <h3 className="mt-4 font-semibold">Tax Documents</h3>
                    <div className="flex gap-4 mt-2 flex-wrap">
                        {m.tax.taxDocs.map((doc, index) => (
                            <img
                                key={index}
                                src={doc.file}
                                   onClick={()=>
                                    {
                                        setImageView(true);
                                        setImageUrl(doc.file);
                                    }
                                    }
                                alt="Tax Doc"
                                className="w-32 h-32 cursor-pointer rounded border object-cover"
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* -------- BANK CARD -------- */}
            {m.bankDetails && (
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-xl font-semibold border-b pb-2">Bank Information</h2>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <Detail label="Account Holder" value={m.bankDetails.accountHolderName} />
                        <Detail label="Bank" value={m.bankDetails.bankName} />
                        <Detail label="Account No." value={m.bankDetails.accountNumber} />
                        <Detail label="IFSC" value={m.bankDetails.ifsc} />
                    </div>
                </div>
            )}

            {
                imageView &&
                (
                    <ImageModal isOpen={imageView} imageSrc={imageUrl} onClose={()=>setImageView(false)} />
                )
            }
            {/* -------- KYC DOCUMENTS -------- */}
            {m.kycDocuments?.length > 0 && (
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-xl font-semibold border-b pb-2">KYC Documents</h2>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        {m.kycDocuments.map((doc, i) => (
                            <div key={i} className="flex flex-col items-start gap-2">
                                <span className="font-semibold capitalize">{doc.type}</span>
                                <img
                                    src={doc.file}
                                    alt={doc.type}
                                    onClick={()=>
                                    {
                                        setImageView(true);
                                        setImageUrl(doc.file);
                                    }
                                    }
                                    className="w-40 h-40 cursor-pointer border rounded object-cover"
                                />
                                <span className="text-sm text-gray-500">
                                    Verified: {doc.verified ? "Yes" : "No"}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* --------------------------------------------------
          APPROVAL / REJECTION SECTION
      --------------------------------------------------- */}
            {/* --------------------------------------------------
    APPROVAL / REJECTION SECTION
--------------------------------------------------- */}

            <div className="bg-white shadow rounded-xl p-6 border-t">

                <h2 className="text-xl font-semibold border-b pb-2">Admin Approval</h2>

                <div className="mt-4 flex gap-4">

                    {/* Show APPROVE button only when NOT active */}
                    {m.status !== "active" && (
                        <button
                            onClick={() =>
                                helpers.alertFunction(
                                    "Are you sure you want to approve this merchant?",
                                    m._id,
                                    approveMutation.mutate
                                )
                            }
                            className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow"
                        >
                            Approve Merchant
                        </button>
                    )}
                    {
                        m.status !== "rejected" &&
                        (
                            <button
                                onClick={() => setShowRejectModal(true)}
                                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow"
                            >
                                Reject Merchant
                            </button>
                        )
                    }
                    {/* Reject button ALWAYS visible */}

                </div>
            </div>


            {/* -----------------------------------
          REJECT MODAL
      ------------------------------------ */}
            {showRejectModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-xl shadow-lg w-96">
                        <h2 className="text-xl font-semibold mb-3">Reject Merchant</h2>

                        <textarea
                            className="w-full border p-2 rounded"
                            rows={4}
                            placeholder="Enter rejection reason..."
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

/* Small reusable field block */
function Detail({ label, value }) {
    return (
        <p className="text-gray-700">
            <span className="font-semibold">{label}: </span>
            {value || "—"}
        </p>
    );
}
