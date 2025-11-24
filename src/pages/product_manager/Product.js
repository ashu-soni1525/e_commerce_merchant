// import React, { useContext, useEffect, useState } from "react";
// import { apiGet } from "../../utils/apiFetch";
// import Pagination from "../Pagination";
// import dayjs from "dayjs";
// import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
// import { useTranslation } from "react-i18next";
// import AuthContext from "context/AuthContext";
// import OSearch from "components/reusable/OSearch";
// import apiPath from "utils/apiPath";
// import { BiReset } from "react-icons/bi";
// import ReactSelect from "react-select";
// import ProductAdd from "./ProductAdd";
// import ProductTable from "./ProductTable";
// import ProductImageModal from "./ProductImageModal";

// const selectStyles = (baseStyles) => ({
//   ...baseStyles,
//   width: "200px",
//   height: "8px",
//   borderRadius: "0.5rem",
//   borderWidth: "2px",
// });

// function Product() {
//   const { t } = useTranslation();
//   const { user } = useContext(AuthContext);
//   const [addShowModal, setADDShowModal] = useState(false);
//   const [imageShowModal, setImageShowModal] = useState(false);
//   const manager = user?.permission?.find((e) => e.manager === "product-manager") ?? {};
//   const [products, setProducts] = useState([]);
//   const [page, setPage] = useState(1);
//   const [pageSize] = useState(10);
//   const [isDelete, setIsDelete] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [options, setOptions] = useState([]);
//   const [optionsSub, setOptionsSub] = useState([]);
//   const [selectedItem, setSelectedItem] = useState({});
//   const [selectedCategory, setSelectedCategory] = useState({ label: t("SELECT_CATEGORY"), value: "" });
//   const [selectedSubCategory, setSelectedSubCategory] = useState({ label: t("SELECT_SUB_CATEGORY"), value: "" });
//   const [type, setType] = useState("");
//   const [paginationObj, setPaginationObj] = useState({
//     page: 1,
//     pageCount: 1,
//     pageRangeDisplayed: 10,
//   });
//   const [filterData, setFilterData] = useState({
//     status: "",
//     searchkey: "",
//     startDate: "",
//     endDate: "",
//     category: "",
//     subCategory: "",
//     isReset: false,
//     isFilter: false,
//   });
//   const [sort, setSort] = useState({
//     sortKey: "createdAt",
//     sortType: "desc",
//   });

//   const getProducts = async (data) => {
//     try {
//       const { status, category, startDate, endDate, searchkey, isFilter, subCategory } = filterData;

//       if ((data?.deletePage && category?.length >= 1) || (isFilter && category && data?.statusChange && category?.length >= 1)) {
//         setPage(page - 1);
//         setIsDelete(true);
//         setPaginationObj({ ...paginationObj, page: page - 1 });
//       } else {
//         setIsDelete(false);
//       }

//       const payload = {
//         page,
//         pageSize: pageSize,
//         status: status,
//         startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
//         endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
//         keyword: searchkey,
//         category: category,
//         subCategory: subCategory,
//         sortKey: sort.sortKey,
//         sortType: sort.sortType,
//       };

//       const path = apiPath.product;

//       const result = await apiGet(path, payload);
//       const resultStatus = result?.data?.success;
//       const response = result?.data?.results;
//       if (resultStatus) setSelectedItem({});
//       setProducts(response?.docs);
//       setPaginationObj({
//         ...paginationObj,
//         page: resultStatus ? response.page : null,
//         pageCount: resultStatus ? response.totalPages : null,
//         totalItems: resultStatus ? response.totalDocs : null,
//         perPageItem: resultStatus ? response?.docs.length : null,
//       });
//     } catch (error) {
//       console.error("error in get all sub admin list==>>>>", error.message);
//     }
//   };
//   const handlePageClick = (event) => {
//     const newPage = event.selected + 1;
//     setPage(newPage);
//   };

//   useEffect(() => {
//     getProducts();
//   }, [filterData, page, sort]);

//   useEffect(() => {
//     getCategories();
//   }, []);

//   const handleDateChange = (start, end) => {
//     setPage(1);
//     setFilterData({
//       ...filterData,
//       isReset: false,
//       startDate: start,
//       endDate: end,
//       isFilter: true,
//     });
//   };
//   const adminStatusPage = (e) => {
//     setPage(1);
//     setFilterData({ ...filterData, status: e.target.value, isFilter: true });
//   };

