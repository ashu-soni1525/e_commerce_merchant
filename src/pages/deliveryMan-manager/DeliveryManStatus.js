import OInputField from "components/reusable/OInputField";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { preventMaxInput } from "utils/validations";

const DeliveryManStatus = ({
    setDeliveryManStatusModal,
    getDeliveryManStatus,
    hanldeStatusUpdte,
    selectedItem,
}) => {
    const [statuses, setStatuses] = useState([]);
    const [newStatus, setNewStatus] = useState("");
    const [reason, setReason] = useState(null)
    const { t } = useTranslation()
    const [isUpdating, setIsUpdating] = useState(false); // 🔥 new state


    useEffect(() => {
        const allStatuses = getDeliveryManStatus();
        setStatuses(allStatuses);
        setNewStatus(selectedItem?.registrationStatus || "");
    }, [selectedItem, getDeliveryManStatus]);

    const handleSave = async () => {
        if (!newStatus) return;

        const payload = { registrationStatus: newStatus, ...(reason !== null && { reason }) };

        try {
            setIsUpdating(true);
            await hanldeStatusUpdte(selectedItem?._id, payload);
            setDeliveryManStatusModal(false);
        } catch (err) {
            console.error("Update failed:", err);
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div>
            <div className="overflow-y-auto justify-center  fixed inset-0 z-50 flex overflow-x-hidden items-center outline-none focus:outline-none">
                <div className="relative max-w-sm my-6 mx-auto  w-[90%]">
                    <div className="sm:py-4 sm:px-2 py-8 px-8 ">
                        <div className="border-0  relative flex flex-col  shadow-lg outline-none rounded-lg w-full bg-white  focus:outline-none">
                            <div className="flex dark:bg-LightBlue border-solid items-center   p-5 border-b justify-between border-slate-200 rounded-t">
                                {<h3 className="text-xl font-semibold">Update status for {selectedItem?.firstName}</h3>}
                                <button
                                    className=" ml-auto justify-center text-black border-2 items-center h-8 w-8  float-right flex rounded-full text-3xl leading-none outline-none font-extralight focus:outline-none"
                                    onClick={() => {
                                        setDeliveryManStatusModal(false);
                                    }}
                                >
                                    <span className=" text-[#B8BBBF]  text-4xl " title="Close">
                                        ×
                                    </span>
                                </button>
                            </div>


                            <div className=' p-6 relative dark:bg-gray-800 flex-auto'>
                                <OInputField
                                    defaultValue={selectedItem?.registrationStatus}
                                    type="select"
                                    name="status"
                                    id="status"
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                    selectOptions={statuses}
                                    wrapperClassName="mb-4"
                                />
                                {newStatus === 'rejected' &&
                                    <OInputField
                                        wrapperClassName="relative z-0 w-full group"
                                        type={"text"}
                                        name="reason"
                                        value={reason || selectedItem?.rejectionReason}
                                        id="reason"
                                        placeholder={t('ENTER_REG_CANCEL_REASON')}
                                        inputLabel={
                                            <>
                                                {t("ENTER_REG_CANCEL_REASON")}
                                                <span className="text-red-500">*</span>
                                            </>
                                        }
                                        onInput={(e) => {
                                            preventMaxInput(e, 50);
                                            setReason(e.target.value);
                                        }}
                                    />
                                }
                            </div>
                            <div className="justify-center dark:bg-LightBlue border-t p-6 border-solid flex items-center border-slate-200 rounded-b">
                                <button
                                    onClick={() => setDeliveryManStatusModal(false)}
                                    title={t("O_CANCEL")}
                                    className="text-black bg-[#E1E1E1] font-normal px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
                                    type="button"

                                >
                                    {t("O_CANCEL")}
                                </button>

                                <button

                                    title={t("O_SAVE")}
                                    onClick={handleSave}
                                    className="bg-gradientTo text-white active:bg-emerald-600 font-normal text-sm px-6 flex gap-2 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"

                                >
                                    {t("O_SAVE")}
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeliveryManStatus;
