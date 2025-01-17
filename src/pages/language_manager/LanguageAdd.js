import useToastContext from "hooks/useToastContext";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputLanguageField from "components/reusable/OInputField";
import { isEmpty } from "lodash";
import helpers from "utils/helpers";

const LanguageAdd = ({ getAllLangauge, handleCategory, selectedItem, setSelectedItem, type }) => {
  const { t } = useTranslation();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });

  const notification = useToastContext();
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);

  const onSubmit = async (data) => {
    setAddMerchantLoading(true);
    
    try {
  
      const payload = { ...data};
  
      const apiCall = !isEmpty(selectedItem)
        ? apiPut(`${apiPath.language}/${selectedItem?._id}`, payload)
        : apiPost(apiPath.language, payload);
  
      const res = await apiCall;
  
      if (res.data.success) {
        notification.success(res?.data?.message);
        handleCategory(false);
        getAllLangauge();
      } else {
        notification.error(res?.data?.message || "Something went wrong.");
      }
    } catch (err) {
      console.error("API error:", err.message);
      notification.error("An error occurred while processing your request.");
    } finally {
      setAddMerchantLoading(false);
    }
  };
  

  useEffect(() => {
    if (!isEmpty(selectedItem)) {
      setValue("title", selectedItem?.title);
      setValue("code", selectedItem?.code);
    }
  }, []);

  return (
    <div>
      <div className="flex  overflow-y-auto fixed overflow-x-hidden justify-center items-center inset-0 z-50 outline-none focus:outline-none">
        <div className="my-6 mx-auto relative max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg flex-col relative flex  w-full bg-white outline-none focus:outline-none">
              <div className="dark:text-white flex justify-between items-center dark:bg-LightBlue border-solid p-5 border-b border-slate-200 rounded-t">
                {type === "view" && <h3 className="font-semibold text-xl">{t("VIEW_LANGUAGE")}</h3>}
                {type !== "view" && <h3 className="text-xl font-semibold">{isEmpty(selectedItem) ? t("ADD_LANGUAGE") : t("EDIT_LANGUAGE")}</h3>}
                <button
                  className=" ml-auto flex justify-center items-center text-black border-2 rounded-full  h-8 w-8 float-right text-3xl leading-none font-extralight outline-none focus:outline-none"
                  onClick={() => {
                    setSelectedItem({});
                    handleCategory(false);
                  }}
                >
                  <span className="text-[#B8BBBF]  text-4xl " title="Close">
                    ×
                  </span>
                </button>
              </div>
              <div className="relative p-6 dark:bg-gray-800 flex-auto">
                <div className="">
                  <div className="px-2">
                    <OInputLanguageField
                      name="title"
                      maxLength={15}
                      disable={type === "view"}
                      inputLabel={
                        <>
                          {t("LANGUAGE_TITLE")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      wrapperClassName={"relative z-0 mb-2 w-full group"}
                      type="text"
                      register={register("title", {
                        required: t("LANGUAGE_TITLE_IS_REQUIRED"),
                        minLength: {
                          value: 2,
                          message: t("MINIMUM_LENGTH_MUST_BE_2"),
                        },
                        maxLength: {
                          value: 15,
                          message: t("MAXIMUM_LENGTH_MUST_BE_15"),
                        },
                        validate: (val) => helpers.CheckOnlySpace(val),
                      })}
                      errors={errors}
                      autoFocus
                    />
                  </div>
                  <div className="px-2">
                    <OInputLanguageField
                      name="code"
                      maxLength={15}
                      disable={type === "view"}
                      inputLabel={
                        <>
                          {t("LANGUAGE_CODE")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      wrapperClassName={"relative z-0 mb-2 w-full group"}
                      type="text"
                      register={register("code", {
                        required: t("LANGUAGE_CODE_IS_REQUIRED"),
                        minLength: {
                          value: 2,
                          message: t("MINIMUM_LENGTH_MUST_BE_2"),
                        },
                        maxLength: {
                          value: 15,
                          message: t("MAXIMUM_LENGTH_MUST_BE_15"),
                        },
                        validate: (val) => helpers.CheckOnlySpace(val),
                      })}
                      autoFocus
                      errors={errors}
                    />
                  </div>
                </div>
              </div>
              <div className="dark:bg-LightBlue border-solid border-slate-200 flex items-center justify-center p-6 border-t rounded-b">
                <button
                  title={t("O_BACK")}
                  className="text-black bg-[#E1E1E1] font-normal px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
                  onClick={() => {
                    handleCategory(false);
                    setSelectedItem({});
                  }}
                  type="button"
                >
                  {t("O_BACK")}
                </button>
                {addMerchantLoading ? (
                  <div className="spinner-container active:bg-emerald-600 font-normal bg-LightBlue text-white  text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150">
                    <div className="loading-spinner"></div>
                  </div>
                ) : (
                  type !== "view" && (
                    <button
                      title={t("O_SUBMIT")}
                      className="bg-gradientTo text-white  font-normal text-sm px-6 flex gap-2 py-2.5 active:bg-emerald-600 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
                      type="submit"
                      onClick={handleSubmit(onSubmit)}
                    >
                      {t("O_SUBMIT")}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black" />
    </div>
  );
};

export default LanguageAdd;
