// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { apiGet, apiPost } from "utils/apiFetch";
// import apiPath from "utils/apiPath";
// import useToastContext from "hooks/useToastContext";
// import helpers from "utils/helpers";
// import { IoIosArrowRoundBack } from "react-icons/io";
// import ImageModal from "components/reusable/ImageModa";

// export default function ProductView() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const notification = useToastContext();
//   const queryClient = useQueryClient();

//   const [imageView, setImageView] = useState(false);
//   const [imageUrl, setImageUrl] = useState("");
//   const [showRejectModal, setShowRejectModal] = useState(false);
//   const [rejectReason, setRejectReason] = useState("");

//   // ---------------------------
//   // FETCH PRODUCT DETAILS
//   // ---------------------------
//   const { data, isLoading, isError } = useQuery({
//     queryKey: ["product-details", id],
//     queryFn: async () => {
//       const res = await apiGet(`${apiPath.getSingleProduct}/${id}`);
//       if (!res?.data?.success) throw new Error("Failed to load product");
//       return res.data.results;
//     },
//   });

//   // ---------------------------
//   // APPROVE API
//   // ---------------------------
//   const approveMutation = useMutation({
//     mutationFn: async () =>
//       apiPost(`${apiPath.productApprove}/${id}`, { action: "approve" }),
//     onSuccess: (res) => {
//       notification.success(res?.message || "Product Approved");
//       queryClient.invalidateQueries(["product-details"]);
//     },
//     onError: () => notification.error("Approval Failed"),
//   });

//   // ---------------------------
//   // REJECT API
//   // ---------------------------
//   const rejectMutation = useMutation({
//     mutationFn: async () =>
//       apiPost(`${apiPath.productReject}/${id}`, {
//         action: "reject",
//         reason:rejectReason,
//       }),
//     onSuccess: (res) => {
//       notification.success(res?.message || "Product Rejected");
//       setShowRejectModal(false);
//       setRejectReason("");
//       queryClient.invalidateQueries(["product-details"]);
//     },
//     onError: () => notification.error("Rejection Failed"),
//   });

//   if (isLoading)
//     return (
//       <div className="p-6 text-center text-lg font-semibold">Loading...</div>
//     );

//   if (isError)
//     return (
//       <div className="p-6 text-center text-red-500">
//         Something went wrong
//       </div>
//     );

//   const p = data; // product data

//   const statusColors = {
//     active: "bg-green-100 text-green-700",
//     pending: "bg-yellow-100 text-yellow-700",
//     rejected: "bg-red-100 text-red-700",
//   };

//   return (
//     <div className="p-6 space-y-6">
//       {/* BACK BUTTON */}
//       <button
//         onClick={() => navigate(-1)}
//         className="px-3 py-2 bg-[btnBg] text-text flex gap-2 items-center"
//       >
//         <IoIosArrowRoundBack /> Back
//       </button>

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-3xl font-bold text-gray-900">
//           Product Details
//         </h1>

//         <span
//           className={`px-4 py-1 rounded-full text-sm font-medium ${
//             statusColors[p.status] || "bg-gray-200"
//           }`}
//         >
//           {p.status.toUpperCase()}
//         </span>
//       </div>

//       {/* ---------- IMAGES ----------- */}
//       <div className="bg-white shadow rounded-xl p-6">
//         <h2 className="text-xl font-semibold border-b pb-2">
//           Product Images
//         </h2>

//         <div className="flex gap-4 mt-4 flex-wrap">
//           {p.images?.map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               className="w-32 h-32 rounded-lg border cursor-pointer object-cover"
//               onClick={() => {
//                 setImageUrl(img);
//                 setImageView(true);
//               }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* ---------- BASIC PRODUCT INFO ---------- */}
//       <div className="bg-white shadow rounded-xl p-6 space-y-2">
//         <h2 className="text-xl font-semibold border-b pb-2">
//           Basic Information
//         </h2>

