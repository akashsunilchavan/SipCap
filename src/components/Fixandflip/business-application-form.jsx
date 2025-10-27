"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { X } from "lucide-react" // Keep Lucide React for the X icon

// --- ProgressBar Component (Consolidated) ---
const ProgressBar = ({ currentStep, stepLabels }) => {
  return (
    <div className="flex items-start justify-between w-full px-4 py-8">
      {stepLabels.map((label, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div className={`h-1.5 w-full ${index <= currentStep ? "bg-[#073fd8e4]" : "bg-stone-300"}`} />
          <div className="mt-2 text-sm font-medium text-center text-gray-800">{label}</div>
        </div>
      ))}
    </div>
  )
}

// --- CompanyInformationForm Component (Consolidated) ---
const CompanyInformationForm = ({ formData, updateFormData, errors }) => {
  const inputClass = (field) =>
    `peer w-full p-2.5 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 pt-6 ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`
  const labelClass = (field) =>
    `absolute left-3 top-1/2 -translate-y-1/2 text-base transition-all duration-200 peer-focus:-top-0 peer-focus:text-xs peer-focus:text-blue-600 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base ${
      errors[field] ? "text-red-500" : "text-gray-500"
    }`

  const renderInputField = (id, label, value, path, type = "text") => (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={(e) => updateFormData(path, e.target.value)}
        className={inputClass(id)}
        placeholder=" "
      />
      <label htmlFor={id} className={labelClass(id)}>
        {label} *
      </label>
      {errors[id] && <p className="mt-1 text-sm text-red-600">{errors[id]}</p>}
    </div>
  )

  return (
    <div className="p-6 border rounded-xl font-urbanist">
      <h2 className="mb-6 text-xl font-semibold text-gray-800">Company Information</h2>

      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2">
        {renderInputField("companyName", "Company Name", formData.companyName, "company.companyName")}
        {renderInputField("typeOfCompany", "Type of Company", formData.typeOfCompany, "company.typeOfCompany")}
        {renderInputField("industry", "Industry", formData.industry, "company.industry")}
        {renderInputField(
          "dateEstablished",
          "Date Established",
          formData.dateEstablished,
          "company.dateEstablished",
          "date",
        )}
        {renderInputField("registerNumber", "Register Number", formData.registerNumber, "company.registerNumber")}
        {renderInputField("taxId", "Tax ID", formData.taxId, "company.taxId")}
        {renderInputField("unitNumber", "Unit Number", formData.unitNumber, "company.unitNumber")}
      </div>

      <h3 className="mb-4 text-lg font-semibold text-gray-800">Address</h3>
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2">
        {renderInputField(
          "streetAddress",
          "Street address",
          formData.address.streetAddress,
          "company.address.streetAddress",
        )}
        {renderInputField("cityTown", "City / Town", formData.address.cityTown, "company.address.cityTown")}
        {renderInputField(
          "postalZipCode",
          "Postal / ZIP Code",
          formData.address.postalZipCode,
          "company.address.postalZipCode",
        )}
        {renderInputField(
          "stateProvinceRegion",
          "State / Province / Region",
          formData.address.stateProvinceRegion,
          "company.address.stateProvinceRegion",
        )}
        {renderInputField("country", "Country", formData.address.country, "company.address.country")}
      </div>

      <h3 className="mb-4 text-lg font-semibold text-gray-800">Contact Information</h3>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {renderInputField(
          "phoneLandline",
          "Phone (Landline)",
          formData.contact.phoneLandline,
          "company.contact.phoneLandline",
          "tel",
        )}
        {renderInputField("email", "Email", formData.contact.email, "company.contact.email", "email")}
        {renderInputField("website", "Website", formData.contact.website, "company.contact.website", "url")}
      </div>
    </div>
  )
}

