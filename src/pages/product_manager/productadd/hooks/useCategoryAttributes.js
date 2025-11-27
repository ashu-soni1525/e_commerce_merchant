// useCategoryAttributes.js
import { useQuery } from "@tanstack/react-query";
import apiPath from "utils/apiPath";
import { apiGet } from "utils/apiFetch";

export const useCategoryAttributes = (categoryId) => {
  return useQuery({
    queryKey: ["category-attributes", categoryId],

    // fetch only if category selected
    enabled: !!categoryId,

    queryFn: () =>
      apiGet(
        `${apiPath.productAttributes}/${categoryId}`
      ).then((res) => res.data.results.productAttributes),
  });
};
