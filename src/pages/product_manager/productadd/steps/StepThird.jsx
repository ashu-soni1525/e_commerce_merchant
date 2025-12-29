
// import { useFormContext } from "react-hook-form";
// import OInputField from "components/reusable/OInputField";

// export default function StepAdditionalDetails() {
//   const { register, clearErrors, formState: { errors } } = useFormContext();

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full mt-6">

//       {/* LEFT SIDE BOX */}
//       <div className="bg-white shadow-lg rounded-2xl p-6 space-y-8 border border-gray-100">

//         <h2 className="text-xl font-semibold text-gray-700 mb-2">
//           Product Specifications
//         </h2>

//         <OInputField
//           name="manufacturerDetails"
//           type="textarea"
//           inputLabel="Manufacturer Details (Required)"
//           placeholder="Enter manufacturer details…"
//           register={register("manufacturerDetails", {
//             required: "Manufacturer details required",
//             onChange: () => clearErrors("manufacturerDetails"),
//           })}
//           errors={errors}
//         />

//         <div className="grid grid-cols-2 gap-6">

//           {/* ✔ UPDATED WARRANTY FIELD */}
//           <OInputField
//             name="warranty.duration"
//             type="number"
//             inputLabel="Warranty (Optional) (year)"
//             placeholder="Ex:- 1"
//             register={register("warranty.duration")}
//             errors={errors}
//           />

//           {/* Hidden warranty type default (backend requires it) */}
//           <input
//             type="hidden"
//             value="manufacturer"
//             {...register("warranty.type")}
//           />

//           <OInputField
//             name="material"
//             type="text"
//             inputLabel="Material"
//             placeholder="Cotton, Plastic, Metal…"
//             register={register("material")}
//             errors={errors}
//           />
//         </div>

//         <OInputField
//           name="ingredients"
//           type="textarea"
//           inputLabel="Ingredients"
//           placeholder="Aqua, Vitamin E, Aloe Vera Extract"
//           register={register("ingredients")}
//           errors={errors}
//         />

//         <div className="grid grid-cols-2 gap-6">
//           <OInputField
//             name="expiryDate"
//             type="date"
//             inputLabel="Expiry Date"
//             register={register("expiryDate")}
//             errors={errors}
//           />

//           <OInputField
//             name="safetyWarning"
//             type="textarea"
//             inputLabel="Safety Warning"
//             placeholder="Choking hazard. Not for kids under 3 years."
//             register={register("safetyWarning")}
//             errors={errors}
//           />
//         </div>
//       </div>

//       {/* RIGHT SIDE BOX */}
//       <div className="bg-white shadow-lg rounded-2xl p-6 space-y-8 border border-gray-100">

//         <h2 className="text-xl font-semibold text-gray-700 mb-2">
//           Packaging & SEO Details
//         </h2>

//         <OInputField
//           name="careInstructions"
//           type="textarea"
//           inputLabel="Care Instructions"
//           placeholder="Washing / cleaning / storage instructions…"
//           register={register("careInstructions")}
//           errors={errors}
//         />

//         {/* SEPARATE DIMENSION FIELDS */}
//         <div>
//           <label className="text-sm font-medium text-gray-700">
//             Product Dimensions
//           </label>

//           <div className="grid grid-cols-3 gap-6 mt-2">
//             <OInputField
//               name="dimensions.length"
//               type="number"
//               inputLabel="Length"
//               placeholder="10"
//               register={register("dimensions.length", {
//                 onChange: () => clearErrors("dimensions?.length"),
//               })}
//               errors={errors}
//             />

//             <OInputField
//               name="dimensions.width"
//               type="number"
//               inputLabel="Width"
//               placeholder="5"
//               register={register("dimensions.width", {
//                 onChange: () => clearErrors("dimensions?.width"),
//               })}
//               errors={errors}
//             />

