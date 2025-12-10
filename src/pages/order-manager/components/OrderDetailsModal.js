import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    FiArrowLeft, FiPackage, FiTruck, FiUser, FiMapPin, FiCreditCard,
    FiCalendar, FiTag, FiDollarSign, FiCheckCircle, FiClock, FiAlertCircle,
    FiShoppingBag, FiPercent, FiCopy, FiPrinter, FiMail, FiBox, FiShoppingCart,
    FiHome, FiPhone, FiMail as FiEmail, FiGlobe, FiHash, FiEdit2
} from 'react-icons/fi';
import { BiReceipt, BiCalendarCheck, BiPackage as BiBox } from 'react-icons/bi';
import { TbTruckDelivery, TbCurrencyRupee } from 'react-icons/tb';
import { MdOutlinePayment, MdOutlineLocalShipping } from 'react-icons/md';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime'; // Add this
import StatusBadge from '../components/StatusBadge';
import { formatCurrency, formatDate, formatDateTime } from '../utils/formatters';
import apiPath from 'utils/apiPath';
import { apiGet } from 'utils/apiFetch';

const OrderDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        fetchOrderDetails();
    }, [id]);

    const fetchOrderDetails = async () => {
        try {
            setLoading(true);
            const response = await apiGet(`${apiPath.orderDetails}/${id}`);

            if (response.status === 200) {
                // Extract data from response.results
                const orderData = response.data?.results || response.data;
                setOrder(orderData);
            } else {
                setError('Failed to fetch order details');
            }
        } catch (err) {
            setError(err.message || 'Error loading order details');
        } finally {
            setLoading(false);
        }
    };

    const formatAddress = (address) => {
        if (!address) return 'No address provided';
        const parts = [
            address.line1,
            address.line2,
            address.landmark,
            `${address.city}, ${address.state}`,
            address.country,
            address.postalCode && `PIN: ${address.postalCode}`
        ].filter(Boolean);
        return parts.join(', ');
    };

    const copyToClipboard = (text, message = 'Copied to clipboard!') => {
        navigator.clipboard.writeText(text);
        alert(message);
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'paid': return <FiCheckCircle className="w-5 h-5 text-green-600" />;
            case 'pending': return <FiClock className="w-5 h-5 text-yellow-600" />;
            case 'failed': return <FiAlertCircle className="w-5 h-5 text-red-600" />;
            default: return <FiClock className="w-5 h-5 text-gray-600" />;
        }
    };

    // if (loading) {
    //     return (
    //         <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
    //             <div className="text-center">
    //                 <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto"></div>
    //                 <p className="mt-6 text-lg font-medium text-gray-700">Loading Order Details</p>
    //                 <p className="text-gray-500 mt-2">Fetching order #{id?.slice(-8)}...</p>
    //             </div>
    //         </div>
    //     );
    // }

    if (error || !order) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
                    <div className="text-red-500 mb-6 flex justify-center">
                        <FiAlertCircle className="w-20 h-20" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 text-center mb-3">Order Not Found</h2>
                    <p className="text-gray-600 text-center mb-2">{error || 'The order you are looking for does not exist.'}</p>
                    <p className="text-gray-500 text-sm text-center mb-8">Order ID: #{id?.slice(-8)}</p>
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => navigate(-1)}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2"
                        >
                            <FiArrowLeft className="w-5 h-5" />
                            Back to Orders
                        </button>
                        <button
                            onClick={fetchOrderDetails}
                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                        >
                            Retry Loading
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header with Back Button */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors mb-4"
                    >
                        <FiArrowLeft className="w-5 h-5" />
                        Back to Orders
                    </button>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Order Details</h1>
                            <div className="flex flex-wrap items-center gap-3 mt-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full">
                                    <FiHash className="w-4 h-4 text-gray-600" />
                                    <span className="font-mono font-semibold text-gray-800">#{order._id?.slice(-8).toUpperCase()}</span>
                                </div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                                    <FiCalendar className="w-4 h-4" />
                                    <span className="font-medium">{formatDate(order.createdAt)}</span>
                                </div>
                                <StatusBadge status={order.status} />
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => copyToClipboard(order._id, 'Order ID copied!')}
                                className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                            >
                                <FiCopy className="w-4 h-4" />
                                Copy ID
                            </button>
                            <button
                                onClick={() => window.print()}
                                className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                            >
                                <FiPrinter className="w-4 h-4" />
                                Print
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Order Summary */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Status Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <FiPackage className="w-6 h-6 text-blue-600" />
                                    Order Status & Timeline
                                </h2>
                                <div className="flex items-center gap-2">
                                    {getStatusIcon(order.paymentStatus)}
                                    <span className={`font-semibold ${order.paymentStatus === 'paid' ? 'text-green-700' : 'text-yellow-700'}`}>
                                        {order.paymentStatus?.toUpperCase()}
                                    </span>
                                </div>
                            </div>

                            {/* Timeline */}
                      {/* Timeline */}
