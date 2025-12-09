// import { useParams } from "react-router-dom";
// import VariantTable from "../product-varient-manager/ProductVarientTable";  // reuse old table
// import apiPath from "utils/apiPath";
// import { apiGet } from "utils/apiFetch";
// import { useQuery } from "@tanstack/react-query";
// import { CloudLightning } from "lucide-react";

// const VariantListByProduct = () => {
//   const { id } = useParams();


//   const { data, isLoading } = useQuery({
//     queryKey: ["variantListByProduct", id],
//     queryFn: () => apiGet(apiPath.variantList, { productId:id }),
//   });
// console.log("data.results",data?.data?.results?.docs);

//   return (
//     <VariantTable attributes={data?.data?.results?.docs || []} />
//   );
// };

// export default VariantListByProduct;
import React, { useContext, useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import OSearch from "components/reusable/OSearch";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import Pagination from "../Pagination";
import ProductVarientTable from "../product-varient-manager/ProductVarientTable";
import { apiGet } from "utils/apiFetch";
import { useParams } from "react-router-dom";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import AuthContext from "context/AuthContext";
import { useNavigate } from "react-router-dom";



const ProductVarient = () => {
    const { t } = useTranslation();
    const notification = useToastContext();
    const queryClient = useQueryClient();
    const { user } = useContext(AuthContext);
    const { id } = useParams();
    const navigate = useNavigate();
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


    // attributes list query (paginated)
    const {
        data: productVarientData,
        isFetching: attributesLoading,
        isPreviousData,
    } = useQuery({
        queryKey: ["merchantprodvariant", page, pageSize, filterData, searchTerm],
        queryFn: async () => {
            const payload = {
                page,
                limit: pageSize,
                status: filterData.status,
                category: filterData.category,
                keyword: searchTerm,
                startDate: filterData.startDate,
                endDate: filterData.endDate,
                productId: id
            };
            const res = await apiGet(apiPath.variantList, payload);
            if (!res?.data?.success) throw new Error(res?.data?.message || "Error fetching attributes");
            return res.data.results;
        },
        keepPreviousData: true,
        onError: (err) => notification.error(err.message),
    });
    console.log("productVarientData", productVarientData);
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
            <button onClick={() => {
                navigate(-1)
            }
            } className="bg-gray-300 py-1 px-3 rounded mb-6">Back</button>
            <div className="flex justify-between items-center mb-4">

                <h2 className="text-2xl font-semibold">Variants List</h2>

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



                    <button className="ml-auto bg-gray-200 px-3 py-1 rounded" onClick={handleReset}><span>{t("O_RESET")}</span></button>
                </div>

                <ProductVarientTable
                    attributes={productVarientData?.docs || []}
                    page={productVarientData?.page || 1}   // 👈 REQUIRED
                    setType={setType}
                    setSelectedItem={setSelectedItem}
                    setADDShowModal={setADDShowModal}
                    fetchSingleAttribute={fetchSingleAttribute}
                />

                {productVarientData?.totalDocs > 0 && (
                    <Pagination
                        handlePageClick={handlePageClick}
                        page={productVarientData.page}
                        options={{
                            page: productVarientData.page,
                            pageCount: productVarientData.totalPages,
                            totalItems: productVarientData.totalDocs,
                            perPageItem: productVarientData.limit,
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

export default ProductVarient;
