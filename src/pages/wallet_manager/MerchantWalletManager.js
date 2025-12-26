// MerchantWalletManager.jsx
import React, { useState, useEffect, useContext } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import OSearch from "components/reusable/OSearch";
import ODateRangePicker from "components/shared/datePicker/ODateRangePicker";
import Pagination from "../Pagination";
import WalletHistoryTable from "./WalletHistoryTable";
import { apiGet, apiPost } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import useToastContext from "hooks/useToastContext";
import WalletStats from "./WalletStats";
import AuthContext from "context/AuthContext";
import MerchantSupport from "pages/merchant-support/ MerchantSupport";
import PayoutRequestsTable from "./PayoutRequestTable";

const MerchantWalletManager = () => {
    const { t } = useTranslation();
    const notification = useToastContext();
    const queryClient = useQueryClient();
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState("history");
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterData, setFilterData] = useState({
        status: "",
        startDate: "",
        endDate: "",
        direction: "",
        type: "",
        isReset: false,
    });

    // Payout modal state
    const [showPayoutModal, setShowPayoutModal] = useState(false);
    const [payoutForm, setPayoutForm] = useState({
        amount: "",
        method: "bank_transfer",
        notes: "",
    });
    const [formErrors, setFormErrors] = useState({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    // Fetch wallet details and history for the logged-in merchant
    const {
        data: walletData,
        isFetching: walletLoading,
        refetch: refetchWallet,
    } = useQuery({
        queryKey: ["merchant-wallet", page, pageSize, filterData, searchTerm],
        queryFn: async () => {
            const payload = {
                page,
                limit: pageSize,
                status: filterData.status,
                direction: filterData.direction,
                type: filterData.type,
                keyword: searchTerm,
                startDate: filterData.startDate,
                endDate: filterData.endDate,
            };

            const res = await apiGet(
                apiPath.merchantWallet,
                payload
            );

            if (!res?.data?.success) throw new Error(res?.data?.message || "Error fetching wallet details");

            return {
                wallet: res.data.results.wallet,
                history: res.data.results.history || [],
                total: res.data.total || 0,
                stats: res.data.results.wallet?.stats || null,
            };

        },
        keepPreviousData: true,
        onError: (err) => notification.error(err.message),
    });

    const {
        data: payoutData,
        isFetching: payoutLoading,
        refetch: refetchPayouts,
    } = useQuery({
        queryKey: ["merchant-payoutlist", page, pageSize],
        enabled: activeTab === "payouts",
        queryFn: async () => {
            const res = await apiGet(apiPath.merchantPayoutList, {
                page,
                limit: pageSize,
            });

            if (!res?.data?.success) {
                throw new Error(res?.data?.message || "Error fetching payout list");
            }

            return {
                payouts: res.data.results.items || [],
                total: res.data.results.total || 0,
            };

        },
        keepPreviousData: true,
        onError: (err) => notification.error(err.message),
    });



    // Payout request mutation
    const payoutMutation = useMutation({
        mutationFn: async (payoutData) => {
            const res = await apiPost(apiPath.merchantPayoutReq, payoutData);
            if (!res?.data?.success) throw new Error(res?.data?.message || "Payout request failed");
            return res.data;
        },
        onSuccess: (data) => {
            notification.success(data?.message || "Payout request submitted successfully!");
            setShowPayoutModal(false);
            setPayoutForm({ amount: "", method: "bank_transfer", notes: "" });
            setFormErrors({});
            // Refresh wallet data
            queryClient.invalidateQueries({ queryKey: ["merchant-wallet"] });
        },
        onError: (err) => {
            notification.error(err.message || "Failed to submit payout request");
        },
    });

    // Handlers
    const handlePageClick = (event) => setPage(event.selected + 1);

    useEffect(() => {
        const id = setTimeout(() => {
            setPage(1);
        }, 400);
        return () => clearTimeout(id);
    }, [searchTerm, filterData]);

    const handleReset = () => {
        setSearchTerm("");
        setFilterData({
            status: "",
            startDate: "",
            endDate: "",
            direction: "",
            type: "",
            isReset: true,
        });
        setPage(1);
        queryClient.invalidateQueries({ queryKey: ["merchant-wallet"] });
    };

    const handleRefresh = () => {
        if (activeTab === "history") {
            refetchWallet();
        } else {
            refetchPayouts();
        }
        notification.success(t("WALLET_DATA_REFRESHED"));
    };

    const handleDownloadStatement = () => {
        notification.info("Download feature coming soon");
    };

    const handleRequestPayout = () => {
        if (!walletData?.wallet?.availableBalance || walletData.wallet.availableBalance <= 0) {
            notification.error("Insufficient balance for payout");
            return;
        }
        setShowPayoutModal(true);
        // Pre-fill with max available amount (or leave empty)
        // setPayoutForm(prev => ({ ...prev, amount: walletData.wallet.availableBalance }));
    };

    const handlePayoutFormChange = (e) => {
        const { name, value } = e.target;
        setPayoutForm(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    const validatePayoutForm = () => {
        const errors = {};
        const availableBalance = walletData?.wallet?.availableBalance || 0;
        const minPayoutAmount = 100; // Minimum payout amount

        if (!payoutForm.amount) {
            errors.amount = "Amount is required";
        } else if (isNaN(payoutForm.amount) || parseFloat(payoutForm.amount) <= 0) {
            errors.amount = "Amount must be a positive number";
        } else if (parseFloat(payoutForm.amount) > availableBalance) {
            errors.amount = `Amount cannot exceed available balance of ${formatCurrency(availableBalance)}`;
        } else if (parseFloat(payoutForm.amount) < minPayoutAmount) {
            errors.amount = `Minimum payout amount is ${formatCurrency(minPayoutAmount)}`;
        }

        if (!payoutForm.method) {
            errors.method = "Payment method is required";
        }

        return errors;
    };

    const formatCurrency = (amount) => {
        const currency = walletData?.wallet?.currency || "INR";
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    };

    const handlePayoutSubmit = (e) => {
        e.preventDefault();
        const errors = validatePayoutForm();

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        const payoutData = {
            merchantId: walletData?.wallet?.merchantId,
            amount: parseFloat(payoutForm.amount),
            method: payoutForm.method,
            notes: payoutForm.notes || "",
        };

        payoutMutation.mutate(payoutData);
    };

    const handleSetMaxAmount = () => {
        const availableBalance = walletData?.wallet?.availableBalance || 0;
        setPayoutForm(prev => ({ ...prev, amount: availableBalance }));
        if (formErrors.amount) {
            setFormErrors(prev => ({ ...prev, amount: "" }));
        }
    };

    const payoutMethods = [
        { value: "bank_transfer", label: "Bank Transfer", icon: "🏦" },
        { value: "upi", label: "UPI", icon: "📱" },
        // { value: "paypal", label: "PayPal", icon: "💳" },
        // { value: "razorpay", label: "Razorpay", icon: "💸" },
    ];

    const getMethodLabel = (value) => {
        const method = payoutMethods.find(m => m.value === value);
        return method ? `${method.icon} ${method.label}` : value;
    };


    const transactionHistory = walletData?.history;


    return (
        <div className="p-4">
            {/* Payout Request Modal */}

            {showPayoutModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-semibold text-gray-900">Request Payout</h3>
                                <button
                                    onClick={() => {
                                        setShowPayoutModal(false);
                                        setFormErrors({});
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-blue-800">Available Balance</span>
                                    <span className="text-lg font-bold text-blue-900">
                                        {formatCurrency(walletData?.wallet?.availableBalance || 0)}
                                    </span>
                                </div>
                                <div className="text-xs text-blue-600">
                                    Minimum payout amount: {formatCurrency(100)}
                                </div>
                            </div>

                            <form onSubmit={handlePayoutSubmit}>
                                <div className="space-y-4">
                                    {/* Amount Input */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Amount to Withdraw *
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                name="amount"
                                                value={payoutForm.amount}
                                                onChange={handlePayoutFormChange}
                                                className={`w-full p-3 border rounded-lg pr-24 ${formErrors.amount
                                                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                                    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                                                    }`}
                                                placeholder="Enter amount"
                                                step="0.01"
                                                min="0"
                                                max={walletData?.wallet?.availableBalance || 0}
                                            />
                                            <button
                                                type="button"
                                                onClick={handleSetMaxAmount}
                                                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-medium px-3 py-1.5 rounded"
                                            >
                                                MAX
                                            </button>
                                        </div>
                                        {formErrors.amount && (
                                            <p className="mt-1 text-sm text-red-600">{formErrors.amount}</p>
                                        )}
                                        <div className="mt-2 text-xs text-gray-500">
                                            Available: {formatCurrency(walletData?.wallet?.availableBalance || 0)}
                                        </div>
                                    </div>

                                    {/* Payment Method */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Payment Method *
                                        </label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {payoutMethods.map((method) => (
                                                <button
                                                    key={method.value}
                                                    type="button"
                                                    onClick={() => {
                                                        setPayoutForm(prev => ({ ...prev, method: method.value }));
                                                        if (formErrors.method) {
                                                            setFormErrors(prev => ({ ...prev, method: "" }));
                                                        }
                                                    }}
                                                    className={`p-3 border rounded-lg text-center transition-colors ${payoutForm.method === method.value
                                                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                                                        : 'border-gray-300 hover:border-gray-400'
                                                        }`}
                                                >
                                                    <div className="text-lg mb-1">{method.icon}</div>
                                                    <div className="text-sm font-medium">{method.label}</div>
                                                </button>
                                            ))}
                                        </div>
                                        {formErrors.method && (
                                            <p className="mt-1 text-sm text-red-600">{formErrors.method}</p>
                                        )}
                                    </div>

                                    {/* Notes */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Notes (Optional)
                                        </label>
                                        <textarea
                                            name="notes"
                                            value={payoutForm.notes}
                                            onChange={handlePayoutFormChange}
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
                                            placeholder="Add any notes about this payout request"
                                            rows="3"
                                        />
                                    </div>

                                    {/* Summary */}
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Withdrawal Amount:</span>
                                                <span className="font-medium">
                                                    {payoutForm.amount ? formatCurrency(parseFloat(payoutForm.amount)) : formatCurrency(0)}
                                                </span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Payment Method:</span>
                                                <span className="font-medium">{getMethodLabel(payoutForm.method)}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Remaining Balance:</span>
                                                <span className="font-medium">
                                                    {payoutForm.amount
                                                        ? formatCurrency((walletData?.wallet?.availableBalance || 0) - parseFloat(payoutForm.amount))
                                                        : formatCurrency(walletData?.wallet?.availableBalance || 0)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Processing Info */}
                                    <div className="text-xs text-gray-500 bg-yellow-50 p-3 rounded-lg">
                                        <div className="flex items-start gap-2">
                                            <svg className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span>
                                                Payouts are processed within 2-3 business days. A processing fee may apply depending on your payment method.
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3 pt-4">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowPayoutModal(false);
                                                setFormErrors({});
                                            }}
                                            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={payoutMutation.isLoading}
                                            className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {payoutMutation.isLoading ? (
                                                <span className="flex items-center justify-center gap-2">
                                                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Processing...
                                                </span>
                                            ) : "Submit Request"}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-semibold">My Wallet</h2>
                    <p className="text-gray-600 mt-1">
                        Manage your wallet balance and transaction history
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleRequestPayout}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={!walletData?.wallet?.availableBalance || walletData?.wallet?.availableBalance <= 0}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Request Payout
                    </button>
                    <button
                        onClick={handleDownloadStatement}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Download Statement
                    </button>
                    <button
                        onClick={handleRefresh}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        {t("REFRESH")}
                    </button>
                </div>
            </div>

            {/* Wallet Stats Section */}
            {walletLoading ? (
                <div className="bg-white p-8 rounded-lg shadow-sm mb-6 text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="mt-2 text-gray-600">Loading wallet details...</p>
                </div>
            ) : walletData?.wallet && walletData?.stats ? (
                <div className="mb-6">
                    <WalletStats
                        wallet={walletData.wallet}
                        stats={walletData.stats}
                        user={user}
                        onRequestPayout={handleRequestPayout}
                    />
                </div>
            ) : (
                <div className="bg-white p-8 rounded-lg shadow-sm mb-6 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Wallet Not Activated</h3>
                    <p className="text-gray-500 mb-4">
                        Your wallet has not been activated yet. Please contact support.
                    </p>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
                        Contact Support
                    </button>
                </div>
            )}

            {/* Filters and History Table */}
            {walletData?.wallet && (
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    {/* ... rest of your existing JSX for filters and table ... */}
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-semibold">Transaction History</h3>
                        <div className="text-sm text-gray-600">
                            Showing {walletData?.history?.length || 0} transactions
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-4 border-b mb-6">
                        <button
                            onClick={() => setActiveTab("history")}
                            className={`pb-2 px-1 text-sm font-medium border-b-2 transition ${activeTab === "history"
                                ? "border-blue-600 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            All History
                        </button>

                        <button
                            onClick={() => setActiveTab("payouts")}
                            className={`pb-2 px-1 text-sm font-medium border-b-2 transition ${activeTab === "payouts"
                                ? "border-blue-600 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            Payout Requests
                        </button>
                    </div>


                    {/* <WalletHistoryTable
                        history={walletData?.history || []}
                        isLoading={walletLoading}
                        currency={walletData?.wallet?.currency || "INR"}
                    /> */}
                    {activeTab === "history" && (
                        <>
                            <WalletHistoryTable
                                history={transactionHistory}
                                isLoading={walletLoading}
                                currency={walletData?.wallet?.currency || "INR"}
                            />

                            {transactionHistory.length > 0 && (
                                <Pagination
                                    handlePageClick={handlePageClick}
                                    page={page}
                                    options={{
                                        page,
                                        pageCount: Math.ceil(transactionHistory.length / pageSize),
                                        totalItems: transactionHistory.length,
                                        perPageItem: pageSize,
                                    }}
                                />
                            )}
                        </>
                    )}

                    {activeTab === "payouts" && (
                        <>
                            <PayoutRequestsTable
                                payouts={payoutData?.payouts || []}
                                isLoading={payoutLoading}
                                currency={walletData?.wallet?.currency || "INR"}
                            />

                            {(payoutData?.total || 0) > 0 && (
                                <Pagination
                                    handlePageClick={handlePageClick}
                                    page={page}
                                    options={{
                                        page,
                                        pageCount: Math.ceil(
                                            (payoutData?.total || 0) / pageSize
                                        ),
                                        totalItems: payoutData?.total || 0,
                                        perPageItem: pageSize,
                                    }}
                                />
                            )}
                        </>
                    )}



                    {/* {walletData?.history?.length > 0 && (
                        <div className="mt-6">
                            <Pagination
                                handlePageClick={handlePageClick}
                                page={page}
                                options={{
                                    page: page,
                                    pageCount: Math.ceil((walletData?.history?.length || 0) / pageSize),
                                    totalItems: walletData?.history?.length || 0,
                                    perPageItem: walletData?.history?.length || 0,
                                }}
                            />
                        </div>
                    )} */}

                    {!walletLoading && (!walletData?.history || walletData.history.length === 0) && (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions yet</h3>
                            <p className="text-gray-500 max-w-md mx-auto mb-6">
                                You don't have any transactions in your wallet yet. Once you receive payments or make payouts, they will appear here.
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Quick Info Section */}

        </div>
    );
};

export default MerchantWalletManager;