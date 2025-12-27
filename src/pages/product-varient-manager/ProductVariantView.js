// import React from 'react';
// import { useParams } from 'react-router-dom';
// import apiPath from 'utils/apiPath';
// import { apiGet } from 'utils/apiFetch';
// import { useQuery } from '@tanstack/react-query';
// import { useNavigate } from 'react-router-dom';

// export default function ProductVariantView() {
//     const { id } = useParams();
//     const navigate = useNavigate();

//     const { data: variant, isLoading, isError } = useQuery({
//         queryKey: ["product-variant-details", id],
//         queryFn: async () => {
//             const res = await apiGet(`${apiPath.productVariantDetail}/${id}`);
//             if (!res?.data?.success) throw new Error("Failed to load variants");
//             return res.data.results;
//         },
//     });

//     // if (isLoading) {
//     //     return (
//     //         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//     //             <div className="text-center">
//     //                 <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
//     //                 <p className="text-gray-600 text-lg">Loading variant details...</p>
//     //             </div>
//     //         </div>
//     //     );
//     // }

//     if (isError || !variant) {
//         return (
//             <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//                 <div className="text-center max-w-md">
//                     <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                         <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                         </svg>
//                     </div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-2">Variant Not Found</h2>
//                     <p className="text-gray-600 mb-6">The requested product variant could not be loaded or doesn't exist.</p>
//                     <button
//                         onClick={() => navigate(-1)}
//                         className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
//                     >
//                         Return to Previous Page
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     const formatDate = (dateString) => {
//         return new Date(dateString).toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'short',
//             day: 'numeric'
//         });
//     };

//     const formatCurrency = (amount) => {
//         return new Intl.NumberFormat('en-IN', {
//             style: 'currency',
//             currency: 'INR',
//             minimumFractionDigits: 0,
//             maximumFractionDigits: 2
//         }).format(amount);
//     };

//     const getStatusConfig = (status) => {
//         const config = {
//             active: { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', label: 'Active', icon: '✓' },
//             inactive: { color: 'bg-red-50 text-red-700 border-red-200', label: 'Inactive', icon: '⨯' },
//             pending: { color: 'bg-amber-50 text-amber-700 border-amber-200', label: 'Pending', icon: '⧗' },
//             rejected: { color: 'bg-red-50 text-red-700 border-red-200', label: 'Rejected', icon: '!' }
//         };
//         return config[status] || config.inactive;
//     };

//     const getBooleanConfig = (value) => ({
//         color: value ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200',
//         label: value ? 'Yes' : 'No',
//         icon: value ? '✓' : '⨯'
//     });

//     const statusConfig = getStatusConfig(variant.status);

//     return (
//         <div className="min-h-screen bg-gray-50 py-8">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 {/* Header Section */}
//                 <div className="mb-8">
//                         <button
//                                 onClick={() => navigate(-1)}
//                                 className="group flex items-center space-x-2 px-4 py-2.5 text-gray-600 hover:text-gray-900 transition-all duration-200 rounded-lg hover:bg-white hover:shadow-md border border-gray-200"
//                             >
//                                 <svg className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//                                 </svg>
//                                 <span className="font-medium text-sm">Back</span>
//                             </button>
//                     <div className="flex items-center justify-center">

//                         <div className="text-center">
//                             <h1 className="text-2xl font-bold  text-gray-900 mb-1">Product Variant</h1>
//                             <p className="text-gray-500 text-sm">SKU: {variant.sku} • ID: {variant._id.slice(-8)}</p>
//                         </div>

//                         {/* <div className="flex space-x-3">
//                             <button className="px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium text-sm shadow-sm">
//                                 Edit
//                             </button>
//                             <button className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium text-sm shadow-lg hover:shadow-xl">
//                                 Manage Stock
//                             </button>
//                         </div> */}
//                     </div>
//                         <div className="flex items-center space-x-4 justify-end">

//                             <div className="h-6 w-px bg-gray-300"></div>
//                             <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${statusConfig.color}`}>
//                                 <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5"></span>
//                                 {statusConfig.label}
//                             </span>
//                         </div>
//                 </div>

//                 <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//                     {/* Main Content - 3/4 width */}
//                     <div className="lg:col-span-3 space-y-6">
//                         {/* Product Overview Card */}
//                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                             <div className="flex items-start justify-between mb-6">
//                                 <div>
//                                     <h2 className="text-xl font-semibold text-gray-900 mb-2">{variant.productInfo?.title}</h2>
//                                     <p className="text-gray-600 text-sm">Product ID: {variant.productId?.slice(-8)}</p>
//                                 </div>
//                                 <div className="text-right">
//                                     <div className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(variant.price)}</div>
//                                     <div className="flex items-center space-x-2 text-sm">
//                                         <span className="text-gray-500 line-through">{formatCurrency(variant.mrp)}</span>
//                                         <span className="bg-red-50 text-red-700 px-2 py-1 rounded-full font-medium">
//                                             {variant.discountPercent}% OFF
//                                         </span>
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                 <div>
//                                     <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Variant Details</h3>
//                                     <div className="space-y-3">
//                                         <DetailItem label="SKU" value={variant.sku} />
//                                         <DetailItem label="Barcode" value={variant.barcode} />
//                                         <DetailItem label="SKU Type" value={variant.skuType} />
//                                         <DetailItem label="Max Order Qty" value={variant.maxOrderQty} />
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Attributes</h3>
//                                     <div className="space-y-3">
//                                         {variant.attributesDetailed?.map((attr, index) => (
//                                             <div key={index} className="flex items-center justify-between py-2">
//                                                 <span className="text-sm font-medium text-gray-600 capitalize">
//                                                     {attr.attributeInfo?.name}
//                                                 </span>
//                                                 <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
//                                                     {attr.value}
//                                                 </span>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Pricing & Inventory Card */}
//                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                             <h2 className="text-lg font-semibold text-gray-900 mb-6">Pricing & Inventory</h2>
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//                                 <MetricCard
//                                     label="Maximum Retail Price"
//                                     value={formatCurrency(variant.mrp)}
//                                     trend="base"
//                                 />
//                                 <MetricCard
//                                     label="Selling Price"
//                                     value={formatCurrency(variant.price)}
//                                     trend="positive"
//                                 />
//                                 <MetricCard
//                                     label="Discount Applied"
//                                     value={`${variant.discountPercent}%`}
//                                     trend="negative"
//                                 />
//                             </div>
//                             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                                 <InfoBadge label="Returnable" value={variant.isReturnable} />
//                                 <InfoBadge label="Replaceable" value={variant.isReplaceable} />
//                                 <InfoBadge label="Fragile" value={variant.fragile} />
//                                 <InfoBadge label="Temp Controlled" value={variant.temperatureControlled} />
//                             </div>
//                         </div>

//                         {/* Physical Specifications Card */}
//                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                             <h2 className="text-lg font-semibold text-gray-900 mb-6">Physical Specifications</h2>
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                                 <div>
//                                     <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Weights & Measures</h3>
//                                     <div className="space-y-4">
//                                         <SpecItem label="Product Weight" value={`${variant.weight}g`} />
//                                         <SpecItem label="Package Weight" value={`${variant.packageWeight}g`} />
//                                         <SpecItem label="Country of Origin" value={variant.countryOfOrigin} />
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Dimensions</h3>
//                                     <div className="space-y-4">
//                                         <DimensionBox label="Product Dimensions" dimensions={variant.dimensions} />
//                                         <DimensionBox label="Package Dimensions" dimensions={variant.packageDimensions} />
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Sidebar - 1/4 width */}
//                     <div className="space-y-6">
//                         {/* Quick Actions */}
//                         {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                             <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
//                             <div className="space-y-3">
//                                 <ActionButton icon="📝" label="Edit Variant" />
//                                 <ActionButton icon="📊" label="View Analytics" />
//                                 <ActionButton icon="🔄" label="Update Status" />
//                                 <ActionButton icon="📦" label="Manage Stock" />
//                                 <ActionButton icon="🎯" label="Promote" />
//                             </div>
//                         </div> */}

