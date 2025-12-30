// import { useFormContext } from "react-hook-form";
// import OInputField from "components/reusable/OInputField";
// import ProductDateInput from "../useablecomponents/ProductDateInput";
// import { useEffect } from "react";
// import Select, { components } from "react-select";
// import { Controller, useForm } from "react-hook-form";
// import ProductMediaUpload from '../useablecomponents/ProductMediaUpload';

// import { useCategories } from "../hooks/useCategories";
// import { useBrands } from "../hooks/useBrand";
// import { useCategoryAttributes } from "../hooks/useCategoryAttributes";
// import ProductAttributesSection from "../useablecomponents/ProductAttributesSection";

// export default function StepBasicInfo() {
//     const tooltipClass =
//         "absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-2 whitespace-nowrap bg-gray-900 text-white text-sm rounded-md shadow-lg z-50 border border-gray-700";

//     const Option = (props) => (
//         <components.Option {...props}>
//             <div className="relative group">
//                 {props.data.label}

//                 {/* Tooltip INSIDE container (safe & always visible) */}
//                 <div
//                     className="
//           absolute right-0 bottom-0 mb-1 
//           bg-gray-500 text-white text-xs 
//           px-3 py-2 rounded-md 
//           whitespace-normal w-max max-w-xs 
//           opacity-0 group-hover:opacity-100 
//           transition-opacity duration-75
//           pointer-events-none z-50
//         "
//                 >
//                     {props.data.fullPath}
//                 </div>
//             </div>
//         </components.Option>
//     );


//     const SingleValue = (props) => (
//         <components.SingleValue {...props}>
//             <div className="relative group">
//                 {props.data.label}

//                 <div
//                     className="
//           absolute left-0 top-full mt-1 
//           bg-gray-900 text-white text-xs 
//           px-3 py-1.5 rounded-md 
//           whitespace-normal w-max max-w-xs
//           opacity-0 group-hover:opacity-100 
//           transition-opacity duration-75
//           pointer-events-none z-50
//         "
//                 >
//                     {props.data.fullPath}
//                 </div>
//             </div>
//         </components.SingleValue>
//     );


//     const {
//         register, control,
//         formState: { errors }, clearErrors
//     } = useFormContext();
//     const { watch, setValue } = useFormContext();
//     const productType = watch("type");
//     const title = watch("title");
//     const mrp = watch("mrp");
//     const discountPercent = watch("discountPercent");

//     // ---------- AUTO SLUG ----------
//     const generateSlug = (text = "") =>
//         text
//             .toLowerCase()
//             .trim()
//             .replace(/\s+/g, "-")       // replace spaces with dash
//             .replace(/[^a-z0-9-]/g, "") // remove symbols
//             .replace(/-+/g, "-");       // collapse multiple dashes

//     useEffect(() => {
//         if (title) {
//             const slug = generateSlug(title);
//             setValue("slug", slug, { shouldValidate: true });
//         }
//     }, [title, setValue]);

//     // ---------- AUTO PRICE CALC ----------
//     useEffect(() => {
//         if (!mrp || !discountPercent) {
//             setValue("price", "");
//             return;
//         }

//         const discount = (mrp * discountPercent) / 100;
//         const sellingPrice = Math.round(mrp - discount);

//         setValue("price", sellingPrice, { shouldValidate: true });
//     }, [mrp, discountPercent, setValue]);
//     useEffect(() => {
//         const rawTags = watch("tags");
//         const rawKF = watch("keyFeatures");

//         // Convert tags (comma separated → array)
//         if (typeof rawTags === "string") {
//             const tagsArray = rawTags
//                 .split(",")
//                 .map(t => t.trim())
//                 .filter(t => t.length > 0);

//             setValue("tags", tagsArray);
//         }

//         // Convert keyFeatures (newline separated → array)
//         if (typeof rawKF === "string") {
//             const keyFeatureArr = rawKF
//                 .split("\n")
//                 .map(line => line.trim())
//                 .filter(line => line.length > 0);

//             setValue("keyFeatures", keyFeatureArr);
//         }

//     }, [watch("tags"), watch("keyFeatures")]);



