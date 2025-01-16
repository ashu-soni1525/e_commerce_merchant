import useToastContext from "hooks/useToastContext";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import { isEmpty } from "lodash";
import { Dialog, DialogContent, DialogContentText, Slider } from "@mui/material";
import AvatarEditor from "react-avatar-editor";
import helpers from "utils/helpers";

const LanguageAdd = ({ getAllLangauge, handleCategory, selectedItem, setSelectedItem, type }) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });
 
  const notification = useToastContext();
  const [open, setOpen] = useState(false);
  const [addMerchantLoading, setAddMerchantLoading] = useState(false);

  let editor = "";
  const [picture, setPicture] = useState({
    cropperOpen: false,
    img: null,
    zoom: 2,
    croppedImg: null,
    type: "png",
  });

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
        img: null,
        cropperOpen: false,
        croppedImg,
      });
      setOpen(false);
    }
  };


  const onSubmit = async (data) => {
    
    setAddMerchantLoading(true);
    
    try {
  
      const payload = { ...data};
  
      // Determine whether to update or create
      const apiCall = !isEmpty(selectedItem)
        ? apiPut(`${apiPath.language}/${selectedItem?._id}`, payload)
        : apiPost(apiPath.language, payload);
  
      // Make the API call
      const res = await apiCall;
  
      // Handle response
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
      <div className="flex overflow-x-hidden overflow-y-auto fixed justify-center items-center inset-0 z-50 outline-none focus:outline-none">
        <div className="my-6 mx-auto relative max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
              <div className="dark:text-white flex items-center justify-between dark:bg-LightBlue p-5 border-b border-solid border-slate-200 rounded-t">
                {type === "view" && <h3 className="text-xl font-semibold">{t("VIEW_LANGUAGE")}</h3>}
                {type !== "view" && <h3 className="text-xl font-semibold">{isEmpty(selectedItem) ? t("ADD_LANGUAGE") : t("EDIT_LANGUAGE")}</h3>}
                <button
                  className=" ml-auto flex items-center justify-center  text-black border-2 rounded-full  h-8 w-8 float-right text-3xl leading-none font-extralight outline-none focus:outline-none"
                  onClick={() => {
                    setSelectedItem({});
                    handleCategory(false);
                  }}
                >
                  <span className=" text-[#B8BBBF]  text-4xl " title="Close">
                    ×
                  </span>
                </button>
              </div>
              <div className="relative p-6 flex-auto dark:bg-gray-800">
                <div className="">
                  <div className="px-2">
                    <OInputField
                      name="title"
                      disable={type === "view"}
                      maxLength={15}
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
                      autoFocus
                      errors={errors}
                    />
                  </div>
                  <div className="px-2">
                    <OInputField
                      name="code"
                      disable={type === "view"}
                      maxLength={15}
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
      <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {picture.cropperOpen && (
              <div className="pb-0 bg-white shadow-lg mt-[30px]">
                <AvatarEditor ref={setEditorRef} height={200} border={50} image={picture.img} width={200} color={[255, 255, 255, 0.6]} rotate={0} scale={picture.zoom} sc className="m-auto mb-4" />
                <Slider aria-label="raceSlider" min={1} max={10} value={picture.zoom} step={0.1} onChange={handleSlider} />
                <div className="flex items-center justify-center  border-solid border-slate-200 rounded-b p-6 border-t ">
                  <button className="text-black    px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6 bg-[#E1E1E1] font-normal  ease-linear transition-all duration-150" type="button" onClick={handleCancel}>
                    {t("CANCEL")}
                  </button>
                  <button
                    className=" bg-gradientTo cursor-pointer  text-white active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
                    type="submit"
                    onClick={handleSave}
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

export default LanguageAdd;
