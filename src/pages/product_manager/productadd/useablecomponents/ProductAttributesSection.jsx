


// import { useState, useEffect } from "react";
// import Select from "react-select";
// import { useFormContext } from "react-hook-form";
// import { useCategoryAttributes } from "../hooks/useCategoryAttributes";

// export default function ProductAttributesSection({ categoryId }) {


//   const { setValue, watch } = useFormContext();
//   const { data: attributes } = useCategoryAttributes(categoryId);

//   // Watch the form's attributes field to get existing data
//   const formAttributes = watch("attributes") || [];

//   const [selectedAttrs, setSelectedAttrs] = useState([]);
//   const [prevCatId, setPrevCatId] = useState(null);

//   /** INITIALIZE WITH EXISTING ATTRIBUTES WHEN DATA IS AVAILABLE */
//   useEffect(() => {
//     if (formAttributes.length > 0 && attributes && attributes.length > 0) {
//       console.log("Initializing with existing attributes:", formAttributes);

//       const mappedAttributes = formAttributes.map((formAttr) => {
//         // Find the attribute definition from the attributes data
//         const attributeDef = attributes.find((attr) => attr.id === formAttr.attributeId);

//         if (!attributeDef) return null;

//         let selectedValue = null;
//         let dimension = {};
//         let booleanValue = false;

//         // Parse the value based on input type
//         switch (attributeDef.inputType) {
//           case "select":
//             // Find the matching option
//             selectedValue = attributeDef.values?.find(
//               (val) => val.value === formAttr.value
//             ) || null;
//             break;

//           case "boolean":
//             booleanValue = Boolean(formAttr.value);
//             break;

//           case "Dimension":
//             dimension = typeof formAttr.value === 'string'
//               ? JSON.parse(formAttr.value)
//               : formAttr.value || {};
//             break;

//           default:
//             selectedValue = formAttr.value;
//             break;
//         }

//         return {
//           attrId: attributeDef.id,
//           inputType: attributeDef.inputType,
//           name: attributeDef.name,
//           selectedValue,
//           dimension,
//           boolean: booleanValue,
//           values: attributeDef.values,
//           validation: attributeDef.validation
//         };
//       }).filter(Boolean); // Remove any null values

//       setSelectedAttrs(mappedAttributes);
//     } else {
//       // Reset if no existing attributes
//       setSelectedAttrs([]);
//     }
//   }, [formAttributes, attributes]);

//   /** RESET WHEN CATEGORY CHANGES (but preserve if same category) */
//   // useEffect(() => {
//   //   if (categoryId) {
//   //     // Only reset if we're actually changing to a different category
//   //     setSelectedAttrs([]);
//   //     setValue("attributes", []);
//   //   }
//   // }, [categoryId]);


//   useEffect(() => {
//     if (prevCatId === null) {
//       setPrevCatId(categoryId);
//       return; // first load → don't clear attributes
//     }

//     if (prevCatId !== categoryId) {
//       // only reset if category is different
//       setSelectedAttrs([]);
//       setValue("attributes", []);
//     }

//     setPrevCatId(categoryId);
//   }, [categoryId]);
//   /** ADD NEW ATTRIBUTE */
//   const addAttribute = () => {
//     setSelectedAttrs((prev) => [
//       ...prev,
//       {
//         attrId: "",
//         inputType: "",
//         name: "",
//         selectedValue: null,
//         dimension: {},
//         boolean: false,
//         values: [],
//         validation: {}
//       },
//     ]);
//   };

//   /** DELETE */
//   const removeAttribute = (index) => {
//     const updated = selectedAttrs.filter((_, i) => i !== index);
//     setSelectedAttrs(updated);
//     updatePayload(updated);
//   };

//   /** SELECT NAME */
//   const selectAttributeName = (index, option) => {
//     const attr = attributes.find((a) => a.id === option.value);
//     const updated = [...selectedAttrs];

//     updated[index] = {
//       attrId: attr.id,
//       inputType: attr.inputType,
//       name: attr.name,
//       selectedValue: null,
//       dimension: {},
//       boolean: false,
//       values: attr.values,
//       validation: attr.validation
//     };

//     setSelectedAttrs(updated);
//     updatePayload(updated);
//   };

//   /** VALUE CHANGE */
//   const updateValue = (index, value) => {
//     const updated = [...selectedAttrs];
//     updated[index].selectedValue = value;
//     setSelectedAttrs(updated);
//     updatePayload(updated);
//   };

