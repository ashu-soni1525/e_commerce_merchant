import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import useToastContext from "hooks/useToastContext";
import ErrorMessage from "components/ErrorMessage";
import OInputField from "components/reusable/OInputField";
import OImage from "components/reusable/OImage";
import { AiFillCamera, AiOutlineDelete } from "react-icons/ai";
import { apiPost, apiPut } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import { isEmpty } from "lodash";
import { useMutation, useQueryClient } from "@tanstack/react-query";


const BrandAdd = ({ handleCategory, selectedItem, setSelectedItem, type, refetchBrands }) => {
    const { t } = useTranslation();
    const notification = useToastContext();
    const profilePicRef = useRef();
    const [file, setFile] = useState(null);
    const queryClient = useQueryClient();

    const {
        register,
        handleSubmit,
        setValue,
        clearErrors,
        formState: { errors },
    } = useForm({
        mode: "onChange",
        shouldFocusError: true,
    });

    useEffect(() => {
        if (!isEmpty(selectedItem)) {
            setValue("name", selectedItem.name);
            setFile(selectedItem.image);
        }
    }, [selectedItem]);

    const handleImage = (e) => {
        const img = e.target.files[0];
        if (!img) return;

        const valid = ["image/png", "image/jpg", "image/jpeg"];
        if (!valid.includes(img.type)) {
            return notification.error(t("PLEASE_UPDATE_VALID_IMAGE"));
        }

        if (img.size > 2 * 1024 * 1024) {
            return notification.error(t("FILE_SIZE_SHOULD_2MB"));
        }

        setFile(img);
        clearErrors("file");
    };
    const saveBrandMutation = useMutation({
        mutationFn: async ({ data, file, type, id }) => {
            const formData = new FormData();
            formData.append("name", data.name);

            if (file && typeof file !== "string") {
                formData.append("image", file);
            }

            if (type === "edit") {
                return await apiPut(`${apiPath.updateBrand}/${id}`, formData);
            }

            return await apiPost(apiPath.addBrand, formData);
        },

        onSuccess: (res) => {
            notification.success(res.data.message || "Brand saved!");
            queryClient.invalidateQueries(["brands"]);
            handleCategory(false);
            setSelectedItem({});
        },

        onError: () => {
            notification.error("Failed to save brand");
        }
    });
    const onSubmit = (data) => {
        saveBrandMutation.mutate({
            data,
            file,
            type,
            id: selectedItem?._id,
        });
    };


    const removeImage = () => {
        setFile(null);
    };

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="bg-bg rounded-lg shadow-xl w-[90%] max-w-md overflow-hidden">

                    {/* HEADER */}
                    <div className="flex justify-between items-center p-5 border-b">
                        <h3 className="text-xl font-semibold">
                            {type === "edit" ? t("EDIT_BRAND") : type === "view" ? t("VIEW_BRAND") : t("ADD_BRAND")}
                        </h3>

                        <button
                            className="text-3xl font-light"
                            onClick={() => {
                                handleCategory(false);
                                setSelectedItem({});
                            }}
                        >
                            ×
                        </button>
                    </div>

                    {/* FORM BODY */}
                    <div className="p-6">

                        {/* NAME */}
                        <div className="mb-4">
                            <OInputField
                                name="name"
                                type="text"
                                disable={type === "view"}
                                wrapperClassName="w-full"
                                inputLabel={<>{t("BRAND_NAME")} <span className="text-red-500">*</span></>}
                                register={register("name", {
                                    required: t("BRAND_NAME_IS_REQUIRED"),
                                })}
                                errors={errors}
                            />
                        </div>

                        {/* IMAGE UPLOAD */}
                        <div className="flex justify-center my-4">
                            <div className="relative">
                                <input
                                    type="file"
                                    hidden
                                    accept="image/png, image/jpg, image/jpeg"
                                    disabled={type === "view"}
                                    ref={profilePicRef}
                                    onChange={handleImage}
                                />

                                <OImage
                                    src={typeof file === "string" ? file : file ? URL.createObjectURL(file) : "/images/user.png"}
                                    className="w-28 h-28 rounded-full object-cover border"
                                />

                                {/* camera icon */}
                                {type !== "view" && (
                                    <AiFillCamera
                                        className="absolute bottom-1 right-1 bg-white rounded-full p-1 cursor-pointer"
                                        size={24}
                                        onClick={() => profilePicRef.current.click()}
                                    />
                                )}

                                {/* delete icon */}
                                {file && type !== "view" && (
                                    <AiOutlineDelete
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 cursor-pointer"
                                        size={22}
                                        onClick={removeImage}
                                    />
                                )}
                            </div>
                        </div>

                    </div>

                    {/* FOOTER */}
                    <div className="flex justify-end gap-3 p-4 border-t">
                        <button
                            className="px-6 py-2 bg-gray-300 rounded"
                            onClick={() => {
                                handleCategory(false);
                                setSelectedItem({});
                            }}
                        >
                            {t("O_BACK")}
                        </button>

                        {type !== "view" && (
                            <button
                                className="px-6 py-2 bg-btnBg text-white rounded"
                                onClick={handleSubmit(onSubmit)}
                            >
                                {t("O_SUBMIT")}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="fixed inset-0 bg-black/40 z-40"></div>
        </>
    );
};

export default BrandAdd;