//         <Detail label="Title" value={p.title} />
//         <Detail label="Slug" value={p.slug} />
//         <Detail label="Description" value={p.description} />
//         <Detail label="Short Description" value={p.shortDescription} />
//         <Detail label="Type" value={p.type} />
//         {/* <Detail label="Category ID" value={p.categoryId} /> */}
//         {/* <Detail label="Brand ID" value={p.brandId} /> */}
//       </div>

//       {/* ---------- PRICE & STOCK ---------- */}
//       <div className="bg-white shadow rounded-xl p-6 space-y-2">
//         <h2 className="text-xl font-semibold border-b pb-2">
//           Price & Inventory
//         </h2>

//         <Detail label="Price" value={p.price} />
//         <Detail label="MRP" value={p.mrp} />
//         <Detail label="Discount Percent" value={p.discountPercent} />
//         <Detail label="Stock Type" value={p.stockType} />
//         <Detail label="Stock" value={p.stock} />
//         <Detail label="SKU" value={p.sellerSKU} />
//         <Detail label="Barcode" value={p.barcode} />
//         <Detail label="HSN Code" value={p.hsnCode} />
//         <Detail label="GST %" value={p.gstPercent} />
//       </div>

//       {/* ---------- ATTRIBUTES ---------- */}
//       {p.attributes?.length > 0 && (
//         <div className="bg-white shadow rounded-xl p-6">
//           <h2 className="text-xl font-semibold border-b pb-2">
//             Product Attributes
//           </h2>

//           <div className="grid grid-cols-2 mt-4 gap-4">
//             {p.attributes.map((attr, i) => (
//               <Detail
//                 key={i}
//                 label={attr.attributeId}
//                 value={attr.value}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       {/* ---------- WARRANTY ---------- */}
//       {p.warranty && (
//         <div className="bg-white shadow rounded-xl p-6">
//           <h2 className="text-xl font-semibold border-b pb-2">
//             Warranty
//           </h2>
//           <Detail label="Duration" value={p.warranty.duration} />
//           <Detail label="Type" value={p.warranty.type} />
//         </div>
//       )}

//       {/* ---------- MANUFACTURER DETAILS ---------- */}
//       {p.manufacturerDetails && (
//         <div className="bg-white shadow rounded-xl p-6">
//           <h2 className="text-xl font-semibold border-b pb-2">
//             Manufacturer Details
//           </h2>
//           <Detail label="Name" value={p.manufacturerDetails.name} />
//           <Detail label="Address" value={p.manufacturerDetails.address} />
//         </div>
//       )}

//       {/* ---------- DIMENSIONS ---------- */}
//       {p.dimensions && (
//         <div className="bg-white shadow rounded-xl p-6">
//           <h2 className="text-xl font-semibold border-b pb-2">
//             Product Dimensions
//           </h2>
//           <Detail label="Length" value={p.dimensions.length} />
//           <Detail label="Width" value={p.dimensions.width} />
//           <Detail label="Height" value={p.dimensions.height} />
//         </div>
//       )}

//       {/* ---------- PACKAGE DIMENSIONS ---------- */}
//       {p.packageDimensions && (
//         <div className="bg-white shadow rounded-xl p-6">
//           <h2 className="text-xl font-semibold border-b pb-2">
//             Package Dimensions
//           </h2>
//           <Detail label="Length" value={p.packageDimensions.length} />
//           <Detail label="Width" value={p.packageDimensions.width} />
//           <Detail label="Height" value={p.packageDimensions.height} />
//         </div>
//       )}

//       {/* ---------- RETURN POLICY ---------- */}
//       <div className="bg-white shadow rounded-xl p-6">
//         <h2 className="text-xl font-semibold border-b pb-2">
//           Return & Replacement
//         </h2>
//         <Detail label="Returnable" value={p.returnable ? "Yes" : "No"} />
//         <Detail label="Replaceable" value={p.replaceable ? "Yes" : "No"} />
//         <Detail label="Return Window (Days)" value={p.returnWindow} />
//       </div>

