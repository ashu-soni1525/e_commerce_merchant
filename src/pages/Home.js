// import React, { useContext, useEffect, useState } from "react";
// import "chartjs-adapter-date-fns";
// import { BiReset, BiSearch } from "react-icons/bi";
// import Select from "react-select";
// import { apiGet } from "utils/apiFetch";
// import pathObj from "utils/apiPath";
// import dayjs from "dayjs";
// import { useTranslation } from "react-i18next";
// import Chart from "react-apexcharts";
// import AuthContext from "context/AuthContext";
// import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
// import OCountUp from "components/OCountUp";
// import helpers from "utils/helpers";
// import useToastContext from "hooks/useToastContext";
// import { Link } from "react-router-dom";
// import { startCase } from "lodash";
// import { months } from "utils/constants";
// import Customer from "../assets/images/customer.png";
// import Subadmin from "../assets/images/subadmin.png";
// import Category from "../assets/images/category.png";
// import SubCategory from "../assets/images/subcategory.png";
// import Earning from "../assets/images/earning_manager.png";
// import { AnimatePresence, motion } from "framer-motion";
// import AnimatedComponent from "components/reusable/AnimatedComponent";




// // export const lineGraphOptions = {
// //   responsive: true,
// //   plugins: {
// //     legend: {
// //       position: "top",
// //     },
// //     title: {
// //       display: false,
// //       text: "",
// //     },
// //   },
// //   scales: {
// //     y: {
// //       beginAtZero: true,
// //       ticks: {
// //         stepSize: 80,
// //       },
// //     },
// //   },
// // };

// export const lineGraphData = {
//   labels: [],
//   datasets: [
//     {
//       label: "Users",
//       data: [],
//     },
//   ],
// };

// export const lineGraphOptions2 = {
//   responsive: true,
//   plugins: {
//     legend: {
//       position: "top",
//     },
//     title: {
//       display: false,
//       text: "",
//     },
//   },
//   scales: {
//     y: {
//       beginAtZero: true,
//     },
//   },
// };

// export const lineGraphData2 = {
//   labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
//   datasets: [
//     {
//       label: "Sales",
//       data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
//     },
//   ],
// };

// const getOrderSummaryGraph = () => ({
//   options: {
//     chart: {
//       id: "order-summary",
//       type: "area",
//       toolbar: { show: false },
//       zoom: { enabled: false },
//       animations: {
//         enabled: true,
//         easing: "easeinout",
//         speed: 700,
//       },
//     },

//     stroke: {
//       curve: "smooth",
//       width: 3, // 👈 thin elegant lines
//     },

//     fill: {
//       type: "gradient",
//       gradient: {
//         shadeIntensity: 0.6,
//         opacityFrom: 0.35,
//         opacityTo: 0.05,
//         stops: [0, 90, 100],
//       },
//     },

//     colors: [
//       "#4F46E5", // Total
//       "#22C55E", // Delivered
//       "#EF4444", // Returned
//       "#F59E0B", // Pending
//     ],

//     markers: {
//       size: 4,
//       strokeWidth: 2,
//       hover: {
//         size: 6,
//       },
//     },

//     grid: {
//       borderColor: "#E5E7EB",
//       strokeDashArray: 6, // 👈 soft dotted grid
//       xaxis: {
//         lines: { show: false },
//       },
//       yaxis: {
//         lines: { show: true },
//       },
//       padding: {
//         top: 10,
//         bottom: 0,
//       },
//     },

//     xaxis: {
//       categories: [
//         "Total Orders",
//         "Delivered",
//         "Returned",
//         "Pending",
//       ],
//       axisBorder: { show: false },
//       axisTicks: { show: false },
//       labels: {
//         style: {
//           fontSize: "13px",
//           fontWeight: 500,
//           colors: "#6B7280",
//         },
//       },
//     },

//     yaxis: {
//       labels: {
//         style: {
//           fontSize: "12px",
//           colors: "#9CA3AF",
//         },
//       },
//     },

//     dataLabels: {
//       enabled: false, // 👈 VERY IMPORTANT (clean look)
//     },

//     legend: {
//       position: "top",
//       horizontalAlign: "right",
//       labels: {
//         colors: "#374151",
//       },
//     },

//     tooltip: {
//       theme: "light",
//       x: { show: false },
//       y: {
//         formatter: (val) => `${val} orders`,
//       },
//     },
//   },

