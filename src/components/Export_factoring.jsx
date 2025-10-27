import React, { useRef, useState, useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaChevronRight } from "react-icons/fa";
import Homecontactform from "@/components/Homecontactform";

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
import Modal from "./Modal"; // Ensure you have a Modal component

const steps = [
  {
    number: 1,
    title: "Set Financial Goals",
    description:
      "Define what your business wants to achieve—short and long term.",
  },
  {
    number: 2,
    title: "Review Your Finances",
    description:
      "Understand your current income, expenses, assets, and liabilities. ",
  },
  {
    number: 3,
    title: "Identify Risks",
    description: "Spot financial risks and plan how to reduce or manage them.",
  },
  {
    number: 4,
    title: "Build a Budget",
    description: "Create a realistic budget and forecast to guide decisions.",
  },
  {
    number: 5,
    title: "Manage Cash Flow",
    description:
      "Keep cash flowing smoothly with smart funding and payment strategies.",
  },
  {
    number: 6,
    title: "Choose the Right Financing",
    description:
      "Select finance tools that match your needs—like factoring or PO finance.",
  },
  {
    number: 7,
    title: "Track & Adjust",
    description:
      "Monitor performance and make changes as needed to stay on course.",
  },
  {
    number: 8,
    title: "Plan for Growth",
    description:
      "The lysine contingency it's intended to prevent the spread of the animals...",
  },
];

