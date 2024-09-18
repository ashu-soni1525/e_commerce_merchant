import React, { useContext, useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import Pagination from "../Pagination";
import dayjs from "dayjs";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import OSearch from "components/reusable/OSearch";
import apiPath from "utils/apiPath";
import { BiReset } from "react-icons/bi";
import ReactSelect from "react-select";
import ProductAdd from "./ProductAdd";
import ProductTable from "./ProductTable";
import ProductImageModal from "./ProductImageModal";

function Product() {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const [addShowModal, setADDShowModal] = useState(false);
  const [imageShowModal, setImageShowModal] = useState(false);
  const manager = user?.permission?.find((e) => e.manager === "product-manager") ?? {};
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [isDelete, setIsDelete] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [options, setOptions] = useState([]);
  const [optionsSub, setOptionsSub] = useState([]);
  const [selectedItem, setSelectedItem] = useState({});
  const [selectedCategory, setSelectedCategory] = useState({ label: t("SELECT_CATEGORY"), value: "" });
  const [selectedSubCategory, setSelectedSubCategory] = useState({ label: t("SELECT_SUB_CATEGORY"), value: "" });
  const [type, setType] = useState("");
  const [paginationObj, setPaginationObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });
  const [filterData, setFilterData] = useState({
    status: "",
    searchkey: "",
    startDate: "",
    endDate: "",
    category: "",
    subCategory: "",
    isReset: false,
    isFilter: false,
  });
  const [sort, setSort] = useState({
    sortKey: "createdAt",
    sortType: "desc",
  });

  const getProducts = async (data) => {
    try {
      const { status, category, startDate, endDate, searchkey, isFilter, subCategory } = filterData;

      if ((data?.deletePage && category?.length >= 1) || (isFilter && category && data?.statusChange && category?.length >= 1)) {
        setPage(page - 1);
        setIsDelete(true);
        setPaginationObj({ ...paginationObj, page: page - 1 });
      } else {
        setIsDelete(false);
      }

      const payload = {
        page,
        pageSize: pageSize,
        status: status,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
        keyword: searchkey,
        category: category,
        subCategory: subCategory,
        sortKey: sort.sortKey,
        sortType: sort.sortType,
      };

      const path = apiPath.product;

      const result = await apiGet(path, payload);
      const resultStatus = result?.data?.success;
      const response = result?.data?.results;
      if (resultStatus) setSelectedItem({});
      setProducts(response?.docs);
      setPaginationObj({
        ...paginationObj,
        page: resultStatus ? response.page : null,
        pageCount: resultStatus ? response.totalPages : null,
        totalItems: resultStatus ? response.totalDocs : null,
        perPageItem: resultStatus ? response?.docs.length : null,
      });
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };
  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };

  useEffect(() => {
    getProducts();
  }, [filterData, page, sort]);

  useEffect(() => {
    getCategories();
  }, []);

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
  const adminStatusPage = (e) => {
    setPage(1);
    setFilterData({ ...filterData, status: e.target.value, isFilter: true });
  };

  const getSubCategories = async (id) => {
    try {
      const res = await apiGet(apiPath.subCategoryList + "/" + id);
      if (res?.data?.success) {
        setOptionsSub(
          res.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
      }
    } catch (error) {
      console.log("error>>", error.message);
    }
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilterData({
      status: "",
      searchkey: "",
      startDate: "",
      endDate: "",
      category: "",
      subCategory: "",
      isReset: true,
      isFilter: false,
    });
    setSelectedCategory({ label: t("SELECT_CATEGORY"), value: "" });
    setSelectedSubCategory({ label: t("SELECT_SUB_CATEGORY"), value: "" });
    setPage(1);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setFilterData({
        ...filterData,
        isReset: false,
        searchkey: searchTerm ? searchTerm.trim() : "",
        isFilter: searchTerm ? true : false,
      });
      setPage(1);
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  const getCategories = async () => {
    try {
      const res = await apiGet(apiPath.categoryList);
      if (res?.data?.success) {
        setOptions(
          res.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
      }
    } catch (error) {
      console.log("error>>", error.message);
    }
  };
  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-LightBlue">
        <div className="px-3 py-4">
          <div className="bg-white border rounded-lg dark:bg-slate-800 border-[#E9EDF9]">
            {/* filter section */}
            <form className="border-b 2xl:flex gap-2 px-4 py-3 flex-wrap justify-between border-b-[#E3E3E3] ">
              <div className="col-span-2 flex flex-wrap  items-center">
                <div className="flex lg:pt-0 pt-3 flex-wrap justify-center items-center mb-2 2xl:mb-0">
                  <div className="relative flex items-center mb-3">
                    <OSearch
                      searchTerm={searchTerm}
                      placeholder={t("SEARCH_BY_PRODUCT_NAME")}
                      setSearchTerm={setSearchTerm}
                      inputClass={
                        "block w-[220px] p-2 outline-none text-sm text-gray-900 2xl:min-w-[250px]  rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      }
                    />
                  </div>
                  <ODateRangePicker handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />

                  <div className="flex items-center  ml-3 mb-3">
                    <select
                      id="status"
                      type=" password"
                      name="floating_password"
                      className="block p-2 w-full text-sm text-[#A5A5A5] bg-transparent border-2 rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] focus:outline-none focus:ring-0  peer"
                      placeholder=" "
                      value={filterData?.status}
                      onChange={(e) => adminStatusPage(e)}
                    >
                      <option defaultValue value="">
                        {t("O_ALL")}
                      </option>
                      <option value="active">{t("O_ACTIVE")}</option>
                      <option value="inactive">{t("O_INACTIVE")}</option>
                    </select>
                    <ReactSelect
                      name="category"
                      className="relative w-full ml-3 group "
                      // placeholder={<>{t("SELECT_CATEGORY")}</>}
                      options={options}
                      onChange={(e) => {
                        setSelectedCategory(e);
                        setFilterData({
                          ...filterData,
                          category: e.value,
                        });
                        getSubCategories(e.value);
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
                          borderRadius: "0.5rem",
                          borderWidth: "2px",
                        }),
                      }}
                      value={selectedCategory}
                    />
                    <ReactSelect
                      name="subCategory"
                      className="relative w-full ml-3 group "
                      // placeholder={<>{t("SELECT_CATEGORY")}</>}
                      options={optionsSub}
                      onChange={(e) => {
                        setSelectedSubCategory(e);
                        setFilterData({
                          ...filterData,
                          subCategory: e.value,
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
                          borderRadius: "0.5rem",
                          borderWidth: "2px",
                        }),
                      }}
                      value={selectedSubCategory}
                    />
                  </div>
                  <button title={t("O_RESET")} type="button" onClick={handleReset} className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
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
                      title={t("ADD_PRODUCT")}
                      type="button"
                      className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
                      onClick={() => {
                        setADDShowModal(true);
                        setType("add");
                      }}
                    >
                      + {t("ADD_PRODUCT")}
                    </button>
                  )}
                </div>
              </div>
            </form>
            <ProductTable
              products={products}
              setImageShowModal={setImageShowModal}
              getProducts={getProducts}
              page={page}
              setSort={setSort}
              sort={sort}
              setPage={setPage}
              setADDShowModal={setADDShowModal}
              setSelectedItem={setSelectedItem}
              setType={setType}
              manager={manager}
            />
            {paginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={paginationObj} isDelete={isDelete} page={page} /> : null}
          </div>
        </div>
      </div>
      {addShowModal && <ProductAdd getProducts={getProducts} handleCategory={setADDShowModal} selectedItem={selectedItem} setSelectedItem={setSelectedItem} type={type} />}
      {imageShowModal && <ProductImageModal selectedItem={selectedItem} setSelectedItem={setSelectedItem} closeImageModal={setImageShowModal} />}
    </div>
  );
}

export default Product;
