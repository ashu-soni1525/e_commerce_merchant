import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { apiGet, apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import Select from "react-select";
import { isEmpty } from "lodash";
import helpers from "utils/helpers";

const SubCategoryAdd = ({ getSubCategory, handleCategory, selectedItem, setSelectedItem, type }) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });
  const notification = useToastContext();
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);
  const [options, setOptions] = useState([]);

  const onSubmit = async (data) => {
    setAddMerchantLoading(true);
    try {
      const res = !isEmpty(selectedItem) ? await apiPut(apiPath.subCategory + "/" + selectedItem?._id, { ...data, category: data?.category?.value }) : await apiPost(apiPath.subCategory, { ...data, category: data?.category?.value });
      if (res.data.success) {
        handleCategory(false);
        notification.success(res?.data?.message);
        getSubCategory();
      } else {
        notification.error(res?.data?.message);
      }
    } catch (err) {
      console.error("err:", err);
    } finally {
      setAddMerchantLoading(false);
    }
  };

  const getCategories = async () => {
    try {
      const res = await apiGet(apiPath.categoryList);
      if (res?.data?.success) {
        setOptions(
          res.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
      }
    } catch (error) {
      console.log("error>>", error.message);
    }
  };

  useEffect(() => {
    if (!isEmpty(selectedItem)) {
      setValue("name", selectedItem?.name);
      setValue("category", { label: selectedItem?.categoryDetails?.name, value: selectedItem?.categoryDetails?._id });
      setValue("unit", selectedItem?.unit);
    }
    getCategories();
  }, []);

  return (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative my-6 mx-auto max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
              <div className="dark:bg-LightBlue dark:text-white flex items-center justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                {type !== "view" && <h3 className="text-xl font-semibold">{isEmpty(selectedItem) ? t("ADD_SUB_CATEGORY") : t("EDIT_SUB_CATEGORY")}</h3>}
                {type === "view" && <h3 className="text-xl font-semibold">{t("VIEW_SUB_CATEGORY")}</h3>}
                <button
                  className=" ml-auto flex items-center justify-center  text-black border-2 rounded-full  h-8 w-8 float-right text-3xl leading-none font-extralight outline-none focus:outline-none"
                  onClick={() => {
                    handleCategory(false);
                    setSelectedItem({});
                  }}
                >
                  <span className=" text-[#B8BBBF]  text-4xl " title="Close">
                    ×
                  </span>
                </button>
              </div>
              <div className="relative p-6 flex-auto dark:bg-gray-800">
                <div className="">
                  <div className="px-2 mb-2">
                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("SELECT_CATEGORY")}
                      <span className="text-red-500">*</span>
                    </label>
                    <Controller
                      name="category"
                      control={control}
                      rules={{
                        required: t("CATEGORY_IS_REQUIRED"),
                      }}
                      render={({ field }) => (
                        <Select
                          {...field}
                          className="relative  w-full group"
                          isDisabled={type === "view"}
                          placeholder={
                            <>
                              {t("SELECT_CATEGORY")}
                              <span className="text-red-500">*</span>
                            </>
                          }
                          styles={{
                            control: (baseStyles, state) => ({
                              ...baseStyles,
                              // backgroundColor: state.isFocused
                              //   ? "white"
                              //   : "#E5E7EB",
                              // height: "3.40rem",
                              // width: "200px",
                              height: "8px",
                              borderRadius: "0.5rem",
                              borderWidth: "2px",
                            }),
                          }}
                          options={options}
                        />
                      )}
                    />
                    <ErrorMessage message={errors?.category?.message} />
                  </div>
                  <div className="px-2 mb-2">
                    <OInputField
                      name="name"
                      inputLabel={
                        <>
                          {t("SUB_CATEGORY_NAME")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      type="text"
                      autoFocus
                      disable={type === "view"}
                      wrapperClassName={"relative z-0 w-full group"}
                      register={register("name", {
                        required: t("SUB_CATEGORY_NAME_IS_REQUIRED"),
                        validate: (val) => helpers.CheckOnlySpace(val),
                      })}
                      errors={errors}
                    />
                  </div>
                  <div className="px-2">
                    <OInputField
                      inputLabel={
                        <>
                          {t("ABREVIATION_UNIT")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      type="text"
                      disable={type === "view"}
                      wrapperClassName={"relative z-0 w-full group"}
                      name="unit"
                      register={register("unit", {
                        required: t("ABREVIATION_UNIT_IS_REQUIRED"),
                        validate:(val)=>helpers.CheckOnlySpace(val)

                      })}
                      errors={errors}
                    />
                  </div>
                </div>
              </div>
              <div className="justify-center p-6 border-t border-solid dark:bg-LightBlue flex items-center border-slate-200 rounded-b">
                <button
                  title={t("O_BACK")}
                  className="text-black bg-[#E1E1E1] font-normal px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
                  type="button"
                  onClick={() => {
                    handleCategory(false);
                    setSelectedItem({});
                  }}
                >
                  {t("O_BACK")}
                </button>
                {addMerchantLoading ? (
                  <div className="spinner-container bg-LightBlue text-white active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150">
                    <div className="loading-spinner"></div>
                  </div>
                ) : (
                  type !== "view" && (
                    <button
                      title={t("O_SUBMIT")}
                      className="bg-gradientTo text-white active:bg-emerald-600 font-normal text-sm px-6 flex gap-2 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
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

export default SubCategoryAdd;
