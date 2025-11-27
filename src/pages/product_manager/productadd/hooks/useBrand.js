import { useQuery } from "@tanstack/react-query";
import { apiGet } from "utils/apiFetch";
import apiPath from "utils/apiPath";

export const useBrands = () => {
  return useQuery({
    queryKey: ["brands"],
    queryFn: async () => {
      const res = await apiGet(apiPath.brandListForProduct);
      return res.data.results;
    },
  });
};
