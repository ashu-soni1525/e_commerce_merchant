import React, { useContext, useEffect, useState } from "react";
import { apiGet, apiPut } from "../../utils/apiFetch";
import apiPath from "../../utils/apiPath";
import Table from "./Table";
import dayjs from "dayjs";
import AuthContext from "context/AuthContext";
import useToastContext from "hooks/useToastContext";
import AnimatedComponent from "components/reusable/AnimatedComponent";

function EmailTemplate() {
  const { user } = useContext(AuthContext);
  const manager =
    user?.permission?.find((e) => e.manager === "email_manager") ?? {};
  const [emailTemplate, setEmailTemplate] = useState([]);
  const notification = useToastContext()

  const [filterData] = useState({
    category: "",
    searchkey: "",
    startDate: "",
    endDate: "",
    isReset: false,
    isFilter: false,
  });
  const [sort, setSort] = useState({
    sortBy: "updatedAt",
    sortType: "desc",
  });

  // get all email template function start
  const allEmailTemplate = async () => {
    try {
      const { category, startDate, endDate, searchkey } = filterData;
      const payload = {
        page: 1,
        pageSize: 10,
        status: category,
        startDate: startDate ? dayjs(startDate).format("YYYY-MM-DD") : null,
        endDate: endDate ? dayjs(endDate).format("YYYY-MM-DD") : null,
        keyword: searchkey?.trim(),
        sortKey: sort.sortKey,
        sortType: sort.sortType,
      };

      const path = apiPath.emailTemplate;
      const result = await apiGet(path, payload);
      const response = result?.data?.results;
      setEmailTemplate(response);

    } catch (error) {
      console.error("error in get all sub admin list==>>>>", error.message);
    }
  };


  const handelStatusChange = async (item) => {
    try {
      const payload = {
        status: item?.status === "inactive" ? "active" : "inactive",
      };
      const path = `${apiPath.emailStatus}/${item?._id}`;
      const result = await apiPut(path, payload);
      if (result?.status === 200) {
        notification.success(result?.data?.message);
        allEmailTemplate();
      }
    } catch (error) {
      console.error("error==>>>>", error.message);
    }
  };

  useEffect(() => {
    allEmailTemplate();
  }, [filterData, sort]);
  return (
    <div>
      <div className="bg-[#F9F9F9] dark:bg-slate-900">
        <div className="px-3 py-4">
          <div className="bg-white border border-[#E9EDF9] rounded-lg dark:bg-slate-800 dark:border-[#ffffff38] ">
            <AnimatedComponent>
              <Table
                handelStatusChange={handelStatusChange}
                emailTemplate={emailTemplate}
                allEmailTemplate={allEmailTemplate}
                setSort={setSort}
                sort={sort}
                manager={manager}
              />
            </AnimatedComponent>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailTemplate;
