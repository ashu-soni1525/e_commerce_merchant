
import { useState, useMemo, useEffect } from 'react';
import { useOrders } from './hooks/useOrders';
import OrdersTable from './components/OrderTable';
import StatusBadge from './components/StatusBadge';
import { statusLabels, statusColors } from './utils/allowedStatusMap';
import { FiSearch, FiFilter, FiDownload, FiRefreshCw, FiPackage, FiCheckCircle, FiTruck, FiXCircle, FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from 'react-icons/fi';
import { BiCalendar } from 'react-icons/bi';
import dayjs from 'dayjs';
import ODateRangePicker from 'components/shared/datePicker/ODateRangePicker';
import OrderDetailsModal from './components/OrderDetailsModal';

const OrdersPage = () => {
    // State for filters
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [dateRange, setDateRange] = useState({ start: null, end: null });
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
const [selectedOrderId, setSelectedOrderId] = useState(null);
const [isModalOpen, setIsModalOpen] = useState(false);

const handleOrderSelect = (orderId) => {
    setSelectedOrderId(orderId);
    setIsModalOpen(true);
};

    // Debounced search term
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

    // Prepare filters object to pass to API
    const filters = useMemo(() => {
        const filterObj = {};

        // Add status filter (if not 'all')
        if (statusFilter && statusFilter !== 'all') {
            filterObj.status = statusFilter;
        }

        // Add date range filter
        // if (dateRange.start && dateRange.end) {
        //     filterObj.startDate = dayjs(dateRange.start).format('YYYY-MM-DD');
        //     filterObj.endDate = dayjs(dateRange.end).format('YYYY-MM-DD');
        // }
// ✅ works for start-only AND start+end
if (dateRange.start) {
  filterObj.startDate = dayjs(dateRange.start).format('YYYY-MM-DD');
}

if (dateRange.end) {
  filterObj.endDate = dayjs(dateRange.end).format('YYYY-MM-DD');
}

        // Add search filter
        if (debouncedSearchTerm.trim()) {
            filterObj.keyword = debouncedSearchTerm.trim();
        }

        return filterObj;
    }, [statusFilter, dateRange, debouncedSearchTerm]);

    // Use the orders hook with filters
    const {
        data: ordersData,
        isLoading,
        error,
        refetch
    } = useOrders({
        page,
        pageSize,
        filters
    });

    // Extract orders from response
    const orders = useMemo(() => {
        return ordersData?.orders || ordersData?.results || [];
    }, [ordersData]);

    // Extract pagination info
    const paginationInfo = useMemo(() => {
        return {
            currentPage: page,
            totalPages: ordersData?.totalPages || 1,
            totalItems: ordersData?.total || 0,
            itemsPerPage: pageSize,
            hasNextPage: page < (ordersData?.totalPages || 1),
            hasPreviousPage: page > 1,
            startItem: ((page - 1) * pageSize) + 1,
            endItem: Math.min(page * pageSize, ordersData?.total || 0)
        };
    }, [page, pageSize, ordersData]);

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            setPage(1); // Reset to first page when search changes
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    console.log("Current filters:", filters);
    console.log("Pagination info:", paginationInfo);
    console.log("ordersdata", ordersData);
    console.log("orders", orders);

    // Handle page change
    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= paginationInfo.totalPages) {
            setPage(newPage);
            // Scroll to top when page changes
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Handle page size change
    const handlePageSizeChange = (e) => {
        const newSize = parseInt(e.target.value);
        setPageSize(newSize);
        setPage(1); // Reset to first page when page size changes
    };

    // Handle date range change
    const handleDateRangeChange = (start, end) => {
        setDateRange({ start, end });
        setPage(1); // Reset to first page when date filter changes
    };

    // Handle status filter change
    const handleStatusFilterChange = (value) => {
        setStatusFilter(value);
        setPage(1); // Reset to first page when status filter changes
    };

    // Generate page numbers for pagination buttons
// Simple and reliable version
const generatePageNumbers = () => {
    const totalPages = paginationInfo.totalPages;
    const currentPage = page;
    
    if (totalPages <= 5) {
        // Show all pages if 5 or less
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    
    const pages = [1];
    
    if (currentPage > 3) {
        pages.push('...');
    }
    
    // Calculate which pages to show around current page
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    
    for (let i = start; i <= end; i++) {
        pages.push(i);
    }
    
    if (currentPage < totalPages - 2) {
        pages.push('...');
    }
    
    if (totalPages > 1) {
        pages.push(totalPages);
    }
    
    // Remove duplicates
    return [...new Set(pages)];
};

    // Calculate stats
    const stats = useMemo(() => {
        const total = orders.length;
        const totalAmount = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
        const paidOrders = orders.filter(o => o.paymentStatus === 'paid').length;
        const pendingOrders = orders.filter(o => o.paymentStatus === 'pending').length;

        const statusCounts = {};
        orders.forEach(order => {
            statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
        });

        return { total, totalAmount, paidOrders, pendingOrders, statusCounts };
    }, [orders]);

    // if (isLoading) {
    //     return (
    //         <div className="flex items-center justify-center min-h-screen">
    //             <div className="text-center">
    //                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
    //                 <p className="mt-4 text-gray-600">Loading orders...</p>
    //             </div>
    //         </div>
    //     );
    // }

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-red-600 mb-4">Error loading orders</div>
                <button
                    onClick={() => refetch()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <>
        <div className="min-h-screen bg-bg text-text p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Order Management</h1>
                    <p className="text-text mt-2">Manage and track all customer orders</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-bg rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-text">Total Orders</p>
                                <p className="text-2xl font-bold text-text">{paginationInfo.totalItems.toLocaleString()}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                                <FiPackage className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-bg text-text rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-text">Page Results</p>
                                <p className="text-2xl font-bold text-text">{orders.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                                <FiCheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-bg text-text rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-text">Current Page</p>
                                <p className="text-2xl font-bold text-text">{page}</p>
                            </div>
                            <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                                <FiTruck className="w-6 h-6 text-yellow-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-bg rounded-xl p-6 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-text">Total Pages</p>
                                <p className="text-2xl font-bold text-text">{paginationInfo.totalPages}</p>
                            </div>
                            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                                <FiXCircle className="w-6 h-6 text-red-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters Bar */}
                <div className="bg-bg text-text rounded-xl p-4 md:p-6 shadow-sm border mb-6">
                      <div className="relative flex-1 max-w-md mb-4">
                            <FiSearch className="absolute left-1 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search orders by ID, customer, product..."
                                className="w-full pl-6 bg-bg pr-4 py-2 border placeholder:text-xs border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        {/* Search */}
                      

                        {/* Filters */}
                        <div className="flex flex-wrap items-center gap-3">
                            {/* Status Filter */}
                            <div className="relative">
                                <select
                                    className="appearance-none bg-bg border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                    value={statusFilter}
                                    onChange={(e) => handleStatusFilterChange(e.target.value)}
                                >
                                    <option value="all">All Status</option>
                                    {Object.keys(statusLabels).map(status => (
                                        <option key={status} value={status}>
                                            {statusLabels[status]}
                                        </option>
                                    ))}
                                </select>
                                <FiFilter className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                            </div>

                            {/* Date Range */}
                            <div className="flex md:block items-center gap-2">
                                {/* <input
                                    type="date"
                                    value={dateRange.start || ''}
                                    onChange={(e) => handleDateRangeChange(e.target.value, dateRange.end)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                    placeholder="Start Date"
                                />
                                <span className="text-gray-500">to</span>
                                <input
                                    type="date"
                                    value={dateRange.end || ''}
                                    onChange={(e) => handleDateRangeChange(dateRange.start, e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                    placeholder="End Date"
                                /> */}
                                <ODateRangePicker
                                    handleDateChange={handleDateRangeChange}
                                    startDate={dateRange.start}
                                    endDate={dateRange.end}
                                />
                            </div>

                            {/* Page Size Selector */}
                            <div className="relative">
                                <select
                                    className="appearance-none bg-bg border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                    value={pageSize}
                                    onChange={handlePageSizeChange}
                                >
                                    <option value="5">5 per page</option>
                                    <option value="10">10 per page</option>
                                    <option value="20">20 per page</option>
                                    <option value="50">50 per page</option>
                                    <option value="100">100 per page</option>
                                </select>
                            </div>

                            {/* Export Button */}
                            {/* <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                <FiDownload className="w-5 h-5" />
                                <span>Export</span>
                            </button> */}

                            {/* Refresh Button */}
                            <button
                                onClick={() => refetch()}
                                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                title="Refresh"
                            >
                                <FiRefreshCw className="w-5 h-5" />
                            </button>

                            {/* Reset Filters Button */}
                            <button
                                onClick={() => {
                                    setSearchTerm('');
                                    setStatusFilter('all');
                                    setDateRange({ start: null, end: null });
                                    setPage(1);
                                }}
                                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                <FiRefreshCw className="w-4 h-4" />
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Status Quick Filters */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        <button
                            onClick={() => handleStatusFilterChange('all')}
                            className={`px-3 py-1 rounded-full text-sm ${statusFilter === 'all' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-text '}`}
                        >
                            All ({paginationInfo.totalItems})
                        </button>
                        {Object.entries(stats.statusCounts).map(([status, count]) => (
                            <button
                                key={status}
                                onClick={() => handleStatusFilterChange(status)}
                                className={`px-3 py-1 rounded-full text-sm ${statusFilter === status ? statusColors[status] : 'bg-gray-100 text-text '}`}
                            >
                                {statusLabels[status]} ({count})
                            </button>
                        ))}
                    </div>

                    {/* Active Filters Display */}
                    {(statusFilter !== 'all' || dateRange.start || searchTerm) && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="flex items-center gap-2 text-sm">
                                <span className="font-medium">Active Filters:</span>
                                {statusFilter !== 'all' && (
                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                                        Status: {statusLabels[statusFilter] || statusFilter}
                                    </span>
                                )}
                                {dateRange.start && dateRange.end && (
                                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                        Date: {dayjs(dateRange.start).format('MMM D')} - {dayjs(dateRange.end).format('MMM D')}
                                    </span>
                                )}
                                {searchTerm && (
                                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                                        Search: "{searchTerm}"
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Orders Table */}
                <div className="bg-bg text-text rounded-xl p-4 md:p-6 shadow-sm border mb-6">
                    <div className="md:flex  items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-text">Orders</h2>
                        <div className="text-sm text-text">
                            Showing {paginationInfo.startItem} to {paginationInfo.endItem} of {paginationInfo.totalItems} orders
                            {paginationInfo.totalItems === 0 && ' - No orders found'}
                        </div>
                    </div>

                    <OrdersTable
                        orders={orders}
                        isLoading={isLoading}
                          onOrderSelect={handleOrderSelect}
                    />
                </div>

                {/* Pagination Component */}
                {paginationInfo.totalPages > 1 && (
                    <div className="bg-bg text-text rounded-xl p-4 shadow-sm border">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            {/* Page Info */}
                            <div className="text-sm text-text">
                                Showing <span className="font-semibold">{paginationInfo.startItem}-{paginationInfo.endItem}</span> of{' '}
                                <span className="font-semibold">{paginationInfo.totalItems.toLocaleString()}</span> orders
                            </div>

                            {/* Pagination Controls */}
                            <div className="flex items-center space-x-1">
                                {/* First Page */}
                                <button
                                    onClick={() => handlePageChange(1)}
                                    disabled={page === 1}
                                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 disabled:hover:bg-transparent"
                                    title="First Page"
                                >
                                    <FiChevronsLeft className="w-4 h-4" />
                                </button>

                                {/* Previous Page */}
                                <button
                                    onClick={() => handlePageChange(page - 1)}
                                    disabled={page === 1}
                                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 disabled:hover:bg-transparent"
                                    title="Previous Page"
                                >
                                    <FiChevronLeft className="w-4 h-4" />
                                </button>

                                {/* Page Numbers */}
                                <div className="flex items-center space-x-1">
                                    {generatePageNumbers().map((pageNum, index) => (
                                        pageNum === '...' ? (
                                            <span key={`ellipsis-${index}`} className="px-3 py-2 text-text">
                                                ...
                                            </span>
                                        ) : (
                                            <button
                                                key={pageNum}
                                                onClick={() => handlePageChange(pageNum)}
                                                className={`w-10 h-10 flex items-center justify-center rounded-lg border ${page === pageNum
                                                        ? 'bg-blue-600 border-blue-600 text-text'
                                                        : 'border-gray-300 text-text hover:bg-gray-50'
                                                    }`}
                                            >
                                                {pageNum}
                                            </button>
                                        )
                                    ))}
                                </div>

                                {/* Next Page */}
                                <button
                                    onClick={() => handlePageChange(page + 1)}
                                    disabled={page === paginationInfo.totalPages}
                                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 disabled:hover:bg-transparent"
                                    title="Next Page"
                                >
                                    <FiChevronRight className="w-4 h-4" />
                                </button>

                                {/* Last Page */}
                                <button
                                    onClick={() => handlePageChange(paginationInfo.totalPages)}
                                    disabled={page === paginationInfo.totalPages}
                                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 disabled:hover:bg-transparent"
                                    title="Last Page"
                                >
                                    <FiChevronsRight className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Page Size Selector (Mobile friendly) */}
                            {/* <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-700">Show:</span>
                                <select
                                    className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                    value={pageSize}
                                    onChange={handlePageSizeChange}
                                >
                                    <option value="5">5</option>
                                    <option value="10">10</option>
                                    <option value="20">20</option>
                                    <option value="50">50</option>
                                </select>
                                <span className="text-sm text-gray-700">per page</span>
                            </div> */}
                        </div>

                        {/* Jump to Page (Desktop only) */}
                        {/* <div className="hidden md:flex items-center justify-center mt-4 pt-4 border-t border-gray-100">
                            <span className="text-sm text-gray-700 mr-3">Go to page:</span>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="number"
                                    min="1"
                                    max={paginationInfo.totalPages}
                                    value={page}
                                    onChange={(e) => {
                                        const value = parseInt(e.target.value);
                                        if (!isNaN(value) && value >= 1 && value <= paginationInfo.totalPages) {
                                            handlePageChange(value);
                                        }
                                    }}
                                    className="w-20 px-3 py-1 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                />
                                <span className="text-sm text-gray-500">
                                    of {paginationInfo.totalPages}
                                </span>
                            </div>
                        </div> */}
                    </div>
                )}

                {/* Status Legend */}
                {/* <div className="mt-6 bg-white rounded-xl p-4 shadow-sm border">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Order Status Legend</h3>
                    <div className="flex flex-wrap gap-2">
                        {Object.keys(statusLabels).map(status => (
                            <div key={status} className="flex items-center gap-2">
                                <StatusBadge status={status} />
                                <span className="text-sm text-gray-600">{statusLabels[status]}</span>
                            </div>
                        ))}
                    </div>
                </div> */}
            </div>
         
        </div>
           
    </>
    );
};

export default OrdersPage;