//     const { data: categories } = useCategories();
//     // const categoryOptions = categories?.docs?.map((item) => {
//     //     return {
//     //         label: item.name {item.fullPath},
//     //         value: item._id,
//     //         fullPath: item.fullPath,
//     //     };
//     // })
//     const categoryOptions = categories?.docs?.map((item) => ({
//         label: `${item.name}`,
//         value: item._id,
//         fullPath: item.fullPath,
//     }));
//     const { data: brands } = useBrands();
//     const brandOptions = brands?.docs?.map((item) => {
//         return {
//             label: item.name,
//             value: item._id,
//         };
//     })
//     console.log("brandsdata", brands);
//     const categoryId = watch("categoryId");
//     // const { data: categoryAttributes } = useCategoryAttributes(categoryId);


//     return (
//         <>

//             <div className="grid grid-cols-12 gap-6 w-full">

//                 {/* ------------------ LEFT SIDE ------------------ */}
//                 <div className="col-span-8 space-y-6">

//                     {/* Product Name */}
//                     <OInputField
//                         name="title"
//                         type="text"
//                         inputLabel="Product Title"
//                         placeholder="e.g. Men’s Cotton T-shirt"
//                         register={register("title", {
//                             required: "Product name is required",
//                             maxLength: 50,
//                             onChange: () => {
//                                 clearErrors("title");
//                             }
//                         })}
//                         errors={errors}
//                     />


//                     {/* Slug */}
//                     {/* <OInputField
//                     name="slug"
//                     type="text"
//                     inputLabel="Slug"
//                     placeholder="auto-generated"
//                     disable={true}                      // user cannot edit slug
//                     register={register("slug")}
//                     errors={errors}

//                 /> */}


//                     {/* Full Description */}
//                     <OInputField
//                         name="description"
//                         type="textarea"
//                         inputLabel="Description"
//                         placeholder="Write product description..."
//                         register={register("description", {
//                             required: "Description is required",
//                         })}
//                         onChange={() => {
//                             clearErrors("description");
//                         }
//                         }
//                         errors={errors}
//                     />
//                     {/* Short Description */}
//                     <OInputField
//                         name="shortDescription"
//                         type="textarea"
//                         inputLabel="Short Description"
//                         placeholder="Soft cotton tee suitable for all seasons."
//                         register={register("shortDescription")}
//                         errors={errors}
//                     />

//                     {/* Type */}

//                     {/* Size */}
//                     {/* <div className="">
//                     <label className="text-sm font-medium">Add Size</label>
//                     <select className="border-2 p-3 rounded-lg w-full mt-1" {...register("size")}>
//                         <option value="">Select Size</option>
//                         <option value="38">EU-38</option>
//                         <option value="39">EU-39</option>
//                         <option value="40">EU-40</option>
//                         <option value="41">EU-41</option>
//                         <option value="42">EU-42</option>
//                     </select>
//                 </div> */}
//                     {/* Category + Brand */}
//                     <div className="grid grid-cols-2 gap-6">


//                         <div>
//                             <label className="text-sm font-medium mb-2">Category</label>
//                             <Controller
//                                 name="categoryId"
//                                 control={control}
//                                 rules={{ required: "Category required" }}
//                                 render={({ field }) => {
//                                     const options = categoryOptions || [];

//                                     return (
//                                         <Select
//                                             options={options}
//                                             placeholder="Select category"
//                                             components={{ Option, SingleValue }}
//                                             value={options.find(opt => opt.value === field.value) || null}
//                                             onChange={(selected) => {
//                                                 field.onChange(selected.value);
//                                                 clearErrors("categoryId");
//                                             }}
//                                             classNamePrefix="select"
//                                         />
//                                     );
//                                 }}
//                             />


//                             <p className="text-red-500 text-xs">{errors.categoryId?.message}</p>
//                         </div>
//                         <div>
//                             <label className="text-sm font-medium mb-2">Brand</label>

//                             <Controller
//                                 name="brandId"
//                                 control={control}
//                                 rules={{ required: "Brand required" }}
//                                 render={({ field }) => {
//                                     const options = brandOptions || [];

//                                     return (
//                                         <Select
//                                             options={options}
//                                             placeholder="Select Brand"
//                                             classNamePrefix="select"