//   /** BOOLEAN */
//   const updateBoolean = (index) => {
//     const updated = [...selectedAttrs];
//     updated[index].boolean = !updated[index].boolean;
//     setSelectedAttrs(updated);
//     updatePayload(updated);
//   };

//   /** DIMENSION */
//   const updateDimension = (index, field, value) => {
//     const updated = [...selectedAttrs];
//     if (!updated[index].dimension) {
//       updated[index].dimension = {};
//     }
//     updated[index].dimension[field] = value;
//     setSelectedAttrs(updated);
//     updatePayload(updated);
//   };

//   /** FINAL PAYLOAD */
//   const updatePayload = (updated) => {
//     const payload = updated.map((a) => {
//       let value;

//       switch (a.inputType) {
//         case "select":
//           value = a.selectedValue?.value || null;
//           break;
//         case "boolean":
//           value = a.boolean;
//           break;
//         case "Dimension":
//           value = a.dimension;
//           break;
//         default:
//           value = a.selectedValue || null;
//           break;
//       }

//       return {
//         attributeId: a.attrId,
//         value: value
//       };
//     });

//     console.log("Updating form attributes payload:", payload);
//     setValue("attributes", payload, { shouldValidate: true });
//   };

//   if (!attributes) {
//     return (
//       <div className="p-4 bg-gray-50 text-gray-600 rounded-lg border border-gray-200">
//         Loading attributes...
//       </div>
//     );
//   }

//   if (!attributes.length) {
//     return (
//       <div className="p-4 bg-yellow-50 text-yellow-700 rounded-lg border border-yellow-200">
//         No attributes found for this category.
//       </div>
//     );
//   }

//   // Filter out already selected attributes from options
//   const availableAttributes = attributes.filter(
//     (attr) => !selectedAttrs.some((selected) => selected.attrId === attr.id)
//   );

//   const attributeOptions = availableAttributes.map((a) => ({
//     value: a.id,
//     label: a.name,
//     inputType: a.inputType
//   }));

//   return (
//     <div className="mt-6 space-y-6">
//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h3 className="font-semibold text-lg text-gray-800">Product Attributes</h3>
//           <p className="text-sm text-gray-500 mt-1">
//             {selectedAttrs.length} attribute(s) added
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={addAttribute}
//           disabled={selectedAttrs.length >= availableAttributes.length}
//           className={`text-sm font-medium px-4 py-2 rounded-lg transition ${selectedAttrs.length >= availableAttributes.length
//             ? "bg-gray-100 text-gray-400 cursor-not-allowed"
//             : "bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200"
//             }`}
//         >
//           + Add Attribute
//         </button>
//       </div>

//       {/* ATTRIBUTE CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
//         {selectedAttrs.map((attr, index) => {
//           const full = attributes.find((a) => a.id === attr.attrId);

//           return (
//             <div
//               key={index}
//               className="w-full border border-gray-200 rounded-xl bg-white p-6 
//                        shadow-sm hover:shadow-md transition-all relative"
//             >
//               {/* DELETE */}
//               <button
//                 onClick={() => removeAttribute(index)}
//                 className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-lg font-bold"
//                 type="button"
//               >
//                 ×
//               </button>

//               {/* CARD CONTENT */}
//               <div className="grid grid-cols-2 gap-6">
//                 {/* ATTRIBUTE NAME */}
//                 <div className="w-full">
//                   <label className="text-sm font-medium text-gray-600">Attribute Name</label>
//                   <Select
//                     options={[...attributeOptions, ...(full ? [{
//                       value: full.id,
//                       label: full.name,
//                       inputType: full.inputType
//                     }] : [])]}
//                     value={full ? {
//                       value: full.id,
//                       label: full.name,
//                       inputType: full.inputType
//                     } : null}
//                     onChange={(opt) => selectAttributeName(index, opt)}
//                     className="mt-1"
//                     isDisabled={!!full} // Disable if already selected (can't change existing attribute name)
//                     styles={{
//                       control: (base) => ({
//                         ...base,
//                         borderRadius: "8px",
//                         borderColor: "#d1d5db",
//                         padding: "2px",
//                         boxShadow: "none",
//                         "&:hover": { borderColor: "#9ca3af" },
//                       }),
//                     }}
//                   />
//                 </div>

