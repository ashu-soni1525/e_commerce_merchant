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
import axios from "axios";
import ImageUploader from "components/reusable/ImageUploader";
import { FaDownload } from "react-icons/fa";
import helpers from "utils/helpers";
import { preventMaxInput } from "utils/validations";
import FormValidation from "utils/formValidation";

const selectStyles = (baseStyles) => ({
  ...baseStyles,
  height: "8px",
  borderRadius: "0.5rem",
  borderWidth: "2px",
});

const ProductAdd = ({ getProducts, handleCategory, selectedItem, setSelectedItem, type }) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    clearErrors,
    control,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });
  const formValidation = FormValidation();
  const notification = useToastContext();
  const [picture, setPicture] = useState({
    cropperOpen: false,
    img: null,
    isDirty: false,
    croppedImg: [],
    type: [],
    name: [],
    files: [],
  });
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);
  const [options, setOptions] = useState([]);
  const [key, setKey] = useState([]);
  const [keyPdf, setPdfKey] = useState("");
  const [files, setFiles] = useState([]);
  const [url, setURL] = useState([]);
  const [urlPdf, setPdfURL] = useState("");
  const [subOptions, setSubOptions] = useState([]);
  const [apiFile, setApiFile] = useState(true);

  const onSubmit = async (data) => {
    if (isEmpty(key)) {
      setError("images", { message: "Please select image (s)." });
      return;
    }

    setAddMerchantLoading(true);

    files?.forEach((file, index) => {
      submitImage(file, index);
    });

    !apiFile && submitPdf(data?.file[0]);
    try {
      let payload = {
        ...data,
        category: data?.category?.value,
        subCategory: data?.subCategory?.value,
        images: key || undefined,
        file: keyPdf || undefined,
      };
      const res = !isEmpty(selectedItem) ? await apiPut(apiPath.product + "/" + selectedItem?._id, payload) : await apiPost(apiPath.product, payload);
      if (res.data.success) {
        handleCategory(false);
        notification.success(res?.data?.message);
        getProducts();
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

  const getSubCategories = async (id) => {
    try {
      const res = await apiGet(apiPath.subCategoryList + "/" + id);
      if (res?.data?.success) {
        setSubOptions(
          res.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
      }
    } catch (error) {
      console.log("error>>", error.message);
    }
  };

  const preassignUrlApi = async (types) => {
    try {
      const payloadPre = {
        contentType: types,
        folder: "product",
      };
      const path = apiPath.generatePreSignUrl;
      const result = await apiPost(path, payloadPre);
      if (result?.data?.success) {
        console.log("datataaa", result?.data);
        setPdfKey(result?.data.results.key);

        setPdfURL(result?.data.results.url);
      }
    } catch (error) {
      console.error("error in get player limit edit list==>>>>", error.message);
    }
  };

  const submitImage = (image, index) => {
    const imageReader = new FileReader();
    if (image) {
      imageReader.readAsArrayBuffer(image);
      imageReader.onloadend = async () => {
        const binaryData = imageReader.result;
        const resp = await axios.put(url[index].value, binaryData, {
          headers: {
            "Content-Type": "application/octet-stream",
          },
        });
        if (resp?.status !== 200) {
          return notification.error("Image upload error");
        }
      };
    }
  };

  const submitPdf = (pdf) => {
    const pdfReader = new FileReader();
    if (pdf) {
      pdfReader.readAsArrayBuffer(pdf);
      pdfReader.onloadend = async () => {
        const binaryData = pdfReader.result;
        const resp = await axios.put(urlPdf, binaryData, {
          headers: {
            "Content-Type": "application/octet-stream",
          },
        });
        if (resp?.status !== 200) {
          return notification.error("Pdf upload error");
        }
      };
    }
  };

  const checkFiles = (inputFiles) => {
    if (Number(files.length) + Number(inputFiles.length) > 3) {
      setError("images", {
        type: "manual",
        message: "Please select maximum 3 images.",
      });

      return true;
    }
  };

  const getFiles = async () => {
    if (selectedItem?.file) {
      const pdf = await downloadFileAndSaveInState(selectedItem?.file);
      setValue("file", pdf);
    }
    if (selectedItem?.images) {
      const images = await downloadFileAndSaveInState(selectedItem?.images);
      setValue("images", images);
    }
  };

  useEffect(() => {
    getCategories();
    if (!isEmpty(selectedItem)) {
      setValue("categoryType", selectedItem?.categoryType);
      setValue("fullName", selectedItem?.fullName);
      getFiles();
      setValue("description", selectedItem?.description);
      setPicture({
        ...picture,
        croppedImg: selectedItem?.images,
      });
    }
  }, []);
  console.log("watch()", watch());
  const downloadFileAndSaveInState = async (fileUrl) => {
    try {
      // Fetch the file from the AWS URL
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const file = new File([blob], Date.now(), {
        type: "application/pdf", // Use the Blob type
      });
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);

      // Return the FileList from the DataTransfer object
      return dataTransfer.files;
    } catch (err) {
      console.log("err=>", err.message);
    }
  };

  useEffect(() => {
    if (!isEmpty(options) && !isEmpty(selectedItem)) {
      setValue(
        "category",
        options.find((item) => item.value === selectedItem?.category)
      );
      getSubCategories(selectedItem?.category);
    }
  }, [options]);

  useEffect(() => {
    if (!isEmpty(subOptions) && !isEmpty(selectedItem)) {
      setValue(
        "subCategory",
        subOptions.find((item) => item.value === selectedItem?.subCategory)
      );
    }
  }, [subOptions]);

  return (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative my-6 mx-24">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
              <div className="dark:bg-LightBlue dark:text-white flex items-center justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                {type !== "view" && <h3 className="text-xl font-semibold">{isEmpty(selectedItem) ? t("ADD_PRODUCT") : t("EDIT_PRODUCT")}</h3>}
                {type === "view" && <h3 className="text-xl font-semibold">{t("VIEW_PRODUCT")}</h3>}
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
                <div className="grid grid-cols-2 gap-x-2">
                  <div className="px-2 mb-5">
                    <label htmlFor="classification" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("CLASSIFICATION_OF_CATGORY")}
                      {<span className="text-red-500">*</span>}
                    </label>
                    <select
                      id="categoryType"
                      name="categoryType"
                      className="block p-3 w-full text-sm bg-transparent border-2 dark:border-[#fff] rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
                      placeholder=" "
                      disabled={type === "view"}
                      {...register("categoryType", {
                        required: t("CLASSIFICATION_IS_REQUIRED"),
                      })}
                    >
                      <option defaultValue value="">
                        {t("SELECT_CLASSIFICATION")}
                      </option>
                      <option value="hire">{t("HIRING")}</option>
                      <option value="buy">{t("BUYING")}</option>
                    </select>
                    <ErrorMessage message={errors?.categoryType?.message} />
                  </div>
                  <div className="px-2 mb-2">
                    <OInputField
                      name="fullName"
                      inputLabel={
                        <>
                          {t("FULL_NAME")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      type="text"
                      wrapperClassName={"relative z-0 w-full group"}
                      disable={type === "view"}
                      register={register("fullName", {
                        required: t("PLEASE_ENTER_FULL_NAME"),
                        validate: (val) => helpers.CheckOnlySpace(val),
                      })}
                      errors={errors}
                    />
                  </div>
                  <div className="px-2 mb-2">
                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("SELECT_CATEGORY")}
                      <span className="text-red-500">*</span>
                    </label>
                    <Controller
                      name="category"
                      control={control}
                      rules={{
                        required: t("PLEASE_SELECT_CATEGORY"),
                        onChange: (e) => {
                          getSubCategories(e.target.value.value);
                        },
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
                            control: (baseStyles, state) => selectStyles(baseStyles),
                          }}
                          options={options}
                        />
                      )}
                    />
                    <ErrorMessage message={errors?.category?.message} />
                  </div>
                  <div className="px-2 mb-2">
                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("SELECT_SUB_CATEGORY")}
                      <span className="text-red-500">*</span>
                    </label>
                    <Controller
                      name="subCategory"
                      control={control}
                      rules={{
                        required: t("PLEASE_SELECT_SUB_CATEGORY"),
                      }}
                      render={({ field }) => (
                        <Select
                          {...field}
                          className="relative  w-full group"
                          isDisabled={type === "view" || (watch("category") ? false : true)}
                          placeholder={
                            <>
                              {t("SELECT_SUB_CATEGORY")}
                              <span className="text-red-500">*</span>
                            </>
                          }
                          styles={{
                            control: (baseStyles, state) => selectStyles(baseStyles),
                          }}
                          options={subOptions}
                        />
                      )}
                    />
                    <ErrorMessage message={errors?.category?.message} />
                  </div>
                  <div className="px-2">
                    <div className="py-4 ">
                      <ImageUploader
                        type={type}
                        title="UPLOAD_PRODUCT_IMAGES"
                        register={register}
                        setValue={setValue}
                        clearErrors={clearErrors}
                        images={selectedItem?.images}
                        setKey={setKey}
                        setURL={setURL}
                        setFiles={setFiles}
                        files={files}
                        checkFiles={checkFiles}
                      />
                    </div>
                    <ErrorMessage message={errors?.images?.message} />
                  </div>
                  <div className="flex justify-center mt-10">
                    <div className="px-2 relative">
                      {type !== "view" && (
                        <>
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor="file">
                            {t("UPLOAD_PDF_FILE")}
                          </label>
                          <div className="relative">
                            <div className="bg-gray-200 py-4 px-24 rounded-lg cursor-pointer flex justify-center items-center  gap-x-1 relative" onClick={() => document.getElementById("file").click()}>
                              <input
                                id="file"
                                type="file"
                                name="file"
                                accept="application/pdf"
                                disabled={type === "view"}
                                className="hidden absolute"
                                {...register("file", {
                                  required: !apiFile && t("PLEASE_SELECT_PDF_FILE"),
                                  validate: {
                                    isPDF: (value) => {
                                      const file = value?.[0];
                                      if (file && file.type !== "application/pdf") return t("ONLY_PDF_FILES_ARE_ALLOWED");
                                    },
                                  },
                                  onChange: (e) => {
                                    setApiFile(false);
                                    preassignUrlApi(e.target.files[0].type);
                                  },
                                })}
                              />

                              <div className="relative">
                                <FaDownload className="text-gray-500 h-6 w-6" />
                              </div>

                              {!isEmpty(watch("file")) && (
                                <div className="text-gray-700 mt-2 w-36 overflow-hidden text-ellipsis whitespace-nowrap ">
                                  <p>{watch("file") && (typeof watch("file") === "string" ? watch("file").split("/").pop() : watch("file")[0]?.name)}</p>
                                </div>
                              )}
                              {isEmpty(watch("file")) && <p className="text-gray-500">Click to upload PDF file</p>}
                            </div>
                          </div>
                        </>
                      )}
                      {type !== "view" && !isEmpty(watch("file")) && (
                        <button
                          className="absolute top-[160px] left-[70px] bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
                          onClick={() => {
                            setApiFile(!apiFile);
                            setValue("file", undefined);
                          }}
                          type="button"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                            <path
                              fillRule="evenodd"
                              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      )}
                      {!isEmpty(watch("file")) && (
                        <button
                          onClick={() => {
                            if (apiFile) return helpers.downloadFile(URL.createObjectURL(watch("file")[0]), "_blank");
                            return helpers.downloadFile(URL.createObjectURL(watch("file")[0]));
                          }}
                          className="mt-20 relative"
                        >
                          <FaDownload className="h-16 w-16" />
                        </button>
                      )}
                      <ErrorMessage message={errors?.file?.message} />
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <OInputField
                    name="description"
                    inputLabel={
                      <>
                        {t("DESCRIPTION")}
                        <span className="text-red-500">*</span>
                      </>
                    }
                    type="textarea"
                    disable={type === "view"}
                    onInput={(e) => preventMaxInput(e, 100)}
                    register={register("description", formValidation.descriptionProduct)}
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

export default ProductAdd;
