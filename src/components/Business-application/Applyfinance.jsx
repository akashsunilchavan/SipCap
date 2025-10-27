"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Step0 from "./Step0";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";

const stepLabels = [
  "Contact Information",
  "Company Information",
  "Address Informati...",
  "Financial Information",
  "Buyers Planned",
];

const ApplyFinance = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResponse, setSubmitResponse] = useState(null);

  const [formData, setFormData] = useState({
    contact: [
      {
        phone: "",
        email: "",
        firstName: "",
        lastName: "",
      },
    ],
    company: [
      {
        name: "",
        typeOfCompany: "",
        registerNumber: "",
        taxId: "",
        unitNumber: "",
        industry: "",
        dateEstablished: "",
        website: "",
      },
    ],
    address: [
      {
        street: "",
        city: "",
        postalCode: "",
        state: "",
        country: "",
      },
    ],
    financial: [
      {
        turnoverLastYear: "",
        turnoverCurrentYear: "",
        turnoverNextYear: "",
        turnoverCurrency: "",
        exportLastYear: "",
        exportCurrentYear: "",
        exportNextYear: "",
        hasFactoring: "",
        factoringDetails: "",
        exportCurrency: "",
        factoringType: "",
        experienceYears: "",
        currentVolume: "",
        expectedVolume: "",
      },
    ],
    buyers: [
      {
        name: "",
        country: "",
        industry: "",
        relationshipYears: "",
        averageOrderValue: "",
        turnover: "",
        paymentTerm: "",
        numberOfInvoices: "",
        dispatch: "",
        assignment: "",
        factor: "",
        currency: "",
        insuranceAvailable: false,
      },
    ],
  });

  const [errors, setErrors] = useState({});

  const validateCurrentStep = () => {
    const e = {};
    const step = ["contact", "company", "address", "financial", "buyers"][
      currentStep
    ];
    const group = formData[step];

    group.forEach((entry, i) => {
      if (step === "contact") {
        if (!entry.phone) e[`${step}_${i}_phone`] = "Phone number is required";
        if (!entry.email) e[`${step}_${i}_email`] = "Email is required";
        if (!entry.firstName)
          e[`${step}_${i}_firstName`] = "First name is required";
        if (!entry.lastName)
          e[`${step}_${i}_lastName`] = "Last name is required";
      } else if (step === "company") {
        if (!entry.name) e[`${step}_${i}_name`] = "Company name is required";
        if (!entry.typeOfCompany)
          e[`${step}_${i}_typeOfCompany`] = "Company type is required";
        if (!entry.registerNumber)
          e[`${step}_${i}_registerNumber`] = "Register number is required";
        if (!entry.taxId)
          e[`${step}_${i}_taxId`] = "Tax ID is required";
        if (!entry.industry)
          e[`${step}_${i}_industry`] = "Industry is required";
        if (!entry.dateEstablished)
          e[`${step}_${i}_dateEstablished`] = "Date established is required";
        if (!entry.website) e[`${step}_${i}_website`] = "Website is required";
      } else if (step === "address") {
        if (!entry.street)
          e[`${step}_${i}_street`] = "Street address is required";
        if (!entry.postalCode)
          e[`${step}_${i}_postalCode`] = "Postal code is required";
        if (!entry.state) e[`${step}_${i}_state`] = "State is required";
        if (!entry.country) e[`${step}_${i}_country`] = "Country is required";
      } else if (step === "financial") {
        if (!entry.turnoverLastYear)
          e[`${step}_${i}_turnoverLastYear`] = "Last year turnover is required";
        if (!entry.turnoverCurrentYear)
          e[`${step}_${i}_turnoverCurrentYear`] =
            "Current year turnover is required";
        if (!entry.turnoverNextYear)
          e[`${step}_${i}_turnoverNextYear`] = "Next year turnover is required";
        if (!entry.exportLastYear)
          e[`${step}_${i}_exportLastYear`] = "Last year export is required";
        if (!entry.exportCurrentYear)
          e[`${step}_${i}_exportCurrentYear`] =
            "Current year export is required";
        if (!entry.exportNextYear)
          e[`${step}_${i}_exportNextYear`] = "Next year export is required";
        if (!entry.exportCurrency)
          e[`${step}_${i}_exportCurrency`] = "Export currency is required";
      } else if (step === "buyers") {
        if (!entry.name) e[`${step}_${i}_name`] = "Buyer name is required";
        if (!entry.country) e[`${step}_${i}_country`] = "Country is required";
        if (!entry.industry)
          e[`${step}_${i}_industry`] = "Industry is required";
        if (!entry.relationshipYears)
          e[`${step}_${i}_relationshipYears`] =
            "Relationship years is required";
        if (!entry.averageOrderValue)
          e[`${step}_${i}_averageOrderValue`] =
            "Average order value is required";
        if (!entry.turnover)
          e[`${step}_${i}_turnover`] = "Turnover is required";
        if (!entry.paymentTerm)
          e[`${step}_${i}_paymentTerm`] = "Payment term is required";
        if (!entry.numberOfInvoices)
          e[`${step}_${i}_numberOfInvoices`] = "Number of invoices is required";
        if (!entry.dispatch)
          e[`${step}_${i}_dispatch`] = "Dispatch is required";
        if (!entry.assignment)
          e[`${step}_${i}_assignment`] = "Assignment is required";
        if (!entry.currency)
          e[`${step}_${i}_currency`] = "Currency is required";
        // Note: factor and insuranceAvailable are optional, so no validation needed
      }
    });

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleGroupFieldChange = (
    groupKey,
    index,
    field,
    value,
    isFullReplace = false
  ) => {
    if (isFullReplace) {
      setFormData({ ...formData, [groupKey]: value });
      return;
    }
    const updatedGroup = [...formData[groupKey]];
    updatedGroup[index][field] = value;
    setFormData({ ...formData, [groupKey]: updatedGroup });

    const errorKey = `${groupKey}_${index}_${field}`;
    setErrors((prev) => ({ ...prev, [errorKey]: "" }));
  };

  const addGroupEntry = (groupKey, newEntry) => {
    setFormData({
      ...formData,
      [groupKey]: [...formData[groupKey], newEntry],
    });
  };
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  
  const removeGroupEntry = (groupKey, index) => {
    if (formData[groupKey].length > 1) {
      const updatedGroup = formData[groupKey].filter((_, i) => i !== index);
      setFormData({ ...formData, [groupKey]: updatedGroup });
    }
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep((prev) => prev + 1);
      scrollToTop();
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
    scrollToTop();
  };

  const handleSubmit = async () => {
    if (validateCurrentStep()) {
      setIsSubmitting(true);
      try {
        const payload = {
          ...formData,
        };

        console.log("Submitting payload:", payload);

        const res = await fetch(
          "https://eximtradefinance.com/api/send-detail-mail.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );

        const responseText = await res.text();

        let responseData;
        try {
          responseData = JSON.parse(responseText);
        } catch {
          responseData = {
            success: res.ok,
            message: responseText || "Request completed",
          };
        }

        if (res.ok) {
          setSubmitResponse(responseData);
          console.log("Application submitted successfully!", responseData);

          router.push("/buyer-limit-application");
        } else {
          throw new Error(responseData.message || "Submission failed");
        }
      } catch (err) {
        console.error("Submission error:", err);
        alert(`Error: ${err.message}`);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      alert("Please fill in all required fields before submitting.");
    }
  };

  const renderStepComponent = () => {
    const commonProps = {
      data: formData,
      errors,
      handleChange: handleGroupFieldChange,
      addEntry: addGroupEntry,
      removeEntry: removeGroupEntry,
    };

    switch (currentStep) {
      case 0:
        return <Step0 {...commonProps} />;
      case 1:
        return <Step1 {...commonProps} />;
      case 2:
        return <Step2 {...commonProps} />;
      case 3:
        return <Step3 {...commonProps} />;
      case 4:
        return <Step4 {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="pb-14 pt-14 bg-[#f8f8f8] font-Schibsted-Grotesk">
      <div className="flex flex-col px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
        <div className="mb-8 sm:hidden font-Schibsted-Grotesk">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-medium text-gray-600 font-Schibsted-Grotesk">
              Step {currentStep + 1} of {stepLabels.length}
            </span>
            <span className="text-xl text-gray-500 ">
              {Math.round(((currentStep + 1) / stepLabels.length) * 100)}%
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full">
            <div
              className="h-2 transition-all duration-300 ease-in-out bg-blue-600 rounded-full"
              style={{
                width: `${((currentStep + 1) / stepLabels.length) * 100}%`,
              }}
            />
          </div>
          <div className="mt-2 text-xs font-medium text-gray-800">
            {stepLabels[currentStep]}
          </div>
        </div>

        <div className="items-start justify-between hidden w-full mb-12 space-x-4 sm:flex lg:mb-20 lg:space-x-10">
          {stepLabels.map((label, index) => (
            <div key={index} className="flex flex-col flex-1 min-w-0">
              <div
                className={`h-1.5 w-full ${
                  index <= currentStep ? "bg-blue-600" : "bg-stone-300"
                } transition-colors duration-300`}
              />
              <div className="mt-2 text-xs font-medium text-gray-800 truncate lg:text-sm">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="">{renderStepComponent()}</div>

      <div className="px-4 -mt-12 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
        <div className="bg-white flex flex-col sm:flex-row justify-between border-r border-l border-b border-[#c0c0c0] px-4 sm:px-8 lg:px-16 py-6 sm:py-8 lg:pb-10 space-y-4 sm:space-y-0">
          <button
            onClick={() => {
              handleBack();
              scrollToTop();
            }}
            disabled={currentStep === 0}
            className="order-2 w-full px-6 py-3 text-black transition-colors bg-gray-300 rounded sm:w-auto disabled:opacity-50 hover:bg-gray-400 sm:order-1"
          >
            Back
          </button>
          {currentStep < stepLabels.length - 1 ? (
            <button
              onClick={() => {
                handleNext();
                scrollToTop();
              }}
              className="order-1 w-full px-6 py-3 text-white transition-colors bg-blue-600 rounded sm:w-auto hover:bg-blue-700 sm:order-2"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center justify-center order-1 w-full gap-2 px-6 py-3 text-white transition-colors bg-green-600 rounded sm:w-auto disabled:opacity-50 hover:bg-green-700 sm:order-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                "Submit & Continue with Buyer Limit Application"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplyFinance;