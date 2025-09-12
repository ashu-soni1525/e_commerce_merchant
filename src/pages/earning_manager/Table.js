import React from "react";
import { useTranslation } from "react-i18next";
import { isEmpty, startCase } from "lodash";
import OEarningTableHead from "components/reusable/OTableHead";
import helpers from "utils/helpers";

const Table = ({ earningList, page, sort, setSort }) => {
  const { t } = useTranslation();

  return (
    <div className="p-3">
      <div className="overflow-x-auto rounded-lg border relative">
        <table className="dark:text-gray-400 w-full text-xs text-left text-[#A5A5A5]">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-3 py-3">
                {t("S.NO")}
              </th>
              <OEarningTableHead sort={sort} name={"TRANSACTION_ID"} fieldName={"transactionID"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"ORDER_ID"} fieldName={"orderId"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"CUSTOMER_NAME"} fieldName={"name"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"TYPE_OF_TRANSACTION"} fieldName={"transactionType"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"TRANSACTION_AMOUNT"} fieldName={"amount"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"DISCOUNT_PRICE"} fieldName={"discountPrice"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"VAT_AMOUNT"} fieldName={"VAT"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"ADMIN_COMMISSION"} fieldName={"adminCommission"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"SUPPLIER_EARNINGS"} fieldName={"supplierEarning"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"TYPE_OF_PAYMENT"} fieldName={"paymentType"} setSort={setSort} />
              <OEarningTableHead sort={sort} name={"O_CREATED_AT"} fieldName={"createdAt"} setSort={setSort} />
            </tr>
          </thead>
          <tbody>
            {earningList?.map((item, i) => (
              <tr key={item?.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                {" "}
                <th scope="row" className="py-2 px-3 border-r font-medium text-gray-900  dark:text-white">
                  {i + 1 + 10 * (page - 1)}
                </th>
                <td className="py-2 px-3 border-r">{item?.transactionID}</td>
                <td className="py-2 px-3 border-r">{item?.orderId || 'N/A'}</td>
                <td className="py-2 px-3 border-r">{startCase(item?.name)}</td>
                <td className="py-2 px-3 border-r">{startCase(item?.type)}</td>
                <td className="py-2 px-3 border-r">{helpers.formattedAmountDynamic(item?.amount, item?.currency)}</td>
                <td className="py-2 px-3 border-r">{helpers.formattedAmountDynamic(item?.discountPrice, item?.currency)}</td>
                <td className="py-2 px-3 border-r">{helpers.formattedAmountDynamic(item?.VAT, item?.currency)}</td>
                <td className="py-2 px-3 border-r">{helpers.formattedAmountDynamic(item?.adminCommission, item?.currency)}</td>
                <td className="py-2 px-3 border-r">{helpers.formattedAmountDynamic(item?.supplierEarning, item?.currency)}</td>
                <td className="py-2 px-3 border-r">{startCase(item?.paymentType)}</td>
                <td className="py-2 px-3 border-r">{helpers.getDateAndTime(item?.createdAt)}</td>
              </tr>
            ))}

            {isEmpty(earningList) ? (
              <tr className="bg-white border-b w-full text-center dark:bg-gray-800 dark:border-gray-700">
                <td className="py-4 px-6" colSpan={12}>
                  {t("O_NO_RECORD_FOUND")}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
