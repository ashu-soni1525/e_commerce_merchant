import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPut } from 'utils/apiFetch';
import apiPath from 'utils/apiPath';

// Fetch orders with pagination
// In useOrders hook, add logging:
// export const fetchOrders = async ({ page = 1, pageSize = 10, filters = {} } = {}) => {
//   console.log('Fetching orders from path:', apiPath.orderList);
//   console.log('Params:', { page, pageSize, filters });

//   const response = await apiGet(apiPath.orderList, {
//     page,
//     pageSize,
//     ...filters
//   });

//   console.log('API Response:', response);

//   if (response.status===200) {
//     console.log("heelo")
//     return {
//       orders: response?.data?.results || response.docs || [], // Try both 'results' and 'docs'
//       total: response.total || response.totalDocs || response.results?.length || 0,
//       page: response.page || page,
//       totalPages: response.totalPages || 1,
//       success: true
//     };
//   }

//   throw new Error(response.message || 'Failed to fetch orders');
// };
// In useOrders hook, update fetchOrders:
export const fetchOrders = async ({ page = 1, pageSize = 10, filters = {} } = {}) => {
  console.log('Fetching orders with:', { page, pageSize, filters });
  
  // Prepare API params - match your old code structure
  const params = {
    page,
    pageSize: pageSize,
    status: filters.status || '',
    startDate: filters.startDate || '',
    endDate: filters.endDate || '',
    keyword: filters.keyword || '',
    sortKey: "createdAt", // Default sort
    sortType: "desc", // Default sort type
    timezone: new Date().getTimezoneOffset(),
  };
  
  // Remove empty values
  Object.keys(params).forEach(key => {
    if (params[key] === '' || params[key] === undefined || params[key] === null) {
      delete params[key];
    }
  });
  
  const response = await apiGet(apiPath.orderList, params);
  
  console.log('API Response:', response);
  
  if (response.status === 200 || response.success) {
    const data = response.data || response;
    
    // Your API returns: data.results.results (nested array)
    // Extract orders from the nested structure
    let ordersArray = [];
    let total = 0;
    let currentPage = page;
    let totalPages = 1;
    
    if (data.results && data.results.results && Array.isArray(data.results.results)) {
      // New structure: data.results.results
      ordersArray = data.results.results;
      total = data.results.total || data.results.totalDocs || 0;
      currentPage = data.results.page || page;
      totalPages = data.results.totalPages || Math.ceil(total / pageSize) || 1;
    } else if (data.results && Array.isArray(data.results)) {
      // Direct array
      ordersArray = data.results;
      total = data.total || data.totalDocs || ordersArray.length;
      currentPage = data.page || page;
      totalPages = data.totalPages || Math.ceil(total / pageSize) || 1;
    } else if (Array.isArray(data)) {
      // Data is directly an array
      ordersArray = data;
      total = data.length;
    }
    
    return {
      orders: ordersArray,
      total: total,
      page: currentPage,
      totalPages: totalPages,
      success: true
    };
  }
  
  throw new Error(response.message || 'Failed to fetch orders');
};
// Update order status
export const updateOrderStatus = async ({ orderId, status, comment }) => {
    const response = await apiPut(`/merchant/orders/${orderId}/status`, {
        status,
        comment: comment || `Status changed to ${status}`
    });

    if (response.success) {
        return response.results;
    }

    throw new Error(response.message || 'Failed to update status');
};

// Main hook for orders
export const useOrders = ({ page = 1, pageSize = 10, filters = {} } = {}) => {
    return useQuery({
        queryKey: ['orders', page, pageSize, filters],
        queryFn: () => fetchOrders({ page, pageSize, filters }),
        keepPreviousData: true,
        staleTime: 5 * 60 * 1000, // 5 minutes
        cacheTime: 10 * 60 * 1000, // 10 minutes
        refetchOnWindowFocus: false,
    });
};

// Hook for updating order status
export const useUpdateOrderStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateOrderStatus,
        onMutate: async ({ orderId, status }) => {
            // Cancel any outgoing refetches
            await queryClient.cancelQueries(['orders']);

            // Get previous orders data
            const previousData = queryClient.getQueryData(['orders']);

            // Optimistically update the cache
            if (previousData?.orders) {
                queryClient.setQueryData(['orders'], old => ({
                    ...old,
                    orders: old.orders.map(order =>
                        order._id === orderId
                            ? {
                                ...order,
                                status,
                                statusHistory: [
                                    ...(order.statusHistory || []),
                                    {
                                        status,
                                        comment: `Status changed to ${status}`,
                                        createdAt: new Date().toISOString(),
                                        _id: `temp_${Date.now()}`
                                    }
                                ]
                            }
                            : order
                    )
                }));
            }

            return { previousData };
        },
        onError: (err, variables, context) => {
            // Rollback on error
            if (context?.previousData) {
                queryClient.setQueryData(['orders'], context.previousData);
            }
            console.error('Failed to update order status:', err);
        },
        onSuccess: (data, variables) => {
            console.log(`Order ${variables.orderId} status updated to ${variables.status}`);
        },
        onSettled: () => {
            // Refetch to ensure data is fresh
            queryClient.invalidateQueries(['orders']);
        }
    });
};

// Hook for order statistics
export const useOrderStats = () => {
    const { data } = useOrders({ pageSize: 1000 }); // Get all orders for stats

    const calculateStats = (orders = []) => {
        const total = orders.length;
        const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
        const avgOrderValue = total > 0 ? totalRevenue / total : 0;

        // Payment status breakdown
        const paymentStats = {
            paid: orders.filter(o => o.paymentStatus === 'paid').length,
            pending: orders.filter(o => o.paymentStatus === 'pending').length,
            failed: orders.filter(o => o.paymentStatus === 'failed').length
        };

        // Order status breakdown
        const statusStats = {};
        orders.forEach(order => {
            statusStats[order.status] = (statusStats[order.status] || 0) + 1;
        });

        // Payment method breakdown
        const paymentMethodStats = {};
        orders.forEach(order => {
            paymentMethodStats[order.paymentMethod] = (paymentMethodStats[order.paymentMethod] || 0) + 1;
        });

        // Today's orders
        const today = new Date().toISOString().split('T')[0];
        const todayOrders = orders.filter(order =>
            new Date(order.createdAt).toISOString().split('T')[0] === today
        );

        return {
            total,
            totalRevenue,
            avgOrderValue,
            paymentStats,
            statusStats,
            paymentMethodStats,
            todayOrders: todayOrders.length,
            todayRevenue: todayOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0)
        };
    };

    return {
        ...calculateStats(data?.orders || []),
        isLoading: !data
    };
};