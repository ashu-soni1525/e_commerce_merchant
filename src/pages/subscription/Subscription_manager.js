import React, { useContext, useEffect, useState } from "react";
import { apiDelete, apiGet, apiPut } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import SubscriptionTable from "./SubscriptionTable";
import Pagination from "../Pagination";
import dayjs from "dayjs";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import { useNavigate } from "react-router-dom";
import useToastContext from "hooks/useToastContext";
import OSearch from "components/reusable/OSearch";
import { BiReset } from "react-icons/bi";
import { IoIosAdd } from "react-icons/io";
import helpers from "utils/helpers";

function SubscriptionManager() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const notification = useToastContext();

  const { user, updatePageName } = useContext(AuthContext);
  console.log("user, updatePageName ")
  const manager = user?.permission?.find((e) => e.manager === "subscription_manager") ?? {};

  const [isDelete] = useState(false);



  const [listData, setListData] = useState();
  const [paginationObj, setPaginationObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);



  const [filterData, setFilterData] = useState({
    category: "",
    searchKey: "",
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false
  });

  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({
    sortKey: "createdAt",
    sortType: "desc",
  });


  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };


  //Function to fetch data from API's
  const allSubscription = async (data, pageNO) => {
    try {
      const { category, startDate, endDate, searchKey } = filterData;

      const payload = {
        page,
        pageSize: pageSize,
        status: category,
        keyword: helpers.normalizeSpaces(searchKey) || null,
        sortKey: sort.sortKey,
        sortType: sort.sortType,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
      };

      const path = apiPath.subscriptionList;
      const result = await apiGet(path, payload);
      const response = result?.data?.results;
      const resultStatus = result?.data?.success;
      setListData(response);
      setPaginationObj({
        ...paginationObj,
        page: resultStatus ? response.page : null,
        perPageItem: resultStatus ? response?.docs.length : null,
        totalItems: resultStatus ? response.totalDocs : null,
        pageCount: resultStatus ? response.totalPages : null,
      
      });
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };

  // This will run first time when component mount (All the useEffect will run when component get mount)
  useEffect(() => {
    allSubscription();
  }, [filterData, page, sort, pageSize]);

  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
        type: "subscription",
      };
      const path = `${apiPath.changeStatus}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result.data.message);
        allSubscription({ statusChange: 1 });
      }
    } catch (error) {
      console.error("error in get all users list==>>>>", error.message);
    }
  };

  const handelDelete = async (item) => {
    try {
      const path = apiPath.editSubAdmin + "/" + item?._id;
      const result = await apiDelete(path);
      if (result?.status === 200) {
        notification.success(result?.data.message);
        allSubscription({ deletePage: 1 });
      }
    } catch (error) {
      console.error("error in get all FAQs list==>>>>", error.message);
    }
  };

  const handleReset = () => {
    setFilterData({
      category: "",
      startDate: "",
      isReset: true,
      isFilter: false,
      searchKey: "",
      endDate: "",
    });
    setPage(1);
    setPageSize(10);
    setSearchTerm("");

  };

  const handleDateChange = (start, end) => {
    setPage(1);
    setFilterData({
      ...filterData,
      isFilter: true,
      startDate: start,
      endDate: end,
    
    });
  };

  useEffect(() => {
    if (!isInitialized) {
      setIsInitialized(true);
    } else if (searchTerm || !filterData?.isReset) {
      setFilterData({
        ...filterData,
        isReset: false,
        isFilter: !!debouncedSearchTerm,
        searchKey: debouncedSearchTerm || "",
      });
      setPage(1);
    }
  }, [debouncedSearchTerm]);


  useEffect(() => {
    updatePageName(t("SUBSCRIPTION_MANAGER"));
  }, []);
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  const adminStatusPage = (e) => {
    setPage(1);
    setFilterData({ ...filterData, category: e.target.value, isFilter: true });
  };



  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-slate-900">
        <div className="px-3 py-4">
          <div className=" border bg-white border-[#E9EDF9] rounded-lg dark:bg-slate-800 dark:border-[#ffffff38]">
            <form className="border-b border-b-[#E3E3E3] px-4 py-3 2xl:flex gap-2 ">
              <div className="flex flex-wrap  items-center col-span-2">
                <div className="flex items-center lg:pt-0 pt-3 flex-wrap justify-center mb-2 2xl:mb-0">

                  {/* Input search filter */}
                  <div className="relative items-center flex mb-3">
                    <OSearch
                      searchTerm={searchTerm}
                      setSearchTerm={setSearchTerm}
                      placeholder={t("SEARCH_NAME")}
                      inputClass="block w-full p-2 text-sm text-gray-900 2xl:min-w-[350px]  outline-none  rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    />
                  </div>


                  {/* Date picker filter */}
                  <ODateRangePicker handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />

                  {/* Active Inactive status button */}
                  {(manager?.add || manager?.edit || user?.role === "admin") && (
                    <div className="flex items-center mb-3 ml-3">
                      <select
                        id="countries"
                        type=" password"
                        className="block p-2 w-full text-sm text-[#A5A5A5]  border-2 rounded-lg bg-transparent border-[#DFDFDF]  dark:text-[#A5A5A5] focus:outline-none focus:ring-0  peer"
                        name="floating_password"
                        placeholder=" "
                        value={filterData?.category}
                        onChange={(e) => adminStatusPage(e)}
                      >
                        <option defaultValue value="">
                          {t("O_ALL")}
                        </option>
                        <option value="active">{t("O_ACTIVE")}</option>
                        <option value="inactive">{t("O_INACTIVE")}</option>
                      </select>
                    </div>
                  )}

                  {/* Reset Button */}
                  <button type="button" onClick={handleReset} title={t("O_RESET")} className="bg-gradientTo flex gap-2 text-sm px-6 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
                    <BiReset size={18} />
                    {t("O_RESET")}
                  </button>
                </div>
              </div>

              {/* Add Subscription Button */}
              <div className="flex items-center px-4 justify-end ms-auto mb-3">
                {(manager?.add || user?.role === "admin") && (
                  <button
                    title={t("ADD_SUBSCRIPTION")}
                    type="button"
                    className="bg-gradientTo  text-sm px-4 ml-3 py-2 flex rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue whitespace-nowrap"
                    onClick={() => navigate("/subscription-manager/add")}
                  >
                    <IoIosAdd size={20} />
                    {t("ADD_SUBSCRIPTION")}
                  </button>
                )}
              </div>
            </form>


            {/* Table  */}
            <SubscriptionTable listData={listData?.docs}  handelDelete={handelDelete} page={page} setSort={setSort} sort={sort} manager={manager} handelStatusChange={handelStatusChange} pageSize={pageSize} />



            {/* Pagination button */}
            {paginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={paginationObj} isDelete={isDelete} page={page} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubscriptionManager;
