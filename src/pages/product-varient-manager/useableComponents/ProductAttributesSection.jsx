


// import { useState, useEffect } from "react";
// import Select from "react-select";
// import { useFormContext } from "react-hook-form";
// import { useCategoryAttributes } from "../../product_manager/productadd/hooks/useCategoryAttributes";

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
import { useCategoryAttributes } from "../../product_manager/productadd/hooks/useCategoryAttributes";

export default function ProductAttributesSection({ categoryId, preloadedAttributes = [] }) {
  const { watch, setValue, trigger, formState: { errors } } = useFormContext();
  const formAttributes = watch("attributes") || [];
  const { data: categoryAttributes, isLoading } = useCategoryAttributes(categoryId);
console.log("categoryid",categoryId);
  // Merge definitions:
const attributes = [
  ...(categoryAttributes || []).map(a => ({
    _id: a._id ?? a.id,
    name: a.name,
    inputType: a.inputType,
    values: a.values || [],
    validation: a.validation || {},
  })),
  ...(preloadedAttributes || []).map(p => ({
    _id: p.attributeInfo?._id,
    name: p.attributeInfo?.name,
    inputType: p.attributeInfo?.inputType,
    values: p.attributeInfo?.values || [],
    validation: p.attributeInfo?.validation || {},
  }))
];


  const [selectedAttrs, setSelectedAttrs] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  // Debug logging
  useEffect(() => {
    console.log("DEBUG - Category ID:", categoryId);
    console.log("DEBUG - Form Attributes:", formAttributes);
    console.log("DEBUG - Fetched Attributes:", attributes);
    console.log("DEBUG - Selected Attributes State:", selectedAttrs);
  }, [categoryId, formAttributes, attributes, selectedAttrs]);

  // Set mounted flag
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  // Reset when category changes
// ❌ DO NOT CLEAR ATTRIBUTES WHEN EDITING A VARIANT
useEffect(() => {
    if (!formAttributes.length && preloadedAttributes.length) {
        // initialize form attributes ONCE
        const mapped = preloadedAttributes.map(p => ({
            attributeId: p.attributeId,
            value: p.value
        }));

        setValue("attributes", mapped, { shouldDirty: false });
    }
}, [preloadedAttributes]);


  // Map existing form attributes when both data sources are available
  useEffect(() => {
    if (!categoryId || !attributes || attributes.length === 0) {
      return;
    }

    // If no attributes in form, show empty state
    if (!formAttributes || formAttributes.length === 0) {
      console.log("No form attributes to map");
      setSelectedAttrs([]);
      return;
    }

    console.log("Mapping form attributes...");

    const mapped = formAttributes
      .map((fa) => {
        // Debug the attribute structure
        console.log("Processing form attribute:", fa);

        // Try to find matching attribute definition
  const def = attributes.find(a => a._id === fa.attributeId);


        if (!def) {
          console.warn("No matching attribute definition found for:", fa);
          return null;
        }

        console.log("Found matching definition:", def);

        let selectedValue = null;
        let booleanVal = false;
        let dimension = {};

        switch (def.inputType) {
          case "select":
            // Handle both array of objects and array of strings
            if (Array.isArray(def.values)) {
              // Check if values are objects or strings
              const isObjectArray = def.values.length > 0 && typeof def.values[0] === 'object';

              if (isObjectArray) {
                // Array of objects: find by value property
                selectedValue = def.values.find(v =>
                  (v.value || v.label || v) === fa.value
                ) || null;
              } else {
                // Array of strings
                selectedValue = def.values.find(v => v === fa.value) || null;
              }
            } else {
              selectedValue = fa.value || null;
            }
            break;
          case "boolean":
            booleanVal = fa.value === true || fa.value === "true" || fa.value === 1;
            break;
          case "Dimension":
            try {
              dimension = typeof fa.value === "string"
                ? JSON.parse(fa.value)
                : (fa.value || {});
            } catch {
              dimension = fa.value || {};
            }
            break;
          default:
            selectedValue = fa.value ?? null;
            break;
        }

        return {
          attrId: def._id ?? def.id,
          inputType: def.inputType,
          name: def.name,
          selectedValue,
          boolean: booleanVal,
          dimension,
          values: def.values || [],
          validation: def.validation || {},
        };
      })
      .filter(Boolean);

    console.log("Mapped attributes:", mapped);
    setSelectedAttrs(mapped);
  }, [formAttributes, attributes, categoryId]);

  // Update form payload when selectedAttrs changes
  const updatePayload = (list) => {
    const payload = list.map((a) => {
      let value;
      switch (a.inputType) {
        case "select":
          // Handle both object and string values
          if (a.selectedValue && typeof a.selectedValue === 'object') {
            value = a.selectedValue.value ?? a.selectedValue.label ?? a.selectedValue;
          } else {
            value = a.selectedValue;
          }
          break;
        case "boolean":
          value = !!a.boolean;
          break;
        case "Dimension":
          value = a.dimension || {};
          break;
        default:
          value = a.selectedValue ?? null;
          break;
      }
      return {
        attributeId: a.attrId,
        value: value
      };
    });

    console.log("Updating form payload:", payload);
    setValue("attributes", payload, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true
    });

    // Trigger validation after update
    setTimeout(() => trigger("attributes"), 100);
  };

  const addAttribute = () => {
    if (!attributes || attributes.length === 0) {
      console.error("Cannot add attribute: no attributes loaded");
      return;
    }

    setSelectedAttrs((prev) => [
      ...prev,
      {
        attrId: "",
        inputType: "",
        name: "",
        selectedValue: null,
        boolean: false,
        dimension: {},
        values: [],
        validation: {},
      },
    ]);
  };

  const removeAttribute = (index) => {
    const updated = selectedAttrs.filter((_, i) => i !== index);
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  const selectAttributeName = (index, opt) => {
    if (!opt || !opt.value) return;

    const def = attributes.find(
      (a) => a._id === opt.value || a.id === opt.value
    );
    if (!def) {
      console.error("Attribute definition not found for:", opt);
      return;
    }

    const updated = [...selectedAttrs];
    updated[index] = {
      attrId: def._id ?? def.id,
      inputType: def.inputType,
      name: def.name,
      selectedValue: null,
      boolean: false,
      dimension: {},
      values: def.values || [],
      validation: def.validation || {},
    };
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  const updateValue = (index, val) => {
    const updated = [...selectedAttrs];
    updated[index].selectedValue = val;
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  const toggleBoolean = (index) => {
    const updated = [...selectedAttrs];
    updated[index].boolean = !updated[index].boolean;
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  const updateDimension = (index, field, val) => {
    const updated = [...selectedAttrs];
    if (!updated[index].dimension) {
      updated[index].dimension = {};
    }
    updated[index].dimension[field] = val;
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  const availableAttrs = (attributes || []).filter(
    (a) => !selectedAttrs.some((s) => s.attrId === (a._id ?? a.id))
  );

  const attributeOptions = availableAttrs.map((a) => ({
    value: a._id ?? a.id,
    label: a.name,
  }));

  if (isLoading) {
    return (
      <div className="mt-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">
              Product Attributes
            </h3>
            <p className="text-sm text-gray-500 mt-1">Loading attributes...</p>
          </div>
        </div>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading attribute definitions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg text-gray-800">
            Product Attributes
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {selectedAttrs.length} attribute(s) added
          </p>
          {errors?.attributes && (
            <p className="text-red-500 text-sm mt-1">
              {errors.attributes.message}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={addAttribute}
          disabled={attributeOptions.length <= 0 || !attributes}
          className={`text-sm font-medium px-4 py-2 rounded-lg transition ${attributeOptions.length <= 0 || !attributes
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200"
            }`}
        >
          + Add Attribute
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {selectedAttrs.map((attr, idx) => {
          const def = (attributes || []).find(
            (a) => (a._id ?? a.id) === attr.attrId
          );

          if (!def) {
            console.error("No definition found for attr:", attr);
            return null;
          }

          return (
            <div
              key={`${attr.attrId}-${idx}`}
              className="w-full border border-gray-200 rounded-xl bg-white p-6 shadow-sm relative"
            >
              <button
                onClick={() => removeAttribute(idx)}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-lg font-bold"
                type="button"
              >
                ×
              </button>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Attribute Name
                  </label>
                  <Select
                    options={[
                      ...attributeOptions,
                      ...(def
                        ? [{ value: def._id ?? def.id, label: def.name }]
                        : []),
                    ]}
                    value={
                      def
                        ? { value: def._id ?? def.id, label: def.name }
                        : null
                    }
                    onChange={(opt) => selectAttributeName(idx, opt)}
                    isDisabled={!!def}
                    className="mt-1"
                  />
                </div>

                <div>
                  {attr.inputType === "select" && (
                    <>
                      <label className="text-sm font-medium text-gray-600">
                        Select Value
                      </label>
                      <Select
                        options={def?.values || []}
                        value={attr.selectedValue}
                        onChange={(v) => updateValue(idx, v)}
                        className="mt-1"
                        getOptionLabel={(option) =>
                          typeof option === 'object' ? option.label || option.value || option : option
                        }
                        getOptionValue={(option) =>
                          typeof option === 'object' ? option.value || option.label || option : option
                        }
                      />
                    </>
                  )}

                  {attr.inputType === "text" && (
                    <>
                      <label className="text-sm font-medium text-gray-600">
                        Enter Text
                      </label>
                      <input
                        type="text"
                        value={attr.selectedValue ?? ""}
                        onChange={(e) => updateValue(idx, e.target.value)}
                        className="border rounded-lg p-3 w-full mt-1 text-sm"
                      />
                    </>
                  )}

                  {attr.inputType === "number" && (
                    <>
                      <label className="text-sm font-medium text-gray-600">
                        Enter Number
                      </label>
                      <input
                        type="number"
                        value={attr.selectedValue ?? ""}
                        onChange={(e) => updateValue(idx, e.target.value)}
                        className="border rounded-lg p-3 w-full mt-1 text-sm"
                      />
                    </>
                  )}

                  {attr.inputType === "boolean" && (
                    <div className="flex items-center gap-2 mt-7">
                      <input
                        type="checkbox"
                        checked={!!attr.boolean}
                        onChange={() => toggleBoolean(idx)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-700">
                        {attr.boolean ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  )}

                  {attr.inputType === "Dimension" && (
                    <div>
                      <label className="text-sm font-medium text-gray-600">
                        Dimensions
                      </label>
                      <div className="grid grid-cols-3 gap-3 mt-2">
                        {(def?.validation?.dimensionFields || ["length", "width", "height"]).map((f) => (
                          <div key={f}>
                            <input
                              type="number"
                              placeholder={f}
                              value={attr.dimension?.[f] ?? ""}
                              onChange={(e) =>
                                updateDimension(idx, f, e.target.value)
                              }
                              className="border rounded-lg p-2 text-sm w-full"
                            />
                            <span className="text-xs text-gray-500 mt-1 block">
                              {f}
                            </span>
                          </div>
                        ))}
                      </div>

                      <label className="text-sm font-medium mt-3 block text-gray-600">
                        Unit
                      </label>
                      <select
                        value={attr.dimension?.unit ?? ""}
                        onChange={(e) =>
                          updateDimension(idx, "unit", e.target.value)
                        }
                        className="border p-2 rounded-lg w-full mt-1 text-sm"
                      >
                        <option value="">Select Unit</option>
                        {(def?.validation?.allowedUnits || ["cm", "m", "inch"]).map((u) => (
                          <option key={u} value={u}>
                            {u}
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

      {selectedAttrs.length === 0 && attributes && attributes.length > 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
          <p className="text-gray-500">No attributes added yet.</p>
          <p className="text-sm text-gray-400 mt-1">
            Click "Add Attribute" to add attributes for this category.
          </p>
        </div>
      )}

      {!attributes && (
        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
          <p className="text-gray-500">No attribute definitions found for this category.</p>
          <p className="text-sm text-gray-400 mt-1">
            Please check if the category has attributes defined.
          </p>
        </div>
      )}
    </div>
  );
}