//       {/* ---------- MERCHANT INFO ---------- */}
//       <div className="bg-white shadow rounded-xl p-6">
//         <h2 className="text-xl font-semibold border-b pb-2">
//           Merchant Info
//         </h2>
//         <Detail label="Email" value={p.merchant?.email} />
//         <Detail label="Mobile" value={p.merchant?.mobile} />
//       </div>

//       {/* ---------- IMAGE MODAL ---------- */}
//       {imageView && (
//         <ImageModal
//           isOpen={imageView}
//           imageSrc={imageUrl}
//           onClose={() => setImageView(false)}
//         />
//       )}

//     </div>
//   );
// }

// /* Small reusable row */
// function Detail({ label, value }) {
//   return (
//     <p className="text-gray-700">
//       <span className="font-semibold">{label}: </span>
//       {value ? value : "—"}
//     </p>
//   );
// }
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import { IoIosArrowRoundBack } from "react-icons/io";
import ImageModal from "./ImageModal";
import ReviewTable from "./ReviewTable";
import Pagination from "pages/Pagination";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import { useTranslation } from "react-i18next";
import OSearch from "components/reusable/OSearch";
import ReviewModal from "./ReviewModal";

export default function ProductView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const notification = useToastContext();
  const queryClient = useQueryClient();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  // const [variantId, setVariantId] = useState();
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

  //  const [selectedCategory, setSelectedCategory] = useState({ label: t("SELECT_CATEGORY"), value: "" });

  const [addShowModal, setADDShowModal] = useState(false);
  const [type, setType] = useState(""); // add | edit | view
  const [selectedItem, setSelectedItem] = useState({});

  const [modalVisibility, setModalVisibility] = useState(false);
    const [reviewData, setReviewData] = useState({
    rating: null,
    review: '',
    fullname: ''
  });

  // Fetch product details
  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product-details", id],
    queryFn: async () => {
      const res = await apiGet(`${apiPath.getSingleProduct}/${id}`);
      if (!res?.data?.success) throw new Error("Failed to load product");
      return res.data.results;
    },
  });

  //Fetch review list
  const {
    data: productdata,
    isFetching: attributesLoading,
    isPreviousData,
  } = useQuery({
    queryKey: ["merchant-product-review", id, filterData, debouncedSearchTerm, page, pageSize],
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
        `${apiPath.merchantProductReviewList}/${id}/null`, payload
      );
      if (!res?.data?.success)
        throw new Error(res?.data?.message || "Error fetching attributes");
      return res.data.results;
    },
    keepPreviousData: true,
    onError: (err) => notification.error(err.message),
  });
  console.log("productdata", productdata);

  // Approve API
  const approveMutation = useMutation({
    mutationFn: async () =>
      apiPost(`${apiPath.productApprove}/${id}`, { action: "approve" }),
    onSuccess: (res) => {
      notification.success(res?.message || "Product Approved");
      queryClient.invalidateQueries(["product-details"]);
    },
    onError: () => notification.error("Approval Failed"),
  });

  // Reject API
  const rejectMutation = useMutation({
    mutationFn: async () =>
      apiPost(`${apiPath.productReject}/${id}`, {
        action: "reject",
        reason: rejectReason,
      }),
    onSuccess: (res) => {
      notification.success(res?.message || "Product Rejected");
      setShowRejectModal(false);
      setRejectReason("");
      queryClient.invalidateQueries(["product-details"]);
    },
    onError: () => notification.error("Rejection Failed"),
  });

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
        icon: "✓",
      },
      pending: {
        color:
          "bg-gradient-to-r from-amber-50 to-amber-50/50 text-amber-700 border-amber-200",
        label: "Pending",
        icon: "⧗",
      },
      rejected: {
        color:
          "bg-gradient-to-r from-red-50 to-red-50/50 text-red-700 border-red-200",
        label: "Rejected",
        icon: "✕",
      },
    };
    return config[status] || config.pending;
  };

  const getBooleanConfig = (value) => ({
    color: value
      ? "bg-gradient-to-r from-emerald-50 to-emerald-50/50 text-emerald-700 border-emerald-200"
      : "bg-gradient-to-r from-red-50 to-red-50/50 text-red-700 border-red-200",
    label: value ? "Yes" : "No",
    icon: value ? "✓" : "✕",
  });
  
  
  const handlePageClick = (event) => setPage(event.selected + 1);
  const { t } = useTranslation();
  // const abc = (option) => {
  //       console.log("optioon", option);
  //       setSelectedCategory(option || { label: t("SELECT_CATEGORY"), value: "" });
  //       setFilterData((prev) => ({ ...prev, category: option?.value || "" }));
  //       setPage(1);
  //   };
  
  const [reviewUser, setReviewUser] = useState({ label: t("USER_REVIEW"), value: "" });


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

    // debounce the serchTerm
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm.trim());
        }, 500);
        return () => {
            clearTimeout(timeoutId);
        };
    }, [searchTerm]);

