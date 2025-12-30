import React, { useEffect, useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import useToastContext from "hooks/useToastContext";
import OInputField from "components/reusable/OInputField";
import { apiPost, apiPut } from "utils/apiFetch";
import apiPath from "utils/apiPath";
import { isEmpty } from "lodash";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import PhoneInput from "react-phone-input-2";
import Select from "react-select";
import countryList from "react-select-country-list";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* ✅ Leaflet Icon Fix */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const LocationPicker = ({ setValue, setPosition, setSearchText }) => {
    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            setPosition([lat, lng]);
            setValue("latitude", lat.toFixed(6));
            setValue("longitude", lng.toFixed(6));
            setSearchText(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
        },
    });
    return null;
};

const WarehouseAdd = ({ selectedItem, type }) => {
    console.log("selectedItem", selectedItem);
    const notification = useToastContext();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const countryOptions = useMemo(() => countryList().getData(), []);

    const [position, setPosition] = useState([19.1136, 72.8697]);
    const [searchText, setSearchText] = useState("");
    const [suggestions, setSuggestions] = useState([]);

    const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
    } = useForm({ mode: "onChange" });

    /* ✅ SET EDIT DATA */
    useEffect(() => {
        if (!isEmpty(selectedItem)) {
            Object.keys(selectedItem).forEach((key) => {
                setValue(key, selectedItem[key]);
            });

            if (selectedItem.latitude && selectedItem.longitude) {
                setPosition([
                    Number(selectedItem.latitude),
                    Number(selectedItem.longitude),
                ]);
                setSearchText(`${selectedItem.latitude}, ${selectedItem.longitude}`);
            }
        }
    }, [selectedItem, setValue]);

    /* ✅ LIVE SEARCH */
    const handleLiveSearch = async (value) => {
        setSearchText(value);

        if (value.length < 3) {
            setSuggestions([]);
            return;
        }

        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${value}&addressdetails=1&limit=6`
            );
            const data = await res.json();
            setSuggestions(data);
        } catch { }
    };

    /* ✅ SELECT SUGGESTION */
    const handleSelectLocation = (place) => {
        const lat = Number(place.lat);
        const lon = Number(place.lon);

        setSearchText(place.display_name);
        setPosition([lat, lon]);
        setValue("latitude", lat.toFixed(6));
        setValue("longitude", lon.toFixed(6));
        setSuggestions([]);
    };

    /* ✅ SAVE API */
    const saveWarehouseMutation = useMutation({
        mutationFn: async ({ data, type, id }) => {
            if (type === "edit") {
                return await apiPut(`${apiPath.updateWarehouse}/${id}`, data);
            }
            return await apiPost(apiPath.addWarehouse, data);
        },
        onSuccess: (res) => {
            notification.success(res?.data?.message || "Warehouse saved!");
            queryClient.invalidateQueries(["warehouses"]);
            navigate("/warehouses");
        },
        onError: () => notification.error("Failed to save warehouse"),
    });

    const onSubmit = (data) => {
        saveWarehouseMutation.mutate({
            data,
            type,
            id: selectedItem?._id,
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-10 px-4">
            <div className="max-w-6xl mx-auto">

                {/* ✅ HEADER */}
                <div className="mb-8 flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl text-text font-bold">
                            {type === "edit" ? "Edit Warehouse" : "Create Warehouse"}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Search & pin warehouse location dynamically
                        </p>
                    </div>

                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-2 rounded-full bg-gray-200 hover:bg-gray-300"
                    >
                        ← Back
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-white/80 backdrop-blur rounded-2xl shadow-xl border p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {/* ✅ BASIC */}
                    <OInputField name="name" type="text" inputLabel="Warehouse Name" register={register("name", { required: "Warehouse name is required" })} errors={errors} />
                    <OInputField name="address" type="text" inputLabel="Address" register={register("address", { required: "Warehouse address is required" })} errors={errors} />
                    <OInputField name="city" type="text" inputLabel="City" register={register("city", { required: "City is required" })} errors={errors} />
                    <OInputField name="state" type="text" inputLabel="State" register={register("state", { required: "State is required" })} errors={errors} />

                    {/* ✅ COUNTRY (react-select-country-list) */}
                    <div>
                        <label className="block text-sm mb-1">Country</label>
                        <Controller
                            name="country"
                            control={control}
                            rules={{ required: "Country is required" }}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    value={countryOptions.find(
                                        (option) => option.label === field.value
                                    )}
                                    options={countryOptions}
                                    placeholder="Select Country"
                                    onChange={(val) => field.onChange(val?.label)}
                                />
                            )}
                        />
                        <p className="text-red-500 text-xs mt-1">{errors.country?.message}</p>
                    </div>

                    <OInputField name="pincode" type="text" inputLabel="Pincode" register={register("pincode", { required: "Required" })} errors={errors} />



                    {/* ✅ MANAGER */}
                    <OInputField name="managerName" type="text" inputLabel="Manager Name" register={register("managerName", { required: "Manager name is required" })} errors={errors} />

                    {/* ✅ PHONE (react-phone-input-2) */}
                    <div>
                        <label className="block text-sm mb-1">Manager Phone</label>
                        <Controller
                            name="managerPhone"
                            control={control}
                            rules={{ required: "Phone is required" }}
                            render={({ field }) => (
                                <PhoneInput
                                    {...field}
                                    country={"in"}
                                    enableSearch
                                    inputStyle={{ width: "100%" }}
                                />
                            )}
                        />
                        <p className="text-red-500 text-xs mt-1">{errors.managerPhone?.message}</p>
                    </div>

                    {/* ✅ LAT LNG */}
                    <OInputField name="latitude" type="text" inputLabel="Latitude" disable register={register("latitude")} errors={errors} />
                    <OInputField name="longitude" type="text" inputLabel="Longitude" disable register={register("longitude")} errors={errors} />

                    {/* ✅ SEARCH */}
                    <div className="md:col-span-2 mb-6 relative">
                        <input
                            type="text"
                            className="w-full px-5 py-3 border rounded-xl"
                            placeholder="Search Jaipur, Rambagh..."
                            value={searchText}
                            onChange={(e) => handleLiveSearch(e.target.value)}
                          
                        />

                        {suggestions.length > 0 && (
                            <div className="absolute bg-white z-50 w-full border rounded-xl shadow max-h-60 overflow-auto">
                                {suggestions.map((item) => (
                                    <div
                                        key={item.place_id}
                                        onClick={() => handleSelectLocation(item)}
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                                    >
                                        {item.display_name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* ✅ MAP */}
                    <div className="md:col-span-2 h-[420px] rounded-2xl overflow-hidden border">
                        <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            <LocationPicker setValue={setValue} setPosition={setPosition} setSearchText={setSearchText} />
                            <Marker position={position} />
                        </MapContainer>
                    </div>

                    {/* ✅ DEFAULT */}
                    <div className="md:col-span-2 flex items-center gap-2">
                        <input type="checkbox" {...register("isDefault")} />
                        <span>Set Default Warehouse</span>
                    </div>

                    {/* ✅ ACTION */}
                    <div className="md:col-span-2 flex justify-end gap-4">
                        <button type="reset" className="px-6 py-2 bg-gray-200 rounded-full">
                            Reset
                        </button>
                        <button type="submit" className="px-8 py-2 bg-btnBg text-white rounded-full">
                            {type === "edit" ? "Update Warehouse" : "Create Warehouse"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default WarehouseAdd;
