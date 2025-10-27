import React, { useState, useRef, useEffect } from "react";

const CompanyInformationForm = () => {
 

 
    const [formData, setFormData] = useState({
    companyName: "",
    typeOfCompany: "",
    industry: "",
    dateEstablished: "",
    registerNumber: "",
    taxId: "",
    unitNumber: "",
    streetAddress: "",
    cityTown: "",
    postalZipCode: "",
    stateProvinceRegion: "",
    country: "",
    phoneLandline: "",
    email: "",
    website: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");


  const calculateRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const stepsPerPage = 4;
  const [openItems, setOpenItems] = useState([]);
  const itemRefs = useRef([]);
  const [highlightedSection, setHighlightedSection] = useState(null);
  const [activeSection, setActiveSection] = useState(null);

  
  const sectionsRefs = {
    companyDetails: useRef(null),
    addressInformation: useRef(null),
    contactDetails: useRef(null),
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitStatus({
        success: false,
        message: "Please fill all required fields",
      });
      return;
    }

    setIsSubmitting(true);
    setLoading(true);
    setSubmitStatus(null);

    try {
     
      const submissionData = {
        ...formData,
        phone: formData.phoneLandline, 
        country: formData.country,
      };

      const apiUrl = "";

      const response = await fetch(apiUrl, {
        method: "POST",
       
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          success: true,
          message: result.message || "Company information submitted successfully!",
          submittedData: result.data || formData,
        });
        setNotification({
          type: "success",
          message: "Thank you for submitting your company information! Our team will review it shortly.",
        });
        setFormSubmitted(true);
      } else {
        throw new Error(result.message || "Failed to submit company information");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus({
        success: false,
        message: error.message || "Error submitting form. Please try again.",
      });
      setNotification({
        type: "error",
        message: error.message || "An error occurred while submitting. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
      setLoading(false);
      setShowModal(true);
    }
  };


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

   
    if (name === "phoneLandline") {
      setPhone(value);
    }
    if (name === "country") {
      setCountry(value);
    }
  };
  const navigationItems = [
    { key: "companyDetails", label: "Company Details", icon: "🏢" },
    { key: "addressInformation", label: "Address Information", icon: "📍" },
    { key: "contactDetails", label: "Contact Details", icon: "📞" },
  ];
 const scrollToSection = (ref, section) => {
    if (!ref.current) return;
    const headerHeight = document.querySelector("header")?.offsetHeight || 0;
    const offsetTop = ref.current.offsetTop - headerHeight;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });

    setHighlightedSection(section);
    setActiveSection(section);
  };
 
  const validateForm = () => {
    const newErrors = {};
    if (!formData.companyName) newErrors.companyName = "Company name is required";
   
    return Object.keys(newErrors).length === 0;
  };


  return (
    <div className="max-w-5xl p-8 mx-auto mt-10 bg-white shadow-lg rounded-2xl">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Company Information
        </h1>
        <p className="text-gray-500">
          Please fill out all the required information about your company
        </p>
      </div>

    
      <div className="mb-8">
        <div className="flex flex-wrap justify-center gap-4">
          {navigationItems.map((item) => (
            <button
              key={item.key}
              onClick={() => scrollToSection(sectionsRefs[item.key], item.key)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeSection === item.key
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {!formSubmitted ? (
        <div className="space-y-8">
         
          <section
            ref={sectionsRefs.companyDetails}
            className={`p-6 bg-gray-50 rounded-xl transition-all duration-300 ${
              highlightedSection === "companyDetails"
                ? "ring-4 ring-blue-300 bg-blue-50"
                : ""
            }`}
          >
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-10 h-10 mr-4 text-white bg-blue-600 rounded-full">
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
              <h2 className="text-xl font-semibold text-gray-800">
                Company Details
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Company Name<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.companyName && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.companyName}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Type of Company<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="typeOfCompany"
                  value={formData.typeOfCompany}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.typeOfCompany && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.typeOfCompany}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Industry<span className="ml-1 text-red-500">*</span>
                </label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
                  required
                >
                  <option value="">Select Industry</option>
                  <option value="Technology">Technology</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                  <option value="Retail">Retail</option>
                </select>
                {errors.industry && (
                  <p className="mt-1 text-sm text-red-600">{errors.industry}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Date Established<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="dateEstablished"
                  value={formData.dateEstablished}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.dateEstablished && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.dateEstablished}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Register Number<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="registerNumber"
                  value={formData.registerNumber}
                  onChange={handleChange}
                  placeholder="Enter registration number"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.registerNumber && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.registerNumber}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Tax ID<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="taxId"
                  value={formData.taxId}
                  onChange={handleChange}
                  placeholder="Enter tax identification number"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.taxId && (
                  <p className="mt-1 text-sm text-red-600">{errors.taxId}</p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Unit Number (optional)
              </label>
              <input
                type="text"
                name="unitNumber"
                value={formData.unitNumber}
                onChange={handleChange}
                placeholder="Enter unit number"
                className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </section>

          <section
            ref={sectionsRefs.addressInformation}
            className={`p-6 bg-gray-50 rounded-xl transition-all duration-300 ${
              highlightedSection === "addressInformation"
                ? "ring-4 ring-blue-300 bg-blue-50"
                : ""
            }`}
          >
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-10 h-10 mr-4 text-white bg-blue-600 rounded-full">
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
              <h2 className="text-xl font-semibold text-gray-800">
                Address Information
              </h2>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Street Address<span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                name="streetAddress"
                value={formData.streetAddress}
                onChange={handleChange}
                placeholder="Enter street address"
                className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
              {errors.streetAddress && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.streetAddress}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  City / Town<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="cityTown"
                  value={formData.cityTown}
                  onChange={handleChange}
                  placeholder="Enter city or town"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.cityTown && (
                  <p className="mt-1 text-sm text-red-600">{errors.cityTown}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Postal / ZIP Code<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="postalZipCode"
                  value={formData.postalZipCode}
                  onChange={handleChange}
                  placeholder="Enter postal or ZIP code"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.postalZipCode && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.postalZipCode}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  State / Province / Region
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="stateProvinceRegion"
                  value={formData.stateProvinceRegion}
                  onChange={handleChange}
                  placeholder="Enter state, province, or region"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.stateProvinceRegion && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.stateProvinceRegion}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Country<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Enter country"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.country && (
                  <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                )}
              </div>
            </div>
          </section>

          <section
            ref={sectionsRefs.contactDetails}
            className={`p-6 bg-gray-50 rounded-xl transition-all duration-300 ${
              highlightedSection === "contactDetails"
                ? "ring-4 ring-blue-300 bg-blue-50"
                : ""
            }`}
          >
            <div className="flex items-center mb-6">
              <div className="flex items-center justify-center w-10 h-10 mr-4 text-white bg-blue-600 rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">
                Contact Details
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Phone (Landline)<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phoneLandline"
                  value={formData.phoneLandline}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.phoneLandline && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.phoneLandline}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Email<span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Website
              </label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://example.com"
                className="w-full px-4 py-2.5 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </section>

          <div className="flex justify-end mt-8" ref={calculateRef}>
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`px-8 py-3 text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg shadow-md hover:from-blue-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                "Submit And Initiate Business Application"
              )}
            </button>
          </div>

          {submitStatus && (
            <div
              className={`p-4 mt-4 rounded ${
                submitStatus.success
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              <p className="font-medium">{submitStatus.message}</p>

              {submitStatus.success && (
                <div className="p-4 mt-4 bg-white rounded-lg shadow-inner">
                  <h3 className="mb-3 text-lg font-semibold">
                    Submitted Company Information:
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {Object.entries(formData).map(([key, value]) => (
                      <div key={key} className="p-2 border-b border-gray-200">
                        <span className="font-medium text-gray-700">
                          {formatFieldName(key)}:
                        </span>
                        <span className="ml-2 text-gray-900">
                          {formatFieldValue(key, value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          <div className="p-6 bg-gray-50 rounded-xl">
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              Company Information
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {Object.entries(formData).map(([key, value]) => (
                <div key={key} className="p-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">
                    {formatFieldName(key)}:
                  </span>
                  <span className="ml-2 text-gray-900">
                    {formatFieldValue(key, value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyInformationForm;
