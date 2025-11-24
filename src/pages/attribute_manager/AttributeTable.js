import React, { useContext } from "react";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPut } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import helpers from "utils/helpers";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import { v4 as uuidv4 } from "uuid";

const AttributeTable = ({
    attributes = [],
    page = 1,
    setType,
    setSelectedItem,
    setADDShowModal,
    onDelete,
    fetchSingleAttribute
}) => {

    const { user } = useContext(AuthContext);
    const notification = useToastContext();
    const queryClient = useQueryClient();

    const toggleStatusMutation = useMutation({
        mutationFn: async (attr) => {
            const payload = { status: attr.status === "active" ? "inactive" : "active" };
            return apiPut(`${apiPath.updateAttribute}/${attr._id}`, payload);
        },
        onSuccess: (res) => {
            notification.success(res.data?.message || "Status updated");
            queryClient.invalidateQueries(["attributes"]);
        },
        onError: () => notification.error("Status update failed")
    });

    return (
        <div className="p-3">
            <div className="rounded-lg overflow-x-auto border relative">
                <table className="w-full text-xs text-left text-[#A5A5A5]">

                    {/* TABLE HEADER */}
                    <thead className="text-gray900 border bg-bg">
                        <tr>
                            <th className="py-3 px-3">S.NO</th>
                            <th className="py-3 px-3">Name</th>
                            <th className="py-3 px-3">Type</th>
                            <th className="py-3 px-3">Input</th>
                            <th className="py-3 px-3">Scope</th>
                            <th className="py-3 px-3">Values</th>
                            <th className="py-3 px-3 text-center">Status</th>
                            <th className="py-3 px-3 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {attributes.map((a, idx) => (
                            <tr key={uuidv4()} className="bg-bg border-b">

                                {/* 👉 S.NO */}
                                <td className="py-2 px-3 border-r font-medium text-gray900">
                                    {idx + 1 + 10 * (page - 1)}
                                </td>

                                <td className="py-2 px-3 border-r">{a.name}</td>
                                <td className="py-2 px-3 border-r">{a.type}</td>
                                <td className="py-2 px-3 border-r">{a.inputType}</td>
                                <td className="py-2 px-3 border-r">{a.scope}</td>

                                {/* VALUES COLUMN */}
                                <td className="py-2 px-3 border-r">
                                    {a.inputType === "number" || a.inputType === "range" ? (
                                        a.validation?.min !== null && a.validation?.max !== null
                                            ? `${a.validation.min} – ${a.validation.max}`
                                            : "—"
                                    ) : a.inputType === "boolean" ? (
                                        a.validation?.booleanValue ? "True" : "False"
                                    ) : a.inputType === "text" || a.inputType === "textarea" ? (
                                        a.validation?.textValue || "Free Input"
                                    ) : (
                                        <>
                                            {a.values?.slice(0, 3).map(v => v.label || v.value).join(", ")}
                                            {a.values?.length > 3 ? ` +${a.values.length - 3}` : ""}
                                        </>
                                    )}
                                </td>

                                {/* STATUS */}
                                <td className="py-2 px-3 border-r text-center">
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={a.status === "active"}
                                            className="sr-only peer"
                                            onChange={() =>
                                                helpers.alertFunction(
                                                    `Are you sure to ${a.status === 'active' ? 'deactivate' : 'activate'} "${a.name}"?`,
                                                    a,
                                                    (confirmed) => toggleStatusMutation.mutate(confirmed)
                                                )
                                            }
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

                                {/* ACTION BUTTONS */}
                                <td className="py-2 px-3 text-center">
                                    <div className="flex justify-center space-x-3">

                                        <AiFillEdit
                                            className="w-5 h-5 cursor-pointer text-slate-600"
                                            onClick={() => {
                                                setSelectedItem(a);
                                                setType("edit");
                                                setADDShowModal(true);
                                            }}
                                        />

                                        <AiFillEye
                                            className="w-5 h-5 cursor-pointer text-slate-600"
                                            onClick={async () => {
                                                const fullData = await fetchSingleAttribute(a._id);
                                                if (!fullData) return;

                                                setSelectedItem(fullData);
                                                setType("view");
                                                setADDShowModal(true);
                                            }}
                                        />

                                        <MdDelete
                                            className="w-5 h-5 cursor-pointer text-red-500"
                                            onClick={() =>
                                                helpers.alertFunction(
                                                    `Delete "${a.name}"?`,
                                                    a._id,
                                                    onDelete
                                                )
                                            }
                                        />

                                    </div>
                                </td>
                            </tr>
                        ))}

                        {/* EMPTY ROW */}
                        {isEmpty(attributes) && (
                            <tr>
                                <td colSpan={12} className="text-center py-4">
                                    No records found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AttributeTable;