//                                             // IMPORTANT: manually map value from RHF to react-select
//                                             value={options.find(opt => opt.value === field.value) || null}

//                                             // IMPORTANT: update RHF + clear error
//                                             onChange={(selected) => {
//                                                 field.onChange(selected.value);
//                                                 clearErrors("brandId");
//                                             }}
//                                         />
//                                     );
//                                 }}
//                             />

//                             <p className="text-red-500 text-xs">{errors.brandId?.message}</p>




//                         </div>
//                         <div>
//                             {/* <label className="text-sm font-medium">Tags (comma separated)</label> */}
//                             {/* <OInputField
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

//                             <OInputField
//                                 name="tags"
//                                 type="text"
//                                 inputLabel="Tags (comma separated)"
//                                 placeholder="e.g. shoes, men, sport"
//                                 // className="border-2 w-full p-3 rounded-lg"
//                                 register={register("tags")}
//                             />
//                         </div>
//                         <div>
//                             {/* <label className="text-sm font-medium">Key Features</label>
//           <textarea
//             rows={4}
//             className="border-2 w-full p-3 rounded-lg"
//             placeholder="List product key features..."
//             {...register("keyFeatures")}
//           /> */}
//                             <OInputField
//                                 name="keyFeatures"
//                                 type="textarea"
//                                 inputLabel="Key Features"
//                                 placeholder="List product key features..."
//                                 register={register("keyFeatures")}
//                             />

//                         </div>


//                     </div>

//                     {/* Pricing */}
//                     {/* <div className="grid grid-cols-3  gap-6">

//                     {productType === "simple" && (
//                         <OInputField
//                             name="mrp"
//                             type="number"
//                             inputLabel="MRP"
//                             register={register("mrp", { required: "MRP required" })}
//                             errors={errors}
//                         />)}
//                     {productType === "simple" && (
//                         <OInputField
//                             name="discountPercent"
//                             type="number"
//                             inputLabel="Discount %"
//                             register={register("discountPercent")}
//                             errors={errors}
//                         />)}
//                     {productType === "simple" && (<OInputField
//                         name="price"
//                         type="number"
//                         inputLabel="Selling Price"
//                         register={register("price", { required: "Price required" })}
//                         errors={errors}
//                     />)}
//                 </div> */}





//                     {/* Country */}

//                 </div>

//                 {/* ------------------ RIGHT SIDE ------------------ */}
//                 <div className="col-span-4">

//                     <div>
//                         <label className="text-sm font-medium mb-1 block">Product Type</label>
//                         <select
//                             className="border-2 w-full p-3 rounded-lg bg-white"
//                             {...register("type", {
//                                 required: "Type is required",
//                                 onChange: (e) => {
//                                     clearErrors("type");   // remove error
//                                 }
//                             })}
//                         >
//                             <option value="">Select Type</option>
//                             <option value="simple">Simple</option>
//                             <option value="variant">Variant</option>
//                         </select>
//                         <p className="text-red-500 text-xs">{errors.type?.message}</p>
//                     </div>


//                     {/* Product Date */}
//                     {/* <ProductDateInput
//                     name="productDate"
//                     label="Product Date"
//                     required={true}
//                 /> */}

//                     {/* Barcode, HSN, GST */}

//                     {/* <div className="mt-2">
//                     <OInputField
//                         name="barcode"
//                         type="text"
//                         inputLabel="Barcode"
//                         register={register("barcode")}
//                         errors={errors}
//                     />
//                 </div> */}

//                     {/* <OInputField
//                     name="hsnCode"
//                     type="text"
//                     inputLabel="HSN Code"
//                     register={register("hsnCode")}
//                     errors={errors}
//                 /> */}

//                     {/* <OInputField
//                     name="gstPercent"
//                     type="number"
//                     inputLabel="GST %"
//                     register={register("gstPercent")}
//                     errors={errors}
//                 /> */}
//                     {/* Inventory */}

//                     {/* {productType === "simple" && (
//                     <div>

