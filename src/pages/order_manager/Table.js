import React, { useContext } from "react";
import { AiFillEye } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import { isEmpty, startCase } from "lodash";
import helpers from "../../utils/helpers";
import OOrderTableHead from "components/reusable/OTableHead";
import { useNavigate } from "react-router-dom";
import OTableHead from "components/reusable/OTableHead";

const Table = ({ orders, page, sort, setSort, manager }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <div className="p-3">
      <div className="overflow-x-auto rounded-lg border relative">
        <table className="dark:text-gray-400 w-full text-xs text-left text-[#A5A5A5]">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-3 py-3">
                {t("S.NO")}
              </th>
              <OOrderTableHead sort={sort} name={"CUSTOMER_NAME"} fieldName={"customerName"} setSort={setSort} />
              <OOrderTableHead sort={sort} name={"PRODUCT_NAME"} fieldName={"productName"} setSort={setSort} />
              <OOrderTableHead sort={sort} name={"CATEGORY"} fieldName={"categoryDetails?.name"} setSort={setSort} />
              <OOrderTableHead sort={sort} name={"SUB_CATEGORY"} fieldName={"subCategoryDetails?.name"} setSort={setSort} />
              <OOrderTableHead sort={sort} name={"PRODUCT_PRICE_IN_TOTAL"} fieldName={"totalProductPrice"} setSort={setSort} />
              <OOrderTableHead sort={sort} name={"DISCOUNT"} fieldName={"discount"} setSort={setSort} />
              <OTableHead sort={sort} name={"O_CREATED_AT"} fieldName={"createdAt"} setSort={setSort} />
              {(user?.permission?.[12]?.add || user?.permission?.length === 0) && (
                <th scope="col" className="text-center px-3 py-3 ">
                  {t("O_STATUS")}
                </th>
              )}
              <th scope="col" className="px-3 py-3 text-center">
                {t("O_ACTION")}
              </th>
            </tr>
          </thead>
          <tbody>
            {orders?.map((item, i) => (
              <tr key={i} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                {" "}
                <th scope="row" className="py-2 px-3 border-r font-medium text-gray-900  dark:text-white">
                  {i + 1 + 10 * (page - 1)}
                </th>
                <td className="py-2 px-3 border-r">{item?.customerName}</td>
                <td className="py-2 px-3 border-r">{item?.productName}</td>
                <td className="py-2 px-3 border-r">{item?.categoryDetails?.name}</td>
                <td className="py-2 px-3 border-r">{item?.subCategoryDetails?.name}</td>
                <td className="py-2 px-3 border-r">{item?.totalProductPrice}</td>
                <td className="py-2 px-3 border-r">{item?.discount}</td>
                <td className="py-2 px-3 border-r">{helpers.getDateAndTime(item?.createdAt)}</td>
                <td className="py-2 px-3 border-r text-center">{startCase(item?.status)}</td>
                <td className="py-2 px-3 border-l">
                  <div className="">
                    <ul className="flex justify-center">
                      {(manager?.view || user.permission?.length === 0) && (
                        <li
                          onClick={() =>
                            navigate("/order-manager/view", {
                              state: { item, type: "view" },
                            })
                          }
                          className="px-2 py-2 hover:bg-white dark:hover:bg-transparent hover:text-LightBlue "
                        >
                          <a>
                            {" "}
                            <AiFillEye className="text-slate-600 w-5 h-5 cursor-pointer  " />
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </td>
              </tr>
            ))}

            {isEmpty(orders) ? (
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

export default Table;
