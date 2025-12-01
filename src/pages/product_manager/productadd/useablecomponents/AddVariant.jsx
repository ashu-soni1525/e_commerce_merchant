


// import { Controller, useForm } from 'react-hook-form';
// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import OInputField from 'components/reusable/OInputField';
// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { apiPost, apiGet } from 'utils/apiFetch';
// import apiPath from 'utils/apiPath';
// import ProductAttributesSection from './ProductAttributesSection';
// import { useQuery } from '@tanstack/react-query';
// import { FormProvider } from 'react-hook-form';
// import ProductMediaUpload from './ProductMediaUpload';
// import countryList from 'react-select-country-list';
// import { useMemo } from 'react';
// import Select from 'react-select';
// import ODateInput from './ODateInput';
// import useToastContext from 'hooks/useToastContext';


// // API function to create variant
// const createVariant = async (formData) => {
//     const response = await apiPost(apiPath.addvarient, formData);
//     return response.data;
// };

// export default function ProductVariantForm({ onSuccess, onBack }) {
//     const notification = useToastContext();
//     const queryClient = useQueryClient();
//     const { id: productId } = useParams();
//     const [showAdvanced, setShowAdvanced] = useState(false);
//     const [showColorPicker, setShowColorPicker] = useState(false);
//     const [selectedColor, setSelectedColor] = useState('#000000');
//     const countries = useMemo(() => countryList().getData(), []);
//     const navigate = useNavigate();
//     const { data: productData } = useQuery({
//         queryKey: ["products"],
//         queryFn: () => apiGet(`${apiPath.getParticularProduct}/${productId}`),
//     });

//     const catId = productData?.data?.results?.categoryId;

//     const methods = useForm({
//         defaultValues: {
//             productId,
//             skuType: 'seller',
//             isReturnable: true,
//             isReplaceable: true,
//             returnWindow: 7,
//             procurementSLA: 1,
//             gstPercent: 12,
//             packOf: 1,
//             unitCount: 1,
//             unitName: 'piece',
//             fragile: false,
//             temperatureControlled: false,
//             countryOfOrigin: '',
//             dimensions: {
//                 length: 0,
//                 width: 0,
//                 height: 0
//             },
//             packageDimensions: {
//                 length: 0,
//                 width: 0,
//                 height: 0
//             }
//         }
//     });

//     const {
//         register,
//         handleSubmit,
//         formState: { errors },
//         watch,
//         setValue,
//         reset,
//         trigger,
//         control
//     } = methods;

//     // React Query mutation
//     const mutation = useMutation({
//         mutationFn: createVariant,
//         onSuccess: (data) => {
//             queryClient.invalidateQueries({ queryKey: ['variants'] });
//             onSuccess?.(data);
//             notification.success(data?.message);
//             reset();
//             navigate("/product-manager");
//         },
//         onError: (error) => {
//             notification.error(error?.response?.data?.message);
//             console.error('Error creating variant:', error);
//         }
//     });

//     // const onSubmit = (data) => {
//     //     // Convert to FormData for file uploads
//     //     const formData = new FormData();
//     //     console.log("data", data);

//     //     // Append all form data
//     //     Object.keys(data).forEach(key => {
//     //         if (key === 'dimensions' || key === 'packageDimensions') {
//     //             // Handle nested objects
//     //             formData.append(key, JSON.stringify(data[key]));
//     //         } else if (key === 'attributes' && Array.isArray(data[key])) {
//     //             // Handle attributes array
//     //             formData.append(key, JSON.stringify(data[key]));
//     //         } else if (typeof data[key] === 'boolean') {
//     //             // Handle boolean values
//     //             formData.append(key, data[key].toString());
//     //         } else {
//     //             // Handle regular values
//     //             formData.append(key, data[key] || '');
//     //         }
//     //     });

//     //     // Log the payload for debugging
//     //     console.log('Form Data:', data);
//     //     console.log('FormData entries:');
//     //     for (let [key, value] of formData.entries()) {
//     //         console.log(key, value);
//     //     }

//     //     mutation.mutate(formData);
//     // };

//     // Handle back navigation
//     const onSubmit = (data) => {
//         const formData = new FormData();
//         console.log("Form data:", data);

//         const appendToFormData = (key, value) => {
//             // Handle File arrays
//             if (Array.isArray(value) && value[0] instanceof File) {
//                 value.forEach((file, index) => {
//                     formData.append(`${key}`, file);
//                 });
//                 return;
//             }

//             // Handle single File
//             if (value instanceof File) {
//                 formData.append(key, value);
//                 return;
//             }

//             // Handle arrays (non-file)
//             if (Array.isArray(value)) {
//                 formData.append(key, JSON.stringify(value));
//                 return;
//             }

//             // Handle objects
//             if (typeof value === 'object' && value !== null) {
//                 formData.append(key, JSON.stringify(value));
//                 return;
//             }

//             // Handle primitive values
//             formData.append(key, value === null || value === undefined ? '' : value.toString());
//         };

//         // Append all data to FormData
//         Object.keys(data).forEach(key => {
//             appendToFormData(key, data[key]);
//         });

//         // Add productId if not already in data
//         if (!data.productId && productId) {
//             formData.append('productId', productId);
//         }

//         // Debug: Log FormData contents
//         console.log('FormData entries:');
//         for (let [key, value] of formData.entries()) {
//             if (value instanceof File) {
//                 console.log(key, `File: ${value.name} (${value.type}, ${value.size} bytes)`);
//             } else {
//                 console.log(key, value);
//             }
//         }

//         mutation.mutate(formData);
//     };
//     const handleBack = () => {
//         if (onBack) {
//             onBack();
//         } else {
//             navigate(-1);
//         }
//     };

//     // Watch form fields for calculations
//     const price = watch('price');
//     const mrp = watch('mrp');
//     const discountPercent = watch('discountPercent');

//     // Auto-calculate selling price when MRP and discount are entered
//     useEffect(() => {
//         if (mrp && discountPercent) {
//             const discount = (mrp * discountPercent) / 100;
//             const sellingPrice = Math.max(0, mrp - discount);
//             setValue('price', Math.round(sellingPrice * 100) / 100);
//             trigger('price');
//         }
//     }, [mrp, discountPercent, setValue, trigger]);

//     // Auto-calculate discount percentage when MRP and price are entered
//     useEffect(() => {
//         if (mrp && price && mrp > 0) {
//             const calculatedDiscount = ((mrp - price) / mrp) * 100;
//             if (calculatedDiscount >= 0 && calculatedDiscount <= 100) {
//                 setValue('discountPercent', Math.round(calculatedDiscount * 100) / 100);
//             }
//         }
//     }, [price, mrp, setValue]);

