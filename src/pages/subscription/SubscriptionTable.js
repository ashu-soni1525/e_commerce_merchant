import React, { useContext, useEffect } from "react";
import { RiEmotionUnhappyLine } from "react-icons/ri";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import { isEmpty, startCase } from "lodash";
import { useNavigate } from "react-router-dom";
import helpers from "../../utils/helpers";

import { v4 as uuidv4 } from 'uuid';

import OTableData from "components/reusable/OTableData";
import OSubadminTableHead from "../../components/reusable/OTableHead";
import TableRowIndex from "components/reusable/TableRowIndex";
import StatusToggle from "components/reusable/StatusButton";
import ActionButtons from "components/reusable/actionButton";

const SubscriptionTable = ({ listData, page, sort, setSort, manager, handelStatusChange, pageSize }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, updatePageName } = useContext(AuthContext);

  useEffect(() => {
    updatePageName(t("SUB_ADMIN_MANAGERS"));
  }, []);


  const navigatTo = (item, type) => {
    const url = type === "edit" ? "/subscription-manager/edit" : "/subscription-manager/view";
    navigate(url, {
      state: { item, type }
    });
  }


  return (
    <div className="p-3">
      <div className="overflow-x-auto relative rounded-lg border">
        <table className="w-full text-xs text-left text-[#A5A5A5] dark:text-gray-400 ">
          <thead className="text-xs text-gray-900 border border-[#E1E6EE] bg-[#E1E6EE] dark:bg-gray-700 dark:text-gray-400 dark:border-[#ffffff38]">
            <tr>

              <th scope="col" className="py-3 px-6">{t("S.NO")}</th>
              <OSubadminTableHead sort={sort} fieldName="subscriptionId" setSort={setSort} name="O_ID" />
              <OSubadminTableHead name="NAME" fieldName="name" sort={sort} setSort={setSort} />
              <OSubadminTableHead name="DESCRIPTION" sort={sort} setSort={setSort} fieldName="description" />
              <OSubadminTableHead name="PRICE" sort={sort} setSort={setSort} fieldName="price" />
              <OSubadminTableHead name="DURATION" sort={sort} setSort={setSort} fieldName="duration" />
              <OSubadminTableHead name="MONTHS" sort={sort} setSort={setSort} fieldName="months" />
              <OSubadminTableHead name="O_CREATED_AT" sort={sort} setSort={setSort} fieldName="createdAt" />
              {(manager?.add || manager?.edit || user?.role === "admin") && <th className="py-3 px-6 text-center"> {t("O_STATUS")}</th>}
              <th scope="col" className="py-3 px-6 text-center">{t("O_ACTION")}</th>

            </tr>
          </thead>
          <tbody>
            {listData?.map((item, i) => {

              return (
                <tr key={uuidv4()} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">

                  <TableRowIndex index={i} pageSize={pageSize} page={page} />

                  <OTableData className={`py-2 px-4 border-r dark:border-[#ffffff38] text-slate-900 font-bold`} data={startCase(item?.subscriptionId)} type="text" />

                  <OTableData className={`py-2 px-4 border-r dark:border-[#ffffff38] text-slate-900 font-bold`} data={startCase(item?.name)} type="text" />

                  <OTableData className={`py-2 px-4 border-r dark:border-[#ffffff38] text-slate-900 `} data={item?.description} type="text" />

                  <OTableData className={`py-2 px-4 border-r dark:border-[#ffffff38] text-slate-900 `} data={"$" + helpers.currencyFormat(item?.price)} type="text" />

                  <OTableData className={`py-2 px-4 border-r dark:border-[#ffffff38] text-slate-900 `} data={startCase(item?.duration)} type="text" />

                  <OTableData className={`py-2 px-4 border-r dark:border-[#ffffff38] text-slate-900 `} data={item?.months} type="text" />

                  <OTableData className={`py-2 px-4 border-r dark:border-[#ffffff38] text-slate-900 `} data={helpers.getDateAndTime(item?.createdAt)} type="text" />

                  <StatusToggle manager={manager} user={user} item={item} handleStatusChange={handelStatusChange} />

                  <ActionButtons manager={manager} user={user} item={item} navigatTo={navigatTo} />;
                </tr>
              )

            }
            )}
            {isEmpty(listData) ? (
              <tr className="bg-white border-b w-full text-center dark:bg-gray-800 dark:border-gray-700">
                <td className="py-4 px-6" colSpan={9}>
                  <span className="flex items-center justify-center gap-2">
                    {t("O_NO_RECORD_FOUND")}
                    <RiEmotionUnhappyLine className="text-gray-400 dark:text-gray-300 text-2xl" />
                  </span>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubscriptionTable;
