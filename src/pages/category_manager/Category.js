import React, { useEffect, useState } from "react";
import apiPath from "utils/apiPath";
import CategoryTreeItem from "../category_manager/CategoryTreeItem";
import CategoryAdd from "./CategoryAdd";
import useToastContext from "hooks/useToastContext";
import { useTranslation } from "react-i18next";
import { apiGet, apiDelete } from "utils/apiFetch";
import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const CategoryManager = () => {
  const { t } = useTranslation();
  const notification = useToastContext();
  const queryClient = useQueryClient();
  const [tree, setTree] = useState([]);
  const [loading, setLoading] = useState(false);

  const [viewingNode, setViewingNode] = useState(null);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [modalType, setModalType] = useState("create");
  const [selectedItem, setSelectedItem] = useState({});

  // const fetchCategories = async () => {
  //   setLoading(true);
  //   try {
  //     const res = await apiGet(apiPath.getCategory);
  //     if (res?.data?.success) setTree(res.data.results || []);
  //     else notification.error(res?.data?.message || t("ERROR_FETCHING"));
  //   } catch (err) {
  //     console.error("fetch categories:", err);
  //     notification.error(t("ERROR_FETCHING"));
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  function findNodeInTree(tree, id) {
    for (const node of tree) {
      if (node._id === id) return node;
      if (node.children?.length) {
        const child = findNodeInTree(node.children, id);
        if (child) return child;
      }
    }
    return null;
  }

  const { data: categoryData, isfetching } = useQuery({
    queryKey: "categories",
    queryFn: async () => {
      const res = await apiGet(apiPath.getCategory);
      if (!res?.data?.success) {
        throw new Error(res?.data?.message || t("ERROR_FETCHING"));
      }

      return res.data.results; // return clean data
    },
    onError: (err) => {
      notification.error(err.message);
    }
  })
  useEffect(() => {
    if (categoryData) {
      setTree(categoryData);
    }
  }, [categoryData]);
  const handleOpenCategoryModal = (node) => setViewingNode(node);
  useEffect(() => {
    if (viewingNode && categoryData) {
      const updated = findNodeInTree(categoryData, viewingNode._id);
      if (updated) setViewingNode(updated);
    }
  }, [categoryData]);
  const handleCreateTopLevel = () => {
    setSelectedItem({});
    setModalType("create");
    setOpenAddModal(true);
  };

  const handleCreateChild = (parentNode) => {
    setSelectedItem({ parentId: parentNode?._id, parentNode });
    setModalType("create");
    setOpenAddModal(true);
  };

  // const handleEditNode = (node) => {
  //   setSelectedItem(node);
  //   setModalType("edit");
  //   setOpenAddModal(true);
  // };
  const handleEditNode = (node) => {
    let parentNode = null;

    if (node.parentId) {
      parentNode = findNodeInTree(categoryData, node.parentId);
    }

    setSelectedItem({
      ...node,
      parentNode    // 👈 attach parent object INCLUDING name
    });

    setModalType("edit");
    setOpenAddModal(true);
  };


  // const handleDeleteNode = async (nodeId) => {
  //   try {
  //     const res = await apiDelete(`${apiPath.deleteCategory}/${nodeId}`);
  //     if (res?.data?.success) {
  //       notification.success(res.data.message || t("DELETED"));

  //     } else notification.error(res?.data?.message || t("DELETE_FAILED"));
  //   } catch (err) {
  //     console.error("delete error", err);
  //     notification.error(t("DELETE_FAILED"));
  //   }
  // };

  const deleteCategoryMutation = useMutation({
    mutationFn: async (nodeId) => {
      const res = await apiDelete(`${apiPath.deleteCategory}/${nodeId}`);

      if (!res.data?.success) {
        throw new Error(res?.data?.message || "Delete failed");
      }
      return res.data;
    },

    onSuccess: (data) => {
      notification.success(data.message || t("DELETED"));

      // Refetch the categories list
      queryClient.invalidateQueries(["categories"]);
    },

    onError: (error) => {
      notification.error(error.message || t("DELETE_FAILED"));
    }
  });
  const handleAfterSave = () => {
    setOpenAddModal(false);
    setSelectedItem({});

  };
  const handleDeleteNode = (nodeId) => {
    deleteCategoryMutation.mutate(nodeId);
  };


  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 bg-white/70 backdrop-blur-md p-4 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800 tracking-wide">
          📂 {t("CATEGORIES")}
        </h2>

        <button
          className="px-5 py-2 bg-btnBg text-white font-medium rounded-xl shadow hover:shadow-lg transition-all duration-200"
          onClick={handleCreateTopLevel}
        >
          ➕ {t("ADD_CATEGORY")}
        </button>
      </div>

      {/* CATEGORY LIST */}
      {loading ? (
        <div className="text-center py-6 text-gray-500">{t("LOADING")}...</div>
      ) : tree.length === 0 ? (
        <div className="text-center py-6 text-gray-500">{t("NO_CATEGORIES")}</div>
      ) : (
        <ul className="space-y-3">
          {tree.map((node) => (
            <CategoryTreeItem
              key={node._id}
              node={node}
              onView={handleOpenCategoryModal}
              onAddChild={handleCreateChild}
              onEdit={handleEditNode}
              onDelete={handleDeleteNode}
            />
          ))}
        </ul>
      )}

      {/* VIEW CATEGORY MODAL */}
      {viewingNode && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setViewingNode(null)} />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 border border-gray-200 animate-scaleIn">

              {/* MODAL HEADER */}

              <div className="flex justify-between items-center border-b pb-3 mb-4">

                <h3 className="text-xl font-semibold  text-gray-800">
                  📁 {viewingNode.name}
                </h3>
                <button
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                  onClick={() => setViewingNode(null)}
                >
                  ×
                </button>
              </div>
              <div className="w-full mx-auto">
                <div className="w-full flex justify-center">
                  <img
                    src={viewingNode?.image}
                    className="mb-3 max-h-48 object-cover rounded-xl"
                  />
                </div>

              </div>
              {/* ACTION BUTTONS */}
              <div className="flex gap-3 mb-4">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:shadow-lg transition-all duration-150"
                  onClick={() => {
                    setSelectedItem({ parentId: viewingNode._id, parentNode: viewingNode });
                    setModalType("create");
                    setOpenAddModal(true);
                  }}
                >
                  ➕ {t("ADD_SUBCATEGORY")}
                </button>

                <button
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-xl shadow hover:shadow-md transition-all duration-150"
                  onClick={() => {
                    setSelectedItem(viewingNode);
                    setModalType("edit");
                    setOpenAddModal(true);
                  }}
                >
                  ✏️ {t("EDIT")}
                </button>
              </div>

              {/* SUBCATEGORY LIST */}
              <h4 className="text-lg font-medium text-gray-700 mb-2">
                {t("SUBCATEGORIES")}
              </h4>

              {viewingNode.children?.length > 0 ? (
                <ul className="space-y-2 pl-2">
                  {viewingNode.children.map((child) => (
                    <li key={child._id} className="p-3 bg-gray-50 rounded-xl border flex justify-between items-center">
                      <span className="font-medium text-gray-700">{child.name}</span>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedItem({ parentId: child._id, parentNode: child });
                            setModalType("create");
                            setOpenAddModal(true);
                          }}
                          className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-200"
                        >
                          ➕ {t("ADD_CHILD")}
                        </button>
                        <button
                          onClick={() => {
                            setSelectedItem(child);
                            setModalType("edit");
                            setOpenAddModal(true);
                          }}
                          className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-200"
                        >
                          ✏️ {t("EDIT")}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">{t("NO_SUBCATEGORIES")}</p>
              )}
            </div>
          </div>
        </>
      )}

      {/* CATEGORY ADD / EDIT MODAL */}
      {openAddModal && (
        <CategoryAdd
          // allCountry={fetchCategories}
          handleCategory={(open) => setOpenAddModal(open)}
          selectedItem={selectedItem._id ? selectedItem : selectedItem}
          setSelectedItem={setSelectedItem}
          type={modalType === "edit" ? "edit" : "create"}
          parentId={selectedItem?.parentId}
          onSuccess={handleAfterSave}
        />
      )}
    </div>
  );
};

export default CategoryManager;