//   const getSubCategories = async (id) => {
//     try {
//       const res = await apiGet(apiPath.subCategoryList + "/" + id);
//       if (res?.data?.success) {
//         setOptionsSub(
//           res.data.results.map((item) => {
//             return { label: item.name, value: item._id };
//           })
//         );
//       }
//     } catch (error) {
//       console.log("error>>", error.message);
//     }
//   };

//   const handleReset = () => {
//     setSearchTerm("");
//     setFilterData({
//       status: "",
//       searchkey: "",
//       startDate: "",
//       endDate: "",
//       category: "",
//       subCategory: "",
//       isReset: true,
//       isFilter: false,
//     });
//     setSelectedCategory({ label: t("SELECT_CATEGORY"), value: "" });
//     setSelectedSubCategory({ label: t("SELECT_SUB_CATEGORY"), value: "" });
//     setPage(1);
//   };

//   useEffect(() => {
//     const timeoutId = setTimeout(() => {
//       setFilterData({
//         ...filterData,
//         isReset: false,
//         searchkey: searchTerm ? searchTerm.trim() : "",
//         isFilter: searchTerm ? true : false,
//       });
//       setPage(1);
//     }, 500);
//     return () => {
//       clearTimeout(timeoutId);
//     };
//   }, [searchTerm]);

//   const getCategories = async () => {
//     try {
//       const res = await apiGet(apiPath.categoryList);
//       if (res?.data?.success) {
//         setOptions(
//           res.data.results.map((item) => {
//             return { label: item.name, value: item._id };
//           })
//         );
//       }
//     } catch (error) {
//       console.log("error>>", error.message);
//     }
//   };
//   return (
//     <div>
//       <div className="bg-bg  dark:bg-LightBlue">
//         <div className="px-3 py-4">
//           <div className="bg-bg border rounded-lg   border-[#E9EDF9]">
//             {/* filter section */}
//             <form className="border-b 2xl:flex gap-2 px-4 py-3 flex-wrap justify-between border-b-[#E3E3E3] ">
//               <div className="col-span-2 flex flex-wrap  items-center">
//                 <div className="flex lg:pt-0 pt-3 flex-wrap justify-center items-center mb-2 2xl:mb-0">
//                   <div className="relative flex items-center mb-3">
//                     <OSearch
//                       searchTerm={searchTerm}
//                       placeholder={t("SEARCH_BY_PRODUCT_NAME")}
//                       setSearchTerm={setSearchTerm}
//                       inputClass={
//                         "block w-[220px] p-2 outline-none text-sm text-gray900 2xl:min-w-[250px]  rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500      text-text    "
//                       }
//                     />
//                   </div>
//                   <ODateRangePicker handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />

//                   <div className="flex items-center  ml-3 mb-3">
//                     <select
//                       id="status"
//                       type=" password"
//                       name="floating_password"
//                       className="block p-2 w-full text-sm text-[#A5A5A5] bg-transparent border-2 rounded-lg border-border  dark:text-[#A5A5A5] focus:outline-none focus:ring-0  peer"
//                       placeholder=" "
//                       value={filterData?.status}
//                       onChange={(e) => adminStatusPage(e)}
//                     >
//                       <option defaultValue value="">
//                         {t("O_ALL")}
//                       </option>
//                       <option value="active">{t("O_ACTIVE")}</option>
//                       <option value="inactive">{t("O_INACTIVE")}</option>
//                     </select>
//                     <ReactSelect
//                       name="category"
//                       className="relative w-full ml-3 group "
//                       // placeholder={<>{t("SELECT_CATEGORY")}</>}
//                       options={options}
//                       onChange={(e) => {
//                         setSelectedCategory(e);
//                         setFilterData({
//                           ...filterData,
//                           category: e.value,
//                         });
//                         getSubCategories(e.value);
//                       }}
//                       styles={{
//                         control: (baseStyles, state) => selectStyles(baseStyles),
//                       }}
//                       value={selectedCategory}
//                     />
//                     <ReactSelect
//                       name="subCategory"
//                       className="relative w-full ml-3 group "
//                       // placeholder={<>{t("SELECT_CATEGORY")}</>}
//                       options={optionsSub}
//                       onChange={(e) => {
//                         setSelectedSubCategory(e);
//                         setFilterData({
//                           ...filterData,
//                           subCategory: e.value,
//                         });
//                       }}
//                       styles={{
//                         control: (baseStyles, state) => selectStyles(baseStyles),
//                       }}
//                       value={selectedSubCategory}
//                     />
//                   </div>
//                   <button title={t("O_RESET")} type="button" onClick={handleReset} className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2  rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2">
//                     <BiReset size={18} /> {t("O_RESET")}
//                   </button>
//                 </div>
//               </div>

