import React, { useContext } from "react";
import { apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import helpers from "../../utils/helpers";
import OTableHead from "components/reusable/OTableHead";
import { v4 as uuidv4 } from 'uuid';

const SubCategoryTable = ({ subCategory, getSubCategory, page, sort, setSort, setADDShowModal, setSelectedItem, setType, manager, setImageShowModal }) => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const notification = useToastContext();

  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
      };
      const path = `${apiPath.subCategoryStatus}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result.data.message);
        getSubCategory({ statusChange: 1 });
      }
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };

  
  const getTableSubCategory = (details) =>{
    return <td className="py-2 px-3 border-r">{details || 'N/A'}</td>
  }

  return (
    <div className="p-3">
      <div className="rounded-lg overflow-x-auto border relative">
        <table className="dark:text-gray-400 w-full text-xs text-left text-[#A5A5A5]">
          <thead className="text-gray-900 text-xs border border-[#E1E6EE] bg-[#E1E6EE] dark:text-gray-400 dark:bg-gray-700">
            <tr>
              <th scope="col" className="py-3 px-3">
                {t("S.NO")}
              </th>
              <th scope="col" className="py-3 px-6 ">
                  {t("IMAGE")}
                </th>
              <th scope="col" className="text-left py-3 px-3 ">
                {t("CATEGORY_NAME")}
              </th>
              <OTableHead sort={sort} name={"SUB_CATEGORY_NAME"} fieldName={"name"} setSort={setSort} />
              <OTableHead sort={sort} name={"O_CREATED_AT"} fieldName={"createdAt"} setSort={setSort} />
              <th scope="col" className="text-center py-3 px-3 ">
                {t("O_STATUS")}
              </th>
              <th scope="col" className="py-3 px-3 text-center">
                {t("O_ACTION")}
              </th>
            </tr>
          </thead>
          <tbody>
            {subCategory?.map((item, i) => (
              <tr key={uuidv4()} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                {" "}
                <th scope="row" className="py-2 px-3 border-r text-gray-900  font-medium dark:text-white">
                  {i + 1 + 10 * (page - 1)}
                </th>

                <td className="py-2 px-3 cursor-pointer border-r">
                  <div className="flex items-center ">
                    <figure className="border  w-[70px] h-[70px] rounded-lg overflow-hidden mr-3">
                      <img
                        src={item?.file || "/images/user.png"}
                        width={20}
                        height={20}
                        alt="category"
                        className="object-cover aspect-square w-full h-full rounded-md"
                        onClick={() => {
                          setSelectedItem(item);
                          setImageShowModal(true);
                        }}
                      />
                    </figure>
                  </div>
                </td>
                {getTableSubCategory(item?.categoryDetails?.name)}
                {getTableSubCategory(item?.name)}
                {getTableSubCategory(helpers.getDateAndTime(item?.createdAt))}
                <td className="py-2 px-3 border-r text-center">
                  <label className={`inline-flex  items-center relative cursor-pointer ${(helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0)) ? "opacity-50 cursor-not-allowed" : ""}`} title={`${item?.status === "active" ? "Active" : "Inactive"}`}>
                    <input
                      onChange={(e) => helpers.alertFunction(`Are you sure you want to ${e.target.checked ? "active" : "inactive"} "${item.name}"?`, item, handelStatusChange, null, !e.target.checked && "Note: This will inactive this sub-category, and they will not be shown in dropdown lists for corresponding product add/edit scenarios.")}
                      checked={item?.status === "active"}
                      disabled={helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0)}
                      type="checkbox"
                      className="sr-only peer"
                    />
                    <div
                      className={`w-10 h-5 bg-gray-200 peer-focus:ring-blue-300 rounded-full dark:peer-focus:ring-blue-800 peer after:rounded-full peer-focus:ring-0  after:h-4 after:w-4 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-['']  after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border  after:transition-all dark:border-gray-600 peer-checked:bg-gradientTo ${(helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0)) ? "bg-gray-300 dark:bg-gray-600" : ""
                        }`}
                    />
                  </label>
                </td>
                <td className="py-2 border-l px-3">
                  <div className="">
                    <ul className="justify-center flex">
                      {(manager?.add || user.permission?.length === 0) && (
                        <li
                          onClick={() => {
                            setADDShowModal(true);
                            setType("edit");
                            setSelectedItem(item);
                          }}
                          className="px-2 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent"
                        >
                          <a>
                            {" "}
                            <AiFillEdit className="w-5 h-5 cursor-pointer text-slate-600" />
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
                          className="px-2 dark:hover:bg-transparent py-2 hover:bg-white hover:text-LightBlue "
                        >
                          <a>
                            {" "}
                            <AiFillEye className="w-5 h-5 text-slate-600 cursor-pointer" />
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
            {isEmpty(subCategory) ? (
              <tr className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 w-full text-center">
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

export default SubCategoryTable;