//                         {/* Product Specifications */}
//                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                             <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
//                             <div className="space-y-3">
//                                 <SidebarItem label="Material" value={variant.material} />
//                                 <SidebarItem label="Capacity" value={variant.capacity} />
//                                 <SidebarItem label="Flavor" value={variant.flavor} />
//                                 <SidebarItem label="Scent" value={variant.scent} />
//                                 <SidebarItem label="Pack Of" value={variant.packOf} />
//                                 <SidebarItem label="Unit Count" value={variant.unitCount} />
//                                 <SidebarItem label="Unit Name" value={variant.unitName} />
//                             </div>
//                         </div>

//                         {/* Compliance & Dates */}
//                         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//                             <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance & Timeline</h3>
//                             <div className="space-y-3">
//                                 <SidebarItem label="HSN Code" value={variant.hsnCode} />
//                                 <SidebarItem label="GST Rate" value={`${variant.gstPercent}%`} />
//                                 <SidebarItem label="Batch No." value={variant.batchNumber} />
//                                 <SidebarItem label="Model No." value={variant.modelNumber} />
//                                 <SidebarItem label="Serial No." value={variant.serialNumber} />
//                                 <TimelineItem label="Manufactured" date={variant.manufacturedDate} />
//                                 <TimelineItem label="Expires" date={variant.expiryDate} />
//                                 <TimelineItem label="Created" date={variant.createdAt} />
//                                 <TimelineItem label="Updated" date={variant.updatedAt} />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// // Reusable Components
// const DetailItem = ({ label, value }) => (
//     <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
//         <span className="text-sm text-gray-600">{label}</span>
//         <span className="text-sm font-medium text-gray-900">{value || '—'}</span>
//     </div>
// );

