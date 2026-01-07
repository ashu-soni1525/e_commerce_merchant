
// import { useState, useEffect, useMemo } from "react";
// import { Box, Stepper, Step, StepLabel, Button, Paper } from "@mui/material";
// import { FormProvider, useForm, useWatch } from "react-hook-form";
// import useToastContext from "hooks/useToastContext";



// import StepBasicInfo from "./steps/StepBasicInfo";
// import StepMedia from "./steps/StepMedia";
// import StepPricing from "./steps/ StepPricing";
// // import StepAdditionalDetails from "./steps/StepAdditionalDetails";

// import { useAddProduct } from "./hooks/useAddProduct";
// import Toast from "layout/Toast";

// export default function ProductFormStepper({ defaultValues }) {
//   const methods = useForm({ defaultValues });
//   const { control } = methods;
//   const notification = useToastContext();
//   const addProduct = useAddProduct(); // 🔥 React Query Mutation

//   const productType = useWatch({ control, name: "type" });

//   /** ⭐ STEP LABELS BASED ON TYPE */
//   const steps = useMemo(() => {
//     if (productType === "variable") {
//       return ["Basic Info", "Additional Information"];
//     }

//     return ["Basic Info", "Price & Stock", "Additional Details"];
//   }, [productType]);

//   const [activeStep, setActiveStep] = useState(0);

//   /** Reset step on product type change */
//   useEffect(() => {
//     setActiveStep(0);
//   }, [productType]);


//   /** ⭐ SUBMIT HERE — NOT IN PROPS */
//   const onFinalSubmit = async () => {
//     const values = methods.getValues();

//     addProduct.mutate(values, {
//       onSuccess: (res) => {
//         notification.success(res?.data?.message || "product created successfully");
//       },
//       onError: (err) => {
//         notification.success(err?.response?.data?.message || "product creating error");

//       },
//     });
//   };


//   /** NEXT BUTTON HANDLER */
//   const handleNext = async () => {
//     const valid = await methods.trigger();
//     if (!valid) return;

//     // Last Step → Submit
//     if (activeStep === steps.length - 1) {
//       onFinalSubmit(); // 🔥 FINAL SUBMIT
//       return;
//     }

//     setActiveStep((prev) => prev + 1);
//   };

//   const handleBack = () => setActiveStep((prev) => prev - 1);


//   /** ⭐ RENDER STEP UI */
//   const renderStep = () => {
//     if (productType === "variable") {
//       switch (activeStep) {
//         case 0: return <StepBasicInfo />;
//         case 1: return <StepPricing />;
//         default: return null;
//       }
//     }

//     switch (activeStep) {
//       case 0: return <StepBasicInfo />;
//       case 1: return <StepMedia />;
//       case 2: return <StepPricing />;

//       default: return null;
//     }
//   };


//   return (
//     <FormProvider {...methods}>
//       <Paper sx={{ p: 4 }}>

//         {/* Stepper Header */}
//         <Stepper activeStep={activeStep} alternativeLabel>
//           {steps.map((label, index) => (
//             <Step key={index}>
//               <StepLabel>{label}</StepLabel>
//             </Step>
//           ))}
//         </Stepper>

//         {/* Step Body */}
//         <Box mt={4}>{renderStep()}</Box>

//         {/* Navigation Buttons */}
//         <Box display="flex" justifyContent="space-between" mt={4}>
//           <Button disabled={activeStep === 0} onClick={handleBack}>
//             Back
//           </Button>

//           <Button
//             variable="contained"
//             onClick={handleNext}
//             disabled={addProduct.isLoading}
//           >
//             {activeStep === steps.length - 1
//               ? (addProduct.isLoading ? "Submitting..." : "Submit")
//               : "Next"}
//           </Button>
//         </Box>
//       </Paper>
//     </FormProvider>
//   );
// }

import { useState, useEffect, useMemo } from "react";
import { Box, Stepper, Step, StepLabel, Button, Paper } from "@mui/material";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import useToastContext from "hooks/useToastContext";
import StepBasicInfo from "./steps/StepBasicInfo";
import StepMedia from "./steps/StepSecond";
// import StepPricing from "./steps/StepThird";
import StepAdditionalDetails from "./steps/StepThird";

import { useAddProduct } from "./hooks/useAddProduct";

const STORAGE_KEY = "product_form_draft";