//             <OInputField
//               name="dimensions.height"
//               type="number"
//               inputLabel="Height"
//               placeholder="2"
//               register={register("dimensions.height", {
//                 onChange: () => clearErrors("dimensions?.height"),
//               })}
//               errors={errors}
//             />
//           </div>
//         </div>

//         {/* GENERAL WEIGHT FIELDS */}
//         <div className="grid grid-cols-2 gap-6">
//           <OInputField
//             name="weight"
//             type="number"
//             inputLabel="Weight (g)"
//             placeholder="250"
//             register={register("weight")}
//             errors={errors}
//           />

//           <OInputField
//             name="packageWeight"
//             type="number"
//             inputLabel="Package Weight (g)"
//             placeholder="350"
//             register={register("packageWeight")}
//             errors={errors}
//           />
//         </div>

//         {/* PACKAGE DIMENSIONS */}
//         <div className="grid grid-cols-3 gap-6">
//           <OInputField
//             name="packageDimensions.length"
//             type="number"
//             inputLabel="Pkg Length"
//             placeholder="12"
//             register={register("packageDimensions.length", {
//               required: "Required",
//               onChange: () => clearErrors("packageDimensions?.length"),
//             })}
//             errors={errors}
//           />

//           <OInputField
//             name="packageDimensions.width"
//             type="number"
//             inputLabel="Pkg Width"
//             placeholder="6"
//             register={register("packageDimensions.width", {
//               required: "Required",
//               onChange: () => clearErrors("packageDimensions?.width"),
//             })}
//             errors={errors}
//           />

//           <OInputField
//             name="packageDimensions.height"
//             type="number"
//             inputLabel="Pkg Height"
//             placeholder="3"
//             register={register("packageDimensions.height", {
//               required: "Required",
//               onChange: () => clearErrors("packageDimensions?.height"),
//             })}
//             errors={errors}
//           />
//         </div>

//         {/* META SEO SECTION */}
//         <div className="space-y-6">
//           <OInputField
//             name="metaTitle"
//             type="text"
//             inputLabel="Meta Title"
//             placeholder="Men's Cotton T-Shirt - Blue | BrandName"
//             register={register("metaTitle")}
//             errors={errors}
//           />

//           <OInputField
//             name="metaDescription"
//             type="textarea"
//             inputLabel="Meta Description"
//             placeholder="Soft cotton men's blue t-shirt with premium stitching…"
//             register={register("metaDescription")}
//             errors={errors}
//           />

//           <OInputField
//             name="metaKeywords"
//             type="textarea"
//             inputLabel="Meta Keywords"
//             placeholder="cotton tshirt, men clothing, blue tshirt"
//             register={register("metaKeywords")}
//             errors={errors}
//           />
//         </div>

//       </div>
//     </div>
//   );
// }
import { useFormContext } from "react-hook-form";
import OInputField from "components/reusable/OInputField";

