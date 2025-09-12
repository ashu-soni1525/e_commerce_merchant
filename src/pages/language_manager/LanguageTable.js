import React, { useContext, useEffect, useState } from "react";
import { apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import { isEmpty } from "lodash";
import helpers from "../../utils/helpers";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import movePng from "../../assets/images/move.png";

const LanguageTable = ({ language, getAllLangauge, page, setADDShowModal, setSelectedItem, setType, manager, setLanguage }) => {
  const { t } = useTranslation();
  const notification = useToastContext();

  const { user } = useContext(AuthContext);

  const sequenceSort = async (payload) => {
    const sequence = payload?.map((element) => {
      return {
        _id: element._id,
        title: element?.title,
        sequence: element?.sequence,
      };
    });

    try {
      const reOrderResult = await apiPut(apiPath.reOrderLanguage, {
        sequence: sequence,
      });
      if (reOrderResult?.data?.success) {
        notification.success(reOrderResult?.data?.message);
        getAllLangauge();
      }
    } catch (error) {
      console.error("error in get all language list==>>>>", error.message);
    }
  };

  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
      };
      const path = `${apiPath.languageStatus}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result.data.message);
        getAllLangauge({ statusChange: 1 });
      }
    } catch (error) {
      console.error("error in get all language list==>>>>", error.message);
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const updatedItems = [...language];
    const [movedItem] = updatedItems.splice(result.source.index, 1);
    updatedItems.splice(result.destination.index, 0, movedItem);
    const updatedSequence = updatedItems.map((element, index) => {
      return { ...element, sequence: index + 1 };
    });
    sequenceSort(updatedSequence);
    setLanguage(updatedSequence);
  };
  const [firstId, setFirstId] = useState();
  useEffect(() => {
    if (language?.length > 0) {
      setFirstId(language[0]?.id);
    }
  }, [language]);
  //comment
  return (
    <div className="p-3">
      <div className="overflow-x-auto relative border rounded-lg">
        <DragDropContext onDragEnd={onDragEnd}>
          <table className="dark:text-gray-400 w-full text-left text-xs text-[#A5A5A5]">
            <thead className="text-xs  border border-[#E1E6EE] dark:bg-gray-700 text-gray-900 dark:text-gray-400 bg-[#E1E6EE] ">
              <tr>
                <th scope="col" className="py-3 px-6 text-center">
                  {t("DRAG_ROW")}
                </th>
                <th scope="col" className="py-3 px-6">
                  {t("S.NO")}
                </th>
                <th scope="col" className="py-3 px-6 ">
                  {t("TITLE")}
                </th>
                <th scope="col" className="py-3 px-6 ">
                  {t("CODE")}
                </th>
                <th scope="col" className="text-center py-3 px-6 ">
                  {t("O_STATUS")}
                </th>
                <th scope="col" className="py-3 text-center px-6 ">
                  {t("O_ACTION")}
                </th>
              </tr>
            </thead>
            <Droppable droppableId={firstId}>
              {(provided) => (
                <tbody ref={provided?.innerRef} {...provided?.droppableProps}>
                  {language?.map((item, i) => (
                    <Draggable key={item?.id} draggableId={item?.id} index={i}>
                      {(provides) => (
                        <tr key={item?.id} className="bg-white dark:border-gray-700 border-b dark:bg-gray-800" ref={provides?.innerRef} {...provides?.draggableProps} {...provides?.dragHandleProps}>
                          <td className="py-4 px-6 border-r h-4 w-4">
                            <img src={movePng} alt="" style={{ height: "20px" }} />
                          </td>
                          <th scope="row" className="border-r font-medium py-2 px-4 text-gray-900  dark:text-white">
                            {i + 1 + 10 * (page - 1)}
                          </th>
                          <td className="py-2 px-3 border-r">
                            <div className="items-center flex">
                              <strong className="text-black">{helpers?.ternaryCondition(item?.title, item?.title, "N/A")}</strong>
                            </div>
                          </td>
                          <td className="py-2 border-r px-3">
                            <div className="flex items-center">
                              {helpers?.ternaryCondition(item?.code, item?.code, "N/A")}
                            </div>
                          </td>
                          <td className="py-2 px-4 border-r text-center">
                            <label
                              className={`inline-flex relative cursor-pointer items-center ${helpers.ternaryCondition(helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0), "opacity-50 cursor-not-allowed", "")}`}
                              title={`${helpers.ternaryCondition(item?.status === "active", "Active", "Inactive")}`}
                            >
                              <input
                                type="checkbox"
                                disabled={!isEmpty(manager) ? !manager?.add : !user?.permission?.length == 0}
                                className="sr-only peer"
                                onChange={(e) =>
                                  helpers.alertFunction(
                                    `Are you sure you want to ${e.target.checked ? "active" : "inactive"} "${item.title}"?`,
                                    item,
                                    handelStatusChange,
                                    null
                                    // !e.target.checked &&
                                    //   "Note: This will also inactive all subcategories associated with this category, and they will not be shown in dropdown lists for corresponding add/edit scenarios for sub-categories and products."
                                  )
                                }
                                checked={item?.status === "active"}
                              />
                              <div
                                className={`w-10 h-5 bg-gray-200  peer peer-focus:ring-0  dark:peer-focus:ring-blue-800 peer-focus:ring-blue-300 rounded-full dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-gradientTo ${helpers.ternaryCondition(helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0), "bg-gray-300 dark:bg-gray-600", "")
                                  }`}
                              />
                            </label>
                          </td>
                          <td className="py-2 border-l px-4">
                            <div className="">
                              <ul className="justify-center flex">
                                {(manager?.add || user.permission?.length === 0) && (
                                  <li
                                    onClick={() => {
                                      setType("edit");
                                      setSelectedItem(item);
                                      setADDShowModal(true);
                                    }}
                                    className="py-2 px-4 dark:hover:bg-transparent "
                                  >
                                    <a>
                                      {" "}
                                      <AiFillEdit className="text-slate-600 w-5 h-5 cursor-pointer " />
                                    </a>
                                  </li>
                                )}
                                {(manager?.view || user.permission?.length === 0) && (
                                  <li
                                    onClick={() => {
                                      setSelectedItem(item);
                                      setType("view");
                                      setADDShowModal(true);
                                    }}
                                    className="px-4 py-2 hover:bg-white hover:text-LightBlue dark:hover:bg-transparent"
                                  >
                                    <a>
                                      {" "}
                                      <AiFillEye className="text-slate-600 w-5 h-5  cursor-pointer" />
                                    </a>
                                  </li>
                                )}
                              </ul>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Draggable>
                  ))}
                  {isEmpty(language) ? (
                    <tr className="bg-whitedark:bg-gray-800 text-center border-b w-full  dark:border-gray-700">
                      <td colSpan={12} className="py-4 px-6">
                        {t("O_NO_RECORD_FOUND")}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              )}
            </Droppable>
          </table>
        </DragDropContext>
      </div>
    </div>
  );
};

export default LanguageTable;