//   series: [
//     { name: "Total Orders", data: [] },
//     { name: "Delivered Orders", data: [] },
//     { name: "Returned Orders", data: [] },
//     { name: "Pending Orders", data: [] },
//   ],
// });



// function Home() {
//   const { t } = useTranslation();
//   const { logoutUser, user } = useContext(AuthContext);
//   const [dashboardDetails, setDashboardDetails] = useState({});
//   // const [userRegistrationGraph, setUserRegistrationGraph] = useState(getDefaultChartData());
//   const [orderSummaryGraph, setOrderSummaryGraph] =
//   useState(getOrderSummaryGraph());



//   const [yearList, setYearList] = useState([]);
//   const [selectedMonth, setSelectedMonth] = useState("");
//   const [selectedYear, setSelectedYear] = useState("");
//   //alredy include state
//   const [filterData, setFilterData] = useState({
//     startDate: "",
//     endDate: "",
//     isReset: false,
//     isFilter: false,
//   });

//   const notification = useToastContext();

//   const manager = user?.permission?.find((e) => e.manager === "dashboard") ?? {};



//   const getDashboardDetails = async () => {
//     try {
//       const payload = {
//         startDate: helpers?.ternaryCondition(filterData?.startDate, dayjs(filterData?.startDate).format("YYYY-MM-DD"), null),
//         endDate: helpers?.ternaryCondition(filterData?.endDate, dayjs(filterData?.endDate).format("YYYY-MM-DD"), null),
//       };
//       const path = pathObj.getDashboardDetails;
//       const result = await apiGet(path, payload);
//  setDashboardDetails(result.data.results);

//     } catch (error) {
//       console.error("error:", error);
//       if (error.response.status === 401 || error.response.status === 409) {
//         logoutUser();
//       }
//     }
//   };

//   useEffect(() => {
//     getDashboardDetails();
//   }, [filterData]);
//   useEffect(() => {
//   if (!dashboardDetails?.totalOrders) return;

//   const totalOrders = dashboardDetails.totalOrders || 0;
//   const delivered = dashboardDetails.deliveredOrders || 0;
//   const returned = dashboardDetails.returnedOrders || 0;

//   const pending =
//     totalOrders - delivered - returned > 0
//       ? totalOrders - delivered - returned
//       : 0;

//   setOrderSummaryGraph((prev) => ({
//     ...prev,
//     series: [
//       {
//         name: "Orders",
//         data: [totalOrders, delivered, returned, pending],
//       },
//     ],
//   }));
// }, [dashboardDetails]);

// const pendingSettlementAmount =
//   dashboardDetails?.pendingSettlementAmount || 0;


//   const totalEarning = dashboardDetails?.totalEarnings || 0;

// const wallet = dashboardDetails?.wallet || {
//   availableBalance: 0,
//   pendingBalance: 0,
//   reserveBalance: 0,
// };

// const topSellingProducts = dashboardDetails?.topSellingProducts || [];

//   const handleResetDashboard = () => {
//     setFilterData({
//       startDate: "",
//       endDate: "",
//       isReset: true,
//       isFilter: false,
//     });
//   };

//   const handleDashboardDateChange = (start, end) => {
//     setFilterData({
//       ...filterData,
//       startDate: start,
//       endDate: end,
//       isFilter: true,
//       isReset: false,
//     });
//   };

//   const setChartDataForType = (prevData, newCategories, newData, name) => ({
//     ...prevData,
//     options: {
//       ...prevData?.options,
//       chart: {
//         id: name,
//       },
//       xaxis: {
//         categories: newCategories,
//       },
//     },
//     series: [
//       {
//         name: name,
//         data: newData,
//       },
//     ],
//   });

//   // const handleGraphApiCall = async (isReset) => {
//   //   try {
//   //     let payload = {
//   //       month: selectedMonth?.value || "",
//   //       year: selectedYear?.value || "",
//   //       type: "user"
//   //     };
//   //     if (isReset === "reset") {
//   //       payload = {}
//   //     }
//   //     const path = `/v1/admin/graph`;
//   //     const result = await apiGet(path, payload);
//   //     if (result?.data?.success) {
//   //       const yearList = result?.data?.results.yearList.map((year) => ({ value: year, label: year }));
//   //       setYearList(yearList);
//   //       setUserRegistrationGraph((prevData) => setChartDataForType(prevData, result?.data?.results.userRegistrationGraph.xAxis, result?.data?.results.userRegistrationGraph.yAxis, t("USER_REGISTRATION")));
//   //     } else {
//   //       notification.error(result?.data?.message);
//   //     }
//   //   } catch (error) {
//   //     console.error("error:", error);
//   //   }
//   // };

