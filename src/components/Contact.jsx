import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import React, { useRef, useState, useEffect } from "react";

import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Star,
  TrendingUp,
  Shield,
  Users,
} from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Modal from "./Modal";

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
        message:
          "An error occurred while sending mail. Please try again later.",
      });
    } finally {
      setLoading(false);
      e.target.reset();
      setShowModal(true);
    }
  };

  const [openIndex, setOpenIndex] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const faqs = [
    {
      question:
        "What services does Business World Consultancy provide for global business registration?",
      answer:
        "We assist with end-to-end business registration, including company formation, legal documentation and compliance guidance.",
    },
    {
      question:
        "How can I start the process of registering my business internationally?",
      answer:
        "Begin by consulting our experts, selecting a jurisdiction and submitting necessary documentation. Our team will guide you at every step.",
    },
    {
      question:
        "How long does it take to register a company with Business World Consultancy?",
      answer:
        "Registration time varies based on location and requirements, but typically takes between 5 to 15 business days.",
    },
    {
      question: "How quickly will my query be resolved?",
      answer:
        "Most inquiries are addressedS within 24 to 48 hours, ensuring a smooth and efficient support experience.",
    },
    {
      question: "Where can I submit my details for company formation?",
      answer:
        "You can submit your details via our online form, emailor by contacting our customer support team for assistance.",
    },
    {
      question:
        "Does Business World Consultancy provide ongoing support after registration?",
      answer:
        "Yes, we offer post-registration services including tax filing, compliance, bookkeeping and legal advisory to keep your business running smoothly.",
    },
  ];

  return (
    <>
      <div className=""> </div>

      <div className="bg-gradient-to-bl from-[#fbfbfc] via-[#eeedf8] to-white ">
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700">
          <nav className="relative z-50 flex items-center justify-between p-4 sm:p-6 lg:px-16">
            {isMenuOpen && (
              <div className="absolute left-0 right-0 p-4 sm:p-6 top-full bg-gray-900/95 backdrop-blur-md md:hidden">
                <div className="flex flex-col space-y-4">
                  <a
                    href="#services"
                    className="text-gray-300 transition-colors duration-200 hover:text-white"
                  >
                    Services
                  </a>
                  <a
                    href="#about"
                    className="text-gray-300 transition-colors duration-200 hover:text-white"
                  >
                    About
                  </a>
                  <a
                    href="#contact"
                    className="text-gray-300 transition-colors duration-200 hover:text-white"
                  >
                    Contact
                  </a>
                </div>
              </div>
            )}
          </nav>

          <div
            className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-30"
            style={{
              backgroundImage: "url('/contact_1.jpg')",
            }}
          ></div>

          <div className="absolute inset-0 bg-black/25"></div>

          <div className="relative z-10 flex min-h-screen pt-16 sm:pt-20">
            <div className="flex flex-col justify-center flex-1 px-4 sm:px-6 md:px-8 lg:px-16">
              <div className="mb-6 sm:mb-8 animate-fade-in"></div>

              <div className="mb-6 sm:mb-8 animate-slide-up font-Schibsted-Grotesk">
                <h1 className="mb-2 text-4xl font-bold leading-tight text-white sm:mb-4 sm:text-5xl md:text-6xl lg:text-7xl font-Schibsted-Grotesk drop-shadow-2xl">
                  Contact
                </h1>
                <h1 className="pr-1 overflow-visible text-4xl font-bold leading-tight text-transparent sm:pr-2 sm:text-5xl md:text-6xl lg:text-7xl font-Schibsted-Grotesk bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-2xl animate-gradient">
                  <span className="block sm:inline">Exim Trade</span>
                  <span className="block sm:inline"> Finance</span>
                </h1>
              </div>

              <p className="max-w-sm mb-6 text-lg leading-relaxed text-gray-200 sm:max-w-md lg:max-w-lg sm:mb-8 sm:text-xl font-Schibsted-Grotesk drop-shadow-md animate-fade-in-delay">
                True relationships developing the futures. Expert financial
                guidance for sustainable growth and secure investments.
              </p>

              <div className="block sm:hidden">
                <button className="px-6 py-3 font-semibold text-white transition-all duration-300 rounded-lg shadow-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          data-aos="fade-up"
          className="flex flex-col items-center justify-center px-4 py-8 space-y-8 lg:py-12 xl:py-20 md:space-y-14"
        >
          <div className="space-y-3 text-center md:space-y-4">
            <p className="text-2xl font-bold text-black md:text-3xl lg:text-4xl xl:text-5xl font-rajdhani">
              Contact our business team
            </p>
            <p className="text-base text-black md:text-lg lg:text-xl font-arimo">
              We take pride in eliminating the complexities of setting up
              businesses worldwide for our clients.
            </p>
          </div>

          <div
            data-aos="fade-up"
            className="relative w-full max-w-6xl p-4 overflow-hidden bg-white border shadow-lg rounded-2xl md:p-6"
          >
            {/* Gradient corners */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#9294FB] to-transparent opacity-30"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#9294FB] to-transparent opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#C183FA] to-transparent opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[#C183FA] to-transparent opacity-30"></div>

            <div className="relative z-10 flex flex-col justify-between gap-6 py-6 md:flex-row lg:py-12 lg:px-10">
              <div className="w-full p-4 md:w-full lg:w-1/2 lg:p-6">
                <h2 className="mb-4 text-xl font-semibold text-gray-800 md:text-2xl font-rajdhani">
                  Get In Touch
                </h2>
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

              <div className="flex items-center justify-center w-full lg:w-1/2">
                <img
                  src="/contact-10.webp"
                  alt="Contact Us"
                  className="object-cover w-full h-auto max-w-md rounded-2xl lg:h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>

        <div data-aos="zoom-in" className="pb-5 mt-0 ">
          <div className="mt-0 xl:mt-20 md:mt-0">
            <a className="block py-4 mb-2 text-2xl font-bold text-center xl:text-5xl font-Schibsted-Grotesk md:text-4xl lg:text-5xl xl:mb-5">
              Where to find Us
            </a>
          </div>
          <div className="px-6 py-12 xl:px-20">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/usa.png"
                    alt="USA Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">New York</h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  30 Wall Street, 7-8 Fl Suite #133, New York, NY, 10005, USA
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
               +1 (929) 563-6077  
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/losangels.png"
                    alt="USA Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">
                    Los Angeles
                  </h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  5901 W. Century Blvd, Suite 750, Los Angeles, CA 90045
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
                  +1(323) 672-3470
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/canada.png"
                    alt="Canada Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">Canada</h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  First Canadian Place, 100 King Street West, Toronto M5X 1C7
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
                  +1(647) 493-7477
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/swizerland.png"
                    alt="Switzerland Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">
                    Switzerland
                  </h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  10 Zurich Wallisellen, Business Park 8304 Zurich,
                  Richtistrasse Switzerland
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
                  +41-446880199
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/canada1.png"
                    alt="UK Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">London</h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  167-169 Great Portland Street, 5th Floor, London, England W1W
                  5PF
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
                  +44-20-45770397
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/india.png"
                    alt="India Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">
                    India - Mumbai
                  </h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  2nd Floor, Marine Drive, Express Towers, Nariman Point,
                  Mumbai, Maharashtra 400021
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
                  +91-9823123103
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/hongkong.png"
                    alt="Hong Kong Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">Hong Kong</h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  Unit 01, 85/F International Commerce Centre, 1 Austin Road
                  West, Tsim Sha Tsui, Kowloon, Hong Kong
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/mauritius.png"
                    alt="Mauritius Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">Mauritius</h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  79, La Hausse de la Louviere Street, Floreal, Republic of
                  Mauritius
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
                  +230-52784991
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/singapore.png"
                    alt="Singapore Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">Singapore</h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  Level 11, Marina Bay Financial Centre Tower 1, 8 Marina
                  Boulevard, Singapore 018981
                </p>
                <p className="flex items-center mt-2 text-black text-[15px]">
                  <FaPhoneAlt className="mr-2 text-black" />
                  +65-85905379
                </p>
              </div>

              <div className="p-6 transition-transform transform bg-white shadow-lg rounded-2xl hover:scale-105">
                <div className="flex items-center mb-2">
                  <img
                    src="/tokyo.png"
                    alt="Japan Flag"
                    className="w-12 h-12 mr-2"
                  />
                  <h3 className="text-xl font-bold font-rajdhani">Tokyo</h3>
                </div>
                <p className="flex items-start text-black text-[15px]">
                  <FaMapMarkerAlt className="mt-1 mr-2 text-black" />
                  Level 20, Marunouchi Trust Tower - Main, 1-8-3 Marunouchi
                  Chiyoda-ku, Tokyo
                </p>
              </div>
            </div>
          </div>
        </div>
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