// const MetricCard = ({ label, value, trend }) => {
//     const trendColors = {
//         positive: 'text-emerald-600',
//         negative: 'text-red-600',
//         base: 'text-gray-600'
//     };

//     return (
//         <div className="bg-gray-50 rounded-lg p-4 text-center">
//             <p className="text-sm text-gray-600 mb-2">{label}</p>
//             <p className={`text-xl font-bold ${trendColors[trend]}`}>{value}</p>
//         </div>
//     );
// };

// const InfoBadge = ({ label, value }) => {
//     const config = getBooleanConfig(value);
//     return (
//         <div className="text-center">
//             <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${config.color}`}>
//                 {config.icon} {label}
//             </span>
//         </div>
//     );
// };

// const SpecItem = ({ label, value }) => (
//     <div className="flex justify-between items-center">
//         <span className="text-sm text-gray-600">{label}</span>
//         <span className="text-sm font-medium text-gray-900">{value}</span>
//     </div>
// );

// const DimensionBox = ({ label, dimensions }) => (
//     <div className="bg-gray-50 rounded-lg p-4">
//         <p className="text-sm font-medium text-gray-600 mb-3">{label}</p>
//         <div className="grid grid-cols-3 gap-2 text-center">
//             <div>
//                 <p className="text-xs text-gray-500 mb-1">Length</p>
//                 <p className="text-sm font-semibold text-gray-900">{dimensions?.length}cm</p>
//             </div>
//             <div>
//                 <p className="text-xs text-gray-500 mb-1">Width</p>
//                 <p className="text-sm font-semibold text-gray-900">{dimensions?.width}cm</p>
//             </div>
//             <div>
//                 <p className="text-xs text-gray-500 mb-1">Height</p>
//                 <p className="text-sm font-semibold text-gray-900">{dimensions?.height}cm</p>
//             </div>
//         </div>
//     </div>
// );

// const ActionButton = ({ icon, label }) => (
//     <button className="w-full flex items-center space-x-3 px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium text-sm">
//         <span className="text-lg">{icon}</span>
//         <span>{label}</span>
//     </button>
// );

// const SidebarItem = ({ label, value }) => (
//     <div className="flex justify-between items-center py-1">
//         <span className="text-sm text-gray-600">{label}</span>
//         <span className="text-sm font-medium text-gray-900">{value || '—'}</span>
//     </div>
// );