//   // const handleReset = () => {
//   //   setSelectedMonth("")
//   //   setSelectedYear("");
//   //   handleGraphApiCall('reset');
//   // };

//   // useEffect(() => {
//   //   handleGraphApiCall();
//   // }, []);


//   if (helpers.andOperator(user?.role == "subAdmin", !manager?.view)) {
//     return (
//       <div className="flex justify-center items-center" style={{ height: "700px" }}>
//         <div className="text-center">
//           <div className="text-[26px]" style={{ fontWeight: 500 }}>
//             <h3>Welcome! {`${startCase(user?.firstName)} ${startCase(user?.lastName)}`} You Are Not Authorize To View This Page</h3>
//           </div>
//           <div className="text-[20px] mt-1" style={{ fontWeight: 400 }}>
//             <p>Sorry for the inconvenience.</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const isSearchButtonDisabled = !selectedYear;

//   return (
//     <>
//       <div className="py-4 px-4 md:px-8 bg-bg ">
//         <div className="flex flex-wrap items-center mt-3 mb-3">
//           <div className="flex flex-wrap items-center lg:pt-0 pt-3 justify-center">
//             <ODateRangePicker handleDateChange={handleDashboardDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />
//             <button
//               type="button"
//               onClick={() => handleResetDashboard()}
//               className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mb-3 py-2  rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2"
//               title={t("O_RESET")}
//             >
//               <BiReset size={18} /> {t("O_RESET")}
//             </button>
//           </div>
//         </div>

//         <AnimatePresence mode="wait">
//           <motion.div
//             key={"empty"}
//             initial={{ y: 10, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ y: -10, opacity: 0 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="sale_report grid pt-10 3xl:grid-cols-4 gap-y-10 gap-4 gap-x-10 2xl:grid-cols-4 sm:grid-cols-2 mb-7">
//   <div className="bg-bg rounded-lg shadow border-border p-4 w-full">
//                   <Link to="/product-manager">
//                     <div className="flex justify-between items-center mb-2">
//                       <h2 className="text-lg font-semibold text-gray900">{t("TOTAL_PRODUCTS")}</h2>
//                       <span className="text-gray400 text-2xl filter brightness-0"><img src={Customer} alt="" /></span>
//                     </div>
//                     <p className="text-3xl font-bold text-gray900">
//                       <OCountUp value={dashboardDetails?.totalProducts} />
//                     </p>
//                     <p className="text-sm mt-4">
//                       <span className="text-green-600">
//                         {dashboardDetails?.activeProducts || 0} Active
//                       </span>
//                       &nbsp;•&nbsp;
//                       <span className="text-red-500">
//                         {dashboardDetails?.inactiveProducts || 0} Inactive
//                       </span>
//                     </p>
//                   </Link>
//                 </div>
//               <motion.div
//                 className=""
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, ease: "easeOut" }}
//                 whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
//                 whileTap={{ scale: 0.95 }}
//               >
                
//                 <div className="bg-bg rounded-lg shadow border-border p-4 w-full">
                  
//                   <Link to="/order-manager">
//                     <div className="flex justify-between items-center mb-2">
//                       <h2 className="text-lg font-semibold text-gray900">{t("TOTAL_ORDERS")}</h2>
//                       <span className="text-gray400 text-2xl filter brightness-0"><img src={Customer} alt="" /></span>
//                     </div>
//                     <p className="text-3xl font-bold text-gray900">
//                       <OCountUp value={dashboardDetails?.totalOrders} />
//                     </p>
//                     <p className="text-sm mt-4">
//                       <span className="text-green-600">
//                         {dashboardDetails?.totalActiveUsers || 0} Active
//                       </span>
//                       &nbsp;•&nbsp;
//                       <span className="text-red-500">
//                         {dashboardDetails?.totalInactiveUsers || 0} Inactive
//                       </span>
//                     </p>
//                   </Link>
//                 </div>
//               </motion.div>

