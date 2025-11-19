// import React, { useContext, useEffect, useState } from "react";
// import { apiGet } from "../../utils/apiFetch";
// import Pagination from "../Pagination";
// import dayjs from "dayjs";
// import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
// import { useTranslation } from "react-i18next";
// import AuthContext from "context/AuthContext";
// import OSearch from "components/reusable/OSearch";
// import apiPath from "utils/apiPath";
// import CategoryTable from "./CategoryTable";
// import CategoryAdd from "./CategoryAdd";
// import { BiReset } from "react-icons/bi";
// import CategoryImageModal from "./CategoryImageModal";
// import AnimatedComponent from "components/reusable/AnimatedComponent";

// function Category() {
//   const { t } = useTranslation();
//   const { user } = useContext(AuthContext);
//   const [addShowModal, setADDShowModal] = useState(false);
//   const [imageShowModal, setImageShowModal] = useState(false);
//   const manager = user?.permission?.find((e) => e.manager === "category-manager") ?? {};
//   const [categories, setCategory] = useState([]);
//   const [page, setPage] = useState(1);
//   const [pageSize] = useState(10);
//   const [isDelete, setIsDelete] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedItem, setSelectedItem] = useState({});
//   const [isInitialized, setIsInitialized] = useState(false);
//   const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
//   const [type, setType] = useState("");
//   const [paginationObj, setPaginationObj] = useState({
//     page: 1,
//     pageCount: 1,
//     pageRangeDisplayed: 10,
//   });
//   const [filterData, setFilterData] = useState({
//     category: "",
//     searchkey: "",
//     startDate: "",
//     endDate: "",
//     isReset: false,
//     isFilter: false,
//   });
//   const [sort, setSort] = useState({
//     sortKey: "createdAt",
//     sortType: "desc",
//   });

//   const getAllCategory = async (data) => {
//     try {
//       const { category, startDate, endDate, searchkey, isFilter } = filterData;

//       if ((data?.deletePage && categories?.length >= 1) || (isFilter && categories && data?.statusChange && categories?.length >= 1)) {
//         setPage(page - 1);
//         setIsDelete(true);
//         setPaginationObj({ ...paginationObj, page: page - 1 });
//       } else {
//         setIsDelete(false);
//       }

//       const payload = {
//         page,
//         pageSize: pageSize,
//         status: category,
//         startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
//         endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
//         keyword: searchkey,
//         sortKey: sort.sortKey,
//         sortType: sort.sortType,
//       };

//       const path = apiPath.category;

//       const result = await apiGet(path, payload);
//       const response = result?.data?.results;
//       const resultStatus = result?.data?.success;
//       if (resultStatus) setSelectedItem({});
//       const dragIdResponse = response?.docs?.map((element, index) => {
//         return { ...element, id: `${index}` };
//       });
//       setCategory(dragIdResponse);
//       setPaginationObj({
//         ...paginationObj,
//         page: resultStatus ? response.page : null,
//         pageCount: resultStatus ? response.totalPages : null,
//         perPageItem: resultStatus ? response?.docs.length : null,
//         totalItems: resultStatus ? response.totalDocs : null,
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
//     getAllCategory();
//   }, [filterData, page, sort]);

//   const handleReset = () => {
//     setSearchTerm("");
//     setFilterData({
//       category: "",
//       searchkey: "",
//       startDate: "",
//       endDate: "",
//       isReset: true,
//       isFilter: false,
//     });
//     setPage(1);
//   };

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
//   const statusPage = (e) => {
//     setPage(1);
//     setFilterData({
//       ...filterData,
//       isReset: false,
//       category: e.target.value,
//       isFilter: true,
//     });
//   };
//   useEffect(() => {
//     if (!isInitialized) {
//       setIsInitialized(true);
//     } else if (searchTerm || !filterData?.isReset) {
//       setFilterData({
//         ...filterData,
//         isReset: false,
//         searchkey: debouncedSearchTerm ? debouncedSearchTerm : "",
//         isFilter: debouncedSearchTerm ? true : false,
//       });
//       setPage(1);
//     }
//   }, [debouncedSearchTerm]);

