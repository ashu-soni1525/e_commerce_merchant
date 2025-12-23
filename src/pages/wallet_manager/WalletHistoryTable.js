// WalletHistoryTable.jsx
import React from "react";
import { useTranslation } from "react-i18next";

const WalletHistoryTable = ({ history, isLoading, currency }) => {
    const { t } = useTranslation();

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: currency || "INR",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'failed': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getDirectionIcon = (direction) => {
        return direction === 'credit' ? '⬆️' : '⬇️';
    };

    if (isLoading) {
        return (
            <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p className="mt-2 text-gray-600">Loading transaction history...</p>
            </div>
        );
    }

    if (!history || history.length === 0) {
        return (
            <div className="text-center py-8 bg-white rounded-lg">
                <svg className="w-12 h-12 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No transactions</h3>
                <p className="mt-1 text-sm text-gray-500">
                    No transaction history found for the selected filters.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date & Time
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type & Direction
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Balance
                        </th>
                        {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Reference
                        </th> */}
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Description
                        </th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {history.map((transaction) => (
                        <tr key={transaction._id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {formatDate(transaction.createdAt)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                    <span className="mr-2">{getDirectionIcon(transaction.direction)}</span>
                                    <div>
                                        <div className="text-sm font-medium text-gray-900">
                                            {transaction.type?.replace(/_/g, ' ').toUpperCase()}
                                        </div>
                                        <div className="text-sm text-gray-500 capitalize">
                                            {transaction.direction}
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`text-sm font-medium ${
                                    transaction.direction === 'credit' 
                                        ? 'text-green-600' 
                                        : 'text-red-600'
                                }`}>
                                    {transaction.direction === 'credit' ? '+' : '-'}
                                    {formatCurrency(transaction.amount)}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                <div className="space-y-1">
                                    <div className="flex justify-between gap-2">
                                        <span className="text-gray-500">Before:</span>
                                        <span>{formatCurrency(transaction.balanceBefore)}</span>
                                    </div>
                                    <div className="flex justify-between gap-2">
                                        <span className="text-gray-500">After:</span>
                                        <span className="font-medium">{formatCurrency(transaction.balanceAfter)}</span>
                                    </div>
                                </div>
                            </td>
                            {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                <div className="space-y-1">
                                    <div className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                                        {transaction.referenceId?.substring(0, 8)}...
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        {transaction.referenceType}
                                    </div>
                                </div>
                            </td> */}
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                                    {transaction.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">
                                <div className="truncate" title={transaction.description}>
                                    {transaction.description}
                                </div>
                                {transaction.orderId && (
                                    <div className="text-xs text-gray-500 mt-1">
                                        Order: {transaction.orderId?.substring(0, 8)}...
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default WalletHistoryTable;