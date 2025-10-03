import React, { useEffect, useState } from "react";
import { apiGet } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import helpers from "utils/helpers";
import { FaCircleArrowLeft } from "react-icons/fa6";
import OInputField from "components/reusable/OInputField";
import ErrorMessage from "components/ErrorMessage";
import { iconMapping } from "utils/constants";
import OImage from "components/reusable/OImage";
import imageDefault from "../../assets/images/No-image-found.jpg";

function ViewDeliveryMan() {
  const { t } = useTranslation();
  const router = useNavigate();
  const { state } = useLocation();
  const [selectedRestaurent, setSelecetdRestaurent] = useState({});
  const [tab, setTab] = useState("view");

  useEffect(() => {
    if (!state) {
      router("/restaurent-manager");
    } else {
      getUserDetails();
    }
  }, [state]);

  const getUserDetails = async () => {
    try {
      const res = await apiGet(`${apiPath.delveryManDetails}/${state}`,);
      console.log("restr", res.data)
      if (res?.data?.success) {
        setSelecetdRestaurent(res?.data.results);
      }
    } catch (error) { }
  };

  const pic = selectedRestaurent?.restaurantLogo ?? imageDefault;

  return (
    <>

      <>
        <div className="bg-[#F9F9F9] dark:bg-slate-900 min-h-screen px-4 py-6">
          <div className="flex mb-6">
            <Link aria-current="page" className="" to={-1}>
              <FaCircleArrowLeft color='white' size={27} />
            </Link>
          </div>
          <div className="border  xl:w-full">

            <div className=" dark:bg-gray-800 rounded-lg shadow ">
              <header className="border-b  py-2 px-4 bg-gray-100 rounded-t-md dark:bg-gray-800  p-6">
                <div className="font-semibold dark:text-white"> {t("DELIVERYMAN_DETAILS")}</div>
              </header>

              <div className="bg-white py-6 px-4  rounded-b-md dark:bg-gray-800 dark:text-white">


                {/* <div className="flex justify-center mb-3 p-6">
                  <div className="relative w-24 h-24 mb-4 sm:mb-0">
                    <OImage src={pic} fallbackUrl="/images/user.png" className="w-full h-full border rounded-full" alt="restaurent_Logo" />
                  </div>
                </div> */}
                <div className="flex flex-grow justify-center border border-1 border-[#E1DEDE] rounded-md p-4">
                  <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">

                    <ReusableInputField
                      label={t("DELIVERYMAN_FLNAME")}
                      id="firstName"
                      value={selectedRestaurent?.firstName + " " + selectedRestaurent?.lastName}
                      readOnly
                    />
                  </div>
                  <div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">

                    <ReusableInputField
                      label={t("DELIVERYMAN_CITY")}
                      id="city"
                      value={selectedRestaurent?.city}
                      readOnly
                    />
                  </div>
                </div>
                <div className=" p-4 rounded-md">
                  <div className="flex gap-4 flex-nowrap overflow-x-auto">

                    <ReusableInputField
                      label={t("DELIVERYMAN_STATUS")}
                      id="status"
                      value={selectedRestaurent?.status}
                      readOnly
                    />
                    <ReusableInputField
                      label={t("DELIVERYMAN_REG_STATUS")}
                      id="registrationStatus"
                      value={selectedRestaurent?.registrationStatus}
                      readOnly
                    />

                    <ReusableInputField
                      label={t("DELIVERYMAN_REJ_REASON")}
                      id="rejectionReason"
                      value={selectedRestaurent?.rejectionReason}
                      readOnly
                    />
                  </div>
                </div>
                <div className=" p-4 rounded-md">
                  <div className="flex gap-4 flex-nowrap overflow-x-auto">
                    <ReusableInputField
                      label={t("DELIVERYMAN_PHONE")}
                      id="primaryMobile"
                      value={selectedRestaurent?.primaryMobile}
                      readOnly
                    />
                    <ReusableInputField
                      label={t("DELIVERYMAN_PHONE2")}
                      id="secondaryMobile"
                      value={selectedRestaurent?.secondaryMobile}
                      readOnly
                    />

                    <ReusableInputField
                      label={t("DELIVERYMAN_ADDRESS")}
                      id="address"
                      value={selectedRestaurent?.address}
                      readOnly
                    />
                  </div>
                </div>
                <div className=" p-4 rounded-md">
                  <div className="flex gap-4 flex-nowrap overflow-x-auto">
                    {/* <ReusableInputField
                      label={t("REST_COUN_CODE")}
                      id="countryCode"
                      value={selectedRestaurent?.countryCode}
                      readOnly
                    />
                     

                    <ReusableInputField
                      label={t("REST_LIC_NUMBER")}
                      id="fssaiLicenseNumber"
                      value={selectedRestaurent?.fssaiLicenseNumber}
                      readOnly
                    /> */}
                    

                    <ReusableInputField
                      label={t("CREATED_DATE")}
                      id="createdAt"
                      value={helpers?.getDateAndTime(selectedRestaurent?.createdAt)}
                      readOnly
                    />

                  </div>
                </div>
                {/* <div className=" p-4 rounded-md">
                  <div className="flex gap-4 flex-nowrap overflow-x-auto">

                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div >
      </>
    </>
  );
}

export default ViewDeliveryMan;

const ReusableInputField = ({
  label,
  id,
  value,
  register,
  errors,
  validationRules,
  manager,
  type,
  maxLength,
  labelType,
  inputIcon,
  readOnly = false
}) => (
  <div className="relative z-0 mb-6 w-full group">
    <OInputField
      type={type || "text"}
      wrapperClassName="relative z-0 w-full group"
      maxLength={maxLength}
      labelType={labelType}
      disable={readOnly || manager?.add === false}
      inputLabel={<>{label}</>}
      id={id}
      value={value || ""}
      register={register ? register(id, validationRules) : undefined}
      placeholder=" "
    />
    {inputIcon && <span className="right-[80px] top-[32px] block absolute">{iconMapping[id]}</span>}
    {errors && <ErrorMessage message={errors?.[id]?.message} />}
  </div>
);
