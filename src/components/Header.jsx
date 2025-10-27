import React, { useState, useEffect } from "react";
import { Disclosure } from "@headlessui/react";
import { useRouter } from "next/router";
import { FaFacebook, FaTwitter, FaGooglePlus, FaYoutube } from "react-icons/fa";
import {
  MenuIcon,
  XIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/outline";

function Header() {
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [showCasesDropdown, setShowCasesDropdown] = useState(false);
  const [showBlogsDropdown, setShowBlogsDropdown] = useState(false);
  const [showPagesDropdown, setShowPagesDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selected, setSelected] = useState("English");
  const [showSubNav, setShowSubNav] = useState(false);
  const [showFinanceProducts, setShowFinanceProducts] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const underlineClass =
    "relative text-[#64748B] font-inter text-base  mt-1 after:absolute after:content-[''] after:block after:w-0 after:h-[2px] after:bg-[#26B351] after:transition-all after:duration-700 after:ease-in-out after:rounded-full after:top-full hover:after:w-32";
  let timer;
  let financeTimer;

  const handleSubNavMouseEnter = () => {
    clearTimeout(timer);
    setShowSubNav(true);
  };

  const handleSubNavMouseLeave = () => {
    timer = setTimeout(() => {
      setShowSubNav(false);
    }, 200);
  };

  const handleFinanceMouseEnter = () => {
    clearTimeout(financeTimer);
    setShowFinanceProducts(true);
  };

  const handleFinanceMouseLeave = () => {
    financeTimer = setTimeout(() => {
      setShowFinanceProducts(false);
    }, 200);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 70);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`bg-transparent border-b   text-sm py-2 px-4 fixed left-0 right-0 z-30 h-16 hidden sm:block transition-transform duration-300 ${
          isScrolled ? "-translate-y-full" : "translate-y-0 top-0"
        }`}
      >
        <div className="container flex flex-col items-center justify-between h-full mx-auto sm:flex-row">
          <div className="flex flex-col items-center space-y-2 sm:flex-row sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-2 text-white">
              <span>📍</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=RBK+GLOBAL+CAPITAL+SERVICES+LLC+30+Wall+Street+7-8+Fl+Suite+133+New+York+NY+10005+USA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold cursor-pointer sm:text-sm hover:underline"
              >
                SipCap Globally
              </a>
            </div>

            <div className="flex items-center space-x-2 text-white ">
              <span>✉️</span>
              <a
                href="mailto:info@eximtradefinance.com"
                className="text-xs font-bold cursor-pointer sm:text-sm hover:underline"
              >
                info@sipcap.com
              </a>
            </div>

            <div className="flex items-center space-x-2 text-white">
              <span>📞</span>
              <a
                href="tel:+442045770397"
                className="text-xs font-bold cursor-pointer sm:text-sm hover:underline" // 1(646)980-6327
              >
                +1 (929) 563-6077
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "top-0" : "sm:top-8 sm:mt-8"
        }`}
      >
        <header
          className={`hidden lg:block transition-colors duration-300 ${
            isScrolled ? "bg-white shadow-md h-20" : "bg-transparent h-20"
          }`}
        >
          <div className="container flex items-center justify-between h-full px-4 mx-auto sm:px-6 lg:px-8">
            <a href="/" className="flex items-center">
              <img
                src={isScrolled ? "/SipCap-logo.png" : "/SipCap-logo.png"}
                className={`w-auto  ${isScrolled ? "h-14" : "h-32"}`}
                alt="Exim Trade Finance Logo"
              />
            </a>

            <nav className="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
              <a
                href="/"
                className={`hover:text-[#1A81C5] text-base font-inter hover:font-semibold font-semibold cursor-pointer flex items-center  ${
                  isScrolled
                    ? "text-black hover:text-blue-400"
                    : "text-white hover:text-blue-400"
                }`}
              >
                Home
              </a>
              <a
                href="/about-us"
                className={`hover:text-[#1A81C5] text-base font-inter hover:font-semibold font-semibold cursor-pointer flex items-center  ${
                  isScrolled
                    ? "text-black hover:text-blue-400"
                    : "text-white hover:text-blue-400"
                }`}
              >
                About Us
              </a>
              <div
                className="transition-opacity duration-150 ease-in-out opacity-100"
                onMouseEnter={handleFinanceMouseEnter}
                onMouseLeave={handleFinanceMouseLeave}
              >
                <div
                  className={` hover:text-[#1A81C5] text-base font-inter hover:font-semibold font-semibold cursor-pointer flex items-center ${
                    isScrolled
                      ? "text-black hover:text-blue-400"
                      : "text-white hover:text-blue-400"
                  }`}
                >
                  Products
                  <ChevronDownIcon
                    className={`h-5 w-5 ml-1 transform transition-transform duration-300 ${
                      showFinanceProducts ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {showFinanceProducts && (
                  <div
                    className="absolute right-0 w-full py-4 transition-opacity duration-150 ease-in-out bg-white border-b border-l border-r border-green-500 rounded-b-lg opacity-100 top-full"
                    onMouseEnter={handleFinanceMouseEnter}
                    onMouseLeave={handleFinanceMouseLeave}
                  >
                    <div className="flex px-10 space-x-10">
                      <div className="flex flex-col space-y-6">
                        <div className="grid gap-10 md:grid-cols-3">
                          <div data-aos="fade-up">
                            <a href="/trade-finance">
                              <div className="flex space-x-2">
                                <img
                                  src="/market-growth.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Trade Finance
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#2789C7] font-normal mb-4">
                                    Smart funding and expert resources for
                                    seamless global trade.
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/invoice-finance">
                              <div className="flex space-x-2">
                                <img src="/invoice.png" className="w-10 h-10" />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Invoice Finance
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#2789C7] font-normal mb-4">
                                    Boost cash flow with smart invoice funding
                                    solutions and expert support.
                                  </p>
                                </div>
                              </div>
                            </a>
                            <a href="/supply-chain-finance">
                              <div className="flex space-x-2">
                                <img
                                  src="/supply-chain-finance.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Supply Chain Finance
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#2789C7] font-normal mb-4">
                                    Optimize cash flow across your supply chain
                                    with flexible financing solutions.
                                  </p>
                                </div>
                              </div>
                            </a>
                          </div>

                          <div data-aos="fade-down" className="space-y-6">
                            <a href="/invoice-finance-factoring">
                              <div className="flex space-x-2">
                                <img src="/factory.png" className="w-10 h-10" />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Factoring
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#2789C7] font-normal mb-4">
                                    Turn unpaid invoices into instant cash flow
                                    with flexible factoring solutions.
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/purchase-order-finance">
                              <div className="flex space-x-2">
                                <img
                                  src="/purches-order-finance.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Purchase Order Finance
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#2789C7] font-normal mb-4">
                                    Fulfill large orders without cash flow
                                    strain using short-term Purchase Order
                                    Finance.
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/receivables-finance">
                              <div className="flex space-x-2">
                                <img
                                  src="/secure-payment.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Receivables Finance
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#2789C7] font-normal mb-4">
                                    Unlock cash from unpaid invoices with
                                    flexible receivables financing solutions to
                                    power your growth.
                                  </p>
                                </div>
                              </div>
                            </a>
                          </div>

                          <div data-aos="fade-right" className="space-y-6">
                            <a href="/export-factoring">
                              <div className="flex space-x-2">
                                <img
                                  src="/export_services.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Export Factoring
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#2789C7] font-normal mb-4">
                                    Get immediate cash for your export invoices
                                    while we manage credit risk and collections.
                                  </p>
                                </div>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div
                className="transition-opacity duration-150 ease-in-out opacity-100"
                onMouseEnter={handleSubNavMouseEnter}
                onMouseLeave={handleSubNavMouseLeave}
              >
                <div
                  className={` hover:text-[#1A81C5] text-base font-inter hover:font-semibold font-semibold cursor-pointer flex items-center ${
                    isScrolled
                      ? "text-black hover:text-blue-400"
                      : "text-white hover:text-blue-400"
                  }`}
                >
                  Services
                  <ChevronDownIcon
                    className={`h-5 w-5 ml-1 transform transition-transform duration-300 ${
                      showSubNav ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {showSubNav && (
                  <div
                    className="absolute right-0 w-full py-4 transition-opacity duration-150 ease-in-out bg-white border-b border-l border-r border-green-500 rounded-b-lg opacity-100 top-full"
                    onMouseEnter={handleSubNavMouseEnter}
                    onMouseLeave={handleSubNavMouseLeave}
                  >
                    <div className="flex px-10 space-x-10">
                      <div className="flex flex-col space-y-6">
                        <div className="grid gap-10 md:grid-cols-3">
                          <div data-aos="fade-up">
                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/finished-goods.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Machinery & Equipment
                                  </h1>
                                  <p className="mb-4 text-xs font-normal text-black hover:text-black">
                                    Technology, construction,
                                    telecommunications, PPE, and electronics
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/recivable-finance.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Autos, Aerospace & Marine
                                  </h1>
                                  <p className="mb-4 text-xs font-normal text-black hover:text-black">
                                    Automotive, aviation, and marine industries
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/finished-goods.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Finished Goods
                                  </h1>
                                  <p className="mb-4 text-xs font-normal text-black hover:text-black">
                                    Retail stock, e-commerce, textiles,
                                    clothing, and consumer goods
                                  </p>
                                </div>
                              </div>
                            </a>
                          </div>

                          <div data-aos="fade-down" className="space-y-6">
                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/raw-material.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Commodities & Materials
                                  </h1>
                                  <p className="mb-4 text-xs font-normal text-black hover:text-black">
                                    Raw materials, agricultural products,
                                    minerals, metals, and textiles
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/pharmascutical-drugs.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Pharma & Healthcare
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#27B352] font-normal mb-4">
                                    Pharmaceuticals, healthcare equipment, and
                                    related sectors
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/project-infrastructure.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Construction & Projects
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#27B352] font-normal mb-4">
                                    Construction, infrastructure, project
                                    finance, and green finance
                                  </p>
                                </div>
                              </div>
                            </a>
                          </div>

                          <div data-aos="fade-right" className="space-y-6">
                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/energy-oil.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Energy & Utilities
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#27B352] font-normal mb-4">
                                    Renewable energy, oil & gas, power
                                    generation, and utilities
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/food-receiver.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Food & Agriculture
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#27B352] font-normal mb-4">
                                    Food processing, agricultural products, and
                                    supply chain solutions
                                  </p>
                                </div>
                              </div>
                            </a>

                            <a href="/">
                              <div className="flex space-x-2">
                                <img
                                  src="/logisitic.png"
                                  className="w-10 h-10"
                                />
                                <div className="flex flex-col">
                                  <h1 className="text-[#2789C7] hover:text-black font-bold text-lg">
                                    Logistics & Transportation
                                  </h1>
                                  <p className="text-xs text-black hover:text-[#27B352] font-normal mb-4">
                                    Shipping, freight, warehousing, and supply
                                    chain management
                                  </p>
                                </div>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <a
                href="/"
                className={`hover:text-[#1A81C5] text-base font-inter hover:font-semibold font-semibold cursor-pointer flex items-center  ${
                  isScrolled
                    ? "text-black hover:text-blue-400"
                    : "text-white hover:text-blue-400"
                }`}
              >
                Blog
              </a>
              <a
                href="/contact"
                className={`px-6 py-2 rounded-full text-base font-inter font-semibold transition-all duration-300 shadow-md ${
                  isScrolled
                    ? "bg-blue-500 text-white hover:bg-blue-600"
                    : "bg-[#1A81C5] text-white hover:bg-blue-600"
                }`}
              >
                Get in Touch
              </a>
            </nav>
          </div>
        </header>

        <Disclosure
          as="nav"
          className={`lg:hidden transition-colors duration-300 ${
            isScrolled ? "bg-white shadow-md" : "bg-slate-800"
          }`}
        >
          {({ open }) => (
            <>
              <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="relative flex items-center justify-between h-16">
                  <div className="flex items-center">
                    <a href="/" className="flex items-center">
                      <img
                        src={
                          isScrolled ? "/exim_logo.png" : "/exim_trade_logo.png"
                        }
                        className={`w-auto ${isScrolled ? "h-8" : "h-24"}`}
                        alt="Exim Trade Finance Logo"
                      />
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Disclosure.Button
                      className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none ${
                        isScrolled
                          ? "text-black hover:text-blue-400"
                          : "text-white hover:text-blue-400"
                      }`}
                    >
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XIcon className="block w-6 h-6" aria-hidden="true" />
                      ) : (
                        <MenuIcon
                          className="block w-6 h-6"
                          aria-hidden="true"
                        />
                      )}
                    </Disclosure.Button>
                  </div>
                </div>
              </div>

              <Disclosure.Panel
                className={`transition-colors duration-300 ${
                  isScrolled ? "bg-white" : "bg-slate-800"
                }`}
              >
                <div className="px-2 pt-2 pb-3 space-y-1">
                  <Disclosure as="div" className="space-y-1">
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={`flex justify-between w-full px-3 py-2 text-base font-medium rounded-md ${
                            isScrolled
                              ? "text-black hover:bg-gray-100"
                              : "text-white hover:bg-slate-700"
                          }`}
                        >
                          <span>Finance Products</span>
                          <ChevronDownIcon
                            className={`w-5 h-5 transition-transform ${
                              open ? "transform rotate-180" : ""
                            }`}
                          />
                        </Disclosure.Button>
                        <Disclosure.Panel className="pl-4 space-y-1">
                          <Disclosure.Button
                            as="a"
                            href="/trade-finance"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            <div className="flex items-center">
                              <img
                                src="/trade-finance.png"
                                className="w-5 h-5 mr-2"
                                alt="Trade Finance"
                              />
                              Trade Finance
                            </div>
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/invoice-finance"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            <div className="flex items-center">
                              <img
                                src="/invoice-finance.png"
                                className="w-5 h-5 mr-2"
                                alt="Invoice Finance"
                              />
                              Invoice Finance
                            </div>
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/supply-chain-finance"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            <div className="flex items-center">
                              <img
                                src="/supply-chain-finance.png"
                                className="w-5 h-5 mr-2"
                                alt="Supply Chain Finance"
                              />
                              Supply Chain Finance
                            </div>
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/factoring"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            <div className="flex items-center">
                              <img
                                src="/export_services.png"
                                className="w-5 h-5 mr-2"
                                alt="Factoring"
                              />
                              Factoring
                            </div>
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/purchase-order-finance"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            <div className="flex items-center">
                              <img
                                src="/purches-order-finance.png"
                                className="w-5 h-5 mr-2"
                                alt="Purchase Order Finance"
                              />
                              Purchase Order Finance
                            </div>
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/receivables-finance"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            <div className="flex items-center">
                              <img
                                src="/recivable-finance.png"
                                className="w-5 h-5 mr-2"
                                alt="Receivable Finance"
                              />
                              Receivables Finance
                            </div>
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/export-factoring"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            <div className="flex items-center">
                              <img
                                src="/export_services.png"
                                className="w-5 h-5 mr-2"
                                alt="Export Factoring"
                              />
                              Export Factoring
                            </div>
                          </Disclosure.Button>
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>

                  <Disclosure as="div" className="space-y-1">
                    {({ open }) => (
                      <>
                        <Disclosure.Button
                          className={`flex justify-between w-full px-3 py-2 text-base font-medium rounded-md ${
                            isScrolled
                              ? "text-black hover:bg-gray-100"
                              : "text-white hover:bg-slate-700"
                          }`}
                        >
                          <span>Sector</span>
                          <ChevronDownIcon
                            className={`w-5 h-5 transition-transform ${
                              open ? "transform rotate-180" : ""
                            }`}
                          />
                        </Disclosure.Button>
                        <Disclosure.Panel className="pl-4 space-y-1">
                          <Disclosure.Button
                            as="a"
                            href="/machinery-equipment"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Machinery & Equipment
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/autos-aerospace-marine"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Autos, Aerospace & Marine
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/finished-goods"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Finished Goods
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/commodities-materials"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Commodities & Materials
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/pharma-healthcare"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Pharma & Healthcare
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/construction-projects"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Construction & Projects
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/energy-utilities"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Energy & Utilities
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/food-agriculture"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Food & Agriculture
                          </Disclosure.Button>
                          <Disclosure.Button
                            as="a"
                            href="/logistics-transportation"
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-gray-300 hover:bg-slate-700"
                            }`}
                          >
                            Logistics & Transportation
                          </Disclosure.Button>
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>

                  <Disclosure.Button
                    as="a"
                    href="/about-us"
                    className={`block px-3 py-2 text-base font-medium rounded-md ${
                      isScrolled
                        ? "text-black hover:bg-gray-100"
                        : "text-white hover:bg-slate-700"
                    }`}
                  >
                    About
                  </Disclosure.Button>

                  <Disclosure.Button
                    as="a"
                    href="/contact"
                    className={`block px-3 py-2 text-base font-medium rounded-md ${
                      isScrolled
                        ? "text-black hover:bg-gray-100"
                        : "text-white hover:bg-slate-700"
                    }`}
                  >
                    Contact
                  </Disclosure.Button>
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>
    </>
  );
}

export default Header;
