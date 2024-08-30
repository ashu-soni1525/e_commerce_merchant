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
import OMobileNo from "components/reusable/OMobileNo";
import FormValidation from "utils/formValidation";
import { Tab } from "@headlessui/react";

const SupplierAdd = ({ getSupplier, handleCategory, selectedItem, setSelectedItem, type }) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
    defaultValues:{
      isWithInTheSystem: String(selectedItem?.isWithInTheSystem) || "true",
      countryCode: selectedItem?.countryCode
    }
  });
  const notification = useToastContext();
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);
  const [options, setOptions] = useState([]);
  const [countries, setCountries] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const formValidation = FormValidation();

  const onSubmit = async (data) => {
    setAddMerchantLoading(true);
    data.mobile = isEmpty(selectedItem) ? data.mobile.slice(data.countryCode.length) : data.mobile.slice(selectedItem?.countryCode.length);
    try {
      const res = !isEmpty(selectedItem) ? await apiPut(apiPath.supplier + "/" + selectedItem?._id, { ...data, country: data?.country?.value }) : await apiPost(apiPath.supplier, { ...data, country: data?.country?.value });
      if (res.data.success) {
        handleCategory(false);
        notification.success(res?.data?.message);
        getSupplier();
      } else {
        notification.error(res?.data?.message);
      }
    } catch (err) {
      console.error("err:", err);
    } finally {
      setAddMerchantLoading(false);
    }
  };

  const getCountries = async () => {
    try {
      const res = await apiGet(apiPath.countryList);
      if (res?.data?.success) {
        setOptions(
          res.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
        setCountries(res.data.results);
      }
    } catch (error) {
      console.log("error>>", error.message);
    }
  };

  useEffect(() => {
    getCountries();
    if (!isEmpty(selectedItem)) {
      setValue("firstName", selectedItem?.firstName);
      setValue("lastName", selectedItem?.lastName); 
      const index = watch("isWithInTheSystem") === "true" ? 0 : 1;
      setSelectedIndex(index);
      setValue("mobile", selectedItem?.countryCode + selectedItem?.mobile);
      setValue("email", selectedItem?.email);
      setValue("zipCode", selectedItem?.zipCode);
      setValue("adminCommission", selectedItem?.adminCommission);
      setValue("address", selectedItem?.address);
    }
  }, []);  

  useEffect(() => {
    if (!isEmpty(options) && !isEmpty(selectedItem)) {
      setValue(
        "country",
        options.find((item) => item.value === selectedItem?.country)
      );
    }
  }, [options]);

  return (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative my-6 mx-auto max-w-5xl w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
              <div className="dark:bg-LightBlue dark:text-white flex items-center justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                {type !== "view" && <h3 className="text-xl font-semibold">{isEmpty(selectedItem) ? t("ADD_SUPPLIER") : t("EDIT_SUPPLIER")}</h3>}
                {type === "view" && <h3 className="text-xl font-semibold">{t("VIEW_SUPPLIER")}</h3>}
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
              <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                <div className="relative p-6 flex-auto dark:bg-gray-800">
                  
                  <div className="grid grid-cols-3 gap-x-2">
                    {/* <div className="relative px-2 mb-2">
                      <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                        <span className="inline-block transform scale-150">
                          <input disabled={type === "view"} type="radio" value={"true"} {...register("isWithInTheSystem", { required: t("PLEASE_SELECT_SUPPLIER_CLASSIFICATION") })} />
                        </span>
                        <span className="ml-3">{t("SUPPLIER_WITHIN")}</span>
                      </label>
                      <div className="absolute top-[75%] left-[50%] h-50 w-50 whitespace-nowrap">
                        <ErrorMessage message={errors?.isWithInTheSystem?.message} />
                      </div>
                    </div> */}
                    {/* <div className="px-2 mb-2">
                      <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                        <span className="inline-block transform scale-150">
                          <input disabled={type === "view"} type="radio" value={"false"} {...register("isWithInTheSystem", { required: t("PLEASE_SELECT_SUPPLIER_CLASSIFICATION") })} />
                        </span>
                        <span className="ml-3">{t("SUPPLIER_NOT_WITHIN")}</span>
                      </label>
                    </div> */}
                    <div className="px-2 mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    {t("SELECT_SUPPLIER_TYPE")}
                    <span className="text-red-500">*</span>
                  </label>
                      <Tab.Group selectedIndex={selectedIndex} onChange={
                        (val)=>{
                        setValue("isWithInTheSystem", val == 0 ? "true" : "false")
                        setSelectedIndex(val)
                        }} 
                        >
                        <Tab.List className={`flex space-x-1 shadow-lg rounded-xl bg-gray-200 ${type === "view" ? "opacity-50 cursor-not-allowed" : ""}`}>
                          <Tab
                            disabled={type === "view"}
                            className={({ selected }) =>
                              `w-full py-1 text-sm leading-5 font-medium rounded-lg focus:outline-none 
          ${selected ? "bg-gradientTo text-white shadow" : "text-gray-500 hover:bg-gray-100"} 
          ${type === "view" ? "text-gray-400 hover:bg-gray-200" : "text-gray-700"}`
                            }
                            value="true"
                            {...register("isWithInTheSystem", { required: t("PLEASE_SELECT_SUPPLIER_CLASSIFICATION") })}
                          >
                            {t("SUPPLIER_WITHIN")}
                          </Tab>
                          <Tab
                            disabled={type === "view"}
                            className={({ selected }) =>
                              `w-full py-1 text-sm leading-5 font-medium rounded-lg focus:outline-none 
          ${selected ? "bg-gradientTo text-white shadow" : "text-gray-500 hover:bg-gray-100"} 
          ${type === "view" ? "text-gray-400 hover:bg-gray-200" : "text-gray-700"}`
                            }
                            value="false"
                            {...register("isWithInTheSystem", { required: t("PLEASE_SELECT_SUPPLIER_CLASSIFICATION") })}
                          >
                            {t("SUPPLIER_NOT_WITHIN")}
                          </Tab>
                        </Tab.List>

                        <Tab.Panels>
                          <Tab.Panel>
                            <div className="relative">
                              <div className="absolute top-2 left-0 w-full">
                                <ErrorMessage message={errors?.isWithInTheSystem?.message} />
                              </div>
                            </div>
                          </Tab.Panel> 
                        </Tab.Panels>
                      </Tab.Group>
                    </div>

                    <div className="px-2 mb-2">
                      <OInputField
                        name="firstName"
                        inputLabel={
                          <>
                            {t("FIRST_NAME")}
                            <span className="text-red-500">*</span>
                          </>
                        }
                        type="text"
                        autoFocus
                        maxLength={50}
                        wrapperClassName={"relative z-0 w-full group"}
                        disable={type === "view"}
                        register={register("firstName", {
                          required: t("PLEASE_ENTER_FIRST_NAME"),
                          onChange: ({ target: { value } }) => {
                            setValue("firstName", value.trim());
                          },
                        })}
                        errors={errors}
                      />
                    </div>
                    <div className="px-2 mb-2">
                      <OInputField
                        name="lastName"
                        inputLabel={
                          <>
                            {t("O_LAST_NAME")}
                            <span className="text-red-500">*</span>
                          </>
                        }
                        type="text"
                        maxLength={50}
                        wrapperClassName={"relative z-0 w-full group"}
                        disable={type === "view"}
                        register={register("lastName", {
                          required: t("PLEASE_ENTER_LAST_NAME"),
                          onChange: ({ target: { value } }) => {
                            setValue("lastName", value.trim());
                          },
                        })}
                        errors={errors}
                      />
                    </div>
                    <div className="px-2 mb-2">
                      <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                        {t("SELECT_COUNTRY")}
                        <span className="text-red-500">*</span>
                      </label>
                      <Controller
                        name="country"
                        control={control}
                        rules={{
                          required: t("PLEASE_SELECT_COUNTRY"),
                          onChange: (e) => {
                            setValue("countryCode", countries.find((item) => item._id === e.target.value.value).countryCode);
                          },
                        }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            className="relative  w-full group"
                            isDisabled={type === "view"}
                            placeholder={
                              <>
                                {t("SELECT_COUNTRY")}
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
                      <ErrorMessage message={errors?.country?.message} />
                    </div>
                    <div className="px-2">
                      <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                        {t("MOBILE_NUMBER")}
                        <span className="text-red-500">*</span>
                      </label>

                      <OMobileNo disabled={!!!watch("country") || type === "view"} control={control} errors={errors} setValue={setValue} countryCode={watch("countryCode")} isCountryCodeEditable={false} />
                    </div>
                    <div className="px-2 mb-2">
                      <OInputField
                        name="email"
                        inputLabel={
                          <>
                            {t("EMAIL_ID")}
                            <span className="text-red-500">*</span>
                          </>
                        }
                        type="text"
                        wrapperClassName={"relative z-0 w-full group"}
                        disable={type === "view"}
                        register={register("email", formValidation.email)}
                        errors={errors}
                      />
                    </div>
                    <div className="px-2">
                      <OInputField
                        name="zipCode"
                        inputLabel={
                          <>
                            {t("ZIPCODE")}
                            <span className="text-red-500">*</span>
                          </>
                        }
                        type="text"
                        wrapperClassName={"relative z-0 w-full group"}
                        disable={type === "view"}
                        register={register("zipCode", {
                          required: t("PLEASE_ENTER_ZIPCODE"),
                          onChange: ({ target: { value } }) => {
                            setValue("zipCode", value.trim());
                          },
                          validate: (value) => {
                            return /^[a-zA-Z0-9]+$/.test(value) || t("INVALID_ZIP_CODE");
                          },
                        })}
                        maxLength={10}
                        errors={errors}
                      />
                    </div>
                    <div className="px-2">
                      <OInputField
                        name="adminCommission"
                        inputLabel={
                          <>
                            {t("COMMISSION")}
                            <span className="text-red-500">*</span>
                          </>
                        }
                        type="number"
                        wrapperClassName={"relative z-0 w-full group"}
                        disable={type === "view"}
                        register={register("adminCommission", {
                          required: t("PLEASE_ENTER_COMMISSION"),
                          validate: (value) => (value < 100 && value > 0) || t("COMMISSION_SHOULD_BE_BETWEEN_0_AND_100"),
                        })}
                        errors={errors}
                      />
                    </div>
                  </div>
                  <div className="mt-3">
                    <OInputField
                      name="address"
                      maxLength={100}
                      inputLabel={
                        <>
                          {t("ADDRESS")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      type="textarea"
                      disable={type === "view"}
                      register={register("address", {
                        required: t("PLEASE_ENTER_ADDRESS"),
                        minLength: {
                          value:2,
                          message:"Address should"
                        }
                      })}
                      errors={errors}
                    />
                  </div>
                </div>
                <div className="dark:bg-LightBlue flex items-center justify-center p-6 border-t border-solid border-slate-200 rounded-b">
                  <button
                    className="text-black bg-[#E1E1E1] font-normal px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
                    type="button"
                    title={t("O_BACK")}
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
                      <button title={t("O_SUBMIT")} className="bg-gradientTo text-white active:bg-emerald-600 font-normal text-sm px-6 flex gap-2 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150" type="submit">
                        {t("O_SUBMIT")}
                      </button>
                    )
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black" />
    </div>
  );
};

export default SupplierAdd;
