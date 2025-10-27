"use client";
import { useEffect } from "react";

const Buyer1 = ({ data, errors, handleChange }) => {
  // Initialize with 3 buyers if less than 3 exist
  useEffect(() => {
    if (!data.company || data.company.length < 3) {
      const newBuyer = {
        companyName: "",
        companyPersonInCharge: "",
        registrationNumber: "",
        vatNumber: "",
        streetAddress: "",
        cityTown: "",
        postalCode: "",
        stateProvince: "",
        country: "",
        personInChargeEmail: "",
        phone: "",
        website: "",
        currentTurnover: "",
        expectedTurnover: "",
        incoterms: "",
        paymentTermDays: "",
        creditLimitRequest: "",
      };

      const currentBuyers = data.company || [];
      const buyersNeeded = 3 - currentBuyers.length;
      const additionalBuyers = Array(buyersNeeded)
        .fill(null)
        .map(() => ({ ...newBuyer }));
      const updatedCompany = [...currentBuyers, ...additionalBuyers];

      handleChange("company", 0, "", updatedCompany, true);
    }
  }, []);

  const addBuyer = () => {
    const newBuyer = {
      companyName: "",
      companyPersonInCharge: "",
      registrationNumber: "",
      vatNumber: "",
      streetAddress: "",
      cityTown: "",
      postalCode: "",
      stateProvince: "",
      country: "",
      personInChargeEmail: "",
      phone: "",
      website: "",
      currentTurnover: "",
      expectedTurnover: "",
      incoterms: "",
      paymentTermDays: "",
      creditLimitRequest: "",
    };
    const updatedCompany = [...data.company, newBuyer];
    handleChange("company", 0, "", updatedCompany, true);
  };

  const removeBuyer = (index) => {
    if (data.company.length > 3) {
      const updatedCompany = data.company.filter((_, i) => i !== index);
      handleChange("company", 0, "", updatedCompany, true);
    }
  };
  const countries = [
    "Afghanistan",
    "Albania",
    "Algeria",
    "Andorra",
    "Angola",
    "Argentina",
    "Armenia",
    "Australia",
    "Austria",
    "Azerbaijan",
    "Bahamas",
    "Bahrain",
    "Bangladesh",
    "Belgium",
    "Bhutan",
    "Bolivia",
    "Brazil",
    "Bulgaria",
    "Cambodia",
    "Canada",
    "Chile",
    "China",
    "Colombia",
    "Croatia",
    "Cuba",
    "Cyprus",
    "Czech Republic",
    "Denmark",
    "Egypt",
    "Estonia",
    "Ethiopia",
    "Finland",
    "France",
    "Germany",
    "Greece",
    "Hong Kong",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Ireland",
    "Israel",
    "Italy",
    "Jamaica",
    "Japan",
    "Jordan",
    "Kazakhstan",
    "Kenya",
    "Kuwait",
    "Latvia",
    "Lebanon",
    "Lithuania",
    "Luxembourg",
    "Malaysia",
    "Maldives",
    "Mexico",
    "Mongolia",
    "Morocco",
    "Nepal",
    "Netherlands",
    "New Zealand",
    "Nigeria",
    "Norway",
    "Oman",
    "Pakistan",
    "Peru",
    "Philippines",
    "Poland",
    "Portugal",
    "Qatar",
    "Romania",
    "Russia",
    "Saudi Arabia",
    "Serbia",
    "Singapore",
    "Slovakia",
    "Slovenia",
    "South Africa",
    "South Korea",
    "Spain",
    "Sri Lanka",
    "Sweden",
    "Switzerland",
    "Syria",
    "Taiwan",
    "Tanzania",
    "Thailand",
    "Turkey",
    "Ukraine",
    "United Arab Emirates",
    "United Kingdom",
    "United States",
    "Vietnam",
    "Yemen",
    "Zimbabwe",
  ];

  const clientInfo = data.contact && data.contact[0] ? data.contact[0] : {};

  return (
    <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
      <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
        <h1
          className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk"
          data-aos="fade-right"
        >
          ➤ Buyer Limit Application - Company Information
        </h1>
        <div className="flex-shrink-0 w-40 sm:w-48 lg:w-56">
          <img
            src="/exim_trade_logo.png"
            alt="Exim Trade Logo"
            className="object-contain w-full h-12 sm:h-24"
          />
        </div>
      </div>
      <div className="min-h-screen bg-white border-r border-l border-[#c0c0c0]">
        <div className="p-4 py-8 sm:p-6 lg:p-8 sm:py-10 lg:py-14">
          <div className="flex items-center justify-between mb-6 sm:mb-8 lg:mb-10">
            <h2 className="px-2 text-lg font-semibold text-blue-900 sm:px-4 lg:px-8 sm:text-xl font-Red-Hat-Display">
              Company Information
            </h2>
          </div>

          {data.company &&
            data.company.map((comp, index) => (
              <div key={index} className="pb-8 mb-8 ">
                {index === 0 && (
                  <div className="w-[960px] px-2 mb-8 sm:px-4 lg:px-8">
                    <div className="p-6 border border-gray-400 rounded-lg bg-gray-50">
                      <h3 className="mb-4 text-lg font-semibold text-gray-800">
                        Primary Client Information
                      </h3>
                      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-700">
                            Client Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={clientInfo.clientName || ""}
                            onChange={(e) =>
                              handleChange(
                                "contact",
                                0,
                                "clientName",
                                e.target.value
                              )
                            }
                            placeholder="Enter client name"
                            className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                          {errors["contact_0_clientName"] && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors["contact_0_clientName"]}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-700">
                            Client Number{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={clientInfo.clientNumber || ""}
                            onChange={(e) =>
                              handleChange(
                                "contact",
                                0,
                                "clientNumber",
                                e.target.value
                              )
                            }
                            placeholder="Enter client number"
                            className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                          {errors["contact_0_clientNumber"] && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors["contact_0_clientNumber"]}
                            </p>
                          )}
                        </div>
                        <div className="lg:col-span-2">
                          <label className="block mb-2 text-sm font-medium text-gray-700">
                            Person in Charge{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={clientInfo.personInCharge || ""}
                            onChange={(e) =>
                              handleChange(
                                "contact",
                                0,
                                "personInCharge",
                                e.target.value
                              )
                            }
                            placeholder="Enter person in charge"
                            className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                          {errors["contact_0_personInCharge"] && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors["contact_0_personInCharge"]}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative p-6 border border-gray-400 w-[900px] ml-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-between p-4 mb-6 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600">
                    <h3 className="text-xl font-semibold text-white">
                      Buyer {index + 1}
                    </h3>
                    {index > 2 && (
                      <button
                        onClick={() => removeBuyer(index)}
                        className="p-2 text-white transition-colors duration-200 bg-red-500 rounded-full hover:bg-red-600"
                        aria-label="Remove buyer"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 px-4 lg:grid-cols-2">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={comp.companyName || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "companyName",
                              e.target.value
                            )
                          }
                          placeholder="Enter company name"
                          className="w-full px-4 py-3 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_companyName`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_companyName`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Company Person in Charge
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <input
                          type="text"
                          value={comp.companyPersonInCharge || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "companyPersonInCharge",
                              e.target.value
                            )
                          }
                          placeholder="Enter person in charge"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Registration number{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0v12h8V4H6z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <input
                          type="text"
                          value={comp.registrationNumber || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "registrationNumber",
                              e.target.value
                            )
                          }
                          placeholder="Enter registration number"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_registrationNumber`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_registrationNumber`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        VAT number
                      </label>
                      <input
                        type="text"
                        value={comp.vatNumber || ""}
                        onChange={(e) =>
                          handleChange(
                            "company",
                            index,
                            "vatNumber",
                            e.target.value
                          )
                        }
                        placeholder="Enter VAT number"
                        className="w-full px-4 py-3 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-1 lg:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Street address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <input
                          type="text"
                          value={comp.streetAddress || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "streetAddress",
                              e.target.value
                            )
                          }
                          placeholder="Enter street address"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_streetAddress`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_streetAddress`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        City / Town <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={comp.cityTown || ""}
                        onChange={(e) =>
                          handleChange(
                            "company",
                            index,
                            "cityTown",
                            e.target.value
                          )
                        }
                        placeholder="Enter city/town"
                        className="w-full px-4 py-3 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      {errors[`company_${index}_cityTown`] && (
                        <p className="mt-1 text-sm text-red-600 animate-fade-in">
                          {errors[`company_${index}_cityTown`]}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Postal / ZIP Code{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={comp.postalCode || ""}
                        onChange={(e) =>
                          handleChange(
                            "company",
                            index,
                            "postalCode",
                            e.target.value
                          )
                        }
                        placeholder="Enter postal code"
                        className="w-full px-4 py-3 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      {errors[`company_${index}_postalCode`] && (
                        <p className="mt-1 text-sm text-red-600 animate-fade-in">
                          {errors[`company_${index}_postalCode`]}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        State / Province / Region{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={comp.stateProvince || ""}
                        onChange={(e) =>
                          handleChange(
                            "company",
                            index,
                            "stateProvince",
                            e.target.value
                          )
                        }
                        placeholder="Enter state/province"
                        className="w-full px-4 py-3 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      {errors[`company_${index}_stateProvince`] && (
                        <p className="mt-1 text-sm text-red-600 animate-fade-in">
                          {errors[`company_${index}_stateProvince`]}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Country <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={comp.country || ""}
                        onChange={(e) =>
                          handleChange(
                            "company",
                            index,
                            "country",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-3 border border-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzY3Nzg4ZCI+PHBhdGggZD0iTTcgMTBsNSA1IDUtNXoiLz48L3N2Zz4=')] bg-no-repeat bg-[right_0.75rem_center] bg-[length:1.25rem]"
                      >
                        <option value="">Select country</option>
                        {countries.map((country, i) => (
                          <option key={i} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>

                      {errors[`company_${index}_country`] && (
                        <p className="mt-1 text-sm text-red-600 animate-fade-in">
                          {errors[`company_${index}_country`]}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Person in Charge Email{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                          </svg>
                        </div>
                        <input
                          type="email"
                          value={comp.personInChargeEmail || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "personInChargeEmail",
                              e.target.value
                            )
                          }
                          placeholder="Enter email address"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_personInChargeEmail`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_personInChargeEmail`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                        </div>
                        <input
                          type="tel"
                          value={comp.phone || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "phone",
                              e.target.value
                            )
                          }
                          placeholder="Enter phone number (incl. country code)"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_phone`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_phone`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1 lg:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Website <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <input
                          type="url"
                          value={comp.website || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "website",
                              e.target.value
                            )
                          }
                          placeholder="Enter website URL"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_website`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_website`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Current Turnover <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 pointer-events-none">
                          $
                        </div>
                        <input
                          type="text"
                          value={comp.currentTurnover || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "currentTurnover",
                              e.target.value
                            )
                          }
                          placeholder="Enter current turnover"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_currentTurnover`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_currentTurnover`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Expected Turnover{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 pointer-events-none">
                          $
                        </div>
                        <input
                          type="text"
                          value={comp.expectedTurnover || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "expectedTurnover",
                              e.target.value
                            )
                          }
                          placeholder="Enter expected turnover"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_expectedTurnover`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_expectedTurnover`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Incoterms <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={comp.incoterms || ""}
                        onChange={(e) =>
                          handleChange(
                            "company",
                            index,
                            "incoterms",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-3  rounded-lg  border border-black focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzY3Nzg4ZCI+PHBhdGggZD0iTTcgMTBsNSA1IDUtNXoiLz48L3N2Zz4=')] bg-no-repeat bg-[right_0.75rem_center] bg-[length:1.25rem]"
                      >
                        <option value="">Select Incoterm</option>
                        <option value="EXW">EXW (Ex Works)</option>
                        <option value="FOB">FOB (Free On Board)</option>
                        <option value="CIF">
                          CIF (Cost, Insurance & Freight)
                        </option>
                        <option value="DDP">DDP (Delivered Duty Paid)</option>
                      </select>
                      {errors[`company_${index}_incoterms`] && (
                        <p className="mt-1 text-sm text-red-600 animate-fade-in">
                          {errors[`company_${index}_incoterms`]}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Payment term (days){" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          value={comp.paymentTermDays || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "paymentTermDays",
                              e.target.value
                            )
                          }
                          placeholder="Enter payment term days"
                          className="w-full px-4 py-3 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />

                        {errors[`company_${index}_paymentTermDays`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_paymentTermDays`]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Credit limit request{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 pointer-events-none">
                          $
                        </div>
                        <input
                          type="text"
                          value={comp.creditLimitRequest || ""}
                          onChange={(e) =>
                            handleChange(
                              "company",
                              index,
                              "creditLimitRequest",
                              e.target.value
                            )
                          }
                          placeholder="Enter credit limit request"
                          className="w-full py-3 pl-10 pr-4 transition-all duration-200 border border-black rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {errors[`company_${index}_creditLimitRequest`] && (
                          <p className="mt-1 text-sm text-red-600 animate-fade-in">
                            {errors[`company_${index}_creditLimitRequest`]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

          <div className="px-2 mt-10 mb-8 sm:px-4 lg:px-8">
            <div className="p-6 border border-blue-200 rounded-lg w-[900px] bg-blue-50">
              <h3 className="mb-4 text-lg font-semibold text-blue-900">
                Add Additional Buyer(s)
              </h3>
              <ul className="mb-4 space-y-2 text-sm text-blue-800">
                <li className="flex items-start">
                  <span className="inline-block w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Include any additional buyers who must be presented on the
                  application
                </li>
                <li className="flex items-start">
                  <span className="inline-block w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Any individuals listed in the entity must be included in the
                  application submission.
                </li>
              </ul>
              <button
                onClick={addBuyer}
                className="flex items-center justify-center px-6 py-3 font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                ADD BUYER
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buyer1;