//                         <label className="text-sm font-medium mt-3">Stock Type</label>
//                         <select
//                             className="border-2 w-full p-3 rounded-lg"
//                             {...register("stockType", { required: "Stock type required" })}
//                         >
//                             <option value="">Select Type</option>
//                             <option value="count">Count</option>
//                             <option value="unlimited">Unlimited</option>
//                         </select>
//                         <p className="text-red-500 text-xs">{errors.stockType?.message}</p>
//                     </div>
//                 )} */}
//                     <div className="mt-4 max-h-[450px] overflow-y-auto pr-2 custom-scroll">
//                         <ProductMediaUpload />
//                     </div>

//                     {/* <div className="mt-2">
//                     <OInputField
//                         name="sellerSKU"
//                         type="text"
//                         inputLabel="Seller SKU"
//                         placeholder="TSHIRT-BLACK-M-001"
//                         register={register("sellerSKU")}
//                         errors={errors}
//                     />
//                 </div> */}

//                     {/* <OInputField
//                     name="countryOfOrigin"
//                     type="text"
//                     inputLabel="Country of Origin"
//                     placeholder="India"
//                     register={register("countryOfOrigin")}
//                     errors={errors}
//                 /> */}


//                 </div>


//             </div>



//             <ProductAttributesSection categoryId={watch("categoryId")} />



//         </>

//     );
// }
import { useFormContext } from "react-hook-form";
import OInputField from "components/reusable/OInputField";
import ProductDateInput from "../useablecomponents/ProductDateInput";
import { useEffect } from "react";
import Select, { components } from "react-select";
import { Controller, useForm } from "react-hook-form";
import ProductMediaUpload from '../useablecomponents/ProductMediaUpload';

import { useCategories } from "../hooks/useCategories";
import { useBrands } from "../hooks/useBrand";
import { useCategoryAttributes } from "../hooks/useCategoryAttributes";
import ProductAttributesSection from "../useablecomponents/ProductAttributesSection";

