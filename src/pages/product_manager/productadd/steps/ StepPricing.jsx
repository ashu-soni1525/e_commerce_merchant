// import { useFieldArray, useFormContext } from "react-hook-form";
// import OInputField from "components/reusable/OInputField";



// export default function StepAdditionalInfo() {
//   const {
//     register,
//     formState: { errors },
//     control,
//   } = useFormContext();
//     const { watch, setValue } = useFormContext();
//     const productType = watch("type");
//   // --- Dynamic Attributes ---
//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "attributes",
//   });

//   return (
//     <div className="grid grid-cols-12 gap-8 w-full">

//       {/* LEFT SIDE */}
//       <div className={`space-y-6 ${productType!=="simple"?"col-span-12":"col-span-8"}`}>

//         {/* TAGS */}
//         <div>
//           {/* <label className="text-sm font-medium">Tags (comma separated)</label> */}
//             {/* <OInputField
//                     name="title"
//                     type="text"
//                     inputLabel="Product Name"
//                     placeholder="e.g. Men’s Cotton T-shirt"
//                     register={register("title", {
//                         required: "Product name is required",
//                         maxLength: 50,
//                     })}
//                     errors={errors}
//                 /> */}

//           <OInputField
//           name="tags"
//             type="text"
//             inputLabel="Tags (comma separated)"
//             placeholder="e.g. shoes, men, sport"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("tags")}
//           />
//         </div>

//         {/* KEY FEATURES */}
//         <div>
//           {/* <label className="text-sm font-medium">Key Features</label>
//           <textarea
//             rows={4}
//             className="border-2 w-full p-3 rounded-lg"
//             placeholder="List product key features..."
//             {...register("keyFeatures")}
//           /> */}
//             <OInputField
//           name="key Features"
//             type="textarea"
//             inputLabel="Key Features"
//             placeholder="List product key features..."
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("keyFeatures")}
//           />
//         </div>

//         {/* MANUFACTURER */}
//         <div>
//           {/* <label className="text-sm font-medium">Manufacturer Details</label>
//           <textarea
//             rows={2}
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("manufacturer")}
//           /> */}
//           <OInputField
//           name="Manufacturer Details"
//             type="textarea"
//             inputLabel="Manufacturer Details"
//             placeholder="Manufacturer Details"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("manufacturer")}
//           />
//         </div>

//         {/* RETURNABLE & REPLACEABLE */}
//         <div className="grid grid-cols-3 gap-6">
//           <div>
//             <label className="text-sm font-medium">Returnable</label>
//             <select
//               className="border-2 w-full p-3 rounded-lg"
//               {...register("returnable")}
//             >
//               <option value="">Select</option>
//               <option value="yes">Yes</option>
//               <option value="no">No</option>
//             </select>
//           </div>

//           <div>
//             <label className="text-sm font-medium">Replaceable</label>
//             <select
//               className="border-2 w-full p-3 rounded-lg"
//               {...register("replaceable")}
//             >
//               <option value="">Select</option>
//               <option value="yes">Yes</option>
//               <option value="no">No</option>
//             </select>
//           </div>

//           <div>
//             {/* <label className="text-sm font-medium">Return Window (days)</label>
//             <input
//               type="number"
//               className="border-2 w-full p-3 rounded-lg"
//               {...register("returnWindow")}
//             /> */}
//                <OInputField
//           name="Manufacturer Details"
//             type="number"
//             inputLabel="Return Window (days)"
//             // placeholder="Return Window (days)"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("returnWindow")}
//           />
//           </div>
//         </div>

//         {/* WARRANTY */}
//         <div>
//           {/* <label className="text-sm font-medium">Warranty Information</label>
//           <input
//             type="text"
//             placeholder="e.g. 6 months warranty"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("warranty")}
//           /> */}
//                  <OInputField
//           name="Warranty Information"
//             type="number"
//             inputLabel="Warranty Information"
//             placeholder="e.g. 6 months warranty"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("warranty")}
//          />
//         </div>

//         {/* SEO FIELDS */}
//         <h2 className="font-semibold text-lg text-gray-700 mt-6">SEO</h2>
//         <div className="space-y-4">

//           {/* <input
//             type="text"
//             placeholder="Meta Title"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("metaTitle")}
//           /> */}
//             <OInputField
//           name="Meta title"
//             type="text"
//             inputLabel="Meta Title"
//             // placeholder="Meta Title"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("metaTitle")}
//          />
//           {/* <textarea
//             rows={2}
//             placeholder="Meta Description"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("metaDescription")}
//           /> */}
//            <OInputField
//           name="Meta description"
//             type="textarea"
//             inputLabel="Meta description"
//             // placeholder="Meta Title"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("metaDescription")}
//          />

