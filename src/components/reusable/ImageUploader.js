import { useEffect, useState } from "react";
import { t } from "i18next";
import { isEmpty } from "lodash";
import OImage from "./OImage";
import apiPath from "utils/apiPath";
import { apiPost } from "utils/apiFetch";
export default function ImageUploader({ defaultImage = "/images/user.png", title, images, type, setURL, setKey, setFiles, checkFiles, setValue, clearErrors, register }) {
  let defaultImageObject = { key: "", value: defaultImage };
  const [imageSrc, setImageSrc] = useState([defaultImageObject, defaultImageObject, defaultImageObject]);
  const [isDirty, setIsDirty] = useState(false);

  const handleFile = (files) => {
    const fileArray = Array.from(files);
    fileArray.forEach((file, fileIndex) => {
      if (file && file.type.startsWith("image/")) {
        preassignUrlApi(file.type, file.name);
        setImageSrc((prev) => {
          const newImages = [...prev];
          const firstDefaultIndex = newImages.findIndex((item) => item.value === defaultImage);

          if (firstDefaultIndex !== -1) {
            newImages[firstDefaultIndex] = { key: file.name, value: URL.createObjectURL(file) };
          }
          return [...newImages];
        });
      }
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files;
    if (checkFiles(file)) return;
    handleFile(file);
  };

  const handleChange = (e) => {
    const file = e.target.files;
    if (checkFiles(file)) return;

    handleFile(file);
    setFiles((prev) => [...prev, ...Array.from(e.target.files)]);
    setValue("images", e.target.files);
    clearErrors("images");
  };

  const preassignUrlApi = async (typee, name) => {
    try {
      const payloadPre = {
        contentType: typee,
        folder: "product",
      };
      const path = apiPath.generatePreSignUrl;
      const result = await apiPost(path, payloadPre);
      if (result?.data?.success) {
        setKey((prev) => {
          const updatedKey = [...prev, { key: name, value: result?.data.results.key }];
          return updatedKey.slice(-3);
        });

        setURL((prev) => {
          const updatedURL = [...prev, { key: name, value: result?.data.results.url }];
          return updatedURL.slice(-3);
        });
      }
    } catch (error) {
      console.error("error in get player limit edit list==>>>>", error.message);
    }
  };

  const removeImage = (index) => {
    const nameToBeDeleted = imageSrc[index].key;
    setImageSrc((prev) => {
      const newImages = [...prev];
      newImages[index] = defaultImageObject;
      return newImages;
    });

    setKey((prev) => [...prev].filter((item) => item.key !== nameToBeDeleted));
    setURL((prev) => [...prev].filter((item) => item.key !== nameToBeDeleted));

    setFiles((prev) => {
      const newFiles = [...prev];
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  useEffect(() => {
    if (!isEmpty(images) && !isDirty) {
      setImageSrc((prev) => {
        const newImages = [...prev];
        images.forEach((image) => {
          const firstDefaultIndex = newImages.findIndex((item) => item.value == defaultImage);
          if (firstDefaultIndex !== -1 && firstDefaultIndex < images.length && !isDirty) {
            newImages[firstDefaultIndex] = image;
          }
        });
        return newImages;
      });
      setKey(() => {
        return images.map((obj) => {
          const index = obj.value.indexOf("amazonaws.com/");
          return {
            ...obj,
            value: index !== -1 ? obj.value.substring(index + "amazonaws.com/".length) : obj.value,
          };
        });
      });
      setIsDirty(true);
    }
  }, [images]);

  return (
    <div className="w-full max-w-lg mx-auto mt-3 bg-white rounded-lg">
      {type !== "view" && (
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">{t(title)}</label>
          <div
            className="flex items-center justify-center w-full h-24 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer"
            onClick={() => document.getElementById("fileInput").click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add("border-blue-500");
            }}
            onDragLeave={(e) => e.currentTarget.classList.remove("border-blue-500")}
            onDrop={handleDrop}
          >
            <p className="px-2 text-gray-500 text-center">{t("DRAG_AND_DROP_IMAGE")}</p>
            <input
              id="fileInput"
              type="file"
              className="hidden"
              multiple
              accept="image/*"
              disabled={type === "view"}
              register={register("images", {
                required: "Please select image (s).",
              })}
              onChange={(e) => handleChange(e)}
            />
          </div>
        </div>
      )}
      <div className="flex justify-between">
        {imageSrc?.map(({ value }) => value).length > 0 &&
          imageSrc
            ?.map(({ value }) => value)
            ?.map((image, index) => (
              <>
                <div className="mt-4 relative">
                  <OImage loading="lazy" src={image} alt="Image Preview" className="w-24 h-24 rounded-lg" />
                  {type !== "view" && image !== "/images/user.png" && (
                    <button className="absolute top-0 right-0 bg-white rounded-full p-1 shadow-md hover:bg-gray-100" onClick={() => removeImage(index)}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path
                          fillRule="evenodd"
                          d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </>
            ))}
      </div>
    </div>
  );
}
