// import React, { useEffect, useState } from "react";
// import { apiGet } from "../../utils/apiFetch";
// import apiPath from "../../utils/apiPath";
// import { useTranslation } from "react-i18next";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import helpers from "utils/helpers";
// import { FaCircleArrowLeft } from "react-icons/fa6";
// import OInputField from "components/reusable/OInputField";
// import ErrorMessage from "components/ErrorMessage";
// import { iconMapping } from "utils/constants";
// import OImage from "components/reusable/OImage";
// import imageDefault from "../../assets/images/No-image-found.jpg";

// function ViewOrders() {
//   const { t } = useTranslation();
//   const router = useNavigate();
//   const { state } = useLocation();
//   const [selectedOrder, setSelectedOrder] = useState({});
//   const [tab, setTab] = useState("view");

//   useEffect(() => {
//     if (!state) {
//       router("/order-manager");
//     } else {
//       setSelectedOrder(state);
//     }
//   }, [state]);

//   const getUserDetails = async () => {
//     try {
//       const res = await apiGet(`${apiPath.delveryManDetails}/${state}`,);
//       if (res?.data?.success) {
//         setSelectedOrder(res?.data.results);
//       }
//     } catch (error) { }
//   };

//   const pic = selectedOrder?.restaurantLogo ?? imageDefault;

//   return (
//     <>

//       <div className="bg-bg  bg-bg  min-h-screen px-4 py-6">
//         {/* 🔙 Back Button */}
//         <div className="flex mb-6">
//           <Link aria-current="page" className="" to={-1}>
//             <FaCircleArrowLeft color="white" size={27} />
//           </Link>
//         </div>

//         <header className="border-b py-2 px-4 bg-gray-100 rounded-t-md   p-6">
//           <div className="font-semibold text-text ">Order Details</div>
//         </header>

//         {/* 🛍️ Restaurant Logo */}
//         <div className="flex justify-center mb-3 p-6">
//           <div className="relative w-24 h-24 mb-4 sm:mb-0">
//             <OImage
//               src={pic}
//               fallbackUrl="/images/restaurant-placeholder.png"
//               className="w-full h-full border rounded-full object-cover"
//               alt="restaurant_logo"
//             />
//           </div>
//         </div>

//         {/* 🧾 Order Summary */}
//         <div className="flex flex-grow justify-center border border-1 border-[#E1DEDE] rounded-md p-4">
//           <div className="w-full md:w-1/3 px-2 mb-4 md:mb-0">
//             <ReusableInputField label="Order ID" id="orderId" value={selectedOrder?.orderId} readOnly />
//           </div>
//           <div className="w-full md:w-1/3 px-2 mb-4 md:mb-0">
//             <ReusableInputField label="Total Price" id="totalPrice" value={`₹${selectedOrder?.totalPrice}`} readOnly />
//           </div>
//           <div className="w-full md:w-1/3 px-2 mb-4 md:mb-0">
//             <ReusableInputField label="Final Price" id="finalPrice" value={`₹${selectedOrder?.finalPrice}`} readOnly />
//           </div>
//         </div>

//         {/* 🍽️ Restaurant Info */}
//         <div className="p-4 rounded-md">
//           <div className="flex gap-4 flex-nowrap overflow-x-auto">
//             <ReusableInputField
//               label="Restaurant Name"
//               id="restaurantName"
//               value={selectedOrder?.restaurantName}
//               readOnly
//             />
//             <ReusableInputField
//               label="Restaurant Address"
//               id="restaurantAddress"
//               value={selectedOrder?.restaurantAddress}
//               readOnly
//             />
//           </div>
//         </div>

//         {/* 👤 User Info */}
//         <div className="p-4 rounded-md">
//           <div className="flex gap-4 flex-nowrap overflow-x-auto">
//             <ReusableInputField label="User Name" id="userName" value={selectedOrder?.userName} readOnly />
//             <ReusableInputField label="User Email" id="userEmail" value={selectedOrder?.userEmail} readOnly />
//             <ReusableInputField
//               label="User Mobile"
//               id="userMobile"
//               value={`${selectedOrder?.userCountryCode} ${selectedOrder?.userMobile}`}
//               readOnly
//             />
//           </div>
//         </div>

