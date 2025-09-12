import React from "react";
import { useTranslation } from "react-i18next";
import PropTypes from "prop-types";

function UserDetailTabs({ tab, setTab }) {
  const { t } = useTranslation();

  const tabs = [
    { key: "view", label: "PERSONAL_DETAILS" },
    { key: "changePassword", label: "CHANGE_PASSWORD" },
    { key: "transaction", label: "TRANSACTION_HISTORY" },
    // { key: "casinoTransaction", label: "CASINO_TRANSACTION" },
    // { key: "deposit", label: "DEPOSIT_REQUEST" },
    // { key: "withdraw", label: "WITHDRAW_REQUEST" },
    // { key: "userActivity", label: "ACTIVITY" },
    // { key: "userKyc", label: "USER_KYC" },
    // { key: "userReferred", label: "REFERRED_USER" },
  ];

  const renderTabButton = (key, label) => (
    <button
      key={key}
      type="button"
      className={`pr-6 border border-1 border-[#000] text-sm px-8 ml-3 mb-3 py-2 rounded-lg items-center text-black sm:w-auto w-1/2 ${
        tab === key && "bg-orange-500 text-white"
      }`}
      onClick={() => setTab(key)}
    >
      {t(label)}
    </button>
  );

  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-slate-900">
        <div className="px-3 py-4 pb-0">
          <div className="flex justify-start items-center w-100">
            {tabs.map(({ key, label }) => renderTabButton(key, label))}
          </div>
        </div>
      </div>
    </div>
  );
}

UserDetailTabs.propTypes = {
  tab: PropTypes.string.isRequired,
  setTab: PropTypes.func.isRequired,
};

export default UserDetailTabs;
