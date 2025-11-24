// import React, { useContext, useState } from "react";
// import { apiPut } from "../../utils/apiFetch";
// import apiPath from "utils/apiPath";
// import useToastContext from "hooks/useToastContext";
// import { AiFillEdit, AiFillEye } from "react-icons/ai";
// import { useTranslation } from "react-i18next";
// import AuthContext from "context/AuthContext";
// import { isEmpty } from "lodash";
// import helpers from "../../utils/helpers";
// import OTableHead from "components/reusable/OTableHead";
// import RatingManager from "pages/rating_supplier/Rating";
// import { Rating } from "@mui/material";
// import OImage from "components/reusable/OImage";
// import { v4 as uuidv4 } from 'uuid';

// const ProductTable = ({ products, getProducts, page, sort, setSort, setADDShowModal, setImageShowModal, setSelectedItem, setType, manager }) => {
//   const { t } = useTranslation();
//   const { user } = useContext(AuthContext);
//   const [activeIndex, setActiveIndex] = useState(null);
//   const notification = useToastContext();

//   const handelStatusChange = async (item) => {
//     try {
//       const payload = {
//         status: item?.status === "inactive" ? "active" : "inactive",
//       };
//       const path = `${apiPath.productStatus}/${item?._id}`;
//       const result = await apiPut(path, payload);
//       if (result?.status === 200) {
//         notification.success(result.data.message);
//         getProducts({ statusChange: 1 });
//       }
//     } catch (error) {
//       console.error("error in get all sub admin list==>>>>", error.message);
//     }
//   };

//   const handleAccordionOnOff = (i) => {
//     if (activeIndex !== i) return setActiveIndex(i);
//     return setActiveIndex(null);
//   };

