import React, { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { isEmpty, startCase } from 'lodash'
import OTableHead from 'components/reusable/OTableHead'
import { apiGet } from 'utils/apiFetch'
import apiPath from 'utils/apiPath'
import { useParams } from 'react-router-dom'
import helpers from 'utils/helpers'
import { v4 as uuidV4 } from 'uuid'

const UserTransactionTable = ({ page, pageSize, sort, setSort, setPage ,filterData ,paginationObj ,setPaginationObj}) => {
  const { t } = useTranslation()
  const [transactionsData, setTransactionsData] = useState([]);
  const userId = useParams()


  const getAllTransactions = async (data) => {
    try {
      const { status, requestStatus, startDate, endDate, searchkey, isFilter } = filterData;
      console.log(status, requestStatus, startDate, endDate, searchkey, isFilter)

      if ((data?.deletePage && transactionsData?.length >= 1) || (isFilter && transactionsData && data?.statusChange && transactionsData?.length >= 1)) {
        setPage(page - 1);
        setPaginationObj({ ...paginationObj, page: page - 1 });
      }

      const payload = {
        page,
        pageSize: pageSize,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        status: status || requestStatus,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
        sortType: sort.sortType,
        sortKey: sort.sortKey,
        userId : userId?.id,
        keyword: searchkey
      };

      const path = apiPath.transactionList
      const result = await apiGet(path, payload);
      const response = result?.data?.results;
      console.log(response ,'response')
      const resultStatus = result?.data?.success;
      if (resultStatus);
      const dragIdResponse = response?.docs?.map((element, index) => {
        return { ...element, id: `${index}` };
      });

      setTransactionsData(dragIdResponse);
      setPaginationObj({
        ...paginationObj,
        perPageItem: resultStatus ? response?.docs.length : null,
        pageCount: resultStatus ? response.totalPages : null,
        page: resultStatus ? response.page : null,
        totalItems: resultStatus ? response.totalDocs : null,
      });
    } catch (error) {
      console.error("error in get all wallet list==>>>>", error.message);
    }
  };

  useEffect(() => {
    getAllTransactions();
  }, [filterData ,sort,page]);

  console.log(transactionsData ,'transactionsDatarrrr')

  return (
    <div className="p-3">
      <div className="overflow-x-auto relative rounded-lg border">
        <table className="w-full text-xs text-left text-[#A5A5A5] dark:text-gray-400 ">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400 dark:border-[#ffffff38]">
            <tr>
              <th className="px-5 py-3 " scope="col">
                #
              </th>
              <th className="px-5 py-3 " scope="col">
                {t("FIRST_NAME")}
              </th>
              <th className="px-5 py-3 " scope="col">
                {t("TRANSACTION_TYPE")}
              </th>
              <th className="px-5 py-3 " scope="col">
                {t("TRANSACTION_ID")}
              </th>
              <th className="px-5 py-3 " scope="col">
                {t("TRANSACTION_AMOUNT")}
              </th>
              <th scope="col" className="py-3 px-5 text-center">
                {t("O_CREATED_AT")}
              </th>
            </tr>
          </thead>
          <tbody>
            {transactionsData?.map((item, i) => (
              <tr
                key={uuidV4()}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
              >
                <th
                  scope="row"
                  className="py-2 px-4 border-r dark:border-[#ffffff38] font-medium text-gray-900  dark:text-white"
                >
                  {i + 1 + pageSize * (page - 1)}
                </th>
                <td className="py-2 px-4 border-r dark:border-[#ffffff38]">
                  {startCase(item?.name) || "N/A"}
                </td>
                <td className="py-2 px-4 border-r dark:border-[#ffffff38]">
                  {item?.transactionType || "N/A"}
                </td>
                <td className="py-2 px-4 border-r dark:border-[#ffffff38]">
                  {item?.transactionID || "N/A"}
                </td>
                <td
                  className="py-2 px-4 border-r dark:border-[#ffffff38]"
                >
                  {helpers.formattedAmount(item?.amount)}
                </td>

                <td className="py-2 px-4 border-r dark:border-[#ffffff38] text-center">
                  {helpers.getDateAndTime(item?.createdAt)}
                </td>
              </tr>
            ))}
            {isEmpty(transactionsData) ? (
              <tr className="bg-white border-b w-full text-center dark:bg-gray-800 dark:border-gray-700">
                <td className="py-4 px-6" colSpan={6}>
                  {t("O_NO_RECORD_FOUND")}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UserTransactionTable