//                 {/* DYNAMIC INPUT FIELD */}
//                 <div className="w-full">
//                   {attr.inputType === "select" && (
//                     <>
//                       <label className="text-sm font-medium text-gray-600">Select Value</label>
//                       <Select
//                         options={full?.values || []}
//                         value={attr.selectedValue}
//                         className="mt-1"
//                         onChange={(val) => updateValue(index, val)}
//                         styles={{
//                           control: (base) => ({
//                             ...base,
//                             borderRadius: "8px",
//                             padding: "2px",
//                             borderColor: "#d1d5db",
//                             boxShadow: "none",
//                             "&:hover": { borderColor: "#9ca3af" },
//                           }),
//                         }}
//                       />
//                     </>
//                   )}

//                   {attr.inputType === "text" && (
//                     <>
//                       <label className="text-sm font-medium text-gray-600">Enter Text</label>
//                       <input
//                         type="text"
//                         className="border rounded-lg p-3 w-full mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
//                         placeholder="Enter value…"
//                         value={attr.selectedValue || ''}
//                         onChange={(e) => updateValue(index, e.target.value)}
//                       />
//                     </>
//                   )}

//                   {attr.inputType === "number" && (
//                     <>
//                       <label className="text-sm font-medium text-gray-600">Enter Number</label>
//                       <input
//                         type="number"
//                         className="border rounded-lg p-3 w-full mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
//                         value={attr.selectedValue || ''}
//                         onChange={(e) => updateValue(index, e.target.value)}
//                       />
//                     </>
//                   )}

//                   {attr.inputType === "boolean" && (
//                     <div className="flex items-center gap-2 mt-7">
//                       <input
//                         type="checkbox"
//                         checked={attr.boolean}
//                         onChange={() => updateBoolean(index)}
//                         className="w-4 h-4"
//                       />
//                       <span className="text-sm text-gray-700">
//                         {attr.boolean ? "Enabled" : "Disabled"}
//                       </span>
//                     </div>
//                   )}

//                   {attr.inputType === "Dimension" && (
//                     <div>
//                       <label className="text-sm font-medium text-gray-600">Dimensions</label>

//                       <div className="grid grid-cols-3 gap-3 mt-2">
//                         {full?.validation?.dimensionFields?.map((field) => (
//                           <div key={field}>
//                             <input
//                               type="number"
//                               placeholder={field}
//                               className="border rounded-lg p-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
//                               value={attr.dimension?.[field] || ''}
//                               onChange={(e) =>
//                                 updateDimension(index, field, e.target.value)
//                               }
//                             />
//                             <span className="text-xs text-gray-500 mt-1 block">{field}</span>
//                           </div>
//                         ))}
//                       </div>

//                       <label className="text-sm font-medium mt-3 block text-gray-600">Unit</label>
//                       <select
//                         className="border p-2 rounded-lg w-full mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
//                         value={attr.dimension?.unit || ''}
//                         onChange={(e) =>
//                           updateDimension(index, "unit", e.target.value)
//                         }
//                       >
//                         <option value="">Select Unit</option>
//                         {full?.validation?.allowedUnits?.map((unit) => (
//                           <option key={unit} value={unit}>
//                             {unit}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* EMPTY STATE */}
//       {selectedAttrs.length === 0 && (
//         <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
//           <p className="text-gray-500">No attributes added yet.</p>
//           <p className="text-sm text-gray-400 mt-1">
//             Click "Add Attribute" to add attributes for this category.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }





import { useState, useEffect } from "react";
import Select from "react-select";
import { useFormContext } from "react-hook-form";
import { useCategoryAttributes } from "../hooks/useCategoryAttributes";

