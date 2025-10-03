import React, { useContext, useState } from "react";
import { apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import helpers from "../../utils/helpers";
import OTableHead from "components/reusable/OTableHead";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';

const RestaurentTable = ({ country, allSubAdmin, page, sort, setSort, manager, setSelectedItem, setRestaurentStatusModal }) => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const notification = useToastContext();

  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
      };
      const path = `${apiPath.restaurentActivate}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result.data.message);
        allSubAdmin("listing");
      }
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };

  return (
    <div className="p-3">
      <div className="overflow-x-auto rounded-lg border relative">
        <table className="dark:text-gray-400 w-full text-xs text-left text-[#A5A5A5]">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="py-3 px-3">
                {t("S.NO")}
              </th>
              <OTableHead sort={sort} name={"REST_NAME"} fieldName={"name"} setSort={setSort} />
              <OTableHead sort={sort} name={"REST_OWNER_FLNAME"} fieldName={"ownerFullName"} setSort={setSort} />
              <OTableHead sort={sort} name={"REST_EMAIL"} fieldName={"email"} setSort={setSort} />
              <OTableHead sort={sort} name={"REST_COUN_CODE"} fieldName={"countryCode"} setSort={setSort} />
              <OTableHead sort={sort} name={"REST_PHONE"} fieldName={"phone"} setSort={setSort} />
              <OTableHead sort={sort} name={"REST_REG_STATUS"} fieldName={"registrationStatus"} setSort={setSort} />
              <OTableHead sort={sort} name={"REST_REJ_REASON"} fieldName={"rejectionReason"} setSort={setSort} />
              {/* <OTableHead sort={sort} name={"CREATED_DATE"} fieldName={"createdAt"} setSort={setSort} /> */}

              <th scope="col" className="text-center py-3 px-3 ">
                {t("O_STATUS")}
              </th>
              <th scope="col" className="py-3 px-3 text-center">
                {t("O_ACTION")}
              </th>
            </tr>
          </thead>
          <tbody>
            {country?.map((item, i) => (
              <tr key={uuidv4()} className={item?.isDeleted === true ? "font-medium bg-white border-b dark:bg-gray-800 dark:border-gray-700 remove-data" : "bg-white border-b dark:bg-gray-800 dark:border-gray-700"}>

                <th scope="row" className="py-2 px-3 border-r font-medium text-gray-900  dark:text-white">
                  {i + 1 + 10 * (page - 1)}
                </th>
                <td className="py-2 px-3 border-r">{item?.name}</td>
                <td className="py-2 px-3 border-r">{item?.ownerFullName}</td>
                <td className="py-2 px-3 border-r">{item?.email}</td>
                <td className="py-2 px-3 border-r">{item?.countryCode}</td>
                <td className="py-2 px-3 border-r">{item?.phone}</td>
                <td className="py-2 px-3 border-r">{item?.registrationStatus}</td>
                <td className="py-2 px-3 border-r">{item?.rejectionReason}</td>
                {/* <td className="py-2 px-3 border-r">{helpers.getDateAndTime(item?.createdAt)}</td> */}
                <td className="py-2 px-3 text-center border-r ">
                  {item?.isDeleted === true ? (
                    <span className="">Deleted</span>
                  ) : (
                    <label
                      className={`items-center cursor-pointer inline-flex relative ${helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0) ? "opacity-50 cursor-not-allowed" : ""}`}
                      title={`${item?.status === "active" ? "Active" : "Inactive"}`}
                    >
                      <input
                        className="sr-only peer"
                        disabled={helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0)}
                        checked={item?.status === "active"}
                        onChange={(e) => helpers.alertFunction(`Are you sure you want to ${e.target.checked ? "active" : "inactive"} "${item.name}"?`, item, handelStatusChange)}
                        type="checkbox"
                      />
                      <div
                        className={`peer peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 w-10 h-5 bg-gray-200 rounded-full dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-gradientTo ${helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0) ? "bg-gray-300 dark:bg-gray-600" : ""
                          }`}
                      />
                    </label>
                  )}
                </td>
                <td className="py-2 px-6 border-l">
                  <div className="">
                    <ul className="flex justify-center">
                      {(manager?.view || user.permission?.length === 0) && (
                        <li
                          onClick={() => {
                            navigate("/restaurent-manager/view", {
                              state: item?._id,
                            });
                          }}
                          className="px-2 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent"
                        >
                          <a>

                            <AiFillEye className="cursor-pointer w-5 h-5 text-slate-600" />
                          </a>
                        </li>

                      )}
                      {(manager?.add || user.permission?.length === 0) && (
                        <li
                          onClick={() => {
                            setRestaurentStatusModal(true);
                            setSelectedItem(item);
                          }}
                          className="px-2 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent"
                        >
                          <a>

                            <AiFillEdit className="w-5 h-5 cursor-pointer text-slate-600" />
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
            {isEmpty(country) ? (
              <tr className="bg-white border-b w-full text-center dark:bg-gray-800 dark:border-gray-700">
                <td className="py-4 px-6" colSpan={12}>
                  {t("O_NO_RECORD_FOUND")}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default RestaurentTable;