//   return (
//     <div className="p-3">
//       <div className="overflow-x-auto rounded-lg border relative">
//         <table className="dark:text-gray400  w-full text-xs text-left text-[#A5A5A5]">
//           <thead className="text-xs text-gray900 border border-[#E1E6EE] bg-bg  dark:text-gray400 ">
//             <tr>
//               <th scope="col" className="px-3 py-3">
//                 {t("S.NO")}
//               </th>
//               <th scope="col" className="px-3 py-3 text-center">
//                 {t("PRODUCT_IMAGE")}
//               </th>
//               <OTableHead sort={sort} name={"PRODUCT_NAME"} fieldName={"fullName"} setSort={setSort} />
//               <th scope="col" className="px-3 py-3">
//                 {t("PRODUCT_ID")}
//               </th>
//               <th scope="col" className="px-3 py-3 ">
//                 {t("CATEGORY")}
//               </th>
//               <th scope="col" className="px-3 py-3">
//                 {t("SUB_CATEGORY")}
//               </th>
//               <OTableHead sort={sort} name={"RATING"} fieldName={"rating"} setSort={setSort} />
//               <OTableHead sort={sort} name={"O_CREATED_AT"} fieldName={"createdAt"} setSort={setSort} />
//               {(user?.permission?.[12]?.add || user?.permission?.length === 0) && (
//                 <th scope="col" className="text-center px-3 py-3 ">
//                   {t("O_STATUS")}
//                 </th>
//               )}
//               <th scope="col" className="px-3 py-3 text-center">
//                 {t("O_ACTION")}
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {products?.map((item, i) => (
//               <>
//                 <tr key={uuidv4()} className="bg-bg border-b   dark:border-border -700">

//                   <th scope="row" className="py-2 px-3 border-r font-medium text-gray900  text-text ">
//                     {i + 1 + 10 * (page - 1)}
//                   </th>
//                   <td
//                     className="py-2 px-3 border-r flex justify-center cursor-pointer "
//                     onClick={() => {
//                       setSelectedItem(item);
//                       setImageShowModal(true);
//                     }}
//                   >
//                     <OImage src="/images/view-manager.png" className="h-12 w-12" />
//                   </td>
//                   <td className="py-2 px-3 border-r">{item?.fullName}</td>
//                   <td className="py-2 px-3 border-r">{item?.productId}</td>
//                   <td className="py-2 px-3 border-r">{item?.categoryDetails?.name}</td>
//                   <td className="py-2 px-3 border-r">{item?.subCategoryDetails?.name}</td>
//                   <td className="py-2 px-3 border-r hover:underline cursor-pointer" onClick={() => handleAccordionOnOff(i)}>
//                     <Rating name="read-only" value={item?.rating} precision={0.5} readOnly />
//                   </td>
//                   <td className="py-2 px-3 border-r">{helpers.getDateAndTime(item?.createdAt)}</td>
//                   {(user?.permission?.[12]?.add || user?.permission?.length === 0) && (
//                     <td className="py-2 px-3 border-r text-center">
//                       <label className="inline-flex relative items-center cursor-pointer" title={`${item?.status === "active" ? "Active" : "Inactive"}`}>
//                         <input
//                           type="checkbox"
//                           className="sr-only peer"
//                           checked={item?.status === "active"}
//                           onChange={(e) => helpers.alertFunction(`Are you sure you want to ${e.target.checked ? "active" : "inactive"} "${item.fullName}"`, item, handelStatusChange)}
//                         />
//                         <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-focus:ring-0 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800   peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-bg after:border-border -300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all  peer-checked:bg-gradientTo" />
//                       </label>
//                     </td>
//                   )}
//                   <td className="py-2 px-3 border-l">
//                     <div className="">
//                       <ul className="flex justify-center">
//                         {(manager?.add || user.permission?.length === 0) && (
//                           <li
//                             onClick={() => {
//                               setSelectedItem(item);
//                               setType("edit");
//                               setADDShowModal(true);
//                             }}
//                             className="px-2 py-2 hover:bg-bg dark:hover:bg-transparent hover:text-LightBlue "
//                           >
//                             <a>

//                               <AiFillEdit className="text-slate-600 w-5 h-5 cursor-pointer  " />
//                             </a>
//                           </li>
//                         )}
//                         {(manager?.view || user.permission?.length === 0) && (
//                           <li
//                             onClick={() => {
//                               setSelectedItem(item);
//                               setADDShowModal(true);
//                               setType("view");
//                             }}
//                             className="px-2 py-2 hover:bg-bg hover:text-LightBlue dark:hover:bg-transparent"
//                           >
//                             <a>

//                               <AiFillEye className="text-slate-600 cursor-pointer w-5 h-5 " />
//                             </a>
//                           </li>
//                         )}
//                       </ul>
//                     </div>
//                   </td>
//                 </tr>
//                 {helpers.andOperator(
//                   activeIndex === i,
//                   <tr>
//                     <td colSpan={9}>
//                       <RatingManager state={item?._id} rating={"productRating"} />
//                     </td>
//                   </tr>
//                 )}
//               </>
//             ))}

//             {isEmpty(products) ? (
//               <tr className="bg-bg border-b w-full text-center   dark:border-border -700">
//                 <td className="py-4 px-6" colSpan={12}>
//                   {t("O_NO_RECORD_FOUND")}
//                 </td>
//               </tr>
//             ) : null}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ProductTable;
import React, { useContext } from "react";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPut, apiPost } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";
import helpers from "utils/helpers";
import OImage from "components/reusable/OImage";

const ProductTable = ({
  attributes = [],
  page = 1,
  setType,
  setSelectedItem,
  setADDShowModal,
  onDelete,
  fetchSingleAttribute
}) => {

  const { user } = useContext(AuthContext);
  const notification = useToastContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [selectedRows, setSelectedRows] = React.useState([]);
  const [selectAll, setSelectAll] = React.useState(false);


  const toggleRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };
  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      setSelectedRows(attributes.map((item) => item._id));
    }
    setSelectAll(!selectAll);
  };

  const bulkApproveMutation = useMutation({
    mutationFn: async () => {
      return apiPost(apiPath.productbulkApprove, {
        ids: selectedRows,
      });
    },
    onSuccess: (res) => {
      notification.success(res?.message || "Products approved successfully!");
      setSelectedRows([]);
      setSelectAll(false);
      queryClient.invalidateQueries(["products"]);
    },
    onError: () => notification.error("Bulk approve failed"),
  });
  const bulkRejectMutation = useMutation({
    mutationFn: async () => {
      return apiPost("/v1/admin/product/approval/bulk-reject", {
        ids: selectedRows,
      });
    },
    onSuccess: (res) => {
      notification.success(res?.message || "Products rejected!");
      setSelectedRows([]);
      setSelectAll(false);
      queryClient.invalidateQueries(["products"]);
    },
    onError: () => notification.error("Bulk reject failed"),
  });

  const toggleStatusMutation = useMutation({
    mutationFn: async (attr) => {
      const payload = { status: attr.status === "active" ? "inactive" : "active" };
      return apiPut(`${apiPath.updateProductStatus}/${attr._id}`, payload);
    },
    onSuccess: (res) => {
      notification.success(res.data?.message || "Status updated");
      queryClient.invalidateQueries(["attributes"]);
    },
    onError: () => notification.error("Status update failed")
  });

  return (
    <div className="md:p-3">
      <div className="rounded-lg overflow-x-auto border relative">
        <div className="flex gap-3 mt-4 justify-end items-center mr-3 mb-3">
          <button
            className="px-4 py-1 md:py-2 bg-green-600 text-white rounded disabled:opacity-50"
            disabled={selectedRows.length === 0}
            onClick={() => bulkApproveMutation.mutate()}
          >
            Bulk Approve
          </button>

          <button
            className="px-4 py-1 md:py-2 bg-red-600 text-white rounded disabled:opacity-50"
            disabled={selectedRows.length === 0}
            onClick={() => bulkRejectMutation.mutate()}
          >
            Bulk Reject
          </button>
        </div>

        <table className="w-full text-xs text-left text-[#A5A5A5]">

          {/* TABLE HEADER */}
          <thead className="text-gray900 border bg-bg">
            <tr>
              <th className="py-3 px-3">
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={toggleSelectAll}
                />
              </th>

              <th className="py-3 px-3">S.NO</th>
              <th className="py-3 px-3">Product Name</th>
              <th className="py-3 px-3">Product Image</th>


              {/* <th className="py-3 px-3">type</th> */}
              <th className="py-3 px-3">Product Price</th>
              {/* <th className="py-3 px-3">MRP</th> */}
              <th className="py-3 px-3">Stock</th>

              {/* <th className="py-3 px-3">Mobile</th> */}
              <th className="py-3 px-3 text-center">Status</th>
              <th className="py-3 px-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {attributes.map((a, idx) => (
              <tr key={uuidv4()} className="bg-bg border-b">
                <td className="py-2 px-3 border-r">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(a._id)}
                    onChange={() => toggleRow(a._id)}
                  />
                </td>

                {/* 👉 S.NO */}
                <td className="py-2 px-3 border-r font-medium text-gray900">
                  {idx + 1 + 10 * (page - 1)}
                </td>

                <td className="py-2 px-3 border-r">{a.title}</td>
                <td className="py-2 px-3 border-r cursor-pointer">
                  <figure className="border w-[70px] h-[70px] rounded-lg overflow-hidden">
                    {
                      a?.images &&
                      (
                        <img
                          src={a?.images[0] || "/images/user.png"}
                          className="object-cover w-full h-full"
                          onClick={() => {
                            setSelectedItem(a);
                            // setImageShowModal(true);
                          }}
                        />
                      )
                    }
                  </figure>
                </td>

                {/* <td className="py-2 px-3 border-r">{a.type}</td> */}
                <td className="py-2 px-3 border-r">{a.price}</td>
                {/* <td className="py-2 px-3 border-r">{a.mrp}</td> */}
                <td className="py-2 px-3 border-r">{a.stock}</td>

                {/* <td className="py-2 px-3 border-r">{a.status}</td> */}


                {/* VALUES COLUMN */}

                {/* STATUS */}
                <td className="py-2 px-3 border-r text-center">
               <label className="inline-flex items-center cursor-pointer">
  <input
    type="checkbox"
    checked={a.status === "active"}
    className="sr-only peer"
    onChange={() =>
      helpers.alertFunction(
        `Are you sure to ${a.status === 'active' ? 'deactivate' : 'activate'} "${a.name}"?`,
        a,
        (confirmed) => toggleStatusMutation.mutate(confirmed)
      )
    }
  />

  <div className="
      w-10 h-5 bg-gray-200 rounded-full relative
      peer-checked:bg-orange-500
      after:content-[''] after:absolute after:top-0.5 after:left-[2px]
      after:w-4 after:h-4 after:bg-white after:rounded-full after:transition-all
      peer-checked:after:translate-x-full
  "></div>