function setReviewModalVisibility(data) {
    // Set review data
    setReviewData({
      rating: data.rating,
      review: data.review,
      fullName: data.user.fullName,
      reviewDate: data.createdAt
    });

    // Set modal visibility to true
    setModalVisibility(true);
  }

  // Close the modal
  function closeModal() {
    console.log("close")
    setModalVisibility(false);
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-gray-200 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
          </div>
          <p className="mt-6 text-gray-700 font-medium">
            Loading product details...
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Please wait while we fetch your data
          </p>
        </div>
      </div>
    );
  }

  if (isError || !product) {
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
            Product Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            The requested product could not be loaded or doesn't exist.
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

  const p = product;
  const statusConfig = getStatusConfig(p.status);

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
                  <IoIosArrowRoundBack className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform" />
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
                <h1 className="text-3xl font-bold text-gray-900">{p.title}</h1>
                <p className="text-gray-500 mt-2">
                  Product ID: {p._id?.slice(-8)} • Slug: {p.slug}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(p.price)}
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-500 line-through">
                  {formatCurrency(p.mrp)}
                </span>
                <span className="bg-gradient-to-r from-red-50 to-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
                  {p.discountPercent}% OFF
                </span>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Stock</p>
              <p className="text-xl font-semibold text-gray-900">{p.stock}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Return Window</p>
              <p className="text-xl font-semibold text-gray-900">
                {p.returnWindow} days
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Procurement SLA</p>
              <p className="text-xl font-semibold text-gray-900">
                {p.procurementSLA} day{p.procurementSLA !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Stock Type</p>
              <p className="text-xl font-semibold text-gray-900">
                {p.stockType}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Images & Basic Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images Gallery */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Product Images
                </h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {p.images?.length || 0} images
                </span>
              </div>

              {p.images && p.images.length > 0 ? (
                <>
                  {/* Main Image */}
                  {/* <div className="mb-6">
                    <div className="relative bg-gray-50 rounded-xl overflow-hidden aspect-square">
                      <img
                        src={p.images[selectedImageIndex]}
                        alt={`Product image ${selectedImageIndex + 1}`}
                        className="w-full h-full object-contain p-4 cursor-pointer"
                        onClick={() => {
                          setSelectedImage(p.images[selectedImageIndex]);
                          setImageModalOpen(true);
                        }}
                      />
                    </div>
                  </div> */}
                  <div className="mb-6">
                    <div className="relative bg-gray-50 rounded-xl overflow-hidden">
                      <img
                        src={p.images[selectedImageIndex]}
                        alt={`Product image ${selectedImageIndex + 1}`}
                        className="w-full max-w-[320px] h-auto object-contain mx-auto p-2 cursor-pointer"
                        onClick={() => {
                          setSelectedImage(p.images[selectedImageIndex]);
                          setImageModalOpen(true);
                        }}
                      />
                    </div>
                  </div>

                  {/* Thumbnail Grid */}
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                    {p.images.map((img, index) => (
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
                    No images available for this product
                  </p>
                </div>
              )}
            </div>

            {/* Basic Information */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Basic Information
              </h2>
              <div className="space-y-4">
                <InfoRow icon="📝" label="Title" value={p.title} />
                <InfoRow icon="🔗" label="Slug" value={p.slug} />
                <InfoRow icon="📋" label="Type" value={p.type} />
                <InfoRow icon="🏷️" label="Brand ID" value={p.brandId} />
                <InfoRow icon="📂" label="Category ID" value={p.categoryId} />
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Descriptions
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                    Short Description
                  </h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                    {p.shortDescription}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                    Full Description
                  </h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg whitespace-pre-line">
                    {p.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Manufacturer & Warranty */}
            {(p.manufacturerDetails || p.warranty) && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Manufacturer & Warranty
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {p.manufacturerDetails && (
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                        Manufacturer
                      </h3>
                      <div className="space-y-2">
                        <DetailRow
                          label="Name"
                          value={p.manufacturerDetails.name}
                        />
                        <DetailRow
                          label="Address"
                          value={p.manufacturerDetails.address}
                        />
                      </div>
                    </div>
                  )}

                  {p.warranty && (
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                        Warranty
                      </h3>
                      <div className="space-y-2">
                        <DetailRow
                          label="Duration"
                          value={p.warranty.duration}
                        />
                        <DetailRow label="Type" value={p.warranty.type} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Safety & Care */}
            {(p.safetyWarning || p.careInstructions) && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Safety & Care Instructions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {p.safetyWarning && (
                    <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-red-700 uppercase tracking-wide mb-3">
                        ⚠️ Safety Warning
                      </h3>
                      <p className="text-red-600">{p.safetyWarning}</p>
                    </div>
                  )}

                  {p.careInstructions && (
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-3">
                        🧼 Care Instructions
                      </h3>
                      <p className="text-blue-600">{p.careInstructions}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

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
            {/* Pricing & Inventory */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Pricing & Inventory
              </h3>
              <div className="space-y-4">
                <InfoRow
                  icon="💰"
                  label="Price"
                  value={formatCurrency(p.price)}
                />
                <InfoRow icon="🏷️" label="MRP" value={formatCurrency(p.mrp)} />
                <InfoRow
                  icon="📊"
                  label="Discount"
                  value={`${p.discountPercent}%`}
                />
                <InfoRow icon="📦" label="Stock Type" value={p.stockType} />
                <InfoRow icon="📈" label="Available Stock" value={p.stock} />
                <InfoRow icon="🏷️" label="Seller SKU" value={p.sellerSKU} />
                <InfoRow icon="📊" label="Barcode" value={p.barcode} />
              </div>
            </div>

            {/* Tax & Compliance */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Tax & Compliance
              </h3>
              <div className="space-y-4">
                <InfoRow icon="📄" label="HSN Code" value={p.hsnCode} />
                <InfoRow icon="🧾" label="GST %" value={`${p.gstPercent}%`} />
                <InfoRow
                  icon="🌍"
                  label="Country of Origin"
                  value={p.countryOfOrigin}
                />
              </div>
            </div>

            {/* Return & Replacement */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Return & Replacement
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <FlagBadge label="Returnable" value={p.returnable} />
                <FlagBadge label="Replaceable" value={p.replaceable} />
              </div>
            </div>

            {/* Product Specifications */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Product Specifications
              </h3>
              <div className="space-y-4">
                <DetailRow label="Material" value={p.material} />
                <DetailRow label="Ingredients" value={p.ingredients} />
                <DetailRow label="Tags" value={p.tags?.join(", ")} />
                {p.expiryDate && (
                  <DetailRow
                    label="Expiry Date"
                    value={formatDate(p.expiryDate)}
                  />
                )}
              </div>
            </div>

            {/* Dimensions & Weight */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Dimensions & Weight
              </h3>
              <div className="space-y-4">
                <DetailRow label="Product Weight" value={`${p.weight}g`} />
                <DetailRow
                  label="Package Weight"
                  value={`${p.packageWeight}g`}
                />
              </div>

              <div className="mt-6 space-y-4">
                <DimensionCard
                  label="Product Dimensions"
                  dimensions={p.dimensions}
                  unit="cm"
                />
                <DimensionCard
                  label="Package Dimensions"
                  dimensions={p.packageDimensions}
                  unit="cm"
                />
              </div>
            </div>

            {/* Merchant Information */}
            {p.merchant && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Merchant Information
                </h3>
                <div className="space-y-4">
                  <InfoRow
                    icon="🏢"
                    label="Business Name"
                    value={p.merchant.businessName}
                  />
                  <InfoRow
                    icon="👤"
                    label="Owner Name"
                    value={p.merchant.ownerName}
                  />
                  <InfoRow icon="📧" label="Email" value={p.merchant.email} />
                  <InfoRow icon="📱" label="Mobile" value={p.merchant.mobile} />
                  <InfoRow
                    icon="🚚"
                    label="Fulfillment"
                    value={p.merchant.store?.fulfillmentType}
                  />
                </div>
              </div>
            )}

            {/* SEO Information */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                SEO Information
              </h3>
              <div className="space-y-4">
                <DetailRow label="Meta Title" value={p.metaTitle} />
                <DetailRow label="Meta Description" value={p.metaDescription} />
                <DetailRow label="Meta Keywords" value={p.metaKeywords} />
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Timeline
              </h3>
              <div className="space-y-4">
                <TimelineItem label="Created" date={p.createdAt} icon="🆕" />
                <TimelineItem
                  label="Last Updated"
                  date={p.updatedAt}
                  icon="✏️"
                />
                {p.approvedAt && (
                  <TimelineItem
                    label="Approved"
                    date={p.approvedAt}
                    icon="✅"
                    note={`by ${p.approvedBy || "Admin"}`}
                  />
                )}
                {p.deletedAt && (
                  <TimelineItem
                    label="Deleted"
                    date={p.deletedAt}
                    icon="🗑️"
                    note={`by ${p.deletedBy || "Admin"}`}
                  />
                )}
              </div>
            </div>

            {/* Variants Section */}
            {p.variants && p.variants.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Product Variants
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  This product has {p.variants.length} variant(s)
                </p>
                <button
                  onClick={() => navigate(`/product/variants/${id}`)}
                  className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-200 font-medium border border-blue-200"
                >
                  View All Variants →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={imageModalOpen}
        imageSrc={selectedImage}
        onClose={() => setImageModalOpen(false)}
      />
      <ReviewModal
        isOpen={modalVisibility}
        data={reviewData}
        onClose={() => closeModal()}
      />

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Reject Product
            </h3>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="w-full h-32 p-3 border border-gray-300 rounded-lg mb-4"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowRejectModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => rejectMutation.mutate()}
                disabled={!rejectReason.trim()}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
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
      {value || "—"}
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

const DimensionCard = ({ label, dimensions, unit }) => (
  <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border border-gray-200">
    <p className="text-sm font-medium text-gray-600 mb-3">{label}</p>
    <div className="grid grid-cols-3 gap-3">
      <div className="text-center p-2 bg-white rounded-lg border border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Length</p>
        <p className="text-lg font-bold text-gray-900">
          {dimensions?.length || "—"} {unit}
        </p>
      </div>
      <div className="text-center p-2 bg-white rounded-lg border border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Width</p>
        <p className="text-lg font-bold text-gray-900">
          {dimensions?.width || "—"} {unit}
        </p>
      </div>
      <div className="text-center p-2 bg-white rounded-lg border border-gray-200">
        <p className="text-xs text-gray-500 mb-1">Height</p>
        <p className="text-lg font-bold text-gray-900">
          {dimensions?.height || "—"} {unit}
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

// Helper functions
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