<div className="relative pl-8">
    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-green-500"></div>
    {order.statusHistory?.map((history, index) => {
        const isFirst = index === 0;
        const isLast = index === order.statusHistory.length - 1;
        
        return (
            <div key={history._id} className="relative mb-6 last:mb-0">
                <div className={`absolute left-4 transform -translate-x-1/2 ${
                    isFirst 
                        ? 'w-5 h-5 bg-blue-600 ring-4 ring-blue-100 rounded-full' 
                        : isLast
                        ? 'w-5 h-5 bg-green-600 ring-4 ring-green-100 rounded-full animate-pulse'
                        : 'w-4 h-4 bg-blue-500 ring-2 ring-blue-100 rounded-full'
                }`}></div>
                <div className={`bg-gray-50 rounded-xl p-4 border ${
                    isFirst ? 'border-blue-200 shadow-sm' : 
                    isLast ? 'border-green-200 shadow-sm' : 
                    'border-gray-200'
                }`}>
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-gray-900 capitalize">{history.status}</h4>
                            {isLast && (
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                    Current
                                </span>
                            )}
                            {isFirst && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                    Started
                                </span>
                            )}
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-700">{formatDateTime(history.createdAt)}</p>
                            <p className="text-xs text-gray-500 mt-1">
                                {dayjs(history.createdAt).format('hh:mm A')}
                            </p>
                        </div>
                    </div>
                    <p className="text-gray-600 text-sm mt-1">{history.comment}</p>
                </div>
            </div>
        );
    })}
