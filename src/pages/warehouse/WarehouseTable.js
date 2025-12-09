import React, { useContext } from "react";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { MdDelete } from "react-icons/md";   // ⬅ delete icon
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import helpers from "../../utils/helpers";
import useToastContext from "hooks/useToastContext";
import apiPath from "utils/apiPath";
import { apiPut, apiDelete } from "utils/apiFetch";
import { v4 as uuidv4 } from "uuid";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";


const WarehouseTable = ({
    brands,
    page,
    sort,
    setSort,
    setADDShowModal,
    setSelectedItem,
    setType,
    manager,
    setImageShowModal
}) => {
    const { t } = useTranslation();
    const { user } = useContext(AuthContext);
    const notification = useToastContext();
    const queryClient = useQueryClient();
    console.log("brands", brands);
    const navigate = useNavigate();
    // ======================================
    // 🔄 STATUS UPDATE MUTATION
    // ======================================
    const statusMutation = useMutation({
        mutationFn: async (item) => {
            const payload = {
                status: item.status === "inactive" ? "active" : "inactive",
            };
            return await apiPut(`${apiPath.warehouseUpdateStatus}/${item._id}`, payload);
        },
        onSuccess: (res) => {
            notification.success(res.data.message);
            queryClient.invalidateQueries(["brands"]);
        },
        onError: () => notification.error("Status update failed"),
    });

    // ======================================
    // ❌ DELETE BRAND MUTATION
    // ======================================
    const deleteWarehouseMutation = useMutation({
        mutationFn: async (id) => {
            const res = await apiDelete(`${apiPath.deleteWarehouse}/${id}`);
            if (!res.data.success) throw new Error(res.data.message || "Delete failed");
            return res.data;
        },
        onSuccess: (res) => {
            notification.success(res.message || "Warehouse deleted successfully");
            queryClient.invalidateQueries(["brands"]);
        },
        onError: (err) => {
            notification.error(err.message || "Delete failed");
        }
    });

    const TableCell = (val) => (
        <td className="py-2 px-3 border-r">{val || "N/A"}</td>
    );

    return (
        <div className="p-3">
            <div className="rounded-lg overflow-x-auto border relative">
                <table className="w-full text-xs text-left text-[#A5A5A5]">
                    <thead className="text-gray900 border bg-bg">
                        <tr>
                            <th className="py-3 px-3">{t("S.NO")}</th>
                            {/* <th className="py-3 px-3">{t("IMAGE")}</th> */}
                            <th className="py-3 px-3">Warehouse Name</th>
                            <th className="py-3 px-3">City</th>
                            <th className="py-3 px-3">State</th>
                            <th className="py-3 px-3">Country</th>
                            <th className="py-3 px-3">Pincode</th>
                            <th className="py-3 px-3">Manager Name</th>
                            <th className="py-3 px-3">Manager Phone</th>
                            <th className="py-3 px-3">{t("O_CREATED_AT")}</th>
                            <th className="py-3 px-3 text-center">{t("O_STATUS")}</th>
                            <th className="py-3 px-3 text-center">{t("O_ACTION")}</th>
                        </tr>
                    </thead>

                    <tbody>
                        {brands?.map((item, i) => (
                            <tr key={uuidv4()} className="bg-bg border-b">

                                {/* S.NO */}
                                <td className="py-2 px-3 border-r font-medium text-gray900">
                                    {i + 1 + 10 * (page - 1)}
                                </td>

                                {/* Brand Image */}
                                {/* <td className="py-2 px-3 border-r cursor-pointer">
                                    <figure className="border w-[70px] h-[70px] rounded-lg overflow-hidden">
                                        <img
                                            src={item.image || "/images/user.png"}
                                            className="object-cover w-full h-full"
                                            onClick={() => {
                                                setSelectedItem(item);
                                                setImageShowModal(true);
                                            }}
                                        />
                                    </figure>
                                </td> */}

                                {TableCell(item?.name)}
                                {TableCell(item?.city)}
                                {TableCell(item?.state)}
                                {TableCell(item?.country)}
                                {TableCell(item?.pincode)}
                                {TableCell(item?.managerName)}
                                {TableCell(item?.managerPhone)}




                                {TableCell(helpers.getDateAndTime(item?.createdAt))}

                                {/* STATUS TOGGLE */}
                                <td className="py-2 px-3 border-r text-center">
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={item.status === "active"}
                                            onChange={(e) =>
                                                helpers.alertFunction(
                                                    `Are you sure you want to ${e.target.checked ? "activate" : "deactivate"
                                                    } "${item.name}"?`,
                                                    item,
                                                    (confirmedItem) => statusMutation.mutate(confirmedItem)
                                                )
                                            }
                                            className="sr-only peer"
                                        />

                                        <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-gradientTo relative">
                                            <div
                                                className="
    absolute top-0.5 left-[2px] 
    w-4 h-4 bg-bg border rounded-full 
    transition-all duration-300 ease-in-out
    peer-checked:translate-x-full
  "
                                            />

                                        </div>
                                    </label>
                                </td>

                                {/* ACTIONS */}
                                <td className="py-2 px-3 text-center">
                                    <div className="flex justify-center space-x-3">

                                        {/* ✏ Edit */}
                                        <AiFillEdit
                                            className="w-5 h-5 cursor-pointer text-slate-600"
                                            onClick={() => {
                                                navigate(`/warehouse-edit/${item._id}`);
                                            }}
                                        />

                                        {/* 👁 View */}
                                        {/* <AiFillEye
                                            className="w-5 h-5 cursor-pointer text-slate-600"
                                            onClick={() => {
                                                setSelectedItem(item);
                                                setType("view");
                                                setADDShowModal(true);
                                            }}
                                        /> */}

                                        {/* 🗑 Delete */}
                                        <MdDelete
                                            className="w-5 h-5 cursor-pointer text-red-500"
                                            onClick={() =>
                                                helpers.alertFunction(
                                                    `Are you sure you want to delete "${item.name}"?`,
                                                    item._id,
                                                    (id) => deleteWarehouseMutation.mutate(id)
                                                )
                                            }
                                        />

                                    </div>
                                </td>

                            </tr>
                        ))}

                        {isEmpty(brands) && (
                            <tr>
                                <td colSpan={12} className="text-center py-4">
                                    {t("O_NO_RECORD_FOUND")}
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default WarehouseTable;
