import React, { useContext, useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import Pagination from "../Pagination";
import dayjs from "dayjs";
import ODateRangePickerGenre from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import OSearchGenre from "components/reusable/OSearch";
import apiPath from "utils/apiPath";
import { BiReset } from "react-icons/bi";
import GenreAdd from "./GenreAdd";
import GenreTable from "./GenreTable";
import GenreImageModal from "./GenreImageModal";

function Genre() {
  const { t } = useTranslation();
  const { user, updatePageName } = useContext(AuthContext);
  const [addShowModal, setADDShowModal] = useState(false);
  const manager =
    user?.permission?.find((e) => e.manager === "genre-manager") ?? {};
  const [genre, setGenre] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [imageShowModal, setImageShowModal] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});
  const [type, setType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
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

  const getAllGenre = async (data) => {
    try {
      const { category, startDate, endDate, searchkey, isFilter } = filterData;

      if (
        (data?.deletePage && genre?.length >= 1) ||
        (isFilter &&
          genre &&
          data?.statusChange &&
          genre?.length >= 1)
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

      const path = apiPath.genre;

      const result = await apiGet(path, payload);
      const response = result?.data?.results;
      const resultStatus = result?.data?.success;
      if (resultStatus) setSelectedItem({});
      const dragIdResponse = response?.docs?.map((element, index) => {
        return { ...element, id: `${index}` };
      });
      setGenre(dragIdResponse);
      setPaginationObj({
        ...paginationObj,
        page: resultStatus ? response.page : null,
        perPageItem: resultStatus ? response?.docs.length : null,
        totalItems: resultStatus ? response.totalDocs : null,
        pageCount: resultStatus ? response.totalPages : null,
      });
    } catch (error1) {
      console.error("error in get all genre list==>>>>", error1.message);
    }
  };
  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };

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

  useEffect(() => {
    getAllGenre();
  }, [filterData, page, sort]);

  const statusPage = (e) => {
    setPage(1);
    setFilterData({
      ...filterData,
      isReset: false,
      category: e.target.value,
      isFilter: true,
    });
  };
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
      setFilterData({
        ...filterData,
        isReset: false,
        searchkey: debouncedSearchTerm ? debouncedSearchTerm : "",
        isFilter: debouncedSearchTerm ? true : false,
      });
      setPage(1);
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
    updatePageName(t("GENRE_MANAGER"));
  }, []);

  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-LightBlue">
        <div className="px-3 py-4">
          <div className="bg-white rounded-lg border border-[#E9EDF9]  dark:bg-slate-800">
            {/* filter section */}
            <form className="border-b border-b-[#E3E3E3] 2xl:flex gap-2 px-4 py-3 flex-wrap justify-between">
              <div className="col-span-2 flex flex-wrap  items-center">
                <div className="flex justify-center lg:pt-0 pt-3 flex-wrap items-center mb-2 2xl:mb-0">
                  <div className="relative flex items-center mb-3">
                    <OSearchGenre
                      searchTerm={searchTerm}
                      placeholder={t("SEARCH_BY_TITLE")}
                      setSearchTerm={setSearchTerm}
                    />
                  </div>
                  <ODateRangePickerGenre
                    handleDateChange={handleDateChange}
                    isReset={filterData?.isReset}
                    setIsReset={setFilterData}
                  />
                  <div className="flex items-center  ml-3 mb-3">
                    <select
                      id=""
                      className="text-sm  block p-2 w-full text-[#A5A5A5] bg-transparentborder-2 dark:border-[#fff] rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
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
                    className="bg-gradientTo flex gap-2 ml-3 text-sm px-6 items-center mb-3 py-2 rounded-lg border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
                  >
                    <BiReset size={18} /> {t("O_RESET")}
                  </button>
                </div>
              </div>

              <div className="lg:pt-0 pt-2">
                <label
                  htmlFor="default-search"
                  className="mb-2 text-sm text-gray-900 font-medium sr-only dark:text-white"
                >
                  {t("O_SEARCH")}
                </label>
                <div className="flex">
                  {(manager?.add || user.permission?.length === 0) && (
                    <button
                      title={t("ADD_GENRE")}
                      type="button"
                      className="bg-gradientTo py-2 rounded-lg flex gap-2 ml-3 text-sm px-6 mb-3 items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
                      onClick={() => {
                        setType("add");
                        setADDShowModal(true);
                      }}
                    >
                      + {t("ADD_GENRE")}
                    </button>
                  )}
                </div>
              </div>
            </form>
            <GenreTable
              genre={genre}
              getAllGenre={getAllGenre}
              page={page}
              setSort={setSort}
              sort={sort}
              setPage={setPage}
              setADDShowModal={setADDShowModal}
              setSelectedItem={setSelectedItem}
              setType={setType}
              setGenre={setGenre}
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
        <GenreAdd
          allCountry={getAllGenre}
          handleGenre={setADDShowModal}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          type={type}
        />
      )}
      {imageShowModal && (
        <GenreImageModal
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          closeImageModal={setImageShowModal}
        />
      )}
    </div>
  );
}

export default Genre;