//           {/* <input
//             type="text"
//             placeholder="Meta Keywords (comma separated)"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("metaKeywords")}
//           /> */}
//            <OInputField
//           name="Meta keywords"
//             type="textarea"
//             inputLabel="Meta Keywords (comma separated)"
//             // placeholder="Meta Title"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("metaKeywords")}
//          />
//         </div>

//         {/* ATTRIBUTES SECTION */}
//         <div>
//           <h2 className="font-semibold text-lg text-gray-700 mb-2">
//             Attributes (Optional)
//           </h2>

//           {fields.map((item, index) => (
//             <div key={item.id} className="grid grid-cols-2 gap-4 mb-3">
//               <input
//                 type="text"
//                 placeholder="Attribute Name (e.g. Material)"
//                 className="border-2 p-3 rounded-lg"
//                 {...register(`attributes.${index}.name`)}
//               />
//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   placeholder="Value (e.g. Cotton)"
//                   className="border-2 w-full p-3 rounded-lg"
//                   {...register(`attributes.${index}.value`)}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => remove(index)}
//                   className="text-red-500 text-lg"
//                 >
//                   ✕
//                 </button>
//               </div>
//             </div>
//           ))}

//           <button
//             type="button"
//             onClick={() => append({ name: "", value: "" })}
//             className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
//           >
//             + Add Attribute
//           </button>
//         </div>

//       </div>

//       {/* RIGHT SIDE */}
//       <div className="col-span-4 space-y-6">

//         {/* PRODUCT WEIGHT */}
//         <div>

//           {/* <label className="text-sm font-medium">Product Weight (kg)</label>
//           <input
//             type="number"
//             step="0.01"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("weight")}
//           /> */}
//           {productType === "simple" && (
//             <OInputField
//           name="Product Weight (kg)"
//             type="number"
//             inputLabel="Product Weight (kg)"
//             // placeholder="e.g. 6 months warranty"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("weight")}
//          />)}
//         </div>

//         {/* PACKAGE WEIGHT */}
//         <div>
//           {/* <label className="text-sm font-medium">Package Weight (kg)</label>
//           <input
//             type="number"
//             step="0.01"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("packageWeight")}
//           /> */}
//              {productType === "simple" && (
//            <OInputField
//           name="Package Weight (kg)"
//             type="number"
//             inputLabel="Package Weight (kg)"
//             // placeholder="e.g. 6 months warranty"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("packageWeight")}
//          />)}
//         </div>

//         {/* DIMENSIONS */}
//                 {
//             productType =="simple" && (
//         <div>

//           <label className="text-sm font-medium mb-1 block">Dimensions (cm)</label>

//                   <div className="grid grid-cols-3 gap-3">
//             {/* <input
//               placeholder="L"
//               className="border-2 p-3 rounded-lg"
//               {...register("dimensionLength")}
//             /> */}
//                <OInputField
//           name="Dimensions (cm)"
//             type="number"
//             // inputLabel="Dimensions (cm)"
//             placeholder="L"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("dimensionLength")}
//          />
//             {/* <input
//               placeholder="W"
//               className="border-2 p-3 rounded-lg"
//               {...register("dimensionWidth")}
//             /> */}
//                <OInputField
//           name="Dimensions (cm)"
//             type="number"
//             // inputLabel="Dimensions (cm)"
//             placeholder="W"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("dimensionWidth")}
//          />
//             {/* <input
//               placeholder="H"
//               className="border-2 p-3 rounded-lg"
//               {...register("dimensionHeight")}
//             /> */}
//             <OInputField
//           name="Dimensions (cm)"
//             type="number"
//             // inputLabel="Package Weight (kg)"
//             placeholder="H"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("dimensionHeight")}
//          />
//           </div>


//         </div>)}

//         {/* EXPIRY DATE */}
//         {productType === "simple" && (
//         <div>
//           <label className="text-sm font-medium">Expiry Date</label>
//           <input
//             type="date"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("expiryDate")}
//           />
//         </div>
//         )}

//         {/* BATCH NUMBER */}
//         {productType === "simple" && (
//         <div>
//           {/* <label className="text-sm font-medium">Batch Number</label>
//           <input
//             type="text"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("batchNumber")}
//           /> */}
//           <OInputField
//           name="Batch Number"
//             type="number"
//             inputLabel="Batch Number"
//             // placeholder="H"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("batchNumber")}
//          />
//         </div>)}

