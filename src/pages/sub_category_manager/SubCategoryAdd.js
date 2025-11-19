import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { apiGet, apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputSubCategoryField from "components/reusable/OInputField";
import Select from "react-select";
import { isEmpty, set } from "lodash";
import helpers from "utils/helpers";
import OSubCategoryImage from "components/reusable/OImage";
import { AiFillCamera, AiOutlineDelete } from "react-icons/ai";
import {
  Dialog,
  DialogContent,
  DialogContentText,
  Slider,
} from "@mui/material";
import AvatarEditor from "react-avatar-editor";
import axios from "axios";


const SubCategoryAdd = ({ getSubCategory, handleCategory, selectedItem, setSelectedItem, type }) => {
  const { t } = useTranslation();
  const profilePicRef = useRef();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    clearErrors,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });
  const notification = useToastContext();
  const [options, setOptions] = useState([]);
  const [addLoading, setAddLoading] = useState(false);
  const [foodTypes, setFoodTypes] = useState([]);
  const [picture, setPicture] = useState({
    zoom: 2,
    croppedImg: null,
    type: "png",
    cropperOpen: false,
    img: null,
  });

  const [file, setFile] = useState(null);
  const [open, setOpen] = useState(false);

  let editor = "";

  const setEditorRef = (ed) => {
    editor = ed;
  };

  const handleImageChange = (e) => {
    const fileInner = e.target.files[0];

    if (!fileInner) return;

    const validTypes = ["image/png", "image/jpg", "image/jpeg"];
    if (!validTypes.includes(fileInner.type)) {
      notification.error(t("PLEASE_UPDATE_VALID_IMAGE"));
      return;
    }
    const maxSize = 2 * 1024 * 1030;
    if (fileInner.size > maxSize) {
      notification.error(t("FILE_SIZE_SHOULD_2MB"));
      return;
    }
    setPicture({
      ...picture,
      imageName: e.target.files[0].name,
      img: URL.createObjectURL(e.target.files[0]),
      type: e.target.files[0].type,
      cropperOpen: true,
    });
    setOpen(true);
    clearErrors("file");
    setFile(e.target.files[0]);
  };



  const handleSave = async (e) => {
    if (setEditorRef) {
      const canvasScaled = editor.getImageScaledToCanvas();
      const croppedImg = canvasScaled.toDataURL();
      setPicture({
        ...picture,
        cropperOpen: false,
        img: null,
        croppedImg,
      });
      setOpen(false);
    }
  };

  const handleSlider = (event, value) => {
    setPicture({
      ...picture,
      zoom: value,
    });
  };

  const handleCancel = () => {
    setOpen(false);
    setPicture({
      ...picture,
      cropperOpen: false,
    });
  };

  // const submitSubCategoryImage = async (file, url) => {
  //   const filesReader = new FileReader();
  //   if (file && picture?.croppedImg) {
  //     const response = await fetch(picture.croppedImg);
  //     const newData = await response.blob();
  //     const file = new File([newData], picture.imageName, {
  //       type: newData.type,
  //     });

  //     filesReader.readAsArrayBuffer(file);
  //     filesReader.onloadend = async () => {
  //       const binaryData = filesReader.result;
  //       const contentType = file.type;
  //       const resp = await axios.put(url, binaryData, {
  //         headers: {
  //           "Content-Type": contentType
  //             ? contentType
  //             : "application/octet-stream",
  //         },
  //       });
  //       if (resp?.status !== 200) {
  //         return notification.error("files upload error");
  //       }
  //     };
  //   }
  // };
  // const preassignUrlApi = async (types) => {
  //   try {
  //     const payloadPre = {
  //       contentType: types,
  //       folder: "sub-category",
  //     };
  //     const path = apiPath.generatePreSignUrl;
  //     const result1 = await apiPost(path, payloadPre);
  //     console.log("preassignUrlApi", result1)
  //     if (result1?.data?.success) {
  //       return { key: result1?.data.results.key, url: result1?.data.results.url };
  //     }
  //   } catch (error1) {
  //     console.error("error in get sub-category limit edit list==>>>>", error1.message);
  //   }
  // };


  const onSubmit = async (data) => {
    setAddLoading(true);
    // let keys = "";
    // if (file && picture?.croppedImg) {
    //   if (picture?.croppedImg && file) {
    //     try {
    //       const { key, url } = await preassignUrlApi(picture?.type);
    //       submitSubCategoryImage(file, url);
    //       keys = key;
    //     } catch (error1) {
    //       console.error(
    //         "error in get sub-category limit edit list==>>>>",
    //         error1.message
    //       );
    //     }
    //   }
    // } else if (picture?.deleted) {
    //   keys = "deleted";

    // }
    try {

      // const res = !isEmpty(selectedItem) ? await apiPut(apiPath.subCategory + "/" + selectedItem?._id,
      //   { ...data, category: data?.category?.value, file: file }) : await apiPost(apiPath.subCategory,
      //     { ...data, category: data?.category?.value, file: file });
      // const payload = { ...data, category: data?.category?.value, file: file }
      const formData = new FormData();
      formData.append('name', data?.name);
      formData.append('category', data?.category?.value);
      formData.append('foodTypeId', data?.foodType?.value);
      formData.append('file', file)
      const res = !isEmpty(selectedItem) ? await apiPut(apiPath.subCategory + "/" + selectedItem?._id,
        formData) : await apiPost(apiPath.subCategory, formData);
      if (res.data.success) {
        getSubCategory();
        handleCategory(false);
        notification.success(res?.data?.message);
      } else {
        notification.error(res?.data?.message);
      }
    } catch (err) {
      console.error("err:", err);
    } finally {
      setAddLoading(false);
    }
  };

  const handleDeleteFile = () => {
    setFile(null);
    setPicture({ croppedImg: "", deleted: true });
  }

  const getCategories = async () => {
    try {
      const res1 = await apiGet(apiPath.categoryList);
      if (res1?.data?.success) {
        setOptions(
          res1.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
      }
    } catch (err) {
      console.log("error>>", err.message);
    }
  };

  const getAllFoodTypes = async () => {
    try {
      const path = apiPath.foodTypeList;
      const result = await apiGet(path);
      if (result.data.success) {
        setFoodTypes(
          result.data.results.map((item) => {
            return { label: item.name, value: item._id };
          })
        );
        //  const foodTypes = foodTypes.find((item) => item._id === foodTypeId) 
      }
    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };


  useEffect(() => {
    setValue("foodType", foodTypes?.find((item) => item.value === selectedItem.foodTypeId));
  }, [foodTypes])

  useEffect(() => {
    if (!isEmpty(selectedItem)) {
      setValue("category", { label: selectedItem?.categoryDetails?.name, value: selectedItem?.categoryDetails?._id });
      setValue("name", selectedItem?.name);

      setPicture({
        ...picture,
        croppedImg: selectedItem?.file,
      });
    }
    getCategories();
    getAllFoodTypes()
  }, []);
  return (
    <div>
      <div className="overflow-y-auto justify-center  fixed inset-0 z-50 flex overflow-x-hidden items-center outline-none focus:outline-none">
        <div className="relative max-w-sm my-6 mx-auto  w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0  relative flex flex-col  shadow-lg outline-none rounded-lg w-full bg-bg  focus:outline-none">
              <div className="flex dark:bg-LightBlue border-solid items-center  p-5 border-b justify-between border-slate-200 rounded-t">
                {type !== "view" && <h3 className="text-xl font-semibold text-text ">{isEmpty(selectedItem) ? t("ADD_SUB_CATEGORY") : t("EDIT_SUB_CATEGORY")}</h3>}
                {type === "view" && <h3 className="text-xl font-semibold text-text ">{t("VIEW_SUB_CATEGORY")}</h3>}
                <button
                  className=" ml-auto justify-center text-text  border-2 items-center h-8 w-8  float-right flex rounded-full text-3xl leading-none outline-none font-extralight focus:outline-none"
                  onClick={() => {
                    handleCategory(false);
                    setSelectedItem({});
                  }}
                >
                  <span className=" text-text   text-4xl " title="Close">
                    ×
                  </span>
                </button>
              </div>
              <div className="p-6 relative   flex-auto">
                <div className="">

                  <div className="px-2 mb-2">
                    {/* Label */}
                    <label className="text-gray900 block font-medium text-sm mb-2">
                      {t("SELECT_FOOD_TYPE")}
                      <span className="text-red-500">*</span>
                    </label>

                    {/* Controller for React Hook Form */}
                    <Controller
                      name="foodType"
                      control={control}
                      rules={{
                        required: t("FOOD_TYPE_IS_REQUIRED"),
                      }}
                      render={({ field }) => (
                        <Select
                          {...field}
                          className="relative w-full group"
                          isDisabled={type === "view"}
                          placeholder={
                            <span className="text-gray400 ">
                              {t("SELECT_FOOD_TYPE")} <span className="text-red-500">*</span>
                            </span>
                          }
                          options={foodTypes}
                          styles={{
                            control: (baseStyles, state) => ({
                              ...baseStyles,
                              borderRadius: "0.5rem",
                              borderWidth: "2px",
                              borderColor: state.isFocused ? "#2563EB" : "#D1D5DB", // Tailwind blue-600 or gray-300
                              boxShadow: state.isFocused ? "0 0 0 1px #2563EB" : "none",
                              height: "3.5rem",
                              minHeight: "3.5rem",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#9CA3AF", // Tailwind gray-400
                            }),
                          }}
                        />
                      )}
                    />

                    {/* Error message */}
                    <ErrorMessage message={errors?.category?.message} />
                  </div>

                  <div className="px-2 mb-2">
                    <label className="text-gray900 block font-medium text-sm mb-2 ">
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
                              borderRadius: "0.5rem",
                              height: "8px",
                              borderWidth: "2px",
                              backgroundColor: "var(--bg)",
                            }),
                          }}
                          options={options}
                        />
                      )}
                    />
                    <ErrorMessage message={errors?.category?.message} />
                  </div>



                  <div className="px-2 mb-2">
                    <OInputSubCategoryField
                      name="name"
                      inputLabel={
                        <>
                          {t("SUB_CATEGORY_NAME")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      type="text"
                      disable={type === "view"}
                      autoFocus
                      wrapperClassName={"relative z-0 group w-full"}
                      register={register("name", {
                        required: t("SUB_CATEGORY_NAME_IS_REQUIRED"),
                        validate: (val) => helpers.CheckOnlySpace(val),
                      })}
                      errors={errors}
                    />
                  </div>

                  <div className="flex mb-0 justify-center">
                    <div className="md:px-8 py-4 px-4">
                      <div className="relative">
                        <label className="text-sm text-gray900 block mb-2 font-medium w-auto">
                          {t("SUB_CATEGORY_IMAGE")}
                        </label>

                        <div className="relative">
                          <input
                            type="file"
                            disabled={type === "view"}
                            name="profilePic"
                            accept="image/png, image/jpg, image/jpeg"
                            ref={profilePicRef}
                            onChange={handleImageChange}
                            className="hidden"
                          />
                          <OSubCategoryImage
                            className="w-24 h-24"
                            alt=""
                            src={picture.croppedImg || "/images/user.png"}
                            style={{ borderRadius: "50%" }}
                          />
                          <AiFillCamera
                            className="bg-gray-100 absolute w-4 rounded-xl cursor-pointer"
                            onClick={() => profilePicRef?.current?.click()}
                            style={{
                              height: "1.5rem",
                              background: "",
                              width: "1.5rem",
                              right: "24px",
                              padding: "1px",
                              bottom: "0px",
                            }}
                          />

                          {/* Conditional render for delete icon */}
                          {picture.croppedImg && (
                            <AiOutlineDelete
                              className="bg-red-500 absolute rounded-full top-0 right-0 w-5 h-5 text-text  cursor-pointer"
                              onClick={handleDeleteFile}
                              style={{
                                right: "4px",
                                top: "4px",
                              }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="justify-center dark:bg-LightBlue border-t p-6 border-solid flex items-center border-slate-200 rounded-b">
                <button
                  title={t("O_BACK")}
                  className="text-text  bg-[#E1E1E1] font-normal px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
                  type="button"
                  onClick={() => {
                    handleCategory(false);
                    setSelectedItem({});
                  }}
                >
                  {t("O_BACK")}
                </button>
                {addLoading ? (
                  <div className="spinner-container  active:bg-emerald-600 bg-LightBlue text-text  font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150">
                    <div className="loading-spinner"></div>
                  </div>
                ) : (
                  type !== "view" && (
                    <button
                      title={t("O_SUBMIT")}
                      className="bg-btnBg text-text   active:bg-emerald-600 font-normal text-sm px-6 flex gap-2 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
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

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {picture.cropperOpen && (
              <div className="pb-0 bg-bg shadow-lg mt-[30px]">
                <AvatarEditor
                  ref={setEditorRef}
                  height={200}
                  border={50}
                  rotate={0}
                  image={picture.img}
                  width={200}
                  color={[255, 255, 255, 0.6]}
                  scale={picture.zoom}
                  sc
                  className="m-auto mb-4"
                />
                <Slider
                  aria-label="raceSlider"
                  min={1}

                  step={0.1}
                  max={10}
                  value={picture.zoom}
                  onChange={handleSlider}
                />
                <div className="flex items-center justify-center  border-solid border-slate-200 rounded-b p-6 border-t ">
                  <button
                    type="button"
                    className="text-text  px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6 bg-[#E1E1E1] font-normal  ease-linear transition-all duration-150"
                    onClick={handleCancel}
                  >
                    {t("CANCEL")}
                  </button>
                  <button
                    className=" bg-gradientTo cursor-pointer  text-text  active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
                    onClick={handleSave}
                    type="submit"
                  >
                    {t("O_SAVE")}
                  </button>
                </div>
              </div>
            )}
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SubCategoryAdd;
