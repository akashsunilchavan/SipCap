"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Buyer0 from "./Buyer0";
import Buyer1 from "./Buyer1";

const stepLabels = ["Contact Information", "Company Information"];

const Buyerlimit = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    contact: [
      {
        clientName: "",
        personInCharge: "",
        clientNumber: "",
      },
    ],
    company: [
      {
        companyName: "",
        companyPersonInCharge: "",
        registrationNumber: "",
        vatNumber: "",
        streetAddress: "",
        cityTown: "",
        postalCode: "",
        stateProvince: "",
        country: "",
        personInChargeEmail: "",
        phone: "",
        website: "",
        currentTurnover: "",
        expectedTurnover: "",
        incoterms: "",
        paymentTermDays: "",
        creditLimitRequest: "",
      },
    ],
  });
  const [errors, setErrors] = useState({});

  const validateCurrentStep = () => {
    const e = {};
    const step = ["contact", "company"][currentStep];
    const group = formData[step];
    group.forEach((entry, i) => {
      if (step === "contact") {
        if (!entry.clientName)
          e[`${step}_${i}_clientName`] = "Client name is required";
      } else if (step === "company") {
        if (!entry.companyName)
          e[`${step}_${i}_companyName`] = "Company name is required";
        if (!entry.registrationNumber)
          e[`${step}_${i}_registrationNumber`] =
            "Registration number is required";
        if (!entry.streetAddress)
          e[`${step}_${i}_streetAddress`] = "Street address is required";
        if (!entry.cityTown)
          e[`${step}_${i}_cityTown`] = "City/Town is required";
        if (!entry.postalCode)
          e[`${step}_${i}_postalCode`] = "Postal code is required";
        if (!entry.stateProvince)
          e[`${step}_${i}_stateProvince`] = "State/Province is required";
        if (!entry.country) e[`${step}_${i}_country`] = "Country is required";
        if (!entry.personInChargeEmail)
          e[`${step}_${i}_personInChargeEmail`] =
            "Person in charge email is required";
        if (!entry.phone) e[`${step}_${i}_phone`] = "Phone is required";
        if (!entry.website) e[`${step}_${i}_website`] = "Website is required";
        if (!entry.currentTurnover)
          e[`${step}_${i}_currentTurnover`] = "Current turnover is required";
        if (!entry.expectedTurnover)
          e[`${step}_${i}_expectedTurnover`] = "Expected turnover is required";
        if (!entry.incoterms)
          e[`${step}_${i}_incoterms`] = "Incoterms is required";
        if (!entry.paymentTermDays)
          e[`${step}_${i}_paymentTermDays`] = "Payment term days is required";
        if (!entry.creditLimitRequest)
          e[`${step}_${i}_creditLimitRequest`] =
            "Credit limit request is required";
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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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

        const res = await fetch("https://eximtradefinance.com/api/send-buyerlimited-mail.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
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
          console.log("Application submitted successfully!", responseData);
          setShowSuccessModal(true);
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
    };
    switch (currentStep) {
      case 0:
        return <Buyer0 {...commonProps} />;
      case 1:
        return <Buyer1 {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="pb-14 pt-14 bg-[#f8f8f8] font-Schibsted-Grotesk">
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div
            className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-green-500/10 opacity-80"
            onClick={() => setShowSuccessModal(false)}
          ></div>

          <div className="relative w-full max-w-md overflow-hidden transition-all duration-300 transform bg-white shadow-2xl rounded-2xl animate-float-up">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500"></div>

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-confetti"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.1}s`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                  }}
                ></div>
              ))}
            </div>

            <div className="p-8 text-center">
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="absolute w-24 h-24 bg-green-100 rounded-full animate-pulse-slow"></div>
                <div className="flex items-center justify-center w-20 h-20 bg-green-500 rounded-full shadow-lg">
                  <svg
                    className="w-10 h-10 text-white animate-checkmark"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                </div>
              </div>

              <h2 className="mb-3 text-2xl font-bold text-gray-800 font-Schibsted-Grotesk sm:text-3xl">
                Application Submitted!
              </h2>
              <p className="mb-6 text-gray-600 font-Schibsted-Grotesk">
                We've received your buyer limit application. Our team will
                review it and contact you within{" "}
                <span className="font-semibold text-blue-600">
                  2-3 business days
                </span>
                .
              </p>

              <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3">
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    router.push("/");
                  }}
                  className="flex-1 px-6 py-3 font-medium text-white transition-all duration-300 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 hover:shadow-lg"
                >
                  Return to Home
                </button>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="flex-1 px-6 py-3 font-medium text-gray-700 transition-all duration-300 bg-gray-100 rounded-lg hover:bg-gray-200 hover:shadow-md"
                >
                  Close
                </button>
              </div>

              <p className="mt-4 text-xs text-gray-500">
                Need immediate help?{" "}
                <a
                  href="mailto:support@example.com"
                  className="text-blue-500 hover:underline"
                >
                  Contact support
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
        <div className="mb-8 sm:hidden font-Schibsted-Grotesk">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-medium text-gray-600 font-Schibsted-Grotesk">
              Step {currentStep + 1} of {stepLabels.length}
            </span>
            <span className="text-xl text-gray-500">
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
      
      <div>{renderStepComponent()}</div>
     
      <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
        <div className="bg-white flex flex-col sm:flex-row justify-between border-r border-l border-b border-[#c0c0c0] px-4 sm:px-8 lg:px-16 py-6 sm:py-8 lg:pb-10 space-y-4 sm:space-y-0">
          <button
            onClick={() => {
              handleBack();
              scrollToTop();
            }}
            disabled={currentStep === 0}
            className="order-2 w-full px-6 py-3 text-black transition-colors bg-blue-400 rounded sm:w-auto disabled:opacity-50 hover:bg-blue-200 sm:order-1"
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
                "Submit Application"
              )}
            </button>
          )}
        </div>
      </div>
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes float-up {
          from { 
            transform: translateY(20px);
            opacity: 0;
          }
          to { 
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes checkmark {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.05); opacity: 0.9; }
        }
        
        @keyframes confetti {
          0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(500px) rotate(360deg); opacity: 0; }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .animate-float-up {
          animation: float-up 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .animate-checkmark {
          animation: checkmark 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        
        .animate-confetti {
          animation: confetti 3s linear forwards;
        }

      `}</style>
    </div>
  );
};

export default Buyerlimit;
