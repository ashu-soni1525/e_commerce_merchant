import ErrorMessage from "../../components/ErrorMessage";
import React, { useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { apiGet, apiPut } from "../../utils/apiFetch";
import pathObj from "../../utils/apiPath";
import useToastContext from "hooks/useToastContext";
import OButton from "components/reusable/OButton";
import { useTranslation } from "react-i18next";
import AuthContext from "context/AuthContext";
import OInputField from "components/reusable/OInputField";
import imageDefault from "../../assets/images/No-image-found.jpg";
import OImage from "components/reusable/OImage";
import Credential from "./Credential";
import FormValidation from "utils/formValidation";
import helpers from "utils/helpers";
import DepositAmount from "./DepositAmount";
import { GrUpdate } from "react-icons/gr";
import { getLinkValidation, inputFieldsLength, iconMapping } from "utils/constants";

const Settings = () => {
  const { logoutUser, user, updatePageName } = useContext(AuthContext);
  const manager = user?.permission?.find((e) => e.manager === "settings") ?? {};
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isDirty, errors },
  } = useForm({
    mode: "onBlur",
    shouldFocusError: true,
    defaultValues: {},
  });
  const [settingChangeLoading, setSettingChangeLoading] = useState(false);
  const formValidation = FormValidation();
  const [pic] = useState(user?.profilePic ?? imageDefault);
  const [viewShowModal, setViewShowModal] = useState(false);
  const [isAmountModal, setIsAmountModal] = useState(false);
  const notification = useToastContext();

  // change setting function start
  const handleSubmitForm = async (data) => {
    try {
      setSettingChangeLoading(true);
      const payload = { ...data, adminEmail: data?.adminEmail?.toLowerCase() };
      const res = await apiPut(pathObj.getSettings, payload);
      if (res.data.success === true) {
        getSettings();
        notification.success(res?.data?.message);
      } else {
        notification.error(res?.data?.message);
      }
    } catch (err) {
      console.error("err:", err);
    } finally {
      setSettingChangeLoading(false);
    }
  };

  const getSettings = async () => {
    try {
      const res = await apiGet(pathObj.getSettings);
      if (res) {
        reset(res?.data?.results);
      }
    } catch (error) {
      console.error("error:", error);

      if (error.response.status === 401 || error.response.status === 409) {
        logoutUser();
      }
    }
  };

  useEffect(() => {
    getSettings();
  }, []);
  // get all setting function end

  useEffect(() => {
    updatePageName(t("SETTINGS"));
  }, []);

  const validationFields = {
    vat: {
      required: { value: true, message: t("PLEASE_ENTER_MINIMUM_WITHDRAWAL_AMOUNT_TO_BANK") },
      validate: (value) => {
        if (value < 0 || value > 100) return t("ENTERED_VALUE_SHOULD");
      },
    },

    payButtonValidity: {
      required: { value: true, message: t("PLEASE_ENTER_MAXIMUM_WITHDRAWAL_AMOUNT_TO_BANK") },
      maxLength: {
        value: 3,
        message: "Please enter number between 0 and 1000 (excluding extreme limits).",
      },
      validate: (value) => {
        if (value < 0) return t("Entered number should be greater than 0.");
      },
    },
    referralAmount: {
      required: { value: true, message: t("PLEASE_ENTER_REFERRAL_AMOUNT") },
      maxLength: { value: 40, message: t("MAX_LIMIT_IS_40_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    signupBonus: {
      required: { value: true, message: t("PLEASE_ENTER_SIGN_UP_BONUS_FOR_LOCAL") },
      maxLength: { value: 40, message: t("MAX_LIMIT_IS_40_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },

    playerCardPlatfromFee: {
      required: { value: true, message: t("PLEASE_ENTER_PLAYER_CARD_PLATFORM_FEE") },
      maxLength: { value: 40, message: t("MAX_LIMIT_IS_40_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },

    stockPlatfromFee: {
      required: { value: true, message: t("PLEASE_ENTER_STOCK_PLATFORM_FEE") },
      pattern: { value: /^\d+$/, message: t("ONLY_DIGITS_ARE_ALLOWED") },
      maxLength: { value: 40, message: t("MAX_LIMIT_IS_40_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    questionTradePlatformKey: {
      required: { value: true, message: t("PLEASE_ENTER_QUESTION_TRADE_FEE") },
      maxLength: { value: 40, message: t("MAX_LIMIT_IS_40_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    numberOfPlayerStocks: {
      required: { value: true, message: t("PLEASE_ENTER_NUMBER_OF_PLAYER_STOCK") },
      maxLength: { value: 40, message: t("MAX_LIMIT_IS_40_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    numberOfPlayerCards: {
      required: { value: true, message: t("PLEASE_ENTER_NUMBER_OF_PLAYER_CARD") },
      maxLength: { value: 40, message: t("MAX_LIMIT_IS_40 CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    penaltyStockPercentage: {
      required: { value: true, message: t("PLEASE_ENTER_PENALTY_OF_STOCK_PERCENTAGE") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    maximumStockPurchase: {
      required: { value: true, message: t("PLEASE_ENTER_MAXIMUM_STOCK_CAN_PURCHASE") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    maximumCardPurchase: {
      required: { value: true, message: t("PLEASE_ENTER_MAXIMUM_CARD_CAN_PURCHASE") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3 CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    tds: {
      required: { value: true, message: t("PLEASE_ENTER_TDS") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    maximumSharesForTrade: {
      required: { value: true, message: t("PLEASE_ENTER_MAXIMUM_SHARE_FOR_TRADE") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3 CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
      valueAsNumber: true,
    },
    minimumSharesForTrade: {
      required: { value: true, message: t("PLEASE_ENTER_MINIMUM_SHARE_FOR_TRADE") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3 CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
      valueAsNumber: true,
      validate: (value) => value < watch("maximumSharesForTrade") || t("MIN_SHARE_FOR_TRADE_MUST_BE_LESS"),
    },

    playerCardT20: {
      required: { value: true, message: t("PLEASE_ENTER_PLAYER_CARD_T20") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    playerCardOdi: {
      required: { value: true, message: t("PLEASE_ENTER_PLAYER_CARD_ODI") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    playerCardTests: {
      required: { value: true, message: t("PLEASE_ENTER_PLAYER_CARD_TEST") },
      maxLength: { value: 3, message: t("MAX_LIMIT_IS_3_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
    pricePerKm: {
      required: { value: false, message: t("PLEASE_ENTER_PRICE_PER_KM") },
      maxLength: { value: 6, message: t("MAX_LIMIT_IS_3_CHARACTERS") },
      min: { value: 1, message: t("MINIMUM_VALUE_MUST_IS_1") },
    },
  };

  return (
    <section className="">
      <div className="sm:px-8 px-4 py-4 ">
        <div className="border  xl:w-full">
          <header className="border-b  py-2 px-4 bg-gray-100 rounded-t-md dark:bg-gray-800 ">
            <div className="font-semibold dark:text-white">{t("SETTINGS")}</div>
          </header>
          <div className="bg-white py-6 px-4  rounded-b-md dark:bg-gray-800 dark:text-white">
            <div className="bg-white rounded-b-md dark:bg-gray-800 dark:text-white mt-4">
              <div className="flex justify-center mb-3">
                <div className="relative w-24 h-24 mb-4 sm:mb-0">
                  <OImage src={pic} fallbackUrl="/images/user.png" className="w-full h-full border rounded-full" alt="" />
                </div>
              </div>

              <main className="flex justify-center items-center flex-wrap grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6"></main>
            </div>

            <div className="relative z-0  mb-6 group mt-4">
              <span className="block text-center p-2 text-sm font-bold bg-gray-100">{t("SUPPLIER_LINK_COMMISSION")}</span>
              <div className="flex flex-wrap  mt-2 justify-center border border-1 border-[#E1DEDE] rounded-md p-4">
                <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
                  <ReusableInputField
                    label={t("ENTER_NO_OF_USERS")}
                    id="supplierLinkCommissionUsers"
                    register={register}
                    errors={errors}
                    manager={manager}
                    validationRules={{
                      required: "Number of users is required.",
                      validate: (value) => {
                        if (value < 0) return t("Entered number should be greater than 0.");
                      },
                    }}
                  />
                </div>
                <div className="w-full md:w-1/2 px-2">
                  <ReusableInputField
                    label={t("ENTER_COMMISSION")}
                    id="supplierLinkCommission"
                    register={register}
                    errors={errors}
                    manager={manager}
                    validationRules={{
                      required: "Commission is required.",
                      validate: (value) => {
                        if (value < 0) return t("Entered number should be greater than 0.");
                      },
                    }}
                  />
                </div>
              </div>
            </div>
            <div className=" p-4 rounded-md">
              <div className="flex gap-4 flex-nowrap overflow-x-auto">
                <ReusableInputField label={t("VAT")} id="vat" register={register} errors={errors} manager={manager} validationRules={validationFields?.vat} />

                <ReusableInputField label={t("PAY_BUTTON_VALIDITY")} id="payButtonValidity" register={register} errors={errors} manager={manager} validationRules={validationFields?.payButtonValidity} maxLength={3} />

                <ReusableInputField type={"email"} label={t("ADMIN_EMAIL_ID")} id="adminEmail" register={register} manager={manager} errors={errors} validationRules={formValidation?.email} />
              </div>
            </div>

            {/* Social Media Links Section */}
            <div className=" p-4 rounded-md">
              <h2 className="text-lg font-semibold mb-4">{t("SOCIAL_MEDIA_LINKS")}</h2>
              <div className="flex gap-4 flex-nowrap overflow-x-auto">
                <ReusableInputField
                  label={t("ADMIN_TWITTER_LINK")}
                  id="twitterLink"
                  register={register}
                  errors={errors}
                  validationRules={getLinkValidation("twitter")}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                  manager={manager}
                />
                <ReusableInputField
                  label={t("ADMIN_INSTAGRAM_LINK")}
                  id="instagramLink"
                  register={register}
                  errors={errors}
                  validationRules={getLinkValidation("instagram")}
                  manager={manager}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                />
                <ReusableInputField
                  label={t("ADMIN_FACEBOOK_LINK")}
                  id="facebookLink"
                  register={register}
                  errors={errors}
                  validationRules={getLinkValidation("facebook")}
                  manager={manager}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                />
              </div>
            </div>
            {/* App Links Section */}
            <div className=" p-4 rounded-md">
              <h2 className="text-lg font-semibold mb-4">{t("APP_LINKS")}</h2>
              <div className="flex gap-4 flex-nowrap overflow-x-auto">
                <ReusableInputField
                  label={t("ADMIN_APPLE_LINK")}
                  id="appleLink"
                  register={register}
                  errors={errors}
                  validationRules={getLinkValidation("apple")}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                  manager={manager}
                />
                <ReusableInputField
                  label={t("ADMIN_GOOGLE_LINK")}
                  id="googleLink"
                  register={register}
                  errors={errors}
                  validationRules={getLinkValidation("google")}
                  manager={manager}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                />
                {/* <ReusableInputField
                  label={t("ADMIN_PRICE_PERKM")}
                  id="priceperkm"
                  register={register}
                  errors={errors}
                  validationRules={getLinkValidation("priceperkm")}
                  manager={manager}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                /> */}
                <ReusableInputField type={"text"} label={t("ADMIN_PRICE_PERKM")}
                  id="pricePerKm" register={register} manager={manager} errors={errors}
                  validationRules={formValidation?.pricePerKm} />

              </div>
            </div>
            {(manager?.add || user?.role === "admin") && (
              <div className="text-center mt-8">
                <OButton
                  disabled={!isDirty}
                  label={
                    <>
                      <GrUpdate size={16} className="mr-2" />
                      {t("O_UPDATE")}
                    </>
                  }
                  type="submit"
                  onClick={handleSubmit(handleSubmitForm)}
                  loading={settingChangeLoading}
                  title={t("O_UPDATE")}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {viewShowModal ? <Credential setViewShowModal={setViewShowModal} email={user?.email} /> : null}
      {helpers.andOperator(isAmountModal, <DepositAmount getSettings={getSettings} setIsAmountModal={setIsAmountModal} />)}
    </section>
  );
};

export default Settings;

const ReusableInputField = ({ label, id, register, errors, validationRules, manager, type, maxLength, labelType, inputIcon }) => (
  <div className="relative z-0 mb-6 w-full group">
    <OInputField
      type={type || "number"}
      wrapperClassName="relative z-0  w-full group"
      maxLength={maxLength}
      labelType={labelType}
      disable={manager?.add === false}
      inputLabel={<>{label}</>}
      id={id}
      register={register(id, validationRules)}
      placeholder=" "
    />
    {inputIcon && <span className="right-[80px] top-[32px] block absolute">{iconMapping[id]}</span>}
    <ErrorMessage message={errors?.[id]?.message} />
  </div>
);