export default function StepAdditionalDetails() {
  const { register, clearErrors, formState: { errors } } = useFormContext();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full mt-6">

      {/* LEFT SIDE BOX */}
      <div className="bg-white shadow-lg rounded-2xl p-6 space-y-8 border border-gray-100">

        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Product Specifications
        </h2>

        {/* MANUFACTURER DETAILS - Split into name and address */}
        <div className="space-y-4">
          <label className="text-sm font-medium text-gray-700">
            Manufacturer Details (Required)
          </label>

         <OInputField
  name="manufacturerDetails.name"
  type="text"
  inputLabel="Manufacturer Name"
  placeholder="Enter manufacturer name…"
  register={register("manufacturerDetails.name", {
    required: "Manufacturer name is required",
    pattern: {
      value: /^[a-zA-Z ]+$/,
      message: "Only letters, numbers and spaces are allowed",
    },
    onChange: (e) => {
      // remove special characters if pasted or typed
      e.target.value = e.target.value.replace(/[^a-zA-Z ]/g, "");
      clearErrors("manufacturerDetails.name");
    },
  })}
  errors={errors}
/>


          <OInputField
            name="manufacturerDetails.address"
            type="textarea"
            inputLabel="Manufacturer Address"
            placeholder="Enter manufacturer address"
            register={register("manufacturerDetails.address", {
              required: "Manufacturer address is required",
              onChange: () => clearErrors("manufacturerDetails.address"),

            })}
            errors={errors}
          />
        </div>

        <div className="grid grid-cols-2 gap-6">

          {/* WARRANTY FIELD */}
          <OInputField
            name="warranty.duration"
            type="number"
            inputLabel="Warranty (Optional) (year)"
            placeholder="Ex:- 1"
            register={register("warranty.duration")}
            errors={errors}
          />

          {/* Hidden warranty type default (backend requires it) */}
          <input
            type="hidden"
            value="manufacturer"
            {...register("warranty.type")}
          />

          <OInputField
            name="material"
            type="text"
            inputLabel="Material"
            placeholder="Cotton, Plastic, Metal…"
            register={register("material",{
                 pattern: {
                value: /^[a-zA-Z0-9, ]+$/,
                message: "Special characters are not allowed",
              },
              onChange: (e) => {
                // remove special characters if pasted
                e.target.value = e.target.value.replace(/[^a-zA-Z0-9, ]/g, "");
                clearErrors("material");
              },
            })}
            errors={errors}
          />
        </div>

        <OInputField
          name="ingredients"
          type="textarea"
          inputLabel="Ingredients"
          placeholder="Aqua, Vitamin E, Aloe Vera Extract"
          register={register("ingredients",{
              pattern: {
                value: /^[a-zA-Z0-9, ]+$/,
                message: "Special characters are not allowed",
              },
              onChange: (e) => {
                // remove special characters if pasted
                e.target.value = e.target.value.replace(/[^a-zA-Z0-9, ]/g, "");
                clearErrors("ingredients");
              },
          })}
          errors={errors}
        />

        <div className="grid grid-cols-2 gap-6">
          <OInputField
            name="expiryDate"
            type="date"
            inputLabel="Expiry Date"
            register={register("expiryDate")}
            errors={errors}
          />

          <OInputField
            name="safetyWarning"
            type="textarea"
            inputLabel="Safety Warning"
            placeholder="Choking hazard. Not for kids under 3 years."
            register={register("safetyWarning",{
                pattern: {
                value: /^[a-zA-Z0-9. ]+$/,
                message: "Special characters are not allowed",
              },
              onChange: (e) => {
                // remove special characters if pasted
                e.target.value = e.target.value.replace(/[^a-zA-Z0-9. ]/g, "");
                clearErrors("safetyWarning");
              },
            })}
            errors={errors}
          />
        </div>
      </div>

      {/* RIGHT SIDE BOX */}
      <div className="bg-white shadow-lg rounded-2xl p-6 space-y-8 border border-gray-100">

        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Packaging & SEO Details
        </h2>

        <OInputField
          name="careInstructions"
          type="textarea"
          inputLabel="Care Instructions"
          placeholder="Washing / cleaning / storage instructions…"
          register={register("careInstructions", {
            required: "Care instruciton is required.",
              pattern: {
                value: /^[a-zA-Z0-9 ]+$/,
                message: "Special characters are not allowed",
              },
              onChange: (e) => {
                // remove special characters if pasted
                e.target.value = e.target.value.replace(/[^a-zA-Z0-9 ]/g, "");
                clearErrors("careInstructions");
              },
            // onChange: () => clearErrors("careInstructions"),
          })}
          errors={errors}
        />

        {/* SEPARATE DIMENSION FIELDS */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Product Dimensions
          </label>

          <div className="grid grid-cols-3 gap-6 mt-2">
            <OInputField
              name="dimensions.length"
              type="number"
              inputLabel="Length"
              placeholder="10"
              register={register("dimensions.length", {
                // onChange: () => clearErrors("dimensions?.length"),
              })}
              errors={errors}
            />

            <OInputField
              name="dimensions.width"
              type="number"
              inputLabel="Width"
              placeholder="5"
              register={register("dimensions.width", {
                // onChange: () => clearErrors("dimensions?.width"),
              })}
              errors={errors}
            />

            <OInputField
              name="dimensions.height"
              type="number"
              inputLabel="Height"
              placeholder="2"
              register={register("dimensions.height", {
                // onChange: () => clearErrors("dimensions?.height"),
              })}
              errors={errors}
            />
          </div>
        </div>

        {/* GENERAL WEIGHT FIELDS */}
        <div className="grid grid-cols-2 gap-6">
          <OInputField
            name="weight"
            type="number"
            inputLabel="Weight (g)"
            placeholder="250"
            register={register("weight")}
            errors={errors}
          />

          <OInputField
            name="packageWeight"
            type="number"
            inputLabel="Package Weight (g)"
            placeholder="350"
            register={register("packageWeight")}
            errors={errors}
          />
        </div>

        {/* PACKAGE DIMENSIONS */}
        <div className="grid grid-cols-3 gap-6">
          <OInputField
            name="packageDimensions.length"
            type="number"
            inputLabel="Pkg Length"
            placeholder="12"
            register={register("packageDimensions.length", {
              required: "Required",
              // onChange: () => clearErrors("packageDimensions?.length"),
            })}
            errors={errors}
          />

          <OInputField
            name="packageDimensions.width"
            type="number"
            inputLabel="Pkg Width"
            placeholder="6"
            register={register("packageDimensions.width", {
              required: "Required",
              // onChange: () => clearErrors("packageDimensions?.width"),
            })}
            errors={errors}
          />

          <OInputField
            name="packageDimensions.height"
            type="number"
            inputLabel="Pkg Height"
            placeholder="3"
            register={register("packageDimensions.height", {
              required: "Required",
              // onChange: () => clearErrors("packageDimensions?.height"),
            })}
            errors={errors}
          />
        </div>

        {/* META SEO SECTION */}
        <div className="space-y-6">
          <OInputField
            name="metaTitle"
            type="text"
            inputLabel="Meta Title"
            placeholder="Men's Cotton T-Shirt - Blue | BrandName"
            register={register("metaTitle",{
                pattern: {
                value: /^[a-zA-Z ]+$/,
                message: "Special characters are not allowed",
              },
              onChange: (e) => {
                // remove special characters if pasted
                e.target.value = e.target.value.replace(/[^a-zA-Z ]/g, "");
                clearErrors("metaTitle");
              },
            })}
            errors={errors}
          />

          <OInputField
            name="metaDescription"
            type="textarea"
            inputLabel="Meta Description"
            placeholder="Soft cotton men's blue t-shirt with premium stitching…"
            register={register("metaDescription",{
                pattern: {
                value: /^[a-zA-Z0-9 ]+$/,
                message: "Special characters are not allowed",
              },
              onChange: (e) => {
                // remove special characters if pasted
                e.target.value = e.target.value.replace(/[^a-zA-Z0-9 ]/g, "");
                clearErrors("metaDescription");
              },
            })}
            errors={errors}
          />

          <OInputField
            name="metaKeywords"
            type="textarea"
            inputLabel="Meta Keywords"
            placeholder="cotton tshirt, men clothing, blue tshirt"
            register={register("metaKeywords",{
                pattern: {
                value: /^[a-zA-Z0-9 ]+$/,
                message: "Special characters are not allowed",
              },
              onChange: (e) => {
                // remove special characters if pasted
                e.target.value = e.target.value.replace(/[^a-zA-Z0-9 ]/g, "");
                clearErrors("metaKeywords");
              },
            })}
            errors={errors}
          />
        </div>

      </div>
    </div>
  );
}