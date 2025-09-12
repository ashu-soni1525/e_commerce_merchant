import React, { useContext, useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import Pagination from "../Pagination";
import dayjs from "dayjs";
import ODateCityRangePicker from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import OCitySearch from "components/reusable/OSearch";
import apiPath from "utils/apiPath";
import { BiReset } from "react-icons/bi";
import ReactSelect from "react-select";
import AnimatedComponent from "components/reusable/AnimatedComponent";
import CityAdd from "./CityAdd";
import CityImageModal from "./CityImageModal";
import CityTable from "./CityTable";

function City() {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const [addShowModal, setADDShowModal] = useState(false);
  const [imageShowModal, setImageShowModal] = useState(false);
  const manager = user?.permission?.find((e) => e.manager === "city-manager") ?? {};
  const [city, setCity] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [selectedItem, setSelectedItem] = useState({});
  const [isDelete, setIsDelete] = useState(false);
  const [options, setOptions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState({ label: t("SELECT_COUNTRY"), value: "" });
  const [paginationObj, setPaginationObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });
  const [type, setType] = useState("");
  const [filterData, setFilterData] = useState({
    status: "",
    searchkey: "",
    startDate: "",
    endDate: "",
    country: "",
    isReset: false,
    isFilter: false,
  });
  const [sort, setSort] = useState({
    sortKey: "createdAt",
    sortType: "desc",
  });

  const getCity = async (data) => {
    try {
      const { status, country, startDate, endDate, searchkey, isFilter } = filterData;

      if ((data?.deletePage && country?.length >= 1) || (isFilter && country && data?.statusChange && country?.length >= 1)) {
        setPage(page - 1);
        setIsDelete(true);
        setPaginationObj({ ...paginationObj, page: page - 1 });
      } else {
        setIsDelete(false);
      }

      const payload = {
        page,
        status: status,
        pageSize: pageSize,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        keyword: searchkey,
        country: country,
        sortKey: sort.sortKey,
        sortType: sort.sortType,
      };

      const path = apiPath.city;

      const result = await apiGet(path, payload);
      const resultStatus = result?.data?.success;
      const response = result?.data?.results;
      if (resultStatus) setSelectedItem({});
      setCity(response?.docs);
      setPaginationObj({
        ...paginationObj,
        page: resultStatus ? response.page : null,
        totalItems: resultStatus ? response.totalDocs : null,
        perPageItem: resultStatus ? response?.docs.length : null,
        pageCount: resultStatus ? response.totalPages : null,
      });
    } catch (error1) {
      console.error("error in get all city list==>>>>", error1.message);
    }
  };
  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilterData({
      status: "",
      searchkey: "",
      startDate: "",
      endDate: "",
      category: "",
      isReset: true,
      isFilter: false,
    });
    setPage(1);
    setSelectedCategory({ label: t("SELECT_COUNTRY"), value: "" });
  };

  const handleDateChange = (start, end) => { 
    setFilterData({
      ...filterData,
      isReset: false,
      startDate: start,
      endDate: end,
      isFilter: true,
    });
    setPage(1);
  };

  const statusPage = (e) => {
    setPage(1);
    setFilterData({
      ...filterData,
      isReset: false,
      status: e.target.value,
      isFilter: true,
    });
  };

  const getCountry = async () => {
    try {
      const res = await apiGet(apiPath.countryListData);
      if (res?.data?.success) {
        setOptions(
          res.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
      }
    } catch (error1) {
      console.log("error>>", error1.message);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPage(1);
      setFilterData({
        ...filterData,
        isReset: false,
        searchkey: searchTerm ? searchTerm.trim() : "",
        isFilter: searchTerm ? true : false,
      });
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  useEffect(() => {
    getCity();
  }, [filterData, page, sort]);

  useEffect(() => {
    getCountry();
  }, []);

  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-LightBlue">
        <div className="px-3 py-4">
          <div className="rounded-lg bg-white  border-[#E9EDF9]  border dark:bg-slate-800">
            <form className="border-b-[#E3E3E3] 2xl:flex border-b gap-2 px-4 py-3 flex-wrap justify-between">
              <div className="col-span-2 flex items-center flex-wrap">
                <div className="flex-wrap  lg:pt-0 pt-3 flex items-center justify-center mb-2 2xl:mb-0">
                  <div className="relative flex items-center mb-3">
                    <OCitySearch searchTerm={searchTerm} placeholder={t("SEARCH_BY_CITY_NAME")} setSearchTerm={setSearchTerm} />
                  </div>
                  <ODateCityRangePicker handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />

                  <div className="items-center flex ml-3 mb-3">
                    <select
                      id=""
                      type="text "
                      name="country"
                      className="block p-2 w-full text-[#A5A5A5] bg-transparent text-sm border-2 dark:border-[#fff] rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
                      placeholder=" "
                      value={filterData?.status}
                      onChange={(e) => statusPage(e)}
                    >
                      <option defaultValue value="">
                        {t("O_ALL")}
                      </option>
                      <option value="active">{t("O_ACTIVE")}</option>
                      <option value="inactive">{t("O_INACTIVE")}</option>
                    </select>
                    <ReactSelect
                      name="country"
                      options={options}
                      className="relative group w-full ml-3"
                      placeholder={<>{t("SELECT_COUNTRY")}</>}
                      onChange={(e) => {
                        setSelectedCategory(e);
                        setFilterData({
                          ...filterData,
                          country: e.value,
                        });
                      }}
                      styles={{
                        control: (baseStyles, state) => ({
                          ...baseStyles,
                          // backgroundColor: state.isFocused
                          //   ? "white"
                          //   : "#E5E7EB",
                          // height: "3.40rem",
                          width: "200px",
                          height: "8px",
                          borderWidth: "2px",
                          borderRadius: "0.5rem",
                        }),
                      }}
                      value={selectedCategory}
                    />
                  </div>
                  <button title={t("O_RESET")} type="button" onClick={handleReset} className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
                    <BiReset size={18} /> {t("O_RESET")}
                  </button>
                </div>
              </div>

              <div className="lg:pt-0 pt-2">
                <label htmlFor="default-search" className="mb-2 font-medium text-sm text-gray-900 sr-only dark:text-white">
                  {t("O_SEARCH")}
                </label>
                <div className="flex">
                  {(manager?.add || user.permission?.length === 0) && (
                    <button
                      className="bg-gradientTo px-6 flex text-sm gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
                      type="button"
                      onClick={() => {
                        setADDShowModal(true);
                        setType("add");
                      }}
                      title={t("ADD_CITY")}
                    >
                      + {t("ADD_CITY")}
                    </button>
                  )}
                </div>
              </div>
            </form>
            <AnimatedComponent>
              <CityTable
                city={city}
                getSubCategory={getCity}
                page={page}
                setSort={setSort}
                sort={sort}
                setPage={setPage}
                setADDShowModal={setADDShowModal}
                setSelectedItem={setSelectedItem}
                setType={setType}
                manager={manager}
                setImageShowModal={setImageShowModal}

              />
            </AnimatedComponent>
              {paginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={paginationObj} isDelete={isDelete} page={page} /> : null}
          </div>
        </div>
      </div>
      {addShowModal && <CityAdd getSubCategory={getCity} handleCity={setADDShowModal} selectedItem={selectedItem} setSelectedItem={setSelectedItem} type={type} />}
      {imageShowModal && <CityImageModal selectedItem={selectedItem} setSelectedItem={setSelectedItem} closeImageModal={setImageShowModal} />}

    </div>
  );
}

export default City;
