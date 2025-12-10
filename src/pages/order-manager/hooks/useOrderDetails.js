// hooks/useOrderDetails.js
import { useQuery } from '@tanstack/react-query';
import { apiGet } from 'utils/apiFetch';
import apiPath from 'utils/apiPath';

export const fetchOrderDetails = async (orderId) => {
    const response = await apiGet(`${apiPath.orderDetails}/${orderId}`);
    
    if (response.status === 200 || response.success) {
        return response.data?.results || response.data;
    }
    
    throw new Error('Failed to fetch order details');
};

export const useOrderDetails = (orderId) => {
    return useQuery({
        queryKey: ['orderDetails', orderId],
        queryFn: () => fetchOrderDetails(orderId),
        enabled: !!orderId, // Only fetch when we have an ID
        staleTime: 300000, // 5 minutes
    });
};