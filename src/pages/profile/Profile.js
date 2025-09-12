import React, { useContext, useRef, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AuthContext from "context/AuthContext";
import OButton from "components/reusable/OButton";
import { AiFillCamera } from "react-icons/ai";
import OImage from "components/reusable/OImage";
import { useTranslation } from "react-i18next";
import { preventMaxInput } from "utils/validations";
import formValidation from "../../utils/formValidation";
import OInputField from "components/reusable/OInputField";
import AvatarEditor from "react-avatar-editor";
import { Slider } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import apiPath from "utils/apiPath";
import { apiPost } from "utils/apiFetch";
import axios from "axios";
import ErrorMessage from "components/ErrorMessage";
import helpers from "utils/helpers";
import { useNavigate } from "react-router-dom";
import { IoCaretBackCircleOutline } from "react-icons/io5";

const Profile = () => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    watch,
    formState: { errors, isDirty },
  } = useForm({ mode: "onChange", shouldFocusError: true, defaultValues: {} });
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [key, setKey] = useState("");
  const [url, setURL] = useState("");
  const [updateProfileLoading, setUpdateProfileLoading] = useState(false);
  const { updateProfile, user, updatePageName } = useContext(AuthContext);
  const FormValidation = formValidation();
  const profilePicRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    reset({
      fullName: user.fullName,
      email: user.email,
      profilePic: user.profilePic,
    });
  }, [user]);

  let editor = "";
  const [picture, setPicture] = useState({
    cropperOpen: false,
    img: null,
    zoom: 2,
    croppedImg: user?.profilePic,
    type: "png",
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
      if (croppedImg) {
        try {
          const payloadPre = {
            contentType: picture?.type,
            folder: "admin",
          };
          const path = apiPath.generatePreSignUrl;
          const result = await apiPost(path, payloadPre);
          if (result?.data?.success) {
            // setPlayerImgPath({ data: result?.data?.results, file: croppedImg })
            setKey(result?.data.results.key);
            setURL(result?.data.results.url);
          }
        } catch (error) {
          console.error("error in get player limit edit list==>>>>", error.message);
        }
      }
    }
  };
 console.log("change")
  const handleFileChange = (e) => {
    clearErrors();
    const inputFile = e.target.files[0];
    const validTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!validTypes.includes(inputFile?.type)) {
      setError("file", {
        type: "manual",
        message: "Please select a JPEG, JPG, or PNG image.",
      });
      return;
    }

    if (inputFile?.size > 5 * 1024 * 1024) {
      setError("file", {
        type: "manual",
        message: "Please select image with size less than 5MB.",
      });
      return;
    }

    setPicture({
      ...picture,
      img: URL.createObjectURL(inputFile),
      cropperOpen: true,
      imageName: inputFile.name,
      type: inputFile.type,
    });
    setOpen(true);
    setFile(inputFile);
  };
  //crop image
  const handleSubmitForm = async (data) => {
    try {
      setUpdateProfileLoading(true);
      const imageReader = new FileReader();
      if (picture?.croppedImg && file) {

        const response = await fetch(picture.croppedImg);
        const newData = await response.blob();
        const file = new File([newData], picture.imageName, { type: newData.type });

        imageReader.readAsArrayBuffer(file);
        imageReader.onloadend = async () => {
          const binaryData = imageReader.result;
          const contentType = file.type;
          const resp = await axios.put(url, binaryData, {
            headers: {
              "Content-Type": contentType ? contentType : "application/octet-stream",
            },
          });
          if (resp?.status === 200) {
            updateProfile({ ...data, profilePic: key });
          }
        };
      }
      updateProfile({ ...data, profilePic: undefined });
    } catch (err) {
      console.error("err:", err);
    } finally {
      setUpdateProfileLoading(false);
    }
  };

  useEffect(() => {
    updatePageName(t("EDIT_PROFILE"));
  }, []);

  const codeValue = watch("email") ? watch("email") : "";

  return (
    <div className="sm:px-8 px-4 py-4 ">
      <div className="border  xl:w-full">
        <header className="border-b  py-2 px-4 bg-gray-100 rounded-t-md dark:bg-gray-800" style={{ height: "40px" }}>
          <div className="font-semibold dark:text-white"></div>
        </header>
        <form onSubmit={handleSubmit(handleSubmitForm)} method="post">
          <div className="grid lg:grid-cols-3 sm:grid-cols-2">
            <div>
              <div className="py-2 px-4 md:px-8">
                <div className="relative w-24 h-24 ">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white w-28">
                    {t("PROFILE_PICTURE")}
                  </label>
                  <input
                    type="file"
                    accept="image/png, image/jpg, image/jpeg"
                    name="profilePic"
                    ref={profilePicRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <OImage
                    src={picture.croppedImg ? picture.croppedImg : user?.profilePic}
                    fallbackUrl="/images/user.png"
                    className="w-24 h-24"
                    alt=""
                    style={{ borderRadius: "50%" }}
                  />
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
                  <span className="whitespace-nowrap">
                    <ErrorMessage message={errors?.file?.message} />
                  </span>
                </div>
              </div>
            </div>
            <div className="py-4 px-4 md:px-8">
              <div className="relative">
                <OInputField
                  wrapperClassName="relative z-0 mb-6 w-full group"
                  name="fullName"
                  placeholder={t("ENTER_FIRST_NAME")}
                  inputLabel={
                    <>
                      {t("ADMIN_FULL_NAME")}
                      <span className="text-red-500">*</span>
                    </>
                  }
                  type="text"
                  autoFocus
                  // onInput={(e) => preventMaxInput(e, 15)}
                  register={register("fullName", FormValidation.subAdminName)}
                  errors={errors}
                />
              </div>
            </div>
            <div className="py-4 px-4 md:px-8">
              <div className="relative">
                <OInputField
                  wrapperClassName="relative z-0  mb-6 w-full group"
                  type="text"
                  name="email"
                  placeholder={t("ENTER_EMAIL_ID")}
                  disable={true}
                  id="email"
                  value={codeValue.toLowerCase()}
                  inputLabel={
                    <>
                      {t("O_EMAIL_ID")}
                      <span className="text-red-500">*</span>
                    </>
                  }
                  maxLength={50}
                  autoComplete="off"
                  onInput={(e) => preventMaxInput(e, 50)}
                  register={register("email", FormValidation.email)}
                  errors={errors}
                />
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-4 mb-3">
            {updateProfileLoading ? (
              <button className="bg-gradientTo text-white active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150">
                <div className="spinner-container">
                  <div className="loading-spinner" />
                </div>
              </button>
            ) : (
              <>
                <button
                  className="text-black bg-[#E1E1E1] font-bold px-6 flex gap-2 py-2.5 text-sm outline-none focus:outline-none rounded mr-6 ease-linear transition-all duration-150"
                  type="button"
                  title={t("O_BACK")}
                  onClick={() => navigate("/dashboard")}
                >
                  <span className="font-bold">
                    <IoCaretBackCircleOutline size={18} />
                  </span>
                  <span className="font-bold">{t("O_BACK")}</span>
                </button>

                <OButton
                  disabled={!isDirty && picture.croppedImg == null}
                  label="Submit"
                  type="submit"
                  loading={updateProfileLoading}
                  title={t("O_SUBMIT")}
                />
              </>
            )}
          </div>
          <div className="m-6">
            <span>Last Updated at: {helpers.getDateAndTime(user?.updatedAt)}</span>
          </div>
        </form>
      </div>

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
                  image={picture.img}
                  width={200}
                  height={200}
                  border={50}
                  color={[255, 255, 255, 0.6]}
                  rotate={0}
                  scale={picture.zoom}
                  sc
                  className="m-auto mb-4"
                />
                <Slider
                  aria-label="raceSlider"
                  value={picture.zoom}
                  min={1}
                  max={10}
                  step={0.1}
                  onChange={handleSlider}

                />
                <div className="flex items-center justify-center p-6 border-t border-solid border-slate-200 rounded-b ">
                  <button
                    className="text-black bg-[#E1E1E1] font-normal   px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
                    type="button"
                    onClick={handleCancel}
                  >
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

export default Profile;