export default function ProductFormStepper({ defaultValues }) {
  const getStepFields = (step, type) => {
    // STEP 0 – BASIC INFO (same for all)
    if (step === 0) {
      return [
        "title",
        "description",
        "categoryId",
        "brandId",
        "type",
        "images", // media is here
      ];
    }

    // STEP 1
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

    // STEP 1 for VARIABLE product
    if (step === 1 && type === "variable") {
      // example: variable products often don’t use these fields
      return [
        "manufacturerDetails.name",
        "manufacturerDetails.address",
        "careInstructions",
      ];
    }

    // STEP 2 (only exists for SIMPLE)
    if (step === 2 && type === "simple") {
      return [
        // REQUIRED
        "manufacturerDetails.name",
        "manufacturerDetails.address",
        "careInstructions",
        // REQUIRED PACKAGE DIMENSIONS
        // "packageDimensions.length",
        // "packageDimensions.width",
        // "packageDimensions.height",
      ];
    }

    return [];
  };


  /** ---- LOAD SAVED DRAFT SAFELY ---- */
  let savedDraft = {};
  try {
    savedDraft = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    savedDraft = {};
  }
  const navigate = useNavigate();

  // REMOVE BAD VALUES
  if (!savedDraft.type) delete savedDraft.type;

  const methods = useForm({
    defaultValues: {
      ...defaultValues,
      ...savedDraft,
    },
  });
  console.log("methods",methods);

  const { control } = methods;
  const notification = useToastContext();
  const addProduct = useAddProduct();

  /** ---- AUTO SAVE TO LOCALSTORAGE ---- */
  const watched = useWatch({ control });

  useEffect(() => {
    const safe = { ...watched };
    delete safe.images;
    delete safe.videos;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
  }, [watched]);


  /** ---- STEP LOGIC ---- */
  const productType = useWatch({ control, name: "type" });

  const steps = useMemo(() => {
    if (productType === "variable") {
      return ["Basic Info", "price & Stock"];
    }
    return ["Basic Info", "Price & Stock", "Additional details"];
  }, [productType]);

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => setActiveStep(0), [productType]);


  /** ---- FINAL SUBMIT ---- */
  const onFinalSubmit = () => {
    const values = methods.getValues();
    console.log("SUBMIT PAYLOAD:", values);

    addProduct.mutate(values, {
      onSuccess: (res) => {
        notification.success(res?.data?.message || "Product added");
        localStorage.removeItem(STORAGE_KEY);
        navigate("/product-manager");

      },
      onError: (err) => {
        notification.error(err?.response?.data?.message || "Error");
      },
    });
  };


  /** ---- NEXT BUTTON ---- */
  // const handleNext = async () => {
  //   console.log("het");
  //   // const valid = await methods.trigger();
  //   // if (!valid) return;

  //   if (activeStep === steps.length - 1) {
  //     onFinalSubmit();
  //     return;
  //   }

  //   setActiveStep((p) => p + 1);
  // };
  const handleNext = async () => {
    const fieldsToValidate = getStepFields(activeStep, productType); // ✅ FIX
    console.log(
      "Validating step:",
      activeStep,
      "fields:",
      getStepFields(activeStep, productType)
    );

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


  /** ---- RENDER STEP ---- */
  const renderStep = () => {
    if (productType === "variable") {
      switch (activeStep) {
        case 0: return <StepBasicInfo />;
        case 1: return <StepAdditionalDetails />;
        default: return null;
      }
    }

    switch (activeStep) {
      case 0: return <StepBasicInfo />;
      case 1: return <StepMedia />;
      case 2: return <StepAdditionalDetails />;
      // case 3: return <StepAdditionalDetails />;
      default: return null;
    }
  };


  return (
    <FormProvider {...methods}>
      <button onClick={() => navigate(-1)} className="bg-gray-300 rounded mt-3 ml-3 py-1 px-3">Back</button>
      <Paper sx={{ p: 4 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, idx) => (
            <Step key={idx}><StepLabel>{label}</StepLabel></Step>
          ))}
        </Stepper>

        <Box mt={4}>{renderStep()}</Box>

        <Box display="flex" justifyContent="space-between" mt={4}>
          <Button disabled={activeStep === 0} onClick={() => setActiveStep(p => p - 1)}>Back</Button>

          <Button variable="contained" onClick={handleNext} disabled={addProduct.isLoading}>
            {activeStep === steps.length - 1 ? "Submit" : "Next"}
          </Button>
        </Box>
      </Paper>
    </FormProvider>
  );
}