export default function ProductAttributesSection({ categoryId }) {


  const { setValue, watch } = useFormContext();
  const { data: attributes } = useCategoryAttributes(categoryId);
console.log("attributes",attributes);
  // Watch the form's attributes field to get existing data
  const formAttributes = watch("attributes") || [];

  const [selectedAttrs, setSelectedAttrs] = useState([]);
  const [prevCatId, setPrevCatId] = useState(null);

  /** INITIALIZE WITH EXISTING ATTRIBUTES WHEN DATA IS AVAILABLE */
  useEffect(() => {
    if (!attributes || attributes.length === 0) return;

    // only run if attributes were not initialized before
    if (selectedAttrs.length > 0) return;

    if (formAttributes.length > 0) {
      console.log("Initializing attributes from stored form...");

      const mappedAttributes = formAttributes.map((formAttr) => {
        const attributeDef = attributes.find((a) => a.id === formAttr.attributeId);
        if (!attributeDef) return null;

        let selectedValue = null;

        switch (attributeDef.inputType) {
          case "select":
            selectedValue =
              attributeDef.values?.find((val) => val.value === formAttr.value) || null;
            break;
          case "boolean":
            selectedValue = Boolean(formAttr.value);
            break;
          case "Dimension":
            selectedValue =
              typeof formAttr.value === "string"
                ? JSON.parse(formAttr.value)
                : formAttr.value || {};
            break;
          default:
            selectedValue = formAttr.value;
            break;
        }

        return {
          attrId: attributeDef.id,
          inputType: attributeDef.inputType,
          name: attributeDef.name,
          selectedValue,
          values: attributeDef.values,
          validation: attributeDef.validation,
          dimension: selectedValue,
          boolean: selectedValue,
        };
      }).filter(Boolean);

      setSelectedAttrs(mappedAttributes);
    }

  }, [attributes]); // ⛔ ONLY dependency is attributes


  /** RESET WHEN CATEGORY CHANGES (but preserve if same category) */
  // useEffect(() => {
  //   if (categoryId) {
  //     // Only reset if we're actually changing to a different category
  //     setSelectedAttrs([]);
  //     setValue("attributes", []);
  //   }
  // }, [categoryId]);


  useEffect(() => {
    if (prevCatId === null) {
      setPrevCatId(categoryId);
      return; // first load → don't clear attributes
    }

    if (prevCatId !== categoryId) {
      // only reset if category is different
      setSelectedAttrs([]);
      setValue("attributes", []);
    }

    setPrevCatId(categoryId);
  }, [categoryId]);
  /** ADD NEW ATTRIBUTE */
  const addAttribute = () => {
    setSelectedAttrs((prev) => [
      ...prev,
      {
        attrId: "",
        inputType: "",
        name: "",
        selectedValue: null,
        dimension: {},
        boolean: false,
        values: [],
        validation: {}
      },
    ]);
  };

  /** DELETE */
  const removeAttribute = (index) => {
    const updated = selectedAttrs.filter((_, i) => i !== index);
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  /** SELECT NAME */
  const selectAttributeName = (index, option) => {
    const attr = attributes.find((a) => a.id === option.value);
    const updated = [...selectedAttrs];

    updated[index] = {
      attrId: attr.id,
      inputType: attr.inputType,
      name: attr.name,
      selectedValue: null,
      dimension: {},
      boolean: false,
      values: attr.values,
      validation: attr.validation
    };

    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  /** VALUE CHANGE */
  const updateValue = (index, value) => {
    const updated = [...selectedAttrs];
    updated[index].selectedValue = value;
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  /** BOOLEAN */
  const updateBoolean = (index) => {
    const updated = [...selectedAttrs];
    updated[index].boolean = !updated[index].boolean;
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  /** DIMENSION */
  const updateDimension = (index, field, value) => {
    const updated = [...selectedAttrs];
    if (!updated[index].dimension) {
      updated[index].dimension = {};
    }
    updated[index].dimension[field] = value;
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  /** FINAL PAYLOAD */
  const updatePayload = (updated) => {
    const payload = updated.map((a) => {
      let value;

      switch (a.inputType) {
        case "select":
          value = a.selectedValue?.value || null;
          break;
        case "boolean":
          value = a.boolean;
          break;
        case "Dimension":
          value = a.dimension;
          break;
        default:
          value = a.selectedValue || null;
          break;
      }

      return {
        attributeId: a.attrId,
        value: value
      };
    });

    console.log("Updating form attributes payload:", payload);
    setValue("attributes", payload, { shouldValidate: true });
  };

  if (!attributes) {
    return (
      <div className="p-4 bg-gray-50 text-gray-600 rounded-lg border border-gray-200">
        Loading attributes...
      </div>
    );
  }

  if (!attributes.length) {
    return (
      <div className="p-4 bg-yellow-50 text-yellow-700 rounded-lg border border-yellow-200">
        No attributes found for this category.
      </div>
    );
  }

  // Filter out already selected attributes from options
  const availableAttributes = attributes.filter(
    (attr) => !selectedAttrs.some((selected) => selected.attrId === attr.id)
  );

  const attributeOptions = availableAttributes.map((a) => ({
    value: a.id,
    label: a.name,
    inputType: a.inputType
  }));

  return (
    <div className="mt-6 space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg text-gray-800">Product Attributes</h3>
          <p className="text-sm text-gray-500 mt-1">
            {selectedAttrs.length} attribute(s) added
          </p>
        </div>

        <button
          type="button"
          onClick={addAttribute}
          disabled={selectedAttrs.length >= availableAttributes.length}
          className={`text-sm font-medium px-4 py-2 rounded-lg transition ${selectedAttrs.length >= availableAttributes.length
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200"
            }`}
        >
          + Add Attribute
        </button>
      </div>

      {/* ATTRIBUTE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {selectedAttrs.map((attr, index) => {
          const full = attributes.find((a) => a.id === attr.attrId);

          return (
            <div
              key={index}
              className="w-full border border-gray-200 rounded-xl bg-white p-6 
                       shadow-sm hover:shadow-md transition-all relative"
            >
              {/* DELETE */}
              <button
                onClick={() => removeAttribute(index)}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-lg font-bold"
                type="button"
              >
                ×
              </button>

              {/* CARD CONTENT */}
              <div className="grid grid-cols-2 gap-6">
                {/* ATTRIBUTE NAME */}
                <div className="w-full">
                  <label className="text-sm font-medium text-gray-600">Attribute Name</label>
                  <Select
                    options={[...attributeOptions, ...(full ? [{
                      value: full.id,
                      label: full.name,
                      inputType: full.inputType
                    }] : [])]}
                    value={full ? {
                      value: full.id,
                      label: full.name,
                      inputType: full.inputType
                    } : null}
                    onChange={(opt) => selectAttributeName(index, opt)}
                    className="mt-1"
                    isDisabled={!!full} // Disable if already selected (can't change existing attribute name)
                    styles={{
                      control: (base) => ({
                        ...base,
                        borderRadius: "8px",
                        borderColor: "#d1d5db",
                        padding: "2px",
                        boxShadow: "none",
                        "&:hover": { borderColor: "#9ca3af" },
                      }),
                    }}
                  />
                </div>

                {/* DYNAMIC INPUT FIELD */}
                <div className="w-full">
                  {attr.inputType === "select" && (
                    <>
                      <label className="text-sm font-medium text-gray-600">Select Value</label>
                      <Select
                        options={full?.values || []}
                        value={attr.selectedValue}
                        className="mt-1"
                        onChange={(val) => updateValue(index, val)}
                        styles={{
                          control: (base) => ({
                            ...base,
                            borderRadius: "8px",
                            padding: "2px",
                            borderColor: "#d1d5db",
                            boxShadow: "none",
                            "&:hover": { borderColor: "#9ca3af" },
                          }),
                        }}
                      />
                    </>
                  )}

                  {attr.inputType === "text" && (
                    <>
                      <label className="text-sm font-medium text-gray-600">Enter Text</label>
                      <input
                        type="text"
                        className="border rounded-lg p-3 w-full mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                        placeholder="Enter value…"
                        value={attr.selectedValue || ''}
                        onChange={(e) => updateValue(index, e.target.value)}
                      />
                    </>
                  )}

                  {attr.inputType === "number" && (
                    <>
                      <label className="text-sm font-medium text-gray-600">Enter Number</label>
                      <input
                        type="number"
                        className="border rounded-lg p-3 w-full mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                        value={attr.selectedValue || ''}
                        onChange={(e) => updateValue(index, e.target.value)}
                      />
                    </>
                  )}

                  {attr.inputType === "boolean" && (
                    <div className="flex items-center gap-2 mt-7">
                      <input
                        type="checkbox"
                        checked={attr.boolean}
                        onChange={() => updateBoolean(index)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">
                        {attr.boolean ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  )}

                  {attr.inputType === "Dimension" && (
                    <div>
                      <label className="text-sm font-medium text-gray-600">Dimensions</label>

                      <div className="grid grid-cols-3 gap-3 mt-2">
                        {full?.validation?.dimensionFields?.map((field) => (
                          <div key={field}>
                            <input
                              type="number"
                              placeholder={field}
                              className="border rounded-lg p-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                              value={attr.dimension?.[field] || ''}
                              onChange={(e) =>
                                updateDimension(index, field, e.target.value)
                              }
                            />
                            <span className="text-xs text-gray-500 mt-1 block">{field}</span>
                          </div>
                        ))}
                      </div>

                      <label className="text-sm font-medium mt-3 block text-gray-600">Unit</label>
                      <select
                        className="border p-2 rounded-lg w-full mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                        value={attr.dimension?.unit || ''}
                        onChange={(e) =>
                          updateDimension(index, "unit", e.target.value)
                        }
                      >
                        <option value="">Select Unit</option>
                        {full?.validation?.allowedUnits?.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* EMPTY STATE */}
      {selectedAttrs.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
          <p className="text-gray-500">No attributes added yet.</p>
          <p className="text-sm text-gray-400 mt-1">
            Click "Add Attribute" to add attributes for this category.
          </p>
        </div>
      )}
    </div>
  );
}