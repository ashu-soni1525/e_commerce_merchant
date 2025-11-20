import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputCategoryField from "components/reusable/OInputField";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isEmpty } from "lodash";
import {
  Dialog,
  DialogContent,
  DialogContentText,
  Slider,
} from "@mui/material";
import AvatarEditor from "react-avatar-editor";
import OCategoryImage from "components/reusable/OImage";
import { AiFillCamera } from "react-icons/ai";
import axios from "axios";
import FormValidation from "utils/formValidation";

const CategoryAdd = ({
  allCountry, // function to refresh list (kept for backward compatibility)
  handleCategory, // function to close modal in parent
  selectedItem = {},
  setSelectedItem,
  type, // "view" | "create" | "edit"
  parentId, // if present, we are creating a subcategory under parentId
  onSuccess // callback after successful create/edit
}) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    clearErrors,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });

  const notification = useToastContext();
  const queryClient = useQueryClient();

  const profilePicRef = useRef();
  const [file, setFile] = useState(null);
  const formValidation = FormValidation()

  const [addCategoryLoading, setAddCategoryLoading] = useState(false);

  const [open, setOpen] = useState(false);

  let editor = null;
  const [picture, setPicture] = useState({
    zoom: 2,
    croppedImg: null,
    type: "png",
    cropperOpen: false,
    img: null,
  });

  const setEditorRef = (ed) => {
    editor = ed;
  };

  const handleSlider = (event, value) => {
    setPicture((p) => ({ ...p, zoom: value }));
  };

  const handleCategoryFileChange = (e) => {
    const fileInner = e.target.files[0];

    if (!fileInner) return;

    const validTypes = ["image/png", "image/jpg", "image/jpeg"];
    if (!validTypes.includes(fileInner.type)) {
      notification.error(t("PLEASE_UPDATE_VALID_IMAGE"));
      return;
    }
    const maxSize = 2 * 1024 * 1024;
    if (fileInner.size > maxSize) {
      notification.error(t("FILE_SIZE_SHOULD_2MB"));
      return;
    }
    setPicture((p) => ({
      ...p,
      img: URL.createObjectURL(e.target.files[0]),
      cropperOpen: true,
      imageName: e.target.files[0].name,
      type: e.target.files[0].type,
    }));
    clearErrors("file");
    setFile(e.target.files[0]);
    setOpen(true);
  };
  const handleSave = async (e) => {
    if (editor) {
      const canvasScaled = editor.getImageScaledToCanvas();
      const croppedImg = canvasScaled.toDataURL();
      setOpen(false);
      setPicture((p) => ({
        ...p,
        cropperOpen: false,
        img: null,
        croppedImg,
      }));
    }
  };

  const handleCancel = () => {
    setOpen(false);
    setPicture((p) => ({
      ...p,
      cropperOpen: false,
    }));
  };

  function buildFormData(data, fileKey, fileValue) {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (typeof value === "object" && !(value instanceof File)) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      }
    });

    if (fileValue) {
      formData.append(fileKey, fileValue);
    }

    return formData;
  }



  // const queryClient = useQueryClient();

  const saveCategoryMutation = useMutation({
    mutationFn: async ({ data, file, parentId, type, selectedItem }) => {

      // ensure parentId exists in data
      if (parentId && !data.parentId) data.parentId = parentId;

      const payload = buildFormData(data, "image", file);

      // edit
      if (type === "edit" && selectedItem?._id) {
        return await apiPut(`${apiPath.updateCategory}/${selectedItem._id}`, payload);
      }

      // create
      return await apiPost(apiPath.addCategory, payload);
    },

    onSuccess: (res) => {
      notification.success(res?.data?.message || t("SAVED"));

      // refresh category list
      queryClient.invalidateQueries(["categories"]);

      // modal close
      handleCategory(false);
      setSelectedItem({});
      onSuccess && onSuccess();
    },

    onError: () => {
      notification.error(t("SAVE_FAILED"));
    }
  });

  const onSubmit = (data) => {
    saveCategoryMutation.mutate({
      data,
      file,
      parentId,
      type,
      selectedItem
    });

  };
  console.log("slecteditem", selectedItem);


  useEffect(() => {
    if (!isEmpty(selectedItem) && selectedItem?._id) {
      setValue("name", selectedItem?.name);
      setValue("categoryType", selectedItem?.categoryType);
      setPicture((p) => ({
        ...p,
        croppedImg: selectedItem?.image,
      }));
    } else {
      // clear form if creating
      setValue("name", "");
      setValue("categoryType", "");
      setPicture((p) => ({
        ...p,
        croppedImg: null,
      }));
    }
    // if parentId present and creating, we can show info to user
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedItem, parentId]);

  return (
    <div>
      {/* modal content (kept your existing layout) */}
      <div className="flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 items-center justify-center">
        <div className="my-6 relative max-w-sm w-[90%] mx-auto">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 focus:outline-none rounded-lg shadow-lg relative flex flex-col w-full bg-bg">
              <div className="items-center justify-between flex p-5 border-b">
                <h3 className="text-xl font-semibold text-text ">
                  {type === "view"
                    ? t("VIEW_CATEGORY")
                    : isEmpty(selectedItem) || !selectedItem?._id
                      ? t("ADD_CATEGORY")
                      : t("EDIT_CATEGORY")}
                </h3>
                <button
                  onClick={() => {
                    handleCategory && handleCategory(false);
                    setSelectedItem && setSelectedItem({});
                  }}
                  className=" text-text border-2 items-center justify-center h-8 w-8 rounded-full"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>

              <div className="p-6 flex-auto ">
                <div className="">
                  {parentId && (
                    <div className="mb-3 text-sm text-gray-600">
                      {t("CREATING_UNDER")}: {selectedItem?.parentNode?.name || parentId}
                    </div>
                  )}

                  <div className="px-2">
                    <OInputCategoryField
                      name="name"
                      maxLength={50}
                      disable={type === "view"}
                      inputLabel={
                        <>
                          {t("CATEGORY_NAME")}
                          <span className="text-red-500">*</span>
                        </>
                      }
                      type="text"
                      wrapperClassName={"relative z-0 mb-2 w-full group"}
                      register={register("name", formValidation.categoryTitle)}
                      autoFocus
                      errors={errors}
                    />
                  </div>

                  <div className="flex justify-center mb-0">
                    <div className="md:px-8 py-4 px-4">
                      <div className="relative">
                        <label className="text-gray900 block mb-2 text-sm font-medium w-auto">
                          {t("CATEGORY_IMAGE")}
                        </label>

                        <div className="relative">
                          <input
                            type="file"
                            disabled={type === "view"}
                            name="profilePic"
                            accept="image/png, image/jpg, image/jpeg"
                            ref={profilePicRef}
                            onChange={handleCategoryFileChange}
                            className="hidden"
                          />
                          <OCategoryImage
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
                              width: "1.5rem",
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

              <div className="flex items-center justify-center p-6 border-t">
                <button
                  className="text-text bg-[#E1E1E1] px-6 py-2.5 rounded mr-6"
                  onClick={() => {
                    setSelectedItem({});
                    handleCategory && handleCategory(false);
                  }}
                  type="button"
                >
                  {t("O_BACK")}
                </button>

                {addCategoryLoading ? (
                  <div className="spinner-container bg-LightBlue text-text px-8 py-2.5 rounded">
                    <div className="loading-spinner"></div>
                  </div>
                ) : (
                  type !== "view" && (
                    <button
                      className="bg-btnBg text-text px-6 py-2.5 rounded"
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

      <div className="opacity-25 z-40 fixed inset-0 bg-black" />

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {picture.cropperOpen && (
              <div className="shadow-lg pb-0 bg-bg mt-[30px]">
                <AvatarEditor
                  ref={setEditorRef}
                  height={200}
                  border={50}
                  rotate={0}
                  image={picture.img}
                  width={200}
                  color={[255, 255, 255, 0.6]}
                  scale={picture.zoom}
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
                <div className="flex items-center justify-center border-solid border-slate-200 rounded-b p-6 border-t ">
                  <button
                    className="text-text px-12 py-2.5 rounded mr-6 bg-[#E1E1E1]"
                    type="button"
                    onClick={handleCancel}
                  >
                    {t("CANCEL")}
                  </button>
                  <button
                    className="bg-gradientTo text-text px-8 py-2.5 rounded"
                    onClick={handleSave}
                    type="button"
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
