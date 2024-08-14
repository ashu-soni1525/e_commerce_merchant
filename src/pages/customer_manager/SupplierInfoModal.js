import ErrorMessage from "components/ErrorMessage";
import useToastContext from "hooks/useToastContext";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { apiGet, apiPost, apiPut } from "../../utils/apiFetch";
import apiPath from "utils/apiPath";
import { useTranslation } from "react-i18next";
import OInputField from "components/reusable/OInputField";
import Select from "react-select";
import { isEmpty } from "lodash";

const SupplierInfoModal = ({ allCountry, handleCategory, selectedItem, type }) => {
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
  const notification = useToastContext();
  const [addMerchantLoading, setAddMerchantLoading] = useState(false); 

  // const onSubmit = async (data) => {
  //   setAddMerchantLoading(true);
  //   try {
  //     const res = !isEmpty(selectedItem) ? await apiPut(apiPath.category + "/" + selectedItem?._id, { ...data }) : await apiPost(apiPath.category, { ...data });
  //     if (res.data.success) {
  //       handleCategory(false);
  //       notification.success(res?.data?.message);
  //       allCountry();
  //     } else {
  //       notification.error(res?.data?.message);
  //     }
  //   } catch (err) {
  //     console.error("err:", err);
  //   } finally {
  //     setAddMerchantLoading(false);
  //   }
  // }; 

  // useEffect(() => {
  //   if (!isEmpty(selectedItem)) {
  //     setValue("name", selectedItem?.name);
  //     setValue("categoryType", selectedItem?.categoryType);
  //   } 
  // }, []);

  return (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative my-6 mx-auto max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
              <div className="dark:bg-LightBlue dark:text-white flex items-center justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                <h3 className="text-xl font-semibold">{t("SUPPLIER_INFORMATION")}</h3>
                <button
                  className=" ml-auto flex items-center justify-center  text-black border-2 rounded-full  h-8 w-8 float-right text-3xl leading-none font-extralight outline-none focus:outline-none"
                  onClick={() => 
                    handleCategory(false)}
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
                      {t("SUPPLIER_NAME")}
                      { <span className="text-red-500">*</span>}
                    </label>
                    {selectedItem?.supplierDetails.fullName} 
                  </div> 
                  <div className="px-2 mb-5">
                    <label htmlFor="classification" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("EMAIL_ID")}
                      { <span className="text-red-500">*</span>}
                    </label>
                    {selectedItem?.supplierDetails.email} 
                  </div> 
                  <div className="px-2 mb-5">
                    <label htmlFor="classification" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("MOBILE_NUMBER")}
                      { <span className="text-red-500">*</span>}
                    </label>
                    {selectedItem?.supplierDetails.countryCode}-{selectedItem?.supplierDetails.mobile}  
                  </div> 
                  <div className="px-2 mb-5">
                    <label htmlFor="classification" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                      {t("PROFILE_PIC")}
                      { <span className="text-red-500">*</span>}
                    </label>
                    <img className="h-20 w-20 border rounded-full" src={selectedItem?.supplierDetails.profilePic} alt="user"/>  
                  </div>  
                </div>
              </div>
              <div className="dark:bg-LightBlue flex items-center justify-center p-6 border-t border-solid border-slate-200 rounded-b">
                <button
                  className="text-black bg-[#E1E1E1] font-normal px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150"
                  type="button"
                  title={t("O_BACK")}
                  onClick={() => 
                    handleCategory(false)}
                >
                  {t("O_BACK")}
                </button> 
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black" />
    </div>
  );
};

export default SupplierInfoModal;
