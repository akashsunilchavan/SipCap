"use client";
import { Plus, Trash2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const Step5 = ({ data, errors, handleChange, addEntry, removeEntry }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCountryIndex, setSelectedCountryIndex] = useState(0);
  const [currentBuyerIndex, setCurrentBuyerIndex] = useState(0);
  const dropdownRef = useRef(null);

  const addBuyer = () => {
    if (data.buyers.length < 5) {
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
        insuranceAvailable: false,
      });
    }
  };

  const removeBuyer = (index) => {
    removeEntry("buyers", index);
  };

  const countries = [
    { name: "Afghanistan", code: "AF" },
    { name: "Albania", code: "AL" },
    { name: "Algeria", code: "DZ" },
    { name: "Andorra", code: "AD" },
    { name: "Angola", code: "AO" },
    { name: "Antigua and Barbuda", code: "AG" },
    { name: "Argentina", code: "AR" },
    { name: "Armenia", code: "AM" },
    { name: "Australia", code: "AU" },
    { name: "Austria", code: "AT" },
    { name: "Azerbaijan", code: "AZ" },
    { name: "Bahamas", code: "BS" },
    { name: "Bahrain", code: "BH" },
    { name: "Bangladesh", code: "BD" },
    { name: "Barbados", code: "BB" },
    { name: "Belarus", code: "BY" },
    { name: "Belgium", code: "BE" },
    { name: "Belize", code: "BZ" },
    { name: "Benin", code: "BJ" },
    { name: "Bhutan", code: "BT" },
    { name: "Bolivia", code: "BO" },
    { name: "Bosnia and Herzegovina", code: "BA" },
    { name: "Botswana", code: "BW" },
    { name: "Brazil", code: "BR" },
    { name: "Brunei", code: "BN" },
    { name: "Bulgaria", code: "BG" },
    { name: "Burkina Faso", code: "BF" },
    { name: "Burundi", code: "BI" },
    { name: "Côte d'Ivoire", code: "CI" },
    { name: "Cabo Verde", code: "CV" },
    { name: "Cambodia", code: "KH" },
    { name: "Cameroon", code: "CM" },
    { name: "Canada", code: "CA" },
    { name: "Central African Republic", code: "CF" },
    { name: "Chad", code: "TD" },
    { name: "Chile", code: "CL" },
    { name: "China", code: "CN" },
    { name: "Colombia", code: "CO" },
    { name: "Comoros", code: "KM" },
    { name: "Congo (Congo-Brazzaville)", code: "CG" },
    { name: "Costa Rica", code: "CR" },
    { name: "Croatia", code: "HR" },
    { name: "Cuba", code: "CU" },
    { name: "Cyprus", code: "CY" },
    { name: "Czechia (Czech Republic)", code: "CZ" },
    { name: "Democratic Republic of the Congo", code: "CD" },
    { name: "Denmark", code: "DK" },
    { name: "Djibouti", code: "DJ" },
    { name: "Dominica", code: "DM" },
    { name: "Dominican Republic", code: "DO" },
    { name: "Ecuador", code: "EC" },
    { name: "Egypt", code: "EG" },
    { name: "El Salvador", code: "SV" },
    { name: "Equatorial Guinea", code: "GQ" },
    { name: "Eritrea", code: "ER" },
    { name: "Estonia", code: "EE" },
    { name: "Eswatini (fmr. Swaziland)", code: "SZ" },
    { name: "Ethiopia", code: "ET" },
    { name: "Fiji", code: "FJ" },
    { name: "Finland", code: "FI" },
    { name: "France", code: "FR" },
    { name: "Gabon", code: "GA" },
    { name: "Gambia", code: "GM" },
    { name: "Georgia", code: "GE" },
    { name: "Germany", code: "DE" },
    { name: "Ghana", code: "GH" },
    { name: "Greece", code: "GR" },
    { name: "Grenada", code: "GD" },
    { name: "Guatemala", code: "GT" },
    { name: "Guinea", code: "GN" },
    { name: "Guinea-Bissau", code: "GW" },
    { name: "Guyana", code: "GY" },
    { name: "Haiti", code: "HT" },
    { name: "Holy See", code: "VA" },
    { name: "Honduras", code: "HN" },
    { name: "Hungary", code: "HU" },
    { name: "Iceland", code: "IS" },
    { name: "India", code: "IN" },
    { name: "Indonesia", code: "ID" },
    { name: "Iran", code: "IR" },
    { name: "Iraq", code: "IQ" },
    { name: "Ireland", code: "IE" },
    { name: "Israel", code: "IL" },
    { name: "Italy", code: "IT" },
    { name: "Jamaica", code: "JM" },
    { name: "Japan", code: "JP" },
    { name: "Jordan", code: "JO" },
    { name: "Kazakhstan", code: "KZ" },
    { name: "Kenya", code: "KE" },
    { name: "Kiribati", code: "KI" },
    { name: "Kuwait", code: "KW" },
    { name: "Kyrgyzstan", code: "KG" },
    { name: "Laos", code: "LA" },
    { name: "Latvia", code: "LV" },
    { name: "Lebanon", code: "LB" },
    { name: "Lesotho", code: "LS" },
    { name: "Liberia", code: "LR" },
    { name: "Libya", code: "LY" },
    { name: "Liechtenstein", code: "LI" },
    { name: "Lithuania", code: "LT" },
    { name: "Luxembourg", code: "LU" },
    { name: "Madagascar", code: "MG" },
    { name: "Malawi", code: "MW" },
    { name: "Malaysia", code: "MY" },
    { name: "Maldives", code: "MV" },
    { name: "Mali", code: "ML" },
    { name: "Malta", code: "MT" },
    { name: "Marshall Islands", code: "MH" },
    { name: "Mauritania", code: "MR" },
    { name: "Mauritius", code: "MU" },
    { name: "Mexico", code: "MX" },
    { name: "Micronesia", code: "FM" },
    { name: "Moldova", code: "MD" },
    { name: "Monaco", code: "MC" },
    { name: "Mongolia", code: "MN" },
    { name: "Montenegro", code: "ME" },
    { name: "Morocco", code: "MA" },
    { name: "Mozambique", code: "MZ" },
    { name: "Myanmar (formerly Burma)", code: "MM" },
    { name: "Namibia", code: "NA" },
    { name: "Nauru", code: "NR" },
    { name: "Nepal", code: "NP" },
    { name: "Netherlands", code: "NL" },
    { name: "New Zealand", code: "NZ" },
    { name: "Nicaragua", code: "NI" },
    { name: "Niger", code: "NE" },
    { name: "Nigeria", code: "NG" },
    { name: "North Korea", code: "KP" },
    { name: "North Macedonia", code: "MK" },
    { name: "Norway", code: "NO" },
    { name: "Oman", code: "OM" },
    { name: "Pakistan", code: "PK" },
    { name: "Palau", code: "PW" },
    { name: "Palestine State", code: "PS" },
    { name: "Panama", code: "PA" },
    { name: "Papua New Guinea", code: "PG" },
    { name: "Paraguay", code: "PY" },
    { name: "Peru", code: "PE" },
    { name: "Philippines", code: "PH" },
    { name: "Poland", code: "PL" },
    { name: "Portugal", code: "PT" },
    { name: "Qatar", code: "QA" },
    { name: "Romania", code: "RO" },
    { name: "Russia", code: "RU" },
    { name: "Rwanda", code: "RW" },
    { name: "Saint Kitts and Nevis", code: "KN" },
    { name: "Saint Lucia", code: "LC" },
    { name: "Saint Vincent and the Grenadines", code: "VC" },
    { name: "Samoa", code: "WS" },
    { name: "San Marino", code: "SM" },
    { name: "Sao Tome and Principe", code: "ST" },
    { name: "Saudi Arabia", code: "SA" },
    { name: "Senegal", code: "SN" },
    { name: "Serbia", code: "RS" },
    { name: "Seychelles", code: "SC" },
    { name: "Sierra Leone", code: "SL" },
    { name: "Singapore", code: "SG" },
    { name: "Slovakia", code: "SK" },
    { name: "Slovenia", code: "SI" },
    { name: "Solomon Islands", code: "SB" },
    { name: "Somalia", code: "SO" },
    { name: "South Africa", code: "ZA" },
    { name: "South Korea", code: "KR" },
    { name: "South Sudan", code: "SS" },
    { name: "Spain", code: "ES" },
    { name: "Sri Lanka", code: "LK" },
    { name: "Sudan", code: "SD" },
    { name: "Suriname", code: "SR" },
    { name: "Sweden", code: "SE" },
    { name: "Switzerland", code: "CH" },
    { name: "Syria", code: "SY" },
    { name: "Tajikistan", code: "TJ" },
    { name: "Tanzania", code: "TZ" },
    { name: "Thailand", code: "TH" },
    { name: "Timor-Leste", code: "TL" },
    { name: "Togo", code: "TG" },
    { name: "Tonga", code: "TO" },
    { name: "Trinidad and Tobago", code: "TT" },
    { name: "Tunisia", code: "TN" },
    { name: "Turkey", code: "TR" },
    { name: "Turkmenistan", code: "TM" },
    { name: "Tuvalu", code: "TV" },
    { name: "Uganda", code: "UG" },
    { name: "Ukraine", code: "UA" },
    { name: "United Arab Emirates", code: "AE" },
    { name: "United Kingdom", code: "GB" },
    { name: "United States of America", code: "US" },
    { name: "Uruguay", code: "UY" },
    { name: "Uzbekistan", code: "UZ" },
    { name: "Vanuatu", code: "VU" },
    { name: "Venezuela", code: "VE" },
    { name: "Vietnam", code: "VN" },
    { name: "Yemen", code: "YE" },
    { name: "Zambia", code: "ZM" },
    { name: "Zimbabwe", code: "ZW" },
  ];

  const currencies = [
    "USD",
    "EUR",
    "GBP",
    "JPY",
    "AUD",
    "CAD",
    "CHF",
    "CNY",
    "SEK",
    "NZD",
    "MXN",
    "SGD",
    "HKD",
    "NOK",
    "KRW",
    "TRY",
    "RUB",
    "INR",
    "BRL",
    "ZAR",
    "PLN",
    "TWD",
    "DKK",
    "CZK",
    "HUF",
    "ILS",
    "CLP",
    "PHP",
    "AED",
    "COP",
    "SAR",
    "MYR",
    "RON",
    "THB",
    "BGN",
    "HRK",
    "ISK",
    "PEN",
    "EGP",
    "QAR",
  ];

  const dispatchOptions = [
    "Dispatch",
    "Single",
    "Sometimes",
    "Orders",
    "Monthly",
    "1st half",
    "2nd half",
    "Spring",
    "Summer",
    "Fall",
    "Winter",
    "Unsure",
  ];

  const turnoverOptions = [
    "Turnover",
    "0-10K",
    "10-50K",
    "100-300K",
    "300-500K",
    "1-2Mil",
    "2-5Mil",
    "5-10Mil",
    "10-20Mil",
    ">20Mil",
  ];

  const paymentTermOptions = [
    "0-15 days",
    "15-30 days",
    "30-45 days",
    "45-60 days",
    "60-75 days",
    "75-90 days",
    "90-105 days",
    "105-120 days",
    "15 days",
    "30 days",
  ];

  const numberOfInvoicesOptions = [
    "once in a year",
    "<5",
    "<10",
    "10-20",
    "20-50",
    "50-100",
    ">100",
    ">500",
    ">1000",
  ];

  const assignmentOptions = ["FREE", "ASSIGNED"];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCountrySelect = (buyerIndex, countryName) => {
    handleChange("buyers", buyerIndex, "country", countryName);
    setIsOpen(false);
  };

  const toggleDropdown = (buyerIndex) => {
    setCurrentBuyerIndex(buyerIndex);
    setIsOpen(!isOpen);
  };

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
              disabled={data.buyers.length >= 5}
              className={`flex items-center justify-center w-full gap-2 px-4 py-2 text-sm text-white transition-colors rounded sm:text-base sm:w-auto
    ${
      data.buyers.length >= 5
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-blue-600 hover:bg-blue-700"
    }
  `}
            >
              <Plus size={16} />
              Add Buyer
            </button>
          </div>

          <div className="px-2 space-y-8 sm:px-4 lg:px-8 sm:space-y-10 lg:space-y-12">
            {data.buyers.map((buyer, index) => (
              <div
                key={index}
                className="relative p-4 border border-black rounded-lg sm:p-6"
              >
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
                      onChange={(e) =>
                        handleChange("buyers", index, "name", e.target.value)
                      }
                      placeholder="Enter buyer company name"
                      className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_name`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_name`]}
                      </p>
                    )}
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <div className="relative" ref={dropdownRef}>
                      <div
                        className="flex items-center justify-between w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm cursor-pointer sm:px-4 sm:py-3"
                        onClick={() => toggleDropdown(index)}
                      >
                        <div className="flex items-center">
                          {buyer.country ? (
                            <>
                              <img
                                src={`https://flagcdn.com/w40/${countries
                                  .find((c) => c.name === buyer.country)
                                  ?.code.toLowerCase()}.png`}
                                alt={`${buyer.country} flag`}
                                className="w-6 h-4 mr-2"
                              />
                              <span>{buyer.country}</span>
                            </>
                          ) : (
                            <span className="text-gray-400">
                              Select Country
                            </span>
                          )}
                        </div>
                        <svg
                          className={`w-4 h-4 ml-2 transition-transform ${
                            isOpen && currentBuyerIndex === index
                              ? "rotate-180"
                              : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          ></path>
                        </svg>
                      </div>

                      {isOpen && currentBuyerIndex === index && (
                        <div className="absolute left-0 right-0 z-10 mt-1 overflow-y-auto bg-white border border-gray-300 rounded-md shadow-lg max-h-60">
                          {countries.map((country) => (
                            <div
                              key={country.code}
                              className={`flex items-center px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                                buyer.country === country.name
                                  ? "bg-blue-50"
                                  : ""
                              }`}
                              onClick={() =>
                                handleCountrySelect(index, country.name)
                              }
                            >
                              <img
                                src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                                alt={`${country.name} flag`}
                                className="w-6 h-4 mr-2"
                              />
                              <span>{country.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {errors[`buyers_${index}_country`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_country`]}
                      </p>
                    )}
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Industry <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.industry}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "industry",
                          e.target.value
                        )
                      }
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
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_industry`]}
                      </p>
                    )}
                  </div>

                  {/* Years of Business Relationship */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Years of Business Relationship{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.relationshipYears}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "relationshipYears",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Duration</option>
                      <option value="Less than 1 year">Less than 1 year</option>
                      <option value="1-2 years">1-2 years</option>
                      <option value="2-5 years">2-5 years</option>
                      <option value="5-10 years">5-10 years</option>
                      <option value="More than 10 years">
                        More than 10 years
                      </option>
                    </select>
                    {errors[`buyers_${index}_relationshipYears`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_relationshipYears`]}
                      </p>
                    )}
                  </div>

                  {/* Turnover */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Turnover <span className="text-red-500">*</span>
                      <span className="text-gray-500 text-xs ml-1">
                        (per year)
                      </span>
                    </label>
                    <select
                      value={buyer.turnover}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "turnover",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Turnover</option>
                      {turnoverOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_turnover`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_turnover`]}
                      </p>
                    )}
                  </div>

                  {/* Payment Term */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Payment Term <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.paymentTerm}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "paymentTerm",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Payment Term</option>
                      {paymentTermOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_paymentTerm`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_paymentTerm`]}
                      </p>
                    )}
                  </div>

                  {/* Number of Invoices */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Number of Invoices <span className="text-red-500">*</span>
                      <span className="text-gray-500 text-xs ml-1">
                        (per year)
                      </span>
                    </label>
                    <select
                      value={buyer.numberOfInvoices}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "numberOfInvoices",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Number of Invoices</option>
                      {numberOfInvoicesOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_numberOfInvoices`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_numberOfInvoices`]}
                      </p>
                    )}
                  </div>

                  {/* Dispatch */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Dispatch <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.dispatch}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "dispatch",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Dispatch</option>
                      {dispatchOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_dispatch`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_dispatch`]}
                      </p>
                    )}
                  </div>

                  {/* Assignment */}
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Assignment <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={buyer.assignment}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "assignment",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Assignment</option>
                      {assignmentOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_assignment`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_assignment`]}
                      </p>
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
                      onChange={(e) =>
                        handleChange("buyers", index, "factor", e.target.value)
                      }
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
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "currency",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 transition-colors bg-white border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    >
                      <option value="">Select Currency</option>
                      {currencies.map((currency) => (
                        <option key={currency} value={currency}>
                          {currency}
                        </option>
                      ))}
                    </select>
                    {errors[`buyers_${index}_currency`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_currency`]}
                      </p>
                    )}
                  </div>

                  {/* Average Order Value */}
                  <div className="lg:col-span-2">
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Average Order Value (USD){" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={buyer.averageOrderValue}
                      onChange={(e) =>
                        handleChange(
                          "buyers",
                          index,
                          "averageOrderValue",
                          e.target.value
                        )
                      }
                      placeholder="Enter average order value"
                      className="w-full px-3 py-2 uppercase transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3"
                    />
                    {errors[`buyers_${index}_averageOrderValue`] && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors[`buyers_${index}_averageOrderValue`]}
                      </p>
                    )}
                  </div>

                  {/* Insurance Available */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id={`insurance_${index}`}
                        checked={buyer.insuranceAvailable}
                        onChange={(e) =>
                          handleChange(
                            "buyers",
                            index,
                            "insuranceAvailable",
                            e.target.checked
                          )
                        }
                        className="w-4 h-4 text-blue-600 border border-black rounded focus:ring-blue-500"
                      />
                      <label
                        htmlFor={`insurance_${index}`}
                        className="text-sm font-medium text-gray-700"
                      >
                        Insurance Available
                      </label>
                    </div>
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
  );
};

export default Step5;
