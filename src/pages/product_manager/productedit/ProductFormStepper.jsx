

// ProductFormStepper.jsx
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { Box, Stepper, Step, StepLabel, Button, Paper } from "@mui/material";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import useToastContext from "hooks/useToastContext";
import StepBasicInfo from "./steps/StepBasicInfo";
import StepMedia from "./steps/StepSecond";
import StepPricing from "./steps/StepThrid";
// import StepAdditionalDetails from "./steps/StepAdditionalDetails";
import apiPath from "utils/apiPath";
import { apiGet } from "utils/apiFetch";
import { useQuery } from "@tanstack/react-query";
import { useEditProduct } from "./hooks/useAddProduct";

const STORAGE_KEY = "product_form_draft";

export default function ProductFormStepper({ defaultValues = {} }) {
    const { id: productId } = useParams();
    const navigate = useNavigate();
    const notification = useToastContext();
    const editProduct = useEditProduct();
    const firstLoadRef = useRef(true);
 const getStepFields = (step, type) => {
  if (step === 0) {
    return [
      "title",
      "description",
      "categoryId",
      "brandId",
      "type",
      "images",
    ];
  }

  if (step === 1 && type === "simple") {
    return [
      "mrp",
      "price",
      "sellerSKU",
      "hsnCode",
      "gstPercent",
      "stockType",
      "stock",
      "countryOfOrigin",
      "procurementSLA",
      "returnable",
      "replaceable",
      "returnWindow",
    ];
  }

  if (step === 1 && type === "variable") {
    return [
      "manufacturerDetails.name",
      "manufacturerDetails.address",
      "careInstructions",
    ];
  }

  if (step === 2 && type === "simple") {
    return [
      "manufacturerDetails.name",
      "manufacturerDetails.address",
      "careInstructions",
    ];
  }

  return [];
};

    // Fetch product data for editing (expected axios-like response: { data: { results: {...} } })
    const { data: productResp, isLoading } = useQuery({
        queryKey: ["product", productId],
        queryFn: () => apiGet(`${apiPath.getParticularProduct}/${productId}`),
        enabled: !!productId,
    });

    // normalize product object (works whether your apiGet returns data.results or returns results directly)
    const productFromApi =
        productResp?.data?.results ?? productResp?.results ?? productResp ?? null;

    // helper to prepare values for form.reset()
    const prepareFormValues = useCallback((product) => {
        if (!product) return {};

        return {
            // base fields
            title: product.title || "",
            slug: product.slug || "",
            description: product.description || "",
            shortDescription: product.shortDescription || "",
            type: product.type || "",
            categoryId: product.categoryId || "",
            brandId: product.brandId || "",
            images: product.images || [],
            videoUrl: product.videoUrl || "",

            // pricing
            price: product.price ?? "",
            mrp: product.mrp ?? "",
            discountPercent: product.discountPercent ?? "",
            stockType: product.stockType || "",
            stock: product.stock ?? "",
            countryOfOrigin: product.countryOfOrigin || "",
            sellerSKU: product.sellerSKU || "",
            barcode: product.barcode || "",
            hsnCode: product.hsnCode || "",
            gstPercent: product.gstPercent ?? "",

            // attributes (important)
            attributes: Array.isArray(product.attributes) ? product.attributes : [],

            // nested / optional
            warranty: product.warranty || { duration: "", type: "manufacturer" },
            manufacturerDetails: product.manufacturerDetails || { name: "", address: "" },

            // arrays to string for editing UI
            tags: Array.isArray(product.tags) ? product.tags.join(", ") : product.tags || "",
            keyFeatures: Array.isArray(product.keyFeatures) ? product.keyFeatures.join("\n") : product.keyFeatures || "",

            material: product.material || "",
            ingredients: product.ingredients || "",
            expiryDate: product.expiryDate ? product.expiryDate.split("T")[0] : "",
            safetyWarning: product.safetyWarning || "",
            careInstructions: product.careInstructions || "",

            weight: product.weight ?? "",
            packageWeight: product.packageWeight ?? "",
            dimensions: product.dimensions || { length: "", width: "", height: "" },
            packageDimensions: product.packageDimensions || { length: "", width: "", height: "" },

            procurementSLA: product.procurementSLA ?? "",
            returnable: product.returnable ? "yes" : product.returnable === false ? "no" : "",
            replaceable: product.replaceable ? "yes" : product.replaceable === false ? "no" : "",
            returnWindow: product.returnWindow ?? "",

            metaTitle: product.metaTitle || "",
            metaDescription: product.metaDescription || "",
            metaKeywords: product.metaKeywords || "",
        };
    }, []);

    // initialize form
    const methods = useForm({
        defaultValues: { ...defaultValues },
        shouldUnregister: false,
    });
    const { control, reset } = methods;

    // When product data arrives -> reset form with prepared values
    useEffect(() => {
        if (!productFromApi || isLoading) return;
        const prepared = prepareFormValues(productFromApi);
        reset(prepared);
        // mark that initial load completed
        firstLoadRef.current = false;
    }, [productFromApi, isLoading, reset, prepareFormValues]);

    // auto-save (disabled during first reset to avoid overwriting API data)
    const watched = useWatch({ control });
    useEffect(() => {
        if (firstLoadRef.current) return; // skip first render/save
        const safe = { ...watched };
        delete safe.images;
        delete safe.videos;
        // don't save empty objects
        // if (Object.keys(safe).length > 0) {
        //   localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
        // }
    }, [watched]);

    // step logic (media only for simple)
    const productType = useWatch({ control, name: "type" });
    const steps = useMemo(() => {
        if (productType === "variable") return ["Basic Info", "Price & Stock"];
        return ["Basic Info", "Media", "Price & Stock"];
    }, [productType]);

    const [activeStep, setActiveStep] = useState(0);
    useEffect(() => setActiveStep(0), [productType]);

    // submit (update)
    const onFinalSubmit = () => {
        const values = methods.getValues();
        const processedData = {
            ...values,
            tags: typeof values.tags === "string" ? values.tags.split(",").map(t => t.trim()).filter(Boolean) : values.tags,
            keyFeatures: typeof values.keyFeatures === "string" ? values.keyFeatures.split("\n").map(s => s.trim()).filter(Boolean) : values.keyFeatures,
            returnable: values.returnable === "yes",
            replaceable: values.replaceable === "yes",
        };

        // include productId if available (depends on your backend)
        // if (productId) processedData._id = productId;

        // editProduct.mutate(processedData, {
        //     onSuccess: (res) => {
        //         notification.success(res?.data?.message || "Product updated successfully");
        //         // localStorage.removeItem(STORAGE_KEY);
        //         // navigate("/product-manager");
        //     },
        //     onError: (err) => {
        //         notification.error(err?.response?.data?.message || "Error updating product");
        //     },
        // });
        editProduct.mutate(
            { id: productId, ...processedData },
            {
                onSuccess: (res) => {
                    notification.success(res?.data?.message || "Product updated successfully");

                    // clear stored draft if needed
                    localStorage.removeItem(`productVariantForm_${productId}`);

                    // navigate to product list page
                    navigate("/product-manager");  // or "/product"
                },
                onError: (err) => {
                    notification.error(err?.response?.data?.message || "Error updating product");
                }
            }
        );


    };

    // const handleNext = () => {
    //     if (activeStep === steps.length - 1) {
    //         onFinalSubmit();
    //         return;
    //     }
    //     setActiveStep(p => p + 1);
    // };
const handleNext = async () => {
  const fieldsToValidate = getStepFields(activeStep, productType);

  const isValid = await methods.trigger(fieldsToValidate, {
    shouldFocus: true,
  });

  if (!isValid) return;

  if (activeStep === steps.length - 1) {
    onFinalSubmit();
    return;
  }

  setActiveStep((prev) => prev + 1);
};

    const renderStep = () => {
        if (productType === "variable") {
            switch (activeStep) {
                case 0: return <StepBasicInfo />;
                case 1: return <StepPricing />;
                default: return null;
            }
        }
        switch (activeStep) {
            case 0: return <StepBasicInfo />;
            case 1: return <StepMedia />;
            case 2: return <StepPricing />;
            // case 3: return <StepAdditionalDetails />;
            default: return null;
        }
    };

    if (isLoading) return <div className="text-center p-8">Loading product details...</div>;

    return (
        <FormProvider {...methods}>
            <button onClick={() => navigate(-1)} className="bg-gray-300 rounded mt-3 ml-3 py-1 px-3 hover:bg-gray-400 transition">Back</button>
            <div className="text-2xl font-semibold text-center my-4">Edit Product</div>

            <Paper sx={{ p: 4 }}>
                <Stepper activeStep={activeStep} alternativeLabel>
                    {steps.map((label, idx) => <Step key={idx}><StepLabel>{label}</StepLabel></Step>)}
                </Stepper>

                <Box mt={4}>{renderStep()}</Box>

                <Box display="flex" justifyContent="space-between" mt={4}>
                    <Button disabled={activeStep === 0} onClick={() => setActiveStep(p => p - 1)} variant="outlined">Back</Button>
                    <Button variant="contained" onClick={handleNext} disabled={editProduct.isLoading}>
                        {activeStep === steps.length - 1 ? "Update Product" : "Next"}
                    </Button>
                </Box>
            </Paper>
        </FormProvider>
    );
}