//         {/* RETURN SETTINGS FLAGS */}
//         {productType === "simple" && (
//         <div className="space-y-2">
//           <label className="font-medium text-sm">Handling Flags</label>
//   <OInputField
//           name="Fragile Product"
//             type="checkbox"
//             inputLabel="Fragile Product"
//             // placeholder="H"
//             // className="flex"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("fragile")}
//          />
//           {/* <div className="flex items-center gap-2">
//             <input type="checkbox" {...register("fragile")} />
//             <span>Fragile Product</span>
//           </div> */}


//         </div>
//         )}

//         {productType === "simple" && (
//   <OInputField
//           name="Temperature Controlled"
//             type="checkbox"
//             inputLabel="Fragile Product"
//             // placeholder="H"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("temperatureControlled")}
//          />)}
//         {/* STOCK (for simple type products) */}
//         <div>
//           {/* <label className="text-sm font-medium">Stock Quantity</label>
//           <input
//             type="number"
//             className="border-2 w-full p-3 rounded-lg"
//             {...register("stock")}
//           /> */}
//           {productType === "simple" && (
//               <OInputField
//           name="Stock Quantity"
//             type="number"
//             inputLabel="Stock Quantity"
//             // placeholder="H"
//             // className="border-2 w-full p-3 rounded-lg"
//          register= {register("stock")}
//          />)}
//         </div>
//       </div>
//     </div>
//   );
// }
// import { useFormContext } from "react-hook-form";
// import OInputField from "components/reusable/OInputField";

// export default function StepAdditionalInfo() {
//   const {
//     register,
//     formState: { errors },
//     clearErrors
//   } = useFormContext();

//   return (
//     <div className="grid grid-cols-2 gap-6 w-full">

//       {/* LEFT COLUMN */}
//       <div className="space-y-6">

//         {/* Manufacturer Details */}
//         <OInputField
//           name="manufacturerDetails"
//           type="textarea"
//           inputLabel="Manufacturer Details"
//           placeholder="Enter manufacturer details..."
//           register={register("manufacturerDetails", {
//             required: "Manufacturer details required"
//           })}
//           errors={errors}
//         />

//         {/* Warranty */}
//         <OInputField
//           name="warranty"
//           type="text"
//           inputLabel="Warranty (Optional)"
//           placeholder="e.g. 6 Months"
//           register={register("warranty")}
//           errors={errors}
//         />

//         {/* Material */}
//         <OInputField
//           name="material"
//           type="text"
//           inputLabel="Material (Optional)"
//           placeholder="e.g. Cotton, Leather, Plastic"
//           register={register("material")}
//           errors={errors}
//         />

//         {/* Ingredients */}
//         <OInputField
//           name="ingredients"
//           type="textarea"
//           inputLabel="Ingredients (Optional)"
//           placeholder="Aqua, Vitamin E, Aloe Vera Extract"
//           register={register("ingredients")}
//           errors={errors}
//         />

//         {/* Expiry Date */}
//         <div>
//           <label className="text-sm font-medium">Expiry Date</label>
//           <input
//             type="date"
//             className="border p-3 rounded-lg w-full mt-1"
//             {...register("expiryDate")}
//           />
//         </div>

//         {/* Safety Warning */}
//         <OInputField
//           name="safetyWarning"
//           type="textarea"
//           inputLabel="Safety Warning"
//           placeholder="Choking Hazard. Not suitable for children under 3 years."
//           register={register("safetyWarning")}
//           errors={errors}
//         />

//         {/* Care Instructions */}
//         <OInputField
//           name="careInstructions"
//           type="textarea"
//           inputLabel="Care Instructions"
//           placeholder="Washing, cleaning, storage instructions..."
//           register={register("careInstructions")}
//           errors={errors}
//         />

//       </div>

//       {/* RIGHT COLUMN */}
//       <div className="space-y-6">

//         {/* Weight */}
//         <OInputField
//           name="weight"
//           type="number"
//           inputLabel="Product Weight (grams)"
//           placeholder="250"
//           register={register("weight", {
//             required: "Weight is required"
//           })}
//           errors={errors}
//         />

//         {/* Package Weight */}
//         <OInputField
//           name="packageWeight"
//           type="number"
//           inputLabel="Package Weight (grams)"
//           placeholder="300"
//           register={register("packageWeight", {
//             required: "Package weight required"
//           })}
//           errors={errors}
//         />

