import React from "react";
function Footer() {
  return (
    <footer className="text-black bg-[#F1F0F5] rounded-b-full rounded-l-3xl rounded-r-3xl body-font pt-10 font-inter">
      <div className="container px-4 mx-auto mb-10">
        <div className="xl:flex xl:flex-row xl:justify-evenly lg:flex lg:flex-row lg:justify-evenly">
          <div className="flex flex-row space-x-20">
            <div className="flex flex-col" data-aos="fade-up">
              <h4 className="text-[#113091] xl:text-[24px] lg:text-[24px] font-Schibsted-Grotesk font-semibold mb-2">
                Our Services
              </h4>
              <ul className="text-[16px] space-y-4 flex-grow">
                <li>
                  <a href="trade-finance" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Trade Finance
                  </a>
                </li>

                <li>
                  <a href="invoice-finance" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Invoice Finance
                  </a>
                </li>
                <li>
                  <a
                    href="supply-chain-finance"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Supply Chain Finance
                  </a>
                </li>
                <li>
                  <a
                    href="invoice-finance-factoring"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Invoice Finance Factoring
                  </a>
                </li>

                <li>
                  <a
                    href="purchase-order-finance"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Purchase Order Finance
                  </a>
                </li>
                <li>
                  <a href="receivables-finance" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Receivables Finance
                  </a>
                </li>
                <li>
                  <a href="export-factoring" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Export Factoring
                  </a>
                </li>
              </ul>
            </div>

            <div
              className="flex flex-col mb-4 xl:mb-0 lg:mb-0"
              data-aos="fade-down"
            >
              <h4 className="text-[#113091]  font-Schibsted-Grotesk  xl:text-[24px] lg:text-[24px] font-semibold mb-2 ">
                Company
              </h4>
              <ul className="text-[16px] space-y-4 flex-grow">
                <li>
                  <a href="about-us" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="contact" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Resources
                  </a>
                </li>
                <li>
                  <a href="privacy-policy" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="terms-and-conditions"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="flex flex-col mb-4 xl:mb-0 lg:mb-0"
            data-aos="fade-up"
          >
            <h4 className="text-[#113091] font-Schibsted-Grotesk  xl:text-[24px] lg:text-[24px] font-semibold mb-2 ">
              Head Quarter
            </h4>
            <div className="flex-grow -mt-6 font-Schibsted-Grotesk">
              <br />
              Exim Trade Finance
              <br />
              30 Wall Street, 7-8 Fl Suite #133, <br></br>New York, NY, 10005,
              USA .
              <br />
              <a
                href="mailto:info@eximtradefinance.com"
                className="font-semibold text-blue-500 hover:text-blue-600 font-Schibsted-Grotesk"
              >
                info@eximtradefinance.com
              </a>
              <div className="mt-3 text-slate-700">
                <div className="flex list-none font-Schibsted-Grotesk">
                  <h1 className="font-semibold text-blue-500 font-Schibsted-Grotesk">Tel: </h1>
                  <li> +1 (929) 563-6077 </li>{" "}
                </div>

              
              </div>
            </div>
          </div>

          <div
            data-aos="fade-down"
            className="flex flex-col items-center w-full xl:w-96 lg:w-96 xl:items-start lg:items-start"
          >
            <a
              href="#"
              className="flex items-center justify-center mb-3 ml-16 text-black"
            >
              <img
                src="/exim_logo.png"
                alt="EximTradeFinance Logo"
                className="h-14"
              />
            </a>
            <div className="text-black text-[16px] mt-4 font-Schibsted-Grotesk">
              <p>
                We provide flexible trade finance solutions to help businesses
                grow across borders. Our goal is to simplify finance and
                strengthen your cash flow at every stage.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-10 bg-gradient-to-r from-blue-400 to-blue-500">
        <div className="flex flex-wrap items-center justify-between w-full mx-auto py-7 sm:flex-row">
          <p className="text-sm text-black font-inter">
            © 2025. <strong className="text-white">EximTradeFinance</strong> All
            Rights Reserved.
          </p>
          <p className="py-2 space-x-10 xl:py-0 lg:py-0">
            <a
              href="terms-and-conditions"
              className="text-sm text-white hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="terms-and-conditions"
              className="text-sm text-white hover:underline"
            >
              Terms & Conditions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;



// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Step0 from "./Step0";
// import Step1 from "./Step1";
// import Step2 from "./Step2";
// import Step3 from "./Step3";
// import Step4 from "./Step4";
// import Step5 from "./Step5";

// const stepLabels = [
//   "Contact Information",
//   "Company Information",
//   "Address Informati...",
//   "Financial Information",
//   "Factoring Information",
//   "Buyers Planned",
// ];

// const ApplyFinance = () => {
//   const router = useRouter();
//   const [currentStep, setCurrentStep] = useState(0);
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitResponse, setSubmitResponse] = useState(null);

//   const [formData, setFormData] = useState({
//     contact: [
//       {
//         phone: "",
//         email: "",
//         firstName: "",
//         lastName: "",
//       },
//     ],
//     company: [
//       {
//         name: "",
//         typeOfCompany: "",
//         industry: "",
//         dateEstablished: "",
//         website: "",
//       },
//     ],
//     address: [
//       {
//         street: "",
//         city: "",
//         postalCode: "",
//         state: "",
//         country: "",
//       },
//     ],
//     financial: [
//       {
//         turnoverLastYear: "",
//         turnoverCurrentYear: "",
//         turnoverNextYear: "",
//         turnoverCurrency: "",
//         exportLastYear: "",
//         exportCurrentYear: "",
//         exportNextYear: "",
//         exportCurrency: "",
//         factoringCompanies: "",
//       },
//     ],
//     factoring: [
//       {
//         factoringType: "",
//         experienceYears: "",
//         currentVolume: "",
//         expectedVolume: "",
//       },
//     ],
//     buyers: [
//       {
//         name: "",
//         country: "",
//         industry: "",
//         relationshipYears: "",
//         averageOrderValue: "",
//       },
//     ],
//   });

//   const [errors, setErrors] = useState({});

//   const validateCurrentStep = () => {
//     const e = {};
//     const step = [
//       "contact",
//       "company",
//       "address",
//       "financial",
//       "factoring",
//       "buyers",
//     ][currentStep];
//     const group = formData[step];

//     group.forEach((entry, i) => {
//       if (step === "contact") {
//         if (!entry.phone) e[`${step}_${i}_phone`] = "Phone number is required";
//         if (!entry.email) e[`${step}_${i}_email`] = "Email is required";
//         if (!entry.firstName)
//           e[`${step}_${i}_firstName`] = "First name is required";
//         if (!entry.lastName)
//           e[`${step}_${i}_lastName`] = "Last name is required";
//       } else if (step === "company") {
//         if (!entry.name) e[`${step}_${i}_name`] = "Company name is required";
//         if (!entry.typeOfCompany)
//           e[`${step}_${i}_typeOfCompany`] = "Company type is required";
//         if (!entry.industry)
//           e[`${step}_${i}_industry`] = "Industry is required";
//         if (!entry.dateEstablished)
//           e[`${step}_${i}_dateEstablished`] = "Date established is required";
//         if (!entry.website) e[`${step}_${i}_website`] = "Website is required";
//       } else if (step === "address") {
//         if (!entry.street)
//           e[`${step}_${i}_street`] = "Street address is required";
//         if (!entry.postalCode)
//           e[`${step}_${i}_postalCode`] = "Postal code is required";
//         if (!entry.state) e[`${step}_${i}_state`] = "State is required";
//         if (!entry.country) e[`${step}_${i}_country`] = "Country is required";
//       } else if (step === "financial") {
//         if (!entry.turnoverLastYear)
//           e[`${step}_${i}_turnoverLastYear`] = "Last year turnover is required";
//         if (!entry.turnoverCurrentYear)
//           e[`${step}_${i}_turnoverCurrentYear`] =
//             "Current year turnover is required";
//         if (!entry.turnoverNextYear)
//           e[`${step}_${i}_turnoverNextYear`] = "Next year turnover is required";
//         if (!entry.exportLastYear)
//           e[`${step}_${i}_exportLastYear`] = "Last year export is required";
//         if (!entry.exportCurrentYear)
//           e[`${step}_${i}_exportCurrentYear`] =
//             "Current year export is required";
//         if (!entry.exportNextYear)
//           e[`${step}_${i}_exportNextYear`] = "Next year export is required";
//         if (!entry.exportCurrency)
//           e[`${step}_${i}_exportCurrency`] = "Export currency is required";
//       } else if (step === "factoring") {
//         if (!entry.factoringType)
//           e[`${step}_${i}_factoringType`] = "Factoring type is required";
//         if (!entry.experienceYears)
//           e[`${step}_${i}_experienceYears`] = "Experience years is required";
//         if (!entry.currentVolume)
//           e[`${step}_${i}_currentVolume`] = "Current volume is required";
//         if (!entry.expectedVolume)
//           e[`${step}_${i}_expectedVolume`] = "Expected volume is required";
//       }
//     });

//     setErrors(e);
//     return Object.keys(e).length === 0;
//   };

//   const handleGroupFieldChange = (
//     groupKey,
//     index,
//     field,
//     value,
//     isFullReplace = false
//   ) => {
//     if (isFullReplace) {
//       setFormData({ ...formData, [groupKey]: value });
//       return;
//     }
//     const updatedGroup = [...formData[groupKey]];
//     updatedGroup[index][field] = value;
//     setFormData({ ...formData, [groupKey]: updatedGroup });

//     const errorKey = `${groupKey}_${index}_${field}`;
//     setErrors((prev) => ({ ...prev, [errorKey]: "" }));
//   };

//   const addGroupEntry = (groupKey, newEntry) => {
//     setFormData({
//       ...formData,
//       [groupKey]: [...formData[groupKey], newEntry],
//     });
//   };
//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };
//   const removeGroupEntry = (groupKey, index) => {
//     if (formData[groupKey].length > 1) {
//       const updatedGroup = formData[groupKey].filter((_, i) => i !== index);
//       setFormData({ ...formData, [groupKey]: updatedGroup });
//     }
//   };

//   const handleNext = () => {
//     if (validateCurrentStep()) {
//       setCurrentStep((prev) => prev + 1);
//       scrollToTop(); 
//     }
//   };

//   const handleBack = () => {
//     setCurrentStep((prev) => prev - 1);
//     scrollToTop(); 
//   };
//   const handleSubmit = async () => {
//     if (validateCurrentStep()) {
//       setIsSubmitting(true);
//       try {
//         const payload = {
//           ...formData,
//           loanType: "Fix and Flip Loan",
//           submittedAt: new Date().toISOString(),
//           applicationId: `FFL-${Date.now()}`,
//         };

//         console.log("Submitting payload:", payload);

//         const res = await fetch("", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(payload),
//         });

//         const responseText = await res.text();

        
//         let responseData;
//         try {
//           responseData = JSON.parse(responseText);
//         } catch {
 
//           responseData = {
//             success: res.ok,
//             message: responseText || "Request completed",
//           };
//         }

//         if (res.ok) {
//           setSubmitResponse(responseData);
//           setShowSuccessModal(true);
//           console.log("Application submitted successfully!", responseData);
//         } else {
//           throw new Error(responseData.message || "Submission failed");
//         }
//       } catch (err) {
//         console.error("Submission error:", err);
//         alert(`Error: ${err.message}`);
//       } finally {
//         setIsSubmitting(false);
//       }
//     } else {
//       alert("Please fill in all required fields before submitting.");
//     }
//   };

//   const renderStepComponent = () => {
//     const commonProps = {
//       data: formData,
//       errors,
//       handleChange: handleGroupFieldChange,
//       addEntry: addGroupEntry,
//       removeEntry: removeGroupEntry,
//     };

//     switch (currentStep) {
//       case 0:
//         return <Step0 {...commonProps} />;
//       case 1:
//         return <Step1 {...commonProps} />;
//       case 2:
//         return <Step2 {...commonProps} />;
//       case 3:
//         return <Step3 {...commonProps} />;
//       case 4:
//         return <Step4 {...commonProps} />;
//       case 5:
//         return <Step5 {...commonProps} />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="pb-14 pt-14 bg-[#f8f8f8]">
//       {showSuccessModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
//           <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl sm:p-8">
//             <div className="text-center">
//               <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full">
//                 <svg
//                   className="w-8 h-8 text-green-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M5 13l4 4L19 7"
//                   ></path>
//                 </svg>
//               </div>
//               <h2 className="mb-2 text-xl font-bold text-green-600 font-Schibsted-Grotesk sm:text-2xl">
//                 Application Submitted!
//               </h2>
//               <p className="mb-4 text-sm text-gray-700 sm:text-base font-Schibsted-Grotesk">
//                 Thank you for your application. We have received your submission
//                 and will review it shortly.
//               </p>
//               <div className="space-y-2">
//                 <button
//                   onClick={() => {
//                     setShowSuccessModal(false);
//                     router.push("/");
//                   }}
//                   className="w-full px-4 py-2 text-white transition-colors bg-blue-600 rounded font-Schibsted-Grotesk hover:bg-blue-700"
//                 >
//                   Return to Home
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="flex flex-col px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
//         <div className="mb-8 sm:hidden font-Schibsted-Grotesk">
//           <div className="flex items-center justify-between mb-4">
//             <span className="text-xl font-medium text-gray-600 font-Schibsted-Grotesk">
//               Step {currentStep + 1} of {stepLabels.length}
//             </span>
//             <span className="text-xl text-gray-500 ">
//               {Math.round(((currentStep + 1) / stepLabels.length) * 100)}%
//             </span>
//           </div>
//           <div className="w-full h-2 bg-gray-200 rounded-full">
//             <div
//               className="h-2 transition-all duration-300 ease-in-out bg-blue-600 rounded-full"
//               style={{
//                 width: `${((currentStep + 1) / stepLabels.length) * 100}%`,
//               }}
//             />
//           </div>
//           <div className="mt-2 text-xs font-medium text-gray-800">
//             {stepLabels[currentStep]}
//           </div>
//         </div>

//         <div className="items-start justify-between hidden w-full mb-12 space-x-4 sm:flex lg:mb-20 lg:space-x-10">
//           {stepLabels.map((label, index) => (
//             <div key={index} className="flex flex-col flex-1 min-w-0">
//               <div
//                 className={`h-1.5 w-full ${
//                   index <= currentStep ? "bg-blue-600" : "bg-stone-300"
//                 } transition-colors duration-300`}
//               />
//               <div className="mt-2 text-xs font-medium text-gray-800 truncate lg:text-sm">
//                 {label}
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
//           <h1 className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk">
//             Business Application
//           </h1>
//           <div className="flex-shrink-0 w-40 sm:w-48 lg:w-56">
//             <img
//               src="/exim_trade_logo.png"
//               alt="Exim Trade Logo"
//               className="object-contain w-full h-12 sm:h-24"
//             />
//           </div>
//         </div>
//       </div>

//       <div className="">{renderStepComponent()}</div>

//       <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
//         <div className="bg-white flex flex-col sm:flex-row justify-between border-r border-l border-b border-[#c0c0c0] px-4 sm:px-8 lg:px-16 py-6 sm:py-8 lg:pb-10 space-y-4 sm:space-y-0">
//           <button
//             onClick={() => {
//               handleBack();
//               scrollToTop(); 
//             }}
//             disabled={currentStep === 0}
//             className="order-2 w-full px-6 py-3 text-black transition-colors bg-gray-300 rounded sm:w-auto disabled:opacity-50 hover:bg-gray-400 sm:order-1"
//           >
//             Back
//           </button>
//           {currentStep < stepLabels.length - 1 ? (
//             <button
//               onClick={() => {
//                 handleNext();
//                 scrollToTop();
//               }}
//               className="order-1 w-full px-6 py-3 text-white transition-colors bg-blue-600 rounded sm:w-auto hover:bg-blue-700 sm:order-2"
//             >
//               Next
//             </button>
//           ) : (
//             <button
//               onClick={handleSubmit}
//               disabled={isSubmitting}
//               className="flex items-center justify-center order-1 w-full gap-2 px-6 py-3 text-white transition-colors bg-green-600 rounded sm:w-auto disabled:opacity-50 hover:bg-green-700 sm:order-2"
//             >
//               {isSubmitting ? (
//                 <>
//                   <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
//                     <circle
//                       className="opacity-25"
//                       cx="12"
//                       cy="12"
//                       r="10"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                       fill="none"
//                     ></circle>
//                     <path
//                       className="opacity-75"
//                       fill="currentColor"
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     ></path>
//                   </svg>
//                   Submitting...
//                 </>
//               ) : (
//                 "Submit Application"
//               )}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ApplyFinance;
