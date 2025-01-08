import React, { useContext, useEffect, useState } from "react";
import "chartjs-adapter-date-fns";
import { BiReset, BiSearch } from "react-icons/bi";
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
import { preventMaxInput } from "utils/validations";
import Customer from "../assets/images/customer.png";
import Subadmin from "../assets/images/subadmin.png";
import Category from "../assets/images/category.png";
import SubCategory from "../assets/images/subcategory.png";
import Earning from "../assets/images/earning_manager.png";
import { AnimatePresence, motion } from "framer-motion";


export const lineGraphOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
    },
    title: {
      display: false,
      text: "",
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 80,
      },
    },
  },
};

export const lineGraphData = {
  labels: [],
  datasets: [
    {
      label: "Users",
      data: [],
    },
  ],
};

export const lineGraphOptions2 = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
    },
    title: {
      display: false,
      text: "",
    },
  },
  scales: {
    y: {
      beginAtZero: true,
    },
  },
};

export const lineGraphData2 = {
  labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  datasets: [
    {
      label: "Sales",
      data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    },
  ],
};

const getDefaultChartData = () => ({
  options: {
    chart: {
      id: "basic-bar",
    },
    xaxis: {
      categories: [],
    },
  },
  series: [
    {
      name: "User Registered",
      data: [12, 23, 45, 66, 76, 87, 89, 53, 67, 2, 45, 78, 342, 67, 234, 77, 53, 173, 53, 46, 43, 56, 34],
    },
  ],
});

