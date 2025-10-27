import React, { useRef, useState, useEffect } from "react";
import Homecontactform from "@/components/Homecontactform";
export default function Purchaseorderfinance() {
  const sectionsRefs = {
    What_Is_Purchase_Order_Finance: useRef(null),
    How_purchase_order_finance_works: useRef(null),
    How_We_Can_Help: useRef(null),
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
      title: "Why Use Purchase Order Finance?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Purchase Order (PO) Finance is a powerful tool for businesses that
            need to fulfill large orders but lack the upfront capital to do so.
            It offers several benefits:
          </p>
          <ul className="pl-5 space-y-2 list-disc">
            <li>
              Unlocks growth potential by allowing you to accept larger orders
              without upfront capital.
            </li>
            <li>
              Preserves internal cash flow for R&D, operations and non-trade
              expenses.
            </li>
            <li>
              Doesn’t require hard collateral, unlike traditional loans tied to
              owned assets.
            </li>
            <li>
              Works alongside invoice finance, creating a flexible and
              sustainable funding structure.
            </li>
            <li>
              Ideal for fast-growing businesses, especially those with limited
              cash on hand.
            </li>
          </ul>
          <p>
            Though PO finance comes at a higher cost, it’s typically
            short-term-ranging from 30 to 90 days, with an average of 45. The
            goal is to repay the financing quickly once the invoice is raised
            and the customer payment is collected.
          </p>
        </div>
      ),
    },
    {
      title: "What Is a Purchase Order?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            A Purchase Order (PO) is a legally binding document issued by a
            buyer to a seller. It confirms a request for goods or services under
            agreed terms such as quantity, price and delivery schedule.
          </p>
          <p>
            The PO serves as the starting point for many trade finance
            transactions. It’s also frequently used as proof of authenticity
            during the invoice verification process, making it a key component
            in supply chain and financial documentation.
          </p>
        </div>
      ),
    },
    {
      title: "Legal and Regulatory Framework",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            In many jurisdictions-especially within the European Union-a
            purchase order plays a role in the verification process for
            electronic invoicing.
          </p>
          <p>
            In public sector procurement, purchase orders often need to be
            disclosed or processed through government-regulated platforms. For
            instance, Italy’s public healthcare system requires electronic
            orders to be submitted via the NSO platform. These orders carry
            legal significance comparable to formal contracts.
          </p>
          <p>
            This regulatory framework ensures transparency, traceability and
            compliance, especially in government-related transactions.
          </p>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="relative w-full overflow-x-hidden font-sans xl:min-h-screen lg:min-h-screen">
        <div
          className="relative xl:h-[90vh] lg:h-[90vh] h-[50vh] bg-fixed bg-cover bg-center"
          style={{
            backgroundImage: `url('Purchase-Order-Finance-Services.jpg')`,
          }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 space-y-6 text-center text-white bg-black/40 xl:space-y-10 lg:space-y-10 ">
            <h1 className="mt-20 text-4xl font-bold md:text-5xl font-urbanist xl:mt-32 lg:mt-32">
              Purchase Order Finance
            </h1>
            <button
                onClick={() => (window.location.href = "/business-application")}
                className="px-4 py-2 text-sm hover:text-black hover:bg-white bg-[#047AF8] text-white rounded-full md:text-xl font-urbanist"
              >
               Apply Now
              </button>
          </div>
        </div>

        <div className="relative z-10 -mt-20">
          <div className="px-2 mx-auto mt-32 space-y-3 text-center max-full xl:px-6 lg:px-6 xl:mt-44 lg:mt-44">
            <h1 className="text-2xl font-semibold xl:text-4xl lg:text-4xl font-urbanist">
              Welcome to EximTradeFinance’s Purchase Order Finance Hub
            </h1>
            <p className="font-inter xl:px-10 lg:px-10">
              Purchase Order (PO) Finance is a funding solution designed for
              trading businesses that act as intermediaries between suppliers
              and end buyers. It provides upfront capital based on confirmed
              purchase orders, helping companies fulfill large orders without
              tying up their own cash.
            </p>
          </div>
        </div>
      </div>
      <div className="items-center px-4 pt-16 xl:px-14 lg:px-14 xl:flex lg:flex">
        <div className="bg-[#01002E] xl:h-[260px] lg:h-[260px] xl:w-[1000px] lg:w-[1000px]  py-6 xl:px-6 lg:px-6 px-2 text-white space-y-4">
          <h1 className="text-2xl font-bold md:text-3xl font-urbanist">
            {" "}
            Why Purchase Order Finance Matters
          </h1>
          <p className="font-inter">
            Purchase order finance gives growing businesses the upfront capital
            to fulfill orders without using equity. It boosts credibility and
            trust with suppliers and customers across the supply chain.
          </p>
          <button
            onClick={() => (window.location.href = "/contact")}
            className="px-3 py-2 text-sm text-black bg-white rounded-full md:text-sm font-inter"
          >
            GET IN TOUCH
          </button>
        </div>
        <div className="xl:w-3/4 lg:w-3/4 ">
          <img src="/Purchase-OrderFinance.jpg" className="xl:h-64 lg:h-64 " />
        </div>
      </div>
      <div className="justify-between px-4 mt-6 space-x-2 xl:flex lg:flex xl:px-10 lg:px-10 xl:space-y-0 lg:space-y-0">
        {/* Left Sidebar */}
        <div className="top-0 h-full px-4 py-4 pt-16 xl:pt-24 lg:pt-24 xl:sticky ">
          <ul className="space-y-2 list-decimal list-inside ">
            {Object.keys(sectionsRefs).map((key, index) => (
              <li
                key={index}
                className={getSidebarItemStyle(key)}
                onClick={() => scrollToSection(sectionsRefs[key])}
              >
                {key.replace(/_/g, " ")}
              </li>
            ))}
          </ul>
        </div>

        <div className="xl:pt-24  lg:pt-24 space-y-4 text-[#0d0d2c] xl:px-6 lg:px-6 py-6 font-urbanist ">
          <div ref={sectionsRefs.What_Is_Purchase_Order_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "What_Is_Purchase_Order_Finance"
                )}
              >
                What Is Purchase Order Finance and How Does It Work?
              </span>
            </h1>
            <div className="space-y-4">
              <p>
                <strong>Purchase Order (PO) Finance</strong> is a short-term
                funding solution
              </p>
              <ul className="ml-6 list-disc">
                <li>A buyer issues a purchase order</li>
                <li>You place a corresponding order with your supplier</li>
                <li>A finance provider pays the supplier on your behalf</li>
                <li>Goods are shipped directly to the buyer</li>
                <li>
                  Once delivered, you raise an invoice and repay the facility
                </li>
              </ul>
            </div>
          </div>

          <div ref={sectionsRefs.How_purchase_order_finance_works}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "How_purchase_order_finance_works"
                )}
              >
                Diagram: How Purchase Order Finance Works
              </span>
            </h1>
            <div className="flex justify-center">
              <img
                src="/purchase_order_finance_works.png"
                className="xl:h-[700px] lg:h-[700px] py-10"
                alt="PO Finance Diagram"
              />
            </div>
          </div>

          <div ref={sectionsRefs.How_We_Can_Help}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span className={getRightHeadingStyle("How_We_Can_Help")}>
                How We Can Help
              </span>
            </h1>
            <p className="mb-4">
              We connect your business with the right funding partners based on
              confirmed purchase orders
            </p>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="px-3 py-2 text-sm text-white bg-blue-500 border rounded-sm hover:bg-white hover:text-black hover:border-blue-500 font-inter"
            >
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 xl:px-20 xl:mt-14 lg:mt-14 lg:px-20">
        <h1 className="text-3xl font-semibold text-center xl:text-5xl lg:text-5xl font-urbanist">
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
