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

const CountryTable = ({ country, getAllCountry, page, setImageShowModal, setADDShowModal, setSelectedItem, setType, manager, setCountry }) => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const notification = useToastContext();
  const [firstId, setFirstId] = useState();

  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
      };
      const path = `${apiPath.countryStatus}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result.data.message);
        getAllCountry({ statusChange: 1 });
      }
    } catch (error1) {
      console.error("error in get all country list==>>>>", error1.message);
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const updatedItems = [...country];
    const [movedItem] = updatedItems.splice(result.source.index, 1);
    updatedItems.splice(result.destination.index, 0, movedItem);
    const updatedSequence = updatedItems.map((element, index) => {
      return { ...element, sequence: index + 1 };
    });
    sequenceSort(updatedSequence);
    setCountry(updatedSequence);
  };
  const sequenceSort = async (payload) => {
    const sequence = payload?.map((element) => {
      return {
        _id: element._id,
        sequence: element?.sequence,
        title: element?.title,
      };
    });

    try {
      const reOrderResult = await apiPut(apiPath.reOrderCountry, {
        sequence: sequence,
      });
      if (reOrderResult?.data?.success) {
        getAllCountry();
        notification.success(reOrderResult?.data?.message);
      }
    } catch (error1) {
      console.error("error in get all country list==>>>>", error1.message);
    }
  };


  useEffect(() => {
    if (country?.length > 0) {
      setFirstId(country[0]?.id);
    }
  }, [country]);

  console.log(country)

  return (
    <div className="p-3">
      <div className="overflow-x-auto border relative rounded-lg">
        <DragDropContext onDragEnd={onDragEnd}>
          <table className="dark:text-gray-400 w-full text-xs  text-[#A5A5A5] text-left ">
            <thead className="text-xs text-gray-900 border  bg-[#E1E6EE] dark:bg-gray-700 border-[#E1E6EE] dark:text-gray-400">
              <tr>
                <th scope="col" className="py-3 px-6 text-center">
                  {t("DRAG_ROW")}
                </th>
                <th scope="col" className="px-6 py-3">
                  {t("S.NO")}
                </th>
                <th scope="col" className="py-3 px-6 ">
                  {t("COUNTRY_IMAGE")}
                </th>
                <th scope="col" className=" py-3 px-6 text-center">
                  {t("O_STATUS")}
                </th>
                <th scope="col" className="py-3 px-6 text-center">
                  {t("O_ACTION")}
                </th>
              </tr>
            </thead>
            <Droppable droppableId={firstId}>
              {(provided) => (
                <tbody ref={provided?.innerRef} {...provided?.droppableProps}>
                  {country?.map((item, i) => (
                    <Draggable key={item?.id} draggableId={item?.id} index={i}>
                      {(provides) => (
                        <tr key={item?.id} className="dark:bg-gray-800 bg-white border-b dark:border-gray-700" ref={provides?.innerRef} {...provides?.draggableProps} {...provides?.dragHandleProps}>
                          <td className="py-4 px-6 border-r h-4 w-4">
                            <img src={movePng} alt="" style={{ height: "20px" }} />
                          </td>
                          <th scope="row" className="py-2 font-medium px-4 border-r text-gray-900  dark:text-white">
                            {i + 1 + 10 * (page - 1)}
                          </th>
                          <td className="py-2 px-3 border-r">
                            <div className="flex items-center justify-center">
                              <figure className="border rounded-lg w-[70px] h-[70px] overflow-hidden mr-3">
                                <img
                                  src={item?.file || "/images/user.png"}
                                  width={20}
                                  height={20}
                                  alt="category"
                                  className="aspect-square object-cover w-full h-full rounded-md"
                                  onClick={() => {
                                    setImageShowModal(true);
                                    setSelectedItem(item);
                                  }}
                                />
                              </figure>
                              <figcaption className="w-[calc(100%-82px)]">
                                <strong className="text-black">{helpers?.ternaryCondition(item?.name, item?.name, "N/A")}</strong>
                              </figcaption>
                            </div>
                          </td>
                          <td className="px-4 border-r py-2 text-center">
                            <label
                              className={`cursor-pointer inline-flex relative  items-center  ${helpers.ternaryCondition(helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0), "opacity-50 cursor-not-allowed", "")}`}
                              title={`${helpers.ternaryCondition(item?.status === "active", "Active", "Inactive")}`}
                            >
                              <input
                                type="checkbox"
                                className="sr-only peer"
                                disabled={!isEmpty(manager) ? !manager?.add : !user?.permission?.length == 0}
                                onChange={(e) =>
                                  helpers.alertFunction(
                                    `Are you sure you want to ${e.target.checked ? "active" : "inactive"} "${item.name}"?`,
                                    item,
                                    handelStatusChange,
                                    null,
                                    !e.target.checked &&
                                      "Note: This will also inactive all subcategories associated with this category, and they will not be shown in dropdown lists for corresponding add/edit scenarios for sub-categories and products."
                                  )
                                }
                                checked={item?.status === "active"}
                              />
                              <div
                                className={`w-10 h-5 peer peer-focus:ring-0 bg-gray-200 dark:peer-focus:ring-blue-800 rounded-full peer-focus:ring-blue-300  dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-gradientTo ${
                                  helpers.ternaryCondition(helpers.ternaryCondition(!isEmpty(manager), !manager?.add, !user?.permission?.length == 0), "bg-gray-300 dark:bg-gray-600", "")
                                }`}
                              />
                            </label>
                          </td>
                          <td className="py-2 border-l px-4">
                            <div className="">
                              <ul className="flex justify-center">
                                {(manager?.add || user.permission?.length === 0) && (
                                  <li
                                    onClick={() => {
                                      setSelectedItem(item);
                                      setADDShowModal(true);
                                      setType("edit");
                                    }}
                                    className="py-2 px-4 dark:hover:bg-transparent "
                                  >
                                    <a>
                                      {" "}
                                      <AiFillEdit className=" text-slate-600 h-5 w-5 cursor-pointer " />
                                    </a>
                                  </li>
                                )}
                                {(manager?.view || user.permission?.length === 0) && (
                                  <li
                                    onClick={() => {
                                      setSelectedItem(item);
                                      setADDShowModal(true);
                                      setType("view");
                                    }}
                                    className="px-4 py-2 dark:hover:bg-transparent hover:bg-white hover:text-LightBlue"
                                  >
                                    <a>
                                      {" "}
                                      <AiFillEye className="text-slate-600 w-5 h-5 cursor-pointer" />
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
                  {isEmpty(country) ? (
                    <tr className="dark:border-gray-700 bg-whitedark:bg-gray-800 text-center border-b w-full ">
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

export default CountryTable;
