// const convertToFormData = (data) => {
//   const formData = new FormData();

//   Object.keys(data).forEach((key) => {
//     const value = data[key];

//     if (value === undefined || value === null) return;

//     // 1️⃣ FILES: images / videos
//     if (key === "images" || key === "videos") {
//       value.forEach((file) => {
//         formData.append(key, file);
//       });
//       return;
//     }

//     // 2️⃣ ARRAYS → always JSON.stringify
//     if (Array.isArray(value)) {
//       formData.append(key, JSON.stringify(value));
//       return;
//     }

//     // 3️⃣ OBJECTS → JSON.stringify
//     if (typeof value === "object") {
//       formData.append(key, JSON.stringify(value));
//       return;
//     }

//     // 4️⃣ PRIMITIVES → string / number / boolean
//     formData.append(key, value);
//   });

//   return formData;
// };
import { useMutation } from "@tanstack/react-query";
import apiPath from "utils/apiPath";
import { apiPost } from "utils/apiFetch";

// Convert JSON to FormData safely
const convertToFormData = (data) => {
  const formData = new FormData();

  Object.keys(data).forEach((key) => {
    const value = data[key];
    if (value === undefined || value === null) return;

    // FILES
    if (key === "images" || key === "videos") {
      value.forEach((file) => formData.append(key, file));
      return;
    }

    // ARRAYS → JSON STRINGIFY
    if (Array.isArray(value)) {
      formData.append(key, JSON.stringify(value));
      return;
    }

    // OBJECTS → JSON STRINGIFY
    if (typeof value === "object") {
      formData.append(key, JSON.stringify(value));
      return;
    }

    // NORMAL FIELD
    formData.append(key, value);
  });

  return formData;
};

export const useAddProduct = () => {
  return useMutation({
    mutationFn: async (data) => {
      const formData = convertToFormData(data);

      return apiPost(apiPath.addProduct, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
  });
};