// --- FinancialInformationForm Component (Consolidated) ---
const FinancialInformationForm = ({ formData, updateFormData, errors }) => {
  const inputClass = (field) =>
    `peer w-full p-2.5 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 pt-6 ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`
  const labelClass = (field) =>
    `absolute left-3 top-1/2 -translate-y-1/2 text-base transition-all duration-200 peer-focus:-top-0 peer-focus:text-xs peer-focus:text-blue-600 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base ${
      errors[field] ? "text-red-500" : "text-gray-500"
    }`

  const renderInputField = (id, label, value, path, type = "text") => (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={(e) => updateFormData(path, e.target.value)}
        className={inputClass(id)}
        placeholder=" "
      />
      <label htmlFor={id} className={labelClass(id)}>
        {label} *
      </label>
      {errors[id] && <p className="mt-1 text-sm text-red-600">{errors[id]}</p>}
    </div>
  )

  return (
    <div className="p-6 border rounded-xl font-urbanist">
      <h2 className="mb-6 text-xl font-semibold text-gray-800">Financial Information</h2>

      <h3 className="mb-4 text-lg font-semibold text-gray-800">Turnover</h3>
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        {renderInputField(
          "turnoverLastYear",
          "Last Year",
          formData.turnover.lastYear,
          "financial.turnover.lastYear",
          "number",
        )}
        {renderInputField(
          "turnoverCurrentYear",
          "Current Year",
          formData.turnover.currentYear,
          "financial.turnover.currentYear",
          "number",
        )}
        {renderInputField(
          "turnoverNextYearPlanned",
          "Next Year (Planned)",
          formData.turnover.nextYearPlanned,
          "financial.turnover.nextYearPlanned",
          "number",
        )}
        {renderInputField("turnoverCurrency", "Currency", formData.turnover.currency, "financial.turnover.currency")}
      </div>

      <h3 className="mb-4 text-lg font-semibold text-gray-800">Export Turnover</h3>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {renderInputField(
          "exportTurnoverLastYear",
          "Last Year",
          formData.exportTurnover.lastYear,
          "financial.exportTurnover.lastYear",
          "number",
        )}
        {renderInputField(
          "exportTurnoverCurrentYear",
          "Current Year",
          formData.exportTurnover.currentYear,
          "financial.exportTurnover.currentYear",
          "number",
        )}
        {renderInputField(
          "exportTurnoverNextYearPlanned",
          "Next Year (Planned)",
          formData.exportTurnover.nextYearPlanned,
          "financial.exportTurnover.nextYearPlanned",
          "number",
        )}
        {renderInputField(
          "exportTurnoverCurrency",
          "Currency",
          formData.exportTurnover.currency,
          "financial.exportTurnover.currency",
        )}
      </div>
    </div>
  )
}

