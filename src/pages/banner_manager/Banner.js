import React, { useContext, useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import Pagination from "../Pagination";
import dayjs from "dayjs";
import ODateBannerRangePicker from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import OBannerSearch from "components/reusable/OSearch";
import apiPath from "utils/apiPath";
import CategoryAdd from "./BannerAdd";
import { BiReset } from "react-icons/bi";
import CategoryImageModal from "./BannerImageModal";
import BannerTable from "./BannerTable";

function Banner() {
  const { t } = useTranslation();
  const { user, updatePageName } = useContext(AuthContext);
  const [addShowModal, setADDShowModal] = useState(false);
  const manager =
    user?.permission?.find((e) => e.manager === "banner-manager") ?? {};
  const [categories, setCategory] = useState([]);
  const [pageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [imageShowModal, setImageShowModal] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});
  const [type, setType] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [paginationObj, setPaginationObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });
  const [filterData, setFilterData] = useState({
    category: "",
    searchkey: "",
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });
  const [sort, setSort] = useState({
    sortKey: "createdAt",
    sortType: "desc",
  });

  const getAllBanners = async (data) => {
    try {
      const { category, startDate, endDate, searchkey, isFilter } = filterData;

      if (
        (data?.deletePage && categories?.length >= 1) ||
        (isFilter &&
          categories &&
          data?.statusChange &&
          categories?.length >= 1)
      ) {
        setPage(page - 1);
        setPaginationObj({ ...paginationObj, page: page - 1 });
        setIsDelete(true);
      } else {
        setIsDelete(false);
      }

      const payload = {
        page,
        pageSize: pageSize,
        sortKey: sort.sortKey,
        sortType: sort.sortType,
        keyword: searchkey,
        status: category,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
      };

      const path = apiPath.banner;

      const result = await apiGet(path, payload);
      const response = result?.data?.results;
      const resultStatus = result?.data?.success;
      if (resultStatus) setSelectedItem({});
      const dragIdResponse = response?.docs?.map((element, index) => {
        return { ...element, id: `${index}` };
      });
      setCategory(dragIdResponse);
      setPaginationObj({
        ...paginationObj,
        pageCount: resultStatus ? response.totalPages : null,
        perPageItem: resultStatus ? response?.docs.length : null,
        page: resultStatus ? response.page : null,
        totalItems: resultStatus ? response.totalDocs : null,
      });
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };


  const handleReset = () => {
    setSearchTerm("");
    setPage(1);
    setFilterData({
      category: "",
      searchkey: "",
      endDate: "",
      isReset: true,
      startDate: "",
      isFilter: false,
    });
  };

  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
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
    getAllBanners();
  }, [filterData, page, sort]);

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
    if (!isInitialized) {
      setIsInitialized(true);
    } else if (searchTerm || !filterData?.isReset) {
      setPage(1);
      setFilterData({
        ...filterData,
        isReset: false,
        searchkey: debouncedSearchTerm ? debouncedSearchTerm : "",
        isFilter: debouncedSearchTerm ? true : false,
      });
    }
  }, [debouncedSearchTerm]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  useEffect(() => {
    updatePageName(t("BANNER_MANAGER"));
  }, []);

  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-LightBlue">
        <div className="px-3 py-4">
          <div className="bg-white rounded-lg border border-[#E9EDF9]  dark:bg-slate-800">
            {/* filter section */}
            <form className="border-b 2xl:flex gap-2 border-b-[#E3E3E3] px-4 py-3 flex-wrap justify-between">
              <div className="col-span-2 items-center flex flex-wrap">
                <div className="flex  lg:pt-0 pt-3 flex-wrap justify-center items-center mb-2 2xl:mb-0">
                  <div className="relative flex items-center mb-3">
                    <OBannerSearch
                      searchTerm={searchTerm}
                      placeholder={t("SEARCH_BY_TITLE")}
                      setSearchTerm={setSearchTerm}
                    />
                  </div>
                  <ODateBannerRangePicker
                    handleDateChange={handleDateChange}
                    isReset={filterData?.isReset}
                    setIsReset={setFilterData} 
                  />
                  <div className="flex items-center  ml-3 mb-3">
                    <select
                      id=""
                      className="block p-2 w-full text-sm text-[#A5A5A5] bg-transparent border-2 dark:border-[#fff] rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
                      type="text "
                      placeholder=" "
                      name="category"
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
                  <button
                    title={t("O_RESET")}
                    type="button"
                    onClick={handleReset}
                    className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
                  >
                    <BiReset size={18} /> {t("O_RESET")}
                  </button>
                </div>
              </div>

              <div className="lg:pt-0 pt-2">
                <label
                  htmlFor="default-search"
                  className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
                >
                  {t("O_SEARCH")}
                </label>
                <div className="flex">
                  {(manager?.add || user.permission?.length === 0) && (
                    <button
                      title={t("ADD_BANNER")}
                      type="button"
                      className="bg-gradientTo flex gap-2 ml-3 text-sm px-6 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
                      onClick={() => {
                        setType("add");
                        setADDShowModal(true);
                      }}
                    >
                      + {t("ADD_BANNER")}
                    </button>
                  )}
                </div>
              </div>
            </form>
            <BannerTable
              country={categories}
              getAllBanners={getAllBanners}
              page={page}
              setSort={setSort}
              sort={sort}
              setPage={setPage}
              setADDShowModal={setADDShowModal}
              setSelectedItem={setSelectedItem}
              setType={setType}
              setCategory={setCategory}
              setImageShowModal={setImageShowModal}
              manager={manager}
            />
            {paginationObj?.totalItems ? (
              <Pagination
                handlePageClick={handlePageClick}
                options={paginationObj}
                isDelete={isDelete}
                page={page}
              />
            ) : null}
          </div>
        </div>
      </div>
      {addShowModal && (
        <CategoryAdd
          allCountry={getAllBanners}
          handleCategory={setADDShowModal}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          type={type}
        />
      )}
      {imageShowModal && (
        <CategoryImageModal
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          closeImageModal={setImageShowModal}
        />
      )}
    </div>
  );
}

export default Banner;
