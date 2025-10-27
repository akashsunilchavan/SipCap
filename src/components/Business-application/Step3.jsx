"use client"

const Step3 = ({ data, errors, handleChange }) => {
  const handleKeyDown = (e) => {
    if (/\d/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleCurrencyChange = (field, index, value) => {
    handleChange("financial", index, field, value.toUpperCase());
  };

  const currencies = [
    "AUD", "CAD", "CHF", "EUR", "GBP", "HKD", "HUF", "USD"
  ];

  return (
    <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
      <div className="min-h-screen bg-white border-r border-l border-[#c0c0c0]">
        <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
          <h1 className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk" data-aos="fade-right">
           ➤ Business Application:- Financial  Information
          </h1>
          <div className="flex-shrink-0 w-40 sm:w-48 lg:w-56">
            <img
              src="/exim_trade_logo.png"
              alt="Exim Trade Logo"
              className="object-contain w-full h-12 sm:h-24"
            />
          </div>
        </div>
        <div className="p-4 py-8 sm:p-6 lg:p-8 sm:py-10 lg:py-14">
          <h2 className="px-2 mb-6 text-lg font-semibold text-blue-900 sm:px-4 lg:px-8 sm:mb-8 lg:mb-10 sm:text-xl font-Red-Hat-Display">
            Financial Information
          </h2>
          {data.financial.map((finan, index) => (
            <div key={index} className="px-2 space-y-8 sm:px-4 lg:px-8 sm:space-y-10 lg:space-y-12">
              {/* Annual Revenue Section */}
              <div>
                <h3 className="mb-4 text-base font-semibold text-gray-800 sm:mb-6 sm:text-lg">Annual Revenue - Turnover</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:gap-8">
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Last Year <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={finan.turnoverLastYear}
                      onChange={(e) => handleChange("financial", index, "turnoverLastYear", e.target.value)}
                      placeholder="Enter amount"
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`financial_${index}_turnoverLastYear`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_turnoverLastYear`]}</p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Current Year <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={finan.turnoverCurrentYear}
                      onChange={(e) => handleChange("financial", index, "turnoverCurrentYear", e.target.value)}
                      placeholder="Enter amount"
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                    />
                    {errors[`financial_${index}_turnoverCurrentYear`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_turnoverCurrentYear`]}</p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Next Year <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={finan.turnoverNextYear}
                      onChange={(e) => handleChange("financial", index, "turnoverNextYear", e.target.value)}
                      placeholder="Enter amount"
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                    />
                    {errors[`financial_${index}_turnoverNextYear`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_turnoverNextYear`]}</p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">Currency</label>
                    <select
                      value={finan.turnoverCurrency || ''}
                      onChange={(e) => handleChange("financial", index, "turnoverCurrency", e.target.value)}
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Currency</option>
                      {currencies.map((currency) => (
                        <option key={currency} value={currency}>{currency}</option>
                      ))}
                    </select>
                    {errors[`financial_${index}_turnoverCurrency`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_turnoverCurrency`]}</p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-base font-semibold text-gray-800 sm:mb-6 sm:text-lg">Export Turnover</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:gap-8">
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Last Year <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={finan.exportLastYear}
                      onChange={(e) => handleChange("financial", index, "exportLastYear", e.target.value)}
                      placeholder="Enter amount"
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                    />
                    {errors[`financial_${index}_exportLastYear`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_exportLastYear`]}</p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Current Year <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={finan.exportCurrentYear}
                      onChange={(e) => handleChange("financial", index, "exportCurrentYear", e.target.value)}
                      placeholder="Enter amount"
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`financial_${index}_exportCurrentYear`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_exportCurrentYear`]}</p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Next Year <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={finan.exportNextYear}
                      onChange={(e) => handleChange("financial", index, "exportNextYear", e.target.value)}
                      placeholder="Enter amount"
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`financial_${index}_exportNextYear`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_exportNextYear`]}</p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Currency <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={finan.exportCurrency || ''}
                      onChange={(e) => handleChange("financial", index, "exportCurrency", e.target.value)}
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                    >
                      <option value="">Select Currency</option>
                      {currencies.map((currency) => (
                        <option key={currency} value={currency}>{currency}</option>
                      ))}
                    </select>
                    {errors[`financial_${index}_exportCurrency`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_exportCurrency`]}</p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                {/* Factoring Information Section */}
                <div className="mb-4">
                  <label className="block mt-12 mb-2 text-sm font-medium text-gray-700">
                    Is there already a collaboration with one or more factoring companies? <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-4">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name={`factoring_${index}`}
                        checked={finan.hasFactoring === "yes"}
                        onChange={() => handleChange("financial", index, "hasFactoring", "yes")}
                        className="text-blue-600 border-gray-300 focus:ring-blue-500"
                        required
                      />
                      <span className="ml-2">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name={`factoring_${index}`}
                        checked={finan.hasFactoring === "no"}
                        onChange={() => handleChange("financial", index, "hasFactoring", "no")}
                        className="text-blue-600 border-gray-300 focus:ring-blue-500"
                        required
                      />
                      <span className="ml-2">No</span>
                    </label>
                  </div>
                  {errors[`financial_${index}_hasFactoring`] && (
                    <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_hasFactoring`]}</p>
                  )}
                </div>

                {finan.hasFactoring === "yes" && (
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Factoring Company Details <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={finan.factoringDetails || ""}
                      onChange={(e) => handleChange("financial", index, "factoringDetails", e.target.value)}
                      placeholder="Enter factoring company names"
                      className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                      required
                    />
                    {errors[`financial_${index}_factoringDetails`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`financial_${index}_factoringDetails`]}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Step3