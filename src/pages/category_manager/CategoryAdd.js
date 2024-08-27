import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useContext, useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { apiGet, apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import Select from "react-select";
import { isEmpty } from "lodash";
import AuthContext from "context/AuthContext";
import { Dialog, DialogContent, DialogContentText, Slider } from "@mui/material";
import AvatarEditor from "react-avatar-editor";
import OImage from "components/reusable/OImage";
import { AiFillCamera } from "react-icons/ai";
import axios from "axios";
import helpers from "utils/helpers";

const CategoryAdd = ({ allCountry, handleCategory, selectedItem, setSelectedItem, type }) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    setValue, 
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });
  const profilePicRef = useRef();
  const notification = useToastContext();
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [key, setKey] = useState("");
  const [url, setURL] = useState("");
  const { updateProfile, user, updatePageName } = useContext(AuthContext);
  const [addMerchantLoading, setAddMerchantLoading] = useState(false); 

  let editor = "";
  const [picture, setPicture] = useState({
    cropperOpen: false,
    img: null,
    zoom: 2,
    croppedImg: null,
    type: "png"
  });

  const handleSlider = (event, value) => {
    setPicture({
      ...picture,
      zoom: value,
    });
  };

  const handleCancel = () => {
    setPicture({
      ...picture,
      cropperOpen: false,
    });
    setOpen(false);
  };

  const setEditorRef = (ed) => {
    editor = ed;
  };

  const handleSave =async (e) => {
    if (setEditorRef) {
      const canvasScaled = editor.getImageScaledToCanvas();
      const croppedImg = canvasScaled.toDataURL();
      setPicture({
        ...picture,
        img: null,
        cropperOpen: false,
        croppedImg,
      });
      setOpen(false);  
      if(croppedImg){
        try {
          const payloadPre = {
            contentType: picture?.type,
            folder: "category"
          }
          const path = apiPath.generatePreSignUrl
          const result = await apiPost(path, payloadPre)
          if (result?.data?.success) { 
            console.log("datataaa",result?.data);
            setKey(result?.data.results.key)
            setURL(result?.data.results.url)
          }
          
        } catch (error) {
          console.error('error in get player limit edit list==>>>>', error.message)
        }
      }
    }
    }; 

  const handleFileChange = (e) => {
    const url = URL.createObjectURL(e.target.files[0]);
    setPicture({
      ...picture,
      img: url,
      cropperOpen: true,
      imageName: e.target.files[0].name,
      type: e.target.files[0].type, 
    });
    setOpen(true);
    setFile(e.target.files[0])
  };

  const onSubmit = async (data) => {
    setAddMerchantLoading(true);
    try {
      const imageReader = new FileReader();
    if (picture?.croppedImg && file) {
      imageReader.readAsArrayBuffer(file);
      imageReader.onloadend = async () => {
        const binaryData = imageReader.result;
        const resp = await axios.put(url, binaryData, {
          headers: {
            "Content-Type": "application/octet-stream",
          },
        });
        if (resp?.status !== 200) {
          return notification.error("Image upload error");
        }
      };
    }
      const res = !isEmpty(selectedItem) ? await apiPut(apiPath.category + "/" + selectedItem?._id, { ...data, file: key || undefined }) : await apiPost(apiPath.category, { ...data, file: key || undefined });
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

  useEffect(() => {
    if (!isEmpty(selectedItem)) {
      setValue("name", selectedItem?.name);
      setValue("categoryType", selectedItem?.categoryType);
      setPicture({
        ...picture,
        croppedImg: selectedItem?.file
      })
    } 
  }, []);

  return (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative my-6 mx-auto max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
              <div className="dark:bg-LightBlue dark:text-white flex items-center justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                {type !== "view" && <h3 className="text-xl font-semibold">{isEmpty(selectedItem) ? t("ADD_CATEGORY") : t("EDIT_CATEGORY")}</h3>}
                {type === "view"&& <h3 className="text-xl font-semibold">{ t("VIEW_CATEGORY") }</h3>}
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
                  <div className="px-2 mb-5">
                    <label htmlFor="classification" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("CLASSIFICATION_OF_CATGORY")}
                      { <span className="text-red-500">*</span>}
                    </label>
                    <select
                      id="categoryType"
                      name="categoryType"
                      className="block p-2 w-full text-sm bg-transparent border-2 dark:border-[#fff] rounded-lg border-[#DFDFDF]  dark:text-[#A5A5A5] dark:border-gray-600"
                      placeholder=" "
                      disabled={type==="view"}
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
                  <div className="px-2">
                    <OInputField
                      name="name"
                      inputLabel={
                        <>
                          {t("CATEGORY_NAME")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      type="text"
                      autoFocus
                      wrapperClassName={"relative z-0 mb-2 w-full group"}
                      disable={type==="view"}
                      register={register("name", {
                        required: t("CATEGORY_NAME_IS_REQUIRED"), 
                        onChange: ({target:{value}})=> {
                          setValue("name", value.trim()) 
                        }, 
                      })}
                      errors={errors}
                    />
                  </div>
                  <div className="flex justify-center">
                  <div className="py-4 px-4 md:px-8">
                <div className="relative w-24 h-24 ">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white w-28">{t("CATEGORY_IMAGE")}</label>
                  <input disabled={type === "view"} type="file" accept="image/png, image/jpg, image/jpeg" name="profilePic" ref={profilePicRef} onChange={handleFileChange} className="hidden" />
                  <OImage src={picture.croppedImg || "/images/user.png"}  className="w-24 h-24" alt="" style={{ borderRadius: "50%" }} />
                  <AiFillCamera
                    className=" bg-gray-100  absolute w-4 rounded-xl cursor-pointer"
                    style={{
                      width: "1.5rem",
                      height: "1.5rem",
                      bottom: "-23px",
                      right: 0,
                      background: "",
                      padding: "1px",
                    }}
                    onClick={() => profilePicRef?.current?.click()}
                  />
                </div>
              </div>
                  </div>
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
                ) : (type !== "view" && 
                  <button
                    title={t("O_SUBMIT")}
                    className="bg-gradientTo text-white active:bg-emerald-600 font-normal text-sm px-6 flex gap-2 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
                    type="submit"
                    onClick={handleSubmit(onSubmit)}
                  >
                    {t("O_SUBMIT")}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black" />
      <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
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
      </Dialog>
    </div>
  );
};

export default CategoryAdd;
