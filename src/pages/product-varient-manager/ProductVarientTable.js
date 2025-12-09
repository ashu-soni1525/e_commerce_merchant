
import React, { useContext } from "react";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { MdAddBox, MdDelete } from "react-icons/md";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPut, apiPost } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";
import helpers from "utils/helpers";
import OImage from "components/reusable/OImage";
import OButton from "components/reusable/OButton";
import { Button } from "@mui/material";
import AddStockModal from "pages/inventory-manager/AddStockModal";
import { useState } from "react";


const ProductVarientTable = ({
    attributes = [], // can be array OR API response object { results: { docs: [...] , page, limit, totalDocs } }
    page = 1,
    setType,
    setSelectedItem,
    setADDShowModal,
    onDelete,
    fetchSingleAttribute
}) => {
    console.log("attributes", attributes);
    const { user } = useContext(AuthContext);
    const notification = useToastContext();
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const [selectedRows, setSelectedRows] = React.useState([]);
    const [selectAll, setSelectAll] = React.useState(false);
    const [addStockModal, setAddStockModal] = useState(false);
    const [selectedItems, setSelectedItems] = useState(null);
    console.log("selelctediitem", selectedItems);

    // Normalize input: support both attributes array and API response object
    const docs = Array.isArray(attributes)
        ? attributes
        : attributes?.results?.docs || [];

    // page/limit info if present
    const currentPage = attributes?.results?.page || page;
    const limit = attributes?.results?.limit || 10;

    const toggleRow = (id) => {
        setSelectedRows((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : [...prev, id]
        );
    };
    const toggleSelectAll = () => {
        if (selectAll) {
            setSelectedRows([]);
        } else {
            setSelectedRows(docs.map((item) => item._id));
        }
        setSelectAll(!selectAll);
    };

    const bulkApproveMutation = useMutation({
        mutationFn: async () => {
            return apiPost(apiPath.productbulkApprove, {
                ids: selectedRows,
            });
        },
        onSuccess: (res) => {
            notification.success(res?.message || "Products approved successfully!");
            setSelectedRows([]);
            setSelectAll(false);
            queryClient.invalidateQueries(["products"]);
        },
        onError: () => notification.error("Bulk approve failed"),
    });
    const bulkRejectMutation = useMutation({
        mutationFn: async () => {
            return apiPost("/v1/admin/product/approval/bulk-reject", {
                ids: selectedRows,
            });
        },
        onSuccess: (res) => {
            notification.success(res?.message || "Products rejected!");
            setSelectedRows([]);
            setSelectAll(false);
            queryClient.invalidateQueries(["products"]);
        },
        onError: () => notification.error("Bulk reject failed"),
    });

    const toggleStatusMutation = useMutation({
        mutationFn: async (attr) => {
            const payload = { status: attr.status === "active" ? "inactive" : "active" };
            return apiPut(`${apiPath.toggleVariant}/${attr._id}`, payload);
        },
        onSuccess: (res) => {
            notification.success(res.data?.message || "Status updated");
            queryClient.invalidateQueries(["attributes"]);
        },
        onError: () => notification.error("Status update failed")
    });

    // handlers for actions (view/edit/delete) — use provided props if available, otherwise navigate
    const handleView = (item) => {


        navigate(`/product/variant-view/${item._id}`);

    };

    const handleEdit = (item) => {
        navigate(`/product/edit-variant/${item?._id}`);

    };

    const handleDelete = (item) => {
        helpers.alertFunction(
            `Are you sure you want to delete SKU "${item.sku}"?`,
            item._id,
            (id) => {
                if (typeof onDelete === "function") {
                    onDelete(id);
                } else {
                    // fallback: call API directly (optional) or show warning
                    notification.error("Delete handler not provided");
                }
            }
        );
    };

    return (
        <div className="md:p-3">
            <div className="rounded-lg overflow-x-auto border relative">
                <div className="flex gap-3 mt-4 justify-end items-center mr-3 mb-3">
                    <OButton label="Add Product" onClick={() => navigate("/product-add")} />
                </div>

                <table className="w-full text-xs text-left text-[#A5A5A5]">
                    <thead className="text-gray900 border bg-bg">
                        <tr>
                            <th className="py-3 px-3">
                                <input
                                    type="checkbox"
                                    checked={selectAll}
                                    onChange={toggleSelectAll}
                                />
                            </th>

                            <th className="py-3 px-3">S.NO</th>
                            <th className="py-3 px-3">SKU</th>
                            <th className="py-3 px-3">Product Image</th>
                            <th className="py-3 px-3">Attributes</th>
                            <th className="py-3 px-3">Price</th>
                            <th className="py-3 px-3 text-center">Status</th>
                            <th className="py-3 px-3 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {docs.map((a, idx) => {
                            // Use variant images; fallback to productInfo.images[0]; final fallback to placeholder
                            const firstImage =
                                (a?.images && a.images.length > 0 && a.images[0]) ||
                                (a?.productInfo?.images && a.productInfo.images.length > 0 && a.productInfo.images[0]) ||
                                "/images/user.png";

                            // Attributes display: either attributesDetailed or attributes (simple)
                            const attributeText =
                                (a?.attributesDetailed && a.attributesDetailed.length > 0
                                    ? a.attributesDetailed.map(item => `${item?.attributeInfo?.name || 'attr'}: ${item?.value}`).join(", ")
                                    : (a?.attributes && a.attributes.length > 0
                                        ? a.attributes.map(it => `${it.attributeId || 'attr'}: ${it.value}`).join(", ")
                                        : "-"));

                            // Display price + mrp + discount
                            const priceDisplay = a?.price ?? "-";
                            const mrpDisplay = a?.mrp ?? "-";
                            const discountDisplay = a?.discountPercent ?? 0;

                            // S.NO calculation based on page & limit
                            const serial = idx + 1 + (Math.max(1, currentPage) - 1) * limit;

                            return (
                                <tr key={a._id || uuidv4()} className="bg-bg border-b">
                                    <td className="py-2 px-3 border-r">
                                        <input
                                            type="checkbox"
                                            checked={selectedRows.includes(a._id)}
                                            onChange={() => toggleRow(a._id)}
                                        />
                                    </td>

                                    <td className="py-2 px-3 border-r font-medium text-gray900">
                                        {serial}
                                    </td>

                                    <td className="py-2 px-3 border-r font-semibold">{a.sku || "-"}</td>

                                    <td className="py-2 px-3 border-r">
                                        <figure className="border w-[70px] h-[70px] rounded-lg overflow-hidden">
                                            <img src={firstImage} className="object-cover w-full h-full" alt={a.sku || 'product'} />
                                        </figure>
                                    </td>

                                    <td className="py-2 px-3 border-r">{attributeText}</td>

                                    <td className="py-2 px-3 border-r">
                                        {priceDisplay === "-" ? "-" : `₹${priceDisplay}`}
                                        {mrpDisplay !== "-" && (
                                            <span className="line-through ml-2 text-gray-400">₹{mrpDisplay}</span>
                                        )}
                                        {discountDisplay > 0 && (
                                            <span className="ml-2 text-green-600">({discountDisplay}% OFF)</span>
                                        )}
                                    </td>

                                    <td className="py-2 px-3 border-r text-center">
                                        <label className="inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={a.status === "active"}
                                                className="sr-only peer"
                                                onChange={() =>
                                                    helpers.alertFunction(
                                                        `Are you sure to ${a.status === 'active' ? 'deactivate' : 'activate'} "${a.sku || a._id}"?`,
                                                        a,
                                                        (confirmed) => toggleStatusMutation.mutate(confirmed)
                                                    )
                                                }
                                            />

                                            <div className="
                        w-10 h-5 bg-gray-200 rounded-full relative
                        peer-checked:bg-orange-500
                        after:content-[''] after:absolute after:top-0.5 after:left-[2px]
                        after:w-4 after:h-4 after:bg-white after:rounded-full after:transition-all
                        peer-checked:after:translate-x-full
                      "></div>
                                        </label>
                                    </td>

                                    <td className="py-2 px-3 text-center">

                                        <div className="flex justify-center items-center space-x-3">
                                            <div className="tooltip">
                                                <AiFillEye
                                                    className="w-5 h-5 cursor-pointer text-blue-600"
                                                    onClick={() => handleView(a)}
                                                />
                                                <span className="tooltip-text">View Variant Details</span>

                                            </div>
                                            <div className="tooltip">
                                                <AiFillEdit
                                                    className="w-5 h-5 cursor-pointer text-green-600"
                                                    onClick={() => handleEdit(a)}
                                                />
                                                <span className="tooltip-text">Edit Variant</span>

                                            </div>
                                            {/* ADD STOCK ICON WITH TOOLTIP — DIFFERENT ICON */}
                                            <div className="tooltip">
                                                <MdAddBox
                                                    onClick={() => {
                                                        setSelectedItems(a);
                                                        setAddStockModal(true);
                                                    }}
                                                    className="w-5 h-5 cursor-pointer text-blue-600"
                                                />
                                                <span className="tooltip-text">Add Stock</span>
                                            </div>
                                            {/* <MdDelete
                        className="w-5 h-5 cursor-pointer text-red-600"
                        onClick={() => handleDelete(a)}
                      /> */}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}


                        {isEmpty(docs) && (
                            <tr>
                                <td colSpan={12} className="text-center py-4">
                                    No records found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>
            <div>
                <AddStockModal
                    flag={0}
                    open={addStockModal}
                    onClose={() => setAddStockModal(false)}
                    variantId={selectedItems?._id}
                />
            </div>
        </div>
    );
};

export default ProductVarientTable;
