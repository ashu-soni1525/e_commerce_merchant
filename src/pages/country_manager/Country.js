import React, { useContext, useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import Pagination from "../Pagination";
import dayjs from "dayjs";
import ODateRangePickerCountry from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import OSearchCountry from "components/reusable/OSearch";
import apiPath from "utils/apiPath";
import { BiReset } from "react-icons/bi";
import AnimatedComponent from "components/reusable/AnimatedComponent";
import CountryAdd from "./CountryAdd";
import CountryTable from "./CountryTable";
import CountryImageModal from "./CountryImageModal";

function Country() {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const [imageShowModal, setImageShowModal] = useState(false);
  const [addShowModal, setADDShowModal] = useState(false);
  const manager = user?.permission?.find((e) => e.manager === "country-manager") ?? {};
  const [country, setCountry] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDelete, setIsDelete] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState({});
  const [paginationObj, setPaginationObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });
  const [type, setType] = useState("");

  const [sort, setSort] = useState({
    sortKey: "createdAt",
    sortType: "desc",
  });

  const [filterData, setFilterData] = useState({
    category: "",
    searchkey: "",
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });

  const getAllCountry = async (data) => {
    try {
      const { category, startDate, endDate, searchkey, isFilter } = filterData;

      if ((data?.deletePage && country?.length >= 1) || (isFilter && country && data?.statusChange && country?.length >= 1)) {
        setIsDelete(true);
        setPage(page - 1);
        setPaginationObj({ ...paginationObj, page: page - 1 });
      } else {
        setIsDelete(false);
      }

      const payload = {
        page,

        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
        keyword: searchkey,
        pageSize: pageSize,
        status: category,
        sortKey: sort.sortKey,
        sortType: sort.sortType,
      };

      const path = apiPath.country;

      const result = await apiGet(path, payload);
      const response = result?.data?.results;
      const resultStatus = result?.data?.success;
      if (resultStatus) setSelectedItem({});
      const dragIdResponse = response?.docs?.map((element, index) => {
        return { ...element, id: `${index}` };
      });
      setCountry(dragIdResponse);
      setPaginationObj({
        ...paginationObj,
        page: resultStatus ? response.page : null,
       
        totalItems: resultStatus ? response.totalDocs : null,
        pageCount: resultStatus ? response.totalPages : null,
        perPageItem: resultStatus ? response?.docs.length : null,
      });
    } catch (error1) {
      console.error("error in get all sub admin list==>>>>", error1.message);
    }
  };
  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };

  useEffect(() => {
    getAllCountry();
  }, [filterData, page, sort]);

  const handleReset = () => {
    setSearchTerm("");
    setFilterData({
      category: "",
      searchkey: "",
      startDate: "",
      endDate: "",
      isReset: true,
      isFilter: false,
    });
    setPage(1);
  };

  const statusPage = (e) => {
    setPage(1);
    setFilterData({
      ...filterData,
      isReset: false,
      category: e.target.value,
      isFilter: true,
    });
  };

 
  useEffect(() => {
    if (!isInitialized) {
      setIsInitialized(true);
    } else if (searchTerm || !filterData?.isReset) {
      setFilterData({
        ...filterData,
        isReset: false,
        searchkey: debouncedSearchTerm ? debouncedSearchTerm : "",
        isFilter: debouncedSearchTerm ? true : false,
      });
      setPage(1);
    }
  }, [debouncedSearchTerm]);


  const handleDateChange = (start, end) => {
    setPage(1);
    setFilterData({
      ...filterData,
      isReset: false,
      startDate: start,
      endDate: end,
      isFilter: true,
    });
  };



  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-LightBlue">
        <div className="px-3 py-4">
          <div className="bg-white border border-[#E9EDF9] rounded-lg dark:bg-slate-800">
            {/* filter section */}
            <form className=" flex-wrap justify-between border-b border-b-[#E3E3E3] 2xl:flex gap-2 px-4 py-3">
              <div className="col-span-2 flex flex-wrap  items-center">
                <div className="flex  flex-wrap justify-center mb-2 items-center lg:pt-0 pt-3 2xl:mb-0">
                  <div className="relative flex items-center mb-3">
                    <OSearchCountry searchTerm={searchTerm} placeholder={t("SEARCH_BY_COUNTRY_NAME")} setSearchTerm={setSearchTerm} />
                  </div>
                  <ODateRangePickerCountry handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />
                  <div className="ml-3 mb-3 flex items-center  ">
                    <select
                      id=""
                      type="text "
                      name="category"
                      className="block p-2 w-full text-sm text-[#A5A5A5] bg-transparent border-2 dark:border-[#fff] rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
                      placeholder=" "
                      onChange={(e) => statusPage(e)}
                      value={filterData?.category}
                    >
                      <option defaultValue value="">
                        {t("O_ALL")}
                      </option>
                      <option value="active">{t("O_ACTIVE")}</option>
                      <option value="inactive">{t("O_INACTIVE")}</option>
                    </select>
                  </div>
                  <button title={t("O_RESET")} type="button" onClick={handleReset} className="gap-2 ml-3 mb-3 py-2 rounded-lg bg-gradientTo text-sm px-6 flex  items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
                    <BiReset size={18} /> {t("O_RESET")}
                  </button>
                </div>
              </div>

              <div className="lg:pt-0 pt-2">
                <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">
                  {t("O_SEARCH")}
                </label>
                <div className="flex">
                  {(manager?.add || user.permission?.length === 0) && (
                    <button
                      title={t("ADD_COUNTRY")}
                      type="button"
                      className="bg-gradientTo mb-3 py-2 rounded-lg items-center border text-sm px-6 flex gap-2 ml-3  border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
                      onClick={() => {
                        setADDShowModal(true);
                        setType("add");
                      }}
                    >
                      + {t("ADD_COUNTRY")}
                    </button>
                  )}
                </div>
              </div>
            </form>
            <AnimatedComponent>
              <CountryTable
                country={country}
                getAllCountry={getAllCountry}
          
                setADDShowModal={setADDShowModal}
                setSelectedItem={setSelectedItem}
                setType={setType}
                setCountry={setCountry}
                setImageShowModal={setImageShowModal}
                page={page}
                setSort={setSort}
                sort={sort}
                setPage={setPage}
                manager={manager}
              />
            </AnimatedComponent>
            <AnimatedComponent>
              {paginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={paginationObj} isDelete={isDelete} page={page} /> : null}
            </AnimatedComponent>
          </div>
        </div>
      </div>
      
      {addShowModal && <CountryAdd allCountry={getAllCountry} handleCountry={setADDShowModal} selectedItem={selectedItem} setSelectedItem={setSelectedItem} type={type} />}
      
      {imageShowModal && <CountryImageModal selectedItem={selectedItem} setSelectedItem={setSelectedItem} closeImageModal={setImageShowModal} />}
    </div>
  );
}

export default Country;
