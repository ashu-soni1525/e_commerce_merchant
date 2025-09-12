import { isEmpty, startCase } from "lodash";
import { useTranslation } from "react-i18next";
import helpers from "utils/helpers";
import ONotificationTableHead from "../../components/reusable/OTableHead";
import { AiFillEye } from "react-icons/ai";
import NotificationAdd from "./NotificationAdd";
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

const NotificationTable = ({ notifications, paginationObj, sort, setSort, pageSize, getAllNotifications }) => {
  const { t } = useTranslation();
  const [viewModal, setViewModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});
  return (
    <div className="p-3">
      <div className="overflow-x-auto relative rounded-lg border">
        <table className="w-full text-xs text-left text-[#A5A5A5] dark:text-gray-400 ">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="py-3 px-6">
                {t("S.NO")}
              </th>
              <ONotificationTableHead sort={sort} setSort={setSort} name="O_TITLE" fieldName="title" classTd={"justify-center"} />
              <ONotificationTableHead sort={sort} setSort={setSort} name="O_CREATED_AT" fieldName="createdAt" classTd={"justify-center"} />
              <ONotificationTableHead sort={sort} setSort={setSort} name="O_MESSAGE" fieldName="description" classTd={"justify-center"} />
              <ONotificationTableHead sort={sort} setSort={setSort} name="TYPE" fieldName="userData.firstName" classTd={"justify-center"} />
              {/* <ONotificationTableHead name="O_ACTION" fieldName="userData.firstName" classTd={"justify-center"} /> */}
              <th className="py-3 px-6 text-center"> {t("O_ACTION")}</th>
            </tr>
          </thead>
          <tbody>
            {notifications?.map((item, i) => (
              <tr key={uuidv4()} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" className="py-4 px-6 border-r font-medium text-gray-900  dark:text-white">
                  {i + 1 + pageSize * (paginationObj?.page - 1)}
                </th>
                <td className="py-2 px-6 border-r text-center">{startCase(item?.title) || "N/A"}</td>
                <td className="py-2 px-6 border-r text-center">{helpers.getDateAndTime(item?.createdAt)}</td>
                <td className="py-2 px-6 border-r text-center">{startCase(item?.description) || "N/A"}</td>
                <td className="py-2 px-6 border-r w-60 text-center">
                  {helpers.ternaryCondition(item?.sendTo == "all", "All Users", startCase(item?.sendTo)) || "N/A"}{" "}
                  {item?.sendTo !== "all" && !isEmpty(item?.userData) && <span className="font-bold text-slate-600">{"("+startCase(item?.userData?.firstName || "N/A") + " " + startCase(item?.userData?.lastName)+")"+ ` (${item?.userData?.userType})` || ""}</span>}
                </td>
                <td className="py-2 px-4 border-l">
                  <div className="">
                    <ul className="flex justify-center">
                      <li
                        onClick={() => {
                          setViewModal(true);
                          setSelectedItem(item);
                        }}
                        className="px-2 py-2 hover:text-gradientTo"
                      >
                        <a title={t("O_VIEW")}>
                          <AiFillEye className="cursor-pointer w-5 h-5 text-slate-600" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
            {isEmpty(notifications) && (
              <tr className="bg-white text-center border-b dark:bg-gray-800 dark:border-gray-700">
                <td className="py-4 px-6 border-r" colSpan={6}>
                  {t("O_NO_RECORD_FOUND")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {viewModal && <NotificationAdd getAllNotifications={getAllNotifications} handleCategory={() => setViewModal(!viewModal)} type={"view"} item={selectedItem} />}
    </div>
  );
};

export default NotificationTable;
