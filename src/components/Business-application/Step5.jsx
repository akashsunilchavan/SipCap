"use client"
import { Plus, Trash2 } from "lucide-react"

const Step5 = ({ data, errors, handleChange, addEntry, removeEntry }) => {
  const addBuyer = () => {
    addEntry("buyers", {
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
      buyerCountry: "",
      currency: "",
    })
  }

  const removeBuyer = (index) => {
    removeEntry("buyers", index)
  }

  const countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", 
    "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria",
    "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados",
    "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
    "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei",
    "Bulgaria", "Burkina Faso", "Burundi", "Côte d'Ivoire", "Cabo Verde",
    "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad",
    "Chile", "China", "Colombia", "Comoros", "Congo (Congo-Brazzaville)",
    "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia (Czech Republic)",
    "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica",
    "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea",
    "Eritrea", "Estonia", "Eswatini (fmr. Swaziland)", "Ethiopia", "Fiji",
    "Finland", "France", "Gabon", "Gambia", "Georgia",
    "Germany", "Ghana", "Greece", "Grenada", "Guatemala",
    "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Holy See",
    "Honduras", "Hungary", "Iceland", "India", "Indonesia",
    "Iran", "Iraq", "Ireland", "Israel", "Italy",
    "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya",
    "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia",
    "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein",
    "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia",
    "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania",
    "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco",
    "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar (formerly Burma)",
    "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand",
    "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia",
    "Norway", "Oman", "Pakistan", "Palau", "Palestine State",
    "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines",
    "Poland", "Portugal", "Qatar", "Romania", "Russia",
    "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa",
    "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia",
    "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia",
    "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan",
    "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden",
    "Switzerland", "Syria", "Tajikistan", "Tanzania", "Thailand",
    "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia",
    "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine",
    "United Arab Emirates", "United Kingdom", "United States of America", "Uruguay", "Uzbekistan",
    "Vanuatu", "Venezuela", "Vietnam", "Yemen", "Zambia",
    "Zimbabwe"
  ];

  const currencies = [
    "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "SEK", "NZD",
    "MXN", "SGD", "HKD", "NOK", "KRW", "TRY", "RUB", "INR", "BRL", "ZAR",
    "PLN", "TWD", "DKK", "CZK", "HUF", "ILS", "CLP", "PHP", "AED", "COP",
    "SAR", "MYR", "RON", "THB", "BGN", "HRK", "ISK", "PEN", "EGP", "QAR"
  ];

  const dispatchOptions = [
    "Single Orders",
    "Sometimes",
    "Monthly"
  ];

  return (
    <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
      <div className="min-h-screen bg-white border border-l border-r-black">
        <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
          <h1 className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk">
            Business Application:- Buyers Planned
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
          <div className="flex flex-col items-start justify-between px-2 mb-6 space-y-4 sm:flex-row sm:items-center sm:px-4 lg:px-8 sm:mb-8 lg:mb-10 sm:space-y-0">
            <h2 className="text-lg font-semibold text-blue-900 sm:text-xl font-Red-Hat-Display">
              Buyers Information
            </h2>
            <button
              type="button"
              onClick={addBuyer}
              className="flex items-center justify-center w-full gap-2 px-4 py-2 text-sm text-white transition-colors bg-blue-600 rounded sm:text-base hover:bg-blue-700 sm:w-auto"
            >
              <Plus size={16} />
              Add Buyer
            </button>
          </div>

          <div className="px-2 space-y-8 sm:px-4 lg:px-8 sm:space-y-10 lg:space-y-12">
            {data.buyers.map((buyer, index) => (
              <div key={index} className="relative p-4 border border-black rounded-lg sm:p-6">
                <div className="flex flex-col items-start justify-between mb-4 space-y-4 sm:flex-row sm:items-center sm:mb-6 sm:space-y-0">
                  <h3 className="text-base font-semibold text-gray-800 sm:text-lg">
                    Buyer {index + 1}
                  </h3>
                  {data.buyers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBuyer(index)}
                      className="flex items-center justify-center w-full gap-2 px-3 py-1 text-sm text-white transition-colors bg-red-500 rounded hover:bg-red-600 sm:w-auto"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 sm:gap-6 lg:gap-8">
                  {/* Buyer Name */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Buyer Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={buyer.name}
                      onChange={(e) => handleChange("buyers", index, "name", e.target.value)}
                      placeholder="Enter buyer company name"
                      className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_name`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_name`]}</p>
                    )}
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.country}
                      onChange={(e) => handleChange("buyers", index, "country", e.target.value)}
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_country`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_country`]}</p>
                    )}
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Industry <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.industry}
                      onChange={(e) => handleChange("buyers", index, "industry", e.target.value)}
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Industry</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Technology">Technology</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Finance">Finance</option>
                      <option value="Retail">Retail</option>
                      <option value="Construction">Construction</option>
                      <option value="Agriculture">Agriculture</option>
                      <option value="Automotive">Automotive</option>
                      <option value="Textiles">Textiles</option>
                      <option value="Food & Beverage">Food & Beverage</option>
                      <option value="Energy">Energy</option>
                      <option value="Transportation">Transportation</option>
                      <option value="Chemicals">Chemicals</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors[`buyers_${index}_industry`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_industry`]}</p>
                    )}
                  </div>

                  {/* Years of Business Relationship */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Years of Business Relationship <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.relationshipYears}
                      onChange={(e) => handleChange("buyers", index, "relationshipYears", e.target.value)}
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Duration</option>
                      <option value="Less than 1 year">Less than 1 year</option>
                      <option value="1-2 years">1-2 years</option>
                      <option value="2-5 years">2-5 years</option>
                      <option value="5-10 years">5-10 years</option>
                      <option value="More than 10 years">More than 10 years</option>
                    </select>
                    {errors[`buyers_${index}_relationshipYears`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_relationshipYears`]}</p>
                    )}
                  </div>

                  {/* Turnover */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Turnover <span className="text-red-500">*</span>
                      <span className="text-gray-500 text-xs ml-1">(per year)</span>
                    </label>
                    <input
                      type="text"
                      value={buyer.turnover}
                      onChange={(e) => handleChange("buyers", index, "turnover", e.target.value)}
                      placeholder="e.g., >20Mil"
                      className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_turnover`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_turnover`]}</p>
                    )}
                  </div>

                  {/* Payment Term */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Payment Term <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={buyer.paymentTerm}
                      onChange={(e) => handleChange("buyers", index, "paymentTerm", e.target.value)}
                      placeholder="Enter payment terms"
                      className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_paymentTerm`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_paymentTerm`]}</p>
                    )}
                  </div>

                  {/* Number of Invoices */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Number of Invoices <span className="text-red-500">*</span>
                      <span className="text-gray-500 text-xs ml-1">(per year)</span>
                    </label>
                    <input
                      type="number"
                      value={buyer.numberOfInvoices}
                      onChange={(e) => handleChange("buyers", index, "numberOfInvoices", e.target.value)}
                      placeholder="Enter number of invoices"
                      className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_numberOfInvoices`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_numberOfInvoices`]}</p>
                    )}
                  </div>

                  {/* Dispatch */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Dispatch <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.dispatch}
                      onChange={(e) => handleChange("buyers", index, "dispatch", e.target.value)}
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Dispatch</option>
                      {dispatchOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_dispatch`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_dispatch`]}</p>
                    )}
                  </div>

                  {/* Assignment */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Assignment <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={buyer.assignment}
                      onChange={(e) => handleChange("buyers", index, "assignment", e.target.value)}
                      placeholder="Enter assignment details"
                      className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_assignment`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_assignment`]}</p>
                    )}
                  </div>

                  {/* Factor */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Factor
                    </label>
                    <input
                      type="text"
                      value={buyer.factor}
                      onChange={(e) => handleChange("buyers", index, "factor", e.target.value)}
                      placeholder="Enter factor details"
                      className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                  </div>

                  {/* Currency */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Currency <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.currency}
                      onChange={(e) => handleChange("buyers", index, "currency", e.target.value)}
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Currency</option>
                      {currencies.map((currency) => (
                        <option key={currency} value={currency}>{currency}</option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_currency`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_currency`]}</p>
                    )}
                  </div>

                  {/* Average Order Value */}
                  <div className="lg:col-span-2">
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Average Order Value (USD) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={buyer.averageOrderValue}
                      onChange={(e) => handleChange("buyers", index, "averageOrderValue", e.target.value)}
                      placeholder="Enter average order value"
                      className="w-full px-3 py-2 uppercase transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_averageOrderValue`] && (
                      <p className="mt-1 text-sm text-red-500">{errors[`buyers_${index}_averageOrderValue`]}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {data.buyers.length === 0 && (
            <div className="px-2 py-8 text-center sm:px-4 lg:px-8 sm:py-12">
              <p className="mb-4 text-gray-500">No buyers added yet</p>
              <button
                type="button"
                onClick={addBuyer}
                className="flex items-center justify-center w-full gap-2 px-6 py-3 mx-auto text-white transition-colors bg-blue-600 rounded hover:bg-blue-700 sm:w-auto"
              >
                <Plus size={16} />
                Add Your First Buyer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Step5