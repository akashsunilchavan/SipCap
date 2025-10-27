"use client"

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

export default FinancialInformationForm
