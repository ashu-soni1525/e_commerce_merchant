import { useEffect, useMemo } from "react";
import { useFormContext } from "react-hook-form";
import Select from "react-select";
import countryList from "react-select-country-list";
import OInputField from "components/reusable/OInputField";
import { Controller } from "react-hook-form";


export default function StepPriceStock() {
  const { register, watch, setValue,control, clearErrors, formState: { errors } } =
    useFormContext();

  const mrp = watch("mrp");
  const discountPercent = watch("discountPercent");

  /** COUNTRY LIST OPTIONS */
  const countryOptions = useMemo(() => countryList().getData(), []);

  /** AUTO CALCULATE PRICE */
  useEffect(() => {
    if (!mrp || !discountPercent) {
      setValue("price", "");
      return;
    }
    const discount = (Number(mrp) * Number(discountPercent)) / 100;
    const finalPrice = Math.round(Number(mrp) - discount);
    setValue("price", finalPrice, { shouldValidate: true });
  }, [mrp, discountPercent]);

  return (
    <div className="w-full mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* LEFT SIDE */}
      <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-gray-200">

        <h2 className="text-lg font-semibold text-gray-800 mb-4">Pricing</h2>

        <OInputField
          name="mrp"
          type="number"
          inputLabel="MRP (Required)"
          placeholder="Enter MRP"
          register={register("mrp", {
            required: "MRP is required",
            onChange: () => clearErrors("mrp"),
          })}
          errors={errors}
        />

        <OInputField
          name="discountPercent"
          type="number"
          inputLabel="Discount %"
          placeholder="Enter discount"
          register={register("discountPercent", {
            onChange: () => clearErrors("discountPercent"),
          })}
          errors={errors}
        />

        <OInputField
          name="price"
          type="number"
          inputLabel="Selling Price"
          disable={true}
          placeholder="Auto calculated"
          register={register("price")}
          errors={errors}
        />

     <OInputField
  name="sellerSKU"
  type="text"
  inputLabel="Seller SKU"
  placeholder="TSHIRT-BLACK-M-001"
  register={register("sellerSKU", {
    required: "Seller SKU required",
    pattern: {
      value: /^[A-Z0-9-]+$/,
      message: "Only letters, numbers and hyphen (-) are allowed",
    },
    onChange: (e) => {
      let value = e.target.value.toUpperCase();

      // ✅ allow only A-Z, 0-9 and -
      value = value.replace(/[^A-Z0-9-]/g, "");

      e.target.value = value;
      clearErrors("sellerSKU");
    },
  })}
  errors={errors}
/>

        <OInputField
          name="barcode"
          type="number"
          inputLabel="Barcode (Optional)"
          placeholder="ex:- 8799798767899"
          register={register("barcode", {
            onChange: () => clearErrors("barcode"),
          })}
          errors={errors}
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-gray-200">

        <h2 className="text-lg font-semibold text-gray-800 mb-4">Stock & Policy</h2>

        <OInputField
          name="hsnCode"
          type="text"
          inputLabel="HSN Code (Required)"
          placeholder="6109"
          register={register("hsnCode", {
            required: "HSN Code is required",
            onChange: () => clearErrors("hsnCode"),
          })}
          errors={errors}
        />

        <OInputField
          name="gstPercent"
          type="number"
          inputLabel="GST %"
          placeholder="5"
          register={register("gstPercent", {
            required: "GST % Required",
            onChange: () => clearErrors("gstPercent"),
          })}
          errors={errors}
        />

        {/* STOCK TYPE */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Stock Type
          </label>
          <select
            className="border p-3 rounded-lg w-full mt-1 focus:ring-2 focus:ring-gray-300"
            {...register("stockType", {
              required: "Stock type required",
              onChange: () => clearErrors("stockType"),
            })}
          >
            <option value="">Select Stock Type</option>
            <option value="count">Count</option>
            <option value="unlimited">Unlimited</option>
          </select>
          <p className="text-xs text-red-500">{errors.stockType?.message}</p>
        </div>

        <OInputField
          name="stock"
          type="number"
          inputLabel="Stock Count"
          placeholder="Enter stock"
          register={register("stock", {
            required: "Stock required",
            onChange: () => clearErrors("stock"),
          })}
          errors={errors}
        />

        {/* COUNTRY SELECT – react-select */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Country of Origin
          </label>

          {/* <Select
            options={countryOptions}
            className="mt-1"
            onChange={(selected) =>
              setValue("countryOfOrigin", selected.label, { shouldValidate: true })
            }
            placeholder="Select country"
            styles={{
              control: (base) => ({
                ...base,
                borderRadius: "8px",
                padding: "2px",
                borderColor: errors.countryOfOrigin ? "#EF4444" : "#d1d5db",
                boxShadow: "none",
                "&:hover": { borderColor: "#9ca3af" },
              }),
            }}
          />

          <p className="text-xs text-red-500">
            {errors.countryOfOrigin?.message}
          </p> */}
       <Controller
    name="countryOfOrigin"
    control={control}
    rules={{ required: "Country of origin is required" }}
    render={({ field }) => (
      <Select
        {...field}
        options={countryOptions}
        className="mt-1"
        placeholder="Select country"

        /* ✅ IMPORTANT FIX */
        value={field.value || null}
         onChange={(selected) => {
          field.onChange(selected);          // ✅ update value
          clearErrors("countryOfOrigin");    // ✅ remove error immediately
        }}

        styles={{
          control: (base) => ({
            ...base,
            borderRadius: "8px",
            padding: "2px",
            borderColor: errors.countryOfOrigin ? "#EF4444" : "#d1d5db",
            boxShadow: "none",
            "&:hover": { borderColor: "#9ca3af" },
          }),
        }}
      />
    )}
  />

  {/* ✅ ERROR MESSAGE */}
  {errors.countryOfOrigin && (
    <p className="text-red-500 text-sm mt-1">
      {errors.countryOfOrigin.message}
    </p>
  )}
        </div>

        <OInputField
          name="procurementSLA"
          type="number"
          inputLabel="Procurement SLA (Days)"
          placeholder="2"
          register={register("procurementSLA", {
            required: "SLA required",
            onChange: () => clearErrors("procurementSLA"),
          })}
          errors={errors}
        />

        {/* RETURNABLE */}
        <div>
          <label className="text-sm font-medium text-gray-700">Returnable</label>
          <select
            className="border p-3 rounded-lg w-full mt-1 focus:ring-2 focus:ring-gray-300"
            {...register("returnable", {
              required: "Returnable field required",
              onChange: () => clearErrors("returnable"),
            })}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
          <p className="text-xs text-red-500">{errors.returnable?.message}</p>
        </div>

        {/* REPLACEABLE */}
        <div>
          <label className="text-sm font-medium text-gray-700">Replaceable</label>
          <select
            className="border p-3 rounded-lg w-full mt-1 focus:ring-2 focus:ring-gray-300"
            {...register("replaceable", {
              required: "Replaceable required",
              onChange: () => clearErrors("replaceable"),
            })}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
          <p className="text-xs text-red-500">{errors.replaceable?.message}</p>
        </div>

        <OInputField
          name="returnWindow"
          type="number"
          inputLabel="Return Window (Days)"
          placeholder="7"
          register={register("returnWindow", {
            required: "Return window required",
            onChange: () => clearErrors("returnWindow"),
          })}
          errors={errors}
        />
      </div>
    </div>
  );
}