//     // Handle color selection
//     const handleColorSelect = (color) => {
//         setSelectedColor(color);
//         setValue('colorHexCode', color);
//         setShowColorPicker(false);
//     };

//     // Prevent negative numbers and text in number inputs
//     const handleNumberInput = (e) => {
//         if (e.target.value < 0) {
//             e.target.value = 0;
//         }
//     };

//     // Prevent negative numbers on key press
//     const preventNegative = (e) => {
//         if (e.key === '-' || e.key === 'e' || e.key === 'E') {
//             e.preventDefault();
//         }
//         // Allow only one decimal point
//         if (e.key === '.' && e.target.value.includes('.')) {
//             e.preventDefault();
//         }
//     };

//     return (
//         <FormProvider {...methods}>
//             <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
//                 <div className="max-w-6xl mx-auto px-4">
//                     {/* Header with Back Button */}
//                     <div className="flex items-center justify-between mb-8">
//                         <button
//                             onClick={handleBack}
//                             className="group flex items-center space-x-2 px-4 py-3 text-gray-600 hover:text-gray-900 transition-all duration-200 rounded-lg hover:bg-white hover:shadow-md border border-transparent hover:border-gray-200"
//                         >
//                             <svg
//                                 className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-200"
//                                 fill="none"
//                                 stroke="currentColor"
//                                 viewBox="0 0 24 24"
//                             >
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//                             </svg>
//                             <span className="font-medium">Back</span>
//                         </button>

//                         <div className="text-center flex-1">
//                             <h1 className="text-3xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                                 Add Product Variant
//                             </h1>
//                             <p className="text-gray-600">Product ID: {productId}</p>
//                         </div>

//                         <div className="w-24"></div>
//                     </div>

//                     <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
//                         {/* Basic Information Card */}
//                         <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
//                             <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
//                                 <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
//                                     <span className="text-blue-600 text-lg">📦</span>
//                                 </div>
//                                 <h2 className="text-xl font-bold text-gray-800">Basic Information</h2>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                                 <OInputField
//                                     name="sku"
//                                     type="text"
//                                     inputLabel="SKU"
//                                     placeholder="VARIANT-SKU-001"
//                                     register={register('sku', {
//                                         required: 'SKU is required',
//                                         pattern: {
//                                             value: /^[A-Za-z0-9-]+$/,
//                                             message: 'SKU can only contain letters, numbers, and hyphens'
//                                         }
//                                     })}
//                                     errors={errors}
//                                     labelType={true}
//                                 />

//                                 <OInputField
//                                     name="sellerSKU"
//                                     type="text"
//                                     inputLabel="Seller SKU"
//                                     placeholder="SELLER-SKU-001"
//                                     register={register('sellerSKU')}
//                                     errors={errors}
//                                 />

//                                 <OInputField
//                                     name="barcode"
//                                     type="text"
//                                     inputLabel="Barcode"
//                                     placeholder="123456789012"
//                                     register={register('barcode')}
//                                     errors={errors}
//                                 />

//                                 <OInputField
//                                     name="skuType"
//                                     type="select"
//                                     inputLabel="SKU Type"
//                                     selectOptions={['seller', 'system']}
//                                     register={register('skuType')}
//                                     errors={errors}
//                                 />

//                                 <ProductMediaUpload />

//                                 {/* Color Picker */}
//                                 <div className="relative">
//                                     <label className="block mb-2 text-sm font-medium text-gray-700">
//                                         Color
//                                     </label>
//                                     <div className="flex space-x-2">
//                                         <input
//                                             type="text"
//                                             className="border border-gray-300 rounded-lg p-2.5 text-sm w-full"
//                                             placeholder="#000000"
//                                             value={selectedColor}
//                                             onChange={(e) => {
//                                                 setSelectedColor(e.target.value);
//                                                 setValue('colorHexCode', e.target.value);
//                                             }}
//                                         />
//                                         <button
//                                             type="button"
//                                             onClick={() => setShowColorPicker(!showColorPicker)}
//                                             className="px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors"
//                                             style={{ backgroundColor: selectedColor, minWidth: '60px' }}
//                                         >
//                                             <span className="text-white mix-blend-difference">Pick</span>
//                                         </button>
//                                     </div>

//                                     {showColorPicker && (
//                                         <div className="absolute top-full left-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-xl z-10 p-4 grid grid-cols-8 gap-2 w-64">
//                                             {[
//                                                 '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#00FFFF', '#FF00FF', '#FFFFFF',
//                                                 '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
//                                                 '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2', '#F9E79F'
//                                             ].map((color) => (
//                                                 <button
//                                                     key={color}
//                                                     type="button"
//                                                     className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
//                                                     style={{ backgroundColor: color }}
//                                                     onClick={() => handleColorSelect(color)}
//                                                     title={color}
//                                                 />
//                                             ))}
//                                         </div>
//                                     )}
//                                     <input type="hidden" {...register('colorHexCode')} />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Pricing & Stock Card */}
//                         <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
//                             <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
//                                 <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
//                                     <span className="text-green-600 text-lg">💰</span>
//                                 </div>
//                                 <h2 className="text-xl font-bold text-gray-800">Pricing & Stock</h2>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                                 <OInputField
//                                     name="mrp"
//                                     type="number"
//                                     inputLabel="MRP (₹)"
//                                     placeholder="999.99"
//                                     register={register('mrp', {
//                                         required: 'MRP is required',
//                                         min: { value: 0, message: 'MRP cannot be negative' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     labelType={true}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                     step="0.01"
//                                 />

//                                 <OInputField
//                                     name="discountPercent"
//                                     type="number"
//                                     inputLabel="Discount %"
//                                     placeholder="20"
//                                     register={register('discountPercent', {
//                                         min: { value: 0, message: 'Discount cannot be negative' },
//                                         max: { value: 100, message: 'Discount cannot exceed 100%' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                 />

//                                 <OInputField
//                                     name="price"
//                                     type="number"
//                                     inputLabel="Selling Price (₹)"
//                                     placeholder="799.99"
//                                     register={register('price', {
//                                         required: 'Price is required',
//                                         min: { value: 0, message: 'Price cannot be negative' },
//                                         validate: {
//                                             notNegative: value => parseFloat(value) >= 0 || 'Price cannot be negative',
//                                             notExceedMRP: value => {
//                                                 const priceVal = parseFloat(value);
//                                                 const mrpVal = parseFloat(watch('mrp'));
//                                                 return !mrpVal || priceVal <= mrpVal || 'Price cannot exceed MRP';
//                                             },
//                                             validNumber: value => !isNaN(parseFloat(value)) || 'Please enter a valid number'
//                                         },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     labelType={true}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                     step="0.01"
//                                 />