</label>

                </td>

                {/* ACTION BUTTONS */}
                <td className="py-2 px-3 text-center">
                  <div className="flex justify-center space-x-3">

                    {/* <AiFillEdit
                      className="w-5 h-5 cursor-pointer text-slate-600"
                      onClick={() => {
                        setSelectedItem(a);
                        setType("edit");
                        setADDShowModal(true);
                      }}
                    /> */}

                    <AiFillEye
                      className="w-5 h-5 cursor-pointer text-slate-600"
                      // onClick={async () => {
                      //     const fullData = await fetchSingleAttribute(a._id);
                      //     if (!fullData) return;

                      //     setSelectedItem(fullData);
                      //     setType("view");
                      //     setADDShowModal(true);
                      // }}

                      onClick={() => {
                        navigate(`/product-view/${a._id}`);
                      }
                      }
                    />

                    {/* <MdDelete
                                            className="w-5 h-5 cursor-pointer text-red-500"
                                            onClick={() =>
                                                helpers.alertFunction(
                                                    `Delete "${a.name}"?`,
                                                    a._id,
                                                    onDelete
                                                )
                                            }
                                        /> */}

                  </div>
                </td>
              </tr>
            ))}

            {/* EMPTY ROW */}
            {isEmpty(attributes) && (
              <tr>
                <td colSpan={12} className="text-center py-4">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
