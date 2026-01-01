// import React, { useContext, useRef, useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import AuthContext from "context/AuthContext";
// import OButton from "components/reusable/OButton";
// import { AiFillCamera } from "react-icons/ai";
// import OImage from "components/reusable/OImage";
// import { useTranslation } from "react-i18next";
// import { preventMaxInput } from "utils/validations";
// import formValidation from "../../utils/formValidation";
// import OInputField from "components/reusable/OInputField";
// import AvatarEditor from "react-avatar-editor";
// import { Slider } from "@mui/material";
// import Dialog from "@mui/material/Dialog";
// import DialogContent from "@mui/material/DialogContent";
// import DialogContentText from "@mui/material/DialogContentText";
// import apiPath from "utils/apiPath";
// import { apiPost } from "utils/apiFetch";
// import axios from "axios";
// import ErrorMessage from "components/ErrorMessage";
// import helpers from "utils/helpers";
// import { useNavigate } from "react-router-dom";
// import { IoCaretBackCircleOutline } from "react-icons/io5";

// const Profile = () => {
//   const { t } = useTranslation();
//   const {
//     register,
//     handleSubmit,
//     reset,
//     setError,
//     clearErrors,
//     watch,
//     formState: { errors, isDirty },
//   } = useForm({ mode: "onChange", shouldFocusError: true, defaultValues: {} });
//   const [open, setOpen] = useState(false);
//   const [file, setFile] = useState(null);
//   const [key, setKey] = useState("");
//   const [url, setURL] = useState("");
//   const [updateProfileLoading, setUpdateProfileLoading] = useState(false);
//   const { updateProfile, user, updatePageName } = useContext(AuthContext);
//   console.log("user",user);
//   const FormValidation = formValidation();
//   const profilePicRef = useRef();
//   const navigate = useNavigate();

//   useEffect(() => {
//     reset({
//       fullName: user.ownerName,
//       email: user.email,
//       profilePic: user.profilePic,
//     });
//   }, [user]);

//   let editor = "";
//   const [picture, setPicture] = useState({
//     cropperOpen: false,
//     img: null,
//     zoom: 2,
//     croppedImg: user?.profilePic,
//     type: "png",
//   });

//   const handleSlider = (event, value) => {
//     setPicture({
//       ...picture,
//       zoom: value,
//     });
//   };

//   const handleCancel = () => {
//     setPicture({
//       ...picture,
//       cropperOpen: false,
//     });
//     setOpen(false);
//   };

//   const setEditorRef = (ed) => {
//     editor = ed;
//   };

//   const handleSave = async (e) => {
//     if (setEditorRef) {
//       const canvasScaled = editor.getImageScaledToCanvas();
//       const croppedImg = canvasScaled.toDataURL();
//       setPicture({
//         ...picture,
//         img: null,
//         cropperOpen: false,
//         croppedImg,
//       });
//       setOpen(false);
//       if (croppedImg) {
//         try {
//           const payloadPre = {
//             contentType: picture?.type,
//             folder: "admin",
//           };
//           const path = apiPath.generatePreSignUrl;
//           const result = await apiPost(path, payloadPre);
//           if (result?.data?.success) {
//             // setPlayerImgPath({ data: result?.data?.results, file: croppedImg })
//             setKey(result?.data.results.key);
//             setURL(result?.data.results.url);
//           }
//         } catch (error) {
//           console.error("error in get player limit edit list==>>>>", error.message);
//         }
//       }
//     }
//   };
//   console.log("change")
//   const handleFileChange = (e) => {
//     clearErrors();
//     const inputFile = e.target.files[0];
//     const validTypes = ["image/jpeg", "image/jpg", "image/png"];
//     if (!validTypes.includes(inputFile?.type)) {
//       setError("file", {
//         type: "manual",
//         message: "Please select a JPEG, JPG, or PNG image.",
//       });
//       return;
//     }