//               {/* <motion.div
//                 className=""
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, ease: "easeOut" }}
//                 whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <div className="bg-bg rounded-lg shadow p-4 w-full">
//                   <Link to="/sub-admin-manager">
//                     <div className="flex justify-between items-center mb-2">
//                       <h2 className="text-lg font-semibold text-gray800">{t("TOTAL_NO_OF_SUBADMIN")}</h2>
//                       <span className="text-gray400  text-2xl filter brightness-0"><img src={Subadmin} alt="" /></span>
//                     </div>
//                     <p className="text-3xl font-bold text-gray900">
//                       <OCountUp value={dashboardDetails?.totalNumberOfSubAdmins} />
//                     </p>
//                     <p className="text-sm mt-4">
//                       <span className="text-green-600">
//                         {dashboardDetails?.totalActiveSubAdmins || 0} Active
//                       </span>
//                       &nbsp;•&nbsp;
//                       <span className="text-red-500">
//                         {dashboardDetails?.totalInactiveSubAdmin || 0} Inactive
//                       </span>
//                     </p>
//                   </Link>
//                 </div>
//               </motion.div> */}

//               <motion.div
//                 className=""
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, ease: "easeOut" }}
//                 whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <div className="bg-bg rounded-lg shadow p-4 w-full">
//                   <Link to="/order-manager">
//                     <div className="flex justify-between items-center mb-2">
//                       <h2 className="text-lg font-semibold text-gray800">{t("TOTAL_NUMBER_OF_DELIVERED_ORDERS")}</h2>
//                       <span className="text-gray400  text-2xl filter brightness-0"><img src={Category} alt="" /></span>
//                     </div>
//                     <p className="text-3xl font-bold text-gray900">
//                       <OCountUp value={dashboardDetails?.deliveredOrders} />
//                     </p>
//                     <p className="text-sm mt-4">
//                       <span className="text-green-600">
//                         {dashboardDetails?.totalActiveCategory || 0} Active
//                       </span>
//                       &nbsp;•&nbsp;
//                       <span className="text-red-500">
//                         {dashboardDetails?.totalInactiveCategory || 0} Inactive
//                       </span>
//                     </p>
//                   </Link>
//                 </div>
//               </motion.div>

//               <motion.div
//                 className=""
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, ease: "easeOut" }}
//                 whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <div className="bg-bg rounded-lg shadow p-4 w-full">
//                   <Link to="/order-manager">
//                     <div className="flex justify-between items-center mb-2">
//                       <h2 className="text-lg font-semibold text-gray800">{t("RETRUN_ORDERS")}</h2>
//                       <span className="text-gray400  text-2xl filter brightness-0"><img src={SubCategory} alt="" /></span>
//                     </div>
//                     <p className="text-3xl font-bold text-gray900">
//                       <OCountUp value={dashboardDetails?.returnedOrders} />
//                     </p>
//                     <p className="text-sm mt-4">
//                       <span className="text-green-600">
//                         {dashboardDetails?.totalActiveSubCategory || 0} Active
//                       </span>
//                       &nbsp;•&nbsp;
//                       <span className="text-red-500">
//                         {dashboardDetails?.totalInActiveSubCategory || 0} Inactive
//                       </span>
//                     </p>
//                   </Link>
//                 </div>
//               </motion.div>
// <motion.div
//   initial={{ opacity: 0, y: 20 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.5 }}
//   whileHover={{ scale: 1.05 }}
// >
//   <div className="bg-bg rounded-lg shadow p-4 w-full">
//     <div className="flex justify-between items-center mb-2">
//       <h2 className="text-lg font-semibold text-gray800">
//         {t("PENDING_SETTLEMENT")}
//       </h2>
//     </div>

//     <p className="text-3xl font-bold">
//       {helpers.formattedAmount(pendingSettlementAmount)}
//     </p>

//     <p className="text-sm mt-3 text-gray-500">
//       Awaiting settlement
//     </p>
//   </div>
// </motion.div>

//           <motion.div
//   initial={{ opacity: 0, y: 20 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.5 }}
//   whileHover={{ scale: 1.05 }}
// >
//   <div className="bg-bg rounded-lg shadow p-4 w-full">
//     <div className="flex justify-between items-center mb-2">
//       <h2 className="text-lg font-semibold text-gray800">
//         {t("TOTAL_EARNING")}
//       </h2>
//     </div>

