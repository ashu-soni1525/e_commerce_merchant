// AttributeAdd.jsx
import React, { useEffect } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import ReactSelect from "react-select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiPost, apiPut } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import ErrorMessage from "components/ErrorMessage";

// Default form values
const defaultValues = {
    name: "",
    type: "",
    inputType: "select",
    values: [{ value: "", label: "" }],
    validation: {
        required: false,
        min: null,
        max: null,
        minLength: null,
        maxLength: null,
    },
    scope: "global",
    categories: [],
    status: "active",
};

const AttributeAdd = ({
    handleCategory,
    selectedItem = {},
    setSelectedItem,
    type = "add",
    categoryOptions = [],
    onSuccess,
}) => {
    const notification = useToastContext();
    const queryClient = useQueryClient();

    const {
        control,
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors },
    } = useForm({ defaultValues, mode: "onChange" });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "values",
    });

    const inputType = watch("inputType");
    const scope = watch("scope");

    // Save mutation
    const saveMutation = useMutation({
        mutationFn: async ({ payload, id }) => {
            if (type === "edit") {
                return apiPut(`${apiPath.updateAttribute}/${id}`, payload);
            }
            return apiPost(apiPath.addAttribute, payload);
        },
        onSuccess: (res) => {
            notification.success(res.data.message || "Attribute saved");
            queryClient.invalidateQueries(["attributes"]);
            onSuccess && onSuccess();
            handleCategory(false);
            setSelectedItem({});
            reset(defaultValues);
        },
        onError: (err) => notification.error(err.message || "Failed to save"),
    });

    // Prefill edit data
    useEffect(() => {
        if ((type === "edit" || type === "view") && selectedItem._id) {
            reset({
                ...selectedItem,
                categories: (selectedItem.categories || []).map((c) => ({
                    label: c.name || "",
                    value: c._id,
                })),
            });
        } else {
            reset(defaultValues);
        }
    }, [selectedItem, type]);
    useEffect(() => {
        if (watch("inputType") === "Dimension") {
            setValue("validation.required", true);
            setValue("validation.dimensionFields", ["length", "width", "height"]);
            setValue("validation.allowedUnits", ["cm", "inch"]); // default checked
        }
    }, [watch("inputType")]);



    // Submit Handler
    const onSubmit = (data) => {
        console.log("data", data);
        const payload = {
            name: data.name,
            type: data.type,
            inputType: data.inputType,
            values:
                data.inputType === "select" || data.inputType === "multi-select"
                    ? data.values
                        .filter((v) => v.value)
                        .map((v) => ({
                            value: v.value,
                            label: v.label || v.value,
                        }))
                    : [],
            validation: {
                required: data.validation.required,
                ...(data.inputType !== "Dimension" && {
                    min: data.validation.min || null,
                    max: data.validation.max || null,
                    minLength: data.validation.minLength || null,
                    maxLength: data.validation.maxLength || null,
                }),

                // ADD THESE FOR DIMENSION
                dimensionFields:
                    data.inputType === "Dimension"
                        ? ["length", "width", "height"]
                        : undefined,

                allowedUnits:
                    data.inputType === "Dimension"
                        ? data.validation.allowedUnits || []
                        : undefined,
            },

            scope: data.scope,
            categories:
                data.scope === "category"
                    ? (data.categories || []).map((c) => c.value)
                    : [],
            status: data.status,
        };

        saveMutation.mutate({ payload, id: selectedItem?._id });
    };

    // -------- Dynamic Input Renderer -------- //
    const renderDynamicInputs = () => {
        switch (inputType) {
            case "Dimension":
                return (
                    <div className="col-span-2 grid gap-4 border p-3 rounded bg-gray-50">

                        <h3 className="font-semibold text-sm">Dimension Settings</h3>

                        {/* Dimension Fields */}
                        <div>
                            <label className="block font-medium mb-1">Dimension Fields</label>
                            <div className="flex gap-4">
                                {["length", "width", "height"].map((field) => (
                                    <label key={field} className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={true}
                                            disabled
                                        />
                                        {field}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Allowed Units */}
                        {/* Allowed Units */}
                        <div>
                            <label className="block font-medium mb-1">Allowed Units</label>
                            <div className="flex gap-4">
                                {["cm", "inch"].map((unit) => (
                                    <label key={unit} className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            value={unit}
                                            {...register("validation.allowedUnits")}
                                            disabled={type === "view"}
                                        />
                                        {unit}
                                    </label>
                                ))}
                            </div>
                        </div>


                    </div>
                );


            case "number":
                return (
                    <div className="col-span-2 grid grid-cols-2 gap-4">
                        <div>
                            <label className="block font-medium">Min Value</label>
                            <input
                                type="number"
                                {...register("validation.min")}
                                disabled={type === "view"}
                                className="p-2 border rounded w-full"
                                placeholder="Min"
                            />
                        </div>
                        <div>
                            <label className="block font-medium">Max Value</label>
                            <input
                                type="number"
                                {...register("validation.max")}
                                disabled={type === "view"}
                                className="p-2 border rounded w-full"
                                placeholder="Max"
                            />
                        </div>
                    </div>
                );

            // case "textarea":
            //     return (
            //         <div className="col-span-2">
            //             <label className="block font-medium">Textarea</label>
            //             <textarea
            //                 {...register("validation.textValue")}
            //                 disabled={type === "view"}
            //                 className="p-2 border rounded w-full"
            //                 rows={4}
            //                 placeholder="Enter detailed text..."
            //             />
            //         </div>
            //     );

            case "boolean":
                return (
                    <div className="col-span-2">
                        <label className="flex gap-2 items-center">
                            <input
                                type="checkbox"
                                {...register("validation.booleanValue")}
                                disabled={type === "view"}
                            />
                            Boolean Value
                        </label>
                    </div>
                );

            case "color-picker":
                return (
                    <div className="col-span-2">
                        <label className="block font-medium">Pick a Color</label>
                        <input
                            type="color"
                            {...register("validation.color")}
                            disabled={type === "view"}
                            className="w-16 h-10 border rounded"
                        />
                    </div>
                );

            case "date":
                return (
                    <div className="col-span-2">
                        <label className="block font-medium">Select Date</label>
                        <input
                            type="date"
                            {...register("validation.date")}
                            disabled={type === "view"}
                            className="p-2 border rounded w-full"
                        />
                    </div>
                );

            case "range":
                return (
                    <div className="col-span-2 grid grid-cols-2 gap-4">
                        <div>
                            <label className="block font-medium">Range Min</label>
                            <input
                                type="number"
                                {...register("validation.min")}
                                disabled={type === "view"}
                                className="p-2 border rounded w-full"
                            />
                        </div>
                        <div>
                            <label className="block font-medium">Range Max</label>
                            <input
                                type="number"
                                {...register("validation.max")}
                                disabled={type === "view"}
                                className="p-2 border rounded w-full"
                            />
                        </div>
                    </div>
                );

            case "select":
            case "multi-select":
                return (
                    <div className="col-span-2">
                        <label className="block font-medium">Select Options</label>
                        {fields.map((field, idx) => (
                            <div key={field.id} className="flex gap-2 mb-2">
                                <input
                                    placeholder="Value"
                                    {...register(`values.${idx}.value`)}
                                    disabled={type === "view"}
                                    className="border p-2 rounded w-1/3"
                                />
                                <input
                                    placeholder="Label"
                                    {...register(`values.${idx}.label`)}
                                    disabled={type === "view"}
                                    className="border p-2 rounded w-1/3"
                                />
                                {type !== "view" && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => append({ value: "", label: "" })}
                                            className="px-3 py-1 bg-gray-200 rounded"
                                        >
                                            +
                                        </button>
                                        {fields.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => remove(idx)}
                                                className="px-3 py-1 bg-red-500 text-white rounded"
                                            >
                                                x
                                            </button>
                                        )}
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                );

            default:
                return null;
        }
    };

    // -------- RETURN UI -------- //
    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-lg w-full max-w-3xl shadow-lg">
                    <div className="flex justify-between p-4 border-b">
                        <h3 className="text-xl font-semibold">
                            {type === "edit"
                                ? "Edit Attribute"
                                : type === "view"
                                    ? "View Attribute"
                                    : "Create Attribute"}
                        </h3>
                        <button
                            onClick={() => {
                                handleCategory(false);
                                setSelectedItem({});
                            }}
                            className="text-3xl"
                        >
                            ×
                        </button>

                    </div>
                    <div className="text-xs p-2">
                        Note :-       <span className="text-red-500 text-xs">  If you not understanding how to fill this form you can see the example.</span>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-2 gap-4 p-4">
                            {/* NAME */}
                            <div>
                                <label>Attribute Name *</label>
                                <input
                                    {...register("name", { required: "Name is required" })}
                                    disabled={type === "view"}
                                    className="border p-2 rounded w-full"
                                />
                                <ErrorMessage message={errors?.name?.message} />
                            </div>

                            {/* TYPE */}
                            <div>
                                <label>Type *</label>
                                <input
                                    {...register("type", { required: "Type required" })}
                                    disabled={type === "view"}
                                    className="border p-2 rounded w-full"
                                />
                                <ErrorMessage message={errors?.type?.message} />
                            </div>

                            {/* INPUT TYPE */}
                            <div>
                                <label>Input Type *</label>
                                <select
                                    {...register("inputType")}
                                    disabled={type === "view"}
                                    className="border p-2 rounded w-full"
                                >
                                    <option value="text">Text</option>
                                    <option value="number">Number</option>
                                    <option value="select">Select</option>
                                    <option value="multi-select">Multi Select</option>
                                    <option value="boolean">Boolean</option>
                                    <option value="Dimension">Dimension</option>
                                    {/* <option value="color-picker">Color Picker</option> */}
                                    {/* <option value="date">Date</option> */}
                                    {/* <option value="range">Range</option> */}
                                </select>
                            </div>

                            {/* SCOPE */}
                            <div>
                                <label>Scope *</label>
                                <select
                                    {...register("scope")}
                                    disabled={type === "view"}
                                    className="border p-2 rounded w-full"
                                >
                                    <option value="global">Global</option>
                                    <option value="category">Category</option>
                                </select>
                            </div>

                            {/* CATEGORY SELECT */}
                            {scope === "category" && (
                                <div className="col-span-2">
                                    <label>Categories</label>
                                    <Controller
                                        name="categories"
                                        control={control}
                                        render={({ field }) => (
                                            console.log("fieldd",field),
                                            <ReactSelect
                                                {...field}
                                                isMulti
                                                options={categoryOptions}
                                                isDisabled={type === "view"}
                                            />
                                            
                                        )}
                                    />
                                </div>
                            )}

                            {/* Dynamic UI based on inputType */}
                            {renderDynamicInputs()}

                            {/* REQUIRED + STATUS */}
                            <div className="col-span-2 flex items-center gap-6 mt-2">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        {...register("validation.required")}
                                        disabled={type === "view"}
                                    />
                                    Required
                                </label>

                                <label>Status</label>
                                <select
                                    {...register("status")}
                                    disabled={type === "view"}
                                    className="border p-2 rounded"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div className="flex justify-end gap-3 p-4 border-t">
                            <button
                                type="button"
                                className="px-4 py-2 bg-gray-300 rounded"
                                onClick={() => {
                                    handleCategory(false);
                                    setSelectedItem({});
                                }}
                            >
                                Cancel
                            </button>

                            {type !== "view" && (
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-btnBg text-white rounded"
                                >
                                    Save Attribute
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>

            {/* BACKDROP */}
            <div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={() => {
                    handleCategory(false);
                    setSelectedItem({});
                }}
            />
        </>
    );
};

export default AttributeAdd;
