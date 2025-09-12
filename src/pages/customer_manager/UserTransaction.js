import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import PropTypes from "prop-types";
import OSearch from "components/reusable/OSearch";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import { BiReset } from "react-icons/bi";
import Pagination from "pages/Pagination";
import UserTransactionTable from "./UserTransactionTable";

const UserTransaction = ({ users }) => {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [transaction, setTransaction] = useState();


  const [paginationObj ,setPaginationObj] = useState({
    page: 1,
    pageCount: 1,
    pageRangeDisplayed: 10,
  });
  const [filterData, setFilterData] = useState({
    status: "",
    searchkey: "",
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });
  const [sort, setSort] = useState({
    sortKey: "createdAt",
    sortType: "desc",
  });

  const handlePageClick = (event) => {
    const newPage = event.selected + 1;
    setPage(newPage);
  };

  const handleReset = () => {
    setFilterData({
      status: "",
      searchkey: "",
      startDate: "",
      endDate: "",
      isReset: true,
      isFilter: false,
    });
    setPage(1);
    setSearchTerm("");
  };

  const handleDateChange = (start, end) => {
    setFilterData({
      ...filterData,
      isReset: false,
      startDate: start,
      endDate: end,
      isFilter: true,
    });
    setPage(1);
  };

  const getTransactionData = () => {
    try {
      setTransaction([]);
    } catch (err) { }
  };

  useEffect(() => {
    getTransactionData();
  }, [filterData, sort, page]);

  useEffect(() => {
    if (!isInitialized) {
      setIsInitialized(true);
    } else if (searchTerm || !filterData?.isReset) {
      setPage(1);
      setFilterData({
        ...filterData,
        isReset: false,
        searchkey: debouncedSearchTerm ? debouncedSearchTerm : "",
        isFilter: debouncedSearchTerm ? true : false,
      });
    }
  }, [debouncedSearchTerm]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchTerm]);



  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-LightBlue">
        <div className="px-3 py-4">
          <div className="bg-white border rounded-lg border-[#E9EDF9] dark:bg-slate-800">
            {/* filter section */}
            <div className='flex justify-between text-sm text-black px-4 font-semibold  p-4 mb-4 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400' role="alert">
              <div className=''>
                <label className=' mb-2 text-gray-900 dark:text-white'> {t('O_USER_NAME')}</label>: <span className='mx-2'>{users?.fullName}</span>
                <div className='text-sm text-black font-semibold text-sm  rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400'>
                  <label className=''>{t('O_MOBILE')}</label>: <span className='text-blue-800 mx-3'>{users ? users?.mobile : 'N/A'}</span>
                </div>
                <div className='text-sm text-black font-semibold '>
                  <label> {t('O_EMAIL_ID')}</label>: <span className='text-blue-800 mx-7'>{users ? users?.email?.toLocaleLowerCase() : 'N/A'}</span>
                </div>
              </div>

              <div className="justify-end pr-3">
                <div>
                  {t('WALLET_BALANCE')}
                  <strong className="ps-2 text-blue" style={{ color: "#0ea5e9" }}>
                  {users?.walletBalance ? `${users?.walletBalance?.toFixed(2)}` : 0.00}
                  </strong>
                  {/* <div>
                    {t('GOLD_COIN_BALANCE')}
                    <strong className="ps-2 text-blue" style={{ color: "#0ea5e9" }}>
                      {users?.totalGoldCoins.toFixed(2)}
                    </strong>
                  </div> */}
                </div>
              </div>
            </div>
            <form className="border-b 2xl:flex gap-2 border-b-[#E3E3E3] px-4 py-3 flex-wrap justify-between">
              <div className="col-span-2 flex flex-wrap  items-center">
                <div className="flex lg:pt-0 items-center pt-3 flex-wrap justify-center mb-2 2xl:mb-0">
                  <div className="relative flex items-center mb-3">
                    <OSearch searchTerm={searchTerm} placeholder={t("Search By Transaction ID")} setSearchTerm={setSearchTerm} />
                  </div>
                  <ODateRangePicker handleDateChange={handleDateChange} isReset={filterData?.isReset} setIsReset={setFilterData} />
                  {/* <div className="flex items-center  ml-3 mb-3">
                    <OSelect
                      name="status"
                      value={filterData?.status}
                      onChange={(e) => statusPage(e)}
                      options={transactionStatus}
                      placeholder="O_ALL"
                      t={t}
                    />
                  </div> */}
                  <button
                    type="button"
                    title={t("O_RESET")}
                    onClick={handleReset}
                    className="bg-buttongradient text-sm px-6 flex gap-2 ml-3 mb-3 py-2 rounded-lg items-center border border-transparent text-white hover:bg-buttongradient sm:w-auto w-1/2"
                  >
                    <BiReset size={18} /> {t("O_RESET")}
                  </button>
                </div>
              </div>

              <div className="lg:pt-0 pt-2">
                <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">
                  {t("O_SEARCH")}
                </label>
              </div>
            </form>
            <UserTransactionTable
              transaction={transaction}
              page={page}
              setSort={setSort}
              sort={sort}
              pageSize={pageSize}
              setPage={setPage}
              filterData={filterData}
              paginationObj={paginationObj}
              setPaginationObj={setPaginationObj}
            />
            {paginationObj?.totalItems ? <Pagination handlePageClick={handlePageClick} options={paginationObj} page={page} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
};

UserTransaction.propTypes = {
  users: PropTypes.object.isRequired,
};

export default UserTransaction;