//     <p className="text-3xl font-bold">
//       {totalEarning}
//     </p>

//     <p className="text-sm mt-3 text-gray-500">
//       Awaiting earnings
//     </p>
//   </div>
// </motion.div>

//             </div>
//           </motion.div>
//         </AnimatePresence>


//       </div>
//       <div className="grid sm:grid-cols-3  p-4 gap-6 mt-10">
//   {/* Available Balance */}
//   <div className="bg-bg rounded-lg shadow p-4">
//     <h3 className="text-md font-semibold text-gray800">
//       Available Balance
//     </h3>
//     <p className="text-2xl font-bold text-green-600 mt-2">
//       {helpers.formattedAmount(wallet.availableBalance)}
//     </p>
//   </div>

//   {/* Pending Balance */}
//   <div className="bg-bg rounded-lg shadow p-4">
//     <h3 className="text-md font-semibold text-gray800">
//       Pending Balance
//     </h3>
//     <p className="text-2xl font-bold text-orange-600 mt-2">
//       {helpers.formattedAmount(wallet.pendingBalance)}
//     </p>
//   </div>

//   {/* Reserve Balance */}
//   <div className="bg-bg rounded-lg shadow p-4">
//     <h3 className="text-md font-semibold text-gray800">
//       Reserve Balance
//     </h3>
//     <p className="text-2xl font-bold text-blue-600 mt-2">
//       {helpers.formattedAmount(wallet.reserveBalance)}
//     </p>
//   </div>
// </div>
// <div className="bg-bg rounded-lg shadow p-6 mt-10">
//   <h3 className="text-lg font-semibold mb-4">
//     {t("TOP_SELLING_PRODUCTS")}
//   </h3>

//   {topSellingProducts.length === 0 ? (
//     <p className="text-gray-500 text-center">
//       No top selling products available
//     </p>
//   ) : (
//     <table className="w-full border-collapse">
//       <thead>
//         <tr className="border-b">
//           <th className="text-left py-2">Product</th>
//           <th className="text-right py-2">Quantity</th>
//           <th className="text-right py-2">Revenue</th>
//         </tr>
//       </thead>
//       <tbody>
//         {topSellingProducts.map((item, index) => (
//           <tr key={index} className="border-b">
//             <td className="py-2">{item.productName}</td>
//             <td className="text-right">{item.quantity}</td>
//             <td className="text-right">
//               {helpers.formattedAmount(item.revenue)}
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   )}
// </div>

//       <AnimatedComponent>
//         <div className="  py-7   md:px-8 bg-bg  border-solid border-2 border-border  p-10 rounded-md">
      

//           <div className="bg-bg   sale_report grid grid-cols-1 gap-5 mb-7 p-4">
//             <div className="">
//               <div className="col-span-1">
//                 {/* <h4 className="font-medium text-lg text-text ">{t("EXPENDITURE_BY_TOURIST")}</h4> */}
// <h4 className="font-medium text-lg text-text mb-4">
//   Orders Summary
// </h4>

// <Chart
//   options={orderSummaryGraph.options}
//   series={orderSummaryGraph.series}
//   type="area"
//   height={400}
// />

//               </div>
//             </div>
//           </div>
//         </div>
//       </AnimatedComponent>
//     </>
//   );
// }

// export default Home;



//     // <div className="sm:flex items-center text-center sm:text-left px-3 md:px-4 xl:px-7 lg:px-5 py-4 md:py-8 border bg-bg ">

//     //         <div className="sm:w-1/6 w-full mb-4 mr-3 sm:mb-0">
//     //           <label className="mx-2 text-[#7e8083] whitespace-nowrap">{t("YEAR")}</label>
//     //           <Select className="w-full" value={selectedYear} onChange={(val) => setSelectedYear(val)} options={yearList} isSearchable placeholder={t("SELECT_YEAR")} />
//     //         </div>

//     //         <div className="sm:w-1/6 w-full mb-4 mr-3 sm:mb-0">
//     //           <label className="mx-2 text-[#7e8083] whitespace-nowrap">{t("MONTH")}</label>
//     //           <Select className="w-full" value={selectedMonth} onChange={(val) => setSelectedMonth(val)} options={months} isSearchable placeholder={t("SELECT_MONTH")} isDisabled={!selectedYear} />
//     //         </div>

