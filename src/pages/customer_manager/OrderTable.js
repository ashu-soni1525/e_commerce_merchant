import React from "react";
import { useTranslation } from "react-i18next";
import { isEmpty, startCase } from "lodash"; 
import OWalletTableHead from "../../components/reusable/OTableHead";

const OrderTable = ({ offerUsers, page, sort, setSort, pageSize }) => {
  const { t } = useTranslation();
  // change status of offer function start

  const getOfferUserValue = (details, detailsClass) => {
    return <td className={`py-2 px-4 border-r dark:border-[#ffffff38] ${detailsClass || ""}`}>{details || "N/A"}</td>;
  };

  return (
    <div className="p-3">
      <div className="overflow-x-auto relative rounded-lg border">
        <table className="w-full text-xs text-left text-[#A5A5A5] dark:text-gray-400 ">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400 dark:border-[#ffffff38]">
            <tr>
              <th scope="col" className="py-3 px-3">
                {t("S.NO")}
              </th>
              <th scope="col" className="py-3 px-3">
                {t("PRODUCT_IMAGE")}
              </th>
              <OWalletTableHead sort={sort} setSort={setSort} name="PRODUCT_NAME" fieldName="userId" />
              <OWalletTableHead sort={sort} setSort={setSort} name="PRODUCT_CATEGORY" fieldName="fullName" />
              <OWalletTableHead sort={sort} setSort={setSort} name="PRODUCT_SUB_CATEGORY" fieldName="userName" />
              <OWalletTableHead sort={sort} setSort={setSort} name="PRICE_PER_UNIT" fieldName="mobile" />
              <OWalletTableHead sort={sort} setSort={setSort} name="ORDERED_QUANTITY" fieldName="code" />
              <OWalletTableHead sort={sort} setSort={setSort} name="TOTAL_MRP" fieldName="createdAt" />
              <OWalletTableHead sort={sort} setSort={setSort} name="DISCOUNT_ON_MRP" fieldName="transactionAmount" />
              <OWalletTableHead sort={sort} setSort={setSort} name="VAT" fieldName="cashbackAmount" />
              <OWalletTableHead sort={sort} setSort={setSort} name="TOTAL_AMOUNT" fieldName="cashbackAmount" />
              <th scope="col" className="py-3 px-6">
                {t("O_STATUS")}
              </th>
            </tr>
          </thead>
          <tbody>
            {offerUsers?.map((item, i) => (
              <tr key={i} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" className="py-2 px-4 border-r dark:border-[#ffffff38] font-medium text-gray-900  dark:text-white">
                  {i + 1 + pageSize * (page - 1)}
                </th>
                <td className={`py-2 px-4 border-r dark:border-[#ffffff38]`}><img className="h-20 w-20 border rounded-full" src={item?.productDetails?.image} alt="user" /></td>
                {getOfferUserValue(item?.productDetails?.name)}
                {getOfferUserValue(startCase(item?.productDetails?.category) || "N/A")}
                {getOfferUserValue(item?.productDetails?.subCategory || "N/A")}
                {getOfferUserValue(item?.pricePerUnit || "N/A")}
                {getOfferUserValue(item?.quantity || "N/A", "font-bold")}
                {getOfferUserValue(item?.totalMRP || "N/A")}
                {getOfferUserValue(item?.discountOnMRP || "N/A")}
                {getOfferUserValue(item?.vat || "N/A")}
                {getOfferUserValue(item?.totalAmount || "N/A")}
                {getOfferUserValue(item?.status || "N/A", "font-bold")} 
              </tr>
            ))}
            {isEmpty(offerUsers) ? (
              <tr className="bg-white border-b w-full text-center dark:bg-gray-800 dark:border-gray-700">
                <td className="py-4 px-6" colSpan={9}>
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

export default OrderTable;
