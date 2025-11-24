export default function AttributeExampleTables() {
    return (
        <div className="p-6 space-y-10 mt-[150px]">

            {/* GLOBAL ATTRIBUTES */}
            <Section title="GLOBAL ATTRIBUTES (Applied to All Categories)">
                <Table
                    rows={[
                        {
                            name: "brand",
                            type: "global",
                            inputType: "select",
                            values: 'Samsung, Apple, LG',
                            validation: "required",
                            frontend: "dropdown",
                        },
                        {
                            name: "color",
                            type: "global",
                            inputType: "select",
                            values: "Black, Blue, Red",
                            validation: "optional",
                            frontend: "dropdown / color-swatch",
                        },
                        {
                            name: "model_name",
                            type: "global",
                            inputType: "text",
                            values: "-",
                            validation: "{ minLength: 1 }",
                            frontend: "text input",
                        },
                        {
                            name: "manufacturer",
                            type: "global",
                            inputType: "text",
                            values: "-",
                            validation: "optional",
                            frontend: "text input",
                        },
                        {
                            name: "warranty",
                            type: "global",
                            inputType: "select",
                            values: "6 Months, 1 Year",
                            validation: "optional",
                            frontend: "dropdown",
                        },
                        {
                            name: "country_of_origin",
                            type: "global",
                            inputType: "select",
                            values: "India, China",
                            validation: "optional",
                            frontend: "dropdown",
                        },
                        {
                            name: "weight",
                            type: "global",
                            inputType: "number",
                            values: "-",
                            validation: "{ min: 0, allowedUnits: ['g','kg'] }",
                            frontend: "number input",
                        },
                        {
                            name: "dimensions",
                            type: "global",
                            inputType: "text",
                            values: "-",
                            validation: "optional",
                            frontend: "text input",
                        },
                        {
                            name: "package_contents",
                            type: "global",
                            inputType: "textarea",
                            values: "-",
                            validation: "optional",
                            frontend: "textarea",
                        },
                    ]}
                />
            </Section>

            {/* CLOTHING */}
            <Section title="CLOTHING / FOOTWEAR ATTRIBUTES">
                <Table
                    rows={[
                        { name: "size", type: "clothing", inputType: "select", values: "S, M, L, XL", validation: "required" },
                        { name: "gender", type: "clothing", inputType: "select", values: "Men, Women", validation: "required" },
                        { name: "material", type: "clothing", inputType: "select", values: "Cotton, Nylon, Rayon", validation: "optional" },
                        { name: "pattern", type: "clothing", inputType: "select", values: "Solid, Striped", validation: "-" },
                        { name: "sleeve_type", type: "clothing", inputType: "select", values: "Full, Half, Sleeveless", validation: "-" },
                        { name: "neck_type", type: "clothing", inputType: "select", values: "Round, V-neck", validation: "-" },
                        { name: "fit_type", type: "clothing", inputType: "select", values: "Slim, Regular", validation: "-" },
                        { name: "occasion", type: "clothing", inputType: "select", values: "Casual, Formal", validation: "-" },
                    ]}
                />
            </Section>

            {/* ELECTRONICS */}
            <Section title="MOBILE / ELECTRONICS ATTRIBUTES">
                <Table
                    rows={[
                        { name: "ram", type: "electronics", inputType: "select", values: "4GB, 6GB, 8GB, 12GB", validation: "required" },
                        { name: "storage", type: "electronics", inputType: "select", values: "64GB, 128GB, 256GB", validation: "required" },
                        { name: "battery_capacity", type: "electronics", inputType: "number", values: "-", validation: "{ min:500, unit:'mAh' }" },
                        { name: "display_size", type: "electronics", inputType: "number", values: "-", validation: "{ min:3, max:20, allowedUnits:['inch'] }" },
                        { name: "refresh_rate", type: "electronics", inputType: "select", values: "60Hz, 90Hz, 120Hz", validation: "-" },
                        { name: "processor_brand", type: "electronics", inputType: "select", values: "Qualcomm, MediaTek, Apple", validation: "-" },
                        { name: "processor_model", type: "electronics", inputType: "text", values: "-", validation: "-" },
                        { name: "fast_charging", type: "electronics", inputType: "boolean", values: "-", validation: "-" },
                        { name: "camera_rear", type: "electronics", inputType: "text", values: "-", validation: "regex(optional)" },
                        { name: "network_supported", type: "electronics", inputType: "multi-select", values: "4G, 5G, VoLTE", validation: "optional" },
                        { name: "wifi", type: "electronics", inputType: "multi-select", values: "2.4GHz, 5GHz, WiFi6", validation: "optional" },
                        { name: "usb_type", type: "electronics", inputType: "select", values: "USB-C, Micro USB", validation: "-" },
                    ]}
                />
            </Section>

            {/* COMPUTER */}
            <Section title="LAPTOP / DESKTOP ATTRIBUTES">
                <Table
                    rows={[
                        { name: "cpu_model", type: "computer", inputType: "select", values: "i3, i5, i7, Ryzen5", validation: "-" },
                        { name: "cpu_generation", type: "computer", inputType: "select", values: "10th, 11th, 12th", validation: "-" },
                        { name: "ram", type: "computer", inputType: "select", values: "8GB, 16GB, 32GB", validation: "-" },
                        { name: "storage_type", type: "computer", inputType: "select", values: "SSD, HDD", validation: "-" },
                        { name: "storage_capacity", type: "computer", inputType: "select", values: "256GB, 512GB, 1TB", validation: "-" },
                        { name: "gpu", type: "computer", inputType: "select", values: "Iris Xe, RTX3050", validation: "-" },
                        { name: "screen_size", type: "computer", inputType: "number", values: "-", validation: "{ min:10, max:20 }" },
                        { name: "weight", type: "computer", inputType: "number", values: "-", validation: "{ min:0 }" },
                        { name: "battery_backup", type: "computer", inputType: "number", values: "-", validation: "{ min:1, max:20 }" },
                    ]}
                />
            </Section>

            {/* GROCERY */}
            <Section title="GROCERY / FOOD ATTRIBUTES">
                <Table
                    rows={[
                        { name: "weight", type: "grocery", inputType: "number", values: "-", validation: 'allowedUnits:["g","kg"]' },
                        { name: "unit", type: "grocery", inputType: "select", values: "g, kg, ml, l", validation: "-" },
                        { name: "expiry_date", type: "grocery", inputType: "date", values: "-", validation: "required" },
                        { name: "organic", type: "grocery", inputType: "boolean", values: "-", validation: "-" },
                        { name: "ingredients", type: "grocery", inputType: "textarea", values: "-", validation: "-" },
                        { name: "shelf_life", type: "grocery", inputType: "text", values: "-", validation: "-" },
                    ]}
                />
            </Section>

            {/* BEAUTY */}
            <Section title="BEAUTY & PERSONAL CARE">
                <Table
                    rows={[
                        { name: "shade", type: "beauty", inputType: "select", values: "light, medium, dark" },
                        { name: "volume", type: "beauty", inputType: "number", values: "-", validation: 'allowedUnits:["ml"]' },
                        { name: "fragrance", type: "beauty", inputType: "text", values: "-" },
                        { name: "skin_type", type: "beauty", inputType: "select", values: "oily, dry, normal" },
                        { name: "organic", type: "beauty", inputType: "boolean", values: "-" },
                    ]}
                />
            </Section>

            {/* AUTOMOTIVE */}
            <Section title="AUTOMOTIVE ATTRIBUTES">
                <Table
                    rows={[
                        { name: "vehicle_type", type: "auto", inputType: "select", values: "bike, car" },
                        { name: "engine_oil_grade", type: "auto", inputType: "select", values: "10W30, 20W40" },
                        { name: "compatibility", type: "auto", inputType: "textarea", values: "-" },
                        { name: "capacity", type: "auto", inputType: "number", validation: "unit: ml" },
                    ]}
                />
            </Section>

            {/* SPORTS */}
            <Section title="SPORTS / FITNESS">
                <Table
                    rows={[
                        { name: "sports_type", type: "sports", inputType: "select", values: "cricket, football" },
                        { name: "material", type: "sports", inputType: "select", values: "rubber, steel" },
                        { name: "weight", type: "sports", inputType: "number", validation: "unit: kg" },
                        { name: "size", type: "sports", inputType: "select", values: "S, M, L" },
                    ]}
                />
            </Section>

        </div>
    );
}

function Section({ title, children }) {
    return (
        <div>
            <h2 className="text-sm font-semibold text-gray-400 mb-3">{title}</h2>
            {children}
        </div>
    );
}

function Table({ rows }) {
    return (
        <table className="min-w-full  border text-gray-300 text-xs border-gray-200 rounded-lg shadow-sm">
            <thead className="bg-gray-100 text-gray-400  text-left">
                <tr>
                    <th className="p-2">Name</th>
                    <th className="p-2">Type</th>
                    <th className="p-2">Input Type</th>
                    <th className="p-2">Values</th>
                    <th className="p-2">Validation</th>
                    <th className="p-2">Frontend UI</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((r, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                        <td className="p-2">{r.name}</td>
                        <td className="p-2">{r.type}</td>
                        <td className="p-2">{r.inputType}</td>
                        <td className="p-2">{r.values || "-"}</td>
                        <td className="p-2">{r.validation || "-"}</td>
                        <td className="p-2">{r.frontend || "-"}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
