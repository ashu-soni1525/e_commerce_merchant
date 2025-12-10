// import React, { useContext, useState } from "react";
// import { apiPut } from "../../utils/apiFetch";
// import apiPath from "utils/apiPath";
// import useToastContext from "hooks/useToastContext";
// import { AiFillEdit, AiFillEye } from "react-icons/ai";
// import { useTranslation } from "react-i18next";
// import AuthContext from "context/AuthContext";
// import { isEmpty } from "lodash";
// import helpers from "../../utils/helpers";
// import OTableHead from "components/reusable/OTableHead";
// import { useNavigate } from "react-router-dom";
// import { v4 as uuidv4 } from 'uuid';

// const OrderTable = ({ country: orders, allSubAdmin, page, sort, setSort, manager, setSelectedItem, selectedItem }) => {
//   const { t } = useTranslation();
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const handleViewOrder = (item) => {
//     navigate("/order-manager/view", {
//       state: item,
//     });
//   }

//   return (
//     <div className="p-3">
//       <div className="overflow-x-auto rounded-lg border relative">
//         <table className="dark:text-gray400  w-full text-xs text-left text-[#A5A5A5]">
//           <thead className="text-xs text-gray900 border border-[#E1E6EE] bg-bg  dark:text-gray400 ">
//             <tr>
//               <th scope="col" className="py-3 px-3">S.NO</th>
//               <th scope="col" className="py-3 px-3">ORDER ID</th>
//               <th scope="col" className="py-3 px-3">USER NAME</th>
//               <th scope="col" className="py-3 px-3">RESTAURANT</th>
//               <th scope="col" className="py-3 px-3">TOTAL PRICE (₹)</th>
//               <th scope="col" className="py-3 px-3">CREATED AT</th>
//               <th scope="col" className="py-3 px-3 text-center">
//                 {t("O_ACTION")}
//               </th>
//             </tr>
//           </thead>

//           <tbody>
//             {orders?.length > 0 ? (
//               orders.map((item, i) => (
//                 <tr key={item._id} className="bg-bg border-b   dark:border-border -700">
//                   <td className="py-2 px-3 border-r">{i + 1}</td>
//                   <td className="py-2 px-3 border-r">{item.orderId}</td>
//                   <td className="py-2 px-3 border-r">{item.userName}</td>
//                   <td className="py-2 px-3 border-r">{item.restaurantName}</td>
//                   <td className="py-2 px-3 border-r">{item.totalPrice}</td>
//                   <td className="py-2 px-3 border-r">{new Date(item.createdAt).toLocaleString()}</td>
//                   <td className="py-2 px-6 border-l">
//                     <div className="">
//                       <ul className="flex justify-center">
//                         {(manager?.view || user.permission?.length === 0) && (
//                           <li
//                             onClick={() => handleViewOrder(item)}
//                             className="px-2 py-2 hover:bg-bg hover:text-LightBlue dark:hover:bg-transparent"
//                           >
//                             <a>
//                               <AiFillEye className="cursor-pointer w-5 h-5 text-slate-600" />
//                             </a>
//                           </li>
//                         )}
//                       </ul>
//                     </div>
//                   </td>

//                 </tr>
//               ))
//             ) : (
//               <tr className="bg-bg border-b w-full text-center   dark:border-border -700">
//                 <td className="py-4 px-6" colSpan={7}>
//                   No orders found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//       </div>

//     </div>
//   );
// };

// export default OrderTable;
// components/OrdersTable.jsx
// components/OrdersTable.jsx
import React from 'react'

export default function OrdersTable() {
  return (
    <div>OrdersTable</div>
  )
}
