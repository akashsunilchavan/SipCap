"use client";
import { useState, useRef, useEffect } from 'react';

const Step2 = ({ data, errors, handleChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dropdownRef = useRef(null);
  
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
                { name: "Tania", code: "TZ" },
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
                { name: "Zimbabwe", code: "ZW" }
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCountrySelect = (index, countryName, countryCode) => {
    handleChange("address", index, "country", countryName);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
      <div className="min-h-screen bg-white border-r border-l border-[#c0c0c0]">
        <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
          <h1
            className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk"
            data-aos="fade-right"
          >
            ➤ Business Application:- Address Information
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
            Address Information
          </h2>
          {data.address.map((add, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-4 px-2 lg:grid-cols-2 sm:px-4 lg:px-8 sm:gap-6 lg:gap-8"
            >
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={add.street}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[0-9]/g, "");
                    handleChange("address", index, "street", value);
                  }}
                  placeholder="Enter address"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                />
                {errors[`address_${index}_street`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`address_${index}_street`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  City / Town
                </label>
                <input
                  type="text"
                  value={add.city}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[0-9]/g, "");
                    handleChange("address", index, "city", value);
                  }}
                  placeholder="Enter city/town"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`address_${index}_city`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`address_${index}_city`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  ZIP Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={add.postalCode}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    handleChange("address", index, "postalCode", value);
                  }}
                  placeholder="Enter ZIP code"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                />
                {errors[`address_${index}_postalCode`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`address_${index}_postalCode`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  State <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={add.state}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[0-9]/g, "");
                    handleChange("address", index, "state", value);
                  }}
                  placeholder="Enter state"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3 "
                />
                {errors[`address_${index}_state`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`address_${index}_state`]}
                  </p>
                )}
              </div>

              <div className="lg:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Country <span className="text-red-500">*</span>
                </label>
                <div className="relative max-w-xs" ref={dropdownRef}>
                  <div 
                    className="flex items-center justify-between w-full px-3 py-2 transition-colors bg-white border border-black shadow-sm cursor-pointer sm:px-4 sm:py-3"
                    onClick={toggleDropdown}
                  >
                    <div className="flex items-center">
                      {add.country ? (
                        <>
                          <img 
                            src={`https://flagcdn.com/w40/${countries.find(c => c.name === add.country)?.code.toLowerCase()}.png`}
                            alt={`${add.country} flag`}
                            className="w-6 h-4 mr-2"
                          />
                          <span>{add.country}</span>
                        </>
                      ) : (
                        <span className="text-gray-400">Select Country</span>
                      )}
                    </div>
                    <svg 
                      className={`w-4 h-4 ml-2 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </div>
                  
                  {isOpen && (
                    <div className="absolute left-0 right-0 z-10 mt-1 overflow-y-auto bg-white border border-gray-300 rounded-md shadow-lg max-h-60">
                      {countries.map((country, idx) => (
                        <div
                          key={country.code}
                          className={`flex items-center px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                            add.country === country.name ? 'bg-blue-50' : ''
                          }`}
                          onClick={() => handleCountrySelect(index, country.name, country.code)}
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
                {errors[`address_${index}_country`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`address_${index}_country`]}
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

export default Step2;