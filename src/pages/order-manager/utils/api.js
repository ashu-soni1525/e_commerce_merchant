import { apiGet,apiPut } from 'utils/apiFetch';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiPath from 'utils/apiPath';

// Fetch orders
export const fetchOrders = async () => {
  const response = await apiGet(apiPath.orderList);
  if (response.success) {
    return response.results || [];
  }
  throw new Error(response.message || 'Failed to fetch orders');
};

// Update order status
export const updateOrderStatus = async ({ orderId, status, comment }) => {
  const response = await apiPut(`${apiPath.orderList}${orderId}/status`, {
    status,
    comment: comment || `Status changed to ${status}`
  });
  if (response.success) {
    return response.results;
  }
  throw new Error(response.message || 'Failed to update status');
};

// React Query hooks
export const useOrders = () => {
  return useQuery({
    queryKey: ['orders'],
    queryFn: fetchOrders,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateOrderStatus,
    onSuccess: () => {
      // Invalidate and refetch orders
      queryClient.invalidateQueries(['orders']);
    },
    onError: (error) => {
      console.error('Failed to update status:', error);
    }
  });
};