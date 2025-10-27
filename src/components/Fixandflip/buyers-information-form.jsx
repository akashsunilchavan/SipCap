"use client"

import { X } from "lucide-react"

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

export default BuyersInformationForm
