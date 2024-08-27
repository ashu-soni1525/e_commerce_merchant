import React, { useContext, useEffect, useState } from "react";
import { apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import dayjs from "dayjs";
import useToastContext from "hooks/useToastContext";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import { BsArrowUpShort } from "react-icons/bs";
import AuthContext from "context/AuthContext";
import { isEmpty, startCase } from "lodash";
import helpers from "../../utils/helpers";
import OTableHead from "components/reusable/OTableHead";
import { useNavigate } from "react-router-dom";
import RatingManager from "pages/rating_supplier/Rating";
import { Rating } from "@mui/material";

const SupplierTable = ({ country, allSubAdmin, page, sort, setSort, setADDShowModal, setSelectedItem, setType, manager }) => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const [activeIndex, setActiveIndex] = useState(null);
  const notification = useToastContext();
  const navigate = useNavigate();

  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
      };
      const path = `${apiPath.supplierStatus}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result.data.message);
        allSubAdmin({ statusChange: 1 });
      }
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };

  const handleAccordionOnOff = (i) => {
    if (activeIndex !== i) return setActiveIndex(i);
    return setActiveIndex(null);
  };

  return (
    <div className="p-3">
      <div className="overflow-x-auto rounded-lg border relative">
        <table className="dark:text-gray-400 w-full text-xs text-left text-[#A5A5A5]">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="py-3 px-6">
                {t("S.NO")}
              </th>
              <OTableHead sort={sort} name={"SUPPLIER_NAME"} fieldName={"name"} setSort={setSort} />
              <OTableHead sort={sort} name={"COUNTRY_CODE"} fieldName={"countryCode"} setSort={setSort} />
              <OTableHead sort={sort} name={"MOBILE_NUMBER"} fieldName={"mobile"} setSort={setSort} />
              <OTableHead sort={sort} name={"EMAIL_ID"} fieldName={"email"} setSort={setSort} />
              <OTableHead sort={sort} name={"RATING"} fieldName={"rating"} setSort={setSort} />
              <OTableHead sort={sort} name={"SALES_COMMISSION"} fieldName={"adminCommission"} setSort={setSort} />
              <OTableHead sort={sort} name={"CREATED_DATE"} fieldName={"createdAt"} setSort={setSort} />
              {/* {(manager?.add || user?.permission?.length === 0) && ( */}
              <th scope="col" className="text-center py-3 px-6 ">
                {t("O_STATUS")}
              </th>
              {/* )} */}
              <th scope="col" className="py-3 px-6 text-center">
                {t("O_ACTION")}
              </th>
            </tr>
          </thead>
          <tbody>
            {country?.map((item, i) => (
              <>
                <tr key={i} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  {" "}
                  <th scope="row" className="py-2 px-3 border-r font-medium text-gray-900  dark:text-white">
                    {i + 1 + 10 * (page - 1)}
                  </th>
                  <td className="py-2 px-3 border-r">{item?.fullName}</td>
                  <td className="py-2 px-3 border-r">{"+" + item?.countryCode}</td>
                  <td className="py-2 px-3 border-r">{item?.mobile || "N/A"}</td>
                  <td className="py-2 px-3 border-r">{item?.email}</td>
                  <td className="py-2 px-3 border-r flex justify-start hover:underline cursor-pointer" onClick={() => handleAccordionOnOff(i)}>
                    <Rating name="read-only" value={item?.rating} precision={0.5} readOnly />
                  </td>
                  <td className="py-2 px-3 border-r">{item?.adminCommission}</td>
                  <td className="py-2 px-3 border-r">{helpers.getDateAndTime(item?.createdAt)}</td>
                  {/* {(manager?.add || user?.permission?.length === 0) && ( */}
                  <td className="py-2 px-3 border-r text-center">
                    <label className={`inline-flex relative items-center cursor-pointer ${(!isEmpty(manager) ? !manager?.add : !user?.permission?.length === 0) ? "opacity-50 cursor-not-allowed" : ""}`} title={`${item?.status === "active" ? "Active" : "Inactive"}`}>
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={item?.status === "active"}
                        disabled={!isEmpty(manager) ? !manager?.add : !user?.permission?.length === 0}
                        onChange={(e) => helpers.alertFunction(`Are you sure you want to ${e.target.checked ? "active" : "inactive"} "${item.name}"?`, item, handelStatusChange)}
                      />
                      <div
                        className={`w-10 h-5 bg-gray-200 rounded-full peer peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-gradientTo ${
                          (!isEmpty(manager) ? !manager?.add : !user?.permission?.length === 0) ? "bg-gray-300 dark:bg-gray-600" : ""
                        }`}
                      />
                    </label>
                  </td>
                  {/* )} */}
                  <td className="py-2 px-3 border-l">
                    <div className="">
                      <ul className="flex justify-center">
                        {(manager?.add || user.permission?.length === 0) && (
                          <li
                            onClick={() => {
                              setADDShowModal(true);
                              setSelectedItem(item);
                              setType("edit");
                            }}
                            className="px-2 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent"
                          >
                            <a>
                              {" "}
                              <AiFillEdit className="cursor-pointer w-5 h-5 text-slate-600" />
                            </a>
                          </li>
                        )}
                        {(manager?.view || user.permission?.length === 0) && (
                          <li
                            onClick={() => {
                              setADDShowModal(true);
                              setSelectedItem(item);
                              setType("view");
                            }}
                            className="px-2 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent"
                          >
                            <a>
                              {" "}
                              <AiFillEye className="cursor-pointer w-5 h-5 text-slate-600" />
                            </a>
                          </li>
                        )}
                      </ul>
                    </div>
                  </td>
                </tr>
                {helpers.andOperator(
                  activeIndex === i,
                  <tr>
                    <td colSpan={9}>
                      <RatingManager state={item?._id} rating={"rating"} />
                    </td>
                  </tr>
                )}
              </>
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

export default SupplierTable;
