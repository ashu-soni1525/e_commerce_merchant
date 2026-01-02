
import React, { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import OImage from "components/reusable/OImage";
import FormValidation from 'utils/formValidation';
import { useFieldArray } from "react-hook-form";
import {
  HiOutlineUser,
  HiOutlineLocationMarker,
  HiOutlineCreditCard,
  HiOutlineDocumentText,
  HiOutlineShoppingBag,
  HiOutlineShare,
  HiOutlineCamera,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineCloudUpload,
  HiOutlineSave,
  HiOutlinePlus,
  HiOutlineTrash
} from 'react-icons/hi';
import { apiGet, apiPut } from 'utils/apiFetch';
import apiPath from 'utils/apiPath';
import OInputField from 'components/reusable/OInputField';
import { validationRules } from 'utils/constants';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const formValidation = FormValidation()
  const [addressArrays, setAddressArrays] = useState({
    warehouseAddresses: [],
    pickupAddresses: [],
    returnAddresses: []
  });
  console.log("addressArrays", addressArrays);
  const [customFields, setCustomFields] = useState([]);
  const [metadata, setMetadata] = useState([]);
  const [storeImages, setStoreImages] = useState({});
  const queryClient = useQueryClient();

  /* =======================
     REACT HOOK FORM
  ======================= */
  const {
    register,
    reset,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      businessName: '',
      ownerName: '',
      mobile: '',
      alternateMobile: '',
      alternateEmail: '',
      countryCode: '',
      notification: true,
      businessAddress: {},
      warehouseAddresses: [],
      pickupAddresses: [],
      returnAddresses: [],
      customBusinessFields: [],
      metadata: [],
      store: {}
    }
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "metadata"
  });
  console.log("fields", fields);

  /* =======================
     GET PROFILE (RQ)
  ======================= */
  const { data, isLoading, isError } = useQuery({
    queryKey: ['merchant-profile'],
    queryFn: () => apiGet(apiPath.getMerchantProfile),
  });

  const profile = data?.data?.results;

  /* =======================
     UPDATE PROFILE MUTATION
  ======================= */
  const updateMutation = useMutation({
    mutationFn: (formData) => apiPut(apiPath.updateMerchantProfile, formData),
    onSuccess: () => {
      queryClient.invalidateQueries(['merchant-profile']);
      setIsEditing(false);
    },
  });

  /* =======================
     SET FORM VALUES
     Only set editable fields
  ======================= */
  /* =======================
     SET FORM VALUES
     Only set editable fields
  ======================= */
  useEffect(() => {
    if (profile) {
      // Get existing location or create default
      const getLocation = (address) => {
        if (address?.location) {
          return {
            type: address.location.type || "Point",
            coordinates: address.location.coordinates || [0, 0]
          };
        }
        return {
          type: "Point",
          coordinates: [0, 0]
        };
      };

      const editableFields = {
        // Basic info
        businessName: profile.businessName,
        ownerName: profile.ownerName,
        mobile: profile.mobile,
        alternateMobile: profile.alternateMobile,
        alternateEmail: profile.alternateEmail,
        countryCode: profile.countryCode,
        notification: profile.notification,

        // Business address with location
        businessAddress: profile.businessAddress ? {
          label: profile.businessAddress.label,
          addressLine1: profile.businessAddress.addressLine1,
          addressLine2: profile.businessAddress.addressLine2 || '',
          city: profile.businessAddress.city,
          state: profile.businessAddress.state,
          country: profile.businessAddress.country,
          pinCode: profile.businessAddress.pinCode,
          landmark: profile.businessAddress.landmark || '',
          phone: profile.businessAddress.phone,
          email: profile.businessAddress.email,
          isPrimary: profile.businessAddress.isPrimary,
          location: getLocation(profile.businessAddress)
        } : {
          label: '',
          addressLine1: '',
          addressLine2: '',
          city: '',
          state: '',
          country: '',
          pinCode: '',
          landmark: '',
          phone: '',
          email: '',
          isPrimary: true,
          location: {
            type: "Point",
            coordinates: [0, 0]
          }
        },

        // Address arrays with location
        warehouseAddresses: (profile.warehouseAddresses || []).map(addr => ({
          label: addr.label,
          addressLine1: addr.addressLine1,
          addressLine2: addr.addressLine2 || '',
          city: addr.city,
          state: addr.state,
          country: addr.country,
          pinCode: addr.pinCode,
          landmark: addr.landmark || '',
          phone: addr.phone,
          email: addr.email || '',
          isPrimary: addr.isPrimary || false,
          location: getLocation(addr)
        })),
        pickupAddresses: (profile.pickupAddresses || []).map(addr => ({
          label: addr.label,
          addressLine1: addr.addressLine1,
          addressLine2: addr.addressLine2 || '',
          city: addr.city,
          state: addr.state,
          country: addr.country,
          pinCode: addr.pinCode,
          landmark: addr.landmark || '',
          phone: addr.phone,
          email: addr.email || '',
          isPrimary: addr.isPrimary || false,
          location: getLocation(addr)
        })),
        returnAddresses: (profile.returnAddresses || []).map(addr => ({
          label: addr.label,
          addressLine1: addr.addressLine1,
          addressLine2: addr.addressLine2 || '',
          city: addr.city,
          state: addr.state,
          country: addr.country,
          pinCode: addr.pinCode,
          landmark: addr.landmark || '',
          phone: addr.phone,
          email: addr.email || '',
          isPrimary: addr.isPrimary || false,
          location: getLocation(addr)
        })),

        // Custom fields
        customBusinessFields: profile.customBusinessFields || [],

        // Metadata
        metadata: profile.metadata || [],

        // Store info
        store: profile.store ? {
          storeDescription: profile.store.storeDescription,
          storeTagline: profile.store.storeTagline,
          returnPolicy: profile.store.returnPolicy,
          shippingPolicy: profile.store.shippingPolicy,
          supportEmail: profile.store.supportEmail,
          supportPhone: profile.store.supportPhone,
          supportTimings: profile.store.supportTimings,
          brandList: profile.store.brandList || [],
          categoryPreferences: profile.store.categoryPreferences || [],
          socialLinks: profile.store.socialLinks || {}
        } : {}
      };
      console.log("editablefields", editableFields);
      // Set address arrays state for rendering
      setAddressArrays({
        warehouseAddresses: editableFields.warehouseAddresses,
        pickupAddresses: editableFields.pickupAddresses,
        returnAddresses: editableFields.returnAddresses
      });

      setCustomFields(profile.customBusinessFields || []);
      setMetadata(profile.metadata || []);

      reset(editableFields);
    }
  }, [profile, reset]);

  /* =======================
     HANDLE FORM SUBMIT
     Send only editable fields
  ======================= */
  /* =======================
     HANDLE FORM SUBMIT
     Send only editable fields
  ======================= */
  const onSubmit = (formData) => {
    // Prepare data to send only editable fields
    const payload = {
      businessName: formData.businessName,
      ownerName: formData.ownerName,
      mobile: formData.mobile,
      alternateMobile: formData.alternateMobile,
      alternateEmail: formData.alternateEmail,
      countryCode: formData.countryCode,
      notification: formData.notification,

      // Business address with location
      businessAddress: {
        label: formData.businessAddress.label,
        addressLine1: formData.businessAddress.addressLine1,
        addressLine2: formData.businessAddress.addressLine2 || '',
        city: formData.businessAddress.city,
        state: formData.businessAddress.state,
        country: formData.businessAddress.country,
        pinCode: formData.businessAddress.pinCode,
        landmark: formData.businessAddress.landmark || '',
        phone: formData.businessAddress.phone,
        email: formData.businessAddress.email,
        isPrimary: formData.businessAddress.isPrimary || true,
        // Include location with proper structure
        location: {
          type: "Point",
          coordinates: [
            formData.businessAddress.location?.coordinates?.[0] || 0,
            formData.businessAddress.location?.coordinates?.[1] || 0
          ]
        }
      },

      // Warehouse addresses with location
      warehouseAddresses: formData.warehouseAddresses.map(addr => ({
        label: addr.label,
        addressLine1: addr.addressLine1,
        addressLine2: addr.addressLine2 || '',
        city: addr.city,
        state: addr.state,
        country: addr.country,
        pinCode: addr.pinCode,
        landmark: addr.landmark || '',
        phone: addr.phone,
        email: addr.email || '',
        isPrimary: addr.isPrimary || false,
        location: {
          type: "Point",
          coordinates: [
            addr.location?.coordinates?.[0] || 0,
            addr.location?.coordinates?.[1] || 0
          ]
        }
      })),

      // Pickup addresses with location
      pickupAddresses: formData.pickupAddresses.map(addr => ({
        label: addr.label,
        addressLine1: addr.addressLine1,
        addressLine2: addr.addressLine2 || '',
        city: addr.city,
        state: addr.state,
        country: addr.country,
        pinCode: addr.pinCode,
        landmark: addr.landmark || '',
        phone: addr.phone,
        email: addr.email || '',
        isPrimary: addr.isPrimary || false,
        location: {
          type: "Point",
          coordinates: [
            addr.location?.coordinates?.[0] || 0,
            addr.location?.coordinates?.[1] || 0
          ]
        }
      })),

      // Return addresses with location
      returnAddresses: formData.returnAddresses.map(addr => ({
        label: addr.label,
        addressLine1: addr.addressLine1,
        addressLine2: addr.addressLine2 || '',
        city: addr.city,
        state: addr.state,
        country: addr.country,
        pinCode: addr.pinCode,
        landmark: addr.landmark || '',
        phone: addr.phone,
        email: addr.email || '',
        isPrimary: addr.isPrimary || false,
        location: {
          type: "Point",
          coordinates: [
            addr.location?.coordinates?.[0] || 0,
            addr.location?.coordinates?.[1] || 0
          ]
        }
      })),

      customBusinessFields: formData.customBusinessFields,
      metadata: formData.metadata,
      store: formData.store
    };

    console.log("Sending payload:", JSON.stringify(payload, null, 2));
    updateMutation.mutate(payload);
  };

  /* =======================
     ADDRESS ARRAY HANDLERS
  ======================= */
  const handleAddAddress = (type) => {
    const newAddress = {
      label: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      country: '',
      pinCode: '',
      landmark: '',
      phone: '',
      email: '',
      isPrimary: false
    };

    const currentAddresses = [...addressArrays[type], newAddress];
    setAddressArrays(prev => ({ ...prev, [type]: currentAddresses }));
    setValue(type, currentAddresses, { shouldDirty: true });
  };

  const handleUpdateAddress = (type, index, field, value) => {
    const updatedAddresses = [...addressArrays[type]];
    updatedAddresses[index][field] = value;

    setAddressArrays(prev => ({ ...prev, [type]: updatedAddresses }));
    setValue(type, updatedAddresses, { shouldDirty: true });
  };

  const handleRemoveAddress = (type, index) => {
    const updatedAddresses = addressArrays[type].filter((_, i) => i !== index);

    setAddressArrays(prev => ({ ...prev, [type]: updatedAddresses }));
    setValue(type, updatedAddresses, { shouldDirty: true });
  };

  /* =======================
     CUSTOM FIELDS HANDLERS
  ======================= */
  const handleAddCustomField = () => {
    const newField = { key: '', value: '' };
    const updatedFields = [...customFields, newField];

    setCustomFields(updatedFields);
    setValue('customBusinessFields', updatedFields, { shouldDirty: true });
  };

  const handleUpdateCustomField = (index, field, value) => {
    const updatedFields = [...customFields];
    updatedFields[index][field] = value;

    setCustomFields(updatedFields);
    setValue('customBusinessFields', updatedFields, { shouldDirty: true });
  };

  const handleRemoveCustomField = (index) => {
    const updatedFields = customFields.filter((_, i) => i !== index);

    setCustomFields(updatedFields);
    setValue('customBusinessFields', updatedFields, { shouldDirty: true });
  };

  /* =======================
     METADATA HANDLERS
  ======================= */
  const handleAddMetadata = () => {
    const newItem = { key: '', value: '' };
    const updatedMetadata = [...metadata, newItem];

    setMetadata(updatedMetadata);
    setValue('metadata', updatedMetadata, { shouldDirty: true });
  };

  const handleUpdateMetadata = (index, field, value) => {
    const updatedMetadata = [...metadata];
    updatedMetadata[index][field] = value;

    setMetadata(updatedMetadata);
    setValue('metadata', updatedMetadata, { shouldDirty: true });
  };

  const handleRemoveMetadata = (index) => {
    const updatedMetadata = metadata.filter((_, i) => i !== index);

    setMetadata(updatedMetadata);
    setValue('metadata', updatedMetadata, { shouldDirty: true });
  };

  /* =======================
     STORE BRANDS/CATEGORIES HANDLERS
  ======================= */
  const handleBrandUpdate = (index, value) => {
    const currentStore = watch('store');
    const updatedBrands = [...(currentStore.brandList || [])];
    updatedBrands[index] = value;

    setValue('store', { ...currentStore, brandList: updatedBrands }, { shouldDirty: true });
  };

  const handleAddBrand = () => {
    const currentStore = watch('store');
    const updatedBrands = [...(currentStore.brandList || []), ''];

    setValue('store', { ...currentStore, brandList: updatedBrands }, { shouldDirty: true });
  };

  const handleRemoveBrand = (index) => {
    const currentStore = watch('store');
    const updatedBrands = (currentStore.brandList || []).filter((_, i) => i !== index);

    setValue('store', { ...currentStore, brandList: updatedBrands }, { shouldDirty: true });
  };

  /* =======================
     RENDER ADDRESS SECTION
  ======================= */
  const renderAddressSection = (title, type) => {
    const addresses = addressArrays[type] || [];

    return (
      <div className="mt-8 pt-8 border-t border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-text">{title}</h3>
          {isEditing && (
            <button
              type="button"
              onClick={() => handleAddAddress(type)}
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors flex items-center text-sm"
            >
              <HiOutlinePlus className="w-4 h-4 mr-2" />
              Add Address
            </button>
          )}
        </div>

        {addresses.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No addresses found</p>
        ) : (
          <div className="space-y-6">
            {addresses.map((address, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-medium text-text">
                    {address.label || `Address ${idx + 1}`}
                  </h4>
                  {isEditing && addresses.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveAddress(type, idx)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <HiOutlineTrash className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">Label</label>
                    <input
                      type="text"
                      value={address.label}
                      onChange={(e) => handleUpdateAddress(type, idx, 'label', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-1">Address Line 1</label>
                    <input
                      type="text"
                      value={address.addressLine1}
                      onChange={(e) => handleUpdateAddress(type, idx, 'addressLine1', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-1">City</label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => handleUpdateAddress(type, idx, 'city', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-1">State</label>
                    <input
                      type="text"
                      value={address.state}
                      onChange={(e) => handleUpdateAddress(type, idx, 'state', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-1">Pin Code</label>
                    <input
                      type="text"
                      value={address.pinCode}
                      onChange={(e) => handleUpdateAddress(type, idx, 'pinCode', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-1">Phone</label>
                    <input
                      type="text"
                      value={address.phone}
                      onChange={(e) => handleUpdateAddress(type, idx, 'phone', e.target.value)}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  /* =======================
     RENDER KEY-VALUE PAIRS
  ======================= */
  const renderKeyValuePairs = (title, items, onAdd, onUpdate, onRemove) => {
    return (
      <div className="mt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-text">{title}</h3>
          {isEditing && (
            <button
              type="button"
              onClick={onAdd}
              className="px-3 py-1 bg-gray-100 text-text rounded-lg hover:bg-gray-200 transition-colors flex items-center text-sm"
            >
              <HiOutlinePlus className="w-4 h-4 mr-1" />
              Add
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No items found</p>
        ) : (
          <div className="space-y-3">
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-4">
                <div className="flex-1">
                  <input
                    placeholder="Key"
                    {...register(`metadata.${index}.key`, formValidation.metadataKey)}
                    readOnly={!isEditing}
                    className="border p-2 w-full"
                  />

                  {errors?.metadata?.[index]?.key && (
                    <p className="text-red-500 text-sm">
                      {errors.metadata[index].key.message}
                    </p>
                  )}
                </div>

                <div className="flex-1">
                  <input
                    placeholder="Value"
                    {...register(`metadata.${index}.value`, formValidation.metadataValue)}
                    readOnly={!isEditing}
                    className="border p-2 w-full"
                  />

                  {errors?.metadata?.[index]?.value && (
                    <p className="text-red-500 text-sm">
                      {errors.metadata[index].value.message}
                    </p>
                  )}
                </div>

                {isEditing && (
                  <button type="button" onClick={() => remove(index)}>
                    <HiOutlineTrash />
                  </button>
                )}
              </div>
            ))}

          </div>
        )}
      </div>
    );
  };

  /* =======================
     RENDER STATUS BADGE
  ======================= */
  const renderStatusBadge = () => {
    const status = profile?.status;
    const getStatusColor = () => {
      switch (status) {
        case 'active': return 'bg-green-100 text-green-800';
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        case 'rejected': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    return (
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
        {status === 'active' && <HiOutlineCheckCircle className="w-4 h-4 mr-1" />}
        {/* {status?.charAt(0).toUpperCase() + status?.slice(1)} */}
        {status?.charAt(0).toUpperCase() + status?.slice(1)}
      </div>
    );
  };

  if (isError) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <HiOutlineXCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Failed to load profile</h2>
        <p className="text-text">Please try again later</p>
      </div>
    </div>
  );

  /* =======================
     TABS CONFIGURATION
  ======================= */
  const tabs = [
    { key: 'personal', label: 'Personal', icon: HiOutlineUser },
    { key: 'address', label: 'Address', icon: HiOutlineLocationMarker },
    { key: 'store', label: 'Store', icon: HiOutlineShoppingBag },
    { key: 'social', label: 'Social', icon: HiOutlineShare },
    { key: 'custom', label: 'Custom Fields', icon: HiOutlineDocumentText },
  ];

  return (
    <div className="min-h-screen bg-bg p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-text">Merchant Profile</h1>
              <p className="text-text mt-2">Manage your business profile and settings</p>
            </div>
            <div className="flex items-center space-x-3">
              {renderStatusBadge()}
              <div className="flex space-x-2">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-btnBg text-white rounded-lg transition-colors flex items-center"
                  >
                    <HiOutlineCamera className="w-5 h-5 mr-2" />
                    Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        queryClient.invalidateQueries(['merchant-profile']);
                      }}
                      className="px-4 py-2 border border-gray-300 text-text rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmit(onSubmit)}
                      disabled={updateMutation.isLoading || !isDirty}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      <HiOutlineSave className="w-5 h-5 mr-2" />
                      {updateMutation.isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* PROFILE SUMMARY CARD */}
          <div className="bg-bg rounded-2xl shadow-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Profile Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-btnBg flex items-center justify-center text-white text-3xl font-bold">
                  {profile?.businessName?.charAt(0) || 'B'}
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-text">{profile?.businessName}</h2>
                <p className="text-text mt-1">Owned by {profile?.ownerName}</p>

                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="flex items-center text-text">
                    <span className="font-medium mr-2">Email:</span>
                    {profile?.email}
                  </div>
                  <div className="flex items-center text-text">
                    <span className="font-medium mr-2">Mobile:</span>
                    {profile?.mobile}
                  </div>
                  <div className="flex items-center text-text">
                    <span className="font-medium mr-2">Business Type:</span>
                    {profile?.businessType}
                  </div>
                </div>

                {/* Custom Fields */}
                {profile?.customBusinessFields && profile.customBusinessFields.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profile.customBusinessFields.map((field, idx) => (
                      <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {field.key}: {field.value}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* SIDEBAR TABS */}
          <div className="lg:w-64">
            <div className="bg-bg rounded-2xl shadow-sm border border-gray-200 p-4 sticky top-6">
              <nav className="space-y-1">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`
                        w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all
                        ${activeTab === tab.key
                          ? 'bg-blue-50 text-blue-700 border border-blue-100'
                          : 'text-text hover:bg-gray-50 hover:text-text'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 mr-3 ${activeTab === tab.key ? 'text-blue-600' : 'text-text'}`} />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* CONTENT AREA */}
          <div className="flex-1">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="bg-bg rounded-2xl shadow-sm border border-gray-200 p-6">
                {/* Tab Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-bold text-text">
                      {tabs.find(t => t.key === activeTab)?.label} Information
                    </h2>
                    <p className="text-text mt-1">
                      {isEditing ? 'Edit the fields below' : 'View your information'}
                    </p>
                  </div>
                  {isEditing && (
                    <button
                      type="submit"
                      disabled={updateMutation.isLoading || !isDirty}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      <HiOutlineSave className="w-5 h-5 mr-2" />
                      Save
                    </button>
                  )}
                </div>

                {/* Form Fields */}
                <div className="space-y-6">
                  {/* PERSONAL TAB */}
                  {activeTab === 'personal' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* EDITABLE FIELDS */}
                        <OInputField
                          name="businessName"
                          type="text"
                          inputLabel="Business Name"
                          register={register('businessName', formValidation.businessName)}
                          errors={errors}
                          readOnly={!isEditing}
                          required
                        />
                        <OInputField
                          name="ownerName"
                          type="text"
                          inputLabel="Owner Name"
                          register={register('ownerName', formValidation.ownerName)}
                          errors={errors}
                          disabled={!isEditing}
                          required
                        />
                        <OInputField
                          name="mobile"
                          type="text"
                          inputLabel="Mobile Number"
                          register={register('mobile', formValidation.number)}
                          errors={errors}
                          disabled={!isEditing}
                          required
                        />
                        <OInputField
                          name="alternateMobile"
                          type="text"
                          inputLabel="Alternate Mobile"
                          register={register('alternateMobile', formValidation.number)}
                          errors={errors}
                          disabled={!isEditing}
                        />
                        <OInputField
                          name="alternateEmail"
                          type="email"
                          inputLabel="Alternate Email"
                          register={register('alternateEmail', formValidation.email)}
                          errors={errors}
                          disabled={!isEditing}
                        />
                        <OInputField
                          name="countryCode"
                          type="text"
                          inputLabel="Country Code"
                          register={register('countryCode')}
                          errors={errors}
                          disabled={!isEditing}
                        />

                        {/* DISABLED FIELDS (Read-only) */}
                        <OInputField
                          name="email"
                          type="email"
                          inputLabel="Email Address"
                          value={profile?.email}
                          disabled={true}
                          className="bg-gray-50"
                        />
                        <OInputField
                          name="role"
                          type="text"
                          inputLabel="Role"
                          value={profile?.role}
                          disabled={true}
                          className="bg-gray-50"
                        />
                        <OInputField
                          name="legalName"
                          type="text"
                          inputLabel="Legal Name"
                          value={profile?.legalName}
                          disabled={true}
                          className="bg-gray-50"
                        />
                        <OInputField
                          name="businessType"
                          type="text"
                          inputLabel="Business Type"
                          value={profile?.businessType}
                          disabled={true}
                          className="bg-gray-50"
                        />
                      </div>

                      {/* Notification Toggle */}
                      <div className="mt-6">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            {...register('notification')}
                            disabled={!isEditing}
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                          />
                          <span className="ml-2 text-sm text-text">Enable notifications</span>
                        </label>
                      </div>

                      {/* Metadata Section */}
                      {renderKeyValuePairs(
                        'Metadata',
                        metadata,
                        handleAddMetadata,
                        handleUpdateMetadata,
                        handleRemoveMetadata
                      )}
                    </>
                  )}

                  {/* ADDRESS TAB */}
                  {activeTab === 'address' && (
                    <>
                      {/* Business Address */}
                      {/* Business Address */}
                      <div className="border-b border-gray-200 pb-8">
                        <h3 className="text-lg font-semibold text-text mb-6">Business Address</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <OInputField
                            name="businessAddress.label"
                            type="text"
                            inputLabel="Label"
                            register={register('businessAddress.label')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.addressLine1"
                            type="text"
                            inputLabel="Address Line 1"
                            register={register('businessAddress.addressLine1')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.addressLine2"
                            type="text"
                            inputLabel="Address Line 2"
                            register={register('businessAddress.addressLine2')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.city"
                            type="text"
                            inputLabel="City"
                            register={register('businessAddress.city')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.state"
                            type="text"
                            inputLabel="State"
                            register={register('businessAddress.state')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.country"
                            type="text"
                            inputLabel="Country"
                            register={register('businessAddress.country')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.pinCode"
                            type="text"
                            inputLabel="Pin Code"
                            register={register('businessAddress.pinCode')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.landmark"
                            type="text"
                            inputLabel="Landmark"
                            register={register('businessAddress.landmark')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.phone"
                            type="text"
                            inputLabel="Phone"
                            register={register('businessAddress.phone')}
                            errors={errors}
                            disabled={!isEditing}
                          />
                          <OInputField
                            name="businessAddress.email"
                            type="email"
                            inputLabel="Email"
                            register={register('businessAddress.email')}
                            errors={errors}
                            disabled={!isEditing}
                          />

                          {/* Location Coordinates */}
                          <div className="col-span-1 md:col-span-2">
                            <h4 className="text-md font-semibold text-text mb-4">Location Coordinates</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-text mb-1">Longitude</label>
                                <input
                                  type="number"
                                  step="any"
                                  {...register('businessAddress.location.coordinates.0', {
                                    valueAsNumber: true
                                  })}
                                  disabled={!isEditing}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                                  placeholder="e.g., 77.209"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-text mb-1">Latitude</label>
                                <input
                                  type="number"
                                  step="any"
                                  {...register('businessAddress.location.coordinates.1', {
                                    valueAsNumber: true
                                  })}
                                  disabled={!isEditing}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                                  placeholder="e.g., 28.6139"
                                />
                              </div>
                            </div>
                            <p className="mt-2 text-sm text-gray-500">
                              Enter coordinates in decimal degrees (e.g., 77.209 for longitude, 28.6139 for latitude)
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Warehouse Addresses */}
                      {renderAddressSection('Warehouse Addresses', 'warehouseAddresses')}

                      {/* Pickup Addresses */}
                      {renderAddressSection('Pickup Addresses', 'pickupAddresses')}

                      {/* Return Addresses */}
                      {renderAddressSection('Return Addresses', 'returnAddresses')}
                    </>
                  )}

                  {/* STORE TAB */}
                  {activeTab === 'store' && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <OInputField
                          name="store.storeDescription"
                          type="textarea"
                          inputLabel="Store Description"
                          register={register('store.storeDescription')}
                          errors={errors}
                          disabled={!isEditing}
                          rows={3}
                        />
                        <OInputField
                          name="store.storeTagline"
                          type="text"
                          inputLabel="Store Tagline"
                          register={register('store.storeTagline')}
                          errors={errors}
                          disabled={!isEditing}
                        />
                        <OInputField
                          name="store.returnPolicy"
                          type="textarea"
                          inputLabel="Return Policy"
                          register={register('store.returnPolicy')}
                          errors={errors}
                          disabled={!isEditing}
                          rows={3}
                        />
                        <OInputField
                          name="store.shippingPolicy"
                          type="textarea"
                          inputLabel="Shipping Policy"
                          register={register('store.shippingPolicy')}
                          errors={errors}
                          disabled={!isEditing}
                          rows={3}
                        />
                        <OInputField
                          name="store.supportEmail"
                          type="email"
                          inputLabel="Support Email"
                          register={register('store.supportEmail',formValidation.email)}
                          errors={errors}
                          disabled={!isEditing}
                        />
                        <OInputField
                          name="store.supportPhone"
                          type="text"
                          inputLabel="Support Phone"
                          register={register('store.supportPhone',formValidation.number)}
                          errors={errors}
                          disabled={!isEditing}
                        />
                        <OInputField
                          name="store.supportTimings"
                          type="text"
                          inputLabel="Support Timings"
                          register={register('store.supportTimings')}
                          errors={errors}
                          disabled={!isEditing}
                        />
                      </div>

                      {/* Brand List */}
                      <div className="mt-6">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-lg font-semibold text-text">Brand List</h3>
                          {isEditing && (
                            <button
                              type="button"
                              onClick={handleAddBrand}
                              className="px-3 py-1 bg-gray-100 text-text rounded-lg hover:bg-gray-200 transition-colors flex items-center text-sm"
                            >
                              <HiOutlinePlus className="w-4 h-4 mr-1" />
                              Add Brand
                            </button>
                          )}
                        </div>
                        <div className="space-y-3">
                          {(watch('store.brandList') || []).map((brand, idx) => (
                            <div key={idx} className="flex items-center space-x-4">
                              <input
                                type="text"
                                value={brand}
                                onChange={(e) => handleBrandUpdate(idx, e.target.value)}
                                disabled={!isEditing}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100 disabled:text-gray-500"
                                placeholder="Brand name"
                              />
                              {isEditing && (watch('store.brandList') || []).length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveBrand(idx)}
                                  className="text-red-600 hover:text-red-800 p-2"
                                >
                                  <HiOutlineTrash className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Store Images (Read-only) */}
                      <div className="mt-8 pt-8 border-t border-gray-200">
                        <h3 className="text-lg font-semibold text-text mb-4">Store Images</h3>
                        <div className="flex gap-12">
                          <div>
                            <div className='font-semibold text-text mb-2'>Store Logo</div>
                            <img
                              width={200}
                              src={profile?.store?.storeLogo}
                              alt="Store Logo"
                              className="rounded-lg border border-gray-200"
                            />
                          </div>
                          <div>
                            <div className='font-semibold text-text mb-2'>Store Banner</div>
                            <img
                              width={200}
                              src={profile?.store?.storeBanner}
                              alt="Store Banner"
                              className="rounded-lg border border-gray-200"
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* SOCIAL TAB */}
                  {activeTab === 'social' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <OInputField
                        name="store.socialLinks.website"
                        type="url"
                        inputLabel="Website"
                        register={register('store.socialLinks.website', formValidation.socialLink)}
                        errors={errors}
 readOnly={!isEditing}
                      />
                      <OInputField
                        name="store.socialLinks.instagram"
                        type="url"
                        inputLabel="Instagram"
                        register={register('store.socialLinks.instagram', formValidation.socialLink)}
                        errors={errors}
 readOnly={!isEditing}
                      />
                      <OInputField
                        name="store.socialLinks.facebook"
                        type="url"
                        inputLabel="Facebook"
                        register={register('store.socialLinks.facebook', formValidation.socialLink)}
                        errors={errors}
 readOnly={!isEditing}
                      />
                      <OInputField
                        name="store.socialLinks.youtube"
                        type="url"
                        inputLabel="YouTube"
                        register={register('store.socialLinks.youtube', formValidation.socialLink)}
                        errors={errors}
  readOnly={!isEditing}
                      />
                    </div>
                  )}

                  {/* CUSTOM FIELDS TAB */}
                  {activeTab === 'custom' && (
                    <>
                      {renderKeyValuePairs(
                        'Custom Business Fields',
                        customFields,
                        handleAddCustomField,
                        handleUpdateCustomField,
                        handleRemoveCustomField
                      )}
                    </>
                  )}
                </div>
              </div>
            </form>

            {/* Update Info */}
            <div className="mt-6 text-sm text-gray-500">
              <p>Last updated: {new Date(profile?.updatedAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}