//                                 <OInputField
//                                     name="maxOrderQty"
//                                     type="number"
//                                     inputLabel="Max Order Quantity"
//                                     placeholder="10"
//                                     register={register('maxOrderQty', {
//                                         min: { value: 1, message: 'Must be at least 1' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                 />
//                                 {/* <OInputField
//                                     name="stock"
//                                     type="number"
//                                     inputLabel="Stock"
//                                     placeholder="10"
//                                     register={register('stock', {
//                                         min: { value: 1, message: 'Must be at least 1' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                 /> */}

//                                 <OInputField
//                                     name="procurementSLA"
//                                     type="number"
//                                     inputLabel="Procurement SLA (Days)"
//                                     placeholder="1"
//                                     register={register('procurementSLA', {
//                                         min: { value: 1, message: 'Must be at least 1 day' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                 />

//                                 <OInputField
//                                     name="returnWindow"
//                                     type="number"
//                                     inputLabel="Return Window (Days)"
//                                     placeholder="7"
//                                     register={register('returnWindow', {
//                                         min: { value: 0, message: 'Cannot be negative' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                 />
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//                                 <OInputField
//                                     name="isReturnable"
//                                     type="checkbox"
//                                     inputLabel="Returnable"
//                                     register={register('isReturnable')}
//                                     errors={errors}
//                                 />

//                                 <OInputField
//                                     name="isReplaceable"
//                                     type="checkbox"
//                                     inputLabel="Replaceable"
//                                     register={register('isReplaceable')}
//                                     errors={errors}
//                                 />
//                             </div>
//                         </div>

//                         {/* Physical Attributes Card */}
//                         <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
//                             <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
//                                 <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
//                                     <span className="text-purple-600 text-lg">⚖️</span>
//                                 </div>
//                                 <h2 className="text-xl font-bold text-gray-800">Physical Attributes</h2>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                                 <OInputField
//                                     name="weight"
//                                     type="number"
//                                     inputLabel="Weight (g)"
//                                     placeholder="250"
//                                     register={register('weight', {
//                                         min: { value: 0, message: 'Weight cannot be negative' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                 />

//                                 <OInputField
//                                     name="packageWeight"
//                                     type="number"
//                                     inputLabel="Package Weight (g)"
//                                     placeholder="300"
//                                     register={register('packageWeight', {
//                                         min: { value: 0, message: 'Weight cannot be negative' },
//                                         setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                     })}
//                                     errors={errors}
//                                     onInput={handleNumberInput}
//                                     onKeyDown={preventNegative}
//                                 />
//                             </div>

//                             {/* Dimensions */}
//                             <div className="mt-6">
//                                 <h3 className="text-lg font-semibold text-gray-700 mb-4">Product Dimensions (cm)</h3>
//                                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                                     <OInputField
//                                         name="dimensions.length"
//                                         type="number"
//                                         inputLabel="Length"
//                                         placeholder="10"
//                                         register={register('dimensions.length', {
//                                             min: { value: 0, message: 'Cannot be negative' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />

//                                     <OInputField
//                                         name="dimensions.width"
//                                         type="number"
//                                         inputLabel="Width"
//                                         placeholder="5"
//                                         register={register('dimensions.width', {
//                                             min: { value: 0, message: 'Cannot be negative' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />

//                                     <OInputField
//                                         name="dimensions.height"
//                                         type="number"
//                                         inputLabel="Height"
//                                         placeholder="2"
//                                         register={register('dimensions.height', {
//                                             min: { value: 0, message: 'Cannot be negative' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />
//                                 </div>
//                             </div>

//                             {/* Package Dimensions */}
//                             <div className="mt-6">
//                                 <h3 className="text-lg font-semibold text-gray-700 mb-4">Package Dimensions (cm)</h3>
//                                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                                     <OInputField
//                                         name="packageDimensions.length"
//                                         type="number"
//                                         inputLabel="Length"
//                                         placeholder="12"
//                                         register={register('packageDimensions.length', {
//                                             min: { value: 0, message: 'Cannot be negative' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />

//                                     <OInputField
//                                         name="packageDimensions.width"
//                                         type="number"
//                                         inputLabel="Width"
//                                         placeholder="6"
//                                         register={register('packageDimensions.width', {
//                                             min: { value: 0, message: 'Cannot be negative' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />

//                                     <OInputField
//                                         name="packageDimensions.height"
//                                         type="number"
//                                         inputLabel="Height"
//                                         placeholder="3"
//                                         register={register('packageDimensions.height', {
//                                             min: { value: 0, message: 'Cannot be negative' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Product Attributes Section */}
//                         {catId && <ProductAttributesSection categoryId={catId} />}

//                         {/* Advanced Options Toggle */}
//                         <div className="text-center">
//                             <button
//                                 type="button"
//                                 onClick={() => setShowAdvanced(!showAdvanced)}
//                                 className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-dashed border-gray-300 rounded-2xl text-gray-600 font-medium bg-white hover:bg-gray-50 hover:border-gray-400 hover:text-gray-800 transition-all duration-300 transform hover:scale-105"
//                             >
//                                 <span>{showAdvanced ? '▲' : '▼'}</span>
//                                 <span>{showAdvanced ? 'Hide Advanced Options' : 'Show Advanced Options'}</span>
//                             </button>
//                         </div>

//                         {/* Advanced Options */}
//                         {showAdvanced && (
//                             <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
//                                 <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
//                                     <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
//                                         <span className="text-orange-600 text-lg">🔧</span>
//                                     </div>
//                                     <h2 className="text-xl font-bold text-gray-800">Advanced Options</h2>
//                                 </div>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                                     {/* Country of Origin */}
//                                     <div>
//                                         <label className="text-sm font-medium text-gray-700">
//                                             Country of Origin
//                                         </label>
//                                         <Controller
//                                             name="countryOfOrigin"
//                                             control={control}
//                                             render={({ field }) => (
//                                                 <Select
//                                                     options={countries}
//                                                     value={countries.find(option => option.label === field.value) || null}
//                                                     onChange={(selected) => field.onChange(selected?.label || '')}
//                                                     onBlur={field.onBlur}
//                                                     placeholder="Select country"
//                                                     className="mt-1"
//                                                     styles={{
//                                                         control: (base) => ({
//                                                             ...base,
//                                                             borderRadius: "8px",
//                                                             padding: "2px",
//                                                             borderColor: errors.countryOfOrigin ? "#EF4444" : "#d1d5db",
//                                                             boxShadow: "none",
//                                                             "&:hover": { borderColor: "#9ca3af" },
//                                                         }),
//                                                     }}
//                                                 />
//                                             )}
//                                         />
//                                         <p className="text-xs text-red-500">
//                                             {errors.countryOfOrigin?.message}
//                                         </p>
//                                     </div>