//     //         {/* <button
//     //           type="button"
//     //           onClick={handleGraphApiCall}
//     //           disabled={isSearchButtonDisabled}
//     //           className="bg-btnBg text-sm px-6 flex gap-2 mt-5 ml-3 py-2 rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2"
//     //         >
//     //           <BiSearch size={18} /> {t("O_SEARCH")}
//     //         </button> */}
//     //         {/* <button type="button" onClick={handleReset} className="bg-btnBg text-sm px-6 flex gap-2 ml-3 mt-5 py-2 rounded-lg items-center border border-transparent text-white   hover:bg-btnBg/30 sm:w-auto w-1/2">
//     //           <BiReset size={18} /> {t("O_RESET")}
//     //         </button> */}
//     //       </div>


import React, { useContext, useEffect, useState } from "react";
import "chartjs-adapter-date-fns";
import { BiReset, BiSearch, BiTrendingUp, BiTrendingDown, BiChevronRight } from "react-icons/bi";
import { FiPackage, FiCheckCircle, FiRefreshCw, FiDollarSign, FiUser } from "react-icons/fi";
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import { MdOutlinePendingActions } from "react-icons/md";
import Select from "react-select";
import { apiGet } from "utils/apiFetch";
import pathObj from "utils/apiPath";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import Chart from "react-apexcharts";
import AuthContext from "context/AuthContext";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import OCountUp from "components/OCountUp";
import helpers from "utils/helpers";
import useToastContext from "hooks/useToastContext";
import { Link } from "react-router-dom";
import { startCase } from "lodash";
import { months } from "utils/constants";
import { AnimatePresence, motion } from "framer-motion";
import AnimatedComponent from "components/reusable/AnimatedComponent";

// Modern color palette
const COLORS = {
  primary: "#6366F1",
  primaryLight: "#818CF8",
  secondary: "#10B981",
  danger: "#EF4444",
  warning: "#F59E0B",
  info: "#3B82F6",
  dark: "#1F2937",
  light: "#F9FAFB",
  gray: "#6B7280",
  border: "#E5E7EB",
  cardBg: "#FFFFFF",
};

const getOrderSummaryGraph = () => ({
  options: {
    chart: {
      id: "order-summary",
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 700,
      },
    },

    colors: ["#4F46E5"], // single elegant color

    stroke: {
      curve: "smooth",
      width: 3,
    },

    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0.6,
        opacityFrom: 0.35,
        opacityTo: 0.05,
        stops: [0, 90, 100],
      },
    },

    markers: {
      size: 4,
      strokeWidth: 2,
      hover: { size: 6 },
    },

    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 6,
    },

    xaxis: {
      categories: [
        "Total Orders",
        "Delivered",
        "Returned",
        "Pending",
      ],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },

    dataLabels: {
      enabled: false,
    },

    tooltip: {
      y: {
        formatter: (val) => `${val} orders`,
      },
    },

    legend: {
      show: false, // 👈 old code me bhi single line thi
    },
  },

  series: [
    {
      name: "Orders",
      data: [],
    },
  ],
});


