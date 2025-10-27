"use client"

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

export default CompanyInformationForm