function Home() {
  const { t } = useTranslation();
  const { logoutUser, user } = useContext(AuthContext);
  const [dashboardDetails, setDashboardDetails] = useState({});
  const [userRegistrationGraph, setUserRegistrationGraph] = useState(getDefaultChartData());
  const [earningsInGBP, setEarningsInGBP] = useState(getDefaultChartData());
  const [earningsInEUR, setEarningsInEUR] = useState(getDefaultChartData());
  const [orderManager, setOrderManager] = useState(getDefaultChartData());
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  //alredy include state
  const [filterData, setFilterData] = useState({
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });

  const notification = useToastContext();

  const manager = user?.permission?.find((e) => e.manager === "dashboard") ?? {};

  const currentMonth = new Date().getMonth() + 1;
  const formattedMonth = currentMonth < 10 ? `0${currentMonth}` : `${currentMonth}`;
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setSelectedMonth(months.find((month) => month.value === formattedMonth));
    setSelectedYear(currentYear);
  }, []);

  const getDashboardDetails = async () => {
    try {
      const payload = {
        startDate: helpers?.ternaryCondition(filterData?.startDate, dayjs(filterData?.startDate).format("YYYY-MM-DD"), null),
        endDate: helpers?.ternaryCondition(filterData?.endDate, dayjs(filterData?.endDate).format("YYYY-MM-DD"), null),
      };
      const path = pathObj.getDashboardDetails;
      const result = await apiGet(path, payload);
      setDashboardDetails({ ...dashboardDetails, ...result.data.results });
    } catch (error) {
      console.error("error:", error);
      if (error.response.status === 401 || error.response.status === 409) {
        logoutUser();
      }
    }
  };

  useEffect(() => {
    getDashboardDetails();
    handleGraphApiCall();
  }, [filterData]);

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

  const setChartDataForType = (prevData, newCategories, newData, name) => ({
    ...prevData,
    options: {
      ...prevData?.options,
      chart: {
        id: name,
      },
      xaxis: {
        categories: newCategories,
      },
    },
    series: [
      {
        name: name,
        data: newData,
      },
    ],
  });

  const handleGraphApiCall = async () => {
    try {
      const payload = {
        month: selectedMonth && selectedMonth.value ? selectedMonth.value : formattedMonth,
        year: helpers?.ternaryCondition(selectedYear, selectedYear, currentYear),
      };
      const path = "/v1/admin/graph";
      const result = await apiGet(path, payload);
      if (result?.data?.success) {
        setUserRegistrationGraph((prevData) => setChartDataForType(prevData, result?.data?.results.userRegistrationGraph.xAxis, result?.data?.results.userRegistrationGraph.yAxis, t("USER_REGISTRATION")));
        setEarningsInEUR((prevData) => setChartDataForType(prevData, result?.data?.results.earningsInEuroGraph.xAxis, result?.data?.results.earningsInEuroGraph.yAxis, t("EARNINGS_IN_EUR")));
        setEarningsInGBP((prevData) => setChartDataForType(prevData, result?.data?.results.earningsInGBPGraph.xAxis, result?.data?.results.earningsInGBPGraph.yAxis, t("EARNINGS_IN_GBP")));
        setOrderManager((prevData) => setChartDataForType(prevData, result?.data?.results.orderManagerGraph.xAxis, result?.data?.results.orderManagerGraph.yAxis, t("ORDER_MANAGER")));
      } else {
        notification.error(result?.data?.message);
      }
    } catch (error) {
      console.error("error:", error);
    }
  };

  const handleReset = () => {
    setSelectedMonth("")
    setSelectedYear(currentYear);
    handleGraphApiCall();
  };

  if (helpers.andOperator(user?.role == "subAdmin", !manager?.view)) {
    return (
      <div className="flex justify-center items-center" style={{ height: "700px" }}>
        <div className="text-center">
          <div className="text-[26px]" style={{ fontWeight: 500 }}>
            <h3>Welcome! {`${startCase(user?.firstName)} ${startCase(user?.lastName)}`} You Are Not Authorize To View This Page</h3>
          </div>
          <div className="text-[20px] mt-1" style={{ fontWeight: 400 }}>
            <p>Sorry for the inconvenience.</p>
          </div>
        </div>
      </div>
    );
  }

  const isSearchButtonDisabled = !selectedYear;

  return (
    <>
      <div className="py-4 px-4 md:px-8 dark:bg-slate-900">
        <div className="flex flex-wrap items-center mt-3 mb-3">
          <div className="flex flex-wrap items-center lg:pt-0 pt-3 justify-center">
            <ODateRangePicker handleDateChange={handleDashboardDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />
            <button
              type="button"
              onClick={() => handleResetDashboard()}
              className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
              title={t("O_RESET")}
            >
              <BiReset size={18} /> {t("O_RESET")}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={"empty"}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="sale_report grid pt-10 3xl:grid-cols-4 gap-y-10 gap-4 gap-x-10 2xl:grid-cols-4 sm:grid-cols-2 mb-7">

              <motion.div
                className=""
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="bg-white rounded-lg shadow p-4 w-full">
                  <Link to="/customer-manager">
                    <div className="flex justify-between items-center mb-2">
                      <h2 className="text-lg font-semibold text-gray-800">{t("TOTAL_NUMBER_OF_CUSTOMERS")}</h2>
                      <span className="text-gray-400 text-2xl filter brightness-0"><img src={Customer} alt="" /></span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">
                      <OCountUp value={dashboardDetails?.totalNumberOfCustomers} />
                    </p>
                    <p className="text-sm mt-4">
                      <span className="text-green-600">
                        {dashboardDetails?.totalActiveUsers || 0} Active
                      </span>
                      &nbsp;•&nbsp;
                      <span className="text-red-500">
                        {dashboardDetails?.totalInactiveUsers || 0} Inactive
                      </span>
                    </p>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                className=""
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
              <div className="bg-white rounded-lg shadow p-4 w-full">
                <Link to="/sub-admin-manager">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-gray-800">{t("TOTAL_NO_OF_SUBADMIN")}</h2>
                    <span className="text-gray-400 text-2xl filter brightness-0"><img src={Subadmin} alt="" /></span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">
                    <OCountUp value={dashboardDetails?.totalNumberOfSubAdmins} />
                  </p>
                  <p className="text-sm mt-4">
                    <span className="text-green-600">
                      {dashboardDetails?.totalActiveSubAdmins || 0} Active
                    </span>
                    &nbsp;•&nbsp;
                    <span className="text-red-500">
                      {dashboardDetails?.totalInactiveSubAdmin || 0} Inactive
                    </span>
                  </p>
                </Link>
              </div>
              </motion.div>

              <motion.div
                className=""
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
              <div className="bg-white rounded-lg shadow p-4 w-full">
                <Link to="/category-manager">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-gray-800">{t("TOTAL_NUMBER_OF_CATEGORY")}</h2>
                    <span className="text-gray-400 text-2xl filter brightness-0"><img src={Category} alt="" /></span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">
                    <OCountUp value={dashboardDetails?.totalNumberOfCategory} />
                  </p>
                  <p className="text-sm mt-4">
                    <span className="text-green-600">
                      {dashboardDetails?.totalActiveCategory || 0} Active
                    </span>
                    &nbsp;•&nbsp;
                    <span className="text-red-500">
                      {dashboardDetails?.totalInactiveCategory || 0} Inactive
                    </span>
                  </p>
                </Link>
              </div>
              </motion.div>

              <motion.div
                className=""
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
              <div className="bg-white rounded-lg shadow p-4 w-full">
                <Link to="/sub-category-manager">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-gray-800">{t("TOTAL_NUMBER_OF_SUB_CATEGORY")}</h2>
                    <span className="text-gray-400 text-2xl filter brightness-0"><img src={SubCategory} alt="" /></span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">
                    <OCountUp value={dashboardDetails?.totalNumberOfSubCategory} />
                  </p>
                  <p className="text-sm mt-4">
                    <span className="text-green-600">
                      {dashboardDetails?.totalActiveSubCategory || 0} Active
                    </span>
                    &nbsp;•&nbsp;
                    <span className="text-red-500">
                      {dashboardDetails?.totalInActiveSubCategory || 0} Inactive
                    </span>
                  </p>
                </Link>
              </div>
              </motion.div>

              <motion.div
                className=""
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
              <div className="bg-white rounded-lg shadow p-4">
                <Link to="/earning-manager">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold text-gray-800">{t("TOTAL_EARNINGS_IN_GBP")}</h2>
                    <span className="text-gray-400 filter brightness-0"><img src={Earning} alt="" /></span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900"> {helpers.formattedAmount(dashboardDetails?.totalEarningsInGBP || 0)}</p>
                </Link>
              </div>
              </motion.div>

            </div>
          </motion.div>
        </AnimatePresence>


      </div>
      <div className="dark:bg-gray-800 py-7 px-4 md:px-8 bg-[#F9F9F9] border-solid border-2 border-gray m-10 rounded-md">
        <div className="sm:flex items-center text-center sm:text-left px-3 md:px-4 xl:px-7 lg:px-5 py-4 md:py-8 border dark:bg-slate-900">
          <div className="sm:w-1/6 w-full mb-4 mr-3 sm:mb-0">
            <label className="mx-2 text-[#7e8083] whitespace-nowrap">{t("MONTH")}</label>
            <Select className="w-full" value={selectedMonth} onChange={(val) => setSelectedMonth(val)} options={months} isSearchable placeholder={t("SELECT_MONTH")} />
          </div>
          <div className="sm:w-1/6 w-full mb-4 sm:mb-0">
            <label className="mx-2 text-[#7e8083] t whitespace-nowrap">{t("YEAR")}</label>
            <input
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              name="year"
              value={selectedYear}
              placeholder={t("ENTER_YEAR")}
              onChange={(e) => setSelectedYear(e.target.value)}
              maxLength={4}
              type="number"
              onInput={(e) => preventMaxInput(e, 4)}
              onKeyDown={(e) => {
                if (["-", "+", "e", "."].includes(e.key)) {
                  e.preventDefault();
                }
              }}
            />
          </div>
          <button
            type="button"
            onClick={handleGraphApiCall}
            disabled={isSearchButtonDisabled}
            className="bg-gradientTo text-sm px-6 flex gap-2 mt-5 ml-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2"
          >
            <BiSearch size={18} /> {t("O_SEARCH")}
          </button>
          <button type="button" onClick={handleReset} className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mt-5 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
            <BiReset size={18} /> {t("O_RESET")}
          </button>
        </div>

        <div className="dark:bg-gray-900 dark:border sale_report grid grid-cols-1 gap-5 mb-7 bg-white p-4">
          <div className="">
            <div className="col-span-1">
              <h4 className="font-medium text-lg dark:text-white">{t("EXPENDITURE_BY_TOURIST")}</h4>
              <Chart options={userRegistrationGraph.options} series={userRegistrationGraph.series} type="line" height="600" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
