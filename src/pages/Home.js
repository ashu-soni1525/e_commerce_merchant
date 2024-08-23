import React, { useContext, useEffect, useState } from "react";
import "chartjs-adapter-date-fns";
import { BiMoneyWithdraw, BiReset, BiSearch } from "react-icons/bi";
import { FaUserTie } from "react-icons/fa";
import Select from "react-select";
import { GiProfit } from "react-icons/gi";
import { apiGet } from "utils/apiFetch";
import pathObj from "utils/apiPath";
import earning from "assets/images/earning.jpg";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import Chart from "react-apexcharts";
// import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, TimeScale } from "chart.js";
import AuthContext from "context/AuthContext";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import OCountUp from "components/OCountUp";
import helpers from "utils/helpers";
import useToastContext from "hooks/useToastContext";
import { Link } from "react-router-dom";
import { startCase } from "lodash";
import { months } from "utils/constants";
import OInputField from "components/reusable/OInputField";

// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, TimeScale);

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

  const [filterData, setFilterData] = useState({
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });
  const getDefaultDateDisableState = () => ({
    first: {
      day: false,
      week: false,
      month: false,
      year: false,
    },
    second: {
      day: false,
      week: false,
      month: false,
      year: false,
    },
  });

  const [dateDisableState, setDateDisableState] = useState(getDefaultDateDisableState());
  const notification = useToastContext();

  const manager = user?.permission?.find((e) => e.manager === "dashboard") ?? {};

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
        month: helpers?.ternaryCondition(selectedMonth, selectedMonth.value, ""),
        year: helpers?.ternaryCondition(selectedYear, selectedYear, 0),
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

  const checkIfButtonShouldBeDisabled = (start, end, type) => {
    const dateDifference = dayjs(end).diff(start, "day");
    const updatedDateDisableState = { ...dateDisableState };

    if (dateDifference >= 1 && dateDifference <= 31) {
      updatedDateDisableState[type].year = true;
      updatedDateDisableState[type].month = true;
    }

    if (dateDifference > 366) {
      updatedDateDisableState[type].month = true;
      updatedDateDisableState[type].day = true;
      updatedDateDisableState[type].week = true;
    }

    if (dateDifference > 31 && dateDifference <= 366) {
      updatedDateDisableState[type].day = true;
      updatedDateDisableState[type].week = true;
      updatedDateDisableState[type].year = true;
    }

    setDateDisableState(updatedDateDisableState);
  };

  const handleReset = () => {
    setSelectedMonth("");
    setSelectedYear(0);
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

  return (
    <>
      <div className="py-4 px-4 md:px-8 dark:bg-slate-900">
        <div className="flex flex-wrap items-center mt-3 mb-3">
          <div className="flex flex-wrap items-center lg:pt-0 pt-3 justify-center">
            <ODateRangePicker handleDateChange={handleDashboardDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />
            <button type="button" onClick={() => handleResetDashboard()} className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2" title={t("O_RESET")}>
              <BiReset size={18} /> {t("O_RESET")}
            </button>
          </div>
        </div>
        <div className="sale_report grid pt-10 3xl:grid-cols-4 gap-y-10 gap-4 gap-x-10 2xl:grid-cols-4 sm:grid-cols-2 mb-7 ">
          <Link to="/customer-manager">
            <div className="text-center relative  sm:text-left px-3 md:px-4 xl:px-6 lg:px-5 rounded-lg py-4 md:py-8 border">
              <h3 className="text-center mb-0 text-slate-900 font-bold md:text-3xl sm:text-lg dark:text-white">
                <OCountUp value={dashboardDetails?.totalNumberOfCustomers} />
                <span className="text-base text-neutral-400 font-normal block pt-3 ">{t("TOTAL_NUMBER_OF_CUSTOMERS")}</span>
              </h3>
              <span className="text-4xl ml-auto sm:mr-0  mt-2 sm:mt-0 absolute right-[-10px] top-[-30px] p-3 border z-10 bg-white">
                <FaUserTie />
              </span>
            </div>
          </Link>
          <div className="text-center relative  sm:text-left px-3 md:px-4 xl:px-6 lg:px-5 rounded-lg py-4 md:py-8 border">
            <h3 className="text-center mb-0 text-slate-900 font-bold md:text-3xl sm:text-lg dark:text-white">
              <OCountUp value={dashboardDetails?.totalNumberOfCustomersBySupplier} />

              <span className="text-base text-neutral-400 font-normal block pt-3 ">{t("TOTAL_NUMBER_OF_CUSTOMERS_ONBOARDED_BY_SUPPLIERS")}</span>
            </h3>
            <span className="text-4xl ml-auto sm:mr-0  mt-2 sm:mt-0 absolute right-[-10px] top-[-30px] p-3 border z-10 bg-white">
              <FaUserTie />
            </span>
          </div>
          <Link to="/supplier-manager">
            <div className="text-center relative  sm:text-left px-3 md:px-4 xl:px-6 lg:px-5 rounded-lg py-4 md:py-8 border">
              <h3 className="text-center mb-0 text-slate-900 font-bold md:text-3xl sm:text-lg dark:text-white">
                <OCountUp value={dashboardDetails?.totalNumberOfSuppliers} />

                <span className="text-base text-neutral-400 font-normal block pt-3 ">{t("TOTAL_NUMBER_OF_SUPPLIERS")}</span>
              </h3>
              <span className="text-4xl ml-auto sm:mr-0  mt-2 sm:mt-0 absolute right-[-10px] top-[-30px] p-3 border z-10 bg-white">
                <FaUserTie />
              </span>
            </div>
          </Link>
          <Link to="/sub-admin-manager">
            <div className="text-center relative  sm:text-left px-3 md:px-4 xl:px-6 lg:px-5 rounded-lg py-4 md:py-8 border">
              <h3 className="text-center mb-0 text-slate-900 font-bold md:text-3xl sm:text-lg dark:text-white">
                <OCountUp value={dashboardDetails?.totalNumberOfSubAdmins} />

                <span className="text-base text-neutral-400 font-normal block pt-3 ">{t("TOTAL_NO_OF_SUBADMIN")}</span>
              </h3>
              <span className="text-4xl ml-auto sm:mr-0  mt-2 sm:mt-0 absolute right-[-10px] top-[-30px] p-3 border z-10 bg-white">
                <FaUserTie />
              </span>
            </div>
          </Link>
          <div className="text-center relative  sm:text-left px-3 md:px-4 xl:px-6 lg:px-5 rounded-lg py-4 md:py-8 border">
            <h3 className="text-center mb-0 text-slate-900 font-bold md:text-3xl sm:text-lg dark:text-white">
              {helpers.formattedAmount(dashboardDetails?.totalEarnings)}
              <span className="text-base text-neutral-400 font-normal block pt-3 ">{t("TOTAL_EARNINGS")}</span>
            </h3>
            <span className="text-4xl ml-auto sm:mr-0  mt-2 sm:mt-0 absolute right-[-10px] top-[-30px] p-3 border z-10 bg-white">
              <GiProfit size={30} />
            </span>
          </div>
          <div className="text-center relative  sm:text-left px-3 md:px-4 xl:px-6 lg:px-5 rounded-lg py-4 md:py-8 border">
            <h3 className="text-center mb-0 text-slate-900 font-bold md:text-3xl sm:text-lg dark:text-white">
              {dashboardDetails?.totalNumberOfOrders}
              <span className="text-base text-neutral-400 font-normal block pt-3 ">{t("TOTAL_NO_OF_ORDERS")}</span>
            </h3>
            <span className="text-4xl ml-auto sm:mr-0  mt-2 sm:mt-0 absolute right-[-10px] top-[-30px] p-3 border z-10 bg-white">
              <img src={earning} className="h-8 w-8 bg-black" alt="earningImg" />
            </span>
          </div>

          <div className="text-center relative  sm:text-left px-3 md:px-4 xl:px-6 lg:px-5 rounded-lg py-4 md:py-8 border">
            <h3 className="text-center mb-0 text-slate-900 font-bold md:text-3xl sm:text-lg dark:text-white">
              {dashboardDetails?.totalNumberOfProducts}
              <span className="text-base text-neutral-400 font-normal block pt-3 ">{t("TOTAL_NO_OF_PRODUCTS")}</span>
            </h3>
            <span className="text-4xl ml-auto sm:mr-0  mt-2 sm:mt-0 absolute right-[-10px] top-[-30px] p-3 border z-10 bg-white">
              <BiMoneyWithdraw size={30} />
            </span>
          </div>
        </div>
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
              placeholder={t("ENTER_YEAR")}
              onChange={(e) => setSelectedYear(e.target.value)}
              maxLength={4}
            />
          </div>
          <button type="button" onClick={handleGraphApiCall} className="bg-gradientTo text-sm px-6 flex gap-2 mt-5 ml-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
            <BiSearch size={18} /> {t("O_SEARCH")}
          </button>
          <button type="button" onClick={handleReset} className="bg-gradientTo text-sm px-6 flex gap-2 ml-3 mt-5 py-2 rounded-lg items-center border border-transparent text-white hover:bg-DarkBlue sm:w-auto w-1/2">
            <BiReset size={18} /> {t("O_RESET")}
          </button>
        </div>

        <div className="dark:bg-gray-900 dark:border sale_report grid grid-cols-1 gap-5 mb-7 bg-white p-4 md:grid-cols-2">
          <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="col-span-1">
              <h4 className="font-medium text-lg dark:text-white">{t("EXPENDITURE_BY_TOURIST")}</h4>
              <Chart options={userRegistrationGraph.options} series={userRegistrationGraph.series} type="line" height="600" />
            </div>
            <div className="col-span-1">
              <h4 className="font-medium text-lg dark:text-white">{t("EARNINGS_IN_GBP")}</h4>
              <Chart options={earningsInGBP.options} series={earningsInGBP.series} type="line" height="600" />
            </div>
            <div className="col-span-1">
              <h4 className="font-medium text-lg dark:text-white">{t("EARNINGS_IN_EURO")}</h4>
              <Chart options={earningsInEUR.options} series={earningsInEUR.series} type="line" height="600" />
            </div>
            <div className="col-span-1">
              <h4 className="font-medium text-lg dark:text-white">{t("ORDER_MANAGER")}</h4>
              <Chart options={orderManager.options} series={orderManager.series} type="line" height="600" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
