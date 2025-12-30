

// export default AddStockModal;
import React from "react";
import { apiPost, apiGet } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToastContext from "hooks/useToastContext";
import { useForm } from "react-hook-form";

const AddStockModal = ({ open, onClose, productId, variantId, flag, selecteditem }) => {
    console.log("productId", productId);
    console.log("variantId", variantId);



    console.log("selectediitem", selecteditem);

    const notification = useToastContext();
    const queryClient = useQueryClient();

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        defaultValues: {
            warehouseId: "",
            operation: "set",
            quantity: "",
            source: "",
            reason: "",
        },
    });

    // Fetch warehouse list
    const { data: warehouseData } = useQuery({
        queryKey: ["warehouseList"],
        queryFn: async () => {
            const res = await apiGet(apiPath.warehouseList);
            return res?.data?.results?.docs || [];
        }
    });

    const mutation = useMutation({
        mutationFn: async (formData) => {
            const payload = {
            warehouseId: flag === 1 
                ? selecteditem?.warehouseId       // from backend row
                : formData.warehouseId,           // selected by user
            operation: formData.operation,
            quantity: Number(formData.quantity),
        };


            // -----------------------------------------
            // 🔥 SUPER IMPORTANT: Decide ID dynamically
            // -----------------------------------------
            // If variantId is present → variant stock update  
            if (variantId) {
                payload.variantId = variantId;
            }

            // If productId is present → simple product stock update  
            if (productId) {
                payload.productId = productId;
            }


            // Optional fields
            if (formData.source) payload.source = formData.source;
            if (formData.reason) payload.reason = formData.reason;

            return apiPost(apiPath.updateStock, payload);
        },

        onSuccess: (res) => {
            notification.success(res?.data?.message || "Stock Updated");
            queryClient.invalidateQueries();
            reset();
            onClose();
        },

        onError: () => notification.error("Stock update failed"),
    });

    const onSubmit = (data) => mutation.mutate(data);

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-bg text-text p-5 rounded-md w-[350px] shadow">
                <h2 className="text-lg font-semibold mb-4">Update Stock</h2>

                <form onSubmit={handleSubmit(onSubmit)}>

                    {/* Warehouse */}
                    {/* Warehouse */}
                    <label className="text-sm font-medium">Warehouse</label>

                    {flag === 1 ? (
                        // Coming from WarehouseTable → disable input
                        <input
                            type="text"
                            className="border p-2 w-full mb-3 rounded bg-gray-200 cursor-not-allowed"
                            value={selecteditem?.warehouseName}
                            disabled
                        />
                    ) : (
                        // Normal mode → dropdown
                        <select
                            className="border p-2  w-full mb-3 rounded"
                            {...register("warehouseId", { required: "Warehouse is required" })}
                        >
                            <option value="">Select Warehouse</option>

                            {warehouseData?.map((w) => (
                                <option key={w._id} value={w._id}>{w.name}</option>
                            ))}
                        </select>
                    )}

                    {errors.warehouseId && <p className="text-red-500 text-xs">{errors.warehouseId.message}</p>}

                    {/* Operation */}
                    <label className="text-sm font-medium">Operation</label>
                    <select className="border p-2 w-full mb-3 rounded" {...register("operation")}>
                        {
                            flag === 0 ? <option value="set">Set</option> : null
                        }
                        {
                            flag === 1 ? <div><option value="increase">Increase</option>
                                <option value="decrease">Decrease</option></div> : null
                        }
                    </select>

                    {/* Quantity */}
                    <label className="text-sm font-medium">Quantity</label>
                    <input
                        type="number"
                        className="border p-2 w-full mb-3 rounded"
                        {...register("quantity", { required: "Quantity is required" })}
                    />
                    {errors.quantity && <p className="text-red-500 text-xs">{errors.quantity.message}</p>}

                    {/* Optional Source */}
                    <label className="text-sm font-medium">Source (optional)</label>
                    <input className="border p-2 w-full mb-3 rounded" {...register("source")} />

                    {/* Optional Reason */}
                    <label className="text-sm font-medium">Reason (optional)</label>
                    <input className="border p-2 w-full mb-4 rounded" {...register("reason")} />

                    {/* Buttons */}
                    <div className="flex justify-end gap-2 mt-4">
                        <button type="button" className="px-4 py-1 bg-gray-400 text-white rounded" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-1 bg-blue-600 text-white rounded">Save</button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddStockModal;