//   useEffect(() => {
//     const timeoutId = setTimeout(() => {
//       setDebouncedSearchTerm(searchTerm.trim());
//     }, 500);
//     return () => {
//       clearTimeout(timeoutId);
//     };
//   }, [searchTerm]);

//   return (
//     <div>
//       <div className="bg-bg  dark:bg-LightBlue">
//         <div className="px-3 py-4">
//           <div className="bg-bg border border-border rounded-lg  ">
//             {/* filter section */}
//             <form className="border-b border-b-[#E3E3E3] 2xl:flex gap-2 px-4 py-3 flex-wrap justify-between">
//               <div className="col-span-2 flex flex-wrap  items-center">
//                 <div className="flex items-center lg:pt-0 pt-3 flex-wrap justify-center mb-2 2xl:mb-0">
//                   <div className="relative flex items-center mb-3">
//                     <OSearch searchTerm={searchTerm} placeholder={t("SEARCH_BY_CATEGORY_NAME")} setSearchTerm={setSearchTerm} />
//                   </div>
//                   <ODateRangePicker handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />
//                   <div className="flex items-center  ml-3 mb-3">
//                     <select
//                       id=""
//                       type="text "
//                       name="category"
//                       className="block p-2 w-full text-sm text-[#A5A5A5] bg-transparent border-2 dark:border-[#fff] rounded-lg border-border  dark:text-[#A5A5A5] "
//                       placeholder=" "
//                       onChange={(e) => statusPage(e)}
//                       value={filterData?.category}
//                     >
//                       <option defaultValue value="">
//                         {t("O_ALL")}
//                       </option>
//                       <option value="active">{t("O_ACTIVE")}</option>
//                       <option value="inactive">{t("O_INACTIVE")}</option>
//                     </select>
//                   </div>
//                   <button title={t("O_RESET")} type="button" onClick={handleReset} className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2  rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2">
//                     <BiReset size={18} /> {t("O_RESET")}
//                   </button>
//                 </div>
//               </div>

//               <div className="lg:pt-0 pt-2">
//                 <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray900 sr-only">
//                   {t("O_SEARCH")}
//                 </label>
//                 <div className="flex">
//                   {(manager?.add || user.permission?.length === 0) && (
//                     <button
//                       title={t("ADD_CATEGORY")}
//                       type="button"
//                       className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2  rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2"
//                       onClick={() => {
//                         setADDShowModal(true);
//                         setType("add");
//                       }}
//                     >
//                       + {t("ADD_CATEGORY")}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </form>
//             <AnimatedComponent>
//               <CategoryTable
//                 country={categories}
//                 getAllCategory={getAllCategory}
//                 page={page}
//                 setSort={setSort}
//                 sort={sort}
//                 setPage={setPage}
//                 setADDShowModal={setADDShowModal}
//                 setSelectedItem={setSelectedItem}
//                 setType={setType}
//                 setCategory={setCategory}
//                 setImageShowModal={setImageShowModal}
//                 manager={manager}
//               />
//             </AnimatedComponent>
//             <AnimatedComponent>
//               {paginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={paginationObj} isDelete={isDelete} page={page} /> : null}
//             </AnimatedComponent>
//           </div>
//         </div>
//       </div>

//       {addShowModal && <CategoryAdd allCountry={getAllCategory} handleCategory={setADDShowModal} selectedItem={selectedItem} setSelectedItem={setSelectedItem} type={type} />}

//       {imageShowModal && <CategoryImageModal selectedItem={selectedItem} setSelectedItem={setSelectedItem} closeImageModal={setImageShowModal} />}
//     </div>
//   );
// }

// export default Category;
// CategoryManager.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import apiPath from "utils/apiPath";
// import CategoryTreeItem from "../category_manager/CategoryTreeItem";
// import CategoryAdd from "./CategoryAdd";
// import useToastContext from "hooks/useToastContext";
// import { useTranslation } from "react-i18next";
// import { apiGet } from "utils/apiFetch";

// const CategoryManager = () => {
//   const { t } = useTranslation();
//   const notification = useToastContext();

