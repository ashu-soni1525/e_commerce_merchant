import React from 'react';
import { useParams } from 'react-router-dom';
import apiPath from 'utils/apiPath';
import { apiGet } from 'utils/apiFetch';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

export default function ProductVariantView() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const { data: variant, isLoading, isError } = useQuery({
        queryKey: ["product-variant-details", id],
        queryFn: async () => {
            const res = await apiGet(`${apiPath.productVariantDetail}/${id}`);
            if (!res?.data?.success) throw new Error("Failed to load variants");
            return res.data.results;
        },
    });

    // if (isLoading) {
    //     return (
    //         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    //             <div className="text-center">
    //                 <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
    //                 <p className="text-gray-600 text-lg">Loading variant details...</p>
    //             </div>
    //         </div>
    //     );
    // }

    if (isError || !variant) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Variant Not Found</h2>
                    <p className="text-gray-600 mb-6">The requested product variant could not be loaded or doesn't exist.</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
                    >
                        Return to Previous Page
                    </button>
                </div>
            </div>
        );
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        }).format(amount);
    };

    const getStatusConfig = (status) => {
        const config = {
            active: { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', label: 'Active', icon: '✓' },
            inactive: { color: 'bg-red-50 text-red-700 border-red-200', label: 'Inactive', icon: '⨯' },
            pending: { color: 'bg-amber-50 text-amber-700 border-amber-200', label: 'Pending', icon: '⧗' },
            rejected: { color: 'bg-red-50 text-red-700 border-red-200', label: 'Rejected', icon: '!' }
        };
        return config[status] || config.inactive;
    };

    const getBooleanConfig = (value) => ({
        color: value ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200',
        label: value ? 'Yes' : 'No',
        icon: value ? '✓' : '⨯'
    });

    const statusConfig = getStatusConfig(variant.status);

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-8">
                        <button
                                onClick={() => navigate(-1)}
                                className="group flex items-center space-x-2 px-4 py-2.5 text-gray-600 hover:text-gray-900 transition-all duration-200 rounded-lg hover:bg-white hover:shadow-md border border-gray-200"
                            >
                                <svg className="w-5 h-5 transform group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                <span className="font-medium text-sm">Back</span>
                            </button>
                    <div className="flex items-center justify-center">
                      
                    

                        <div className="text-center">
                            <h1 className="text-2xl font-bold  text-gray-900 mb-1">Product Variant</h1>
                            <p className="text-gray-500 text-sm">SKU: {variant.sku} • ID: {variant._id.slice(-8)}</p>
                        </div>

                        {/* <div className="flex space-x-3">
                            <button className="px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium text-sm shadow-sm">
                                Edit
                            </button>
                            <button className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium text-sm shadow-lg hover:shadow-xl">
                                Manage Stock
                            </button>
                        </div> */}
                    </div>
                        <div className="flex items-center space-x-4 justify-end">
                          
                            <div className="h-6 w-px bg-gray-300"></div>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${statusConfig.color}`}>
                                <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5"></span>
                                {statusConfig.label}
                            </span>
                        </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Main Content - 3/4 width */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Product Overview Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900 mb-2">{variant.productInfo?.title}</h2>
                                    <p className="text-gray-600 text-sm">Product ID: {variant.productId?.slice(-8)}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(variant.price)}</div>
                                    <div className="flex items-center space-x-2 text-sm">
                                        <span className="text-gray-500 line-through">{formatCurrency(variant.mrp)}</span>
                                        <span className="bg-red-50 text-red-700 px-2 py-1 rounded-full font-medium">
                                            {variant.discountPercent}% OFF
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Variant Details</h3>
                                    <div className="space-y-3">
                                        <DetailItem label="SKU" value={variant.sku} />
                                        <DetailItem label="Barcode" value={variant.barcode} />
                                        <DetailItem label="SKU Type" value={variant.skuType} />
                                        <DetailItem label="Max Order Qty" value={variant.maxOrderQty} />
                                    </div>
                                </div>
                                
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Attributes</h3>
                                    <div className="space-y-3">
                                        {variant.attributesDetailed?.map((attr, index) => (
                                            <div key={index} className="flex items-center justify-between py-2">
                                                <span className="text-sm font-medium text-gray-600 capitalize">
                                                    {attr.attributeInfo?.name}
                                                </span>
                                                <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                                                    {attr.value}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Pricing & Inventory Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">Pricing & Inventory</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                <MetricCard
                                    label="Maximum Retail Price"
                                    value={formatCurrency(variant.mrp)}
                                    trend="base"
                                />
                                <MetricCard
                                    label="Selling Price"
                                    value={formatCurrency(variant.price)}
                                    trend="positive"
                                />
                                <MetricCard
                                    label="Discount Applied"
                                    value={`${variant.discountPercent}%`}
                                    trend="negative"
                                />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <InfoBadge label="Returnable" value={variant.isReturnable} />
                                <InfoBadge label="Replaceable" value={variant.isReplaceable} />
                                <InfoBadge label="Fragile" value={variant.fragile} />
                                <InfoBadge label="Temp Controlled" value={variant.temperatureControlled} />
                            </div>
                        </div>

                        {/* Physical Specifications Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-6">Physical Specifications</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Weights & Measures</h3>
                                    <div className="space-y-4">
                                        <SpecItem label="Product Weight" value={`${variant.weight}g`} />
                                        <SpecItem label="Package Weight" value={`${variant.packageWeight}g`} />
                                        <SpecItem label="Country of Origin" value={variant.countryOfOrigin} />
                                    </div>
                                </div>
                                
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Dimensions</h3>
                                    <div className="space-y-4">
                                        <DimensionBox label="Product Dimensions" dimensions={variant.dimensions} />
                                        <DimensionBox label="Package Dimensions" dimensions={variant.packageDimensions} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - 1/4 width */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <ActionButton icon="📝" label="Edit Variant" />
                                <ActionButton icon="📊" label="View Analytics" />
                                <ActionButton icon="🔄" label="Update Status" />
                                <ActionButton icon="📦" label="Manage Stock" />
                                <ActionButton icon="🎯" label="Promote" />
                            </div>
                        </div> */}

                        {/* Product Specifications */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                            <div className="space-y-3">
                                <SidebarItem label="Material" value={variant.material} />
                                <SidebarItem label="Capacity" value={variant.capacity} />
                                <SidebarItem label="Flavor" value={variant.flavor} />
                                <SidebarItem label="Scent" value={variant.scent} />
                                <SidebarItem label="Pack Of" value={variant.packOf} />
                                <SidebarItem label="Unit Count" value={variant.unitCount} />
                                <SidebarItem label="Unit Name" value={variant.unitName} />
                            </div>
                        </div>

                        {/* Compliance & Dates */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance & Timeline</h3>
                            <div className="space-y-3">
                                <SidebarItem label="HSN Code" value={variant.hsnCode} />
                                <SidebarItem label="GST Rate" value={`${variant.gstPercent}%`} />
                                <SidebarItem label="Batch No." value={variant.batchNumber} />
                                <SidebarItem label="Model No." value={variant.modelNumber} />
                                <SidebarItem label="Serial No." value={variant.serialNumber} />
                                <TimelineItem label="Manufactured" date={variant.manufacturedDate} />
                                <TimelineItem label="Expires" date={variant.expiryDate} />
                                <TimelineItem label="Created" date={variant.createdAt} />
                                <TimelineItem label="Updated" date={variant.updatedAt} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Reusable Components
const DetailItem = ({ label, value }) => (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-sm font-medium text-gray-900">{value || '—'}</span>
    </div>
);

const MetricCard = ({ label, value, trend }) => {
    const trendColors = {
        positive: 'text-emerald-600',
        negative: 'text-red-600', 
        base: 'text-gray-600'
    };
    
    return (
        <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600 mb-2">{label}</p>
            <p className={`text-xl font-bold ${trendColors[trend]}`}>{value}</p>
        </div>
    );
};

const InfoBadge = ({ label, value }) => {
    const config = getBooleanConfig(value);
    return (
        <div className="text-center">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${config.color}`}>
                {config.icon} {label}
            </span>
        </div>
    );
};

