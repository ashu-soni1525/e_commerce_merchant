import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import { isEmpty } from "lodash";
import {
  Dialog,
  DialogContent,
  DialogContentText,
  Slider,
} from "@mui/material";
import AvatarEditor from "react-avatar-editor";
import OImage from "components/reusable/OImage";
import { AiFillCamera } from "react-icons/ai";
import axios from "axios";
import ColorButton from "./ColorButton";
import helpers from "utils/helpers";

const CategoryAdd = ({
  allCountry,
  handleCategory,
  selectedItem,
  setSelectedItem,
  type,
}) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,

    clearErrors,
    setValue,
    setError,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });
  const profilePicRef = useRef();
  const [file, setFile] = useState(null);

  const notification = useToastContext();
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);
  const [color, setColor] = useState(selectedItem?.colorCode || "#03af69");

  const [open, setOpen] = useState(false);

  let editor = "";
  const [picture, setPicture] = useState({
    zoom: 2,
    croppedImg: null,
    type: "png",
    cropperOpen: false,
    img: null,
  });

  const handleSlider = (event, value) => {
    setPicture({
      ...picture,
      zoom: value,
    });
  };
  const setEditorRef = (ed) => {
    editor = ed;
  };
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
      img: URL.createObjectURL(e.target.files[0]),
      cropperOpen: true,
      imageName: e.target.files[0].name,
      type: e.target.files[0].type,
    });
    setOpen(true);
    setFile(e.target.files[0]);
    clearErrors("file");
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

  const preassignUrlApi = async (types) => {
    try {
      const payloadPre = {
        contentType: types,
        folder: "category",
      };
      const path = apiPath.generatePreSignUrl;
      const result = await apiPost(path, payloadPre);
      if (result?.data?.success) {
        return { key: result?.data.results.key, url: result?.data.results.url };
      }
    } catch (error) {
      console.error("error in get player limit edit list==>>>>", error.message);
    }
  };

  const handleCancel = () => {
    setPicture({
      ...picture,
      cropperOpen: false,
    });
    setOpen(false);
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
            "error in get player limit edit list==>>>>",
            error.message
          );
        }
      }
    }
    try {
      const res = !isEmpty(selectedItem)
        ? await apiPut(apiPath.category + "/" + selectedItem?._id, {
            ...data,
            colorCode: color,
            file: keys || undefined,
          })
        : await apiPost(apiPath.category, {
            ...data,
            colorCode: color,
            file: keys || undefined,
          });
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

  useEffect(() => {
    if (!isEmpty(selectedItem)) {
      setValue("categoryType", selectedItem?.categoryType);
      setValue("name", selectedItem?.name);
      setPicture({
        ...picture,
        croppedImg: selectedItem?.file,
      });
    }
  }, []);

  return (
    <div>
      <div className="flex overflow-x-hidden overflow-y-auto fixed  items-center inset-0 z-50 outline-none focus:outline-none justify-center">
        <div className="my-6 relative max-w-sm w-[90%]  mx-auto">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative focus:outline-none flex flex-col w-full bg-white outline-none ">
              <div className="dark:text-white flex items-center justify-between dark:bg-LightBlue p-5 border-b border-solid border-slate-200 rounded-t">
                {type === "view" && (
                  <h3 className="text-xl font-semibold">
                    {t("VIEW_CATEGORY")}
                  </h3>
                )}
                {type !== "view" && (
                  <h3 className="text-xl font-semibold">
                    {isEmpty(selectedItem)
                      ? t("ADD_CATEGORY")
                      : t("EDIT_CATEGORY")}
                  </h3>
                )}
                <button
                  className=" ml-auto flex items-center justify-center  text-black border-2   h-8 w-8 rounded-full float-right text-3xl leading-none font-extralight outline-none focus:outline-none"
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
                  <div className="px-2 mb-5">
                    <label
                      htmlFor="classification"
                      className="block mb-2 font-medium text-sm text-gray-900 dark:text-white"
                    >
                      {t("CLASSIFICATION_OF_CATGORY")}
                      {<span className="text-red-500">*</span>}
                    </label>
                    <select
                      id="categoryType"
                      className="block p-2 w-full text-sm bg-transparent border-2 dark:border-[#fff] border-[#DFDFDF] rounded-lg  dark:text-[#A5A5A5] dark:border-gray-600"
                      name="categoryType"
                      {...register("categoryType", {
                        required: t("CLASSIFICATION_IS_REQUIRED"),
                      })}
                      placeholder=" "
                      disabled={type === "view"}
                    >
                      <option value="">{t("SELECT_CLASSIFICATION")}</option>
                      <option value="hire">{t("HIRING")}</option>
                      <option value="buy">{t("BUYING")}</option>
                    </select>
                    <ErrorMessage message={errors?.categoryType?.message} />
                  </div>
                  <div className="px-2">
                    <OInputField
                      name="name"
                      maxLength={15}
                      disable={type === "view"}
                      inputLabel={
                        <>
                          {t("CATEGORY_NAME")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      wrapperClassName={"relative z-0 mb-2 w-full group"}
                      type="text"
                      register={register("name", {
                        required: t("CATEGORY_NAME_IS_REQUIRED"),

                        maxLength: {
                          value: 15,
                          message: t("MAXIMUM_LENGTH_MUST_BE_15"),
                        },
                        minLength: {
                          value: 2,
                          message: t("MINIMUM_LENGTH_MUST_BE_2"),
                        },
                        validate: (val) => helpers.CheckOnlySpace(val),
                      })}
                      autoFocus
                      errors={errors}
                    />
                  </div>
                  <div className="px-2 pb-3 py-2">
                    <label
                      htmlFor="classification"
                      className=" text-sm block mb-1 font-medium text-gray-900 dark:text-white"
                    >
                      {t("BACKGROUND_COLOR")}
                    </label>

                    <ColorButton
                      editColor={selectedItem?.color}
                      viewType={type === "view"}
                      color={color}
                      setColor={setColor}
                    />
                  </div>
                  <div className="flex justify-center mb-0">
                    <div className="md:px-8 py-4 px-4">
                      <div className="relative ">
                        <label className="block mb-2 text-sm  text-gray-900 font-medium dark:text-white w-auto">
                          {t("CATEGORY_IMAGE")}{" "}
                          <span className="text-red-500">*</span>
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
                            className=" bg-gray-100  absolute w-4 rounded-xl cursor-pointer"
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
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <ErrorMessage message={errors?.file?.message} />
                  </div>
                </div>
              </div>
              <div className="border-solid border-slate-200 dark:bg-LightBlue flex items-center justify-center p-6 border-t rounded-b">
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
                      onClick={handleSubmit(onSubmit, () => {
                        if (isEmpty(picture?.croppedImg)) {
                          return setError("file", {
                            type: "png",
                            message: "Please select category image.",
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

export default CategoryAdd;
