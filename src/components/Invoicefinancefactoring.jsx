import React, { useRef, useState, useEffect } from "react";
import Homecontactform from "@/components/Homecontactform";

export default function Invoicefinancefactoring() {
  const sectionsRefs = {
    Invoice_Factoring_Overview: useRef(null),
    How_It_Works: useRef(null),
    Why_Work_With_Us: useRef(null),
    Invoice_Factoring_Finance_Benefit: useRef(null),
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
      title: "What is Invoice Factoring?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Invoice factoring is a financing solution where a business sells its
            unpaid invoices to a third-party funder in exchange for immediate
            cash. The funder then takes responsibility for collecting the
            payments directly from your customers.
          </p>
          <p>
            This can be a powerful tool for improving cash flow, especially for
            businesses with long payment terms or seasonal demand cycles.
          </p>
        </div>
      ),
    },
    {
      title: "How Much Funding Can I Access?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Typically, businesses can receive up to 90–95% of the invoice value
            upfront. The remaining balance, minus any fees, is released once the
            customer settles the invoice.
          </p>
          <p>
            The exact percentage may vary depending on factors like industry,
            invoice size, customer creditworthiness and your provider’s terms.
          </p>
        </div>
      ),
    },
    {
      title: "Will My Customers Know I’m Using Factoring?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            In standard invoice factoring arrangements, your customers are
            notified and make payments directly to the funder. This is known as
            disclosed factoring.
          </p>
          <p>
            However, confidential or non-notification factoring options may be
            available, depending on the funder and your agreement. These allow
            you to retain control over customer communications.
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
          style={{ backgroundImage: `url('Invoice-Factoring.jpg')` }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 space-y-5 text-center text-white bg-black/60 xl:space-y-10 lg:space-y-10 ">
            <h1 className="mt-20 text-3xl font-bold md:text-5xl font-urbanist xl:mt-32 lg:mt-32">
              What is Invoice Factoring?
            </h1>
             <button
                onClick={() => (window.location.href = "/business-application")}
                className="px-4 py-2 text-sm hover:text-black hover:bg-white bg-[#047AF8] text-white rounded-full md:text-xl font-urbanist"
              >
               Apply Now
              </button>
          </div>
        </div>

        {/* Static Content */}
        <div className="relative z-10 -mt-20">
          <div className="mx-auto mt-32 space-y-3 text-center max-full xl:px-6 xl:mt-44 lg:mt-44">
            <h1 className="text-2xl font-semibold xl:text-4xl lg:text-4xl font-urbanist">
              {" "}
              Welcome to our EximTrade Invoice factoring Finance{" "}
            </h1>
            <p className="px-3 font-inter xl:px-10 lg:px-10">
              At EximTradeFinance, we work directly with retailers and their
              suppliers to create financing solutions that benefit both sides of
              the transaction. Our Supply Chain Finance programs improve cash
              flow across the value chain-supporting smoother operations, faster
              production and stronger relationships
            </p>
          </div>
        </div>
      </div>
      <div className="items-center px-4 py-16 xl:px-14 lg:px-14 xl:flex lg:flex">
        <div className="bg-[#01002E] xl:h-[260px] lg:h-[260px] xl:w-[1000px] lg:w-[1000px]  py-6 px-6 text-white space-y-4">
          <h1 className="text-2xl font-bold xl:text-3xl lg:text-3xl font-urbanist">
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
            onClick={() => (window.location.href = "/contact")}
            className="px-3 py-2 text-sm text-black bg-white rounded-full md:text-sm font-inter"
          >
            GET IN TOUCH
          </button>
        </div>
        <div className="xl:w-3/4 lg:w-3/4 ">
          <img
            src="/invoice-finance-factoring.jpg"
            className="xl:h-64 lg:h-64 "
          />
        </div>
      </div>

      <div className="justify-between px-4 space-x-2 xl:flex lg:flex xl:px-10 lg:px-10 xl:space-y-0 lg:space-y-0">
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

        <div className="xl:pt-24 lg:pt-24 space-y-4 text-[#0d0d2c] xl:px-6 lg:px-6 py-6 font-urbanist xl:w-[860px] lg:w-[860px]">
          <div ref={sectionsRefs.Invoice_Factoring_Overview}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle("Invoice_Factoring_Overview")}
              >
                Invoice Factoring – Overview
              </span>
            </h1>
            <div className="space-y-4">
              <p>
                {" "}
                Invoice factoring is a financing solution where a business sells
                its unpaid invoices to a finance provider (the factor) in
                exchange for early payment. It is especially useful for
                businesses with limited credit control functions, as the factor
                often manages customer collections and account ledgers.
              </p>
              <p>
                {" "}
                Once an invoice is issued-with payment terms typically ranging
                from 30 to 120 days-the factor assesses the creditworthiness of
                the buyer and advances a percentage of the invoice value, often
                around 80%, usually within 24 hours. The factoring company then
                handles debt collection, deducts its fees and transfers the
                remaining balance to the business when the customer pays.
              </p>
            </div>
          </div>

          <div ref={sectionsRefs.How_It_Works}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <spanFrequently
                Asked
                Questions
                className={getRightHeadingStyle("How_It_Works")}
              >
                How It Works
              </spanFrequently>
            </h1>
            <div>
              <ui>
                <li>
                  {" "}
                  Your business raises and sends an invoice to the customer and
                  the factor.
                </li>
                <li>
                  {" "}
                  The factor advances a percentage of the invoice value to your
                  business.
                </li>
                <li>
                  {" "}
                  The factor collects payment directly from your customer.
                </li>
                <li>
                  {" "}
                  Once paid, the factor deducts its fees and sends you the
                  remaining funds
                </li>
                <li> Confirming</li>
              </ui>
            </div>
          </div>
          <div ref={sectionsRefs.Why_Work_With_Us} className="">
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span className={getRightHeadingStyle("Why_Work_With_Us")}>
                Why Work With Us
              </span>
            </h1>
            <div className="flex justify-center ">
              <p>
                At EximTradeFinance, we are fully independent and not tied to
                any single lender. We help you find the most suitable factoring
                partner based on your industry, business size and growth
                needs-ensuring you receive fast, flexible funding that works for
                you.
              </p>
            </div>
          </div>

          <div ref={sectionsRefs.Invoice_Factoring_Finance_Benefit}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "Invoice_Factoring_Finance_Benefit"
                )}
              >
                Benefits of Invoice Factoring
              </span>
            </h1>
            <div className="space-y-3">
              <p>
                {" "}
                <strong> Improved Cash Flow: </strong>Receive payment quickly
                after issuing invoices, giving your business access to working
                capital without waiting for customer payments.{" "}
              </p>
              <p>
                {" "}
                <strong> Outsourced Collections: </strong> The funder handles
                customer follow-ups and credit control, reducing the burden of
                chasing overdue payments.
              </p>
              <p>
                {" "}
                <strong> Stronger Financial Stability: </strong> With faster
                payments and predictable cash flow, you can plan ahead, invest
                in growth and operate with greater confidence.
              </p>
              <p>
                {" "}
                <strong> Operational Support: </strong> Factoring providers may
                help manage your sales ledger, offering added efficiency and
                freeing up internal resources
              </p>
            </div>
          </div>

          <div ref={sectionsRefs.How_We_Can_Help}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span className={getRightHeadingStyle("How_We_Can_Help")}>
                How We Can Help
              </span>
            </h1>
            <p className="mb-4">
              We connect your business with the right funding partners to unlock
              cash tied up in unpaid invoices. Whether you need factoring or
              invoice discounting, we tailor solutions to improve your cash flow
              and support growth.
            </p>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="px-3 py-2 text-sm text-white bg-blue-500 border rounded-sm md:text-sm hover:bg-white hover:text-black hover:border-blue-500 font-inter"
            >
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 xl:px-20 xl:mt-14 lg:mt-14 lg:px-20">
        <h1
          data-aos="fade-up"
          className="text-3xl font-semibold text-center xl:text-5xl lg:text-5xl font-urbanist"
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
