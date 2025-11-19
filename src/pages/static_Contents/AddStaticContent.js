import React, { useState, useEffect, useContext } from "react";
import useToastContext from "hooks/useToastContext";
import { useForm, Controller } from "react-hook-form";
import { apiPost } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import formValidation from "utils/formValidation";
import { useLocation, useNavigate } from "react-router-dom";
import AuthContext from "context/AuthContext";
import ReactQuill from "react-quill";
import { isEmpty } from "lodash";
import OImage from "components/reusable/OImage";
import noImageFound from "../../assets/images/No-image-found.jpg";
import Select from "react-select";

const AddStaticContent = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    shouldFocusError: true,
  });


  const notification = useToastContext();
  const [content, setContent] = useState("");
  const [photo, setPhoto] = useState("");
  const { updatePageName } = useContext(AuthContext);
  const { state } = useLocation();
  const userTypes = state?.userTypes ?? [];
  const slugTypes = state?.slugTypes;

  const userTypeOptions = userTypes?.map(v => ({ value: v, label: v }));
  const slugTypeOptions = slugTypes?.map(v => ({ value: v, label: v }));



  const onSubmit = async (data) => {
    try {
      if (!isEmpty(content)) {
        const formData = new FormData();
        formData.append("title", data?.title);
        formData.append("description", content);
        // formData.append("StaticContentImage", photo);
        formData.append("type", 'user');
        formData.append("slug", 'terms-&-conditions');

        const res = await apiPost(apiPath.createStaticContent, formData);
        if (res?.data?.success === true) {
          navigate("/static-content");
          notification.success(res.data?.message);
        } else {
          notification.error(res?.data?.message);
        }
      } else {
        notification.error("Please enter description");
      }
    } catch (err) {
      console.error("err:", err);
    }
  };


  useEffect(() => {
    updatePageName(t("ADD_STATIC_CONTENT"));
  }, []);

  return (
    <>
      <div>

        <div className="bg-bg  ">
          <div className="px-3 py-4">
            <div className="bg-bg border border-border rounded-lg   dark:border-[#ffffff38]">
              <div className=" border-b-[#E3E3E3] grid 2xl:grid-cols-3 xl:grid-cols-2 lg:grid lg:grid-cols-1 gap-2 px-4 ">
                <div className="col-span-3 flex flex-wrap  items-center" />
              </div>
              <div className="flex   pl-5 pt-4">
                <strong className="text-text ">
                  {t("O_ADMIN_BLOG_IMAGE_SIZE_SUGGESTION")}
                </strong>
              </div>
              <div className="pl-5 pt-4 flex">
                <label className="mb-2 block pr-1 text-text ">
                  <strong>{t("UPLOAD_IMAGE")}</strong>
                </label>
                <input
                  type="file"
                  name="photo"
                  placeholder="Photo "
                  className="form-control text-text "
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={(event) => {
                    setPhoto(event?.target?.files[0]);
                  }}
                />
              </div>

              <div className="pl-5 pt-4 ">
                <OImage
                  className='w-30 h-30'
                  src={
                    typeof photo === "object"
                      ? URL.createObjectURL(photo)
                      : photo
                  }
                  fallbackUrl={noImageFound}
                />
              </div>
              <div className="p-5 shadow-md">
                <OInputField
                  wrapperClassName="relative z-0 mb-6 w-full group"
                  name="title"
                  inputLabel={
                    <>
                      {t("TITLE")}
                      <span className="text-red-500">*</span>
                    </>
                  }
                  type="text"
                  autoFocus
                  register={register("title", formValidation.title)}
                  errors={errors}
                />
                <div p-5>
                  <ReactQuill value={content} onChange={setContent} />
                </div>
              </div>
              {/* Controller for React Hook Form */}
              <div className='flex flex-row justify-between items-center gap-6 p-5'>
                <Controller
                  name="type"
                  control={control}
                  rules={{
                    required: t("USER_TYPE_REQUIRED"),
                  }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      className="relative w-full group text-text"
                      // isDisabled={viewType === "view"}
                      placeholder={
                        <span className="text-gray900 ">
                          {t("SELECT_USER_TYPE")} <span className="text-red-500">*</span>
                        </span>
                      }
                      options={userTypeOptions}
                      onChange={(selected) => field.onChange(selected.value)}
                      value={userTypeOptions?.find((opt) => opt.value === field.value)}
                      styles={{
                        control: (base, state) => ({
                          ...base,
                          borderRadius: "0.5rem",
                          borderWidth: "2px",
                          borderColor: state.isFocused ? "var(--border)" : "var(--border)",
                          // boxShadow: state.isFocused ? "0 0 0 1px #2563EB" : "none",                            height: "3.5rem",
                          minHeight: "3.5rem",
                          backgroundColor: "var(--bg)",
                        }),
                        placeholder: (base) => ({
                          ...base,
                          color: "var(--gray900)",
                        }),
                        singleValue: (base) => ({
                          ...base,
                          color: "var(--gray900)",
                        }),
                        menu: (base) => ({
                          ...base,
                          backgroundColor: "var(--bg)",

                        }),
                        menuList: (base) => ({
                          ...base,
                          backgroundColor: "var(--bg)",
                        }),

                      }}

                    />
                  )}
                />


                <Controller
                  name="slug"
                  control={control}
                  rules={{
                    required: t("SLUG_TYPE_REQUIRED"),
                  }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      className="relative w-full group text-text"
                      // isDisabled={viewType === "view"}
                      placeholder={
                        <span className="text-gray900 ">
                          {t("SELECT_SLUG_TYPE")} <span className="text-red-500">*</span>
                        </span>
                      }
                      options={slugTypeOptions}
                      onChange={(selected) => field.onChange(selected.value)}
                      value={slugTypeOptions?.find((opt) => opt.value === field.value)}
                      styles={{
                        control: (base, state) => ({
                          ...base,
                          borderRadius: "0.5rem",
                          borderWidth: "2px",
                          borderColor: state.isFocused ? "var(--border)" : "var(--border)",
                          // boxShadow: state.isFocused ? "0 0 0 1px #2563EB" : "none",                            height: "3.5rem",
                          minHeight: "3.5rem",
                          backgroundColor: "var(--bg)",
                        }),
                        placeholder: (base) => ({
                          ...base,
                          color: "var(--gray900)",
                        }),
                        singleValue: (base) => ({
                          ...base,
                          color: "var(--gray900)",
                        }),
                        menu: (base) => ({
                          ...base,
                          backgroundColor: "var(--bg)",

                        }),
                        menuList: (base) => ({
                          ...base,
                          backgroundColor: "var(--bg)",
                        }),

                      }}

                    />
                  )}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 border-t border-solid border-slate-200 rounded-b">
        <button
          className="text-text  bg-[#E1E1E1] font-normal px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
          type="button"
          onClick={() => navigate("/static-content")}
        >
          {t("O_BACK")}
        </button>

        <button
          className="bg-btnBg text-text   active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
          type="submit"
          onClick={handleSubmit(onSubmit)}
        >
          {t("O_ADD")}
        </button>
      </div>
    </>
  );
};

export default AddStaticContent;
