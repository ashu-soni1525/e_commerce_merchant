
import React, { useContext } from "react";
import { AiFillEdit, AiFillEye, AiOutlinePlusCircle, AiOutlineShoppingCart } from "react-icons/ai";
import { MdAddBox, MdDelete } from "react-icons/md";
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
import OButton from "components/reusable/OButton";
import { Button } from "@mui/material";
import { AiFillAppstore } from "react-icons/ai";
import AddStockModal from "pages/inventory-manager/AddStockModal";
import { useState } from "react";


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
  const [addStockModal, setAddStockModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState(null);
  console.log("selectedItems", selectedItems);

console.log(
  "attributes",attributes
)

  const handleEdit = (item) => {
    navigate(`/product/edit/${item?._id}`);

  };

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
          <OButton label="Add Product" onClick={() => {
            navigate("/product-add");
          }
          } />
          {/* <button
            className="px-4 py-1 md:py-2 bg-green-600 text-white rounded disabled:opacity-50"
            disabled={selectedRows.length === 0}
            onClick={() => bulkApproveMutation.mutate()}
          >
            Bulk Approve
          </button> */}
          {/* 
          <button
            className="px-4 py-1 md:py-2 bg-red-600 text-white rounded disabled:opacity-50"
            disabled={selectedRows.length === 0}
            onClick={() => bulkRejectMutation.mutate()}
          >
            Bulk Reject
          </button> */}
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
              <th className="py-3 px-3">Type</th>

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
                <td className="py-2 px-3 border-r">{a.type}</td>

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
                          `Are you sure to ${a.status === 'active' ? 'deactivate' : 'activate'} "${a.title}"?`,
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
                  <div className="flex justify-center items-center space-x-3">

                    <div className="tooltip">
                      <AiFillEdit
                        className="w-4 h-4 cursor-pointer text-slate-600"
                        onClick={() => handleEdit(a)}
                      />
                      <span className="tooltip-text">Edit Product</span>

                    </div>

                    <div className="tooltip">
                      <AiFillEye
                        className="w-4 h-4 cursor-pointer text-slate-600"
                        onClick={() => navigate(`/product-view/${a._id}`)}
                      />
                      <span className="tooltip-text">View Product Detail</span>

                    </div>
                    {a.type === "variable" && (
                      <div className="tooltip">
                        <AiFillAppstore
                          onClick={() => navigate(`/product/variants/${a._id}`)}
                          className="w-4 h-4 cursor-pointer text-slate-600"
                        />
                        <span className="tooltip-text">View Variants</span>
                      </div>
                    )}


                    {/* ADD VARIANT ICON WITH TOOLTIP */}
                    {a.type === "variable" && (
                      <div className="tooltip">
                        <AiOutlinePlusCircle
                          onClick={() => navigate(`/product/add-variant/${a._id}`)}
                          className="w-4 h-4 cursor-pointer text-green-600"
                        />
                        <span className="tooltip-text">Add Variant</span>
                      </div>
                    )}

                    {/* ADD STOCK ICON WITH TOOLTIP — DIFFERENT ICON */}
                    {
                      a.type === "simple" &&
                      <div>
                        <div className="tooltip">
                          <MdAddBox
                            onClick={() => {
                              setSelectedItems(a);
                              setAddStockModal(true);
                            }}
                            className="w-5 h-5 cursor-pointer text-blue-600"
                          />
                          <span className="tooltip-text">Add Stock</span>
                        </div>
                      </div>
                    }


                  </div>

                </td>
              </tr>
            ))}


            <AddStockModal
              flag={0}
              open={addStockModal}
              onClose={() => setAddStockModal(false)}
              productId={selectedItems?.type === "simple" ? selectedItems?._id : null}
            />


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
