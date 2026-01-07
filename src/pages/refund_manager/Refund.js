import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import apiPath from "utils/apiPath";
import { apiGet } from "utils/apiFetch";
import useToastContext from "hooks/useToastContext";

import RefundTable from "./RefundTable";
import RefundModal from "./RefundModal";
import Pagination from "pages/Pagination";
import OSearch from "components/reusable/OSearch";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";

export default function ProductVariantView() {
  const { t } = useTranslation();
  const notification = useToastContext();
  const queryClient = useQueryClient();

  /* ================= STATE ================= */
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  const [filterData, setFilterData] = useState({
    status: "",
    startDate: "",
    endDate: "",
    isReset: false,
  });

  const [modalVisibility, setModalVisibility] = useState(false);

  const [reviewData, setReviewData] = useState({
    productName: "",
    fullName: "",
    comment: "",
    refundAmount: 0,
    refundType: "",
    status: "",
    qcStatus: "",
    date: "",
    images: [],
  });

  /* ================= QUERY ================= */
  const { data: productdata, isFetching } = useQuery({
    queryKey: [
      "refund-requests",
      filterData.status,
      filterData.startDate,
      filterData.endDate,
      debouncedSearchTerm,
      page,
      pageSize,
    ],
    queryFn: async () => {
      const payload = {
        page,
        pageSize,
        searchTerm: debouncedSearchTerm,
        startDate: filterData.startDate,
        endDate: filterData.endDate,
        status: filterData.status,
      };

      const res = await apiGet(apiPath.refundRequest, payload);

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to fetch refunds");
      }

      return res.data.results;
    },
    keepPreviousData: true,
    onError: (err) => notification.error(err.message),
  });

  /* ================= DEBOUNCE ================= */
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 500);

    return () => clearTimeout(t);
  }, [searchTerm]);

  /* ================= HANDLERS ================= */
  const handlePageClick = (event) => setPage(event.selected + 1);

  const handleReset = () => {
    setSearchTerm("");
    setFilterData({
      status: "",
      startDate: "",
      endDate: "",
      isReset: true,
    });
    setPage(1);
    queryClient.invalidateQueries(["refund-requests"]);
  };

  const closeModal = () => setModalVisibility(false);

  const setReviewModalVisibility = (data) => {
    console.log("consoledata",data);
    setReviewData({
      productName: data.productName,
      fullName: data.fullName,
      comment: data.customerComment,
      refundAmount: data.refundAmount,
      refundType: data.preferredRefundType,
      status: data.status,
      qcStatus: data.qcStatus,
      date: data.date,
      images: data.images || [],
    });

    setModalVisibility(true);
  };

  /* ================= RENDER ================= */
  return (
    <div className="bg-bg p-4 rounded shadow-sm">
      {/* FILTER BAR */}
     <div className="relative md:flex   gap-3 items-center mb-3">
                <div className="relative flex mb-2 md:mb-auto items-center">
                  <OSearch 
          
                    searchTerm={searchTerm}
                    placeholder={"Search by product"}
                    setSearchTerm={setSearchTerm}
                  />
                </div>{" "}
                <ODateRangePicker
                        flag={2}
                  handleDateChange={(s, e) =>
                    setFilterData((p) => ({ ...p, startDate: s, endDate: e }))
                  }
                  isReset={filterData.isReset}
                  setIsReset={setFilterData}
                />
                {/* <select
                  value={filterData.status}
                  onChange={(e) =>
                    setFilterData((p) => ({ ...p, status: e.target.value }))
                  }
                  className="p-2 border mt-2 md:mt-auto mr-2 md:mr-0 rounded"
                >
                  <option value="">{t("O_ALL")}</option>
                  <option value="active">{t("O_ACTIVE")}</option>
                  <option value="inactive">{t("O_INACTIVE")}</option>
                </select> */}
                {/* <div style={{ width: 240 }}>
                        <ReactSelect options={categoryOptions} value={selectedCategory} onChange={onCategorySelect} isClearable placeholder={t("SELECT_CATEGORY")} />
                    </div> */}
                <button
                  className="ml-auto bg-gray-200 px-3 py-1 rounded"
                  onClick={handleReset}
                >
                  <span>{t("O_RESET")}</span>
                </button>
              </div>

      {/* MODAL */}
      <RefundModal
        isOpen={modalVisibility}
        data={reviewData}
        onClose={closeModal}
      />

      {/* TABLE */}
      <RefundTable
        attributes={productdata || []}
        page={productdata?.[0]?.page || 1}
        setReviewModalVisibility={setReviewModalVisibility}
      />

      {/* PAGINATION */}
      {productdata?.[0]?.totalDocs > 0 && (
        <Pagination
          handlePageClick={handlePageClick}
          page={productdata[0].page}
          options={{
            page: productdata[0].page,
            pageCount: Math.ceil(
              productdata[0].totalDocs / productdata[0].pageSize
            ),
            totalItems: productdata[0].totalDocs,
            perPageItem: productdata[0].pageSize,
          }}
        />
      )}
    </div>
  );
}
