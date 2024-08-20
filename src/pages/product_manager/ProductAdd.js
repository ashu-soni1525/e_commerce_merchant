import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useContext, useEffect, useRef, useState } from "react";
import { Controller, get, useForm } from "react-hook-form";
import { apiGet, apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import Select from "react-select";
import { isEmpty } from "lodash";
import OMobileNo from "components/reusable/OMobileNo";
import FormValidation from "utils/formValidation";
import { AiFillCamera } from "react-icons/ai";
import OImage from "components/reusable/OImage";
import AuthContext from "context/AuthContext";
import { Dialog, DialogContent, DialogContentText, Grid, Slider } from "@mui/material";
import AvatarEditor from "react-avatar-editor";
import axios from "axios";
import SubCategory from "pages/sub_category_manager/SubCategory";

const ProductAdd = ({ allCountry, handleCategory, selectedItem, setSelectedItem, type }) => {
  var editor = "";
  const { t } = useTranslation();
  const fileInputRef = useRef();
  const { user } = useContext(AuthContext);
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
  const profilePicRef = useRef();
  const notification = useToastContext();
  const [picture, setPicture] = useState({
    cropperOpen: false,
    img: null,
    zoom: 2,
    croppedImg: [],
    type: [],
    name: [],
    files: [],
  });
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);
  const [options, setOptions] = useState([]); 
  const [key, setKey] = useState([]);
  const [url, setURL] = useState([]);
  const [updateProfileLoading, setUpdateProfileLoading] = useState(false);
  const [subOptions, setSubOptions] = useState([]);
  const [countries, setCountries] = useState([]);
  const formValidation = FormValidation();

  const onSubmit = async (data) => { 
    setAddMerchantLoading(true);
    picture?.files?.forEach((file, index) => { 
      submitImage(file, index);
    }); 
    try {
      let payload = {
        ...data, 
        category: data?.category?.value, 
        subCategory: data?.subCategory?.value,
        images: key ? key : undefined
      }
      const res = !isEmpty(selectedItem) ? await apiPut(apiPath.product + "/" + selectedItem?._id, payload) : await apiPost(apiPath.product, payload);
      if (res.data.success) {
        handleCategory(false);
        notification.success(res?.data?.message);
        allCountry();
      } else {
        notification.error(res?.data?.message);
      }
    } catch (err) {
      console.error("err:", err);
    } finally {
      setAddMerchantLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setKey([]);
    setURL([]);
    setPicture({
      cropperOpen: false,
      img: null,
      zoom: 2,
      croppedImg: [],
      type: [],
      name: [],
      files: [],
    });
    const files = Array.from(e.target.files);
    console.log("eeee", files);
    if (files.length > 3) {
      return setError("images", {
        type: "manual",
        message: "Please select maximum 3 images.",
      });
    } else {
      console.log("eeee", files.length);
      clearErrors("images");
      setPicture({
        ...picture,
        croppedImg: files.map((file) => URL.createObjectURL(file)),
        imageName: files.map((file) => file.name),
        type: files.map((file) => file.type),
        files,
      });
      // setFile(e.target.files[0]);
      files.forEach((file) => {
        preassignUrlApi(file.type);
      });
    }
    // Clear the input value to allow re-selecting the same file
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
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
        setCountries(res.data.results);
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
        setCountries(res.data.results);
      }
    } catch (error) {
      console.log("error>>", error.message);
    }
  };

  // const handleSlider = (event, value) => {
  //   setPicture({
  //     ...picture,
  //     zoom: value,
  //   });
  // };

  // const handleCancel = () => {
  //   setPicture({
  //     ...picture,
  //     cropperOpen: false,
  //   });
  //   setOpen(false);
  // };

  const setEditorRef = (ed) => {
    editor = ed;
  }; 

  const preassignUrlApi = async (type) => {
    try {
      const payloadPre = {
        contentType: type,
        folder: "product",
      };
      const path = apiPath.generatePreSignUrl;
      const result = await apiPost(path, payloadPre);
      if (result?.data?.success) {
        console.log("datataaa", result?.data);
        setKey((prev)=>[...prev, result?.data.results.key]);
        setURL((prev)=>[...prev, result?.data.results.url]);
      }
    } catch (error) {
      console.error("error in get player limit edit list==>>>>", error.message);
    }
  };

  {console.log("urllll", url)}

  const submitImage = (image, index) => {
    const imageReader = new FileReader(); 
    if (image) {
      imageReader.readAsArrayBuffer(image);
      imageReader.onloadend = async () => {
        const binaryData = imageReader.result;
        const resp = await axios.put(url[index], binaryData, {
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

  useEffect(() => {
    getCategories();
    if (!isEmpty(selectedItem)) {
      setValue("firstName", selectedItem?.firstName);
      setValue("lastName", selectedItem?.lastName);
      setValue("countryCode", selectedItem?.countryCode);
      setValue("isWithInTheSystem", String(selectedItem?.isWithInTheSystem));
      setValue("email", selectedItem?.email);
      setValue("mobile", selectedItem?.mobile);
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
                      className="block p-2 w-full text-sm bg-transparent border-2 dark:border-[#fff] rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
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
                      autoFocus
                      wrapperClassName={"relative z-0 w-full group"}
                      disable={type === "view"}
                      register={register("fullName", {
                        required: t("PLEASE_ENTER_FULL_NAME"),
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
                          isDisabled={type === "view"}
                          placeholder={
                            <>
                              {t("SELECT_SUB_CATEGORY")}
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
                          options={subOptions}
                        />
                      )}
                    />
                    <ErrorMessage message={errors?.category?.message} />
                  </div>
                </div>
                <div className="px-2">
                  <div className="py-4 px-4 md:px-8">
                    <Grid container spacing={2}>
                      {picture?.croppedImg?.map((image, index) => (
                        <Grid item xs={4} key={index} className="relative">
                          <OImage src={image} className="w-24 h-24" alt={`Selected Image ${index + 1}`} style={{ borderRadius: "50%" }} />
                        </Grid>
                      ))}
                      <Grid item xs={4}>
                        {/* <Controller
                              name="images"
                              control={control}
                              rules={{
                                required:"Please select images.",
                                // onChange:e=>handleFileChange(e)
                              }}
                              render={({ field, fieldState }) => ( */}
                        <>
                          <input
                            // {...field}
                            ref={fileInputRef}
                            type="file"
                            accept="image/png, image/jpg, image/jpeg"
                            multiple
                            onChange={(e) => handleFileChange(e)}
                            className="hidden"
                          />
                          <AiFillCamera
                            className="bg-gray-100 cursor-pointer"
                            style={{
                              width: "2rem",
                              height: "2rem",
                              padding: "1px",
                              borderRadius: "50%",
                            }}
                            onClick={() => fileInputRef.current && fileInputRef.current.click()}
                          />
                        </>
                        {/* )}
                            /> */}
                      </Grid>
                    </Grid>
                  </div>
                  <ErrorMessage message={errors?.images?.message} />
                </div>
                <div className="mt-3">
                  <OInputField
                    name="description"
                    // maxLength={200}
                    inputLabel={
                      <>
                        {t("DESCRIPTION")}
                        <span className="text-red-500">*</span>
                      </>
                    }
                    type="textarea"
                    autoFocus
                    disable={type === "view"}
                    register={register("description", {
                      required: t("PLEASE_ENTER_DESCRIPTION"),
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
                    <button
                      title={t("O_SUBMIT")}
                      className="bg-gradientTo text-white active:bg-emerald-600 font-normal text-sm px-6 flex gap-2 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
                      type="submit"
                      onClick={handleSubmit(onSubmit, () => {
                        if (isEmpty(picture?.croppedImg)) {
                          return setError("images", {
                            type: "manual",
                            message: "Please select image(s).",
                          });
                        }
                      })}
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
      {/* <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {picture.cropperOpen && (
              <div className="pb-0 bg-white shadow-lg mt-[30px]">
                <AvatarEditor ref={setEditorRef} image={picture.img} width={200} height={200} border={50} color={[255, 255, 255, 0.6]} rotate={0} scale={picture.zoom} sc className="m-auto mb-4" />
                <Slider aria-label="raceSlider" value={picture.zoom} min={1} max={10} step={0.1} onChange={handleSlider} />
                <div className="flex items-center justify-center p-6 border-t border-solid border-slate-200 rounded-b ">
                  <button className="text-black bg-[#E1E1E1] font-normal   px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150" type="button" onClick={handleCancel}>
                    {t("CANCEL")}
                  </button>
                  <button className=" bg-gradientTo cursor-pointer  text-white active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150" type="submit" onClick={handleSave}>
                    {t("O_SAVE")}
                  </button>
                </div>
              </div>
            )}
          </DialogContentText>
        </DialogContent>
      </Dialog> */}
      <div className="opacity-25 fixed inset-0 z-40 bg-black" />
    </div>
  );
};

export default ProductAdd;
