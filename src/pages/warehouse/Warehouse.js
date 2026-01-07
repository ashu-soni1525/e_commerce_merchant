import React, { useContext, useEffect, useState } from "react";
import { apiGet, apiDelete } from "../../utils/apiFetch";
import Pagination from "../Pagination";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import OSearch from "components/reusable/OSearch";
import apiPath from "utils/apiPath";
import { BiReset } from "react-icons/bi";
import WarehouseAdd from "./WarehouseAdd";
import WarehouseTable from "./WarehouseTable";
import ReactSelect from "react-select";
import BrandCategoryImageModal from "./WarehouseImageModal";
import useToastContext from "hooks/useToastContext";
import AnimatedComponent from "components/reusable/AnimatedComponent";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";


function Brand() {
    const { t } = useTranslation();
    const { user } = useContext(AuthContext);
    console.log("user",user);
    const notification = useToastContext();
    const queryClient = useQueryClient();

    // UI state
    const [addShowModal, setADDShowModal] = useState(false);
    const [imageShowModal, setImageShowModal] = useState(false);
    const manager = user?.permission?.find((e) => e.manager === "sub-category-manager") ?? {};
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedItem, setSelectedItem] = useState({});
    const [selectedCategory, setSelectedCategory] = useState({
        label: t("SELECT_CATEGORY"),
        value: "",
    });
    const [type, setType] = useState(""); // "add" | "edit" | "view"
const navigate = useNavigate();
    // filter + sort state (used as part of queryKey)
    const [filterData, setFilterData] = useState({
        status: "",
        searchkey: "",
        startDate: "",
        endDate: "",
        category: "",
        isReset: false,
        isFilter: false,
    });
    const [sort, setSort] = useState({
        sortKey: "createdAt",
        sortType: "desc",
    });

    // ----------------------
    // CATEGORY OPTIONS QUERY
    // ----------------------
    const {
        data: categoryOptions = [],
        isFetching: categoriesLoading,
    } = useQuery({
        queryKey: ["categories-options"],
        queryFn: async () => {
            const res = await apiGet(apiPath.brandList);
            if (!res?.data?.success) {
                throw new Error(res?.data?.message || t("ERROR_FETCHING"));
            }
            return res.data.results.map((item) => ({ label: item.name, value: item._id }));
        },
        onError: (err) => notification.error(err.message),
        staleTime: 1000 * 60 * 5, // 5 minutes cache (adjust as needed)
    });

    // ----------------------
    // BRANDS / SUBCATEGORY LIST (paginated) QUERY
    // ----------------------
    const {
        data: warehouseData,
        isFetching: brandsLoading,
        isPreviousData,
    } = useQuery({
        queryKey: ["warehouses", page, pageSize, filterData, sort],
        queryFn: async () => {
            const payload = {
                page,
                limit: pageSize,
                status: filterData.status,
                keyword: filterData.searchkey,
                category: filterData.category,
                sortKey: sort.sortKey,
                sortType: sort.sortType,
                startDate: filterData.startDate,
                endDate: filterData.endDate,
            };

            const res = await apiGet(apiPath.warehouseList, payload);

            if (!res?.data?.success) {
                throw new Error(res?.data?.message || "Error fetching brands");
            }

            return res.data.results; // { docs, page, totalPages, totalDocs, limit }
        },
        keepPreviousData: true,
        onError: (err) => notification.error(err.message),
    });
    console.log("warehouseData", warehouseData);
    // ----------------------
    // DELETE MUTATION (example)
    // ----------------------
    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            const res = await apiDelete(`${apiPath.deleteBrand}/${id}`);
            if (!res?.data?.success) throw new Error(res?.data?.message || "Delete failed");
            return res.data;
        },
        onSuccess: () => {
            notification.success(t("DELETED") || "Deleted");
            queryClient.invalidateQueries({ queryKey: ["brands"] });
        },
        onError: (err) => {
            notification.error(err.message || t("DELETE_FAILED"));
        },
    });

    // Helper called by child components (BrandAdd) when a save/edit completes successfully.
    // It closes the modal and refreshes the list.
    const handleAfterSave = () => {
        setADDShowModal(false);
        setSelectedItem({});
        queryClient.invalidateQueries({ queryKey: ["brands"] });
    };

    // ----------------------
    // Debounce searchTerm -> update filterData
    // ----------------------
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setFilterData((prev) => ({
                ...prev,
                isReset: false,
                searchkey: searchTerm ? searchTerm.trim() : "",
                isFilter: !!searchTerm,
            }));
            setPage(1);
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    // ----------------------
    // Reset handler
    // ----------------------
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
        setSelectedCategory({ label: t("SELECT_CATEGORY"), value: "" });
        setPage(1);
        // invalidate to refresh if needed
        queryClient.invalidateQueries({ queryKey: ["brands"] });
    };

    // ----------------------
    // Date change handler
    // ----------------------
    const handleDateChange = (start, end) => {
        setPage(1);
        setFilterData((prev) => ({
            ...prev,
            isReset: false,
            startDate: start,
            endDate: end,
            isFilter: true,
        }));
    };

    // ----------------------
    // Status select handler
    // ----------------------
    const statusPage = (e) => {
        setPage(1);
        setFilterData((prev) => ({
            ...prev,
            isReset: false,
            status: e.target.value,
            isFilter: true,
        }));
    };

    // ----------------------
    // Category select handler (ReactSelect)
    // ----------------------
    const onCategorySelect = (option) => {
        setSelectedCategory(option || { label: t("SELECT_CATEGORY"), value: "" });
        setFilterData((prev) => ({
            ...prev,
            category: option?.value || "",
            isFilter: !!option,
        }));
        setPage(1);
    };

    // ----------------------
    // Page click handler for Pagination component
    // ----------------------
    const handlePageClick = (event) => {
        const newPage = event.selected + 1;
        setPage(newPage);
    };

    // ----------------------
    // Compose pagination props from server response
    // ----------------------
    const paginationOptions = {
        page: warehouseData?.page || 1,
        pageCount: warehouseData?.totalPages || 1,
        pageRangeDisplayed: 10,
        totalItems: warehouseData?.totalDocs || 0,
        perPageItem: warehouseData?.docs?.length || 0,
    };

    return (
        <div>
            <div className="bg-bg dark:bg-LightBlue">
                <div className="px-3 py-4">
                    <div className="bg-bg border border-border rounded-lg ">
                      <form className="border-b border-b-[#E3E3E3]   flex-wrap gap-2 px-4 py-3 justify-between md:block 2xl:block">

                 <div className="col-span-2  flex-wrap items-center md:block md:items-start">

                                <div className="md:flex items-center lg:pt-0 pt-3 flex-wrap justify-center mb-2 2xl:mb-0">
                                    <div className="relative flex md:block items-center mb-3">
                                        <OSearch
                                            searchTerm={searchTerm}
                                            placeholder={t("SEARCH_BY_SUB_CATEGORY_NAME")}
                                            setSearchTerm={setSearchTerm}
                                        />
                                    </div>

                                    <ODateRangePicker
                                    flag={2}
                                        handleDateChange={handleDateChange}
                                        isReset={filterData?.isReset}
                                        setIsReset={setFilterData}
                                    />

                                    <div className="flex mt-3 md:mt-auto items-center ml-3 mb-3">
                                        <select
                                            id=""
                                            name="category"
                                            className="block p-2 w-full text-sm text-[#A5A5A5] bg-transparent border-2 dark:border-[#fff] rounded-lg border border-black dark:text-[#A5A5A5] "
                                            value={filterData?.status}
                                            onChange={(e) => statusPage(e)}
                                        >
                                            <option defaultValue value="">
                                                {t("O_ALL")}
                                            </option>
                                            <option value="active">{t("O_ACTIVE")}</option>
                                            <option value="inactive">{t("O_INACTIVE")}</option>
                                        </select>

                                        {/* <ReactSelect
                                            name="category"
                                            options={categoryOptions}
                                            className="relative w-full ml-3 group"
                                            onChange={onCategorySelect}
                                            styles={{
                                                control: (baseStyles) => ({
                                                    ...baseStyles,
                                                    width: "200px",
                                                    borderWidth: "2px",
                                                    height: "8px",
                                                    borderRadius: "0.5rem",
                                                    backgroundColor: "var(--bg)",
                                                }),
                                            }}
                                            value={selectedCategory}
                                            isLoading={categoriesLoading}
                                            placeholder={t("SELECT_CATEGORY")}
                                        /> */}
                                    </div>

                                    <button
                                        title={t("O_RESET")}
                                        type="button"
                                        onClick={handleReset}
                                        className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-btnBg/30 sm:w-auto w-1/2"
                                    >
                                        <BiReset size={18} /> {t("O_RESET")}
                                    </button>
                                </div>
                            </div>

                            <div className="lg:pt-0 pt-2">
                                <div className="flex ">
                                    {(manager?.add || user.permission?.length === 0) && (
                                        <button
                                            className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-btnBg/30 sm:w-auto w-1/2"
                                            type="button"
                                            onClick={() => {
                                                // setADDShowModal(true);
                                                // setType("add");
                                                // setSelectedItem({});
                                           navigate("/warehouse-add");
                                            }}
                                            title={t("Add_WAREHOUSE")}
                                        >
                                            + {t("ADD_WAREHOUSE")}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </form>

                        <AnimatedComponent>
                            <WarehouseTable
                                brands={warehouseData?.docs || []}
                                page={warehouseData?.page}
                                loading={brandsLoading}
                                setADDShowModal={setADDShowModal}
                                setSelectedItem={setSelectedItem}
                                setType={setType}
                            />

                        </AnimatedComponent>

                        {/* Pagination */}
                        {warehouseData?.totalDocs > 0 && (
                            <Pagination
                                handlePageClick={handlePageClick}
                                page={warehouseData.page}
                                options={{
                                    page: warehouseData.page,
                                    pageCount: warehouseData.totalPages,
                                    totalItems: warehouseData.totalDocs,
                                    perPageItem: warehouseData.docs.length,
                                }}
                            />
                        )}

                    </div>
                </div>
            </div>

            {/* ADD / EDIT Modal */}
            {/* {addShowModal && (
                <WarehouseAdd
                    // BrandAdd should call onSuccess prop (or you can call queryClient.invalidateQueries inside BrandAdd).
                    handleCategory={(open) => setADDShowModal(open)}
                    selectedItem={selectedItem}
                    setSelectedItem={setSelectedItem}
                    type={type}
                    onSuccess={handleAfterSave}
                />
            )} */}

            {/* Image modal */}
            {/* {imageShowModal && (
                <BrandCategoryImageModal
                    selectedItem={selectedItem}
                    setSelectedItem={setSelectedItem}
                    closeImageModal={setImageShowModal}
                />
            )} */}
        </div>
    );
}

export default Brand;
