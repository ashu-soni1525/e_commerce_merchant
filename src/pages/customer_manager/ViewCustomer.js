import React, { useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import helpers from "utils/helpers";
import { FaCircleArrowLeft } from "react-icons/fa6";
import OImage from "components/reusable/OImage";
import UserLog from "./CustomerLog";
import UserDetailTabs from "./UserDetailTabs";
import ChangePassword from "./ChangePassword";
import UserTransaction from "./UserTransaction";

function ViewCustomer() {
  const { t } = useTranslation();
  const router = useNavigate();
  const { state } = useLocation();
  const [selectedUser, setSelecetdUser] = useState({});
  const [tab, setTab] = useState("view");

  useEffect(() => {
    if (!state) {
      router("/customer-manager");
    } else {
      getUserDetails();
    }
  }, [state]);

  const getUserDetails = async () => {
    try {
      const res = await apiGet(apiPath.customer + "/details", {
        userId: state || "66b9d1ca874b1c1f2e616c52",
      });
      if (res?.data?.success) {
        setSelecetdUser(res?.data.results);
      }
    } catch (error) {}
  };

  const getTableData = (details, inputClass, onClick) => {
    return (
      <td
        onClick={onClick}
        className={`py-2 px-4 border-r border dark:border-[#ffffff38] text-center font-semibold ${
          inputClass || ""
        }`}
      >
        {details || "N/A"}
      </td>
    );
  };

  const getTableHeader = (name) => {
    return <th className="text-center py-3 px-6">{t(name)}</th>;
  };

  return (
    <>
      <UserDetailTabs tab={tab} setTab={setTab} />
      {tab === "view" && (
        <>
          <div>
            <div className="bg-[#F9F9F9] dark:bg-slate-900">
              <div className="px-3 py-4">
                <div className="flex active mb-5 ml-4 ">
                  <Link aria-current="page" className="" to={-1}>
                    <FaCircleArrowLeft size={27} />
                  </Link>
                </div>
                <div className="border rounded-lg mb-5 ">
                  <table className="w-full text-xs text-left text-[#A5A5A5] dark:text-gray-400 ">
                    <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400 dark:border-[#ffffff38]">
                      <tr>
                        {getTableHeader("NAME_OF_THE_USER")}
                        {getTableHeader("PROFILE_PIC")}
                        {getTableHeader("COUNTRY_CODE")}
                        {getTableHeader("PHONE_NUMBER")}
                        {getTableHeader("EMAIL_ID")}
                        {getTableHeader("REGISTERED_ON")}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                        {getTableData(selectedUser?.fullName)}
                        <td
                          className={`py-2 px-4 border-r border dark:border-[#ffffff38] flex justify-center`}
                        >
                          <OImage
                            className="h-20 w-20 border rounded-full"
                            src={selectedUser?.profilePic || "/images/user.png"}
                            alt="user"
                          />
                        </td>
                        {getTableData(
                          "+" +
                            (selectedUser?.countryCode
                              ? selectedUser?.countryCode
                              : "N/A")
                        )}
                        {getTableData(selectedUser?.mobile || "N/A")}
                        {getTableData(selectedUser?.email || "N/A")}
                        {getTableData(
                          helpers?.getDateAndTime(selectedUser?.createdAt)
                        )}
                      </tr>
                    </tbody>
                  </table>
                </div>
                <UserLog selectedUser={selectedUser} />
              </div>
            </div>
          </div>
        </>
      )}
      {tab === 'changePassword' && <ChangePassword state={state}/>}
      {tab === 'transaction' && <UserTransaction users={selectedUser} />}
    </>
  );
}

export default ViewCustomer;
