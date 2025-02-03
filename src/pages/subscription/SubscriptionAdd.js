import React, { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { apiPost } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import AuthContext from "context/AuthContext";
import OInputField from "components/reusable/OInputField";
import useToastContext from "hooks/useToastContext";
import { FaCircleArrowLeft } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import { IoCaretBackCircleOutline } from "react-icons/io5";
import { t } from "i18next";

const SubscriptionAddEdit = () => {
  const { updatePageName } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const notification = useToastContext();

  const [loader, setLoader] = useState(false);
  const subscription = location.state?.item || {};
  const isEdit = location.state?.type === "edit";
  const isView = location.state?.type === "view";

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: subscription?.name || "",
      description: subscription?.description || "",
      price: subscription?.price || "",
      duration: subscription?.duration || "yearly", // Default to "yearly"
      months: subscription?.months || "12", // Default to 12 months for yearly


      newName: subscription?.newName || "",
    },
  });

  const selectedDuration = watch("duration"); // Watch for changes in the duration field

  // Update months value when duration changes
  useEffect(() => {
    if (selectedDuration === "yearly") {
      setValue("months", "12"); // Set months to 12 for yearly
    }
  }, [selectedDuration, setValue]);

  useEffect(() => {
    updatePageName(isEdit ? t("EDIT_SUBSCRIPTION") : t("ADD_SUBSCRIPTION"));
  }, [isEdit, updatePageName]);

  const onSubmit = async (data) => {
    try {
      setLoader(true);
      const apiUrl = isEdit ? `${apiPath.subscriptionAdd}/${subscription._id}` : apiPath.subscriptionAdd;
      const result = await apiPost(apiUrl, data);

      if (result?.data?.success) {
        navigate("/subscription-manager");
        notification.success(t(result?.data?.message));
      } else {
        notification.error(t(result?.data?.message));
      }
    } catch (error) {
      console.error(t("ERROR_SUBMITTING_DATA"), error.message);
    } finally {
      setLoader(false);
    }
  };

  let buttonContent;
  if (loader) {
    buttonContent = t("PROCESSING");
  } else if (isEdit) {
    buttonContent = (
      <>
        <FaEdit size={16} /> {t("EDIT")}
      </>
    );
  } else {
    buttonContent = (
      <>
        <IoIosAddCircleOutline size={18} /> {t("ADD")}
      </>
    );
  }



  return (
    <>
      <div className="relative p-6 flex-auto">
        <div className="flex active mb-5 ml-4">
          <button className="text-black" onClick={() => navigate(-1)}>
            <FaCircleArrowLeft size={27} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div>
              <OInputField
                wrapperClassName="relative z-0 mb-6 w-full group bg-white"
                name="name"
                inputLabel={
                  <>
                    {t("NAME")}
                    <span className="text-red-500">*</span>
                  </>
                }
                type="text"
                register={register("name", { required: t("NAME_REQUIRED") })}
                errors={errors}
                disable={isView}
              />
            </div>

            <div>
              <OInputField
                wrapperClassName="relative z-0 mb-6 w-full group"
                name="price"
                inputLabel={
                  <>
                    {t("PRICE")}
                    <span className="text-red-500">*</span>
                  </>
                }
                type="number"
                register={register("price", {
                  required: t("PRICE_REQUIRED"),
                  pattern: {
                    value: /^\d+$/,
                    message: t("PRICE_NUMERIC_ONLY"), // Custom message for non-numeric input
                  },
                  validate: (value) => {
                    const minAmount = 1; // Set the minimum value here
                    const maxAmount = 10000000; // Set the maximum value here
                    if (value < minAmount) {
                      return t("PRICE_BELOW_MIN", { min: minAmount });
                    }
                    if (value > maxAmount) {
                      return t("PRICE_EXCEEDS_LIMIT", { max: maxAmount });
                    }
                    return true;
                  },
                })}
                errors={errors}
                disable={isView}
                onKeyPress={(e) => {
                  // Prevent non-numeric inputs and additional symbols
                  if (!/\d/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
                onInput={(e) => {
                  // Remove leading zeroes
                  e.target.value = e.target.value.replace(/^0+/, '');
                }}
              />
            </div>


            <div>
              <label className="relative z-0 mb-6 w-full group">
                <span className="block text-gray-700 font-medium mb-1">{t("DURATION")}</span>
                <select
                  {...register("duration", { required: t("DURATION_REQUIRED") })}
                  className={`w-full p-2 border rounded ${isView ? "bg-customGray" : ""}`}
                  disabled={isView}
                >
                  <option value="monthly">{t("MONTHLY")}</option>
                  <option value="yearly">{t("YEARLY")}</option>
                </select>
                {errors.duration && <p className="text-red-500 text-sm">{errors.duration.message}</p>}
              </label>
            </div>

            <div>
              <label className="relative z-0 mb-6 w-full group">
                <span className="block text-gray-700 font-medium mb-1">{t("NUMBER_OF_MONTHS")}</span>
                <select
                  {...register("months", {
                    required: t("MONTHS_REQUIRED"),
                  })}
                  className={`w-full p-2 border rounded ${selectedDuration === "yearly" || isView ? "bg-customGray" : ""}`}
                  disabled={selectedDuration === "yearly" || isView} // Disable if yearly is selected
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                    <option key={month} value={month}>
                      {t("MONTH_OPTION", { count: month })}
                    </option>
                  ))}
                </select>
                {errors.months && <p className="text-red-500 text-sm">{errors.months.message}</p>}
              </label>
            </div>

            <div>
              <OInputField
                wrapperClassName="relative z-0 mb-6 w-full group"
                name="description"
                inputLabel={
                  <>
                    {t("DESCRIPTION")}
                    <span className="text-red-500">*</span>
                  </>
                }
                type="textarea"
                register={register("description", { required: t("DESCRIPTION_REQUIRED") })}
                errors={errors}
                disable={isView}
                maxLength={300}
              />
            </div>




            <div>
              <OInputField
                wrapperClassName="relative z-0 mb-6 w-full group bg-white"
                name="newName"
                inputLabel={
                  <>
                    {t("NAME")}
                    <span className="text-red-500">*</span>
                  </>
                }
                type="text"
                register={register("newName", {
                  required: t("NAME_REQUIRED"),
                  validate: {
                    noNumbersOrSpecialChars: (value) =>
                      /^[a-zA-Z\s]+$/.test(value) || t("NAME_NO_NUMBERS_SPECIAL"),
                    noDoubleSpaces: (value) =>
                      !/\s{2,}/.test(value) || t("NAME_NO_DOUBLE_SPACES"),
                    minLength: (value) =>
                      value.length >= 20 || t("NAME_MIN_LENGTH"),
                  },
                })}
                errors={errors}
                disable={isView}
              />
            </div>





          </div>

          <div className="flex items-center justify-center p-6 border-t border-solid border-slate-200 rounded-b">
            <button
              className="text-black bg-[#E1E1E1] font-normal px-6 gap-2 flex py-2.5 text-sm outline-none focus:outline-none rounded mr-6 ease-linear transition-all duration-150"
              type="button"
              onClick={() => navigate(-1)}
            >
              <IoCaretBackCircleOutline size={18} /> {t("BACK")}
            </button>
            {!isView && (
              <button
                className="bg-gradientTo text-white active:bg-emerald-600 font-normal text-sm px-6 flex gap-2 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 ease-linear transition-all duration-150"
                type="submit"
                disabled={loader}
              >
                {buttonContent}
              </button>
            )}

          </div>
        </form>
      </div>
    </>
  );
};

export default SubscriptionAddEdit;
