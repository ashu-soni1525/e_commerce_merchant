import React, { useContext } from "react";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPut } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";
import helpers from "utils/helpers";

const MerchantTable = ({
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
    const navigate = useNavigate();

    // const toggleStatusMutation = useMutation({
    //     mutationFn: async (attr) => {
    //         const payload = { status: attr.status === "active" ? "inactive" : "active" };
    //         return apiPut(`${apiPath.updateAttribute}/${attr._id}`, payload);
    //     },
    //     onSuccess: (res) => {
    //         notification.success(res.data?.message || "Status updated");
    //         queryClient.invalidateQueries(["attributes"]);
    //     },
    //     onError: () => notification.error("Status update failed")
    // });

    return (
        <div className="p-3">
            <div className="rounded-lg overflow-x-auto border relative">
                <table className="w-full text-xs text-left text-[#A5A5A5]">

                    {/* TABLE HEADER */}
                    <thead className="text-gray900 border bg-bg">
                        <tr>
                            <th className="py-3 px-3">S.NO</th>
                            <th className="py-3 px-3">Business Name</th>
                            <th className="py-3 px-3">Business Type</th>
                            <th className="py-3 px-3">Mobile No.</th>
                            <th className="py-3 px-3">Email</th>
                            {/* <th className="py-3 px-3">Mobile</th> */}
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

                                <td className="py-2 px-3 border-r">{a.businessName}</td>
                                <td className="py-2 px-3 border-r">{a.businessType}</td>
                                <td className="py-2 px-3 border-r">{a.countryCode} {a.mobile}</td>
                                <td className="py-2 px-3 border-r">{a.email}</td>
                                {/* <td className="py-2 px-3 border-r">{a.status}</td> */}


                                {/* VALUES COLUMN */}

                                {/* STATUS */}
                                <td className="py-2 px-3 border-r text-center">
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={a.status === "active"}
                                            className="sr-only peer"
                                            // onChange={() =>
                                            //     helpers.alertFunction(
                                            //         `Are you sure to ${a.status === 'active' ? 'deactivate' : 'activate'} "${a.name}"?`,
                                            //         a,
                                            //         (confirmed) => toggleStatusMutation.mutate(confirmed)
                                            //     )
                                            // }
                                            onClick={()=>
                                            {
                                                notification.error("Please check the details then you can approve or reject of this merchant.");
                                                
                                            }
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

                                        {/* <AiFillEdit
                                            className="w-5 h-5 cursor-pointer text-slate-600"
                                            onClick={() => {
                                                setSelectedItem(a);
                                                setType("edit");
                                                setADDShowModal(true);
                                            }}
                                        /> */}

                                        <AiFillEye
                                            className="w-5 h-5 cursor-pointer text-slate-600"
                                            // onClick={async () => {
                                            //     const fullData = await fetchSingleAttribute(a._id);
                                            //     if (!fullData) return;

                                            //     setSelectedItem(fullData);
                                            //     setType("view");
                                            //     setADDShowModal(true);
                                            // }}

                                            onClick={() => {
                                                navigate(`/merchant-view/${a._id}`);
                                            }
                                            }
                                        />

                                        {/* <MdDelete
                                            className="w-5 h-5 cursor-pointer text-red-500"
                                            onClick={() =>
                                                helpers.alertFunction(
                                                    `Delete "${a.name}"?`,
                                                    a._id,
                                                    onDelete
                                                )
                                            }
                                        /> */}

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

export default MerchantTable;
