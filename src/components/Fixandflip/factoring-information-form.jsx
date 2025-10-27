"use client"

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

export default FactoringInformationForm