// const TimelineItem = ({ label, date }) => (
//     <div className="flex justify-between items-center py-1">
//         <span className="text-sm text-gray-600">{label}</span>
//         <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
//             {formatDate(date)}
//         </span>
//     </div>
// );

// // Helper functions
// const getBooleanConfig = (value) => ({
//     color: value ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200',
//     label: value ? 'Yes' : 'No',
//     icon: value ? '✓' : '⨯'
// });

// const formatDate = (dateString) => {
//     if (!dateString) return '—';
//     return new Date(dateString).toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric'
//     });
// };

// const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-IN', {
//         style: 'currency',
//         currency: 'INR',
//         minimumFractionDigits: 0,
//         maximumFractionDigits: 2
//     }).format(amount);
// };

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import apiPath from "utils/apiPath";
import { apiGet } from "utils/apiFetch";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useToastContext from "hooks/useToastContext";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import ReviewTable from "./ReviewTable";
import Pagination from "pages/Pagination";
import OSearch from "components/reusable/OSearch";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import ReviewModal from "./ReviewModal";

export default function ProductVariantView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [reviewUser, setReviewUser] = useState({
    label: t("USER_REVIEW"),
    value: "",
  });
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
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

  const [addShowModal, setADDShowModal] = useState(false);
  const [type, setType] = useState(""); // add | edit | view
  const [selectedItem, setSelectedItem] = useState({});

  const notification = useToastContext();
  const queryClient = useQueryClient();

  const handlePageClick = (event) => setPage(event.selected + 1);

  const [modalVisibility, setModalVisibility] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: null,
    review: "",
    fullname: "",
    images: [],
  });

  const {
    data: variant,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product-variant-details", id],
    queryFn: async () => {
      const res = await apiGet(`${apiPath.productVariantDetail}/${id}`);
      if (!res?.data?.success) throw new Error("Failed to load variants");
      return res.data.results;
    },
  });

  //Fetch review list
  const {
    data: productdata,
    isFetching: attributesLoading,
    isPreviousData,
  } = useQuery({
    queryKey: [
      "merchant-product-review",
      id,
      filterData,
      debouncedSearchTerm,
      page,
      pageSize,
    ],
    enabled: !!id,
    queryFn: async () => {
      const payload = {
        page,
        pageSize: pageSize,
        // status: filterData.status,
        // category: filterData.category,
        searchTerm: debouncedSearchTerm,
        startDate: filterData.startDate,
        endDate: filterData.endDate,
      };
      const res = await apiGet(
        `${apiPath.merchantProductReviewList}/null/${id}`,
        payload
      );
      if (!res?.data?.success)
        throw new Error(res?.data?.message || "Error fetching attributes");
      return res.data.results;
    },
    keepPreviousData: true,
    onError: (err) => notification.error(err.message),
  });

  // debounce the serchTerm
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-gray-200 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
          </div>
          <p className="mt-6 text-gray-700 font-medium">
            Loading variant details...
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Please wait while we fetch your data
          </p>
        </div>
      </div>
    );
  }

  if (isError || !variant) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="text-center max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="w-24 h-24 bg-gradient-to-br from-red-50 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Variant Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            The requested product variant could not be loaded or doesn't exist.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium shadow-sm hover:shadow"
            >
              Go Back
            </button>
            <button
              onClick={() => navigate("/products")}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
            >
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusConfig = (status) => {
    const config = {
      active: {
        color:
          "bg-gradient-to-r from-emerald-50 to-emerald-50/50 text-emerald-700 border-emerald-200",
        label: "Active",
        icon: (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
      inactive: {
        color:
          "bg-gradient-to-r from-red-50 to-red-50/50 text-red-700 border-red-200",
        label: "Inactive",
        icon: (
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ),
      },
    };
    return config[status] || config.inactive;
  };

  const getBooleanConfig = (value) => ({
    color: value
      ? "bg-gradient-to-r from-emerald-50 to-emerald-50/50 text-emerald-700 border-emerald-200"
      : "bg-gradient-to-r from-red-50 to-red-50/50 text-red-700 border-red-200",
    label: value ? "Yes" : "No",
    icon: value ? "✓" : "✕",
  });

  const statusConfig = getStatusConfig(variant.status);

  const handleReset = () => {
    setSearchTerm("");
    setFilterData({
      status: "",
      startDate: "",
      endDate: "",
      user: "",
      isReset: true,
    });
    setReviewUser({ label: t("USER_REVIEW"), value: "" });
    setPage(1);
    queryClient.invalidateQueries({ queryKey: ["attributes"] });
  };

  function setReviewModalVisibility(data) {
    // Set review data
    setReviewData({
      rating: data.rating,
      review: data.review,
      fullName: data.user.fullName,
      reviewDate: data.createdAt,
      images: data.images || []
    });

    // Set modal visibility to true
    setModalVisibility(true);
  }

  // Close the modal
  function closeModal() {
    setModalVisibility(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <button
                  onClick={() => navigate(-1)}
                  className="group flex items-center space-x-2 px-4 py-2.5 text-gray-600 hover:text-gray-900 transition-all duration-200 rounded-xl hover:bg-white hover:shadow-md border border-gray-200"
                >
                  <svg
                    className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  <span className="font-medium text-sm">Back</span>
                </button>
                <div className="h-6 w-px bg-gray-300"></div>
                <span
                  className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border ${statusConfig.color}`}
                >
                  {statusConfig.icon}
                  <span className="ml-2">{statusConfig.label}</span>
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Variant Details
                </h1>
                <p className="text-gray-500 mt-2">
                  SKU: {variant.sku} • ID: {variant._id.slice(-8)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">
                  {formatCurrency(variant.price)}
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-500 line-through">
                    {formatCurrency(variant.mrp)}
                  </span>
                  <span className="bg-gradient-to-r from-red-50 to-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
                    {variant.discountPercent}% OFF
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Max Order Qty</p>
              <p className="text-xl font-semibold text-gray-900">
                {variant.maxOrderQty}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Return Window</p>
              <p className="text-xl font-semibold text-gray-900">
                {variant.returnWindow} days
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Procurement SLA</p>
              <p className="text-xl font-semibold text-gray-900">
                {variant.procurementSLA} day
                {variant.procurementSLA !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Unit Type</p>
              <p className="text-xl font-semibold text-gray-900">
                {variant.unitName}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Images & Attributes */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images Gallery */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Variant Images
                </h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {variant.images?.length || 0} images
                </span>
              </div>

              {variant.images && variant.images.length > 0 ? (
                <>
                  {/* Main Image */}
                  <div className="mb-6">
                    <div className="relative bg-gray-50 rounded-xl overflow-hidden w-[300px] mx-auto">
                      <img
                        src={variant.images[selectedImageIndex]}
                        alt={`Variant image ${selectedImageIndex + 1}`}
                        className="w-full h-full object-contain p-4"
                      />
                    </div>
                  </div>

                  {/* Thumbnail Grid */}
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                    {variant.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                          selectedImageIndex === index
                            ? "border-blue-500 ring-2 ring-blue-100"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-10 h-10 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-500">
                    No images available for this variant
                  </p>
                </div>
              )}

              {/* Color Display */}
              {variant.colorHexCode && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                    Color
                  </h3>
                  <div className="flex items-center space-x-4">
                    <div
                      className="w-12 h-12 rounded-lg border border-gray-200 shadow-sm"
                      style={{ backgroundColor: variant.colorHexCode }}
                    />
                    <div>
                      <p className="font-medium text-gray-900">Hex Code</p>
                      <p className="text-sm text-gray-600">
                        {variant.colorHexCode}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Attributes Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Variant Attributes
              </h2>
              <div className="space-y-6">
                {variant.attributesDetailed?.map((attr, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-gray-900 capitalize">
                        {attr.attributeInfo?.name}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {attr.attributeInfo?.type}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Value</p>
                        <p className="font-medium text-gray-900">
                          {attr.value}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Input Type</p>
                        <p className="font-medium text-gray-900">
                          {attr.attributeInfo?.inputType}
                        </p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-sm text-gray-500 mb-1">Validation</p>
                        <div className="flex flex-wrap gap-2">
                          {attr.attributeInfo?.validation?.required && (
                            <span className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded">
                              Required
                            </span>
                          )}
                          {attr.attributeInfo?.validation?.min && (
                            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                              Min: {attr.attributeInfo.validation.min}
                            </span>
                          )}
                          {attr.attributeInfo?.validation?.max && (
                            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                              Max: {attr.attributeInfo.validation.max}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compliance Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Compliance Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <DetailRow label="HSN Code" value={variant.hsnCode} />
                  <DetailRow
                    label="GST Rate"
                    value={`${variant.gstPercent}%`}
                  />
                  <DetailRow label="Batch Number" value={variant.batchNumber} />
                  <DetailRow label="Model Number" value={variant.modelNumber} />
                </div>
                <div className="space-y-4">
                  <DetailRow
                    label="Serial Number"
                    value={variant.serialNumber}
                  />
                  <DetailRow
                    label="Country of Origin"
                    value={variant.countryOfOrigin}
                  />
                  <DetailRow label="Material" value={variant.material} />
                  <DetailRow label="Capacity" value={variant.capacity} />
                </div>
              </div>
            </div>

            <div className="bg-bg p-4 rounded shadow-sm">
              <div className="relative md:flex   gap-3 items-center mb-3">
                <div className="relative flex mb-2 md:mb-auto items-center">
                  <OSearch
                    searchTerm={searchTerm}
                    placeholder={"Search by product"}
                    setSearchTerm={setSearchTerm}
                  />
                </div>{" "}
                <ODateRangePicker
                  handleDateChange={(s, e) =>
                    setFilterData((p) => ({ ...p, startDate: s, endDate: e }))
                  }
                  isReset={filterData.isReset}
                  setIsReset={setFilterData}
                />
                <select
                  value={filterData.status}
                  onChange={(e) =>
                    setFilterData((p) => ({ ...p, status: e.target.value }))
                  }
                  className="p-2 border mt-2 md:mt-auto mr-2 md:mr-0 rounded"
                >
                  <option value="">{t("O_ALL")}</option>
                  <option value="active">{t("O_ACTIVE")}</option>
                  <option value="inactive">{t("O_INACTIVE")}</option>
                </select>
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

              <ReviewTable
                attributes={productdata || []}
                page={productdata?.page || 1} // 👈 REQUIRED
                setType={setType}
                setSelectedItem={setSelectedItem}
                setADDShowModal={setADDShowModal}
                // fetchSingleAttribute={fetchSingleAttribute},
                setReviewModalVisibility={setReviewModalVisibility}
                // onDelete={(id) => deleteMutation.mutate(id)}
              />

              {productdata?.totalDocs > 0 && (
                <Pagination
                  handlePageClick={handlePageClick}
                  page={productdata.page}
                  options={{
                    page: productdata.page,
                    pageCount: productdata.totalPages,
                    totalItems: productdata.totalDocs,
                    perPageItem: productdata.limit,
                  }}
                />
              )}
            </div>
          </div>

          {/* Right Column - Details & Timeline */}
          <div className="space-y-6">
            {/* Basic Info Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Basic Information
              </h3>
              <div className="space-y-4">
                <InfoRow icon="📦" label="SKU" value={variant.sku} />
                <InfoRow icon="🏷️" label="Barcode" value={variant.barcode} />
                <InfoRow icon="🏢" label="SKU Type" value={variant.skuType} />
                <InfoRow
                  icon="📏"
                  label="Weight"
                  value={`${variant.weight}g`}
                />
                <InfoRow
                  icon="📦"
                  label="Package Weight"
                  value={`${variant.packageWeight}g`}
                />
              </div>
            </div>

            {/* Flags & Settings */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Settings & Flags
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <FlagBadge label="Returnable" value={variant.isReturnable} />
                <FlagBadge label="Replaceable" value={variant.isReplaceable} />
                <FlagBadge label="Fragile" value={variant.fragile} />
                <FlagBadge
                  label="Temp Controlled"
                  value={variant.temperatureControlled}
                />
              </div>
            </div>

            {/* Dimensions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Dimensions (cm)
              </h3>
              <div className="space-y-4">
                <DimensionCard
                  label="Product Dimensions"
                  dimensions={variant.dimensions}
                />
                <DimensionCard
                  label="Package Dimensions"
                  dimensions={variant.packageDimensions}
                />
              </div>
            </div>

            {/* Additional Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Additional Details
              </h3>
              <div className="space-y-4">
                <DetailRow label="Flavor" value={variant.flavor} />
                <DetailRow label="Scent" value={variant.scent} />
                <DetailRow label="Pack Of" value={variant.packOf} />
                <DetailRow label="Unit Count" value={variant.unitCount} />
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Timeline
              </h3>
              <div className="space-y-4">
                <TimelineItem
                  label="Manufactured Date"
                  date={variant.manufacturedDate}
                  icon="🏭"
                />
                <TimelineItem
                  label="Expiry Date"
                  date={variant.expiryDate}
                  icon="📅"
                  highlight={
                    new Date(variant.expiryDate) < new Date()
                      ? "text-red-600"
                      : ""
                  }
                />
                <TimelineItem
                  label="Created"
                  date={variant.createdAt}
                  icon="🆕"
                />
                <TimelineItem
                  label="Last Updated"
                  date={variant.updatedAt}
                  icon="✏️"
                />
                {variant.approvedAt && (
                  <TimelineItem
                    label="Approved"
                    date={variant.approvedAt}
                    icon="✅"
                    note={`by ${variant.approvedBy || "Admin"}`}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ReviewModal
        isOpen={modalVisibility}
        data={reviewData}
        onClose={() => closeModal()}
      />
    </div>

    
  );
}

// Reusable Components
const DetailRow = ({ label, value }) => (
  <div className="flex justify-between items-center py-2">
    <span className="text-sm text-gray-600">{label}</span>
    <span
      className={`text-sm font-medium ${
        value ? "text-gray-900" : "text-gray-400"
      }`}
    >
      {value || "Not specified"}
    </span>
  </div>
);

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center space-x-3">
      <span className="text-gray-400">{icon}</span>
      <span className="text-sm text-gray-600">{label}</span>
    </div>
    <span className="text-sm font-semibold text-gray-900">{value || "—"}</span>
  </div>
);

const FlagBadge = ({ label, value }) => {
  const config = getBooleanConfig(value);
  return (
    <div
      className={`flex items-center justify-center p-3 rounded-xl border ${config.color}`}
    >
      <span className="text-sm font-medium">
        {label}: {config.label}
      </span>
    </div>
  );
};

const DimensionCard = ({ label, dimensions }) => (
  <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border border-gray-200">
    <p className="text-sm font-medium text-gray-600 mb-3">{label}</p>
    <div className="grid grid-cols-3 gap-3">
      <div className="text-center p-2 bg-white rounded-lg border border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Length</p>
        <p className="text-lg font-bold text-gray-900">
          {dimensions?.length || "—"}
        </p>
      </div>
      <div className="text-center p-2 bg-white rounded-lg border border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Width</p>
        <p className="text-lg font-bold text-gray-900">
          {dimensions?.width || "—"}
        </p>
      </div>
      <div className="text-center p-2 bg-white rounded-lg border border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Height</p>
        <p className="text-lg font-bold text-gray-900">
          {dimensions?.height || "—"}
        </p>
      </div>
    </div>
  </div>
);

const TimelineItem = ({ label, date, icon, highlight = "", note }) => {
  const formattedDate = formatDateTime(date);

  return (
    <div className="flex items-start space-x-3">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${
          highlight || "bg-blue-50 text-blue-600"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-900">{label}</p>
          <span className="text-xs text-gray-500">{formattedDate}</span>
        </div>
        {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
      </div>
    </div>
  );
};

// Helper functions moved outside component
const getBooleanConfig = (value) => ({
  color: value
    ? "bg-gradient-to-r from-emerald-50 to-emerald-50/50 text-emerald-700 border-emerald-200"
    : "bg-gradient-to-r from-red-50 to-red-50/50 text-red-700 border-red-200",
  label: value ? "Yes" : "No",
  icon: value ? "✓" : "✕",
});

const formatDateTime = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};
