import React from "react";
import helpers from "utils/helpers";
import { useTranslation } from "react-i18next";

const StatusToggle = ({ manager, user, item, handleStatusChange }) => {
    const { t } = useTranslation();

    if (!(manager?.add || manager?.edit || user?.role === "admin")) return null;

    return (
        <td className="py-2 px-4 border-r dark:border-[#ffffff38] text-center">
            <label
                className="inline-flex relative items-center cursor-pointer group"
                title={helpers.ternaryCondition(item?.status === "active", "Active", "Inactive")}
            >
                <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={item?.status === "active"}
                    onChange={(e) =>
                        helpers.alertFunction(
                            `${t("ARE_YOU_SURE_YOU_WANT_TO")} ${helpers.ternaryCondition(e.target.checked, "active", "inactive")} '${item.name}'?`,
                            item,
                            handleStatusChange
                        )
                    }
                />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-focus:ring-4 peer-focus:ring-orange-300 dark:peer-focus:ring-orange-400 dark:bg-gray-700 relative transition-all duration-500 ease-in-out after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-transform after:duration-500 after:ease-in-out after:shadow-md dark:border-gray-600 peer-checked:bg-gradient-to-r peer-checked:from-orange-400 peer-checked:to-orange-600 peer-checked:after:translate-x-6 peer-checked:after:border-white group-hover:scale-110" />
            </label>
        </td>
    );
};

export default StatusToggle;