"use client";

const Step1 = ({ data, errors, handleChange }) => {
  return (
    <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
      <div className="min-h-screen bg-white border-r border-l border-[#c0c0c0]">
        <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
          <h1 className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk" data-aos="fade-right">
           ➤ Business Application:- Company Information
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
            Company Information
          </h2>
          {data.company.map((comp, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-4 px-2 lg:grid-cols-2 sm:px-4 lg:px-8 sm:gap-6 lg:gap-8"
            >
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={comp.name}
                  onChange={(e) =>
                    handleChange("company", index, "name", e.target.value)
                  }
                  placeholder="Enter company name"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`company_${index}_name`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_name`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Type of Company <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={comp.typeOfCompany || ""}
                  onChange={(e) =>
                    handleChange(
                      "company",
                      index,
                      "typeOfCompany",
                      e.target.value
                    )
                  }
                  placeholder=" e.g.(LLC, Ltd, Sole Proprietorship)"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                />
                {errors[`company_${index}_typeOfCompany`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_typeOfCompany`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Register Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={comp.registerNumber || ""}
                  onChange={(e) =>
                    handleChange(
                      "company",
                      index,
                      "registerNumber",
                      e.target.value
                    )
                  }
                  placeholder="Enter company registration number"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`company_${index}_registerNumber`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_registerNumber`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Tax ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={comp.taxId || ""}
                  onChange={(e) =>
                    handleChange(
                      "company",
                      index,
                      "taxId",
                      e.target.value
                    )
                  }
                  placeholder="Enter tax identification number"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`company_${index}_taxId`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_taxId`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Unit Number
                </label>
                <input
                  type="text"
                  value={comp.unitNumber || ""}
                  onChange={(e) =>
                    handleChange(
                      "company",
                      index,
                      "unitNumber",
                      e.target.value
                    )
                  }
                  placeholder="Enter unit number (optional)"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`company_${index}_unitNumber`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_unitNumber`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Industry <span className="text-red-500">*</span>
                </label>
                <select
                  value={comp.industry}
                  onChange={(e) =>
                    handleChange("company", index, "industry", e.target.value)
                  }
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                >
                  <option value="">Select Industry</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Automotive">Automotive</option>
                  <option value="Banking & Finance">Banking & Finance</option>
                  <option value="Biotechnology">Biotechnology</option>
                  <option value="Construction">Construction</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Consumer Goods">Consumer Goods</option>
                  <option value="Education">Education</option>
                  <option value="Energy">Energy</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Food & Beverage">Food & Beverage</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Information Technology">
                    Information Technology
                  </option>
                  <option value="Insurance">Insurance</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Marketing & Advertising">
                    Marketing & Advertising
                  </option>
                  <option value="Media">Media</option>
                  <option value="Non-Profit">Non-Profit</option>
                  <option value="Pharmaceuticals">Pharmaceuticals</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="Retail">Retail</option>
                  <option value="Telecommunications">Telecommunications</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Other">Other</option>
                </select>
                {errors[`company_${index}_industry`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_industry`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Date Established <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={comp.dateEstablished}
                  onChange={(e) =>
                    handleChange(
                      "company",
                      index,
                      "dateEstablished",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`company_${index}_dateEstablished`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_dateEstablished`]}
                  </p>
                )}
              </div>

              <div className="lg:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Website <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  value={comp.website || ""}
                  onChange={(e) => {
                    let value = e.target.value;
                    if (value.startsWith("www.") && !value.startsWith("http")) {
                      value = "https://" + value;
                    }
                    handleChange("company", index, "website", value);
                  }}
                  onBlur={(e) => {
                    let value = e.target.value;
                    if (
                      value &&
                      !value.match(/^https?:\/\//) &&
                      !value.startsWith("www.")
                    ) {
                      value = "https://" + value;
                      handleChange("company", index, "website", value);
                    }
                  }}
                  placeholder=" https://example.com"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                  pattern="^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$"
                />
                {errors[`company_${index}_website`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`company_${index}_website`]}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Step1;