const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  link, 
  subtext, 
  trend, 
  isLoading = false 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    whileHover={{ y: -4 }}
  >
    <Link to={link || "#"} className="block">
      <div className="bg-bg   rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300 group">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
            {isLoading ? (
              <div className="h-8 w-24 bg-gray-200 rounded animate-pulse"></div>
            ) : (
              <p className="text-2xl font-bold text-text">{value}</p>
            )}
          </div>
          <div className={`p-3 rounded-lg bg-${color}-50 group-hover:bg-${color}-100 transition-colors`}>
            <Icon className={`text-xl text-${color}-600`} />
          </div>
        </div>
        {subtext && (
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <span className="text-sm text-gray-500">{subtext}</span>
            {trend && (
              <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {trend > 0 ? <BiTrendingUp className="inline mr-1" /> : <BiTrendingDown className="inline mr-1" />}
                {Math.abs(trend)}%
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  </motion.div>
);

const MetricBadge = ({ label, value, type = "active" }) => (
  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
    type === "active" 
      ? "bg-green-50 text-green-700" 
      : "bg-red-50 text-red-700"
  }`}>
    <span className="mr-1">{value}</span>
    {label}
  </div>
);

function Home() {
  const { t } = useTranslation();
  const { logoutUser, user } = useContext(AuthContext);
  const [dashboardDetails, setDashboardDetails] = useState({});
  const [orderSummaryGraph, setOrderSummaryGraph] = useState(getOrderSummaryGraph());
  const [yearList, setYearList] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [filterData, setFilterData] = useState({
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  const notification = useToastContext();
  const manager = user?.permission?.find((e) => e.manager === "dashboard") ?? {};

  const getDashboardDetails = async () => {
    setIsLoading(true);
    try {
      const payload = {
        startDate: helpers?.ternaryCondition(filterData?.startDate, dayjs(filterData?.startDate).format("YYYY-MM-DD"), null),
        endDate: helpers?.ternaryCondition(filterData?.endDate, dayjs(filterData?.endDate).format("YYYY-MM-DD"), null),
      };
      const path = pathObj.getDashboardDetails;
      const result = await apiGet(path, payload);
      setDashboardDetails(result.data.results);
    } catch (error) {
      console.error("error:", error);
      if (error.response?.status === 401 || error.response?.status === 409) {
        logoutUser();
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDashboardDetails();
  }, [filterData]);

useEffect(() => {
  if (!dashboardDetails?.totalOrders) return;

  const totalOrders = dashboardDetails.totalOrders || 0;
  const delivered = dashboardDetails.deliveredOrders || 0;
  const returned = dashboardDetails.returnedOrders || 0;

  const pending =
    totalOrders - delivered - returned > 0
      ? totalOrders - delivered - returned
      : 0;

  setOrderSummaryGraph((prev) => ({
    ...prev,
    series: [
      {
        name: "Orders",
        data: [totalOrders, delivered, returned, pending],
      },
    ],
  }));
}, [dashboardDetails]);


  const handleResetDashboard = () => {
    setFilterData({
      startDate: "",
      endDate: "",
      isReset: true,
      isFilter: false,
    });
  };

  const handleDashboardDateChange = (start, end) => {
    setFilterData({
      ...filterData,
      startDate: start,
      endDate: end,
      isFilter: true,
      isReset: false,
    });
  };

  if (helpers.andOperator(user?.role === "subAdmin", !manager?.view)) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.928-.833-2.698 0L4.33 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-text mb-2">
            Access Restricted
          </h3>
          <p className="text-gray-600 mb-6">
            Welcome, {startCase(user?.firstName)} {startCase(user?.lastName)}. 
            You don't have permission to view this page.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            Return to Home <BiChevronRight className="ml-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-text bg-bg pb-12">
      {/* Header */}
      <div className="bg-bg border-b  px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text">Dashboard</h1>
            <p className="text-gray-600 text-sm mt-1">
              Overview of your platform performance
            </p>
          </div>
          <div className="md:flex  items-center gap-3">
            <ODateRangePicker 
            flag={2}
              handleDateChange={handleDashboardDateChange} 
              isReset={filterData?.isReset} 
              setIsReset={setFilterData} 
            />
            <button
              onClick={handleResetDashboard}
              className="flex items-center md:mt-3 gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-bg border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <BiReset size={18} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Products"
            value={<OCountUp value={dashboardDetails?.totalProducts || 0} />}
            icon={FiPackage}
            color="primary"
            link="/product-manager"
            subtext={
              <div className="flex gap-2">
                <MetricBadge 
                  label="Active" 
                  value={dashboardDetails?.activeProducts || 0} 
                  type="active" 
                />
                <MetricBadge 
                  label="Inactive" 
                  value={dashboardDetails?.inactiveProducts || 0} 
                  type="inactive" 
                />
              </div>
            }
            isLoading={isLoading}
          />

          <StatCard
            title="Total Orders"
            value={<OCountUp value={dashboardDetails?.totalOrders || 0} />}
            icon={FiPackage}
            color="info"
            link="/order-manager"
            subtext={
              <div className="flex gap-2">
                <MetricBadge 
                  label="Active" 
                  value={dashboardDetails?.totalActiveUsers || 0} 
                  type="active" 
                />
                <MetricBadge 
                  label="Inactive" 
                  value={dashboardDetails?.totalInactiveUsers || 0} 
                  type="inactive" 
                />
              </div>
            }
            isLoading={isLoading}
          />

          <StatCard
            title="Delivered Orders"
            value={<OCountUp value={dashboardDetails?.deliveredOrders || 0} />}
            icon={FiCheckCircle}
            color="secondary"
            link="/order-manager"
            subtext={
              <div className="flex gap-2">
                <MetricBadge 
                  label="Active" 
                  value={dashboardDetails?.totalActiveCategory || 0} 
                  type="active" 
                />
                <MetricBadge 
                  label="Inactive" 
                  value={dashboardDetails?.totalInactiveCategory || 0} 
                  type="inactive" 
                />
              </div>
            }
            isLoading={isLoading}
          />

          <StatCard
            title="Returned Orders"
            value={<OCountUp value={dashboardDetails?.returnedOrders || 0} />}
            icon={FiRefreshCw}
            color="danger"
            link="/order-manager"
            subtext={
              <div className="flex gap-2">
                <MetricBadge 
                  label="Active" 
                  value={dashboardDetails?.totalActiveSubCategory || 0} 
                  type="active" 
                />
                <MetricBadge 
                  label="Inactive" 
                  value={dashboardDetails?.totalInActiveSubCategory || 0} 
                  type="inactive" 
                />
              </div>
            }
            isLoading={isLoading}
          />
        </div>

        {/* Financial Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-bg text-text rounded-xl shadow-sm border border-gray-300 px-6 pb-12 pt-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-text">Orders Summary</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="w-2 h-2 rounded-full bg-primary-600"></span>
                  Current Period
                </div>
              </div>
              <div className="h-[300px]">
                <Chart
  options={orderSummaryGraph.options}
  series={orderSummaryGraph.series}
  type="area"
  height={400}
/>

              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-bg rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-text mb-4">Revenue Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-50">
                      <HiOutlineCurrencyDollar className="text-xl text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Pending Settlement</p>
                      <p className="text-2xl font-bold text-text">
                        {helpers.formattedAmount(dashboardDetails?.pendingSettlementAmount || 0)}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-50">
                      <FiDollarSign className="text-xl text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                      <p className="text-2xl font-bold text-text">
                        {helpers.formattedAmount(dashboardDetails?.totalEarnings || 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-bg rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-text mb-4">Wallet Balance</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-bg">
                  <span className="text-sm font-medium text-gray-600">Available</span>
                  <span className="font-semibold text-green-600">
                    {helpers.formattedAmount(dashboardDetails?.wallet?.availableBalance || 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-bg">
                  <span className="text-sm font-medium text-gray-600">Pending</span>
                  <span className="font-semibold text-orange-600">
                    {helpers.formattedAmount(dashboardDetails?.wallet?.pendingBalance || 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-bg">
                  <span className="text-sm font-medium text-gray-600">Reserve</span>
                  <span className="font-semibold text-blue-600">
                    {helpers.formattedAmount(dashboardDetails?.wallet?.reserveBalance || 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="bg-bg rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-text">Top Selling Products</h3>
            <p className="text-sm text-gray-500 mt-1">Best performing products this period</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-bg">
                  <th className="text-left py-3 px-6 text-sm font-semibold text-gray-600">Product</th>
                  <th className="text-right py-3 px-6 text-sm font-semibold text-gray-600">Quantity</th>
                  <th className="text-right py-3 px-6 text-sm font-semibold text-gray-600">Revenue</th>
                  <th className="text-right py-3 px-6 text-sm font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dashboardDetails?.topSellingProducts?.length > 0 ? (
                  dashboardDetails.topSellingProducts.map((item, index) => (
                    <tr key={index} className=" transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <FiPackage className="text-gray-400" />
                          </div>
                          <div>
                            <p className="font-medium text-text">{item.productName}</p>
                            <p className="text-sm text-gray-500">SKU: {item.sku || 'N/A'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className="font-semibold text-text">{item.quantity}</span>
                        <p className="text-sm text-gray-500">units</p>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className="font-semibold text-text">
                          {helpers.formattedAmount(item.revenue)}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          item.status === 'active' 
                            ? 'bg-green-50 text-green-700' 
                            : 'bg-red-50 text-red-700'
                        }`}>
                          {item.status || 'active'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="py-12 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center mb-4">
                          <FiPackage className="text-gray-400 text-2xl" />
                        </div>
                        <p className="text-gray-500">No sales data available</p>
                        <p className="text-sm text-gray-400 mt-1">Start selling to see products here</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {dashboardDetails?.topSellingProducts?.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-100">
              <Link 
                to="/product-manager" 
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
              >
                View all products <BiChevronRight className="ml-1" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;