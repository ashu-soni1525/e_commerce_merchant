import React, { useState, useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import OButton from "components/reusable/OButton";
import { validationRules } from "utils/constants";
import { useTranslation } from "react-i18next";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { preventMaxInput } from "utils/validations";
import OInputPasswordField from "components/reusable/OInputField";
import { isEmpty } from "lodash";
import useToastContext from "hooks/useToastContext";
import AuthContext from "context/AuthContext";
import { apiPut } from "utils/apiFetch";
import pathObj from "utils/apiPath";
import { useParams } from "react-router-dom";

const ChangePassword = ({ state }) => {
  const { t } = useTranslation();
  const {
    register,
    watch,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, isDirty },
  } = useForm({ mode: "onChange", shouldFocusError: true, defaultValues: {} });

  const [changePasswordLoading, setChangePasswordLoading] = useState(false);
  const notification = useToastContext();
  const [icon2, setIcon2] = useState(true);
  const [icon3, setIcon3] = useState(true);
  const { updatePageName } = useContext(AuthContext);
  const newPassword = watch("newPassword");

  const handleSubmitForm = async (data) => {
    try {
      if (!isDirty) {
        notification.info("Please enter something.");
        return;
      }
      setChangePasswordLoading(true);
      const path = pathObj.changeUserPassword
      const res = await apiPut(path + '/' + state, {
        password: data.newPassword,
      });
      if (res.data.success) {
        reset();
        notification.success(res?.data?.message);

      } else {
        notification.error(res?.data?.message);
      }
    } catch (err) {
      console.error("err:", err);
    } finally {
      setChangePasswordLoading(false);
    }
  };


  function changeIcon2() {
    setIcon2(!icon2);
  }
  function changeIcon3() {
    setIcon3(!icon3);
  }


  useEffect(() => {
    updatePageName("Change password")
  }, [])

  useEffect(() => {
    if (!isEmpty(newPassword)) {
      trigger("confirm_password");
    }
  }, [newPassword, trigger]);


  return (
    <div className="bg-bg  bg-bg ">
      <div className="px-3 py-4">
        <div className="border-border rounded-lg py-4 bg-bg border  ">
          <form onSubmit={handleSubmit(handleSubmitForm)} method="post">
            <div className="grid md:grid-cols-3 sm:grid-cols-2">
              <div className="py-4 px-4 ">
                <div className="relative">
                  <OInputPasswordField
                    wrapperClassName="relative z-0 w-full group"
                    type={icon2 ? "password" : "text"}
                    name="newPassword"
                    id="newPassword"
                    placeholder={t('ENTER_NEW_PASSWORD')}
                    errors={errors}
                    inputLabel={
                      <>
                        {t("CHANGE_PASSWORD_NEW_PASSWORD")}
                        <span className="text-red-500">*</span>
                      </>
                    }
                    onInput={(e) => preventMaxInput(e, 15)}
                    register={register("newPassword", {
                      required: "Please enter new password.",
                      pattern: {
                        value: validationRules.password,
                        message: validationRules.newPasswordMessage,
                      },
                    })}
                  />
                  {icon2 ? (
                    <span
                      className="password_view absolute top-[41px] right-[20px]"
                      onClick={() => changeIcon2()}
                    >
                      <AiFillEyeInvisible className="text-text " />
                    </span>
                  ) : (
                    <span
                      className="password_view absolute top-[41px] right-[20px]"
                      onClick={() => changeIcon2()}
                    >
                      <AiFillEye className="text-text " />
                    </span>
                  )}
                </div>
              </div>
              <div className="py-4 px-4 ">
                <div className="relative">
                  <OInputPasswordField
                    wrapperClassName="relative z-0 w-full group"
                    type={icon3 ? "password" : "text"}
                    name="confirm_password"
                    id="confirm_password"
                    placeholder={t('ENTER_CONFIRM_PASSWORD')}

                    errors={errors}
                    inputLabel={
                      <>
                        {t("CHANGE_PASSWORD_CONFIRM_PASSWORD")}
                        <span className="text-red-500">*</span>
                      </>
                    }
                    onInput={(e) => preventMaxInput(e, 15)}
                    register={register("confirm_password", {
                      required: "Please enter confirm password.",
                      pattern: {
                        value: validationRules.password,
                        message: validationRules.confirmPasswordMessage,
                      },
                      validate: (val) => {
                        if (watch("newPassword") !== val) {
                          return "Confirm Password field is not matching with new password field.";
                        }
                      },
                    })}
                  />
                  {icon3 ? (
                    <span
                      className="password_view absolute top-[41px] right-[20px]"
                      onClick={() => changeIcon3()}
                    >
                      <AiFillEyeInvisible className="text-text " />
                    </span>
                  ) : (
                    <span
                      className="password_view absolute top-[41px] right-[20px]"
                      onClick={() => changeIcon3()}
                    >
                      <AiFillEye className="text-text " />
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-center mt-4 mb-4">
              {changePasswordLoading ? (
                <button className="bg-buttongradient text-text  active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150">
                  <div className="spinner-container">
                    <div className="loading-spinner" />
                  </div>
                </button>
              ) : (
                <OButton
                  disabled={!isDirty}
                  label={<>{t("O_SUBMIT")}</>}
                  type="submit"
                  title={t('O_SUBMIT')}
                />
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;