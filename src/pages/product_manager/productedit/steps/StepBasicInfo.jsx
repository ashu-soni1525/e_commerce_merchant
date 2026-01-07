
import { useFormContext } from "react-hook-form";
import OInputField from "components/reusable/OInputField";
import ProductDateInput from "../useablecomponent/OdateInput";
import { useEffect } from "react";
import Select, { components } from "react-select";
import { Controller, useForm } from "react-hook-form";
import ProductMediaUpload from '../useablecomponent/ProductMediaUpload';

import { useCategories } from "../hooks/useCategories";
import { useBrands } from "../hooks/useBrand";
import { useCategoryAttributes } from "../hooks/useCategoryAttributes";
import ProductAttributesSection from "../useablecomponent/ProductAttributesSection";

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
    const imagesFromForm = watch("images") || [];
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
            <div className="grid grid-cols-2 md:grid-cols-12 gap-6 w-full">
                {/* ------------------ LEFT SIDE ------------------ */}
                <div className=" md:col-span-8 space-y-6">
                    {/* Product Name */}
                    <OInputField
                        name="title"
                        type="text"
                        inputLabel="Product Title"
                        placeholder="e.g. Men's Cotton T-shirt"
                        register={register("title", {
                            required: "Product name is required",
                            maxLength: 80,
                            onChange: () => {
                                clearErrors("title");
                            }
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
                                placeholder="e.g. shoes, men, sport"
                                register={register("tags")}
                                onBlur={handleTagsBlur} // Convert to array on blur
                            />
                        </div>

                        <div>
                            <OInputField
                                name="keyFeatures"
                                type="textarea"
                                inputLabel="Key Features"
                                placeholder="List product key features (one per line)..."
                                register={register("keyFeatures")}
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
            <ProductMediaUpload initialImages={imagesFromForm} />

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