//         {/* 🏠 Delivery Address */}
//         {/* 🏠 Delivery Address */}
//         <div className="p-4 rounded-md">
//           <div className="flex gap-4 flex-nowrap overflow-x-auto">
//             <ReusableInputField
//               label="Address Type"
//               id="addressType"
//               value={selectedOrder?.userAddress?.addressType}
//               readOnly
//             />
//             <ReusableInputField
//               label="Complete Address"
//               id="completeAddress"
//               value={selectedOrder?.userAddress?.completeAddress}
//               readOnly
//             />
//             <ReusableInputField
//               label="Area"
//               id="area"
//               value={selectedOrder?.userAddress?.area}
//               readOnly
//             />
//           </div>
//         </div>

//         <div className="p-4 rounded-md">
//           <div className="flex gap-4 flex-nowrap overflow-x-auto">
//             <ReusableInputField
//               label="Zip Code"
//               id="zipCode"
//               value={selectedOrder?.userAddress?.zipCode}
//               readOnly
//             />
//             <ReusableInputField
//               label="How To Reach"
//               id="howToReach"
//               value={selectedOrder?.userAddress?.howToReach}
//               readOnly
//             />
//             <ReusableInputField
//               label="Floor"
//               id="floor"
//               value={selectedOrder?.userAddress?.floor}
//               readOnly
//             />
//           </div>
//         </div>


//         <div className="p-4 rounded-md">
//           <div className="flex gap-4 flex-nowrap overflow-x-auto">
//             <ReusableInputField
//               label="Zip Code"
//               id="zipCode"
//               value={selectedOrder?.userAddress?.zipCode}
//               readOnly
//             />
//             <ReusableInputField
//               label="How To Reach"
//               id="howToReach"
//               value={selectedOrder?.userAddress?.howToReach}
//               readOnly
//             />
//             <ReusableInputField
//               label="Floor"
//               id="floor"
//               value={selectedOrder?.userAddress?.floor}
//               readOnly
//             />
//           </div>
//         </div>


//         {/* 🍔 Ordered Dishes */}
//         <div className="p-4 rounded-md text-gray-50">
//           <div className="font-semibold mb-2">Ordered Items</div>
//           <table className="w-full text-xs border">
//             <thead className="bg-gray-100 text-gray800  ">
//               <tr>
//                 <th className="px-3 py-2 text-left">#</th>
//                 <th className="px-3 py-2 text-left">Dish Name</th>
//                 <th className="px-3 py-2 text-left">Price (₹)</th>
//                 <th className="px-3 py-2 text-left">Quantity</th>
//               </tr>
//             </thead>
//             <tbody>
//               {selectedOrder?.dishes?.map((dish, i) => (
//                 <tr key={i} className="border-t  ">
//                   <td className="px-3 py-2">{i + 1}</td>
//                   <td className="px-3 py-2">{dish.name}</td>
//                   <td className="px-3 py-2">{dish.price}</td>
//                   <td className="px-3 py-2">{dish.quantity}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* 📅 Created Date */}
//         <div className="p-4 rounded-md">
//           <ReusableInputField
//             label="Created At"
//             id="createdAt"
//             value={helpers?.getDateAndTime(selectedOrder?.createdAt)}
//             readOnly
//           />
//         </div>
//       </div>
//     </>
//   );
// }

// export default ViewOrders;

// const ReusableInputField = ({
//   label,
//   id,
//   value,
//   register,
//   errors,
//   validationRules,
//   manager,
//   type,
//   maxLength,
//   labelType,
//   inputIcon,
//   readOnly = false
// }) => (
//   <div className="relative z-0 mb-6 w-full group">
//     <OInputField
//       type={type || "text"}
//       wrapperClassName="relative z-0 w-full group"
//       maxLength={maxLength}
//       labelType={labelType}
//       disable={readOnly || manager?.add === false}
//       inputLabel={<>{label}</>}
//       id={id}
//       value={value || ""}
//       register={register ? register(id, validationRules) : undefined}
//       placeholder=" "
//     />
//     {inputIcon && <span className="right-[80px] top-[32px] block absolute">{iconMapping[id]}</span>}
//     {errors && <ErrorMessage message={errors?.[id]?.message} />}
//   </div>
// );
import React from 'react'

export default function ViewOrders() {
  return (
    <div>ViewOrders</div>
  )
}
