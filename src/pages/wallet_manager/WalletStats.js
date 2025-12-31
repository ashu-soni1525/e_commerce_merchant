// WalletStats.jsx
import React from "react";
import { useTranslation } from "react-i18next";

const WalletStats = ({ wallet, stats, user }) => {
    const { t } = useTranslation();

    const formatCurrency = (amount, currency = "INR") => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const statCards = [
        {
            title: "Available Balance",
            value: formatCurrency(wallet.availableBalance, wallet.currency),
            icon: "💰",
            color: "bg-green-50 border-green-200 text-green-700",
            subtext: "Ready for payouts",
            highlight: true
        },
        {
            title: "Pending Balance",
            value: formatCurrency(wallet.pendingBalance, wallet.currency),
            icon: "⏳",
            color: "bg-yellow-50 border-yellow-200 text-yellow-700",
            subtext: "Awaiting settlement"
        },
        // {
        //     title: "In Transit",
        //     value: formatCurrency(wallet.inTransitBalance, wallet.currency),
        //     icon: "🚚",
        //     color: "bg-blue-50 border-blue-200 text-blue-700",
        //     subtext: "Processing payments"
        // },
        // {
        //     title: "Reserve Balance",
        //     value: formatCurrency(wallet.reserveBalance, wallet.currency),
        //     icon: "🔒",
        //     color: "bg-gray-50 border-gray-200 text-gray-700",
        //     subtext: "Held for security"
        // },
        {
            title: "Total Credited",
            value: formatCurrency(stats.totalCredited, wallet.currency),
            icon: "⬆️",
            color: "bg-emerald-50 border-emerald-200 text-emerald-700",
            subtext: "All-time credits"
        },
        // {
        //     title: "Total Debited",
        //     value: formatCurrency(stats.totalDebited, wallet.currency),
        //     icon: "⬇️",
        //     color: "bg-rose-50 border-rose-200 text-rose-700",
        //     subtext: "All-time debits"
        // },
        {
            title: "Total Payouts",
            value: formatCurrency(stats.totalPayouts, wallet.currency),
            icon: "💸",
            color: "bg-purple-50 border-purple-200 text-purple-700",
            subtext: "Paid to you"
        },
        // {
        //     title: "Last Settlement",
        //     value: formatDate(wallet.lastSettlementAt),
        //     icon: "🔄",
        //     color: "bg-indigo-50 border-indigo-200 text-indigo-700",
        //     subtext: wallet.lastSettlementAt ? "Latest settlement" : "No settlements yet"
        // }
    ];

    return (
        <div className="bg-bg rounded-xl shadow-sm p-6 mb-6 border">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-xl font-semibold text-text">Wallet Overview</h3>
                    <p className="text-text mt-1">Real-time balance and transaction summary</p>
                </div>
                {/* <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${wallet.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : wallet.status === 'suspended'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                        {wallet.status === 'active' ? '🟢' : wallet.status === 'suspended' ? '🔴' : '🟡'}
                        {wallet.status?.toUpperCase()}
                    </span>
                    {user?.businessName && (
                        <span className="text-sm text-gray-600">
                            {user.businessName}
                        </span>
                    )}
                </div> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((card, index) => (
                    <div
                        key={index}
                        className={`${card.color} border rounded-xl p-4 ${card.highlight ? 'ring-2 ring-green-200' : ''}`}
                    >
                        <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                                <p className="text-sm font-medium opacity-80">{card.title}</p>
                                <p className="text-2xl font-bold mt-2">{card.value}</p>
                                <p className="text-xs mt-2 opacity-75">{card.subtext}</p>
                            </div>
                            <span className="text-2xl ml-2">{card.icon}</span>
                        </div>

                        {card.title === "Available Balance" && wallet.availableBalance > 0 && (
                            <div className="mt-4 pt-3 border-t border-opacity-20">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="opacity-75">Minimum payout:</span>
                                    <span className="font-medium">{formatCurrency(500, wallet.currency)}</span>
                                </div>
                                <div className="mt-1 flex items-center justify-between text-xs">
                                    <span className="opacity-75">Next settlement:</span>
                                    <span className="font-medium">Daily</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Additional info */}
            <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                        <p className="text-sm text-text">Last Payout</p>
                        <p className="font-medium mt-1 text-text">
                            {wallet.lastPayoutAt ? formatDate(wallet.lastPayoutAt) : 'Never'}
                        </p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-text">Total Paid Out</p>
                        <p className="font-medium mt-1 text-text">
                            {formatCurrency(wallet.totalPaidOut, wallet.currency)}
                        </p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-text">Last Activity</p>
                        <p className="font-medium mt-1 text-text">
                            {wallet.lastActivityAt ? formatDate(wallet.lastActivityAt) : 'No activity'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WalletStats;