//   const [tree, setTree] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // modal state for viewing node's children
//   const [viewingNode, setViewingNode] = useState(null);
//   // open CategoryAdd to add/edit a node (can be top-level create or subcategory create)
//   const [openAddModal, setOpenAddModal] = useState(false);
//   const [modalType, setModalType] = useState("create"); // "create" | "edit"
//   const [selectedItem, setSelectedItem] = useState({});

//   const fetchCategories = async () => {
//     setLoading(true);
//     try {
//       const res = await apiGet(apiPath.getCategory);
//       if (res?.data?.success) {
//         // assume response contains nested children already
//         setTree(res.data.results || []);
//       } else {
//         notification.error(res?.data?.message || t("ERROR_FETCHING"));
//       }
//     } catch (err) {
//       console.error("fetch categories:", err);
//       notification.error(t("ERROR_FETCHING"));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   // open modal to view a node and its children
//   const handleOpenCategoryModal = (node) => {
//     setViewingNode(node);
//   };

//   // open CategoryAdd to create top-level
//   const handleCreateTopLevel = () => {
//     setSelectedItem({});
//     setModalType("create");
//     setOpenAddModal(true);
//   };

//   // open CategoryAdd to create child under parent node
//   const handleCreateChild = (parentNode) => {
//     setSelectedItem({ parentId: parentNode?._id, parentNode });
//     setModalType("create");
//     setOpenAddModal(true);
//   };

//   // open CategoryAdd to edit existing
//   const handleEditNode = (node) => {
//     setSelectedItem(node);
//     setModalType("edit");
//     setOpenAddModal(true);
//   };

//   // handle delete using DELETE endpoint
//   const handleDeleteNode = async (nodeId) => {
//     // if (!confirm(t("CONFIRM_DELETE") || "Are you sure?")) return;
//     try {
//       const res = await axios.delete(`${apiPath.category}/${nodeId}`);
//       if (res?.data?.success) {
//         notification.success(res.data.message || t("DELETED"));
//         fetchCategories();
//       } else {
//         notification.error(res?.data?.message || t("DELETE_FAILED"));
//       }
//     } catch (err) {
//       console.error("delete error", err);
//       notification.error(t("DELETE_FAILED"));
//     }
//   };

//   // callback after add/edit success
//   const handleAfterSave = () => {
//     setOpenAddModal(false);
//     setSelectedItem({});
//     fetchCategories();
//   };

//   return (
//     <div>
//       <div className="flex justify-between p-4 items-center mb-4">
//         <h2 className="text-xl font-semibold">{t("CATEGORIES")}</h2>
//         <div>
//           <button
//             className="bg-btnBg text-text px-4 py-2 rounded"
//             onClick={handleCreateTopLevel}
//           >
//             {t("ADD_CATEGORY")}
//           </button>
//         </div>
//       </div>

//       {loading ? (
//         <div>{t("LOADING")}</div>
//       ) : (
//         <div>
//           {tree.length === 0 ? (
//             <div>{t("NO_CATEGORIES")}</div>
//           ) : (
//             <ul className="space-y-2">
//               {tree.map((node) => (
//                 <CategoryTreeItem
//                   key={node._id}
//                   node={node}
//                   onView={handleOpenCategoryModal}
//                   onAddChild={handleCreateChild}
//                   onEdit={handleEditNode}
//                   onDelete={handleDeleteNode}
//                 />
//               ))}
//             </ul>
//           )}
//         </div>
//       )}

//       {/* Modal to view a node and its children (re-uses CategoryAdd to add/edit nodes) */}
//       {viewingNode && (
//         <div>
//           {/* simple overlay modal — you can replace with your existing modal wrapper */}
//           <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setViewingNode(null)} />
//           <div className="fixed inset-0 flex items-center justify-center z-50">
//             <div className="bg-bg rounded-lg w-full max-w-2xl p-4">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold">{viewingNode.name}</h3>
//                 <button onClick={() => setViewingNode(null)}>×</button>
//               </div>

