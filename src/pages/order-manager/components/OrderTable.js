import { useState, useMemo } from 'react';
import { FiEye, FiPackage, FiTruck, FiCheckCircle, FiClock, FiXCircle, FiDollarSign } from 'react-icons/fi';
import { BiCalendar } from 'react-icons/bi';
import StatusBadge from './StatusBadge';
import StatusMenu from './StatusMenu';
import { formatCurrency, formatDate, formatDateTime, timeAgo, truncateText } from '../utils/formatters';
// import { paymentStatusColors, paymentMethodLabels } from '../utils/allowedStatusMap';
// import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const OrdersTable = ({
    orders = [],
    isLoading = false,
    onOrderSelect,
    className = ''
}) => {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const navigate = useNavigate();
    // Payment status icon
    const getPaymentIcon = (paymentStatus) => {
        switch (paymentStatus) {
            case 'paid':
                return <FiCheckCircle className="w-4 h-4 text-green-600" />;
            case 'failed':
                return <FiXCircle className="w-4 h-4 text-red-600" />;
            default:
                return <FiClock className="w-4 h-4 text-yellow-600" />;
        }
    };

    console.log("onorderselect", onOrderSelect);
    // Payment method icon
    const getPaymentMethodIcon = (method) => {
        switch (method) {
            case 'CARD':
                return <FiDollarSign className="w-4 h-4 text-blue-600" />;
            case 'COD':
                return <FiPackage className="w-4 h-4 text-orange-600" />;
            case 'UPI':
                return <div className="w-4 h-4 bg-purple-600 rounded flex items-center text-[10px] justify-center">
                    <span className="text-white text-xs font-bold">U</span>
                </div>;
            default:
                return <FiDollarSign className="w-4 h-4 text-gray-600" />;
        }
    };

    //   if (isLoading) {
    //     return (
    //       <div className="bg-white rounded-xl border border-gray-200 p-8">
    //         <div className="text-center">
    //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
    //           <p className="mt-4 text-gray-600">Loading orders...</p>
    //         </div>
    //       </div>
    //     );
    //   }

    if (orders.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center text-[10px] justify-center mx-auto mb-4">
                    <FiPackage className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                    When you receive orders from customers, they will appear here.
                </p>
            </div>
        );
    }

    return (
        <div className={`bg-white rounded-xl border border-gray-200 overflow-visible ${className}`}>
   <div className="overflow-x-auto  overflow-visible">{/* Add relative here */}
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Order Details
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Customer
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Items
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Amount
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-200">
                        {orders.map((order) => (
                            <tr
                                key={order._id}
                                className="hover:bg-gray-50 relative transition-colors group"
                            >
                                {/* Order Details */}
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center text-[10px] space-x-2">
                                            <div className="font-mono font-semibold text-[12px] text-gray-900">
                                                #{order._id.slice(-8).toUpperCase()}
                                            </div>
                                            {order.couponCode && (
                                                <span className="inline-flex items-center text-[10px] px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                                    {order.couponCode}
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center text-[10px] space-x-4 text-[10px] text-gray-600">
                                            <div className="flex items-center text-[10px]">
                                                <BiCalendar className="w-4 h-4 mr-1" />
                                                {formatDate(order.createdAt)}
                                            </div>
                                            {/* <div className="flex items-center text-[10px]">
                        {getPaymentMethodIcon(order.paymentMethod)}
                        <span className="ml-1">
                          {paymentMethodLabels[order.paymentMethod] || order.paymentMethod}
                        </span>
                      </div> */}
                                        </div>

                                        <div className="text-[10px] text-gray-500">
                                            {timeAgo(order.createdAt)}
                                        </div>
                                    </div>
                                </td>

                                {/* Customer */}
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="font-medium text-[12px] text-gray-900">
                                            {order.shippingAddress.fullName}
                                        </div>
                                        <div className="text-[10px] text-gray-600">
                                            {order.shippingAddress.phone}
                                        </div>
                                        <div className="text-[10px] text-gray-500 truncate max-w-[180px]">
                                            {order.shippingAddress.city}, {order.shippingAddress.state}
                                        </div>
                                    </div>
                                </td>

                                {/* Items */}
                                <td className="px-6 py-4">
                                    <div className="flex items-start space-x-3">
                                        {order.items[0]?.thumbnail ? (
                                            <img
                                                src={order.items[0].thumbnail}
                                                alt={order.items[0].productName}
                                                className="w-12 h-12 rounded-lg object-cover border"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center text-[10px] justify-center">
                                                <FiPackage className="w-6 h-6 text-gray-400" />
                                            </div>
                                        )}

                                        <div className="flex-1 min-w-0">
                                            <div className="font-medium text-[12px] text-gray-900 truncate">
                                                {order.items[0].productName}
                                            </div>
                                            <div className="text-[10px] text-gray-600">
                                                {order.items.length} item{order.items.length > 1 ? 's' : ''}
                                                {order.items.length > 1 && (
                                                    <span className="ml-1 text-gray-500">
                                                        +{order.items.length - 1} more
                                                    </span>
                                                )}
                                            </div>
                                            {order.items[0].sku && (
                                                <div className="text-[10px] text-gray-500 mt-1">
                                                    SKU: {order.items[0].sku}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </td>

                                {/* Amount */}
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="font-semibold text-[12px] text-gray-900">
                                            {formatCurrency(order.totalAmount)}
                                        </div>

                                        {order.discountAmount > 0 && (
                                            <div className="text-[10px] text-gray-600">
                                                <span className="line-through mr-2">
                                                    {formatCurrency(order.subTotal)}
                                                </span>
                                                <span className="text-green-600">
                                                    -{formatCurrency(order.discountAmount)}
                                                </span>
                                            </div>
                                        )}

                                        {/* <div className="flex items-center text-[10px] space-x-2">
                      {getPaymentIcon(order.paymentStatus)}
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        paymentStatusColors[order.paymentStatus] || 'bg-gray-100 text-gray-800'
                      }`}>
                        {order.paymentStatus}
                      </span>
                    </div> */}
                                    </div>
                                </td>

                                {/* Status */}
                                <td className="px-6 py-4">
                                    <div className="space-y-2">
                                        <StatusBadge status={order.status} />

                                        {order.trackingNumber && (
                                            <div className="text-xs text-gray-600">
                                                <div className="flex items-center text-[10px]">
                                                    <FiTruck className="w-3 h-3 mr-1" />
                                                    Track: {order.trackingNumber}
                                                </div>
                                            </div>
                                        )}

                                        {order.courierName && (
                                            <div className="text-[10px] text-gray-500">
                                                Via {order.courierName}
                                            </div>
                                        )}
                                    </div>
                                </td>

                                {/* Actions */}
                                <td className="px-6 py-4">
                                    <div className="flex items-center text-[10px] space-x-2 relative">

                                        <button
                                            onClick={() => {
                                                // if (order?._id && onOrderSelect) {
                                                //     onOrderSelect(order._id); 
                                                // }
                                                navigate(`/order/view/${order._id}`);

                                            }}
                                            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                                            title="View Details"
                                        >
                                            <FiEye className="w-5 h-5" />
                                        </button>

                                        <div>
                                            <StatusMenu
                                            order={order}
                                            onStatusChange={(newStatus) => {
                                                console.log(`Order ${order._id} status changed to ${newStatus}`);
                                            }}
                                        />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer with summary */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="flex items-center text-[10px] justify-between text-[10px] text-gray-600">
                    <div>
                        Showing <span className="font-semibold">{orders.length}</span> orders
                    </div>
                    <div>
                        Total: <span className="font-semibold">
                            {formatCurrency(orders.reduce((sum, order) => sum + order.totalAmount, 0))}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrdersTable;