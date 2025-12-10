// utils/orderAllowedMap.js
export const allowed = {
  created: ["confirmed", "processing", "packed"],
  confirmed: ["processing", "packed"],
  processing: ["packed", "shipped"],
  packed: ["shipped"],
  shipped: ["out_for_delivery", "delivered"],
  out_for_delivery: ["delivered"],
  delivered: [],
  cancelled: [],
  returned: []
};
