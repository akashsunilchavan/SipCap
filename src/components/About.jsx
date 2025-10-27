import React, { useState, useEffect } from "react";
import "animate.css";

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
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 text-center md:text-left">
          {/* OUR MISSION */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex justify-center md:justify-start">
              <img
                src="mission.png"
                alt="Our Mission"
                className="w-24 h-24 object-contain"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                OUR MISSION
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                To cultivate, manufacture, process and serve best in class food
                retaining freshness and hygiene, fit for daily consumption.
              </p>
            </div>
          </div>

          {/* OUR VISION */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex justify-center md:justify-start">
              <img
                src="vision.png"
                alt="Our Vision"
                className="w-24 h-24 object-contain"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                OUR VISION
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                A globally recognized food company nourishing every day routine.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f0fffa] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="mb-12">
            <img
              src="/leaf.png"
              alt="Values Icon"
              className="mx-auto w-14 h-14 mb-4"
            />
            <h2 className="text-3xl font-semibold text-gray-800">Values</h2>
            <div className="w-16 h-[2px] bg-green-500 mx-auto mt-2"></div>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 gap-16">
            {/* Best Quality Services */}
            <div className="flex flex-col items-center text-center">
              <img
                src="/images/quality.png" // ✅ Replace with your Best Quality Services PNG
                alt="Best Quality Services"
                className="w-20 h-20 mb-6"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Best Quality Services
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-md">
                When it comes to food, there must be no compromise. This is why
                we strive to provide you with the best quality services to
                ensure that the food stays healthy and fresh.
              </p>
            </div>

            {/* Vast Experience in Food Trading */}
            <div className="flex flex-col items-center text-center">
              <img
                src="/images/experience.png" // ✅ Replace with your Vast Experience PNG
                alt="Vast Experience in Food Trading"
                className="w-20 h-20 mb-6"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Vast Experience in Food Trading
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-md">
                Our vast experience in the food industry is what makes us the
                ideal choice for your food trading needs.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="mb-8">
            <img
              src="/leaf.png" 
              alt="Leaf Icon"
              className="mx-auto w-14 h-14 mb-4"
            />
            <h2 className="text-3xl font-semibold text-gray-800">
              Who We Are?
            </h2>
            <div className="w-16 h-[2px] bg-green-500 mx-auto mt-2"></div>
          </div>

          {/* Paragraph */}
          <p className="text-gray-600 text-lg mx-auto">
            We are a group of young and enthusiastic individuals who have come
            together for a single goal of being a global leader in food trading.
            We believe that India is known for our spices and food export is key
            to our country’s growth. Prioritizing in exporting Indian spices and
            other food products, we are also analysts and researchers who
            possess an up to date global food market database to help you.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 -mt-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          {/* Leaf Icon */}
          <div className="mb-8">
            <img
              src="/leaf.png" // ✅ Replace with your leaf PNG image path
              alt="Leaf Icon"
              className="mx-auto w-14 h-14 mb-4"
            />
            <h2 className="text-3xl font-semibold text-gray-800">
              What We Do?
            </h2>
            <div className="w-16 h-[2px] bg-green-500 mx-auto mt-2"></div>
          </div>

          {/* Paragraph */}
          <p className="text-gray-600 text-lg  mx-auto">
            We provide customers with the service of spices export from India.
            But we also understand the demand for Indian food, which is why we
            also offer all kinds of food export from India. From helping you
            find the right buyers to packaging your food and sending it off, our
            complete services will ensure that you face absolutely no
            difficulties. Be it Europe, middle-east, the Americas, or wherever
            you want the food to be exported, we make sure that the job is done.
          </p>
        </div>
      </section>
    </>
  );
}
