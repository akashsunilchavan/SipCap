import React, { useRef, useState, useEffect } from "react";
import Homecontactform from "@/components/Homecontactform";
export default function Supplychainfinance() {
  const sectionsRefs = {
    What_Is_Supply_Chain_Finance: useRef(null),
    Common_Terms_For_SCF: useRef(null),
    How_supply_chain_finance_works: useRef(null),
    Supply_Chain_Finance_Benefit: useRef(null),
    How_We_Can_Help: useRef(null),
  };

  const [highlightedSection, setHighlightedSection] = useState(null);

  const scrollToSection = (ref, section) => {
    const headerHeight = document.querySelector("header")?.offsetHeight || 0;
    const offsetTop = ref.current.offsetTop - headerHeight;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });

    setHighlightedSection(section);
  };

  useEffect(() => {
    if (highlightedSection) {
      const timer = setTimeout(() => {
        setHighlightedSection(null);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [highlightedSection]);

  const getHighlightStyle = (section) => {
    return highlightedSection === section ? { backgroundColor: "yellow" } : {};
  };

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
      title: "Who Can Use Supply Chain Finance?",
      content: (
        <div className="text-base font-inter space-y-3">
          <p>
            Supply Chain Finance (SCF) is widely used by large corporations and
            growing SMEs across industries like automotive, retail, and
            manufacturing. While adoption is strongest in the U.S. and Western
            Europe, markets in Asia-especially India and China-are rapidly
            expanding their SCF programs.
          </p>{" "}
          <p>
            SCF is increasingly integrated into treasury and working capital
            strategies. Digital platforms now automate approvals, pricing, and
            payment flows, giving suppliers real-time visibility of invoices
            before they mature. With strong government support and growing
            accessibility, SCF is a practical financing solution for businesses
            managing global trade and complex supply chains.
          </p>
        </div>
      ),
    },
    {
      title: "How EximTradeFinance Can Help",
      content: (
        <div className="text-base font-inter space-y-3">
          <p>
            At EximTradeFinance, we help businesses unlock working capital
            through customized supply chain finance solutions. Leveraging a
            global network of trusted lenders and advisors, we match companies
            with funding partners best suited to their industry, trade volume,
            and growth goals.
          </p>{" "}
          <p>
            Our team works closely with banks, funds, and fintech platforms to
            secure competitive terms for both buyers and suppliers. Whether
            you're looking to improve cash flow or support supplier
            relationships, we guide you to the right SCF structure for your
            business.
          </p>
        </div>
      ),
    },
    {
      title: "How Supply Chain Finance Works",
      content: (
        <div className="text-base font-inter space-y-3">
          <ui>
            <li>
              A financing agreement is set up between the buyer, supplier, and
              finance provider.{" "}
            </li>

            <li>
              The supplier delivers goods and issues an invoice to the buyer.{" "}
            </li>

            <li>The supplier uploads the invoice to the finance platform. </li>

            <li>The buyer confirms the invoice electronically. </li>

            <li>
              The finance provider pays the supplier early, minus any agreed
              fees.{" "}
            </li>

            <li>On the invoice due date, the buyer repays the financier.</li>
          </ui>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="relative xl:min-h-screen lg:min-h-screen w-full overflow-x-hidden font-sans">
        {/* Fixed Background Image */}
        <div
          className="relative h-[90vh] bg-fixed bg-cover bg-center "
          style={{ backgroundImage: `url('international-transportation-management.jpg')` }}
        >
          {/* Overlay Text */}
          {/* <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4 space-y-10 ">
            <h1 className="text-4xl md:text-5xl font-bold font-urbanist mt-32">
              {" "}
              Supply Chain Finance (SCF) Guide
            </h1>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="text-xl md:text-xl bg-blue-500 hover:bg-white hover:text-black font-inter px-4 py-2.5 rounded-full"
            >
              GET IN TOUCH
            </button>
          </div> */}
        </div>

        {/* Static Content */}
        <div className="relative z-10 -mt-20">
          <div className="max-full mx-auto xl:px-6 lg:px-6  space-y-3 text-center xl:mt-44 lg:mt-44 mt-32">
            <h1 className="xl:text-4xl lg:text-4xl text-2xl font-semibold font-urbanist">
              {" "}
              Welcome to the EximTradeFinance Supply Chain Finance
            </h1>
            <p className="font-inter xl:px-10 lg:px-10 px-2">
              Explore how we help businesses of all sizes-especially corporates
              and importers-leverage supply chain finance (SCF) to unlock
              working capital and strengthen global trade operations. Stay
              informed with the latest insights, research, and updates on SCF
              and related payables finance solutions.
            </p>
          </div>
        </div>
      </div>
      <div className="xl:px-14 lg:px-14 px-4 xl:flex lg:flex items-center py-16">
        <div className="bg-[#01002E] xl:h-[260px] lg:h-[260px] xl:w-[1000px] lg:w-[1000px]  py-6 px-6 text-white space-y-4">
          <h1 className="xl:text-3xl lg:text-3xl text-2xl font-bold font-urbanist">
            {" "}
            Balanced Cash Flow for Buyers and Suppliers{" "}
          </h1>
          <p className="font-inter">
            Our model helps buyers extend their payment terms while ensuring
            suppliers receive early payment. This approach improves working
            capital for both parties, keeping inventory moving and production on
            track.{" "}
          </p>
          <button
                onClick={() => (window.location.href = "/business-application")}
                className="px-4 py-2 text-sm hover:text-black hover:bg-white bg-[#047AF8] text-white rounded-full md:text-xl font-urbanist"
              >
               Apply Now
              </button>
        </div>
        <div className="xl:w-3/4 lg:w-3/4">
          <img
            src="/supply-chain-management-transportation-and-logistic.jpg"
            className="xl:h-64 lg:h-64 "
          />
        </div>
      </div>

      <div className="xl:flex lg:flex   justify-between xl:px-10 lg:px-10 px-4   space-x-2 xl:space-y-0 lg:space-y-0 space-y-10">
        <div className="xl:pt-24  lg:pt-24 px-4  py-4 xl:sticky top-0 h-full    xl:w-96 lg:w-96">
          <ul className="space-y-2 list-decimal list-inside">
            {Object.keys(sectionsRefs).map((key, index) => (
              <li
                key={index}
                className="cursor-pointer font-urbanist text-blue-500 hover:translate-x-2 transform transition-transform duration-300  px-4 py-2  text-sm"
                onClick={() => scrollToSection(sectionsRefs[key], key)}
              >
                {key.replace(/_/g, " ")}
              </li>
            ))}
          </ul>
        </div>

        <div className="xl:pt-24 lg:pt-24 space-y-4 text-[#0d0d2c] xl:px-6 lg:px-6 xl:py-6 lg:py-6 font-urbanist xl:w-[860px] lg:w-[860px]">
          <div ref={sectionsRefs.What_Is_Supply_Chain_Finance}>
            <h1 className="font-bold xl:text-3xl  lg:text-3xl py-4">
              <span
                style={getHighlightStyle("What_Is_Supply_Chain_Finance")}
                className="py-1 px-1"
              >
                What Is Supply Chain Finance
              </span>
            </h1>
            <div className="space-y-4">
              <p>
                Supply Chain Finance (SCF), also known as payables finance,
                reverse factoring, or supplier finance, is a working capital
                solution that improves cash flow across the supply chain. It
                allows suppliers to receive early payment on approved invoices,
                while buyers can extend their payment terms, creating a win-win
                for both parties.
              </p>
              <p>
                {" "}
                Unlike traditional receivables finance, SCF is typically
                initiated by the buyer. The buyer partners with a finance
                provider to set up a program where their suppliers can choose to
                get paid earlier than agreed invoice terms-at a discounted rate.
              </p>
              <p>
                {" "}
                This not only helps suppliers manage liquidity but also allows
                buyers to optimize payment cycles and reduce the risks
                associated with bulk purchasing, global logistics, and currency
                exposure
              </p>{" "}
            </div>
          </div>

          <div ref={sectionsRefs.Common_Terms_For_SCF}>
            <h1 className="font-bold xl:text-3xl  lg:text-3xl py-4">
              <spanFrequently
                Asked
                Questions
                style={getHighlightStyle("Common_Terms_For_SCF")}
                className="py-1 px-1"
              >
                Common Terms for Supply Chain Finance
              </spanFrequently>
            </h1>
            <div>
              <h1 className="pb-2">
                {" "}
                Though referred to in many ways, SCF generally includes:
              </h1>
              <ui>
                <li> Supplier Finance</li>
                <li> Payables Finance</li>
                <li> Reverse Factoring</li>
                <li> Approved Payables</li>
                <li> Confirming</li>
                <li> Supplier Payments</li>{" "}
              </ui>
              <p className="pt-2">
                Due to the lack of a universal regulatory framework (such as ICC
                rules for Letters of Credit), terminology and structure can vary
                by provider. Despite efforts like the ICC’s 2016 “Standard
                Definitions for Techniques of Supply Chain Finance,” adoption
                remains inconsistent across the industry.
              </p>
            </div>
          </div>

          <div ref={sectionsRefs.How_supply_chain_finance_works} className="">
            <h1 className="font-bold xl:text-3xl  lg:text-3xl py-4">
              <span
                style={getHighlightStyle("How_supply_chain_finance_works")}
                className="py-1 px-1"
              >
                Diagram: How supply chain finance works
              </span>
            </h1>
            <div className=" flex justify-center">
              <img
                src="/How_supply_chain_finance_works.png"
                className="w-[600px] mt-10"
              />
            </div>
          </div>

          <div ref={sectionsRefs.Supply_Chain_Finance_Benefit}>
            <h1 className="font-bold xl:text-3xl  lg:text-3xl py-4">
              <span
                style={getHighlightStyle("Supply_Chain_Finance_Benefit")}
                className="py-1 px-1"
              >
                How Can Supply Chain Finance Benefit Your Business?
              </span>
            </h1>
            <div className="space-y-3">
              Supply Chain Finance (SCF) strengthens your supply chain by
              improving cash flow for both buyers and suppliers. It streamlines
              invoice payments through digital platforms, enhances financial
              flexibility, and allows businesses to operate with greater
              confidence and efficiency.
              <div className="pt-2">
                {" "}
                <h1 className="font-bold"> Benefits for Buyers / Importers </h1>
                <ui>
                  <li>
                    Strengthens supplier relationships and ensures reliable
                    delivery{" "}
                  </li>
                  <li>
                    {" "}
                    Enhances balance sheet health by optimizing working capital{" "}
                  </li>
                  <li>
                    Enables bulk purchasing for better pricing and inventory
                    control
                  </li>
                  <li>
                    Supports supplier diversity and resilience across global
                    markets
                  </li>
                  <li>
                    {" "}
                    SCF runs alongside existing banking relationships without
                    disruption{" "}
                  </li>
                </ui>{" "}
              </div>
              <h1 className="font-bold ">
                Benefits for Suppliers / Exporters{" "}
              </h1>
              <ui>
                <li>
                  {" "}
                  Receive early payment without relying on traditional credit
                  lines{" "}
                </li>
                <li>Improve cash flow and reinvest faster in operations </li>
                <li> Reduce financial risk with optional credit protection </li>
                <li>
                  {" "}
                  Access affordable financing based on buyer’s credit profile{" "}
                </li>
                <li> Take on more orders without funding constraints </li>{" "}
              </ui>
            </div>
          </div>

          <div ref={sectionsRefs.How_We_Can_Help}>
            <h1 className="font-bold xl:text-3xl  lg:text-3xl py-4">
              <span
                style={getHighlightStyle("How_We_Can_Help")}
                className="py-1 px-1"
              >
                How We Can Help
              </span>
            </h1>
            <p>
              At EximTradeFinance, we work with decision-makers at over 270
              global banks, funds, and finance providers to deliver tailored
              supply chain finance programs. Our team understands
              industry-specific needs-from commodities to complex equipment-and
              is here to help you find the right funding model to support your
              supply chain strategy.{" "}
            </p>
            <p className="mb-4">
              Whether you're scaling internationally or seeking to stabilize
              supplier partnerships, we simplify the process and guide you
              through the right SCF structure for your business.{" "}
            </p>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="text-sm md:text-sm bg-blue-500 text-white hover:bg-white hover:text-black border hover:border-blue-500   font-inter px-3 py-2 rounded-sm"
            >
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>

      <div className="xl:px-20 xl:mt-14 lg:mt-14 lg:px-20  px-4 py-4">
        <h1
          data-aos="fade-up"
          className="xl:text-5xl lg:text-5xl text-3xl font-urbanist text-center font-semibold"
        >
         FAQ'S
        </h1>
        <div className="xl:pt-14 lg:pt-14 pt-8">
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
                  openItems.includes(index) ? " text-white bg-[#121249] " : " "
                }`}
              >
                <span className="font-medium font-urbanist   xl:text-xl lg:text-xl text-lg">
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
            <Homecontactform />
    </>
  );
}