export default function StepBasicInfo() {
    const tooltipClass =
        "absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-2 whitespace-nowrap bg-gray-900 text-white text-sm rounded-md shadow-lg z-50 border border-gray-700";

    const Option = (props) => (
        <components.Option {...props}>
            <div className="relative group">
                {props.data.label}

                {/* Tooltip INSIDE container (safe & always visible) */}
                <div
                    className="
          absolute right-0 bottom-0 mb-1 
          bg-gray-500 text-white text-xs 
          px-3 py-2 rounded-md 
          whitespace-normal w-max max-w-xs 
          opacity-0 group-hover:opacity-100 
          transition-opacity duration-75
          pointer-events-none z-50
        "
                >
                    {props.data.fullPath}
                </div>
            </div>
        </components.Option>
    );


    const SingleValue = (props) => (
        <components.SingleValue {...props}>
            <div className="relative group">
                {props.data.label}

                <div
                    className="
          absolute left-0 top-full mt-1 
          bg-gray-900 text-white text-xs 
          px-3 py-1.5 rounded-md 
          whitespace-normal w-max max-w-xs
          opacity-0 group-hover:opacity-100 
          transition-opacity duration-75
          pointer-events-none z-50
        "
                >
                    {props.data.fullPath}
                </div>
            </div>
        </components.SingleValue>
    );


    const {
        register, control,
        formState: { errors }, clearErrors
    } = useFormContext();
    const { watch, setValue } = useFormContext();
    const productType = watch("type");
    const title = watch("title");
    const mrp = watch("mrp");
    const discountPercent = watch("discountPercent");

    // ---------- AUTO SLUG ----------
    const generateSlug = (text = "") =>
        text
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-")       // replace spaces with dash
            .replace(/[^a-z0-9-]/g, "") // remove symbols
            .replace(/-+/g, "-");       // collapse multiple dashes

    useEffect(() => {
        if (title) {
            const slug = generateSlug(title);
            setValue("slug", slug, { shouldValidate: true });
        }
    }, [title, setValue]);

    // ---------- AUTO PRICE CALC ----------
    useEffect(() => {
        if (!mrp || !discountPercent) {
            setValue("price", "");
            return;
        }

        const discount = (mrp * discountPercent) / 100;
        const sellingPrice = Math.round(mrp - discount);

        setValue("price", sellingPrice, { shouldValidate: true });
    }, [mrp, discountPercent, setValue]);

    // ---------- FIXED: Handle form submission with proper array conversion ----------
    const handleFormSubmit = (data) => {
        // Convert tags from string to array before submitting
        const processedData = {
            ...data,
            tags: typeof data.tags === 'string'
                ? data.tags.split(",").map(t => t.trim()).filter(t => t.length > 0)
                : data.tags,
            keyFeatures: typeof data.keyFeatures === 'string'
                ? data.keyFeatures.split("\n").map(line => line.trim()).filter(line => line.length > 0)
                : data.keyFeatures
        };

        // Submit processedData instead of raw data
        return processedData;
    };

    // Alternative: Convert on blur (real-time)
    const handleTagsBlur = (e) => {
        const value = e.target.value;
        if (value && typeof value === 'string') {
            const tagsArray = value
                .split(",")
                .map(t => t.trim())
                .filter(t => t.length > 0);
            setValue("tags", tagsArray);
        }
    };

    const handleKeyFeaturesBlur = (e) => {
        const value = e.target.value;
        if (value && typeof value === 'string') {
            const keyFeatureArr = value
                .split("\n")
                .map(line => line.trim())
                .filter(line => line.length > 0);
            setValue("keyFeatures", keyFeatureArr);
        }
    };

    const { data: categories } = useCategories();
    const categoryOptions = categories?.docs?.map((item) => ({
        label: `${item.name}`,
        value: item._id,
        fullPath: item.fullPath,
    }));

    const { data: brands } = useBrands();
    const brandOptions = brands?.docs?.map((item) => {
        return {
            label: item.name,
            value: item._id,
        };
    })

    console.log("brandsdata", brands);
    const categoryId = watch("categoryId");

    return (
        <>
            <div className="grid  md:grid-cols-12 gap-6 w-full">
                {/* ------------------ LEFT SIDE ------------------ */}
                <div className="col-span-8 space-y-6">
                    {/* Product Name */}
                    {/* <OInputField
                        name="title"
                        type="text"
                        inputLabel="Product Title"
                        placeholder="e.g. Men's Cotton T-shirt"
                        register={register("title", {
                            required: "Product name is required",
                            maxLength: 50,
                            onChange: () => {
                                clearErrors("title");
                            }
                        })}
                        errors={errors}
                    /> */}
                    <OInputField
                        name="title"
                        type="text"
                        inputLabel="Product Title"
                        placeholder="e.g. Men's Cotton T-shirt"
                        register={register("title", {
                            required: "Product name is required",
                            maxLength: {
                                value: 50,
                                message: "Maximum 50 characters allowed",
                            },
                            pattern: {
                                value: /^[a-zA-Z0-9 ]+$/,
                                message: "Special characters are not allowed",
                            },
                            onChange: (e) => {
                                // remove special characters if pasted
                                e.target.value = e.target.value.replace(/[^a-zA-Z0-9 ]/g, "");
                                clearErrors("title");
                            },
                        })}
                        errors={errors}
                    />

                    {/* Full Description */}
                    <OInputField
                        name="description"
                        type="textarea"
                        maxLength={1000}
                        inputLabel="Description"
                        placeholder="Write product description..."
                        register={register("description", {
                            required: "Description is required",
                        })}
                        onChange={() => {
                            clearErrors("description");
                        }}
                        errors={errors}
                    />

                    {/* Short Description */}
                    <OInputField
                        name="shortDescription"
                        type="textarea"
                        maxLength={100}
                        inputLabel="Short Description"
                        placeholder="Soft cotton tee suitable for all seasons."
                        register={register("shortDescription")}
                        errors={errors}
                    />

                    {/* Category + Brand */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="text-sm font-medium mb-2">Category</label>
                            <Controller
                                name="categoryId"
                                control={control}
                                rules={{ required: "Category required" }}
                                render={({ field }) => {
                                    const options = categoryOptions || [];
                                    return (
                                        <Select
                                            options={options}
                                            placeholder="Select category"
                                            components={{ Option, SingleValue }}
                                            value={options.find(opt => opt.value === field.value) || null}
                                            onChange={(selected) => {
                                                field.onChange(selected.value);
                                                clearErrors("categoryId");
                                            }}
                                            classNamePrefix="select"
                                        />
                                    );
                                }}
                            />
                            <p className="text-red-500 text-xs">{errors.categoryId?.message}</p>
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-2">Brand</label>
                            <Controller
                                name="brandId"
                                control={control}
                                rules={{ required: "Brand required" }}
                                render={({ field }) => {
                                    const options = brandOptions || [];
                                    return (
                                        <Select
                                            options={options}
                                            placeholder="Select Brand"
                                            classNamePrefix="select"
                                            value={options.find(opt => opt.value === field.value) || null}
                                            onChange={(selected) => {
                                                field.onChange(selected.value);
                                                clearErrors("brandId");
                                            }}
                                        />
                                    );
                                }}
                            />
                            <p className="text-red-500 text-xs">{errors.brandId?.message}</p>
                        </div>

                        <div>
                            <OInputField
                                name="tags"
                                type="text"
                                inputLabel="Tags (comma separated)"
                                placeholder="e.g. shoes,men,sport"
                                register={register("tags", {
                                    pattern: {
                                        value: /^[a-zA-Z0-9,]+$/,
                                        message: "Special characters are not allowed",
                                    },
                                    onChange: (e) => {
                                        // paste ke time special characters hatao
                                        e.target.value = e.target.value.replace(/[^a-zA-Z0-9,]/g, "");
                                        clearErrors("tags");
                                    },
                                })}
                                errors={errors}
                                onKeyDown={(e) => {
                                    if (e.key === " ") {
                                        e.preventDefault();        // ❌ space ko roko
                                        e.target.value += ",";     // ✅ comma add karo
                                    }
                                }}
                            />

                        </div>

                        <div>
                            <OInputField
                                name="keyFeatures"
                                type="textarea"
                                inputLabel="Key Features"
                                placeholder="List product key features (one per line)..."
                                register={register("keyFeatures",{
                                     pattern: {
                                        value: /^[a-zA-Z0-9,]+$/,
                                        message: "Special characters are not allowed",
                                    },
                                    onChange: (e) => {
                                        // paste ke time special characters hatao
                                        e.target.value = e.target.value.replace(/[^a-zA-Z0-9,]/g, "");
                                        clearErrors("keyFeatures");
                                    },
                                })}
                                onBlur={handleKeyFeaturesBlur} // Convert to array on blur
                            />
                        </div>
                    </div>
                </div>

                {/* ------------------ RIGHT SIDE ------------------ */}
                <div className="col-span-4">
                    <div>
                        <label className="text-sm font-medium mb-1 block">Product Type</label>
                        <select
                            className="border-2 w-full p-3 rounded-lg bg-white"
                            {...register("type", {
                                required: "Type is required",
                                onChange: (e) => {
                                    clearErrors("type");
                                }
                            })}
                        >
                            <option value="">Select Type</option>
                            <option value="simple">Simple</option>
                            <option value="variable">Variable</option>
                        </select>
                        <p className="text-red-500 text-xs">{errors.type?.message}</p>
                    </div>

                    <div className="mt-4 max-h-[450px] overflow-y-auto pr-2 custom-scroll">
                        <ProductMediaUpload />
                    </div>
                </div>
            </div>

            {
                productType !== "variable" &&
                (
                    <ProductAttributesSection categoryId={watch("categoryId")} />
                )
            }
        </>
    );
}

// If you're using this in a parent component, make sure to handle the form submission properly:
/*
// In your parent form component:
const { handleSubmit } = useFormContext();

const onSubmit = (data) => {
    // Manually process the data before sending to API
    const processedData = {
        ...data,
        tags: typeof data.tags === 'string' 
            ? data.tags.split(",").map(t => t.trim()).filter(t => t.length > 0)
            : data.tags,
        keyFeatures: typeof data.keyFeatures === 'string'
            ? data.keyFeatures.split("\n").map(line => line.trim()).filter(line => line.length > 0)
            : data.keyFeatures
    };
    
    // Send processedData to your API
    console.log(processedData);
};

// In your form:
<form onSubmit={handleSubmit(onSubmit)}>
    {/* Your form steps * /}
</form>
*/