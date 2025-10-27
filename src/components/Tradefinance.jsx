import React, { useRef, useState, useEffect } from "react";
import Homecontactform from "@/components/Homecontactform";

export default function Tradefinance() {
  const sectionsRefs = {
    What_Is_Trade_Finance: useRef(null),
    Benefits_of_Trade_Finance: useRef(null),
    Who_Benefits_from_Trade_Finance: useRef(null),
    How_We_Can_Help: useRef(null),
    Want_to_Learn_More_About_Trade_Finance: useRef(null),
  };

  const [activeSection, setActiveSection] = useState(null);
  const [highlightedSection, setHighlightedSection] = useState(null);

  const scrollToSection = (ref) => {
    const headerHeight = document.querySelector("header")?.offsetHeight || 0;
    const offsetTop = ref.current.offsetTop - headerHeight;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute("data-key");
            setActiveSection(key);
            setHighlightedSection(key);
          }
        });
      },
      { threshold: 0.5 }
    );

    Object.entries(sectionsRefs).forEach(([key, ref]) => {
      if (ref.current) {
        ref.current.setAttribute("data-key", key);
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (highlightedSection) {
      const timer = setTimeout(() => {
        setHighlightedSection(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [highlightedSection]);

  const getSidebarItemStyle = (key) => {
    const isActive = activeSection === key;
    const isHighlighted = highlightedSection === key;
    return `transform transition-all duration-300 cursor-pointer font-urbanist px-4 py-2 text-sm ${
      isHighlighted
        ? "scale-125 text-blue-500 font-bold"
        : isActive
        ? "scale-110 text-black font-bold"
        : "text-black scale-100"
    }`;
  };

  const getRightHeadingStyle = (key) => {
    return `transition-colors duration-300 py-0.5 px-2 ${
      highlightedSection === key ? "bg-[yellow]" : ""
    }`;
  };

  const [openItems, setOpenItems] = useState([0]); // First FAQ is open by default
  const itemRefs = useRef([]);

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

  const faqData = [
    {
      title: "What Are the Common Payment Methods in Trade Finance?",
      content: (
        <>
          <div className="text-base font-inter">
            <p>
              {" "}
              Trade finance supports various payment structures to reduce risk
              and improve cash flow in international transactions. The most
              common methods include:
            </p>
            <div className="flex flex-col space-y-2">
              <strong> Cash Advances: </strong>Payment is made to the seller
              before shipment, offering minimal risk to the exporter and
              ensuring upfront capital.
              <strong> Letters of Credit (LCs): </strong>A bank guarantees
              payment to the seller once specific conditions and documentation
              are met, offering strong security for both buyer and seller.
              <strong> Documentary Collection: </strong>The seller’s bank sends
              shipping documents to the buyer’s bank and payment is made upon
              document acceptance, providing a controlled but less secure method
              than LCs.
              <strong> Open Account:</strong> The buyer receives the goods first
              and pays later, typically within 30–90+ days; ideal for trusted
              partners but riskier for exporters, who may need financing to
              cover the payment gap.
            </div>
          </div>
        </>
      ),
    },
    {
      title: "Who Provides Trade and Export Finance?",
      content: (
        <>
          <div className="text-base font-inter">
            <p>
              {" "}
              Trade and export finance can be sourced from a range of financial
              institutions, each offering different structures and levels of
              flexibility depending on your business needs. These providers
              include:{" "}
            </p>
            <div className="flex flex-col space-y-2">
              <strong> Retail and Commercial Banks: </strong> Many banks have
              dedicated trade finance divisions that offer tailored solutions
              such as letters of credit, invoice finance and guarantees. These
              banks vary from small local institutions to global financial
              giants.
              <strong> Alternative Lenders and Non-Bank Funders: </strong>These
              include private investors, fintech platforms and funds that
              operate outside the traditional banking system. Their funding
              often comes from pooled capital, private equity, or public markets
              and they can provide more flexible or faster financing than
              traditional banks.
            </div>
          </div>
        </>
      ),
    },
    {
      title: "What Does Trade Finance Include?",
      content: (
        <>
          <div className="text-base font-inter">
            <h1> What Does Trade Finance Include? </h1>
            <p>
              Trade finance covers a wide range of financial tools designed to
              support international and domestic trade by improving cash flow,
              reducing risk and facilitating smoother transactions. Key
              components include:{" "}
            </p>
            <div className="flex flex-col space-y-2">
              <strong> Letters of Credit (LCs):</strong> Bank-issued guarantees
              that ensure sellers are paid if agreed terms are met
              <strong> Export Factoring:</strong> Advances provided against
              unpaid invoices or receivables
              <strong> Forfaiting:</strong> Buying receivables or trade goods
              from exporters for immediate cash
              <strong> Receivables Finance & Invoice Discounting: </strong>{" "}
              Early payment based on outstanding invoices
              <strong> Lending Facilities:</strong> Short- or long-term loans
              structured for trade activity
              <strong> Supply Chain Finance:</strong> Financing that benefits
              both buyers and suppliers in a trade transaction
              <strong> Bonds and Guarantees: </strong>Financial instruments that
              secure contract performance
              <strong> Export Credits:</strong> Risk-sharing support for lenders
              to finance trade deals
              <strong> Insurance:</strong> Covers delivery, shipping, currency
              risk and payment defaults
              <strong> Foreign Exchange Products:</strong> Tools to manage
              currency exposure in cross-border trades
            </div>
          </div>
        </>
      ),
    },
    {
      title: "What Are the Methods of Payment for Trade Finance?",
      content: (
        <>
          <div className="text-base font-inter">
            <p>
              {" "}
              Trade finance includes several payment methods designed to manage
              risk and ensure smooth transactions between importers and
              exporters. The most common methods are:
            </p>
            <div className="flex flex-col space-y-2">
              <strong> Cash Advances: </strong> The buyer pays the seller
              upfront, before shipment. This provides immediate working capital
              for the exporter and eliminates payment risk-often used for
              smaller orders.
              <strong> Letters of Credit (LCs): </strong> A bank guarantees
              payment to the seller once agreed conditions are met, offering
              strong security for both parties. This is a widely used tool for
              high-value or unfamiliar trade relationships.
              <strong> Documentary Collection: </strong> The seller submits
              shipping documents to their bank, which transfers them to the
              buyer’s bank. Payment is made upon document approval-less secure
              than LCs but commonly used in trusted trade relationships.
              <strong> Open Account: </strong> The buyer receives the goods and
              pays within an agreed period (30–90+ days). While this is
              favorable for the buyer, it carries higher risk for the exporter
              and may require financing to cover the payment gap.
            </div>
          </div>
        </>
      ),
    },
    {
      title: "Who Provides Trade and Export Finance?",
      content: (
        <>
          <div className="text-base font-inter">
            <p>
              Trade and export finance can be accessed through various
              providers, each offering different structures and advantages
              depending on the business size, transaction type and funding
              needs:{" "}
            </p>
            <div className="flex flex-col space-y-2">
              <strong> Retail and Commercial Banks:</strong> Many banks-ranging
              from local institutions to global players-offer trade finance
              services through specialized divisions. These facilities may
              include letters of credit, guarantees and working capital lines
              tailored to trade.
              <strong>
                {" "}
                Alternative Finance Providers and Non-Bank Lenders:{" "}
              </strong>{" "}
              These include fintech platforms, private funds and
              investment-backed lenders. They typically don’t rely on customer
              deposits and source funding from private equity, crowdfunding, or
              capital markets, offering more flexibility and faster
              decision-making.
            </div>
          </div>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="relative w-full overflow-x-hidden font-sans xl:min-h-screen lg:min-h-screen ">
        <div
          className="relative xl:h-[100vh] lg:h-[100vh] h-[40vh] bg-fixed bg-cover bg-center mt-10 xl:mt-0 lg:mt-0"
          style={{ backgroundImage: `url('Trade-Finance-Hub.jpeg')` }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 space-y-4 text-center text-white xl:space-y-10 lg:space-y-10 bg-black/40">
            <h1 className="mt-32 text-2xl font-bold xl:text-4xl lg:text-4xl md:text-5xl font-urbanist">
              Trade Finance Services
            </h1>
            <button
                onClick={() => (window.location.href = "/business-application")}
                className="px-4 py-2 text-sm hover:text-black hover:bg-white bg-[#047AF8] text-white rounded-full md:text-xl font-urbanist"
              >
               Apply Now
              </button>
          </div>
        </div>
        {/* /*this is the wlcome* */}
        <div className="relative z-10 -mt-20">
          <div className="mx-auto mt-32 space-y-3 text-center xl:px-6 lg:px-6 max-full xl:mt-44 lg:mt-44">
            <h1 className="text-2xl font-semibold xl:text-4xl lg:text-4xl font-urbanist">
              {" "}
              Welcome to the Trade Finance Hub{" "}
            </h1>
            <p className="xl:px-10 lg:px-10 font-inter">
              Explore how we can support your business with tailored trade
              finance solutions to boost your international imports and exports.
              Whether you're looking to secure funding or expand your knowledge,
              our hub offers the latest insights, research and resources to help
              you navigate global trade with confidence.{" "}
            </p>
          </div>
        </div>
      </div>
      <div className="items-center px-4 py-16 xl:flex xl:px-14 lg:px-14">
        <div className="bg-[#01002E] xl:h-[250px] lg:h-[250px]  py-6 px-6 text-white space-y-4">
          <h1 className="text-2xl font-bold xl:text-3xl lg:text-3xl font-urbanist">
            {" "}
            Access Trade, <br></br> Receivables and Supply Chain Finance.{" "}
          </h1>
          <p className="font-inter">
            We help businesses secure trade and receivables financing through
            our network of over 270 banks, funds and alternative lenders.{" "}
          </p>
          <button
            onClick={() => (window.location.href = "/contact")}
            className="px-3 py-2 text-sm text-black bg-white rounded-full md:text-sm font-inter"
          >
            GET IN TOUCH
          </button>
        </div>
        <div className="xl:w-1/2 lg:w-1/2 ">
          <img src="/Access_Trade.jpg" className="" />
        </div>
      </div>

      <div className="justify-between px-4 space-x-2 space-y-10 xl:flex lg:flex xl:px-10 lg:px-10 xl:space-y-0 lg:space-y-0">
        <div className="top-0 h-full py-4 xl:px-4 lg:px-4 xl:pt-24 lg:pt-24 xl:sticky xl:w-96 lg:w-96">
          <ul className="space-y-2 list-decimal list-inside">
            {Object.keys(sectionsRefs).map((key, index) => (
              <li
                key={index}
                className="px-4 py-2 text-sm text-blue-500 transition-transform duration-300 transform cursor-pointer font-urbanist hover:translate-x-2"
                onClick={() => scrollToSection(sectionsRefs[key], key)}
              >
                {key.replace(/_/g, " ")}
              </li>
            ))}
          </ul>
        </div>

        <div className="xl:pt-24 lg:pt-24 space-y-4 text-[#0d0d2c] xl:px-6 lg:px-6 xl:py-6 lg:py-6 font-urbanist xl:w-[860px] lg:w-[860px]">
          <div ref={sectionsRefs.What_Is_Trade_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span className={getRightHeadingStyle("What_Is_Trade_Finance")}>
                What Is Trade Finance?
              </span>
            </h1>
            <p>
              Trade finance refers to the financial tools and services that
              support the movement of goods and services in international and
              domestic trade. It provides working capital at different stages of
              a transaction-helping suppliers, buyers and intermediaries manage
              cash flow, reduce risk and complete deals smoothly.
            </p>
            <p>
              Whether you're purchasing raw materials, shipping finished goods,
              or waiting on invoice payments, trade finance bridges the cash
              flow gap and keeps your business moving.
            </p>
            <div>
              <h2 className="font-semibold">Why It Matters </h2>
              <ui className="space-y-2">
                {" "}
                Managing working capital is essential for any business involved
                in trade. Trade finance allows companies to:
                <li>
                  {" "}
                  Unlock funds tied up in purchase orders, stock, or receivables
                </li>
                <li> Offer competitive terms to customers and suppliers</li>
                <li> Shorten payment cycles and maintain liquidity</li>
                <li> Grow without waiting on payments</li>
              </ui>
              <p>
                {" "}
                In essence, it’s a key driver of global commerce. In fact,
                estimates suggest up to 80% of global trade relies on some form
                of trade finance.{" "}
              </p>{" "}
            </div>
            <div className="hidden xl:block lg:block">
              ________________________________________
            </div>{" "}
            <div>
              <h3 className="font-semibold">How Trade Finance Works </h3>
              <ui className="space-y-2">
                {" "}
                A typical trade finance transaction involves:
                <li> A buyer (importer) </li>
                <li> A seller (exporter) </li>
                <li> A finance provider </li>{" "}
              </ui>
              <p>
                Transactions are backed by documents such as contracts,
                invoices, shipping records and insurance. The financier provides
                funding or guarantees payment based on these terms.{" "}
              </p>
            </div>
            <div className="hidden xl:block lg:block">
              ________________________________________
            </div>{" "}
            <div>
              <h3 className="font-semibold">
                Common Trade Finance Instruments{" "}
              </h3>
              <ui className="space-y-2">
                {" "}
                <li>
                  {" "}
                  Purchase Order (PO) Finance – Advance funds based on confirmed
                  orders
                </li>
                <li>
                  {" "}
                  Stock or Inventory Finance – Funding tied to goods in storage
                  or transit
                </li>
                <li>
                  {" "}
                  Structured Commodity Finance – Tailored solutions for
                  commodity traders
                </li>
                <li>
                  {" "}
                  Invoice Finance & Factoring – Advance payment on outstanding
                  receivables
                </li>
                <li>
                  {" "}
                  Supply Chain Finance – Early payment for suppliers using
                  buyer’s credit strength
                </li>
                <li>
                  {" "}
                  Letters of Credit (LCs) – Secure payment between buyer and
                  seller
                </li>
                <li>
                  {" "}
                  Bonds & Guarantees – Support for contract performance and
                  compliance{" "}
                </li>{" "}
              </ui>
              Trade finance can be used for both import and export activities,
              making it a versatile tool for businesses involved in cross-border
              trade.
            </div>
          </div>

          <div ref={sectionsRefs.Benefits_of_Trade_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <spanFrequently
                Asked
                Questions
                className={getRightHeadingStyle("Benefits_of_Trade_Finance")}
              >
                Benefits of Trade Finance for Businesses
              </spanFrequently>
            </h1>
            <p>
              Trade finance plays a critical role in helping companies manage
              cash flow, reduce risk and support growth-especially in global
              markets where payment terms, trust and timing are often
              challenging.{" "}
            </p>{" "}
            <div className="hidden xl:block lg:block">
              ________________________________________
            </div>
            <div className="flex flex-col space-y-3">
              <h1 className="py-2 font-bold">
                {" "}
                Key Advantages of Trade Finance :{" "}
              </h1>
              <strong> Access to Capital Without Added Debt</strong>
              Trade finance unlocks working capital tied up in inventory,
              receivables, or confirmed orders. This gives businesses access to
              funding without taking on traditional loans or overextending their
              credit.
              <strong> Stronger Supplier and Customer Relationships </strong>
              By bridging payment gaps, trade finance allows companies to offer
              better terms to both buyers and suppliers-supporting long-term
              partnerships and a more reliable supply chain.
              <strong> Larger Orders, Better Pricing</strong>
              With improved cash flow, businesses can place larger orders, take
              advantage of bulk discounts and increase efficiency through
              economies of scale.
              <strong> Improved Cash Flow Management</strong>
              Trade finance helps reduce key metrics like Days Payable
              Outstanding (DPO) and Days Sales Outstanding (DSO), supporting
              more stable financial planning and operations.
              <strong> Supports Business Growth</strong>
              Whether you’re scaling operations, fulfilling large contracts, or
              entering new markets, trade finance gives you the flexibility to
              expand without tying up cash
            </div>
          </div>

          <div ref={sectionsRefs.Who_Benefits_from_Trade_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "Who_Benefits_from_Trade_Finance"
                )}
              >
                Who Benefits from Trade Finance?
              </span>
            </h1>
            <div>
              <ui>
                {" "}
                Trade finance is widely used by:
                <ui className="space-y-2">
                  <li className="mt-2">
                    {" "}
                    SMEs looking to scale without access to large credit lines{" "}
                  </li>{" "}
                  <li>
                    {" "}
                    Large corporations managing complex global supply chains{" "}
                  </li>{" "}
                  <li>
                    {" "}
                    Governments and public entities financing infrastructure or
                    development trade{" "}
                  </li>{" "}
                </ui>
              </ui>
              <h1 className="py-2 font-semibold">
                Why It’s Especially Valuable for SME :{" "}
              </h1>
              <ui className="space-y-2">
                Unlike traditional lending, trade finance focuses on the
                strength of the transaction-not just the borrower’s balance
                sheet. This allows smaller businesses to:
                <li>Take on larger orders </li>
                <li> Work with higher-credit buyers </li>
                <li> Grow despite limited financial history or collateral </li>
              </ui>
              <ui className="space-y-2">
                <li className="mt-4 font-medium list-none">
                  {" "}
                  Trade finance structures also come with built-in risk
                  mitigation, helping companies reduce exposure to:
                </li>
                <li> Late payments</li>
                <li> Bad debts</li>
                <li> Inventory pressure</li>{" "}
              </ui>
            </div>
          </div>

          <div ref={sectionsRefs.How_We_Can_Help}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span className={getRightHeadingStyle("How_We_Can_Help")}>
                How We Can Help
              </span>
            </h1>
            <div className="space-y-3">
              <p>
                We connect your business with the right trade finance solutions
                through our network of 300+ global lenders. Our team of industry
                and regional experts helps you navigate complex transactions,
                unlock working capital and scale with confidence.{" "}
              </p>
              <button
                onClick={() => (window.location.href = "/contact")}
                className="px-3 py-2 text-sm text-white bg-blue-500 border rounded-sm md:text-sm hover:bg-white hover:text-black hover:border-blue-500 font-inter"
              >
                GET IN TOUCH
              </button>
            </div>
          </div>

          <div ref={sectionsRefs.Want_to_Learn_More_About_Trade_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "Want_to_Learn_More_About_Trade_Finance"
                )}
              >
                Want to Learn More About Trade Finance?
              </span>
            </h1>
            <p>
              You're in the right place. Explore our curated insights, expert
              articles and in-depth research on trade and export finance. Stay
              up to date with the latest trends in global trade, listen to
              industry-focused podcasts and access thought leadership
              content-all designed to help you navigate the world of
              international commerce with confidence.
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 xl:px-20 lg:px-20 xl:mt-14 lg:mt-14">
        <h1
          data-aos="fade-down"
          className="text-2xl font-semibold text-center xl:text-5xl lg:text-5xl font-urbanist"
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
                  openItems.includes(index) ? " text-white bg-[#121249] " : " "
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
      <Homecontactform />
    </>
  );
}