//                                     <OInputField
//                                         name="hsnCode"
//                                         type="text"
//                                         inputLabel="HSN Code"
//                                         placeholder="1234"
//                                         register={register('hsnCode')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="gstPercent"
//                                         type="number"
//                                         inputLabel="GST %"
//                                         placeholder="12"
//                                         register={register('gstPercent', {
//                                             min: { value: 0, message: 'Cannot be negative' },
//                                             max: { value: 100, message: 'Cannot exceed 100%' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />

//                                     <ODateInput
//                                         name="expiryDate"
//                                         inputLabel="Expiry Date"
//                                         register={register('expiryDate')}
//                                         errors={errors}
//                                     />

//                                     <ODateInput
//                                         name="manufacturedDate"
//                                         inputLabel="Manufactured Date"
//                                         register={register('manufacturedDate')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="batchNumber"
//                                         type="text"
//                                         inputLabel="Batch Number"
//                                         placeholder="BATCH-2024"
//                                         register={register('batchNumber')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="modelNumber"
//                                         type="text"
//                                         inputLabel="Model Number"
//                                         placeholder="MODEL-X1"
//                                         register={register('modelNumber')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="serialNumber"
//                                         type="text"
//                                         inputLabel="Serial Number"
//                                         placeholder="SERIAL-001"
//                                         register={register('serialNumber')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="capacity"
//                                         type="text"
//                                         inputLabel="Capacity"
//                                         placeholder="500ml"
//                                         register={register('capacity')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="material"
//                                         type="text"
//                                         inputLabel="Material"
//                                         placeholder="Cotton, Plastic"
//                                         register={register('material')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="flavor"
//                                         type="text"
//                                         inputLabel="Flavor"
//                                         placeholder="Strawberry"
//                                         register={register('flavor')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="scent"
//                                         type="text"
//                                         inputLabel="Scent"
//                                         placeholder="Fresh"
//                                         register={register('scent')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="packOf"
//                                         type="number"
//                                         inputLabel="Pack Of"
//                                         placeholder="1"
//                                         register={register('packOf', {
//                                             min: { value: 1, message: 'Must be at least 1' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />

//                                     <OInputField
//                                         name="unitCount"
//                                         type="number"
//                                         inputLabel="Unit Count"
//                                         placeholder="1"
//                                         register={register('unitCount', {
//                                             min: { value: 1, message: 'Must be at least 1' },
//                                             setValueAs: (value) => value === "" ? "" : parseFloat(value)
//                                         })}
//                                         errors={errors}
//                                         onInput={handleNumberInput}
//                                         onKeyDown={preventNegative}
//                                     />

//                                     <OInputField
//                                         name="unitName"
//                                         type="text"
//                                         inputLabel="Unit Name"
//                                         placeholder="piece"
//                                         register={register('unitName')}
//                                         errors={errors}
//                                     />
//                                 </div>

//                                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//                                     <OInputField
//                                         name="fragile"
//                                         type="checkbox"
//                                         inputLabel="Fragile Item"
//                                         register={register('fragile')}
//                                         errors={errors}
//                                     />

//                                     <OInputField
//                                         name="temperatureControlled"
//                                         type="checkbox"
//                                         inputLabel="Temperature Controlled"
//                                         register={register('temperatureControlled')}
//                                         errors={errors}
//                                     />
//                                 </div>
//                             </div>
//                         )}

//                         {/* Action Buttons */}
//                         <div className="flex justify-between items-center pt-8 border-t border-gray-200">
//                             <button
//                                 type="button"
//                                 onClick={handleBack}
//                                 className="group flex items-center space-x-3 px-8 py-4 text-gray-600 hover:text-gray-900 transition-all duration-200 rounded-2xl hover:bg-white hover:shadow-lg border-2 border-gray-200 hover:border-gray-300"
//                             >
//                                 <svg
//                                     className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-200"
//                                     fill="none"
//                                     stroke="currentColor"
//                                     viewBox="0 0 24 24"
//                                 >
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//                                 </svg>
//                                 <span className="font-semibold">Go Back</span>
//                             </button>

//                             <div className="flex space-x-4">
//                                 <button
//                                     type="button"
//                                     onClick={() => reset()}
//                                     className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 hover:border-gray-400 hover:shadow-lg transition-all duration-200 transform hover:scale-105"
//                                 >
//                                     Reset Form
//                                 </button>

//                                 <button
//                                     type="submit"
//                                     disabled={mutation.isLoading}
//                                     className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 hover:shadow-2xl"
//                                 >
//                                     {mutation.isLoading ? (
//                                         <span className="flex items-center space-x-2">
//                                             <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                                             </svg>
//                                             <span>Creating Variant...</span>
//                                         </span>
//                                     ) : (
//                                         <span className="flex items-center space-x-2">
//                                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                             </svg>
//                                             <span>Create Variant</span>
//                                         </span>
//                                     )}
//                                 </button>
//                             </div>
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </FormProvider>
//     );
// }


import { Controller, useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import OInputField from 'components/reusable/OInputField';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiPost, apiGet } from 'utils/apiFetch';
import apiPath from 'utils/apiPath';
import ProductAttributesSection from './ProductAttributesSection';
import { useQuery } from '@tanstack/react-query';
import { FormProvider } from 'react-hook-form';
import ProductMediaUpload from './ProductMediaUpload';
import countryList from 'react-select-country-list';
import { useMemo } from 'react';
import Select from 'react-select';
import ODateInput from '../useablecomponents/OdateInput.js';
import useToastContext from 'hooks/useToastContext';
import { localStorageUtils } from "../../utils/localstorage";

// API function to create variant
const createVariant = async (formData) => {
    const response = await apiPost(apiPath.addvarient, formData);
    return response.data;
};