const SpecItem = ({ label, value }) => (
    <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
);

const DimensionBox = ({ label, dimensions }) => (
    <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-sm font-medium text-gray-600 mb-3">{label}</p>
        <div className="grid grid-cols-3 gap-2 text-center">
            <div>
                <p className="text-xs text-gray-500 mb-1">Length</p>
                <p className="text-sm font-semibold text-gray-900">{dimensions?.length}cm</p>
            </div>
            <div>
                <p className="text-xs text-gray-500 mb-1">Width</p>
                <p className="text-sm font-semibold text-gray-900">{dimensions?.width}cm</p>
            </div>
            <div>
                <p className="text-xs text-gray-500 mb-1">Height</p>
                <p className="text-sm font-semibold text-gray-900">{dimensions?.height}cm</p>
            </div>
        </div>
    </div>
);

const ActionButton = ({ icon, label }) => (
    <button className="w-full flex items-center space-x-3 px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium text-sm">
        <span className="text-lg">{icon}</span>
        <span>{label}</span>
    </button>
);

const SidebarItem = ({ label, value }) => (
    <div className="flex justify-between items-center py-1">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-sm font-medium text-gray-900">{value || '—'}</span>
    </div>
);

const TimelineItem = ({ label, date }) => (
    <div className="flex justify-between items-center py-1">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {formatDate(date)}
        </span>
    </div>
);

// Helper functions
const getBooleanConfig = (value) => ({
    color: value ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200',
    label: value ? 'Yes' : 'No',
    icon: value ? '✓' : '⨯'
});

const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(amount);
};