const faqData = [
  {
    title: "What Are the Costs of Export Factoring?",
    content: (
      <div className="text-base font-inter">
        <p>
          Export factoring fees typically range between 1-5% of the invoice
          value, depending on: Export factoring fees typically range between
          1-5% of the invoice value, depending on:
        </p>
        <ul className="ml-5 space-y-1 list-disc">
          <li>Your buyer's creditworthiness and country risk</li>
          <li>Invoice payment terms (typically 30-180 days)</li>
          <li>Transaction volume and frequency</li>
          <li>Whether you choose recourse or non-recourse factoring</li>
        </ul>
        <p className="mt-2">
          We offer transparent pricing with no hidden fees - you'll know exactly
          what to expect before committing. We offer transparent pricing with no
          hidden fees - you'll know exactly what to expect before committing.
        </p>
      </div>
    ),
  },
  {
    title: "What Are the Requirements for Export Factoring?",
    content: (
      <div className="text-base font-inter">
        <p>To qualify for export factoring, your business needs:</p>
        <ul className="ml-5 space-y-1 list-disc">
          <li>Commercial invoices for goods/services already delivered</li>
          <li>Creditworthy international buyers (we can help assess this)</li>
          <li>Clean shipping documents (Bill of Lading, Air Waybill, etc.)</li>
          <li>Valid export contracts or purchase orders</li>
          <li>
            Minimum annual export volume of $100,000 (flexible for startups)
          </li>
          <li>
            Minimum annual export volume of $100,000 (flexible for startups)
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: "Does Export Factoring Protect Against Non-Payment?",
    content: (
      <div className="text-base font-inter">
        <p>
          <strong>Non-recourse factoring</strong> provides full protection
          against buyer insolvency or non-payment. This typically costs slightly
          more but eliminates your credit risk.
          <strong>Non-recourse factoring</strong> provides full protection
          against buyer insolvency or non-payment. This typically costs slightly
          more but eliminates your credit risk.
        </p>
        <p>
          <strong>Recourse factoring</strong> is more economical but means
          you're responsible if the buyer doesn't pay.
          <strong>Recourse factoring</strong> is more economical but means
          you're responsible if the buyer doesn't pay.
        </p>
        <p>
          We can help you choose the right protection level based on your buyers
          and risk tolerance. We can help you choose the right protection level
          based on your buyers and risk tolerance.
        </p>
      </div>
    ),
  },
  {
    title: "How Does Export Factoring Affect My Relationship With Buyers?",
    content: (
      <div className="text-base font-inter">
        <p>
          Export factoring is completely transparent to your buyers. They simply
          make payments to our dedicated collection account instead of your
          company account. Export factoring is completely transparent to your
          buyers. They simply make payments to our dedicated collection account
          instead of your company account.
        </p>
        <p>
          We handle all collections professionally, maintaining your buyer
          relationships. Many buyers actually prefer working with factored
          suppliers because it demonstrates financial stability. We handle all
          collections professionally, maintaining your buyer relationships. Many
          buyers actually prefer working with factored suppliers because it
          demonstrates financial stability.
        </p>
      </div>
    ),
  },
  {
    title: "What's the Difference Between Factoring and Letters of Credit?",
    content: (
      <div className="text-base font-inter">
        <p>
          <strong>Export Factoring:</strong>
        </p>
        <ul className="mb-3 ml-5 space-y-1 list-disc">
          <li>Provides immediate cash (typically 80-95% of invoice value)</li>
          <li>Simpler documentation requirements</li>
          <li>Ongoing funding as you generate new invoices</li>
          <li>We manage collections and credit risk</li>
        </ul>
        <p>
          <strong>Letters of Credit:</strong>
        </p>
        <ul className="ml-5 space-y-1 list-disc">
          <li>Payment guarantee but no immediate funding</li>
          <li>More complex documentation and compliance</li>
          <li>Transaction-based rather than revolving facility</li>
          <li>Your bank manages the process</li>
        </ul>
      </div>
    ),
  },
  {
    title: "How Quickly Can I Get Funding?",
    content: (
      <div className="text-base font-inter">
        <p>
          Once approved and set up (typically 3-5 business days), you can
          receive funds within: Once approved and set up (typically 3-5 business
          days), you can receive funds within:
        </p>
        <ul className="ml-5 space-y-1 list-disc">
          <li>
            <strong>24 hours</strong> for verified invoices to pre-approved
            buyers
          </li>
          <li>
            <strong>48 hours</strong> for new buyers after credit review
          </li>
          <li>
            <strong>24 hours</strong> for verified invoices to pre-approved
            buyers
          </li>
          <li>
            <strong>48 hours</strong> for new buyers after credit review
          </li>
        </ul>
        <p className="mt-2">
          The speed depends on having complete documentation including shipping
          proofs and invoices. The speed depends on having complete
          documentation including shipping proofs and invoices.
        </p>
      </div>
    ),
  },
];

const Export_factoring = () => {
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
  const totalPages = Math.ceil(steps.length / stepsPerPage);
  const visibleSteps = steps.slice(
    currentPage * stepsPerPage,
    currentPage * stepsPerPage + stepsPerPage
  );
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
      const res = await fetch("https://eximtradefinance.com/api/send-email.php", {
        method: "POST",
        body: formData,
      });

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

  const [openIndex, setOpenIndex] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const toggleItem = (index) => {
    setOpenItems((prevOpenItems) => {
      if (prevOpenItems.includes(index)) {
        return prevOpenItems.filter((item) => item !== index);
      } else {
        return [...prevOpenItems, index];
      }
    });
    scrollToItem(index);
  };
  const scrollToItem = (index) => {
    if (itemRefs.current[index]) {
      itemRefs.current[index].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };
  const variants = {
    enter: (direction) => ({
      x: direction === "right" ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction === "right" ? -300 : 300,
      opacity: 0,
    }),
  };
  return (
    <>
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUpDelay {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDelay {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes flowAnimation {
          0% {
            stroke-dashoffset: 100;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes pulseGlow {
          0%,
          100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
          }
          50% {
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.8);
          }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 1s ease-out;
        }

        .animate-slide-up-delay {
          animation: slideUpDelay 1s ease-out 0.3s both;
        }

        .animate-fade-in-delay {
          animation: fadeInDelay 1s ease-out 0.5s both;
        }

        .animate-flow {
          animation: flowAnimation 3s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }

        .animate-scale-in {
          animation: scaleIn 0.8s ease-out;
        }

        .flow-line {
          stroke-dasharray: 10;
          stroke-dashoffset: 100;
        }

        .step-circle {
          transition: all 0.3s ease;
        }

        .step-circle:hover {
          transform: scale(1.1);
        }
      `}</style>

      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 font-Schibsted-Grotesk">
        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-20"
          style={{ backgroundImage: "url('/about_1.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 flex flex-col min-h-[calc(10vh-80px)] md:min-h-screen pt-16 md:pt-20 lg:flex-row">
          <div className="flex flex-col justify-center flex-1 order-2 px-4 py-8 sm:px-6 md:px-8 lg:px-16 lg:order-1">
            <div className="mb-6 md:mb-8 animate-fade-in"></div>

            <div className="mb-6 md:mb-8 animate-slide-up">
              <h1 className="mb-3 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-2xl">
                Export Factoring Services
              </h1>
            </div>

            <p className="max-w-md mb-6 text-base text-gray-200 sm:text-lg md:text-xl drop-shadow-md animate-fade-in-delay">
              EximTradeFinance helps businesses access upfront cash on
              international invoices boosting cash flow, reducing risk, and
              supporting global growth.
            </p>
          </div>

          <div className="flex-1 order-1 px-4 py-8 sm:px-6 md:px-8 lg:px-16 md:py-16 animate-slide-up-delay lg:order-2">
            <div className="max-w-md p-6 mx-auto border bg-white/10 backdrop-blur-md rounded-xl border-white/20 lg:max-w-lg">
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
          </div>
        </div>
      </div>

      <div
        className="py-12 bg-white md:py-16 font-Schibsted-Grotesk"
        data-aos="fade-up"
      >
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:mb-16 animate-fade-in">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl lg:text-5xl text-slate-800">
              How Export Factoring Works
            </h2>
            <p className="max-w-2xl mx-auto mt-3 text-base md:text-lg text-slate-600">
              Accelerate your cash flow and eliminate payment risks with our
              international factoring solutions
            </p>
          </div>

          <div className="grid items-center gap-8 md:gap-12 lg:gap-16 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1 animate-scale-in">
              <div
                className="relative w-full max-w-2xl mx-auto"
                data-aos="fade-right"
              >
                <svg viewBox="0 0 600 500" className="w-full h-auto">
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="6"
                      refX="8"
                      refY="3"
                      orient="auto"
                      markerUnits="strokeWidth"
                    >
                      <path d="M0,0 L0,6 L10,3 z" fill="#1e293b" />
                    </marker>
                  </defs>

                  <path
                    d="M 170 150 Q 300 80 430 150"
                    stroke="#1e293b"
                    strokeWidth="2.5"
                    fill="none"
                    className="flow-line animate-flow"
                    style={{ animationDelay: "0.5s" }}
                    markerEnd="url(#arrowhead)"
                  />

                  <path
                    d="M 150 200 Q 200 300 250 350"
                    stroke="#1e293b"
                    strokeWidth="2.5"
                    fill="none"
                    className="flow-line animate-flow"
                    style={{ animationDelay: "1s" }}
                    markerEnd="url(#arrowhead)"
                  />

                  <path
                    d="M 450 200 Q 400 300 350 350"
                    stroke="#1e293b"
                    strokeWidth="2.5"
                    fill="none"
                    className="flow-line animate-flow"
                    style={{ animationDelay: "1.5s" }}
                    markerEnd="url(#arrowhead)"
                  />

                  <circle
                    cx="150"
                    cy="170"
                    r="50"
                    fill="#2563eb"
                    className="step-circle animate-pulse-glow"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <text
                    x="150"
                    y="175"
                    textAnchor="middle"
                    fill="white"
                    fontSize="16"
                    fontWeight="600"
                  >
                    Exporter
                  </text>

                  <circle
                    cx="450"
                    cy="170"
                    r="50"
                    fill="#1e40af"
                    className="step-circle animate-pulse-glow"
                    style={{ animationDelay: "0.4s" }}
                  />
                  <text
                    x="450"
                    y="175"
                    textAnchor="middle"
                    fill="white"
                    fontSize="16"
                    fontWeight="600"
                  >
                    Importer
                  </text>

                  <circle
                    cx="300"
                    cy="380"
                    r="55"
                    fill="#1e293b"
                    className="step-circle animate-pulse-glow"
                    style={{ animationDelay: "0.6s" }}
                  />
                  <text
                    x="300"
                    y="385"
                    textAnchor="middle"
                    fill="white"
                    fontSize="16"
                    fontWeight="600"
                  >
                    Factoring Co
                  </text>

                  <text
                    x="300"
                    y="50"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#334155"
                  >
                    1. Ship Goods & Submit
                  </text>
                  <text
                    x="300"
                    y="65"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#334155"
                  >
                    Invoices
                  </text>

                  <text
                    x="80"
                    y="280"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#334155"
                  >
                    2. Receive Up To 95%
                  </text>
                  <text
                    x="80"
                    y="295"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#334155"
                  >
                    Advance Payment
                  </text>

                  <text
                    x="520"
                    y="280"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#334155"
                  >
                    3. We Collect Payment &
                  </text>
                  <text
                    x="520"
                    y="295"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#334155"
                  >
                    Remit Balance
                  </text>
                </svg>
              </div>
            </div>

            <div
              className="order-1 space-y-4 md:space-y-6 lg:order-2 animate-slide-up-delay"
              data-aos="fade-left"
            >
              <div
                className="flex items-start p-4 space-x-3 transition-all duration-300 bg-white rounded-lg shadow-md md:p-6 md:space-x-4 hover:shadow-lg animate-fade-in"
                style={{ animationDelay: "0.8s" }}
              >
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full md:w-10 md:h-10">
                  <span className="text-sm font-bold text-blue-600 md:text-lg">
                    1
                  </span>
                </div>
                <div>
                  <h3 className="mb-1 text-base font-semibold md:mb-2 md:text-lg text-slate-800">
                    Invoice Submission
                  </h3>
                  <p className="text-sm md:text-base text-slate-600">
                    After shipping goods to your international buyer, submit the
                    commercial invoice to our factoring team for verification
                    and approval.
                  </p>
                </div>
              </div>

              <div
                className="flex items-start p-4 space-x-3 transition-all duration-300 bg-white rounded-lg shadow-md md:p-6 md:space-x-4 hover:shadow-lg animate-fade-in"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full md:w-10 md:h-10">
                  <span className="text-sm font-bold text-blue-600 md:text-lg">
                    2
                  </span>
                </div>
                <div>
                  <h3 className="mb-1 text-base font-semibold md:mb-2 md:text-lg text-slate-800">
                    Immediate Cash Advance
                  </h3>
                  <p className="text-sm md:text-base text-slate-600">
                    Receive up to 95% of the invoice value within 24-48 hours,
                    providing immediate working capital for your business
                    operations.
                  </p>
                </div>
              </div>

              <div
                className="flex items-start p-4 space-x-3 transition-all duration-300 bg-white rounded-lg shadow-md md:p-6 md:space-x-4 hover:shadow-lg animate-fade-in"
                style={{ animationDelay: "1.2s" }}
              >
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full md:w-10 md:h-10">
                  <span className="text-sm font-bold text-blue-600 md:text-lg">
                    3
                  </span>
                </div>
                <div>
                  <h3 className="mb-1 text-base font-semibold md:mb-2 md:text-lg text-slate-800">
                    Payment Collection
                  </h3>
                  <p className="text-sm md:text-base text-slate-600">
                    Our team manages all collection activities. Once the buyer
                    pays, we remit the remaining balance minus a small factoring
                    fee.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-12 md:py-16 bg-[url('/texture-bg.png')] bg-cover bg-center bg-no-repeat font-Schibsted-Grotesk">
        <div className="px-4 mx-auto text-center max-w-7xl">
          <div className="relative mb-8 md:mb-12" data-aos="fade-down">
            <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
              <span className="inline-block pl-2 border-l-4 border-blue-400 md:pl-3">
                Export Factoring Process
              </span>
            </h2>
            <p className="mt-2 text-xs text-gray-400 md:text-sm">
              Streamline your international trade with our factoring solutions
            </p>

            <div className="flex justify-center mt-4 space-x-1 md:absolute md:top-0 md:right-0 md:mt-0">
              <button
                onClick={prev}
                disabled={currentPage === 0}
                className={`p-1 md:p-2 text-white transition-all ${
                  currentPage === 0
                    ? "bg-gray-400"
                    : "bg-blue-900 hover:bg-blue-700 hover:scale-110"
                }`}
              >
                <ChevronLeft size={16} className="md:w-4 md:h-4" />
              </button>
              <button
                onClick={next}
                disabled={currentPage === totalPages - 1}
                className={`p-1 md:p-2 text-white transition-all ${
                  currentPage === totalPages - 1
                    ? "bg-gray-400"
                    : "bg-blue-900 hover:bg-blue-700 hover:scale-110"
                }`}
              >
                <ChevronRight size={16} className="md:w-4 md:h-4" />
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-0">
              {visibleSteps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="px-2 text-center md:px-4 group">
                    <div className="flex items-center justify-center mb-3 md:mb-4">
                      <div className="flex items-center justify-center w-14 h-14 md:w-20 md:h-20 text-xl md:text-2xl font-bold text-white bg-[#0573DD] rounded-full relative z-10 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                        {step.number}
                      </div>
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 transition-colors duration-300 md:text-lg group-hover:text-blue-600">
                      {step.title}
                    </h3>
                    <p className="max-w-xs mx-auto mt-1 text-xs text-gray-600 transition-all duration-300 md:mt-2 md:text-sm group-hover:text-gray-800">
                      {step.description}
                    </p>
                  </div>

                  {index < visibleSteps.length - 1 && (
                    <div
                      className="absolute z-0 hidden w-1/2 h-1 transform -translate-y-1/2 bg-gray-300 md:block top-10 left-3/4"
                      data-aos="zoom-in"
                      data-aos-delay={index * 100 + 200}
                    ></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 mt-10 xl:px-16 lg:px-16 font-Schibsted-Grotesk">
        <h1 className="text-2xl font-semibold xl:text-4xl lg:text-4xl font-rajdhani xl:pt-14 lg:pt-14 ">
          {" "}
          <strong className="text-[#1982C5]   font-semibold ">
            {" "}
            Export Factoring Export Factoring{" "}
          </strong>{" "}
          Services for Global Business Growth{" "}
        </h1>
      </div>

      <div className="justify-between px-3 -mt-10 xl:flex lg:flex xl:px-10 lg:px-10 font-Schibsted-Grotesk">
        <div className="top-0 h-full px-4 py-4 mt-16 xl:pt-16 lg:pt-24 xl:py-24 lg:py-24 xl:sticky lg:sticky">
          <ul className="space-y-2 list-inside">
            {Object.keys(sectionsRefs).map((key, index) => (
              <div
                key={index}
                className={`cursor-pointer flex justify-between text-black px-4 py-2 font-inter text-sm border border-black transition duration-300 transform hover:bg-[#1982C5] hover:text-white ${
                  activeSection === key ? "bg-blue-400 text-black" : ""
                } ${highlightedSection === key ? "bg-blue-500" : ""}`}
                onClick={() => scrollToSection(sectionsRefs[key], key)}
              >
                {key.replace(/_/g, " ")}
                <FaChevronRight className="mt-1 mr-4 text-sm" />
              </div>
            ))}
          </ul>
        </div>

        <div className="space-y-4 xl:pt-24 lg:pt-24 xl:px-2 lg:px-2 xl:py-6 lg:py-6 font-inter xl:max-w-4xl lg:max-w-4xl">
          <section
            ref={sectionsRefs.Aligning_Buyer_Supplier_Needs}
            className="px-6 py-6 space-y-6 bg-white rounded-2xl"
          >
            <h2 className="text-3xl font-bold text-[#1982C5] font-Schibsted-Grotesk">
              Aligning Buyer and Supplier Needs
            </h2>

            <p className="text-lg text-gray-700 font-Schibsted-Grotesk">
              At EximTradeFinance, our supply chain finance solutions help
              buyers extend payment terms while enabling suppliers to access
              early funding. This creates a healthy cash flow balance across the
              value chain, so both sides can operate efficiently and grow
              confidently.
            </p>

            <div className="py-4 font-Schibsted-Grotesk">
              <section
                ref={sectionsRefs.Benefits_Across}
                className="px-6 py-6 space-y-6 bg-white rounded-2xl"
              ></section>
              <h3 className="mb-4 text-2xl font-semibold text-[#1982C5]">
                Benefits Across the Supply Chain
              </h3>

              <div className="grid gap-6 md:grid-cols-2 font-Schibsted-Grotesk">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="mb-2 text-xl font-semibold">
                    Drive Sales Growth
                  </h4>
                  <p className="text-gray-600">
                    Suppliers receive early payments, allowing them to maintain
                    steady production and fulfill larger orders.
                  </p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg font-Schibsted-Grotesk">
                  <section
                    ref={sectionsRefs.Simplified_Workflow}
                    className="px-6 py-6 space-y-6 bg-white rounded-2xl"
                  ></section>
                  <h4 className="mb-2 text-xl font-semibold">
                    Simplified Workflow
                  </h4>
                  <p className="text-gray-600">
                    Payments are streamlined through a single point, even when
                    managing multiple suppliers.
                  </p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg font-Schibsted-Grotesk">
                  <h4 className="mb-2 text-xl font-semibold">
                    Cost-Effective Funding
                  </h4>
                  <p className="text-gray-600 font-Schibsted-Grotesk">
                    Early payments are offered at lower costs by leveraging the
                    buyer's credit profile—without adding debt.
                  </p>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg font-Schibsted-Grotesk">
                  <h4 className="mb-2 text-xl font-semibold">Shared Success</h4>
                  <p className="text-gray-600">
                    Buyers and suppliers both benefit from reduced risk,
                    improved liquidity, and stronger partnerships.
                  </p>
                </div>
              </div>
            </div>

            <div className="py-4">
              <h3 className="mb-6 text-2xl font-semibold text-[#1982C5] font-Schibsted-Grotesk">
                How Supply Chain Finance Works with EximTradeFinance
              </h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex items-center justify-center w-8 h-8 mt-1 mr-4 text-white bg-[#1982C5] rounded-full shrink-0">
                    1
                  </div>
                  <p className="text-gray-700 font-Schibsted-Grotesk">
                    Buyer issues a purchase order to the supplier.
                  </p>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center justify-center w-8 h-8 mt-1 mr-4 text-white bg-[#1982C5] rounded-full shrink-0">
                    2
                  </div>
                  <p className="text-gray-700 font-Schibsted-Grotesk">
                    EximTradeFinance funds the supplier, covering raw material
                    or production costs.
                  </p>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center justify-center w-8 h-8 mt-1 mr-4 text-white bg-[#1982C5] rounded-full shrink-0">
                    3
                  </div>
                  <p className="text-gray-700 font-Schibsted-Grotesk">
                    Supplier delivers goods and invoices the buyer.
                  </p>
                </div>

                <div className="flex items-start">
                  <div className="flex items-center justify-center w-8 h-8 mt-1 mr-4 text-white bg-[#1982C5] rounded-full shrink-0">
                    4
                  </div>
                  <p className="text-gray-700 font-Schibsted-Grotesk">
                    On the due date, the buyer pays EximTradeFinance directly.
                  </p>
                </div>
              </div>

              <p className="mt-8 text-lg font-medium text-gray-700 font-Schibsted-Grotesk">
                This model supports a smooth, secure, and scalable payment
                flow—empowering both buyers and suppliers to keep business
                moving forward.
              </p>
            </div>
          </section>
        </div>
      </div>
      <Homecontactform />
      <div className="px-4 py-4 mt-10 xl:px-20 lg:px-20 font-Schibsted-Grotesk">
        <h1
          data-aos="fade-up"
          className="text-2xl font-semibold text-center bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-2xl animate-gradient xl:text-4xl lg:text-4xl font-Schibsted-Grotesk"
        >
          FAQs
        </h1>
        <div className="pt-8 xl:pt-14 lg:pt-14">
          {faqData.map((faq, index) => (
            <div
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`border overflow-hidden mb-8 bg-[white]   transition-all duration-1000 ease-in-out ${
                openItems.includes(index)
                  ? "border-[#e7ede8]"
                  : "border-[#c5c9c5]"
              }`}
            >
              <button
                onClick={() => toggleItem(index)}
                className={`w-full  flex justify-between  xl:px-10 lg:px-10 items-center   p-4 text-left ${
                  openItems.includes(index)
                    ? " text-white bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400  "
                    : " "
                }`}
              >
                <span className="text-lg font-medium font-urbanist xl:text-xl lg:text-xl">
                  {faq.title}
                </span>
                <span
                  className={`transform transition-transform  duration-500 text-xl font-bold  ${
                    openItems.includes(index) ? "rotate-180 text-green-500" : ""
                  }`}
                >
                  ⮟
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all xl:px-10 lg:px-10 duration-[1200ms] ease-in-out ${
                  openItems.includes(index) ? "max-h-[1000px] p-4" : "max-h-0"
                } shadow-2xl text-gray-700`}
              >
                {openItems.includes(index) && faq.content}
              </div>
            </div>
          ))}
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

export default Export_factoring;
