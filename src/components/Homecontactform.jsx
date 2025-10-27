import React, { useRef, useState, useEffect } from "react";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const ContactForm = () => {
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

  const next = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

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

  useEffect(() => {
    if (highlightedSection) {
      const timer = setTimeout(() => {
        setHighlightedSection(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [highlightedSection]);

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = null;
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      Object.keys(sectionsRefs).forEach((key) => {
        const ref = sectionsRefs[key];
        if (ref.current) {
          const { offsetTop, offsetHeight } = ref.current;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            currentSection = key;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleScroll = () => {
    calculateRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const sectionsRefs = {
    Aligning_Buyer_Supplier_Needs: useRef(null),
    Benefits_Across: useRef(null),
    Simplified_Workflow: useRef(null),
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fullName = e.target.fullName.value;
    const phoneNumber = phone;

    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", e.target.email.value);
    formData.append("phone", phoneNumber);
    formData.append("country", country);
    formData.append("message", e.target.message.value);

    try {
      const res = await fetch(
        "https://eximtradefinance.com/api/send-email.php",
        {
          method: "POST",
          body: formData,
        }
      );

      if (res.ok) {
        setNotification({
          type: "success",
          message: `Thank you ${fullName} for connecting with us! Our team will contact you soon.`,
        });
      } else {
        setNotification({
          type: "error",
          message: "Failed to send message. Please try again later.",
        });
      }
    } catch (error) {
      setNotification({
        type: "error",
        message:
          "An error occurred while sending mail. Please try again later.",
      });
    } finally {
      setLoading(false);
      e.target.reset();
      setShowModal(true);
    }
  };
  return (
    <>
      <div className="px-4 py-4 xl:px-14 lg:px-14 xl:py-14 lg:py-14">
        <div className="justify-between px-2 py-4 border border-black border-dashed shadow-2xl xl:flex lg:flex xl:px-14 lg:px-14 xl:py-10 lg:py-10 bg-slate-100 border-slat-400 rounded-2xl">
          <div className="flex flex-col mb-10 space-y-4 xl:mb-0 lg:mb-0 font-Red-Hat-Display">
            <div data-aos="fade-right">
              <h2 className="mb-2 text-2xl font-bold text-[#0479FC]">USA</h2>
              <p className="mb-4 ">
                 Exim Trade Finance 30 Wall Street,
                <br></br> 7-8 Fl Suite #133, New York, NY, 10005, USA
              </p>
              <p className="font-semibold">+44-20-45770397</p>
            </div>
            <hr className="border-black border-dotted border-sm " />
            <div data-aos="fade-right">
              <h2 className="mb-2 text-2xl font-bold text-[#0479FC]">
                India - Mumbai
              </h2>
              <p className="mb-4 ">
                2nd Floor, Marine Drive, Express Towers,
                <br />
                Nariman Point, Mumbai, Maharashtra 400021
              </p>
              <p className="font-semibold">+91-9823123103</p>
            </div>
            <hr className="border-black border-dotted border-sm " />
            <div data-aos="fade-right">
              <h2 className="mb-2 text-2xl font-bold text-[#0479FC]">
                {" "}
                London
              </h2>
              <p className="mb-4">
                167-169 Great Portland Street, 5th Floor,
                <br />
                London, England W1W 5PF
              </p>
              <p className="font-semibold">+44-20-45770397</p>
            </div>
          </div>

          <div className="flex items-center justify-center bg-center bg-cover font-Schibsted-Grotesk bg-opacity-70 ">
            <form onSubmit={sendEmail} className="space-y-4">
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Your Name*"
                className="w-full p-3 text-sm border border-gray-300 rounded-md md:p-2 md:text-base"
                required
              />
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your Email*"
                className="w-full p-3 text-sm border border-gray-300 rounded-md md:p-2 md:text-base"
                required
              />
              <PhoneInput
                country="us"
                value={phone}
                onChange={setPhone}
                inputClass="w-full p-3 text-sm border border-gray-300 rounded-md md:p-2 md:text-base"
                required
                inputStyle={{
                  width: "100%",
                  height: "100%",
                }}
              />
              <select
                id="country"
                name="country"
                className="w-full p-3 text-sm border border-gray-300 rounded-md md:p-2 md:text-base"
                onChange={(e) => setCountry(e.target.value)}
                required
              >
                <option value="">Select Country*</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="UAE">United Arab Emirates</option>
                <option value="Mauritius">Mauritius</option>
                <option value="Singapore">Singapore</option>
                <option value="Hong Kong">Hong Kong</option>
              </select>
              <textarea
                id="message"
                name="message"
                placeholder="Your Message..."
                className="w-full p-3 text-sm border border-gray-300 rounded-md md:p-2 md:text-base"
                rows="4"
                required
              />
              <div className="text-center">
                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-white transition bg-blue-600 rounded-md md:py-2 md:text-base font-rajdhani hover:bg-gray-500"
                >
                  {loading ? "Sending..." : "Apply Now"}
                </button>
              </div>
            </form>
          </div>
        </div>{" "}
      </div>
      {showModal && notification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="max-w-md p-6 mx-4 bg-white rounded-lg animate-scale-in">
            <div
              className={`text-center ${
                notification.type === "success"
                  ? "text-blue-600"
                  : "text-red-600"
              }`}
            >
              <p className="mb-4 text-lg font-semibold">
                {notification.message}
              </p>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-white transition-colors bg-blue-600 rounded hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactForm;
