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
import RatingManager from "pages/rating_supplier/Rating";
import { Rating } from "@mui/material";
import OImage from "components/reusable/OImage";
import { v4 as uuidv4 } from 'uuid';

const ProductTable = ({ products, getProducts, page, sort, setSort, setADDShowModal, setImageShowModal, setSelectedItem, setType, manager }) => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const [activeIndex, setActiveIndex] = useState(null);
  const notification = useToastContext();

  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
      };
      const path = `${apiPath.productStatus}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result.data.message);
        getProducts({ statusChange: 1 });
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
              <th scope="col" className="px-3 py-3">
                {t("S.NO")}
              </th>
              <th scope="col" className="px-3 py-3 text-center">
                {t("PRODUCT_IMAGE")}
              </th>
              <OTableHead sort={sort} name={"PRODUCT_NAME"} fieldName={"fullName"} setSort={setSort} />
              <th scope="col" className="px-3 py-3">
                {t("PRODUCT_ID")}
              </th>
              <th scope="col" className="px-3 py-3 ">
                {t("CATEGORY")}
              </th>
              <th scope="col" className="px-3 py-3">
                {t("SUB_CATEGORY")}
              </th>
              <OTableHead sort={sort} name={"RATING"} fieldName={"rating"} setSort={setSort} />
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
            {products?.map((item, i) => (
              <>
                <tr key={uuidv4()} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  {" "}
                  <th scope="row" className="py-2 px-3 border-r font-medium text-gray-900  dark:text-white">
                    {i + 1 + 10 * (page - 1)}
                  </th>
                  <td
                    className="py-2 px-3 border-r flex justify-center cursor-pointer "
                    onClick={() => {
                      setSelectedItem(item);
                      setImageShowModal(true);
                    }}
                  >
                    <OImage src="/images/view-manager.png" className="h-12 w-12" />
                  </td>
                  <td className="py-2 px-3 border-r">{item?.fullName}</td>
                  <td className="py-2 px-3 border-r">{item?.productId}</td>
                  <td className="py-2 px-3 border-r">{item?.categoryDetails?.name}</td>
                  <td className="py-2 px-3 border-r">{item?.subCategoryDetails?.name}</td>
                  <td className="py-2 px-3 border-r hover:underline cursor-pointer" onClick={() => handleAccordionOnOff(i)}>
                    <Rating name="read-only" value={item?.rating} precision={0.5} readOnly />
                  </td>
                  <td className="py-2 px-3 border-r">{helpers.getDateAndTime(item?.createdAt)}</td>
                  {(user?.permission?.[12]?.add || user?.permission?.length === 0) && (
                    <td className="py-2 px-3 border-r text-center">
                      <label className="inline-flex relative items-center cursor-pointer" title={`${item?.status === "active" ? "Active" : "Inactive"}`}>
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={item?.status === "active"}
                          onChange={(e) => helpers.alertFunction(`Are you sure you want to ${e.target.checked ? "active" : "inactive"} "${item.fullName}"`, item, handelStatusChange)}
                        />
                        <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-gradientTo" />
                      </label>
                    </td>
                  )}
                  <td className="py-2 px-3 border-l">
                    <div className="">
                      <ul className="flex justify-center">
                        {(manager?.add || user.permission?.length === 0) && (
                          <li
                            onClick={() => {
                              setSelectedItem(item);
                              setType("edit");
                              setADDShowModal(true);
                            }}
                            className="px-2 py-2 hover:bg-white dark:hover:bg-transparent hover:text-LightBlue "
                          >
                            <a>
                              {" "}
                              <AiFillEdit className="text-slate-600 w-5 h-5 cursor-pointer  " />
                            </a>
                          </li>
                        )}
                        {(manager?.view || user.permission?.length === 0) && (
                          <li
                            onClick={() => {
                              setSelectedItem(item);
                              setADDShowModal(true);
                              setType("view");
                            }}
                            className="px-2 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent"
                          >
                            <a>
                              {" "}
                              <AiFillEye className="text-slate-600 cursor-pointer w-5 h-5 " />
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
                      <RatingManager state={item?._id} rating={"productRating"} />
                    </td>
                  </tr>
                )}
              </>
            ))}

            {isEmpty(products) ? (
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

export default ProductTable;
