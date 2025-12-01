import { useState, useEffect } from "react";
import Select from "react-select";
import { useFormContext } from "react-hook-form";
import { useCategoryAttributes } from "../hooks/useCategoryAttributes";

export default function ProductAttributesSection({ categoryId }) {
  console.log("categoryid",categoryId);

  const { setValue } = useFormContext();
  const { data: attributes } = useCategoryAttributes(categoryId);

  const [selectedAttrs, setSelectedAttrs] = useState([]);

  /** RESET WHEN CATEGORY CHANGES */
  useEffect(() => {
    setSelectedAttrs([]);
    setValue("attributes", []);
  }, [categoryId]);

  /** ADD NEW ATTRIBUTE */
  const addAttribute = () => {
    setSelectedAttrs((prev) => [
      ...prev,
      {
        attrId: "",
        inputType: "",
        selectedValue: null,
        dimension: {},
        boolean: false,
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
    updated[index].dimension[field] = value;
    setSelectedAttrs(updated);
    updatePayload(updated);
  };

  /** FINAL PAYLOAD */
  const updatePayload = (updated) => {
    const payload = updated.map((a) => ({
      attributeId: a.attrId,
      value:
        a.inputType === "select"
          ? a.selectedValue?.value
          : a.inputType === "boolean"
            ? a.boolean
            : a.inputType === "Dimension"
              ? a.dimension
              : a.selectedValue || null,
    }));

setValue("attributes", payload, { shouldValidate: true });

  };

  if (!attributes) return null;
  if (!attributes.length)
    return (
      <div className="p-4 bg-yellow-50 text-yellow-700 rounded-lg border border-yellow-200">
        Select category to load attributes.
      </div>
    );

  const attributeOptions = attributes.map((a) => ({
    value: a.id,
    label: a.name,
  }));

  return (
    <div className="mt-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg text-gray-800">Product Attributes</h3>

        <button
          type="button"
          onClick={addAttribute}
          className="text-sm font-medium px-3 py-1 border rounded-lg bg-white shadow-sm
                     hover:bg-gray-100 transition"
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
              >
                ×
              </button>

              {/* CARD CONTENT */}
              <div className="grid grid-cols-2 gap-6">

                {/* ATTRIBUTE NAME */}
                <div className="w-full">
                  <label className="text-sm font-medium text-gray-600">Attribute Name</label>
                  <Select
                    options={attributeOptions}
                    value={attributeOptions.find((o) => o.value === attr.attrId)}
                    onChange={(opt) => selectAttributeName(index, opt)}
                    className="mt-1"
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
                        className="border rounded-lg p-3 w-full mt-1 text-sm focus:outline-none focus:ring focus:ring-gray-200"
                        placeholder="Enter value…"
                        onChange={(e) => updateValue(index, e.target.value)}
                      />
                    </>
                  )}

                  {attr.inputType === "number" && (
                    <>
                      <label className="text-sm font-medium text-gray-600">Enter Number</label>
                      <input
                        type="number"
                        className="border rounded-lg p-3 w-full mt-1 text-sm focus:outline-none focus:ring focus:ring-gray-200"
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
                      <span className="text-sm text-gray-700">Enable</span>
                    </div>
                  )}

                  {attr.inputType === "Dimension" && (
                    <div>
                      <label className="text-sm font-medium text-gray-600">Dimensions</label>

                      <div className="grid grid-cols-3 gap-3 mt-2">
                        {full.validation.dimensionFields.map((field) => (
                          <input
                            key={field}
                            type="number"
                            placeholder={field}
                            className="border rounded-lg p-2 text-sm focus:outline-none 
                                     focus:ring focus:ring-gray-200"
                            onChange={(e) =>
                              updateDimension(index, field, e.target.value)
                            }
                          />
                        ))}
                      </div>

                      <label className="text-sm font-medium mt-3 block text-gray-600">Unit</label>
                      <select
                        className="border p-2 rounded-lg w-full mt-1 text-sm"
                        onChange={(e) =>
                          updateDimension(index, "unit", e.target.value)
                        }
                      >
                        <option value="">Select Unit</option>
                        {full.validation.allowedUnits.map((unit) => (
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
    </div>
  );
}