//     if (inputFile?.size > 5 * 1024 * 1024) {
//       setError("file", {
//         type: "manual",
//         message: "Please select image with size less than 5MB.",
//       });
//       return;
//     }

//     setPicture({
//       ...picture,
//       img: URL.createObjectURL(inputFile),
//       cropperOpen: true,
//       imageName: inputFile.name,
//       type: inputFile.type,
//     });
//     setOpen(true);
//     setFile(inputFile);
//   };
//   //crop image
//   const handleSubmitForm = async (data) => {
//     try {
//       setUpdateProfileLoading(true);
//       const imageReader = new FileReader();
//       if (picture?.croppedImg && file) {

//         const response = await fetch(picture.croppedImg);
//         const newData = await response.blob();
//         const file = new File([newData], picture.imageName, { type: newData.type });

//         imageReader.readAsArrayBuffer(file);
//         imageReader.onloadend = async () => {
//           const binaryData = imageReader.result;
//           const contentType = file.type;
//           const resp = await axios.put(url, binaryData, {
//             headers: {
//               "Content-Type": contentType ? contentType : "application/octet-stream",
//             },
//           });
//           if (resp?.status === 200) {
//             updateProfile({ ...data, profilePic: key });
//           }
//         };
//       }
//       updateProfile({ ...data, profilePic: undefined });
//     } catch (err) {
//       console.error("err:", err);
//     } finally {
//       setUpdateProfileLoading(false);
//     }
//   };

//   useEffect(() => {
//     updatePageName(t("EDIT_PROFILE"));
//   }, []);

//   const codeValue = watch("email") ? watch("email") : "";

//   return (
//     <div className="sm:px-8 px-4 py-4 ">
//       <div className="border  xl:w-full">
//         <header className="border-b  py-2 px-4 bg-gray-100 rounded-t-md  " style={{ height: "40px" }}>
//           <div className="font-semibold text-text "></div>
//         </header>
//         <form onSubmit={handleSubmit(handleSubmitForm)} method="post">
//           <div className="grid lg:grid-cols-3 sm:grid-cols-2">
//             <div>
//               <div className="py-2 px-4 md:px-8">
//                 <div className="relative w-24 h-24 ">
//                   <label className="block mb-2 text-sm font-medium text-gray900 text-text  w-28">
//                     {t("PROFILE_PICTURE")}
//                   </label>
//                   <input
//                     type="file"
//                     accept="image/png, image/jpg, image/jpeg"
//                     name="profilePic"
//                     ref={profilePicRef}
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                   <OImage
                    // src={picture.croppedImg ? picture.croppedImg : user?.profilePic}
//                     fallbackUrl="/images/user.png"
//                     className="w-24 h-24"
//                     alt=""
//                     style={{ borderRadius: "50%" }}
//                   />
//                   <AiFillCamera
//                     className=" bg-gray-100  absolute w-4 rounded-xl cursor-pointer"
//                     style={{
//                       width: "1.5rem",
//                       height: "1.5rem",
//                       bottom: "-23px",
//                       right: 0,
//                       background: "",
//                       padding: "1px",
//                     }}
//                     onClick={() => profilePicRef?.current?.click()}
//                   />
//                   <span className="whitespace-nowrap">
//                     <ErrorMessage message={errors?.file?.message} />
//                   </span>
//                 </div>
//               </div>
//             </div>
//             <div className="py-4 px-4 md:px-8">
//               <div className="relative">
//                 <OInputField
//                   wrapperClassName="relative z-0 mb-6 w-full group"
//                   name="fullName"
//                   placeholder={t("ENTER_FIRST_NAME")}
//                   inputLabel={
//                     <>
//                       {t("ADMIN_FULL_NAME")}
//                       <span className="text-red-500">*</span>
//                     </>
//                   }
//                   type="text"
//                   autoFocus
//                   // onInput={(e) => preventMaxInput(e, 15)}
                  // register={register("fullName", FormValidation.subAdminName)}