//         {/* Product Dimensions (Optional) */}
//         <div>
//           <label className="text-sm font-medium">Product Dimensions (Optional)</label>
//           <div className="grid grid-cols-3 gap-3 mt-1">
//             <input
//               type="number"
//               placeholder="L"
//               className="border p-3 rounded-lg"
//               {...register("dimensions.length")}
//             />
//             <input
//               type="number"
//               placeholder="W"
//               className="border p-3 rounded-lg"
//               {...register("dimensions.width")}
//             />
//             <input
//               type="number"
//               placeholder="H"
//               className="border p-3 rounded-lg"
//               {...register("dimensions.height")}
//             />
//           </div>
//         </div>

//         {/* Package Dimensions */}
//         <div>
//           <label className="text-sm font-medium">Package Dimensions (Required)</label>
//           <div className="grid grid-cols-3 gap-3 mt-1">
//             <input
//               type="number"
//               placeholder="L"
//               className="border p-3 rounded-lg"
//               {...register("packageDimensions.length", {
//                 required: "Package dimensions required"
//               })}
//             />
//             <input
//               type="number"
//               placeholder="W"
//               className="border p-3 rounded-lg"
//               {...register("packageDimensions.width", {
//                 required: "Package dimensions required"
//               })}
//             />
//             <input
//               type="number"
//               placeholder="H"
//               className="border p-3 rounded-lg"
//               {...register("packageDimensions.height", {
//                 required: "Package dimensions required"
//               })}
//             />
//           </div>

//           {errors.packageDimensions && (
//             <p className="text-red-500 text-xs mt-1">
//               All package dimensions required
//             </p>
//           )}
//         </div>

//         {/* SEO — Title */}
//         <OInputField
//           name="metaTitle"
//           type="text"
//           inputLabel="Meta Title (Optional)"
//           placeholder="Men's Cotton T-Shirt - Blue | BrandName"
//           register={register("metaTitle")}
//           errors={errors}
//         />

//         {/* SEO — Description */}
//         <OInputField
//           name="metaDescription"
//           type="textarea"
//           inputLabel="Meta Description (Optional)"
//           placeholder="Soft cotton men's blue t-shirt with premium stitching..."
//           register={register("metaDescription")}
//           errors={errors}
//         />

//         {/* SEO Keywords */}
//         <OInputField
//           name="metaKeywords"
//           type="text"
//           inputLabel="Meta Keywords (Optional)"
//           placeholder="cotton t-shirt, blue tshirt, men clothing"
//           register={register("metaKeywords")}
//           errors={errors}
//         />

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

        <OInputField
          name="manufacturerDetails"
          type="textarea"
          inputLabel="Manufacturer Details (Required)"
          placeholder="Enter manufacturer details…"
          register={register("manufacturerDetails", {
            required: "Manufacturer details required",
            onChange: () => clearErrors("manufacturerDetails"),
          })}
          errors={errors}
        />

        <div className="grid grid-cols-2 gap-6">
          <OInputField
            name="warranty"
            type="text"
            inputLabel="Warranty (Optional)"
            placeholder="1 year warranty"
            register={register("warranty")}
            errors={errors}
          />

          <OInputField
            name="material"
            type="text"
            inputLabel="Material"
            placeholder="Cotton, Plastic, Metal…"
            register={register("material")}
            errors={errors}
          />
        </div>

        <OInputField
          name="ingredients"
          type="textarea"
          inputLabel="Ingredients"
          placeholder="Aqua, Vitamin E, Aloe Vera Extract"
          register={register("ingredients")}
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
            register={register("safetyWarning")}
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
          register={register("careInstructions")}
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
                onChange: () => clearErrors("dimensions?.length"),
              })}
              errors={errors}
            />

            <OInputField
              name="dimensions.width"
              type="number"
              inputLabel="Width"
              placeholder="5"
              register={register("dimensions.width", {
                onChange: () => clearErrors("dimensions?.width"),
              })}
              errors={errors}
            />

            <OInputField
              name="dimensions.height"
              type="number"
              inputLabel="Height"
              placeholder="2"
              register={register("dimensions.height", {
                onChange: () => clearErrors("dimensions?.height"),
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
              onChange: () => clearErrors("packageDimensions?.length"),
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
              onChange: () => clearErrors("packageDimensions?.width"),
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
              onChange: () => clearErrors("packageDimensions?.height"),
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
            register={register("metaTitle")}
            errors={errors}
          />

          <OInputField
            name="metaDescription"
            type="textarea"
            inputLabel="Meta Description"
            placeholder="Soft cotton men's blue t-shirt with premium stitching…"
            register={register("metaDescription")}
            errors={errors}
          />

          <OInputField
            name="metaKeywords"
            type="textarea"
            inputLabel="Meta Keywords"
            placeholder="cotton tshirt, men clothing, blue tshirt"
            register={register("metaKeywords")}
            errors={errors}
          />
        </div>

      </div>
    </div>
  );
}
