import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { apiGet } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import Pagination from "../Pagination";
import PageSizeList from "components/PageSizeList";
import dayjs from "dayjs";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import { isEmpty } from "lodash";
import helpers from "utils/helpers";

function UserLog({selectedUser}) {
  const { t } = useTranslation();
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [paginationObj, setPaginationObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });
  const [filterData, setFilterData] = useState({
    startDate: "",
    endDate: "",
    isReset: false,
  });

  const fetchUserLogs = async () => {
    try {
      const { startDate, endDate } = filterData;
      const payload = {
        page,
        pageSize,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
        userId: selectedUser?._id
      };

      const result = await apiGet(apiPath.userLogList, payload);
      const response = result?.data?.results?.docs;
      const resultStatus = result?.data?.success;

      if(resultStatus){
        setLogs(response);
        setPaginationObj({
          ...paginationObj,
          page: resultStatus ? result?.data?.results.page : null,
          pageCount: resultStatus ? result?.data?.results.totalPages : null,
          perPageItem: resultStatus ? response?.length : null,
          totalItems: resultStatus ? result?.data?.results.totalDocs : null,
        });
      }

     
    } catch (error) {
      console.error("Error fetching user logs:", error.message);
    }
  };

  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };

  const handleReset = () => {
    setFilterData({
      startDate: "",
      endDate: "",
      isReset: true,
    });
    setPage(1);
    setPageSize(10);
  };

  const handleDateChange = (start, end) => {
    setPage(1);
    setFilterData({
      ...filterData,
      startDate: start,
      endDate: end,
    });
  };

  const handlePageSizeChange = (e) => {
    setPage(1);
    setPageSize(e.target.value);
  };

  useEffect(() => {
    if(selectedUser?._id){
        fetchUserLogs();
    }
  }, [filterData, page, pageSize, selectedUser]);
  return (
    <div className="bg-[#F9F9F9] dark:bg-slate-900 p-4">
      <div className="bg-white border border-[#E9EDF9] rounded-lg dark:bg-gray-800">
        <form className="border-b border-b-[#E3E3E3] px-4 py-3">
          <div className="flex items-center gap-4">
            <ODateRangePicker
              handleDateChange={handleDateChange}
              isReset={filterData.isReset}
              setIsReset={setFilterData}
            />
            <button
              type="button"
              onClick={handleReset}
              className="bg-gradientTo text-sm px-8 py-2 rounded-lg text-white hover:bg-DarkBlue"
            >
              {t("O_RESET")}
            </button>
          </div>
        </form>

        <div className="p-3">
          <div className="overflow-x-auto relative rounded-lg border">
            <table className="w-full text-xs text-left text-[#A5A5A5] dark:text-gray-400">
              <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th className="px-5 py-3">#</th>
                  <th className="px-5 py-3">{t("USER_NAME")}</th>
                  <th className="px-5 py-3">{t("LOGIN_TIME")}</th>
                  <th className="px-5 py-3">{t("LOGOUT_TIME")}</th>
                  <th className="px-5 py-3">{t("createdAt")}</th>
                </tr>
              </thead>
              <tbody>
                {logs?.map((log, index) => (
                  <tr
                    key={log._id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
                  >
                    <td className="px-5 py-3">{index + 1 + pageSize * (page - 1)}</td>
                    <td className="px-5 py-3">{log.fullName || "N/A"}</td>
                    <td className="px-5 py-3">{helpers?.getDateAndTime(log.loginTime)}</td>
                    <td className="px-5 py-3">{helpers?.getDateAndTime(log.logoutTime)}</td>
                    <td className="px-5 py-3">{helpers?.getDateAndTime(log.createdAt)}</td>
                  </tr>
                ))}
                {isEmpty(logs) && (
                  <tr>
                    <td colSpan={4} className="text-center py-4">
                      {t("O_NO_RECORD_FOUND")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-between p-4">
          <PageSizeList dynamicPage={handlePageSizeChange} pageSize={pageSize} />
          {paginationObj?.totalItems !== 0 && (
            <Pagination
              handlePageClick={handlePageClick}
              options={paginationObj}
              page={page}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default UserLog;