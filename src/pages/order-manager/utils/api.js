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
  const response = await apiPut(`${apiPath.updateOrderStatus}${orderId}/status`, {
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

// export const useUpdateOrderStatus = () => {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: updateOrderStatus,
//     onSuccess: () => {
//       // Invalidate and refetch orders
//       queryClient.invalidateQueries(['orders'])
//     },
//     onError: (error) => {
//       console.error('Failed to update status:', error);
//     }
//   });
// };

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateOrderStatus,
    onMutate: async (variables) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries(['orders']);
      
      // Snapshot the previous value
      const previousOrders = queryClient.getQueryData(['orders']);
      
      // Optimistically update to the new value
      queryClient.setQueryData(['orders'], (old) => {
        if (!old) return old;
        
        return old.map(order => {
          if (order._id === variables.orderId) {
            return {
              ...order,
              status: variables.status,
              // Add any other fields that might be updated
            };
          }
          return order;
        });
      });
      
      // Return context with the snapshotted value
      return { previousOrders };
    },
    onSuccess: () => {
      // Invalidate and refetch to ensure data consistency
      queryClient.invalidateQueries(['orders']);
    },
    onError: (error, variables, context) => {
      // Rollback to the previous value on error
      if (context?.previousOrders) {
        queryClient.setQueryData(['orders'], context.previousOrders);
      }
      console.error('Failed to update status:', error);
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries(['orders']);
    }
  });
};