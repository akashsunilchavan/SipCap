"use client";
import AOS from 'aos';
const Buyer0 = ({ data, errors, handleChange }) => {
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

  return (
    <div className="px-4 sm:px-8 lg:px-32 font-Schibsted-Grotesk">
      <div className="min-h-screen bg-white border-r border-l border-[#c0c0c0]">
          <div className="flex flex-col items-center justify-between px-4 py-3 -mt-4 text-white bg-blue-900 rounded-t-lg sm:flex-row sm:px-6 lg:px-8 sm:py-3 sm:rounded-t-none">
          <h1 className="mb-3 text-lg font-semibold text-center sm:text-xl lg:text-2xl sm:mb-0 sm:text-left font-Schibsted-Grotesk"  data-aos="fade-right">
           ➤ Buyer Limit Application - Contact Information
          </h1>
          <div className="flex-shrink-0 w-40 sm:w-48 lg:w-56">
            <img src="/exim_trade_logo.png" alt="Exim Trade Logo" className="object-contain w-full h-12 sm:h-24" />
          </div>
        </div>
        <div className="p-4 py-8 sm:p-6 lg:p-8 sm:py-10 lg:py-14">
          <h2 className="px-2 mb-6 text-lg font-semibold text-blue-900 sm:px-4 lg:px-8 sm:mb-8 lg:mb-10 sm:text-xl font-Red-Hat-Display">
            Client Information
          </h2>
          {data.contact.map((contact, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-4 px-2 lg:grid-cols-2 sm:px-4 lg:px-8 sm:gap-6 lg:gap-8"
            >
              <div className="lg:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Client Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={contact.clientName || ""}
                  onChange={(e) =>
                    handleNameChange("clientName", index, e.target.value)
                  }
                  onKeyDown={handleNameKeyDown}
                  placeholder="Enter client name"
                  className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {errors[`contact_${index}_clientName`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`contact_${index}_clientName`]}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Person in charge
                </label>
                <input
                  type="text"
                  value={contact.personInCharge || ""}
                  onChange={(e) =>
                    handleNameChange("personInCharge", index, e.target.value)
                  }
                  onKeyDown={handleNameKeyDown}
                  placeholder="Enter person in charge"
                  className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {errors[`contact_${index}_personInCharge`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`contact_${index}_personInCharge`]}
                  </p>
                )}
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700 sm:mb-3">
                  Client Number
                </label>
                <input
                  type="text"
                  value={contact.clientNumber || ""}
                  onChange={(e) =>
                    handleChange(
                      "contact",
                      index,
                      "clientNumber",
                      e.target.value
                    )
                  }
                  placeholder="Enter client number"
                  className="w-full px-3 py-2 transition-colors border border-black rounded shadow-sm sm:px-4 sm:py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {errors[`contact_${index}_clientNumber`] && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors[`contact_${index}_clientNumber`]}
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

export default Buyer0;
