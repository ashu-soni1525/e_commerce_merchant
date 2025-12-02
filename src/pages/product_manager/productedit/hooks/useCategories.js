import { useQuery } from "@tanstack/react-query";
import { apiGet } from "utils/apiFetch";
import apiPath from "utils/apiPath";

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await apiGet(apiPath.categoryListForProduct);
      return res.data.results;
    },
  });
};