//               <div className="lg:pt-0 pt-2">
//                 <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray900 sr-only text-text ">
//                   {t("O_SEARCH")}
//                 </label>
//                 <div className="flex">
//                   {(manager?.add || user.permission?.length === 0) && (
//                     <button
//                       title={t("ADD_PRODUCT")}
//                       type="button"
//                       className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2  rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2"
//                       onClick={() => {
//                         setADDShowModal(true);
//                         setType("add");
//                       }}
//                     >
//                       + {t("ADD_PRODUCT")}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </form>
//             <ProductTable
//               products={products}
//               setImageShowModal={setImageShowModal}
//               getProducts={getProducts}
//               page={page}
//               setSort={setSort}
//               sort={sort}
//               setPage={setPage}
//               setADDShowModal={setADDShowModal}
//               setSelectedItem={setSelectedItem}
//               setType={setType}
//               manager={manager}
//             />
//             {paginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={paginationObj} isDelete={isDelete} page={page} /> : null}
//           </div>
//         </div>
//       </div>
//       {addShowModal && <ProductAdd getProducts={getProducts} handleCategory={setADDShowModal} selectedItem={selectedItem} setSelectedItem={setSelectedItem} type={type} />}
//       {imageShowModal && <ProductImageModal selectedItem={selectedItem} setSelectedItem={setSelectedItem} closeImageModal={setImageShowModal} />}
//     </div>
//   );
// }