//               <div className="mb-4">
//                 <button
//                   className="bg-btnBg text-text px-3 py-1 rounded mr-2"
//                   onClick={() => {
//                     setSelectedItem({ parentId: viewingNode._id, parentNode: viewingNode });
//                     setModalType("create");
//                     setOpenAddModal(true);
//                   }}
//                 >
//                   {t("ADD_SUBCATEGORY")}
//                 </button>
//                 <button
//                   className="bg-gray-200 px-3 py-1 rounded"
//                   onClick={() => {
//                     setSelectedItem(viewingNode);
//                     setModalType("edit");
//                     setOpenAddModal(true);
//                   }}
//                 >
//                   {t("EDIT")}
//                 </button>
//               </div>

//               <div>
//                 <h4 className="font-medium mb-2">{t("SUBCATEGORIES")}</h4>
//                 {viewingNode.children && viewingNode.children.length > 0 ? (
//                   <ul className="pl-4">
//                     {viewingNode.children.map((child) => (
//                       <li key={child._id} className="mb-2">
//                         <div className="flex items-center justify-between">
//                           <div>{child.name}</div>
//                           <div className="flex gap-2">
//                             <button
//                               onClick={() => {
//                                 setSelectedItem({ parentId: child._id, parentNode: child });
//                                 setModalType("create");
//                                 setOpenAddModal(true);
//                               }}
//                               className="text-sm bg-blue-100 px-2 py-1 rounded"
//                             >
//                               {t("ADD_CHILD")}
//                             </button>
//                             <button
//                               onClick={() => {
//                                 setSelectedItem(child);
//                                 setModalType("edit");
//                                 setOpenAddModal(true);
//                               }}
//                               className="text-sm bg-gray-100 px-2 py-1 rounded"
//                             >
//                               {t("EDIT")}
//                             </button>
//                           </div>
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <div>{t("NO_SUBCATEGORIES")}</div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* CategoryAdd modal for create/edit */}
//       {openAddModal && (
//         <CategoryAdd
//           allCountry={fetchCategories} // used earlier in your file to refresh list; re-used name
//           handleCategory={(open) => setOpenAddModal(open)}
//           selectedItem={selectedItem._id ? selectedItem : selectedItem}
//           setSelectedItem={setSelectedItem}
//           type={modalType === "edit" ? "edit" : "create"}
//           parentId={selectedItem?.parentId} // pass parentId when creating child
//           onSuccess={handleAfterSave}
//         />
//       )}
//     </div>
//   );
// };

// export default CategoryManager;
import React, { useEffect, useState } from "react";
import apiPath from "utils/apiPath";
import CategoryTreeItem from "../category_manager/CategoryTreeItem";
import CategoryAdd from "./CategoryAdd";
import useToastContext from "hooks/useToastContext";
import { useTranslation } from "react-i18next";
import { apiGet, apiDelete } from "utils/apiFetch";

const CategoryManager = () => {
  const { t } = useTranslation();
  const notification = useToastContext();

  const [tree, setTree] = useState([]);
  const [loading, setLoading] = useState(false);

  const [viewingNode, setViewingNode] = useState(null);
  console.log("viewingmode", viewingNode);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [modalType, setModalType] = useState("create");
  const [selectedItem, setSelectedItem] = useState({});

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await apiGet(apiPath.getCategory);
      if (res?.data?.success) setTree(res.data.results || []);
      else notification.error(res?.data?.message || t("ERROR_FETCHING"));
    } catch (err) {
      console.error("fetch categories:", err);
      notification.error(t("ERROR_FETCHING"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpenCategoryModal = (node) => setViewingNode(node);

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

  const handleEditNode = (node) => {
    setSelectedItem(node);
    setModalType("edit");
    setOpenAddModal(true);
  };

  const handleDeleteNode = async (nodeId) => {
    try {
      const res = await apiDelete(`${apiPath.deleteCategory}/${nodeId}`);
      if (res?.data?.success) {
        notification.success(res.data.message || t("DELETED"));
        fetchCategories();
      } else notification.error(res?.data?.message || t("DELETE_FAILED"));
    } catch (err) {
      console.error("delete error", err);
      notification.error(t("DELETE_FAILED"));
    }
  };

  const handleAfterSave = () => {
    setOpenAddModal(false);
    setSelectedItem({});
    fetchCategories();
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
          allCountry={fetchCategories}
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