export default function ProductVariantForm({ onSuccess, onBack }) {
    const notification = useToastContext();
    const queryClient = useQueryClient();
    const { id: productId } = useParams();
    const [showAdvanced, setShowAdvanced] = useState(true);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [selectedColor, setSelectedColor] = useState('#000000');
    const countries = useMemo(() => countryList().getData(), []);
    const navigate = useNavigate();

    // Load saved form data from localStorage
    const savedFormData = localStorageUtils.getItem(`productVariantForm_${productId}`);

    const { data: productData } = useQuery({
        queryKey: ["products"],
        queryFn: () => apiGet(`${apiPath.getParticularProduct}/${productId}`),
    });

    const catId = productData?.data?.results?.categoryId;

    const methods = useForm({
        defaultValues: savedFormData || {
            productId,
            isReturnable: true,
            isReplaceable: true,
            returnWindow: 7,
            procurementSLA: 1,
            gstPercent: 12,
            packOf: 1,
            unitCount: 1,
            unitName: 'piece',
            fragile: false,
            temperatureControlled: false,
            countryOfOrigin: '',
            dimensions: {
                length: 0,
                width: 0,
                height: 0
            },
            packageDimensions: {
                length: 0,
                width: 0,
                height: 0
            }
        }
    });

    const {
        register,
        handleSubmit,
        formState: { errors, isDirty },
        watch,
        setValue,
        reset,
        trigger,
        control
    } = methods;

    // Save form data to localStorage whenever it changes
    useEffect(() => {
        const subscription = watch((value) => {
            if (isDirty) {
                localStorageUtils.setItem(`productVariantForm_${productId}`, value);
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, isDirty, productId]);
    useEffect(() => {
        register("attributes", {
            validate: (value) =>
                value && value.length > 0 || "At least one attribute is required"
        });
    }, [register]);

    // React Query mutation
    const mutation = useMutation({
        mutationFn: createVariant,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['variants'] });
            onSuccess?.(data);
            notification.success(data?.message);
            // Clear saved form data on success
            localStorageUtils.removeItem(`productVariantForm_${productId}`);
            reset();
            navigate("/product-manager");
        },
        onError: (error) => {
            notification.error(error?.response?.data?.message);
            console.error('Error creating variant:', error);
        }
    });
    useEffect(() => {
        register("images", {
            validate: value =>
                value && value.length > 0 || "At least one image is required"
        });
    }, [register]);

    const onSubmit = (data) => {
        const formData = new FormData();
        console.log("Form data:", data);

        // Validate required image
        if (!data.images || data.images.length === 0) {
            notification.error('At least one image is required');
            return;
        }

        const appendToFormData = (key, value) => {
            // Handle File arrays
            if (Array.isArray(value) && value[0] instanceof File) {
                value.forEach((file, index) => {
                    formData.append(`${key}`, file);
                });
                return;
            }

            // Handle single File
            if (value instanceof File) {
                formData.append(key, value);
                return;
            }

            // Handle arrays (non-file)
            if (Array.isArray(value)) {
                formData.append(key, JSON.stringify(value));
                return;
            }

            // Handle objects
            if (typeof value === 'object' && value !== null) {
                formData.append(key, JSON.stringify(value));
                return;
            }

            // Handle primitive values
            formData.append(key, value === null || value === undefined ? '' : value.toString());
        };

        // Append all data to FormData
        Object.keys(data).forEach(key => {
            appendToFormData(key, data[key]);
        });

        // Add productId if not already in data
        if (!data.productId && productId) {
            formData.append('productId', productId);
        }

        // Debug: Log FormData contents
        console.log('FormData entries:');
        for (let [key, value] of formData.entries()) {
            if (value instanceof File) {
                console.log(key, `File: ${value.name} (${value.type}, ${value.size} bytes)`);
            } else {
                console.log(key, value);
            }
        }

        mutation.mutate(formData);
    };

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            navigate(-1);
        }
    };

    // Watch form fields for calculations
    const price = watch('price');
    const mrp = watch('mrp');
    const discountPercent = watch('discountPercent');

    // Auto-calculate selling price when MRP and discount are entered
    useEffect(() => {
        if (mrp && discountPercent) {
            const discount = (mrp * discountPercent) / 100;
            const sellingPrice = Math.max(0, mrp - discount);
            setValue('price', Math.round(sellingPrice * 100) / 100);
            trigger('price');
        }
    }, [mrp, discountPercent, setValue, trigger]);

    // Auto-calculate discount percentage when MRP and price are entered
    useEffect(() => {
        if (mrp && price && mrp > 0) {
            const calculatedDiscount = ((mrp - price) / mrp) * 100;
            if (calculatedDiscount >= 0 && calculatedDiscount <= 100) {
                setValue('discountPercent', Math.round(calculatedDiscount * 100) / 100);
            }
        }
    }, [price, mrp, setValue]);

    // Handle color selection
    const handleColorSelect = (color) => {
        setSelectedColor(color);
        setValue('colorHexCode', color);
        setShowColorPicker(false);
    };

    // Enhanced number input validation
    const handleNumberInput = (e, maxDigits = 7) => {
        let value = e.target.value;

        // Remove negative signs
        if (value < 0) {
            value = 0;
            e.target.value = 0;
        }

        // Limit to max digits for integer parts
        if (maxDigits) {
            const parts = value.toString().split('.');
            if (parts[0].length > maxDigits) {
                parts[0] = parts[0].substring(0, maxDigits);
                value = parts.join('.');
                e.target.value = value;
            }
        }
    };

    // Enhanced prevent negative and limit digits
    const preventNegativeAndLimit = (e, maxDigits = 7) => {
        const key = e.key;

        // Prevent negative, 'e', 'E'
        if (key === '-' || key === 'e' || key === 'E') {
            e.preventDefault();
        }

        // Allow only one decimal point
        if (key === '.' && e.target.value.includes('.')) {
            e.preventDefault();
        }

        // Limit total digits for integer part
        if (maxDigits && /^\d$/.test(key)) {
            const currentValue = e.target.value;
            const cursorPosition = e.target.selectionStart;
            const newValue = currentValue.substring(0, cursorPosition) + key + currentValue.substring(cursorPosition);
            const integerPart = newValue.split('.')[0];

            if (integerPart.length > maxDigits) {
                e.preventDefault();
            }
        }
    };

    // Custom validation for specific fields
    const getValidationRules = (fieldName, type = 'text') => {
        const baseRules = {
            required: false
        };

        switch (fieldName) {
            case 'sku':
                baseRules.required = 'SKU is required';

                baseRules.pattern = {
                    value: /^[A-Za-z0-9-]+$/,
                    message: 'SKU can only contain letters, numbers, and hyphens'
                };
                baseRules.onChange = (e) => {
                    e.target.value = e.target.value.toUpperCase();
                };
                baseRules.pattern = {
                    value: /^[A-Z0-9-]+$/,   // ⬅ Prevent special characters
                    message: 'Seller SKU can only contain letters, numbers, and hyphens'
                };
                break;

            case 'mrp':
                baseRules.required = 'MRP is required';
                baseRules.min = { value: 0, message: 'MRP cannot be negative' };
                baseRules.validate = {
                    maxDigits: value => {
                        if (value && value.toString().split('.')[0].length > 7) {
                            return 'MRP cannot exceed 7 digits';
                        }
                        return true;
                    }
                };
                baseRules.setValueAs = (value) => value === "" ? "" : parseFloat(value);
                break;

            case 'price':
                baseRules.required = 'Price is required';
                baseRules.min = { value: 0, message: 'Price cannot be negative' };
                baseRules.validate = {
                    notNegative: value => parseFloat(value) >= 0 || 'Price cannot be negative',
                    notExceedMRP: value => {
                        const priceVal = parseFloat(value);
                        const mrpVal = parseFloat(watch('mrp'));
                        return !mrpVal || priceVal <= mrpVal || 'Price cannot exceed MRP';
                    },
                    validNumber: value => !isNaN(parseFloat(value)) || 'Please enter a valid number',
                    maxDigits: value => {
                        if (value && value.toString().split('.')[0].length > 7) {
                            return 'Price cannot exceed 7 digits';
                        }
                        return true;
                    }
                };
                baseRules.setValueAs = (value) => value === "" ? "" : parseFloat(value);
                break;

            // case 'stock':
            // case 'maxOrderQty':
            // case 'procurementSLA':
            // case 'returnWindow':
            //     baseRules.min = { value: 1, message: `Must be at least 1` };
            //     baseRules.validate = {
            //         maxDigits: value => {
            //             if (value && value.toString().length > 7) {
            //                 return 'Cannot exceed 7 digits';
            //             }
            //             return true;
            //         }
            //     };
            //     baseRules.setValueAs = (value) => value === "" ? "" : parseInt(value);
            //     break;

            case 'weight':
            case 'packageWeight':
                baseRules.required = 'weight is required';
                baseRules.min = { value: 0, message: 'Cannot be negative' };
                baseRules.validate = {
                    maxDigits: value => {
                        if (value && value.toString().split('.')[0].length > 7) {
                            return 'Cannot exceed 7 digits';
                        }

                        return true;
                    }
                };
                baseRules.setValueAs = (value) => value === "" ? "" : parseFloat(value);
                break;

            case 'discountPercent':
                baseRules.min = { value: 0, message: 'Discount cannot be negative' };
                baseRules.max = { value: 100, message: 'Discount cannot exceed 100%' };
                baseRules.setValueAs = (value) => value === "" ? "" : parseFloat(value);
                break;

            default:
                if (type === 'number') {
                    baseRules.min = { value: 0, message: 'Cannot be negative' };
                    baseRules.validate = {
                        maxDigits: value => {
                            if (value && value.toString().split('.')[0].length > 7) {
                                return 'Cannot exceed 7 digits';
                            }
                            return true;
                        }
                    };
                    baseRules.setValueAs = (value) => value === "" ? "" : parseFloat(value);
                }
                break;
        }

        return baseRules;
    };

    // Clear saved form data
    const handleReset = () => {
        localStorageUtils.removeItem(`productVariantForm_${productId}`);
        reset();
    };

    return (
        <FormProvider {...methods}>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
                <div className="max-w-6xl mx-auto px-4">
                    {/* Header with Back Button */}
                    <div className="flex items-center justify-between mb-8">
                        <button
                            onClick={handleBack}
                            className="group flex items-center space-x-2 px-4 py-3 text-gray-600 hover:text-gray-900 transition-all duration-200 rounded-lg hover:bg-white hover:shadow-md border border-transparent hover:border-gray-200"
                        >
                            <svg
                                className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-200"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span className="font-medium">Back</span>
                        </button>

                        <div className="text-center flex-1">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Add Product Variant
                            </h1>
                            <p className="text-gray-600">Product ID: {productId}</p>
                            {savedFormData && (
                                <p className="text-green-600 text-sm mt-1">
                                    📋 Draft restored from previous session
                                </p>
                            )}
                        </div>

                        <div className="w-24"></div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        {/* Basic Information Card */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
                            <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                                    <span className="text-blue-600 text-lg">📦</span>
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Basic Information</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <OInputField
                                    name="sku"
                                    type="text"
                                    inputLabel="SKU"
                                    maxLength={15}
                                    placeholder="VARIANT-SKU-001"
                                    register={register('sku', getValidationRules('sku'))}
                                    errors={errors}
                                    labelType={true}

                                />

                                <OInputField
                                    name="sellerSKU"
                                    type="text"
                                    maxLength={15}
                                    inputLabel="Seller SKU"
                                    placeholder="SELLER-SKU-001"
                                    register={register('sellerSKU', {
                                        onChange: (e) => {
                                            let value = e.target.value.toUpperCase();

                                            // Remove special characters: allow only A–Z, 0–9, hyphen
                                            value = value.replace(/[^A-Z0-9-]/g, '');

                                            // Assign cleaned value back
                                            e.target.value = value;
                                        }
                                    })}
                                    errors={errors}
                                />


                                <OInputField
                                    name="barcode"
                                    type="text"
                                    inputLabel="Barcode"
                                    placeholder="123456789012"
                                    register={register('barcode', {
                                        onChange: (e) => {
                                            // Keep only numbers
                                            e.target.value = e.target.value.replace(/[^0-9]/g, '');
                                        }
                                    })}
                                    errors={errors}
                                />


                                <OInputField
                                    name="skuType"
                                    type="select"
                                    inputLabel="SKU Type"
                                    selectOptions={['seller', 'system']}
                                    register={register('skuType', { required: 'SKU Type is required' })}
                                    errors={errors}
                                />

                                <ProductMediaUpload
                                    register={register}
                                    errors={errors}
                                    setValue={setValue}
                                    watch={watch}
                                />

                                {/* Color Picker */}
                                <div className="relative">
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Color
                                    </label>
                                    <div className="flex space-x-2">
                                        <input
                                            type="text"
                                            className="border border-gray-300 rounded-lg p-2.5 text-sm w-full"
                                            placeholder="#000000"
                                            value={selectedColor}
                                            onChange={(e) => {
                                                setSelectedColor(e.target.value);
                                                setValue('colorHexCode', e.target.value);
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowColorPicker(!showColorPicker)}
                                            className="px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors"
                                            style={{ backgroundColor: selectedColor, minWidth: '60px' }}
                                        >
                                            <span className="text-white mix-blend-difference">Pick</span>
                                        </button>
                                    </div>

                                    {showColorPicker && (
                                        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-xl z-10 p-4 grid grid-cols-8 gap-2 w-64">
                                            {[
                                                '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#00FFFF', '#FF00FF', '#FFFFFF',
                                                '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
                                                '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2', '#F9E79F'
                                            ].map((color) => (
                                                <button
                                                    key={color}
                                                    type="button"
                                                    className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                                                    style={{ backgroundColor: color }}
                                                    onClick={() => handleColorSelect(color)}
                                                    title={color}
                                                />
                                            ))}
                                        </div>
                                    )}
                                    <input type="hidden" {...register('colorHexCode')} />
                                </div>
                            </div>
                        </div>

                        {/* Pricing & Stock Card */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
                            <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                                    <span className="text-green-600 text-lg">💰</span>
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Pricing & Stock</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <OInputField
                                    name="mrp"
                                    type="number"
                                    inputLabel="MRP (₹)"
                                    placeholder="999.99"
                                    register={register('mrp', getValidationRules('mrp', 'number'))}
                                    errors={errors}
                                    labelType={true}
                                    onInput={(e) => handleNumberInput(e, 7)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    step="0.01"
                                />

                                <OInputField
                                    name="discountPercent"
                                    type="number"
                                    inputLabel="Discount %"
                                    placeholder="20"
                                    register={register('discountPercent', getValidationRules('discountPercent', 'number'))}
                                    errors={errors}
                                    onInput={(e) => handleNumberInput(e, 3)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 3)}
                                />

                                <OInputField
                                    name="price"
                                    type="number"
                                    inputLabel="Selling Price (₹)"
                                    placeholder="799.99"
                                    register={register('price', getValidationRules('price', 'number'))}
                                    errors={errors}
                                    labelType={true}
                                    onInput={(e) => handleNumberInput(e, 7)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    step="0.01"
                                />

                                <OInputField
                                    name="maxOrderQty"
                                    type="number"
                                    inputLabel="Max Order Quantity"
                                    placeholder="10"
                                    register={register('maxOrderQty', getValidationRules('maxOrderQty', 'number'))}
                                    errors={errors}
                                    onInput={(e) => handleNumberInput(e, 7)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                />

                                {/* <OInputField
                                    name="stock"
                                    type="number"
                                    inputLabel="Stock"
                                    placeholder="100"
                                    register={register('stock', getValidationRules('stock', 'number'))}
                                    errors={errors}
                                    onInput={(e) => handleNumberInput(e, 7)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                /> */}

                                <OInputField
                                    name="procurementSLA"
                                    type="number"
                                    inputLabel="Procurement SLA (Days)"
                                    placeholder="1"
                                    register={register('procurementSLA', getValidationRules('procurementSLA', 'number'))}
                                    errors={errors}
                                    onInput={(e) => handleNumberInput(e, 3)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 3)}
                                />

                                <OInputField
                                    name="returnWindow"
                                    type="number"
                                    inputLabel="Return Window (Days)"
                                    placeholder="7"
                                    register={register('returnWindow', getValidationRules('returnWindow', 'number'))}
                                    errors={errors}
                                    onInput={(e) => handleNumberInput(e, 3)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 3)}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                                <OInputField
                                    name="isReturnable"
                                    type="checkbox"
                                    inputLabel="Returnable"
                                    register={register('isReturnable')}
                                    errors={errors}
                                />

                                <OInputField
                                    name="isReplaceable"
                                    type="checkbox"
                                    inputLabel="Replaceable"
                                    register={register('isReplaceable')}
                                    errors={errors}
                                />
                            </div>
                        </div>

                        {/* Physical Attributes Card */}
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
                            <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                                    <span className="text-purple-600 text-lg">⚖️</span>
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Physical Attributes</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <OInputField
                                    name="weight"
                                    type="number"
                                    inputLabel="Weight (g)"
                                    placeholder="250"
                                    register={register('weight', getValidationRules('weight', 'number'))}
                                    errors={errors}
                                    onInput={(e) => handleNumberInput(e, 7)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                />

                                <OInputField
                                    name="packageWeight"
                                    type="number"
                                    inputLabel="Package Weight (g)"
                                    placeholder="300"
                                    register={register('packageWeight', getValidationRules('packageWeight', 'number'))}
                                    errors={errors}
                                    onInput={(e) => handleNumberInput(e, 7)}
                                    onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                />
                            </div>

                            {/* Dimensions */}
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold text-gray-700 mb-4">Product Dimensions (cm)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <OInputField
                                        name="dimensions.length"
                                        type="number"
                                        inputLabel="Length"
                                        placeholder="10"
                                        register={register('dimensions.length', getValidationRules('dimensions.length', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 7)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    />

                                    <OInputField
                                        name="dimensions.width"
                                        type="number"
                                        inputLabel="Width"
                                        placeholder="5"
                                        register={register('dimensions.width', getValidationRules('dimensions.width', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 7)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    />

                                    <OInputField
                                        name="dimensions.height"
                                        type="number"
                                        inputLabel="Height"
                                        placeholder="2"
                                        register={register('dimensions.height', getValidationRules('dimensions.height', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 7)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    />
                                </div>
                            </div>

                            {/* Package Dimensions */}
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold text-gray-700 mb-4">Package Dimensions (cm)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <OInputField
                                        name="packageDimensions.length"
                                        type="number"
                                        inputLabel="Length"
                                        placeholder="12"
                                        register={register('packageDimensions.length', getValidationRules('packageDimensions.length', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 7)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    />

                                    <OInputField
                                        name="packageDimensions.width"
                                        type="number"
                                        inputLabel="Width"
                                        placeholder="6"
                                        register={register('packageDimensions.width', getValidationRules('packageDimensions.width', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 7)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    />

                                    <OInputField
                                        name="packageDimensions.height"
                                        type="number"
                                        inputLabel="Height"
                                        placeholder="3"
                                        register={register('packageDimensions.height', getValidationRules('packageDimensions.height', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 7)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 7)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Product Attributes Section */}
                        {catId && <ProductAttributesSection categoryId={catId} />}
                        {errors?.attributes && (
                            <p className="text-red-500 text-sm mt-2">
                                {errors.attributes.message}
                            </p>
                        )}


                        {/* Advanced Options Toggle */}
                        <div className="text-center">
                            <button
                                type="button"
                                onClick={() => setShowAdvanced(!showAdvanced)}
                                className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-dashed border-gray-300 rounded-2xl text-gray-600 font-medium bg-white hover:bg-gray-50 hover:border-gray-400 hover:text-gray-800 transition-all duration-300 transform hover:scale-105"
                            >
                                <span>{showAdvanced ? '▲' : '▼'}</span>
                                <span>{showAdvanced ? 'Hide Advanced Options' : 'Show Advanced Options'}</span>
                            </button>
                        </div>

                        {/* Advanced Options */}
                        {showAdvanced && (
                            <div className="bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300">
                                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                                        <span className="text-orange-600 text-lg">🔧</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-800">Advanced Options</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {/* Country of Origin */}
                                    <div>
                                        <label className="text-sm font-medium text-gray-700">
                                            Country of Origin
                                        </label>
                                        <Controller
                                            name="countryOfOrigin"
                                            control={control}
                                            render={({ field }) => (
                                                <Select
                                                    options={countries}
                                                    value={countries.find(option => option.label === field.value) || null}
                                                    onChange={(selected) => field.onChange(selected?.label || '')}
                                                    onBlur={field.onBlur}
                                                    placeholder="Select country"
                                                    className="mt-1"
                                                    styles={{
                                                        control: (base) => ({
                                                            ...base,
                                                            borderRadius: "8px",
                                                            padding: "2px",
                                                            borderColor: errors.countryOfOrigin ? "#EF4444" : "#d1d5db",
                                                            boxShadow: "none",
                                                            "&:hover": { borderColor: "#9ca3af" },
                                                        }),
                                                    }}
                                                />
                                            )}
                                        />
                                        <p className="text-xs text-red-500">
                                            {errors.countryOfOrigin?.message}
                                        </p>
                                    </div>

                                    <OInputField
                                        name="hsnCode"
                                        type="text"
                                        inputLabel="HSN Code"
                                        placeholder="1234"
                                        register={register('hsnCode', {
                                            required: "hsn code is required"
                                        })}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="gstPercent"
                                        type="number"
                                        inputLabel="GST %"
                                        placeholder="12"
                                        register={register('gstPercent', getValidationRules('gstPercent', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 3)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 3)}
                                    />

                                    <ODateInput
                                        name="expiryDate"
                                        inputLabel="Expiry Date"
                                        register={register('expiryDate')}
                                        errors={errors}
                                    />

                                    <ODateInput
                                        name="manufacturedDate"
                                        inputLabel="Manufactured Date"
                                        register={register('manufacturedDate')}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="batchNumber"
                                        type="text"
                                        inputLabel="Batch Number"
                                        placeholder="BATCH-2024"
                                        register={register('batchNumber', {
                                            onChange: (e) => {
                                                // Keep only numbers
                                                let value = e.target.value.toUpperCase();

                                                // Remove special characters: allow only A–Z, 0–9, hyphen
                                                value = value.replace(/[^A-Z0-9-]/g, '');

                                                // Assign cleaned value back
                                                e.target.value = value;
                                            }
                                        })}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="modelNumber"
                                        type="text"
                                        inputLabel="Model Number"
                                        placeholder="MODEL-X1"
                                        register={register('modelNumber', {
                                            onChange: (e) => {
                                                // Keep only numbers
                                                let value = e.target.value.toUpperCase();

                                                // Remove special characters: allow only A–Z, 0–9, hyphen
                                                value = value.replace(/[^A-Z0-9-]/g, '');

                                                // Assign cleaned value back
                                                e.target.value = value;
                                            }
                                        })}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="serialNumber"
                                        type="text"
                                        inputLabel="Serial Number"
                                        placeholder="SERIAL-001"
                                        register={register('serialNumber', {
                                            onChange: (e) => {
                                                // Keep only numbers
                                                let value = e.target.value.toUpperCase();

                                                // Remove special characters: allow only A–Z, 0–9, hyphen
                                                value = value.replace(/[^A-Z0-9-]/g, '');

                                                // Assign cleaned value back
                                                e.target.value = value;
                                            }
                                        })}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="capacity"
                                        type="text"
                                        inputLabel="Capacity"
                                        placeholder="500ml"
                                        register={register('capacity')}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="material"
                                        type="text"
                                        inputLabel="Material"
                                        placeholder="Cotton, Plastic"
                                        register={register('material')}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="flavor"
                                        type="text"
                                        inputLabel="Flavor"
                                        placeholder="Strawberry"
                                        register={register('flavor')}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="scent"
                                        type="text"
                                        inputLabel="Scent"
                                        placeholder="Fresh"
                                        register={register('scent')}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="packOf"
                                        type="number"
                                        inputLabel="Pack Of"
                                        placeholder="1"
                                        register={register('packOf', getValidationRules('packOf', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 3)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 3)}
                                    />

                                    <OInputField
                                        name="unitCount"
                                        type="number"
                                        inputLabel="Unit Count"
                                        placeholder="1"
                                        register={register('unitCount', getValidationRules('unitCount', 'number'))}
                                        errors={errors}
                                        onInput={(e) => handleNumberInput(e, 3)}
                                        onKeyDown={(e) => preventNegativeAndLimit(e, 3)}
                                    />

                                    <OInputField
                                        name="unitName"
                                        type="text"
                                        inputLabel="Unit Name"
                                        placeholder="piece"
                                        register={register('unitName')}
                                        errors={errors}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                                    <OInputField
                                        name="fragile"
                                        type="checkbox"
                                        inputLabel="Fragile Item"
                                        register={register('fragile')}
                                        errors={errors}
                                    />

                                    <OInputField
                                        name="temperatureControlled"
                                        type="checkbox"
                                        inputLabel="Temperature Controlled"
                                        register={register('temperatureControlled')}
                                        errors={errors}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex justify-between items-center pt-8 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={handleBack}
                                className="group flex items-center space-x-3 px-8 py-4 text-gray-600 hover:text-gray-900 transition-all duration-200 rounded-2xl hover:bg-white hover:shadow-lg border-2 border-gray-200 hover:border-gray-300"
                            >
                                <svg
                                    className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-200"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                <span className="font-semibold">Go Back</span>
                            </button>

                            <div className="flex space-x-4">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 hover:border-gray-400 hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                                >
                                    Reset Form
                                </button>

                                <button
                                    type="submit"
                                    disabled={mutation.isLoading}
                                    className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 hover:shadow-2xl"
                                >
                                    {mutation.isLoading ? (
                                        <span className="flex items-center space-x-2">
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span>Creating Variant...</span>
                                        </span>
                                    ) : (
                                        <span className="flex items-center space-x-2">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>Create Variant</span>
                                        </span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </FormProvider>
    );
}