//                   errors={errors}
//                 />
//               </div>
//             </div>
//             <div className="py-4 px-4 md:px-8">
//               <div className="relative">
//                 <OInputField
//                   wrapperClassName="relative z-0  mb-6 w-full group"
//                   type="text"
//                   name="email"
//                   placeholder={t("ENTER_EMAIL_ID")}
//                   disable={true}
//                   id="email"
//                   value={codeValue.toLowerCase()}
//                   inputLabel={
//                     <>
//                       {t("O_EMAIL_ID")}
//                       <span className="text-red-500">*</span>
//                     </>
//                   }
//                   maxLength={50}
//                   autoComplete="off"
//                   onInput={(e) => preventMaxInput(e, 50)}
//                   register={register("email", FormValidation.email)}
//                   errors={errors}
//                 />
//               </div>
//             </div>
//           </div>
//           <div className="flex justify-center mt-4 mb-3">
//             {updateProfileLoading ? (
//               <button className="bg-btnBg text-text   active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150">
//                 <div className="spinner-container">
//                   <div className="loading-spinner" />
//                 </div>
//               </button>
//             ) : (
//               <>
//                 <button
//                   className="text-text  bg-[#E1E1E1] font-bold px-6 flex gap-2 py-2.5 text-sm outline-none focus:outline-none rounded mr-6 ease-linear transition-all duration-150"
//                   type="button"
//                   title={t("O_BACK")}
//                   onClick={() => navigate("/dashboard")}
//                 >
//                   <span className="font-bold">
//                     <IoCaretBackCircleOutline size={18} />
//                   </span>
//                   <span className="font-bold">{t("O_BACK")}</span>
//                 </button>

//                 <OButton
//                   disabled={!isDirty && picture.croppedImg == null}
//                   label="Submit"
//                   type="submit"
//                   loading={updateProfileLoading}
//                   title={t("O_SUBMIT")}
//                 />
//               </>
//             )}
//           </div>
//           <div className="m-6">
//             <span>Last Updated at: {helpers.getDateAndTime(user?.updatedAt)}</span>
//           </div>
//         </form>
//       </div>

//       <Dialog
//         open={open}
//         onClose={() => setOpen(false)}
//         aria-labelledby="alert-dialog-title"
//         aria-describedby="alert-dialog-description"
//       >
//         <DialogContent>
//           <DialogContentText id="alert-dialog-description">
//             {picture.cropperOpen && (
//               <div className="pb-0 bg-bg shadow-lg mt-[30px]">
//                 <AvatarEditor
//                   ref={setEditorRef}
//                   image={picture.img}
//                   width={200}
//                   height={200}
//                   border={50}
//                   color={[255, 255, 255, 0.6]}
//                   rotate={0}
//                   scale={picture.zoom}
//                   sc
//                   className="m-auto mb-4"
//                 />
//                 <Slider
//                   aria-label="raceSlider"
//                   value={picture.zoom}
//                   min={1}
//                   max={10}
//                   step={0.1}
//                   onChange={handleSlider}

