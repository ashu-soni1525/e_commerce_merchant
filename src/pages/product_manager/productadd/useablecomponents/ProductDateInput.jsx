import { useFormContext } from "react-hook-form";

export default function ProductDateInput({
  name = "productDate",
  label = "Product Date",
  required = false,
}) {
  const {
    register,
    formState: { errors },
    clearErrors,
  } = useFormContext();

  // compute max date in yyyy-mm-dd format
  const maxDate = new Date().toISOString().split("T")[0];

  return (
    <div className="w-full mt-4">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <input
        type="date"
        id={name}
        className={`
          w-full border-2 p-3 rounded-lg bg-white 
          focus:ring-2 focus:ring-blue-300 focus:border-blue-500 
          text-gray-700
          ${errors[name] ? "border-red-500" : "border-gray-300"}
        `}
        // use register's onChange to both update the value and clear errors
        {...register(name, {
          required: required ? `${label} is required` : undefined,
          onChange: () => {
            clearErrors(name); // use variable, not the string "name"
          },
        })}
        max={maxDate}
      />

      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>
      )}
    </div>
  );
}
