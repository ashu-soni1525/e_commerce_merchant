// components/ODateInput.js
import Flatpickr from "react-flatpickr";
import { Controller } from "react-hook-form";
import "flatpickr/dist/themes/material_blue.css";

const pickerClasses = [
  "cursor-pointer",
  "bg-calendar dark:bg-calendarDark",
  "bg-[right_10px_top_10px]",
  "bg-[length:18px_18px]",
  "bg-no-repeat",
  "flex",
  "flex-row-reverse",
  "border",
  "outline-none",
  "text-gray900",
  "text-sm",
  "rounded-lg",
  "block",
  "w-full",
  "p-2",
  "bg-bg",
  "dark:placeholder-text",
  "text-text",
  "dark:focus:border-blue-500",
];

const ODateInput = ({ name, inputLabel, control, errors }) => {
  const today = new Date();

  // Set date restrictions based on field type
  const getDateOptions = () => {
    const options = {
      dateFormat: "d-m-Y",
      allowInput: true,
      disableMobile: true,
    };

    switch (name) {
      case 'expiryDate':
        // Expiry date: cannot select past dates or today
        options.minDate = new Date(today.getTime() + 24 * 60 * 60 * 1000); // Tomorrow
        break;
      case 'manufacturedDate':
        // Manufactured date: cannot select future dates
        options.maxDate = today;
        break;
      default:
        break;
    }

    return options;
  };
  const formatDate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}/${m}/${d}`;
  };

  const handleDateChange = (dates, currentDate, self, onChange) => {
    const selectedDate = dates[0];

    if (!selectedDate) {
      onChange(null);
      return;
    }

    // Validation for expiry date
    if (name === "expiryDate") {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);

      if (selectedDate < tomorrow) {
        self.setDate(tomorrow, true);
        onChange(formatDate(tomorrow)); // <-- format when sending
        return;
      }
    }

    // Validation for manufactured date
    if (name === "manufacturedDate") {
      const today = new Date();
      today.setHours(23, 59, 59, 999);

      if (selectedDate > today) {
        self.setDate(today, true);
        onChange(formatDate(today)); // <-- format when sending
        return;
      }
    }

    // Send formatted date to React Hook Form
    onChange(formatDate(selectedDate));
  };


  // Validation rules
  const getValidationRules = () => {
    const rules = {
      required: name === 'expiryDate' ? 'Expiry date is required' : false,
    };

    if (name === 'expiryDate') {
      rules.validate = {
        validExpiry: (value) => {
          if (value) {
            const selectedDate = new Date(value);
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(0, 0, 0, 0);
            return selectedDate >= tomorrow || 'Expiry date must be after today';
          }
          return true;
        }
      };
    }

    if (name === 'manufacturedDate') {
      rules.validate = {
        validManufacture: (value) => {
          if (value) {
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(23, 59, 59, 999);
            return selectedDate <= today || 'Manufactured date cannot be in the future';
          }
          return true;
        }
      };
    }

    return rules;
  };

  return (
    <div>
      <label className="block mb-2 text-sm font-medium text-gray-700">
        {inputLabel}
        {name === 'expiryDate' && <span className="text-red-500 ml-1">*</span>}
      </label>
      <Controller
        name={name}
        control={control}
        rules={getValidationRules()}
        render={({ field: { onChange, value, onBlur } }) => (
          <Flatpickr
            className={pickerClasses.join(" ")}
            placeholder={`Select ${inputLabel.toLowerCase()}`}
            options={getDateOptions()}
            value={value || ''}
            onChange={(dates, currentDate, self) => handleDateChange(dates, currentDate, self, onChange)}
            onBlur={onBlur}
          />
        )}
      />
      {errors && errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>
      )}
    </div>
  );
};

export default ODateInput;