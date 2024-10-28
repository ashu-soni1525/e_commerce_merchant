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
import { inputFieldsLength } from "utils/constants";
import { iconMapping } from "utils/constants";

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

  return (
    <section className="">
      <div className="sm:px-8 px-4 py-4">
        <div className="border xl:w-full">
          <header className="border-b py-2 px-4 bg-gray-100 rounded-t-md dark:bg-gray-800">
            <div className="font-semibold dark:text-white">{t("SETTINGS")}</div>
          </header>

          <div className="bg-white py-6 px-4 rounded-b-md dark:bg-gray-800 dark:text-white">
            <div className="bg-white rounded-b-md dark:bg-gray-800 dark:text-white mt-4">
              <div className="flex justify-center mb-3">
                <div className="relative w-24 h-24 mb-4 sm:mb-0">
                  <OImage src={pic} fallbackUrl="/images/user.png" className="w-full h-full border rounded-full" alt="" />
                </div>
              </div>

              <main className="flex justify-center items-center flex-wrap grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6"></main>
            </div>

            {/* Admin Email ID Section */}
            <div className="p-4 rounded-md mb-6 w-full md:w-1/2">
              <h2 className="text-lg font-semibold mb-4">{t("CONTACT_INFORMATION")}</h2>
              <div className="flex gap-4">
                <ReusableInputField
                  type={"email"}
                  label={t("ADMIN_EMAIL_ID")}
                  id="adminEmail"
                  register={register}
                  manager={manager}
                  errors={errors}
                  validationRules={formValidation?.email}
                  labelType={true}
                  inputIcon={true}
                />
              </div>
            </div>

            {/* Social Media Links Section */}
            <div className=" p-4 rounded-md">
              <h2 className="text-lg font-semibold mb-4">{t("SOCIAL_MEDIA_LINKS")}</h2>
              <div className="flex gap-4 flex-nowrap overflow-x-auto">
                <ReusableInputField
                  label={t("ADMIN_TWITTER_LINK")}
                  id="adminTwitter"
                  register={register}
                  errors={errors}
                  validationRules={formValidation?.linkValidation}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks || 100}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                />
                <ReusableInputField
                  label={t("ADMIN_INSTAGRAM_LINK")}
                  id="adminInstagram"
                  register={register}
                  errors={errors}
                  validationRules={formValidation?.linkValidation}
                  manager={manager}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks || 100}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                />
                <ReusableInputField
                  label={t("ADMIN_LINKDIN_LINK")}
                  id="adminLinkdin"
                  register={register}
                  errors={errors}
                  validationRules={formValidation?.linkValidation}
                  manager={manager}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks || 100}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                />
                <ReusableInputField
                  label={t("ADMIN_FACEBOOK_LINK")}
                  id="adminFacebook"
                  register={register}
                  errors={errors}
                  validationRules={formValidation?.linkValidation}
                  manager={manager}
                  type={"text"}
                  labelType={false}
                  maxLength={inputFieldsLength?.socialMediaLinks || 100}
                  className="flex-1 min-w-[200px]"
                  inputIcon={true}
                />
              </div>
            </div>

            {/* Submit Button Section */}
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
    <div className="relative">
      <OInputField
        type={type || "number"}
        wrapperClassName="relative z-0 w-full group pr-10"
        maxLength={maxLength}
        labelType={labelType}
        disable={manager?.add === false}
        inputLabel={<>{label}</>}
        id={id}
        register={register(id, validationRules)}
        placeholder=" "
      />
      {
        inputIcon && <span className="right-[80px] top-[32px] block absolute">
          {iconMapping[id]}
        </span>
      }

    </div>
    <ErrorMessage message={errors?.[id]?.message} />
  </div>
);