</div>
                        </div>

                        {/* Order Items Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <FiShoppingBag className="w-6 h-6 text-blue-600" />
                                Order Items ({order.items?.length || 0})
                            </h2>

                            <div className="space-y-4">
                                {order.items?.map((item, index) => (
                                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:bg-white transition-colors">
                                        <div className="relative">
                                            {item.thumbnail ? (
                                                <img
                                                    src={item.thumbnail}
                                                    alt={item.productName}
                                                    className="w-20 h-20 rounded-lg object-cover border"
                                                />
                                            ) : (
                                                <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                                    <BiBox className="w-10 h-10 text-gray-400" />
                                                </div>
                                            )}
                                            <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                                {item.quantity}
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <h4 className="font-semibold text-gray-900">{item.productName || 'Unnamed Product'}</h4>
                                            <div className="flex flex-wrap gap-3 mt-2">
                                                {item.sku && (
                                                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                                                        SKU: {item.sku}
                                                    </span>
                                                )}
                                                <span className="text-sm text-gray-600">Unit Price: {formatCurrency(item.price)}</span>
                                                {item.attributes?.map((attr, idx) => (
                                                    <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                                                        {attr.value}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-xl font-bold text-gray-900">{formatCurrency(item.lineTotal)}</p>
                                            <p className="text-sm text-gray-600">{item.quantity} × {formatCurrency(item.price)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="space-y-6">
                        {/* Customer Information Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <FiUser className="w-6 h-6 text-blue-600" />
                                Customer Details
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center">
                                        <FiUser className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{order.shippingAddress?.fullName}</p>
                                        <p className="text-sm text-gray-600">{order.shippingAddress?.email}</p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <FiPhone className="w-4 h-4 text-gray-500" />
                                        <span>{order.shippingAddress?.phone}</span>
                                    </div>

                                    <div className="pt-3 border-t border-gray-200">
                                        <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                            <FiHome className="w-5 h-5 text-gray-500" />
                                            Shipping Address
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">{formatAddress(order.shippingAddress)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Information Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <FiCreditCard className="w-6 h-6 text-blue-600" />
                                Payment Details
                            </h2>

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Payment Method</p>
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 bg-blue-50 rounded-lg">
                                                {order.paymentMethod === 'CARD' ? (
                                                    <FiCreditCard className="w-5 h-5 text-blue-600" />
                                                ) : (
                                                    <TbCurrencyRupee className="w-5 h-5 text-green-600" />
                                                )}
                                            </div>
                                            <span className="font-medium text-gray-900">{order.paymentMethod || 'COD'}</span>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Payment Status</p>
                                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {getStatusIcon(order.paymentStatus)}
                                            <span className="font-medium">{order.paymentStatus?.toUpperCase()}</span>
                                        </div>
                                    </div>
                                </div>

                                {order.paymentIntentId && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Payment ID</p>
                                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                                            <code className="font-mono text-sm text-gray-900 truncate">
                                                {order.paymentIntentId?.slice(-12)}
                                            </code>
                                            <button
                                                onClick={() => copyToClipboard(order.paymentIntentId)}
                                                className="p-1 text-gray-400 hover:text-blue-600"
                                            >
                                                <FiCopy className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {order.paymentAttemptAt && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Payment Attempt</p>
                                        <p className="font-medium text-gray-900">{formatDateTime(order.paymentAttemptAt)}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Order Summary Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-medium text-gray-900">{formatCurrency(order.subTotal)}</span>
                                </div>

                                {order.discountAmount > 0 && (
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Discount</span>
                                        <span className="font-medium text-green-600">-{formatCurrency(order.discountAmount)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-medium text-gray-900">{formatCurrency(order.shippingAmount || 0)}</span>
                                </div>

                                {order.taxAmount > 0 && (
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Tax</span>
                                        <span className="font-medium text-gray-900">{formatCurrency(order.taxAmount)}</span>
                                    </div>
                                )}

                                {order.codCharges > 0 && (
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-gray-600">COD Charges</span>
                                        <span className="font-medium text-gray-900">{formatCurrency(order.codCharges)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between items-center pt-3 border-t border-gray-300">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-bold text-gray-900">{formatCurrency(order.finalAmount)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Information Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <FiTruck className="w-6 h-6 text-blue-600" />
                                Shipping Details
                            </h2>

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Shipping Method</p>
                                        <p className="font-medium text-gray-900 capitalize">{order.shippingMethod || 'Standard'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Shipping Status</p>
                                        <div className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                                            <FiTruck className="w-4 h-4" />
                                            <span className="font-medium capitalize">{order.shippingStatus || 'Pending'}</span>
                                        </div>
                                    </div>
                                </div>

                                {order.trackingNumber && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Tracking Number</p>
                                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                                            <code className="font-mono text-sm text-gray-900">{order.trackingNumber}</code>
                                            <button
                                                onClick={() => copyToClipboard(order.trackingNumber, 'Tracking number copied!')}
                                                className="p-1 text-gray-400 hover:text-blue-600"
                                            >
                                                <FiCopy className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {order.courierName && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Courier</p>
                                        <p className="font-medium text-gray-900">{order.courierName}</p>
                                    </div>
                                )}

                                {order.deliveryEstimate && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Estimated Delivery</p>
                                        <p className="font-medium text-gray-900">{order.deliveryEstimate}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Information Footer */}
                <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Order Information</h3>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p>Order Placed: {formatDateTime(order.placedAt)}</p>
                                <p>Order Created: {formatDateTime(order.createdAt)}</p>
                                <p>Last Updated: {formatDateTime(order.updatedAt)}</p>
                                <p>Order Type: {order.orderType || 'Regular'}</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Merchant Information</h3>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p>Merchant ID: {order.merchantId?.slice(-8)}</p>
                                {order.parentOrderId && (
                                    <p>Parent Order: {order.parentOrderId?.slice(-8)}</p>
                                )}
                                <p>User ID: {order.userId?.slice(-8)}</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2">Additional Details</h3>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p>Coupon: {order.couponCode || 'No coupon applied'}</p>
                                <p>Settlement: {order.isSettled ? 'Settled' : 'Pending'}</p>
                                {order.settledAt && <p>Settled At: {formatDateTime(order.settledAt)}</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailsPage;