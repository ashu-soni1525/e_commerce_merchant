// Attribute.jsx
import React, { useContext, useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import OSearch from "components/reusable/OSearch";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import ReactSelect from "react-select";
import Pagination from "../Pagination";
import AttributeAdd from "./AttributeAdd";
import AttributeTable from "./AttributeTable";
import { apiGet, apiDelete } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import AuthContext from "context/AuthContext";
import AttributeExampleTables from "./AttributeExampleTable";

const Attribute = () => {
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
        data: attributesData,
        isFetching: attributesLoading,
        isPreviousData,
    } = useQuery({
        queryKey: ["attributes", page, pageSize, filterData, searchTerm],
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
            const res = await apiGet(apiPath.attributeList, payload);
            if (!res?.data?.success) throw new Error(res?.data?.message || "Error fetching attributes");
            return res.data.results;
        },
        keepPreviousData: true,
        onError: (err) => notification.error(err.message),
    });

    const fetchSingleAttribute = async (id) => {
        try {
            const res = await apiGet(`${apiPath.getSingleAttribute}/${id}`);
            if (res.data.success) return res.data.results;
            else throw new Error("Not found");
        } catch (err) {
            notification.error("Unable to load attribute");
            return null;
        }
    };


    // delete mutation
    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            const res = await apiDelete(`${apiPath.deleteAttribute}/${id}`);
            if (!res?.data?.success) throw new Error(res?.data?.message || "Delete failed");
            return res.data;
        },
        onSuccess: (res) => {
            notification.success(res?.message);
            queryClient.invalidateQueries({ queryKey: ["attributes"] });
        },
        onError: (err) => notification.error(err.message || t("DELETE_FAILED")),
    });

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
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Attributes</h2>
                <button
                    onClick={() => { setType("add"); setSelectedItem({}); setADDShowModal(true); }}
                    className="bg-btnBg text-white px-4 py-2 rounded"
                >
                    + Create Attribute
                </button>
            </div>

            <div className="bg-bg p-4 rounded shadow-sm">
                <div className="relative flex gap-3 items-center mb-3">
                    <div className="relative flex items-center">
                        <OSearch
                            searchTerm={searchTerm}
                            placeholder={"Search by attribute"}
                            setSearchTerm={setSearchTerm}

                        />
                    </div>                    <ODateRangePicker handleDateChange={(s, e) => setFilterData((p) => ({ ...p, startDate: s, endDate: e }))} isReset={filterData.isReset} setIsReset={setFilterData} />
                    <select value={filterData.status} onChange={(e) => setFilterData(p => ({ ...p, status: e.target.value }))} className="p-2 border rounded">
                        <option value="">{t("O_ALL")}</option>
                        <option value="active">{t("O_ACTIVE")}</option>
                        <option value="inactive">{t("O_INACTIVE")}</option>
                    </select>

                    <div style={{ width: 240 }}>
                        <ReactSelect options={categoryOptions} value={selectedCategory} onChange={onCategorySelect} isClearable placeholder={t("SELECT_CATEGORY")} />
                    </div>

                    <button className="ml-auto bg-gray-200 px-3 py-1 rounded" onClick={handleReset}><span>{t("O_RESET")}</span></button>
                </div>

                <AttributeTable
                    attributes={attributesData?.docs || []}
                    page={attributesData?.page || 1}   // 👈 REQUIRED
                    setType={setType}
                    setSelectedItem={setSelectedItem}
                    setADDShowModal={setADDShowModal}
                    fetchSingleAttribute={fetchSingleAttribute}
                    onDelete={(id) => deleteMutation.mutate(id)}
                />

                {attributesData?.totalDocs > 0 && (
                    <Pagination
                        handlePageClick={handlePageClick}
                        page={attributesData.page}
                        options={{
                            page: attributesData.page,
                            pageCount: attributesData.totalPages,
                            totalItems: attributesData.totalDocs,
                            perPageItem: attributesData.docs.length,
                        }}
                    />
                )}
            </div>

            {addShowModal && (
                <AttributeAdd
                    handleCategory={(open) => setADDShowModal(open)}
                    selectedItem={selectedItem}
                    setSelectedItem={setSelectedItem}
                    type={type}
                    onSuccess={handleAfterSave}
                    categoryOptions={categoryOptions}
                />
            )}

            <AttributeExampleTables />
        </div>

    );
};

export default Attribute;
