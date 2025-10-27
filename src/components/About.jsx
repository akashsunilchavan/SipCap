import React, { useState, useEffect } from "react";
import "animate.css";
import AutoCount from "@/components/AutoCount";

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
import { Target, Search, Gem } from "lucide-react";

export default function FinancialLandingPageWithBg() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cards = [
    {
      id: 1,
      title: "MISSION",
      icon: Target,
      description:
        "To give growing businesses access to flexible and cost-effective trade finance, tailored to their operational needs.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      iconColor: "text-blue-600",
    },
    {
      id: 2,
      title: "VISION",
      icon: Search,
      description:
        "We aim to make trade finance more efficient, transparent, and inclusive so businesses of all sizes can operate and expand with confidence.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      iconColor: "text-blue-600",
    },
    {
      id: 3,
      title: "VALUES",
      icon: Gem,
      description:
        "We believe in transparency, reliability, and long-term partnerships. Our solutions are built to support your growth with trust and flexibility.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      iconColor: "text-blue-600",
    },
  ];

  const faqData = [
    {
      question: "1. Who We Are",
      answer:
        "EximTradeFinance is a specialized trade finance company helping businesses access working capital to support international trade. We provide structured financing solutions that help companies manage risk, improve cash flow, and maintain momentum in global markets. ",
    },
    {
      question: "2. What Do We Do",
      answer:
        "We design and deliver finance solutions for companies involved in import, export, and supply chain operations. Whether you need funding to fulfill a purchase order, finance goods in transit, or get early payment on outstanding invoices, we help bridge the financial gap between shipment and payment. ",
    },
  ];

  return (
    <>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700">
       

        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-cover opacity-20"
          style={{ backgroundImage: "url('/about_1.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-black/25"></div>

        <div className="relative z-10 flex min-h-[calc(10vh-80px)] md:min-h-screen pt-16 md:pt-20">
          <div className="flex flex-col justify-center flex-1 px-4 sm:px-6 md:px-8 lg:px-16">
            <div className="mb-6 md:mb-8 animate-fade-in"></div>

            <div className="mb-6 md:mb-8 animate-slide-up">
              <h1 className="mb-3 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-Schibsted-Grotesk drop-shadow-2xl">
                About
              </h1>
              <h1 className="pr-2 text-4xl font-bold leading-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl font-Schibsted-Grotesk bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-2xl animate-gradient whitespace-nowrap">
                Exim Trade Finance
              </h1>
            </div>

            <p className="max-w-md mb-6 text-base text-gray-200 sm:text-lg md:text-xl font-Schibsted-Grotesk drop-shadow-md animate-fade-in-delay">
              True relationships developing the futures. Expert financial
              guidance for sustainable growth and secure investments.
            </p>

            {/* Buttons (commented out but made responsive) */}
            {/* <div className="flex flex-col gap-3 mb-8 sm:gap-4 sm:flex-row md:mb-12">
        <button
          href="/contact"
          className="inline-flex items-center px-6 py-3 text-sm font-semibold text-black transition-all duration-300 transform bg-white rounded-full shadow-2xl sm:text-base sm:px-8 sm:py-4 font-Schibsted-Grotesk group hover:bg-gray-100 hover:scale-105 hover:shadow-white/20"
        >
          CONTACT US
          <ArrowRight className="w-4 h-4 ml-2 transition-transform sm:w-5 sm:h-5 group-hover:translate-x-1" />
        </button>
      </div> */}
          </div>
        </div>
      </div>

      <div
        className="flex flex-col items-start gap-6 px-4 py-8 bg-white md:gap-10 md:px-8 md:py-12 lg:px-12 lg:flex-row"
        data-aos="fade-up"
      >
        <div className="relative w-full lg:w-1/2">
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="flex flex-col gap-3 md:gap-4">
              <img
                src="/about_4.jpg"
                alt="Team 1"
                className="h-[180px] md:h-[250px] object-cover w-full"
              />
              <img
                src="/about_2.jpg"
                alt="Team 2"
                className="h-[100px] md:h-[120px] object-cover w-full"
              />
            </div>

            <img
              src="/about_1.jpg"
              alt="Discussion"
              className="h-[290px] md:h-[380px] object-cover w-full"
            />
          </div>

          <div className="absolute z-10 flex items-center gap-2 px-4 py-2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg md:gap-3 md:px-6 md:py-3 -bottom-6 left-1/2 lg:left-auto lg:right-8 lg:translate-x-0 font-Schibsted-Grotesk">
            <p className="text-2xl font-bold text-orange-600 md:text-4xl">
              25+
            </p>
            <p className="text-xs font-semibold text-gray-800 md:text-sm">
              Years Experience
            </p>
          </div>
        </div>

        <div className="w-full mt-10 lg:mt-0 lg:flex-1">
          <p className="text-sm font-semibold text-blue-600 uppercase md:text-base">
            About Company
          </p>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight text-gray-900 md:text-4xl md:leading-snug font-Schibsted-Grotesk">
            Global Finance Made <br className="hidden md:block" /> Simple for
            Business
          </h1>
          <p className="mt-3 text-sm text-gray-500 md:mt-4 md:text-base font-Schibsted-Grotesk">
            EximTradeFinance empowers businesses with the working capital they
            need to trade confidently across borders. Our solutions improve cash
            flow, reduce risk, and drive global growth.
          </p>

          <div className="flex flex-col gap-6 mt-6 md:flex-row md:flex-wrap md:gap-10 md:mt-8 font-Schibsted-Grotesk">
            <div className="flex items-start gap-3">
              <div className="text-2xl text-orange-600 md:text-3xl">💡</div>
              <div>
                <h4 className="text-base font-bold text-gray-900 md:text-lg">
                  Strategic Funding
                </h4>
                <p className="text-xs text-gray-500 md:text-sm">
                  Smart finance options for imports, exports, and supply chains.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-2xl text-orange-600 md:text-3xl">🏆</div>
              <div>
                <h4 className="text-base font-bold text-gray-900 md:text-lg">
                  Trusted Network
                </h4>
                <p className="text-xs text-gray-500 md:text-sm">
                  Backed by 300+ institutions for global reach and reliability.
                </p>
              </div>
            </div>
          </div>

          {/* Buttons - uncomment if needed */}
          {/* <div className="flex flex-col gap-3 mt-6 md:flex-row md:gap-6 md:mt-10">
      <button className="px-4 py-2 text-xs font-semibold text-white transition bg-orange-500 rounded-full md:px-6 md:py-3 md:text-sm hover:bg-orange-600">
        READ MORE
      </button>
    </div> */}
        </div>
      </div>

      <div className="flex flex-col justify-between px-4 py-8 lg:flex-row lg:px-16 lg:py-20 xl:flex-row xl:px-16 xl:py-20">
        <div className="space-y-6 lg:w-1/2 xl:w-1/2 font-inter">
          <h1 className="bg-gradient-to-r bg-[#F3F3F3] rounded-full py-1 w-24 px-2.5 text-sm md:text-base font-Schibsted-Grotesk text-blue-500">
            About Us
          </h1>

          <h2
            data-aos="fade-up"
            className="mb-6 text-2xl font-semibold md:text-4xl lg:text-5xl xl:text-5xl font-Schibsted-Grotesk md:mb-10"
          >
            At Exim Trade Finance, We take pride in our values.
          </h2>

          <p
            data-aos="fade-up"
            className="text-[#6D6D6D] font-Schibsted-Grotesk text-lg md:text-xl lg:text-2xl xl:text-2xl"
          >
            - Service, integrity and excellence.
          </p>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                data-aos="fade-up"
                className="px-4 py-4 border border-gray-200 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-blue-500 text-lg md:text-[21px] font-semibold">
                    {faq.question}
                  </span>
                  <span className="text-black text-lg md:text-[21px]">-</span>
                </div>
                <p className="py-2 text-sm text-gray-600 md:text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          data-aos="fade-up"
          className="relative w-full mt-10 lg:mt-32 lg:w-[400px] lg:h-[400px] xl:w-[500px] xl:h-[500px]"
        >
          <img
            src="/about_2.jpg"
            alt="Main Image"
            className="w-full h-auto lg:h-full rounded-xl"
          />

          <img
            src="/about_3.png"
            alt="Overlay Image"
            className="absolute top-[-10%] left-[5%] lg:top-[-16%] lg:left-[-10%] w-[100px] h-[100px] lg:w-[140px] lg:h-[140px] rounded-xl border-4 border-white shadow-lg animate__animated animate__shakeY animate__infinite"
            style={{ animationDuration: "10s" }}
          />
        </div>
      </div>
      <div className="">
        <AutoCount />
      </div>
      <div className="min-h-screen px-4 py-8 md:py-16 bg-gradient-to-br">
        <div className="flex justify-center my-3 md:-mt-10">
          <h1
            className="text-sm md:text-base font-semibold font-Schibsted-Grotesk bg-[#F3F3F3] text-blue-500 rounded-full px-3 py-2 md:px-4 md:py-1"
            data-aos="fade-up"
          >
            WHY CHOOSE Exim Trade Finance
          </h1>
        </div>

        {/* Cards Container */}
        <div className="mx-auto mt-8 md:mt-16 max-w-7xl font-Schibsted-Grotesk">
          <div className="flex flex-col items-center justify-center gap-6 md:gap-4 lg:flex-row lg:gap-6">
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex items-center w-full sm:w-4/5 md:w-96"
                data-aos="fade-up"
              >
                <div
                  className={`
              relative group cursor-pointer
              w-full h-64 sm:h-72 md:h-80 rounded-3xl
              ${card.bgColor} ${card.borderColor}
              border-2 shadow-lg hover:shadow-2xl
              transition-all duration-500 ease-out
              hover:scale-105 hover:-translate-y-2
              backdrop-blur-sm
            `}
                >
                  <div
                    className={`
                absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1
                w-16 md:w-20 h-3 rounded-full
                bg-gradient-to-r ${card.color}
                shadow-lg
              `}
                  ></div>

                  <div className="flex flex-col items-center justify-center h-full p-6 text-center md:p-8 lg:p-10">
                    <div
                      className={`
                  mb-6 md:mb-8 p-4 md:p-5 rounded-full
                  bg-white shadow-md
                  group-hover:scale-110 transition-transform duration-300
                `}
                    >
                      <card.icon
                        className={`w-8 h-8 md:w-10 md:h-10 ${card.iconColor}`}
                      />
                    </div>
                    <h3
                      className={`
                  text-xl md:text-2xl font-bold mb-4 md:mb-6 tracking-wider
                  bg-gradient-to-r ${card.color} bg-clip-text text-transparent
                `}
                    >
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                      {card.description}
                    </p>
                  </div>

                  <div
                    className={`
                absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20
                bg-gradient-to-r ${card.color}
                transition-opacity duration-500
              `}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Loading Indicators */}
          <div className="flex justify-center mt-12 space-x-3 md:mt-16 md:space-x-4">
            <div className="w-2 h-2 bg-blue-400 rounded-full md:w-3 md:h-3 animate-pulse"></div>
            <div className="w-2 h-2 delay-200 bg-teal-400 rounded-full md:w-3 md:h-3 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full md:w-3 md:h-3 bg-cyan-400 animate-pulse delay-400"></div>
          </div>
        </div>
      </div>
    </>
  );
}
