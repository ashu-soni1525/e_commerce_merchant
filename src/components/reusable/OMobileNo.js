import React, { useRef } from "react";
import { Controller } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { isValidPhoneNumber, parsePhoneNumberFromString } from "libphonenumber-js";
import ErrorMessage from "../ErrorMessage";
import { useTranslation } from "react-i18next";

const countryMapping = {
  '44': 'gb',   // United Kingdom
  '353': 'ie',  // Ireland
  // Add more mappings as needed
};

function OMobileNo({ control, disabled, errors, setValue, countryCode, isCountryCodeEditable }) {
  const inputRef = useRef(null);
  const {t} = useTranslation();

  const validatePhoneNumber = (fullNumber) => {
    const phoneNumber = parsePhoneNumberFromString(fullNumber);
    if (!phoneNumber) {
      return "Please enter a valid mobile number.";
    }
    if (!isValidPhoneNumber(fullNumber)) {
      return "Invalid phone number.";
    }
    return "";
  };

  return (
    <div>
      <Controller
        control={control}
        name="mobile"
        rules={{
          required: t("PLEASE_ENTER_MOBILE_NUMBER"),
          validate: (value) => {
            const fullNumber = value.startsWith("+") ? value : `+${value}`;
            const validationError = validatePhoneNumber(fullNumber);
            if (validationError) {
              return validationError;
            }
            if (value.charAt(0) === "0") {
              return "First char cannot be 0, Please provide valid mobile number.";
            }
          },
        }}
        render={({ field: { onChange, value, ref, ...field } }) => (
          <PhoneInput
            {...field}
            inputExtraProps={{
              ref: (el) => {
                ref(el);
                inputRef.current = el;
              },
              required: true,
              autoFocus: true,
            }}
            inputClass={{
              height: "50px" /* Adjust the height as needed */,
              padding: "10px" /* Optionally adjust padding */,
            }}
            value={value || ""}
            onChange={(val, country) => {
              onChange(val);
              setValue("countryCode", country.dialCode);
            }}
            inputStyle={{
              // padding: "12px",   
              height:"39px",       // py-2 px-3
              width: "100%",                // w-full
              fontSize: "0.875rem",         // text-sm
              color: "#1f2937",             // text-gray-900
              backgroundColor: "transparent", // bg-transparent
              borderWidth: "2px",           // border-2
              borderRadius: "0.5rem",       // rounded-lg
              borderColor: "#DFDFDF",       // border-[#DFDFDF]
              // appearance: "none",           // appearance-none
              outline: "none",              // focus:outline-none
              zIndex: 2,                    // Ensure the input stays on top
              position: "relative", 
              // paddingBottom:"39px"        // Keep the input relative to its container
            }}
            style={{ borderRadius: "75px" }}
            country={countryMapping[countryCode]||"ie"}
            enableSearch
            countryCodeEditable={isCountryCodeEditable}
            disabled={disabled}
          />
        )}
      />
      <ErrorMessage message={errors?.mobile?.message} />
    </div>
  );
}

export default OMobileNo;