// export default Product;
// Attribute.jsx
import React, { useContext, useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import OSearch from "components/reusable/OSearch";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import ReactSelect from "react-select";
import Pagination from "../Pagination";
import ProductTable from "./ProductTable";
import { apiGet, apiDelete } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import AuthContext from "context/AuthContext";
import helpers from "utils/helpers";


const Product = () => {
    const { t } = useTranslation();
    const notification = useToastContext();
    const queryClient = useQueryClient();
    const { user } = useContext(AuthContext);

    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterData, setFilterData] = useState({
        status: "",
        startDate: "",
        endDate: "",
        category: "",
        isReset: false,
    });
    const [selectedCategory, setSelectedCategory] = useState({ label: t("SELECT_CATEGORY"), value: "" });

    const [addShowModal, setADDShowModal] = useState(false);
    const [type, setType] = useState(""); // add | edit | view
    const [selectedItem, setSelectedItem] = useState({});

    // categories options for multi-select (for attribute scope category)
    const { data: categoryOptions = [], isFetching: categoriesLoading } = useQuery({
        queryKey: ["attribute-categories"],
        queryFn: async () => {
            const res = await apiGet(apiPath.getCategory);
            if (!res?.data?.success) throw new Error(res?.data?.message || "Error fetching categories");
            return res.data.results.map((c) => ({ label: c.name, value: c._id }));
        },
        staleTime: 1000 * 60 * 5,
        onError: (err) => notification.error(err.message),
    });

    // attributes list query (paginated)
    const {
        data: productdata,
        isFetching: attributesLoading,
        isPreviousData,
    } = useQuery({
        queryKey: ["merchant", page, pageSize, filterData, searchTerm],
        queryFn: async () => {
            const payload = {
                page,
                limit: pageSize,
                status: filterData.status,
                category: filterData.category,
                keyword: searchTerm,
                startDate: filterData.startDate,
                endDate: filterData.endDate,
            };
            const res = await apiGet(apiPath.productList, payload);
            if (!res?.data?.success) throw new Error(res?.data?.message || "Error fetching attributes");
            return res.data.results;
        },
        keepPreviousData: true,
        onError: (err) => notification.error(err.message),
    });
console.log("productdata",productdata);
    const fetchSingleAttribute = async (id) => {
        try {
            const res = await apiGet(`${apiPath.getSingleProduct}/${id}`);
            if (res.data.success) return res.data.results;
            else throw new Error("Not found");
        } catch (err) {
            notification.error("Unable to load attribute");
            return null;
        }
    };


    // delete mutation
    // const deleteMutation = useMutation({
    //     mutationFn: async (id) => {
    //         const res = await apiDelete(`${apiPath.deleteAttribute}/${id}`);
    //         if (!res?.data?.success) throw new Error(res?.data?.message || "Delete failed");
    //         return res.data;
    //     },
    //     onSuccess: (res) => {
    //         notification.success(res?.message);
    //         queryClient.invalidateQueries({ queryKey: ["attributes"] });
    //     },
    //     onError: (err) => notification.error(err.message || t("DELETE_FAILED")),
    // });

    // handlers
    const handlePageClick = (event) => setPage(event.selected + 1);

    useEffect(() => {
        const id = setTimeout(() => {
            setPage(1);
        }, 400);
        return () => clearTimeout(id);
    }, [searchTerm, filterData]);

    const handleReset = () => {
        setSearchTerm("");
        setFilterData({
            status: "",
            startDate: "",
            endDate: "",
            category: "",
            isReset: true,
        });
        setSelectedCategory({ label: t("SELECT_CATEGORY"), value: "" });
        setPage(1);
        queryClient.invalidateQueries({ queryKey: ["attributes"] });
    };

    const onCategorySelect = (option) => {
        console.log("optioon", option);
        setSelectedCategory(option || { label: t("SELECT_CATEGORY"), value: "" });
        setFilterData((prev) => ({ ...prev, category: option?.value || "" }));
        setPage(1);
    };

    const handleAfterSave = () => {
        setADDShowModal(false);
        setSelectedItem({});
        queryClient.invalidateQueries({ queryKey: ["attributes"] });
    };

    return (
        <div className="md:p-4 p-2">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Product List</h2>
                {/* <button
                    onClick={() => { setType("add"); setSelectedItem({}); setADDShowModal(true); }}
                    className="bg-btnBg text-white px-4 py-2 rounded"
                >
                    + Create Attribute
                </button> */}
            </div>

            <div className="bg-bg p-4 rounded shadow-sm">
                <div className="relative md:flex   gap-3 items-center mb-3">
                    <div className="relative flex mb-2 md:mb-auto items-center">
                        <OSearch
                            searchTerm={searchTerm}
                            placeholder={"Search by product"}
                            setSearchTerm={setSearchTerm}

                        />
                    </div>                    <ODateRangePicker handleDateChange={(s, e) => setFilterData((p) => ({ ...p, startDate: s, endDate: e }))} isReset={filterData.isReset} setIsReset={setFilterData} />
                    <select value={filterData.status} onChange={(e) => setFilterData(p => ({ ...p, status: e.target.value }))} className="p-2 border mt-2 md:mt-auto mr-2 md:mr-0 rounded">
                        <option value="">{t("O_ALL")}</option>
                        <option value="active">{t("O_ACTIVE")}</option>
                        <option value="inactive">{t("O_INACTIVE")}</option>
                    </select>

                    {/* <div style={{ width: 240 }}>
                        <ReactSelect options={categoryOptions} value={selectedCategory} onChange={onCategorySelect} isClearable placeholder={t("SELECT_CATEGORY")} />
                    </div> */}

                    <button className="ml-auto bg-gray-200 px-3 py-1 rounded" onClick={handleReset}><span>{t("O_RESET")}</span></button>
                </div>

                <ProductTable
                    attributes={productdata?.rows || []}
                    page={productdata?.page || 1}   // 👈 REQUIRED
                    setType={setType}
                    setSelectedItem={setSelectedItem}
                    setADDShowModal={setADDShowModal}
                    fetchSingleAttribute={fetchSingleAttribute}
                    // onDelete={(id) => deleteMutation.mutate(id)}
                />

                {productdata?.totalDocs > 0 && (
                    <Pagination
                        handlePageClick={handlePageClick}
                        page={productdata.page}
                        options={{
                            page: productdata.page,
                            pageCount: productdata.totalPages,
                            totalItems: productdata.total,
                            perPageItem: productdata.docs.length,
                        }}
                    />
                )}
            </div>

            {/* {addShowModal && (
                <AttributeAdd
                    handleCategory={(open) => setADDShowModal(open)}
                    selectedItem={selectedItem}
                    setSelectedItem={setSelectedItem}
                    type={type}
                    onSuccess={handleAfterSave}
                    categoryOptions={categoryOptions}
                />
            )} */}

        </div>

    );
};

export default Product;
