import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import WarehouseAdd from "./InventoryAdd";
import { apiGet } from "utils/apiFetch";
import apiPath from "utils/apiPath";

const WarehouseEdit = () => {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["warehouse", id],
    queryFn: () => apiGet(`${apiPath.getWarehouseById}/${id}`),
    enabled: !!id,
  });

  if (isLoading) return <p className="p-10">Loading...</p>;

  return (
    <WarehouseAdd
      selectedItem={data?.data?.results}
      type="edit"
    />
  );
};

export default WarehouseEdit;
