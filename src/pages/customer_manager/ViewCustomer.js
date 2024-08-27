import React, { useContext, useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import OfferAppliedTable from "./OrderTable";
import Pagination from "../Pagination";
import dayjs from "dayjs";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import PageSizeList from "components/PageSizeList";
import OSearch from "components/reusable/OSearch";
// import AddEditOffer from './AddEditOffer'
import { Link, useLocation, useNavigate } from "react-router-dom";
import helpers from "utils/helpers";
import { startCase } from "lodash";
import { FaCircleArrowLeft } from "react-icons/fa6";
import { BiSolidFileExport, BiReset } from "react-icons/bi";
import SupplierInfoModal from "./SupplierInfoModal";
import OImage from "components/reusable/OImage";

function ViewCustomer() {
  const { t } = useTranslation();
  const router = useNavigate();
  const { state } = useLocation();

  const { user } = useContext(AuthContext);
  const [showSupllier, setShowSupllier] = useState(false);
  const [selectedUser, setSelecetdUser] = useState({});
  const [pageSize, setPageSize] = useState(10);
  const [isDelete] = useState(false);
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [filterData, setFilterData] = useState({
    status: "",
    searchKey: "",
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });
  const [viewPaginationObj, setPaginationViewObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState({
    sortBy: "createdAt",
    sortType: "desc",
  });
  useEffect(() => {
    if (!state) {
      router("/customer-manager");
    } else {
      getUserDetails();
    }
  }, [state]);

  // get all offer list start
  const getOrderList = async () => {
    try {
      const { status, startDate, endDate, searchKey } = filterData;
      const payloadData = {
        userId: state || "66b9d1ca874b1c1f2e616c52",
        page,
        pageSize: pageSize,
        status,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
        keyword: helpers.normalizeSpaces(searchKey) || null,
        sortBy: sort.sortBy,
        sortType: sort.sortType,
      };

      const path = apiPath.orders;
      const result = await apiGet(path, payloadData);
      const response = result?.data?.results;
      const resultStatus = result?.data?.success;
      setOrders(response);
      setPaginationViewObj({
        ...viewPaginationObj,
        page: resultStatus ? response.page : null,
        pageCount: resultStatus ? response.totalPages : null,
        perPageItem: resultStatus ? response?.docs.length : null,
        totalItems: resultStatus ? response.totalDocsCount : null,
      });
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };

  const dynamicPage = (e) => {
    setPage(1);
    setPageSize(e.target.value);
  };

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

  const handleReset = () => {
    setFilterData({
      category: "",
      startDate: "",
      searchKey: "",
      endDate: "",
      isReset: true,
      isFilter: false,
    });
    setPage(1);
    setSearchTerm("");
    setPageSize(10);
  };

  useEffect(() => {
    getOrderList();
  }, [filterData, page, sort, pageSize]);

  // get all offer list end

  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };

  const handleDateChange = (start, end) => {
    setPage(1);
    setFilterData({
      ...filterData,
      startDate: start,
      endDate: end,
      isFilter: true,
    });
  };

  //   useEffect(() => {
  //       const timeoutId = setTimeout(() => {
  //         setPage(1);
  //         setFilterData({
  //           ...filterData,
  //           searchKey: searchTerm,
  //           isFilter: true,
  //         });
  //       }, 500)
  //       return () => {
  //           clearTimeout(timeoutId)
  //       }
  //   }, [searchTerm])

  const getTableData = (details, inputClass, onClick) => {
    return (
      <td onClick={onClick} className={`py-2 px-4 border-r border dark:border-[#ffffff38] text-center font-semibold ${inputClass || ""}`}>
        {details || "N/A"}
      </td>
    );
  };

  const getTableHeader = (name) => {
    return <th className="text-center py-3 px-6">{t(name)}</th>;
  };
  return (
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
                  {getTableHeader("ADDED_BY")}
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  {getTableData(selectedUser?.fullName)}
                  {/* {getTableData(selectedUser?.profilePic)} */}
                  <td className={`py-2 px-4 border-r border dark:border-[#ffffff38] flex justify-center`}>
                    <OImage className="h-20 w-20 border rounded-full" src={selectedUser?.profilePic || "/images/user.png"} alt="user" />
                  </td>
                  {getTableData("+" + (selectedUser?.countryCode ? selectedUser?.countryCode : "N/A"))}
                  {getTableData(selectedUser?.mobile || "N/A")}
                  {getTableData(selectedUser?.email || "N/A")}
                  {getTableData(helpers?.getDateAndTime(selectedUser?.createdAt))}
                  {getTableData(selectedUser?.supplier ? t("O_SUPPLIER") : t("OWN"), selectedUser?.supplier && "hover:underline cursor-pointer", () => selectedUser?.supplier && setShowSupllier(!showSupllier))}
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-white border border-[#E9EDF9] rounded-lg dark:bg-slate-800 dark:border-[#ffffff38]">
            <form className="border-b border-b-[#E3E3E3] 2xl:flex gap-2 px-4 py-3 justify-between">
              <div className="col-span-2 flex flex-wrap  items-center">
                <div className="flex items-center lg:pt-0 pt-3 flex-wrap justify-center mb-2 2xl:mb-0">
                  {/* <div className="relative flex items-center mb-3">
                    <OSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} placeholder={t("SEARCH_BY_USER_ID_USE_NAME")} />
                  </div> */}
                  <ODateRangePicker handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />
                  <button type="button" onClick={handleReset} title={t("O_RESET")} className="bg-gradientTo flex gap-2 text-sm px-6 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
                    <BiReset size={18} />
                    {t("O_RESET")}
                  </button>
                </div>
              </div>
            </form>
            <OfferAppliedTable
              offerUsers={orders?.docs}
              // editViewBanner={editViewBanner}
              page={page}
              setSort={setSort}
              sort={sort}
              pageSize={pageSize}
            />
            <div className="flex justify-between">
              <PageSizeList dynamicPage={dynamicPage} pageSize={pageSize} />
              {viewPaginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={viewPaginationObj} isDelete={isDelete} page={page} /> : null}
            </div>
          </div>
        </div>
      </div>
      {showSupllier && <SupplierInfoModal handleCategory={setShowSupllier} selectedItem={selectedUser} />}
    </div>
  );
}

export default ViewCustomer;
