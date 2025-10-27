"use client";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";

const Step0 = ({ data, errors, handleChange }) => {
  const handleNameKeyDown = (e) => {
    if (
      [8, 9, 27, 13, 37, 38, 39, 40, 46].indexOf(e.keyCode) !== -1 ||
      (e.keyCode === 65 && e.ctrlKey === true) ||
      (e.keyCode === 67 && e.ctrlKey === true) ||
      (e.keyCode === 86 && e.ctrlKey === true) ||
      (e.keyCode === 88 && e.ctrlKey === true) ||
      (e.keyCode === 90 && e.ctrlKey === true)
    ) {
      return;
    }
    if (!/[a-zA-Z\s]/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleNameChange = (field, index, value) => {
    const cleanedValue = value.replace(/[^a-zA-Z\s]/g, "");
    handleChange("contact", index, field, cleanedValue);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handlePhoneChange = (value, country, index) => {
    handleChange("contact", index, "phone", value);
  };

  return (
    <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
      <div className="min-h-screen bg-white border-r border-l border-[#c0c0c0]">
        <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
          <h1 className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk" data-aos="fade-right">
            ➤ Business Application:- Contact Information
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
          <h2 className="px-2 mb-6 text-lg font-semibold text-blue-900 sm:px-4 lg:px-8 font-Schibsted-Grotesk sm:mb-8 lg:mb-10 sm:text-xl">
            Contact Information
          </h2>
          {data.contact.map((contact, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-4 px-2 lg:grid-cols-2 sm:px-4 lg:px-8 sm:gap-6 lg:gap-8"
            >
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={contact.firstName || ""}
                  onChange={(e) =>
                    handleNameChange("firstName", index, e.target.value)
                  }
                  onKeyDown={handleNameKeyDown}
                  placeholder="Enter first name"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`contact_${index}_firstName`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`contact_${index}_firstName`]}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={contact.lastName || ""}
                  onChange={(e) =>
                    handleNameChange("lastName", index, e.target.value)
                  }
                  onKeyDown={handleNameKeyDown}
                  placeholder="Enter last name"
                  className="w-full px-3 py-2 transition-colors border border-black shadow-sm sm:px-4 sm:py-3"
                />
                {errors[`contact_${index}_lastName`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`contact_${index}_lastName`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Phone <span className="text-red-500">*</span>
                </label>
                <PhoneInput
                  country={"us"}
                  value={contact.phone}
                  onChange={(value) => handlePhoneChange(value, null, index)}
                  inputClass="w-full px-3 py-3 text-sm border-0  shadow-none focus:ring-0 focus:outline-none"
                  containerClass=" border border-black  shadow-sm "
                  buttonClass="!bg-white !border-0 !border-black "
                  dropdownClass="!border-black  !shadow-sm !mt-1"
                  placeholder="Enter phone number"
                  required
                  inputStyle={{
                    width:"100%",
                    height: "100%",
                    paddingLeft: "52px",
                    backgroundColor: "transparent", 
                  }}
                  containerStyle={{
                    height: "48px",
                    backgroundColor: "white",
                  }}
                  buttonStyle={{
                    height: "100%",
                    width: "52px",
                    backgroundColor: "white",
                    borderRight: "1px solid #000",
                  }}
                />
                {errors[`contact_${index}_phone`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`contact_${index}_phone`]}
                  </p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={contact.email}
                  onChange={(e) =>
                    handleChange("contact", index, "email", e.target.value)
                  }
                  placeholder="Enter email address"
                  className={`w-full px-3 py-2 transition-colors border border-black  shadow-sm sm:px-4 sm:py-3  ${
                    contact.email && !validateEmail(contact.email)
                      ? "border-red-500"
                      : ""
                  }`}
                />
                {errors[`contact_${index}_email`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`contact_${index}_email`]}
                  </p>
                )}
                {contact.email &&
                  !validateEmail(contact.email) &&
                  !errors[`contact_${index}_email`] && (
                    <p className="mt-1 text-sm text-red-500">
                      Please enter a valid email address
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

export default Step0;