//                 />
//                 <div className="flex items-center justify-center p-6 border-t border-solid border-slate-200 rounded-b ">
//                   <button
//                     className="text-text  bg-[#E1E1E1] font-normal   px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
//                     type="button"
//                     onClick={handleCancel}
//                   >
//                     {t("CANCEL")}
//                   </button>
//                   <button
//                     className=" bg-gradientTo cursor-pointer  text-text  active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
//                     type="submit"
//                     onClick={handleSave}
//                   >
//                     {t("O_SAVE")}
//                   </button>
//                 </div>
//               </div>
//             )}
//           </DialogContentText>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default Profile;
import React, { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import OImage from "components/reusable/OImage";
import { 
  HiOutlineUser, 
  HiOutlineLocationMarker, 
  HiOutlineCreditCard, 
  HiOutlineDocumentText,
  HiOutlineShoppingBag,
  HiOutlineShare,
  HiOutlineCamera,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineCloudUpload,
  HiOutlineSave
} from 'react-icons/hi';
import { apiGet,apiPut } from 'utils/apiFetch';
import apiPath from 'utils/apiPath';
import OInputField from 'components/reusable/OInputField';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [selectedImages, setSelectedImages] = useState({});
  const queryClient = useQueryClient();

  /* =======================
     REACT HOOK FORM
  ======================= */
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm();

  /* =======================
     GET PROFILE (RQ)
  ======================= */
  const { data, isLoading, isError } = useQuery({
    queryKey: ['merchant-profile'],
    queryFn: () => apiGet(apiPath.getMerchantProfile),
  });

  const profile = data?.data?.results;

  /* =======================
     UPDATE PROFILE MUTATION
  ======================= */
  const updateMutation = useMutation({
    mutationFn: (formData) => apiPut(apiPath.updateMerchantProfile, formData),
    onSuccess: () => {
      queryClient.invalidateQueries(['merchant-profile']);
      setIsEditing(false);
    },
  });

  /* =======================
     SET FORM VALUES
  ======================= */
  useEffect(() => {
    if (profile) {
      reset({
        /* BASIC */
        email: profile.email,
        role: profile.role,
        ownerName: profile.ownerName,
        businessName: profile.businessName,
        legalName: profile.legalName,
        businessType: profile.businessType,
        mobile: profile.mobile,
        alternateMobile: profile.alternateMobile,
        alternateEmail: profile.alternateEmail,

        /* ADDRESS */
        addressLine1: profile.businessAddress?.addressLine1,
        addressLine2: profile.businessAddress?.addressLine2,
        city: profile.businessAddress?.city,
        state: profile.businessAddress?.state,
        country: profile.businessAddress?.country,
        pinCode: profile.businessAddress?.pinCode,
        landmark: profile.businessAddress?.landmark,

        /* BANK */
        accountHolderName: profile.bankDetails?.accountHolderName,
        accountNumber: profile.bankDetails?.accountNumber,
        ifsc: profile.bankDetails?.ifsc,
        bankName: profile.bankDetails?.bankName,
        branch: profile.bankDetails?.branch,
        bankAccountType: profile.bankDetails?.bankAccountType,

        /* TAX */
        gstNumber: profile.tax?.gstNumber,
        governmentId: profile.tax?.governmentId,
        CIN: profile.tax?.CIN,
        TAN: profile.tax?.TAN,
        taxId: profile.tax?.taxId,
        businessRegistrationNumber: profile.tax?.businessRegistrationNumber,

        /* STORE */
        storeTagline: profile.store?.storeTagline,
        storeDescription: profile.store?.storeDescription,
        returnPolicy: profile.store?.returnPolicy,
        shippingPolicy: profile.store?.shippingPolicy,
        supportEmail: profile.store?.supportEmail,
        supportPhone: profile.store?.supportPhone,
        fulfillmentType: profile.store?.fulfillmentType,

        /* SOCIAL */
        website: profile.store?.socialLinks?.website,
        instagram: profile.store?.socialLinks?.instagram,
        facebook: profile.store?.socialLinks?.facebook,
        youtube: profile.store?.socialLinks?.youtube,
        tiktok: profile.store?.socialLinks?.tiktok,
      });
    }
  }, [profile, reset]);

  /* =======================
     HANDLE FORM SUBMIT
  ======================= */
  const onSubmit = (formData) => {
    updateMutation.mutate(formData);
  };

  /* =======================
     RENDER IMAGE GALLERY
  ======================= */
  const renderImageGallery = (images, title) => {
    if (!images || images.length === 0) return null;
    
    return (
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div key={index} className="relative group">
              <img
                src={img.file}
                alt={`${title} ${index + 1}`}
                className="w-full h-48 object-cover rounded-lg border border-gray-200"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button className="bg-white p-2 rounded-full shadow-lg">
                  <HiOutlineCamera className="w-5 h-5 text-gray-700" />
                </button>
              </div>
              {img.verified && (
                <div className="absolute top-2 right-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center">
                  <HiOutlineCheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  /* =======================
     RENDER STATUS BADGE
  ======================= */
  const renderStatusBadge = () => {
    const status = profile?.status;
    const getStatusColor = () => {
      switch (status) {
        case 'active': return 'bg-green-100 text-green-800';
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        case 'rejected': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    return (
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
        {status === 'active' && <HiOutlineCheckCircle className="w-4 h-4 mr-1" />}
        {status?.charAt(0).toUpperCase() + status?.slice(1)}
      </div>
    );
  };

  // if (isLoading) return (
  //   <div className="flex items-center justify-center min-h-screen">
  //     <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  //   </div>
  // );
  
  if (isError) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <HiOutlineXCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Failed to load profile</h2>
        <p className="text-gray-600">Please try again later</p>
      </div>
    </div>
  );

  /* =======================
     TABS CONFIGURATION
  ======================= */
  const tabs = [
    { key: 'personal', label: 'Personal', icon: HiOutlineUser },
    { key: 'address', label: 'Address', icon: HiOutlineLocationMarker },
    { key: 'bank', label: 'Bank', icon: HiOutlineCreditCard },
    { key: 'tax', label: 'Tax & Docs', icon: HiOutlineDocumentText },
    { key: 'store', label: 'Store', icon: HiOutlineShoppingBag },
    { key: 'social', label: 'Social', icon: HiOutlineShare },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* =======================
           HEADER
        ======================= */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Merchant Profile</h1>
              <p className="text-gray-600 mt-2">Manage your business profile and settings</p>
            </div>
            <div className="flex items-center space-x-3">
              {renderStatusBadge()}
              <div className="flex space-x-2">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-btnBg text-white rounded-lg  transition-colors flex items-center"
                  >
                    <HiOutlineCamera className="w-5 h-5 mr-2" />
                    Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmit(onSubmit)}
                      disabled={updateMutation.isLoading || !isDirty}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      <HiOutlineSave className="w-5 h-5 mr-2" />
                      {updateMutation.isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* =======================
             PROFILE SUMMARY CARD
          ======================= */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Profile Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                  {profile?.businessName?.charAt(0) || 'B'}
                </div>
                <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg border border-gray-200">
                  <HiOutlineCamera className="w-5 h-5 text-gray-700" />
                </button>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{profile?.businessName}</h2>
                <p className="text-gray-600 mt-1">Owned by {profile?.ownerName}</p>
                
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="flex items-center text-gray-700">
                    <span className="font-medium mr-2">Email:</span>
                    {profile?.email}
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="font-medium mr-2">Mobile:</span>
                    {profile?.mobile}
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="font-medium mr-2">Business Type:</span>
                    {profile?.businessType}
                  </div>
                </div>

                {/* Custom Fields */}
                {profile?.customBusinessFields && profile.customBusinessFields.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profile.customBusinessFields.map((field, idx) => (
                      <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {field.key}: {field.value}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* =======================
           MAIN CONTENT
        ======================= */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* =======================
             SIDEBAR TABS
          ======================= */}
          <div className="lg:w-64">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sticky top-6">
              <nav className="space-y-1">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`
                        w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all
                        ${activeTab === tab.key
                          ? 'bg-blue-50 text-blue-700 border border-blue-100'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 mr-3 ${activeTab === tab.key ? 'text-blue-600' : 'text-gray-400'}`} />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* =======================
             CONTENT AREA
          ======================= */}
          <div className="flex-1">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                {/* Tab Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {tabs.find(t => t.key === activeTab)?.label} Information
                    </h2>
                    <p className="text-gray-600 mt-1">
                      {isEditing ? 'Edit the fields below' : 'View your information'}
                    </p>
                  </div>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={handleSubmit(onSubmit)}
                      disabled={updateMutation.isLoading || !isDirty}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      <HiOutlineSave className="w-5 h-5 mr-2" />
                      Save
                    </button>
                  )}
                </div>

                {/* Form Fields */}
                <div className="space-y-6">
                  {/* PERSONAL TAB */}
                  {activeTab === 'personal' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <OInputField 
                          name="email" 
                          type="email" 
                          inputLabel="Email Address" 
                          register={register('email')} 
                          errors={errors} 
                          disabled={!isEditing}
                          className="bg-gray-50"
                        />
                        <OInputField 
                          name="role" 
                          type="text" 
                          inputLabel="Role" 
                          register={register('role')} 
                          errors={errors} 
                          disabled={true}
                          className="bg-gray-50"
                        />
                        <OInputField 
                          name="ownerName" 
                          type="text" 
                          inputLabel="Owner Name" 
                          register={register('ownerName')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="businessName" 
                          type="text" 
                          inputLabel="Business Name" 
                          register={register('businessName')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="legalName" 
                          type="text" 
                          inputLabel="Legal Name" 
                          register={register('legalName')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="businessType" 
                          type="text" 
                          inputLabel="Business Type" 
                          register={register('businessType')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="mobile" 
                          type="text" 
                          inputLabel="Mobile Number" 
                          register={register('mobile')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="alternateMobile" 
                          type="text" 
                          inputLabel="Alternate Mobile" 
                          register={register('alternateMobile')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="alternateEmail" 
                          type="email" 
                          inputLabel="Alternate Email" 
                          register={register('alternateEmail')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                      </div>
                    </>
                  )}

                  {/* ADDRESS TAB */}
                  {activeTab === 'address' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <OInputField 
                          name="addressLine1" 
                          type="text" 
                          inputLabel="Address Line 1" 
                          register={register('addressLine1')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="addressLine2" 
                          type="text" 
                          inputLabel="Address Line 2" 
                          register={register('addressLine2')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="city" 
                          type="text" 
                          inputLabel="City" 
                          register={register('city')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="state" 
                          type="text" 
                          inputLabel="State" 
                          register={register('state')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="country" 
                          type="text" 
                          inputLabel="Country" 
                          register={register('country')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="pinCode" 
                          type="text" 
                          inputLabel="Pin Code" 
                          register={register('pinCode')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="landmark" 
                          type="text" 
                          inputLabel="Landmark" 
                          register={register('landmark')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                      </div>
                    </>
                  )}

                  {/* BANK TAB */}
                  {activeTab === 'bank' && (
                    <>
                      <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                        <div className="flex items-center">
                          <HiOutlineCheckCircle className="w-6 h-6 text-green-600 mr-3" />
                          <div>
                            <h3 className="font-semibold text-gray-900">Bank Account Verified</h3>
                            <p className="text-sm text-gray-600">Verified on {new Date(profile?.bankDetails?.verifiedAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <OInputField 
                          name="accountHolderName" 
                          type="text" 
                          inputLabel="Account Holder Name" 
                          register={register('accountHolderName')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="accountNumber" 
                          type="text" 
                          inputLabel="Account Number" 
                          register={register('accountNumber')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="ifsc" 
                          type="text" 
                          inputLabel="IFSC Code" 
                          register={register('ifsc')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="bankName" 
                          type="text" 
                          inputLabel="Bank Name" 
                          register={register('bankName')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="branch" 
                          type="text" 
                          inputLabel="Branch" 
                          register={register('branch')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="bankAccountType" 
                          type="text" 
                          inputLabel="Account Type" 
                          register={register('bankAccountType')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                      </div>
                    </>
                  )}

                  {/* TAX TAB */}
                  {activeTab === 'tax' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <OInputField 
                          name="gstNumber" 
                          type="text" 
                          inputLabel="GST Number" 
                          register={register('gstNumber')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="governmentId" 
                          type="text" 
                          inputLabel="Government ID" 
                          register={register('governmentId')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="CIN" 
                          type="text" 
                          inputLabel="CIN" 
                          register={register('CIN')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="TAN" 
                          type="text" 
                          inputLabel="TAN" 
                          register={register('TAN')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="taxId" 
                          type="text" 
                          inputLabel="Tax ID" 
                          register={register('taxId')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="businessRegistrationNumber" 
                          type="text" 
                          inputLabel="Business Reg. Number" 
                          register={register('businessRegistrationNumber')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                      </div>
                      
                      {/* Tax Documents Gallery */}
                      {renderImageGallery(profile?.tax?.taxDocs, 'Tax Documents')}
                      
                      {/* KYC Documents Gallery */}
                      {renderImageGallery(profile?.kycDocuments, 'KYC Documents')}
                    </>
                  )}

                  {/* STORE TAB */}
                  {activeTab === 'store' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <OInputField 
                          name="storeTagline" 
                          type="text" 
                          inputLabel="Store Tagline" 
                          register={register('storeTagline')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="fulfillmentType" 
                          type="text" 
                          inputLabel="Fulfillment Type" 
                          register={register('fulfillmentType')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="supportEmail" 
                          type="email" 
                          inputLabel="Support Email" 
                          register={register('supportEmail')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                        <OInputField 
                          name="supportPhone" 
                          type="text" 
                          inputLabel="Support Phone" 
                          register={register('supportPhone')} 
                          errors={errors} 
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-6">
                        <OInputField 
                          name="storeDescription" 
                          type="textarea" 
                          inputLabel="Store Description" 
                          register={register('storeDescription')} 
                          errors={errors} 
                          disabled={!isEditing}
                          rows={4}
                        />
                        <OInputField 
                          name="returnPolicy" 
                          type="textarea" 
                          inputLabel="Return Policy" 
                          register={register('returnPolicy')} 
                          errors={errors} 
                          disabled={!isEditing}
                          rows={4}
                        />
                        <OInputField 
                          name="shippingPolicy" 
                          type="textarea" 
                          inputLabel="Shipping Policy" 
                          register={register('shippingPolicy')} 
                          errors={errors} 
                          disabled={!isEditing}
                          rows={4}
                        />
                <div className='flex gap-12 '>
                         <div>
                          <div className='text-semibold'>Store Logo</div>
       <img width={200} src={profile?.store?.storeLogo}/>
                        </div>
                                    <div>
                          <div className='text-semibold'>Store Banner</div>
       <img width={200} src={profile?.store?.storeBanner}/>
                        </div>
                </div>
                      </div>
                    </>
                  )}

                  {/* SOCIAL TAB */}
                  {activeTab === 'social' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <OInputField 
                        name="website" 
                        type="url" 
                        inputLabel="Website" 
                        register={register('website')} 
                        errors={errors} 
                        disabled={!isEditing}
                      />
                      <OInputField 
                        name="instagram" 
                        type="text" 
                        inputLabel="Instagram" 
                        register={register('instagram')} 
                        errors={errors} 
                        disabled={!isEditing}
                      />
                      <OInputField 
                        name="facebook" 
                        type="text" 
                        inputLabel="Facebook" 
                        register={register('facebook')} 
                        errors={errors} 
                        disabled={!isEditing}
                      />
                      <OInputField 
                        name="youtube" 
                        type="text" 
                        inputLabel="YouTube" 
                        register={register('youtube')} 
                        errors={errors} 
                        disabled={!isEditing}
                      />
                      <OInputField 
                        name="tiktok" 
                        type="text" 
                        inputLabel="TikTok" 
                        register={register('tiktok')} 
                        errors={errors} 
                        disabled={!isEditing}
                      />
                    </div>
                  )}
                </div>

                {/* Additional Info */}
                {profile?.metadata && profile.metadata.length > 0 && activeTab === 'personal' && (
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {profile.metadata.map((item, idx) => (
                        <div key={idx} className="bg-gray-50 rounded-xl p-4">
                          <div className="text-sm font-medium text-gray-600">{item.key}</div>
                          <div className="text-gray-900">{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </form>

            {/* Update Info */}
            <div className="mt-6 text-sm text-gray-500">
              <p>Last updated: {new Date(profile?.updatedAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}