// --- FactoringInformationForm Component (Consolidated) ---
const FactoringInformationForm = ({ formData, updateFormData, errors }) => {
  return (
    <div className="p-6 border rounded-xl font-urbanist">
      <h2 className="mb-6 text-xl font-semibold text-gray-800">Factoring Information</h2>

      <div className="mb-6">
        <label className="block mb-3 text-sm font-medium text-gray-700">
          Is there already a collaboration with one or more factoring companies? *
        </label>
        <div className="flex gap-6">
          {["yes", "no"].map((option) => (
            <label key={option} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="hasCollaboration"
                value={option}
                checked={formData.hasCollaboration === option}
                onChange={(e) => updateFormData("factoring.hasCollaboration", e.target.value)}
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700">{option === "yes" ? "Yes" : "No"}</span>
            </label>
          ))}
        </div>
        {errors.hasCollaboration && <p className="mt-1 text-sm text-red-600">{errors.hasCollaboration}</p>}
      </div>

      {formData.hasCollaboration === "yes" && (
        <div className="mb-6">
          <label htmlFor="collaboratingCompanies" className="block mb-2 text-sm font-medium text-gray-700">
            Please list every factoring company that you are collaborating with: *
          </label>
          <textarea
            id="collaboratingCompanies"
            name="collaboratingCompanies"
            value={formData.collaboratingCompanies}
            onChange={(e) => updateFormData("factoring.collaboratingCompanies", e.target.value)}
            rows={4}
            className={`w-full p-2.5 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
              errors.collaboratingCompanies ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter company names, separated by commas or new lines."
          ></textarea>
          {errors.collaboratingCompanies && (
            <p className="mt-1 text-sm text-red-600">{errors.collaboratingCompanies}</p>
          )}
        </div>
      )}
    </div>
  )
}

// --- BuyersInformationForm Component (Consolidated) ---
const BuyersInformationForm = ({ buyers, updateArrayItem, addBuyer, removeBuyer, errors }) => {
  const inputClass = (field) =>
    `peer w-full p-2.5 rounded-lg border focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 pt-6 ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`
  const labelClass = (field) =>
    `absolute left-3 top-1/2 -translate-y-1/2 text-base transition-all duration-200 peer-focus:-top-0 peer-focus:text-xs peer-focus:text-blue-600 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base ${
      errors[field] ? "text-red-500" : "text-gray-500"
    }`

  const renderInputField = (id, label, value, path, type = "text") => (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={(e) => updateArrayItem(Number.parseInt(id.split("_")[1]), path, e.target.value)}
        className={inputClass(id)}
        placeholder=" "
      />
      <label htmlFor={id} className={labelClass(id)}>
        {label} *
      </label>
      {errors[id] && <p className="mt-1 text-sm text-red-600">{errors[id]}</p>}
    </div>
  )

  return (
    <div className="p-6 border rounded-xl font-urbanist">
      <h2 className="mb-6 text-xl font-semibold text-gray-800">Buyers Planned For Factoring</h2>

      {buyers.map((buyer, index) => (
        <div key={index} className="relative p-6 mb-8 border rounded-lg shadow-sm">
          {buyers.length > 1 && (
            <button
              onClick={() => removeBuyer(index)}
              className="absolute flex items-center justify-center w-6 h-6 rounded-full top-4 right-4 hover:bg-gray-200"
              aria-label={`Remove buyer ${index + 1}`}
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
          <h3 className="mb-4 text-lg font-semibold text-gray-800">Buyer {index + 1}</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {renderInputField(`buyerName_${index}`, "Name", buyer.name, "name")}
            {renderInputField(`buyerCountry_${index}`, "Country", buyer.country, "country")}
            {renderInputField(`buyerCurrency_${index}`, "Currency", buyer.currency, "currency")}
            {renderInputField(
              `buyerTurnoverPerYear_${index}`,
              "Turnover (per year)",
              buyer.turnoverPerYear,
              "turnoverPerYear",
              "number",
            )}
            {renderInputField(`buyerPaymentTerm_${index}`, "Payment Term", buyer.paymentTerm, "paymentTerm")}
            {renderInputField(
              `buyerNumberOfInvoicesPerYear_${index}`,
              "Number of Invoices (per year)",
              buyer.numberOfInvoicesPerYear,
              "numberOfInvoicesPerYear",
              "number",
            )}
            {renderInputField(`buyerDispatch_${index}`, "Dispatch", buyer.dispatch, "dispatch")}
            {renderInputField(`buyerAssignment_${index}`, "Assignment", buyer.assignment, "assignment")}
            {renderInputField(`buyerFactor_${index}`, "Factor", buyer.factor, "factor")}
          </div>
        </div>
      ))}

      <button
        onClick={addBuyer}
        className="px-6 py-2 text-sm text-blue-700 border border-blue-700 rounded-lg hover:bg-blue-50"
      >
        + Add Another Buyer
      </button>
    </div>
  )
}

// --- Main BusinessApplicationForm Component ---
export default function BusinessApplicationForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    currentStep: 0,
    company: {
      companyName: "",
      typeOfCompany: "",
      industry: "",
      dateEstablished: "",
      registerNumber: "",
      taxId: "",
      unitNumber: "",
      address: {
        streetAddress: "",
        cityTown: "",
        postalZipCode: "",
        stateProvinceRegion: "",
        country: "",
      },
      contact: {
        phoneLandline: "",
        email: "",
        website: "",
      },
    },
    financial: {
      turnover: {
        lastYear: "",
        currentYear: "",
        nextYearPlanned: "",
        currency: "",
      },
      exportTurnover: {
        lastYear: "",
        currentYear: "",
        nextYearPlanned: "",
        currency: "",
      },
    },
    factoring: {
      hasCollaboration: "", // "yes" or "no"
      collaboratingCompanies: "",
    },
    buyers: [
      {
        name: "",
        country: "",
        currency: "",
        turnoverPerYear: "",
        paymentTerm: "",
        numberOfInvoicesPerYear: "",
        dispatch: "",
        assignment: "",
        factor: "",
      },
    ],
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Updated stepLabels - removed "Review & Submit"
  const stepLabels = ["Company Information", "Financial Information", "Factoring Information", "Buyers Information"]

  useEffect(() => {
    const saved = sessionStorage.getItem("businessApplicationForm")
    if (saved) {
      const parsed = JSON.parse(saved)
      setFormData((prev) => ({
        ...prev,
        ...parsed,
        // Ensure arrays are initialized if they were empty in saved data
        buyers:
          parsed.buyers && parsed.buyers.length > 0
            ? parsed.buyers
            : [
                {
                  name: "",
                  country: "",
                  currency: "",
                  turnoverPerYear: "",
                  paymentTerm: "",
                  numberOfInvoicesPerYear: "",
                  dispatch: "",
                  assignment: "",
                  factor: "",
                },
              ],
      }))
    }
  }, [])

  const updateFormData = (path, value) => {
    setFormData((prev) => {
      const newFormData = { ...prev }
      let current = newFormData
      const parts = path.split(".")

      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i]
        if (!current[part]) {
          current[part] = {}
        }
        current = current[part]
      }
      current[parts[parts.length - 1]] = value

      sessionStorage.setItem("businessApplicationForm", JSON.stringify(newFormData))
      return newFormData
    })
  }

  const updateArrayItem = (arrayName, index, field, value) => {
    setFormData((prev) => {
      const newFormData = { ...prev }
      const updatedArray = [...newFormData[arrayName]]

      if (updatedArray[index]) {
        const currentItem = { ...updatedArray[index] }

        if (field.includes(".")) {
          const parts = field.split(".")
          let nestedCurrent = currentItem
          for (let i = 0; i < parts.length - 1; i++) {
            const part = parts[i]
            if (!nestedCurrent[part]) {
              nestedCurrent[part] = {}
            }
            nestedCurrent = nestedCurrent[part]
          }
          nestedCurrent[parts[parts.length - 1]] = value
        } else {
          currentItem[field] = value
        }
        updatedArray[index] = currentItem
      }
      newFormData[arrayName] = updatedArray

      sessionStorage.setItem("businessApplicationForm", JSON.stringify(newFormData))
      return newFormData
    })
  }

  const addArrayItem = (arrayName, newItem) => {
    setFormData((prev) => {
      const newFormData = { ...prev }
      newFormData[arrayName] = [...newFormData[arrayName], newItem]
      sessionStorage.setItem("businessApplicationForm", JSON.stringify(newFormData))
      return newFormData
    })
  }

  const removeArrayItem = (arrayName, index) => {
    setFormData((prev) => {
      const newFormData = { ...prev }
      const updatedArray = [...newFormData[arrayName]]
      if (updatedArray.length > 1) {
        updatedArray.splice(index, 1)
        newFormData[arrayName] = updatedArray
        sessionStorage.setItem("businessApplicationForm", JSON.stringify(newFormData))
      }
      return newFormData
    })
  }

  const validateStep = () => {
    const newErrors = {}
    const { currentStep, company, financial, factoring, buyers } = formData

    if (currentStep === 0) {
      if (!company.companyName) newErrors.companyName = "Company Name is required."
      if (!company.typeOfCompany) newErrors.typeOfCompany = "Type of Company is required."
      if (!company.industry) newErrors.industry = "Industry is required."
      if (!company.dateEstablished) newErrors.dateEstablished = "Date Established is required."
      if (!company.registerNumber) newErrors.registerNumber = "Register Number is required."
      if (!company.taxId) newErrors.taxId = "Tax ID is required."
      if (!company.address.streetAddress) newErrors.streetAddress = "Street Address is required."
      if (!company.address.cityTown) newErrors.cityTown = "City / Town is required."
      if (!company.address.postalZipCode) newErrors.postalZipCode = "Postal / ZIP Code is required."
      if (!company.address.stateProvinceRegion) newErrors.stateProvinceRegion = "State / Province / Region is required."
      if (!company.address.country) newErrors.country = "Country is required."
      if (!company.contact.phoneLandline) newErrors.phoneLandline = "Phone (Landline) is required."
      if (!company.contact.email) newErrors.email = "Email is required."
      if (!company.contact.website) newErrors.website = "Website is required."
    } else if (currentStep === 1) {
      if (!financial.turnover.lastYear) newErrors.turnoverLastYear = "Last Year Turnover is required."
      if (!financial.turnover.currentYear) newErrors.turnoverCurrentYear = "Current Year Turnover is required."
      if (!financial.turnover.nextYearPlanned)
        newErrors.turnoverNextYearPlanned = "Next Year (Planned) Turnover is required."
      if (!financial.turnover.currency) newErrors.turnoverCurrency = "Turnover Currency is required."
      if (!financial.exportTurnover.lastYear)
        newErrors.exportTurnoverLastYear = "Last Year Export Turnover is required."
      if (!financial.exportTurnover.currentYear)
        newErrors.exportTurnoverCurrentYear = "Current Year Export Turnover is required."
      if (!financial.exportTurnover.nextYearPlanned)
        newErrors.exportTurnoverNextYearPlanned = "Next Year (Planned) Export Turnover is required."
      if (!financial.exportTurnover.currency) newErrors.exportTurnoverCurrency = "Export Turnover Currency is required."
    } else if (currentStep === 2) {
      if (!factoring.hasCollaboration) newErrors.hasCollaboration = "This field is required."
      if (factoring.hasCollaboration === "yes" && !factoring.collaboratingCompanies) {
        newErrors.collaboratingCompanies = "Please list collaborating companies."
      }
    } else if (currentStep === 3) {
      // This is now the final step before submission
      buyers.forEach((buyer, i) => {
        if (!buyer.name) newErrors[`buyerName_${i}`] = "Buyer Name is required."
        if (!buyer.country) newErrors[`buyerCountry_${i}`] = "Country is required."
        if (!buyer.currency) newErrors[`buyerCurrency_${i}`] = "Currency is required."
        if (!buyer.turnoverPerYear) newErrors[`buyerTurnoverPerYear_${i}`] = "Turnover is required."
        if (!buyer.paymentTerm) newErrors[`buyerPaymentTerm_${i}`] = "Payment Term is required."
        if (!buyer.numberOfInvoicesPerYear)
          newErrors[`buyerNumberOfInvoicesPerYear_${i}`] = "Number of Invoices is required."
        if (!buyer.dispatch) newErrors[`buyerDispatch_${i}`] = "Dispatch is required."
        if (!buyer.assignment) newErrors[`buyerAssignment_${i}`] = "Assignment is required."
        if (!buyer.factor) newErrors[`buyerFactor_${i}`] = "Factor is required."
      })
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    // If it's the last step, call handleSubmit instead of incrementing step
    if (formData.currentStep === stepLabels.length - 1) {
      handleSubmit()
    } else if (validateStep()) {
      setFormData({ ...formData, currentStep: formData.currentStep + 1 })
    }
  }

  const handleBack = () => {
    setFormData({ ...formData, currentStep: formData.currentStep - 1 })
  }

  const handleSubmit = async () => {
    if (!validateStep()) return // Validate the current (last) step before submitting
    setIsSubmitting(true)
    try {
      // This is your API endpoint for saving the data
      const response = await fetch("/api/submit-business-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!response.ok) throw new Error("Submission failed")
      sessionStorage.removeItem("businessApplicationForm")
      router.push("/success") // Redirect to a success page on successful submission
    } catch (error) {
      console.error("Submission error:", error)
      alert("Submission failed. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderCurrentStep = () => {
    switch (formData.currentStep) {
      case 0:
        return <CompanyInformationForm formData={formData.company} updateFormData={updateFormData} errors={errors} />
      case 1:
        return (
          <FinancialInformationForm formData={formData.financial} updateFormData={updateFormData} errors={errors} />
        )
      case 2:
        return (
          <FactoringInformationForm formData={formData.factoring} updateFormData={updateFormData} errors={errors} />
        )
      case 3: // This is now the final form step
        return (
          <BuyersInformationForm
            buyers={formData.buyers}
            updateArrayItem={(index, field, value) => updateArrayItem("buyers", index, field, value)}
            addBuyer={() =>
              addArrayItem("buyers", {
                name: "",
                country: "",
                currency: "",
                turnoverPerYear: "",
                paymentTerm: "",
                numberOfInvoicesPerYear: "",
                dispatch: "",
                assignment: "",
                factor: "",
              })
            }
            removeBuyer={(index) => removeArrayItem("buyers", index)}
            errors={errors}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl px-8 py-6 mx-auto">
      <div className="mb-8">
        <h1 className="mb-2 text-2xl font-bold text-center text-gray-800">Business Application</h1>
        <p className="text-center text-gray-600">Complete the form to apply for our services.</p>
      </div>
      <ProgressBar currentStep={formData.currentStep} stepLabels={stepLabels} />
      <div className="mt-6">{renderCurrentStep()}</div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        {formData.currentStep > 0 && (
          <button
            onClick={handleBack}
            className="px-6 py-2 text-blue-700 border border-blue-700 rounded-lg hover:bg-blue-50"
          >
            Back
          </button>
        )}
        {/* The "Next" button now becomes "Submit Application" on the last step */}
        <button
          onClick={handleNext} // This will call handleSubmit if it's the last step
          disabled={isSubmitting}
          className="px-6 py-2 ml-auto text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {formData.currentStep === stepLabels.length - 1
            ? isSubmitting
              ? "Submitting..."
              : "Submit Application"
            : "Next"}
        </button>
      </div>
    </div>
  )
}
