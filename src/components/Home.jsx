import React, { useRef, useState } from "react";
import { FiSettings } from "react-icons/fi";
import { FaGlobeAmericas } from "react-icons/fa";
import { MdBusinessCenter } from "react-icons/md";
import AutoCount from "@/components/AutoCount";
import Homecontactform from "@/components/Homecontactform";
import { HiArrowRight } from "react-icons/hi";
import "animate.css";
const HomePage = () => {
  const [openItems, setOpenItems] = useState([0]); // First FAQ is open by default
  const itemRefs = useRef([]);

  const toggleItem = (index) => {
    setOpenItems((prevOpenItems) => {
      if (prevOpenItems.includes(index)) {
        // If the item is already open, close it
        return prevOpenItems.filter((item) => item !== index);
      } else {
        // Otherwise, add it to the open items array
        return [...prevOpenItems, index];
      }
    });
    scrollToItem(index); // Smooth scroll to the clicked item
  };
  const scrollToItem = (index) => {
    if (itemRefs.current[index]) {
      itemRefs.current[index].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const faqData = [
    {
      title: "What Does Factoring with Exim Trade Finance Cost?",
      content: (
        <div className="text-base font-inter">
          <p>
            Factoring costs include a factoring fee, pre-financing interest, and
            a limit-checking fee.
          </p>
          <p>
            The factoring fee ranges from{" "}
            <strong>0.3% to 0.75% per month</strong>, based on total invoice
            volume, payment terms, and the risk profile of your customers.
          </p>
          <p>
            Additional charges may apply depending on your agreement and service
            level.
          </p>
        </div>
      ),
    },
    {
      title: "What Are the Requirements for Factoring?",
      content: (
        <div className="text-base font-inter">
          <p>
            To qualify for factoring with Exim Trade Finance, your company must
            meet the following conditions:
          </p>
          <ul className="ml-5 space-y-1 list-disc">
            <li>Goods or services must be fully delivered without dispute.</li>
            <li>
              Receivables must not be pledged or assigned to third parties.
            </li>
            <li>Invoice terms should fall between 14 and 120 days.</li>
            <li>
              A positive credit assessment of both your company and your buyers
              is required.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Does Exim Trade Finance Cover the Risk of Non-Payment?",
      content: (
        <div className="text-base font-inter">
          <p>
            Yes. In <strong>genuine factoring</strong> (also called full-service
            factoring), Exim Trade Finance assumes the full credit risk (
            <em>del credere risk</em>).
          </p>
          <p>
            This means you're protected if your customer fails to pay, as long
            as the receivables are valid and undisputed.
          </p>
          <p>
            Your company remains responsible only for the legal validity of the
            invoices.
          </p>
        </div>
      ),
    },
    {
      title: "What Changes for My Customers When I Use Factoring?",
      content: (
        <div className="text-base font-inter">
          <p>
            Very little changes. Your customers will continue to work with you
            as usual for product or service-related matters.
          </p>
          <p>
            The only difference is that they will be instructed to send payments
            to a new bank account provided by Exim Trade Finance.
          </p>
        </div>
      ),
    },
    {
      title: "Who Handles the Dunning and Collections Process?",
      content: (
        <div className="text-base font-inter">
          <p>
            Exim Trade Finance manages the entire receivables
            process-professionally and reliably.
          </p>
          <p>
            This includes written reminders, follow-ups, and direct calls to
            debtors through our global network, helping you save time and ensure
            smooth collections.
          </p>
        </div>
      ),
    },
  ];

  const steps = [
    {
      number: 1,
      title: "Tailored Trade Finance Solutions",
      desc: "We begin with a quick consultation to understand your needs and provide a customized proposal.",
    },
    {
      number: 2,
      title: "Simple Documentation",
      desc: "Typically, we require your latest financials, current year performance, and an open receivables list.",
    },
    {
      number: 3,
      title: "Fast Setup & Payment",
      desc: "Once set up, submit your invoices and shipping docs-we advance up to 95% upfront, and send the rest after your customer pays.",
    },
  ];
  return (
    <>
      <div className="relative font-sans ">
        <div
          className="relative xl:h-[100vh]  lg:h-[100vh] h-[50vh] bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url('about_1.jpg')` }}
        >
          <div className="absolute  inset-0 bg-[#0a0a0a]/70 flex flex-col items-center justify-center text-white text-center px-4">
            <h1
              className="mt-32 mb-4 text-2xl font-bold md:text-5xl font-Red-Hat-Display animate__animated animate__backInDown"
              style={{ animationDuration: "2s" }}
            >
              Drive Business Growth with Reliable Cash Flow
            </h1>
            <p
              data-aos="fade-up"
              className="text-[#D4D2D8] text-xl font-medium"
            >
              Your trusted trade finance partner for customized cash flow
              solutions that drive business success.
            </p>
            <div data-aos="fade-up" className="mt-4">
              <button
                onClick={() => (window.location.href = "/business-application")}
                className="px-4 py-2 text-sm hover:text-black hover:bg-white bg-[#047AF8] text-white rounded-full md:text-xl font-urbanist"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-4 mt-10 xl:mt-20 lg:mt-20 xl:px-0 lg:px-0 ">
          <div className="mx-auto xl:max-w-6xl lg:max-w-6xl">
            <div className="mb-16">
              <h1 className="text-2xl font-bold text-black font-Schibsted-Grotesk md:text-4xl">
                What We guaranteed
              </h1>
              <p className="mt-4 text-lg text-black font-Schibsted-Grotesk">
                As always, partners grows with you!
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              <div
                data-aos="fade-up"
                className="relative xl:p-7 lg:p-8 p-4  overflow-hidden bg-white border border-blue-300 hover:border-white transition-all duration-500 group hover:bg-[#01012F] hover:scale-105"
              >
                <h2 className="text-2xl font-semibold text-gray-800 transition-all duration-500 xl:mb-4 lg:mb-4 font-urbanist group-hover:text-white">
                  Export Factoring
                </h2>
                <p className="flex flex-col text-gray-600 transition-all duration-500 font-Schibsted-Grotesk group-hover:text-white">
                  <strong className="font-urbanist">
                    Fast access to funds from your international invoices.
                  </strong>
                  We turn your receivables into working capital so you can stay
                  competitive and grow without delays.
                </p>
                <div className="flex items-center content-end space-x-2 font-medium text-blue-500 cursor-pointer font-urbanist xl:pt-3 lg:pt-3 hover:text-blue-700 ">
                  <button onClick={() => (window.location.href = "/contact")}>
                    Learn more
                  </button>
                  <HiArrowRight className="pt-1 text-2xl transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>

              <div
                data-aos="fade-down"
                className="relative xl:p-7 lg:p-7 p-4 overflow-hidden  border border-blue-300 transition-all duration-500 group hover:bg-[#01012F] bg-[#01012F]   hover:scale-105"
              >
                <h2 className="text-2xl font-semibold text-white transition-all duration-500 xl:mb-4 lg:mb-4 font-urbanist group-hover:text-white">
                  Supply Chain Finance
                </h2>
                <p className="flex flex-col text-white transition-all duration-500 font-Schibsted-Grotesk group-hover:text-white">
                  <strong className="font-urbanist">
                    Strengthen your entire supply chain.
                  </strong>
                  We help you free up cash and improve payment terms-so every
                  part of your operation runs smoother.
                </p>{" "}
                <br></br>
                <div className="flex items-center content-end space-x-2 font-medium text-blue-500 cursor-pointer font-urbanist xl:pt-3 lg:pt-3 hover:text-blue-700 ">
                  <button onClick={() => (window.location.href = "/contact")}>
                    Learn more
                  </button>
                  <HiArrowRight className="pt-1 text-2xl transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>

              <div
                data-aos="fade-up"
                className="relative xl:p-8 lg:p-8 p-4 overflow-hidden bg-white border border-blue-300 transition-all duration-500 group hover:bg-[#01012F] hover:scale-105"
              >
                <h2 className="text-2xl font-semibold text-gray-800 transition-all duration-500 xl:mb-4 lg:mb-4 font-urbanist group-hover:text-white">
                  Access to Finance
                </h2>
                <p className="flex flex-col text-gray-600 transition-all duration-500 font-Schibsted-Grotesk group-hover:text-white">
                  <strong className="font-urbanist">
                    Access to finance refers to the ability of individuals or
                    businesses
                  </strong>
                  to obtain loans, credit, or investment. It supports growth and
                  empowers entrepreneurship.
                </p>
                <div className="flex items-center content-end space-x-2 font-medium text-blue-500 cursor-pointer font-urbanist xl:pt-3 lg:pt-3 hover:text-blue-700 ">
                  <button onClick={() => (window.location.href = "/contact")}>
                    Learn more
                  </button>
                  <HiArrowRight className="pt-1 text-2xl transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between px-4 py-10 mx-auto font-sans xl:max-w-7xl lg:max-w-7xl xl:py-32 lg:py-32 md:py-14 lg:flex-row">
        <div className="relative items-center justify-center w-full mb-10 overflow-visible lg:w-1/2 xl:flex lg:flex lg:mb-0">
          <img
            src="/about_1.jpg"
            alt="Busines"
            className="shadow-xl rounded-xl xl:h-80 lg:h-80 xl:max-w-md lg:max-w-md"
          />

          <div className="top-0 z-10 flex justify-center mt-20 xl:mt-0 lg:mt-0 md:mt-0 xl:absolute lg:absolute md:absolute xl:-translate-x-2/3 lg:-translate-x-2/3 -translate-y-1/3">
            <img
              src="/busines_growth.png"
              alt="busines growth"
              className=" md:w-[250px] lg:w-[250px] h-24  border-4 border-white shadow-lg rounded-xl animate__animated animate__shakeY animate__infinite"
              style={{ animationDuration: "14s" }}
            />
          </div>

          <div className="bottom-0 z-10 flex justify-center xl:absolute lg:absolute md:absolute right-24 xl:translate-x-1/3 lg:translate-x-1/3 md:translate-x-1/3 xl:translate-y-1/3 lg:translate-y-1/3 md:translate-y-1/3">
            <img
              src="/satisfied_clients.png"
              alt="satisfied clients"
              className=" md:w-[250px] lg:w-[250px] h-24 border-4 border-white shadow-lg rounded-xl animate__animated animate__shakeY animate__infinite"
              style={{ animationDuration: "14s" }}
            />
          </div>
        </div>

        <div className="w-full px-4 text-left lg:w-1/2 lg:pl-12 xl:px-0 lg:px-0">
          <h2
            data-aos="fade-down"
            className="text-3xl md:text-4xl font-bold text-[#01012F] mb-4 font-Schibsted-Grotesk"
          >
            Who We Are
          </h2>
          <p
            data-aos="fade-up"
            className="text-xl font-semibold text-[#5E6783] font-urbanist mb-4"
          >
            EximTrade Finance Consulting
          </p>
          <p
            data-aos="fade-up"
            className="mb-6 text-gray-700 font-Schibsted-Grotesk"
          >
            At EximTradeFinance, we help businesses unlock capital to grow and
            trade with confidence. Our tailored financing solutions support cash
            flow, reduce risk, and enable SMEs to compete globally.
          </p>

          <ul className="grid grid-cols-2 font-medium text-gray-800 list-disc gap-x-6 gap-y-3 font-urbanist">
            <li>Client-Centered Approach</li>
            <li>Proven Record of Success</li>
            <li>Tailored Solutions</li>
            <li>Proven Expertise</li>
          </ul>

          <button
            onClick={() => (window.location.href = "/contact")}
            className="mt-6 bg-[#01012F] text-white px-6 py-3 rounded-full hover:bg-[#1a1a4d] hover:font-bold transition font-urbanist"
          >
            Let’s Work Together
          </button>
        </div>
      </div>

      <div className="relative font-sans xl:py-16 lg:py-16">
        <div
          className="relative xl:h-[80vh] lg:h-[80vh] h-[80vh] bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url('Who_We.jpg')` }}
        >
          <div className="absolute inset-0 bg-[#1a1a1c]/80 flex flex-col lg:flex-row items-center justify-between xl:px-20 lg:px-20 px-4   xl:space-x-10 lg:space-x-10 py-16 text-white">
            <div className=" w-3/2 xl:space-y-6 lg:space-y-6">
              <h1
                data-aos="fade-down"
                className="mb-2 text-2xl font-bold md:text-4xl font-Schibsted-Grotesk xl:mb-4 lg:mb-4"
              >
                Our Global Services
              </h1>
              <p
                data-aos="fade-up"
                className="mb-6 text-stone-200 xl:text-xl lg:text-xl font-inter"
              >
                We offer cross-border trade finance solutions tailored to
                businesses operating in international markets. With a global
                network of partners and deep local insight, we support your
                growth wherever you trade.
              </p>
              <button
                onClick={() => (window.location.href = "/business-application")}
                className="px-5 py-3 text-sm hover:text-black hover:bg-white bg-[#047AF8] rounded-full font-inter"
              >
                GET IN TOUCH
              </button>
            </div>

            <div
              data-aos="fade-up"
              className="flex justify-center mt-10 lg:mt-0 "
            >
              <img
                src="/global_services.png"
                alt="Who We Are Visual"
                className="w-full h-full border-4 border-white shadow-xl rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="py-10 xl:px-14 xl:space-y-20 lg:px-14 lg:space-y-20">
        <div className="mb-16 text-center">
          <h1 className="mb-6 text-2xl font-bold text-gray-900 md:text-4xl font-Schibsted-Grotesk">
            Why Choose Our Financing Solutions?
          </h1>
        </div>

        <div className="justify-between px-4 space-y-4 xl:flex lg:flex xl:space-y-0 lg:space-y-0 xl:px-0 lg:px-0">
          <div className="grid grid-cols-1 gap-2 gap-x-7 md:grid-cols-2">
            {[
              {
                title: "No Late Payments",
                description:
                  "  Receive your invoice value within 24-48 hours-boosting your cash flow instantly. ",
              },
              {
                title: "Dynamic, Non-Debt Financing",
                description:
                  "Our funding doesn’t appear as debt, keeping your balance sheet clean and flexible.",
              },
              {
                title: "Fast, Compliant Setup",
                description:
                  "Local experts ensure a smooth onboarding process, aligned with all regional regulations.",
              },
              {
                title: "Assisted Collections",
                description:
                  "We manage collections, dunning, and bookkeepings-implifying your workflow and saving time.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="px-2 py-6 bg-orange-100 border border-gray-100 rounded-lg shadow-sm xl:h-64 lg:w-72 lg:h-64 xl:w-72"
              >
                <div className="flex space-x-2">
                  <div className="relative mb-4">
                    <span className="absolute w-8 h-8 bg-orange-200 rounded-full animate-pulse-ring"></span>

                    <div className="relative flex items-center justify-center w-8 h-8 bg-orange-100 rounded-full">
                      <div className="w-2 h-2 bg-orange-300 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="mb-3 text-base font-semibold text-gray-900 font-Schibsted-Grotesk">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 font-inter">
                      {feature.description}
                    </p>
                  </div>{" "}
                </div>{" "}
              </div>
            ))}
          </div>

          <div
            data-aos="fade-down"
            className="h-full xl:w-[520px] lg:w-[520px]  p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl xl:p-8 lg:p-8"
          >
            <div className="flex flex-col justify-center h-full">
              <h2 className="mb-4 text-2xl font-bold text-gray-900 font-Schibsted-Grotesk">
                Export Factoring
              </h2>
              <p className="mb-6 text-gray-800 font-inter">
                Unlock working capital by converting your unpaid invoices into
                immediate cash. We advance up to 95% of the invoice value
                upfront, manage the collections from your customer, and transfer
                the remaining balance once payment is received. This is a smart,
                efficient way to bridge cash flow gaps caused by long payment
                terms.
              </p>
              <button
                onClick={() => (window.location.href = "/contact")}
                className="flex items-center mt-auto font-semibold text-blue-600 hover:underline"
              >
                See our solutions
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </button>
              <img
                src="/Export_Factoring.jpg"
                className="mt-4 xl:h-52 lg:h-60 w-80"
              />
            </div>
          </div>
        </div>

        <div
          data-aos="fade-down"
          className="grid grid-cols-1 gap-10 px-2 lg:grid-cols-2 xl:mb-16 lg:mb-16 xl:px-0 lg:px-0 "
        >
          <div className="h-full p-4 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl xl:p-8 lg:p-8">
            <div className="flex flex-col justify-center h-full">
              <h2 className="mb-4 text-2xl font-bold text-gray-900 font-Schibsted-Grotesk">
                Supply Chain Finance
              </h2>
              <p className="mb-6 text-gray-700 font-inter">
                We help fund your entire supply chain-not just your receivables.
                Our global programs offer financing for payables, inventory, and
                purchase orders, using tools like letters of credit, inventory
                lending, and structured guarantees to ensure both buyers and
                suppliers get the liquidity they need.
              </p>

              <button
                onClick={() => (window.location.href = "/contact")}
                className="flex items-center mt-auto font-semibold text-blue-600 hover:underline"
              >
                See our solutions
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </button>
              <img
                src="/supply-chain.jpg"
                className="mt-4 xl:h-60 lg:h-60 w-80"
              />
            </div>
          </div>

          <div className="px-4 xl:px-0 lg:px-0">
            <h3 className="mb-6 text-2xl font-bold text-gray-900">
              Additional Benefits
            </h3>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {[
                {
                  title: "Centralized Payments",
                  description:
                    "Manage multiple suppliers with one streamlined payment process.",
                },
                {
                  title: "Global Supplier Funding",
                  description:
                    "We provide advance payments to overseas suppliers based on your credit strength.",
                },
                {
                  title: "Lower Cost, Faster Settlement",
                  description:
                    "Suppliers receive early payments at reduced cost, helping them deliver faster.",
                },
                {
                  title: "Expand Supplier Options",
                  description:
                    "Work with smaller or new suppliers without straining your working capital-broaden your network and sourcing flexibility.",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  data-aos="fade-up"
                  className="bg-orange-100 border border-gray-100 rounded-lg shadow-sm "
                >
                  <div className="flex-shrink-0 ">
                    <div className="relative ">
                      <span className="absolute w-8 h-8 bg-orange-200 rounded-full animate-pulse-ring"></span>

                      <div className="relative flex items-center justify-center w-8 h-8 bg-orange-100 rounded-full">
                        <div className="w-2 h-2 bg-orange-300 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-base font-semibold text-gray-900 font-Schibsted-Grotesk">
                      {benefit.title}
                    </h4>
                    <p className="mt-1 text-sm text-gray-600 font-inter">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="xl:mt-16 lg:mt-16 space-y-9 ">
        <h1
          data-aos="fade-up"
          className="text-2xl font-semibold text-center xl:text-4xl lg:text-4xl font-Schibsted-Grotesk"
        >
          Close the Cash Flow Gap with Confidence
        </h1>
        <AutoCount />
      </div>

      <div className="px-4 py-4 xl:px-20 lg:px-20">
        <h1
          data-aos="fade-up"
          className="text-2xl font-semibold text-center xl:text-4xl lg:text-4xl font-Schibsted-Grotesk"
        >
          FAQ'S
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
                  openItems.includes(index) ? " text-white bg-blue-500 " : " "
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

      <div className="py-12 bg-gray-100">
        <h1
          data-aos="fade-down"
          className="mb-10 text-4xl font-bold text-center font-Red-Hat-Display"
        >
          Let’s get in touch.
        </h1>
        <div data-aos="fade-up" className="px-4 py-6 xl:px-12 lg:px-12">
          <div className="relative flex flex-col items-start justify-between md:flex-row md:items-center">
            <div className="absolute left-0 right-0 z-0 hidden border-t border-gray-600 border-dotted top-9 md:block" />

            {steps.map((step, index) => (
              <div
                key={index}
                className="relative z-10 flex flex-col items-center text-center xl:space-x-10 lg:space-x-10"
              >
                <div
                  data-aos="fade-up"
                  className="w-16 h-16 flex items-center justify-center bg-[#0479FC] text-white text-xl font-bold rounded-full mb-4 z-10 mt-4 xl:mt-0 lg:mt-0"
                >
                  {step.number}
                </div>
                <h3 className="mb-2 text-lg font-semibold font-Schibsted-Grotesk">
                  {step.title}
                </h3>
                <p
                  data-aos="fade-down"
                  className="text-sm text-gray-600 font-inter"
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Homecontactform />
    </>
  );
};

export default HomePage;
