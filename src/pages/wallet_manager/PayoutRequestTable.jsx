import React from "react";

const PayoutRequestsTable = ({ payouts, isLoading, currency = "INR" }) => {
    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency,
        }).format(amount);

    if (isLoading) {
        return (
            <div className="text-center py-8">
                <div className="animate-spin h-8 w-8 border-b-2 border-blue-600 rounded-full mx-auto" />
            </div>
        );
    }

    if (!payouts || payouts.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                No payout requests found.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Method
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                            Notes
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y">
                    {payouts.map((payout) => (
                        <tr key={payout._id}>
                            <td className="px-6 py-4 text-sm">
                                {new Date(payout.createdAt).toLocaleString()}
                            </td>

                            <td className="px-6 py-4 text-sm font-medium text-red-600">
                                {formatCurrency(payout.amount)}
                            </td>

                            <td className="px-6 py-4 text-sm capitalize">
                                {payout.method?.replace("_", " ")}
                            </td>

                            <td className="px-6 py-4">
                                <span
                                    className={`px-2 py-1 rounded text-xs font-medium ${payout.status === "completed"
                                            ? "bg-green-100 text-green-700"
                                            : payout.status === "pending"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {payout.status}
                                </span>
                            </td>

                            <td className="px-6 py-4 text-sm text-gray-600">
                                {payout.notes || "-"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PayoutRequestsTable;
