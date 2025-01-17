import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { apiGet, apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import Select from "react-select";
import { isEmpty } from "lodash";
import helpers from "utils/helpers";
import OImage from "components/reusable/OImage";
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
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);
  const [options, setOptions] = useState([]);
  const [picture, setPicture] = useState({
    zoom: 2,
    croppedImg: null,
    type: "png",
    cropperOpen: false,
    img: null,
  });
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState(null);

  let editor = "";

  const handleFileChange = (e) => {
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
      cropperOpen: true,
      imageName: e.target.files[0].name,
      img: URL.createObjectURL(e.target.files[0]),  
      type: e.target.files[0].type,
    });
    setFile(e.target.files[0]);
    setOpen(true);
    clearErrors("file");
  };

  const setEditorRef = (ed) => {
    editor = ed;
  };

  const handleSlider = (event, value) => {
    setPicture({
      ...picture,
      zoom: value,
    });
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

  const handleCancel = () => {
    setPicture({
      ...picture,
      cropperOpen: false,
    });
    setOpen(false);
  };

  const submitImage = async (file, url) => {
    const filesReader = new FileReader();
    if (file && picture?.croppedImg) {
      const response = await fetch(picture.croppedImg);
      const newData = await response.blob();
      const file = new File([newData], picture.imageName, {
        type: newData.type,
      });

      filesReader.readAsArrayBuffer(file);
      filesReader.onloadend = async () => {
        const binaryData = filesReader.result;
        const contentType = file.type;
        const resp = await axios.put(url, binaryData, {
          headers: {
            "Content-Type": contentType
              ? contentType
              : "application/octet-stream",
          },
        });
        if (resp?.status !== 200) {
          return notification.error("files upload error");
        }
      };
    }
  };
  const preassignUrlApi = async (types) => {
    try {
      const payloadPre = {
        contentType: types,
        folder: "sub-category",
      };
      const path = apiPath.generatePreSignUrl;
      const result = await apiPost(path, payloadPre);
      if (result?.data?.success) {
        return { key: result?.data.results.key, url: result?.data.results.url };
      }
    } catch (error) {
      console.error("error in get sub-category limit edit list==>>>>", error.message);
    }
  };
  const onSubmit = async (data) => {
    setAddMerchantLoading(true);
    let keys = "";
    if (file && picture?.croppedImg) {
      if (picture?.croppedImg && file) {
        try {
          const { key, url } = await preassignUrlApi(picture?.type);
          submitImage(file, url);
          keys = key;
        } catch (error) {
          console.error(
            "error in get sub-category limit edit list==>>>>",
            error.message
          );
        }
      }
    } else if (picture?.deleted) {
      keys = "deleted";

    }
    try {
      const res = !isEmpty(selectedItem) ? await apiPut(apiPath.subCategory + "/" + selectedItem?._id, { ...data, category: data?.category?.value, file: keys || undefined, }) : await apiPost(apiPath.subCategory, { ...data, category: data?.category?.value, file: keys || undefined, });
      if (res.data.success) {
        handleCategory(false);
        getSubCategory();
        notification.success(res?.data?.message);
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

  const handleDeleteImage = () => {
    setFile(null);
    setPicture({ croppedImg: "", deleted: true });
  }
  useEffect(() => {
    if (!isEmpty(selectedItem)) {
      setValue("name", selectedItem?.name);
      setValue("category", { label: selectedItem?.categoryDetails?.name, value: selectedItem?.categoryDetails?._id });
      getCategories();
      setPicture({
        ...picture,
        croppedImg: selectedItem?.file,
      });
    }
  }, []);

  return (
    <div>
      <div className="justify-center overflow-y-auto items-center flex overflow-x-hidden fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative my-6 mx-auto max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0  shadow-lg rounded-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
              <div className="dark:bg-LightBlue flex border-solid items-center dark:text-white p-5 border-b justify-between border-slate-200 rounded-t">
                {type !== "view" && <h3 className="text-xl font-semibold">{isEmpty(selectedItem) ? t("ADD_SUB_CATEGORY") : t("EDIT_SUB_CATEGORY")}</h3>}
                {type === "view" && <h3 className="text-xl font-semibold">{t("VIEW_SUB_CATEGORY")}</h3>}
                <button
                  className=" ml-auto flex justify-center float-right rounded-full text-black border-2 items-center h-8 w-8  text-3xl leading-none outline-none font-extralight focus:outline-none"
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
              <div className="relative flex-auto p-6 dark:bg-gray-800">
                <div className="">
                  <div className="px-2 mb-2">
                    <label className="block font-medium mb-2 text-sm text-gray-900 dark:text-white">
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

                  <div className="flex justify-center mb-0">
                    <div className="md:px-8 py-4 px-4">
                      <div className="relative">
                        <label className="text-sm block mb-2 text-gray-900 font-medium dark:text-white w-auto">
                          {t("SUB_CATEGORY_IMAGE")}
                        </label>

                        <div className="relative">
                          <input
                            type="file"
                            accept="image/png, image/jpg, image/jpeg"
                            disabled={type === "view"}
                            name="profilePic"
                            ref={profilePicRef}
                            onChange={handleFileChange}
                            className="hidden"
                          />
                          <OImage
                            className="w-24 h-24"
                            alt=""
                            src={picture.croppedImg || "/images/user.png"}
                            style={{ borderRadius: "50%" }}
                          />
                          <AiFillCamera
                            className="bg-gray-100 absolute w-4 rounded-xl cursor-pointer"
                            onClick={() => profilePicRef?.current?.click()}
                            style={{
                              width: "1.5rem",
                              height: "1.5rem",
                              background: "",
                              right: "24px",
                              padding: "1px",
                              bottom: "0px",
                            }}
                          />

                          {/* Conditional render for delete icon */}
                          {picture.croppedImg && (
                            <AiOutlineDelete
                              className="bg-red-500 absolute top-0 right-0 w-5 h-5 rounded-full text-white cursor-pointer"
                              onClick={handleDeleteImage}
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


      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {picture.cropperOpen && (
              <div className="pb-0 bg-white shadow-lg mt-[30px]">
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
                    className="text-black    px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6 bg-[#E1E1E1] font-normal  ease-linear transition-all duration-150"
                    type="button"
                    onClick={handleCancel}
                  >
                    {t("CANCEL")}
                  </button>
                  <button
                    className=" bg-gradientTo cursor-pointer  text-white active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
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
