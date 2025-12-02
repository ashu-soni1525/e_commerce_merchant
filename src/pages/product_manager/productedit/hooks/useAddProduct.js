// // const convertToFormData = (data) => {
// //   const formData = new FormData();

// //   Object.keys(data).forEach((key) => {
// //     const value = data[key];

// //     if (value === undefined || value === null) return;

// //     // 1️⃣ FILES: images / videos
// //     if (key === "images" || key === "videos") {
// //       value.forEach((file) => {
// //         formData.append(key, file);
// //       });
// //       return;
// //     }

// //     // 2️⃣ ARRAYS → always JSON.stringify
// //     if (Array.isArray(value)) {
// //       formData.append(key, JSON.stringify(value));
// //       return;
// //     }

// //     // 3️⃣ OBJECTS → JSON.stringify
// //     if (typeof value === "object") {
// //       formData.append(key, JSON.stringify(value));
// //       return;
// //     }

// //     // 4️⃣ PRIMITIVES → string / number / boolean
// //     formData.append(key, value);
// //   });

// //   return formData;
// // };
// import { useMutation } from "@tanstack/react-query";
// import apiPath from "utils/apiPath";
// import { apiPost } from "utils/apiFetch";

// // Convert JSON to FormData safely
// const convertToFormData = (data) => {
//   const formData = new FormData();

//   Object.keys(data).forEach((key) => {
//     const value = data[key];
//     if (value === undefined || value === null) return;

//     // FILES
//     if (key === "images" || key === "videos") {
//       value.forEach((file) => formData.append(key, file));
//       return;
//     }

//     // ARRAYS → JSON STRINGIFY
//     if (Array.isArray(value)) {
//       formData.append(key, JSON.stringify(value));
//       return;
//     }

//     // OBJECTS → JSON STRINGIFY
//     if (typeof value === "object") {
//       formData.append(key, JSON.stringify(value));
//       return;
//     }

//     // NORMAL FIELD
//     formData.append(key, value);
//   });

//   return formData;
// };

// export const useAddProduct = () => {
//   return useMutation({
//     mutationFn: async (data) => {
//       const formData = convertToFormData(data);

//       return apiPost(apiPath.addProduct, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//     },
//   });
// };
// a


// import { useMutation } from "@tanstack/react-query";
// import apiPath from "utils/apiPath";
// import { apiPost, apiPut } from "utils/apiFetch";

// /** ---- Convert JSON to FormData ---- */
// export const convertToFormData = (data) => {
//   const formData = new FormData();

//   Object.entries(data).forEach(([key, value]) => {
//     if (value === null || value === undefined) return;

//     // FILES (array of File objects)
//     if (Array.isArray(value) && value[0] instanceof File) {
//       value.forEach((file) => formData.append(key, file));
//       return;
//     }

//     // ARRAYS → JSON
//     if (Array.isArray(value)) {
//       formData.append(key, JSON.stringify(value));
//       return;
//     }

//     // OBJECTS → JSON
//     if (
//       typeof value === "object" &&
//       !(value instanceof File) &&
//       value.constructor === Object
//     ) {
//       formData.append(key, JSON.stringify(value));
//       return;
//     }

//     // PRIMITIVES
//     formData.append(key, value);
//   });

//   return formData;
// };

// /** ---- useAddProduct HOOK ---- */
// export const useAddProduct = () => {
//   return useMutation({
//     mutationFn: async (data) => {
//       const formData = convertToFormData(data);
//       return apiPost(apiPath.addProduct, formData);
//     },
//   });
// };

// export const useEditProduct = () => {
//   return useMutation({
//     mutationFn: async (data) => {
//       const formData = convertToFormData(data);
//       return apiPut(apiPath.updateProduct, formData);
//     },
//   });
// };


// hooks/useAddProduct.js (FINAL FIXED)
import { useMutation } from "@tanstack/react-query";
import apiPath from "utils/apiPath";
import { apiPost, apiPut } from "utils/apiFetch";

/** ---- Convert JSON to FormData ---- */
export const convertToFormData = (data) => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value === null || value === undefined) return;

    // FILES ARRAY
    if (Array.isArray(value) && value[0] instanceof File) {
      value.forEach((file) => formData.append(key, file));
      return;
    }

    // ARRAY → JSON
    if (Array.isArray(value)) {
      formData.append(key, JSON.stringify(value));
      return;
    }

    // OBJECT → JSON
    if (typeof value === "object" && !(value instanceof File)) {
      formData.append(key, JSON.stringify(value));
      return;
    }

    // PRIMITIVES
    formData.append(key, value);
  });

  return formData;
};

/** ---------------- ADD PRODUCT ---------------- **/
export const useAddProduct = () => {
  return useMutation({
    mutationFn: async (data) => {
      const formData = convertToFormData(data);
      return apiPost(apiPath.addProduct, formData);
    },
  });
};

/** ---------------- EDIT PRODUCT ---------------- **/
export const useEditProduct = () => {
  return useMutation({
    mutationFn: async ({ id, ...rest }) => {
      const formData = convertToFormData(rest);

      // URL will be:  /products/update/123456
      return apiPut(`${apiPath.updateProduct}/${id}`, formData);
    },
  });
};
