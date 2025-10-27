import React, { useRef, useState, useEffect } from "react";
import Homecontactform from "@/components/Homecontactform";
export default function Invoicefinance() {
  const sectionsRefs = {
    What_Is_Invoice_Finance: useRef(null),
    Invoice_Finance_Benefit: useRef(null),
    How_invoice_finance_works: useRef(null),
    How_We_Can_Help: useRef(null),
    Want_to_Learn_More_About_Invoice_Finance: useRef(null),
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

  // useEffect(() => {
  //   if (highlightedSection) {
  //     const timer = setTimeout(() => {
  //       setHighightedSection(null);
  //     }, 2000);
  //     return () => clearTimeout(timer);
  //   }
  // }, [highlightedSection]);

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
      title:
        "What’s the Difference Between Invoice Factoring and Invoice Discounting?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Both are forms of invoice finance, but they differ in control and
            visibility.
          </p>
          <div className="flex flex-col space-y-2">
            <strong>Factoring:</strong>
            <p>
              Involves selling invoices to a third party who manages your sales
              ledger and collects payments. Customers are usually aware. Up to
              90% is paid upfront, with faster access to cash and optional
              confidential options.
            </p>
            <strong>Invoice Discounting:</strong>
            <p>
              You retain control of your ledger and collections. Funds are drawn
              against a bulk invoice total, typically with monthly
              reconciliations. It’s usually confidential and has lower fees but
              requires strong internal credit controls.
            </p>
          </div>
          <p>
            <strong>Key Difference:</strong> Factoring includes credit control
            and collections by the funder; discounting leaves these
            responsibilities with the business.
          </p>
        </div>
      ),
    },
    {
      title: "What Is Factoring?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Factoring is a financial solution where a business sells its
            receivables to a finance provider (factor) in exchange for immediate
            cash. The factor typically handles payment collection from
            customers, easing administrative burden and improving cash flow.
          </p>
          <p>Factoring can be structured in various ways:</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>
              <strong>Whole-turnover factoring:</strong> Covers all receivables.
            </li>
            <li>
              <strong>Selective factoring:</strong> Applies to specific
              invoices.
            </li>
            <li>
              <strong>With or without recourse:</strong> Determines whether the
              seller retains risk of non-payment.
            </li>
            <li>
              <strong>Disclosed or confidential:</strong> Based on whether the
              buyer is informed.
            </li>
          </ul>
          <p>
            While most factoring is domestic, international factoring involves a
            two-factor system (buyer’s and seller’s countries), often following
            FCI’s GRIF rules for secure cross-border transactions.
          </p>
        </div>
      ),
    },
    {
      title: "What Is Invoice Discounting?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            {" "}
            Invoice discounting is a financing method that allows businesses to
            unlock cash from unpaid invoices without handing over control of
            their sales ledger or collections. It focuses on improving cash flow
            by shortening the cash conversion cycle, while the business retains
            responsibility for managing customer payments.
          </p>
          <p>
            {" "}
            This facility can be confidential (the customer isn't notified) or
            disclosed, depending on the lender’s requirements. Most arrangements
            are without recourse, meaning the financier assumes the credit
            risk-except in cases like product disputes.
          </p>
          <p>
            {" "}
            Invoice discounting is ideal for businesses that want to keep
            control over their customer relationships while still gaining access
            to early payments against their receivables.
          </p>
        </div>
      ),
    },
    {
      title:
        "How Do Interest Rates Work in Invoice Finance and How Much Can Be Advanced?",
      content: (
        <div className="text-base font-inter">
          <p>
            {" "}
            Invoice finance provides businesses with early access to funds tied
            up in unpaid invoices-typically advancing <strong>
              up to 90%
            </strong>{" "}
            of the invoice value upfront. This eliminates the need to wait 30–90
            days for customer payment and helps smooth out cash flow.
            <p className="mt-4">
              {" "}
              The <strong>cost of the</strong> service usually includes an
              interest rate and a management fee. Interest is often linked to
              standard base rates (like LIBOR or its alternatives) and varies
              based on the size and risk profile of the facility.
            </p>
            <p className="mt-4">
              Once your customer pays the invoice in full, the remaining
              balance-minus fees-is released to your business. Importantly,
              invoice finance can often be used alongside existing funding
              arrangements, such as overdrafts or term loans.{" "}
            </p>
            <p className="mt-4">
              {" "}
              Before setting up a facility, lenders typically review your
              company’s financials, assess your customers' creditworthiness and
              consider any legal or security constraints.
            </p>
          </p>
        </div>
      ),
    },
    {
      title: "What Is the Cost of an Invoice Finance Facility?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Beyond interest, various fees can affect the total cost of invoice
            finance:
          </p>
          <ul className="space-y-1 list-disc list-inside">
            <li>
              <strong>Discount Rate:</strong> Interest on advanced funds.
            </li>
            <li>
              <strong>Service/Management Fees:</strong> Ongoing, sometimes based
              on turnover.
            </li>
            <li>
              <strong>Audit Fees:</strong> For financial reviews or compliance
              checks.
            </li>
            <li>
              <strong>Re-Factoring Charges:</strong> Applied when customers pay
              late.
            </li>
            <li>
              <strong>Transaction Fees:</strong> Per-invoice or usage-based
              charges.
            </li>
            <li>
              <strong>Exit/Notice Period Costs:</strong> For terminating the
              agreement.
            </li>
            <li>
              <strong>Annual Maintenance Fees:</strong> Yearly servicing costs.
            </li>
            <li>
              <strong>Trust Account Fees:</strong> Secure fund management
              charges.
            </li>
            <li>
              <strong>Optional Services:</strong> Such as credit protection or
              bad debt cover.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "What Is Needed for Invoice Finance?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>There are three main parties involved:</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>
              <strong>The funder:</strong> Advances money against the
              receivable.
            </li>
            <li>
              <strong>The business (seller):</strong> Issues the invoice for
              goods or services.
            </li>
            <li>
              <strong>The debtor (buyer):</strong> Responsible for paying the
              invoice.
            </li>
          </ul>
          <p>
            The invoice acts as a financial asset. A percentage (often up to
            90%) is advanced against its value, offering immediate liquidity.
          </p>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="relative w-full overflow-x-hidden font-sans xl:min-h-screen lg:min-h-screen">
        <div
          className="relative xl:h-[90vh] lg:h-[90vh] h-[40vh] bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url('Invoice-Finance-Services.jpg')` }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 space-y-2 text-center text-white bg-black/40 xl:space-y-10 lg:space-y-10">
            <h1 className="mt-10 text-2xl font-bold md:text-5xl font-urbanist xl:mt-32 lg:mt-32">
              {" "}
              Invoice Finance Services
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
          <div className="mx-auto mt-32 space-y-3 text-center max-full xl:px-6 xl:mt-44 lg:mt-44">
            <h1 className="text-2xl font-semibold xl:text-4xl lg:text-4xl font-urbanist">
              {" "}
              Welcome to Our Invoice Finance Hub{" "}
            </h1>
            <p className="px-2 font-inter xl:px-10 lg:px-10">
              Discover how EximTradeFinance can help you unlock working capital
              from both domestic and international invoices-whether you need
              recourse or non-recourse options. Explore the key types of invoice
              finance, including factoring and discounting and access expert
              insights, guides and resources to support your business cash
              flow.{" "}
            </p>
          </div>
        </div>
      </div>
      <div className="items-center px-4 py-10 xl:px-14 lg:px-14 xl:flex lg:flex xl:py-16 lg:py-16">
        <div className="bg-[#01002E] xl:h-[250px] lg:h-[250px]  py-6 px-6 text-white space-y-4">
          <h1 className="text-2xl font-bold xl:text-3xl lg:text-3xl font-urbanist">
            {" "}
            Access Invoice, <br></br> Receivables and Supply Chain Finance.{" "}
          </h1>
          <p className="font-inter">
            We help businesses secure trade and receivables financing through
            our network of over 270 banks, funds and alternative lenders.{" "}
          </p>
          <button  onClick={() => (window.location.href = "/contact")} className="px-3 py-2 text-sm text-black bg-white rounded-full md:text-sm font-inter">
            GET IN TOUCH
          </button>
        </div>
        <div className="xl:w-2/3 lg:w-2/3">
          <img
            src="/invoice-and-online-digital-statements.jpg"
            className="h-64 "
          />
        </div>
      </div>

      <div className="justify-between px-4 space-x-2 xl:flex lg:flex xl:px-10 lg:px-10 xl:space-y-0 lg:space-y-0">
        <div className="top-0 h-full px-4 py-4 pt-16 xl:pt-24 lg:pt-24 xl:sticky xl:w-96 lg:w-96">
          <ul className="space-y-2 list-decimal list-inside">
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
        <div className="xl:pt-24 lg:pt-24 space-y-4 text-[#0d0d2c] xl:px-6 lg:px-6 px-2 py-6 font-urbanist xl:w-[860px] lg:w-[860px]">
          <div ref={sectionsRefs.What_Is_Invoice_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={`px-1 py-1 ${getRightHeadingStyle("What_Is_Invoice_Finance")}`}
              >
                What Is Invoice Finance?
              </span>
            </h1>
            <p>
              Invoice finance lets businesses unlock cash from unpaid invoices
              before customers pay. It boosts cash flow and is offered by banks
              or finance providers, typically through factoring or invoice
              discounting.
            </p>
          </div>

          <div ref={sectionsRefs.Invoice_Finance_Benefit}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={`px-1 py-1 ${getRightHeadingStyle("Invoice_Finance_Benefit")}`}
              >
                How Can Invoice Finance Benefit My Business?
              </span>
            </h1>
            <p>
              Invoice finance can help your business by improving cash flow, reducing
              administrative burden and financial risk. In many cases, the
              finance provider can manage your sales ledger and collections,
              giving you more time to focus on operations. They also perform
              credit checks on your customers, helping to reduce the risk of
              non-payment.{" "}
            </p>
            <div className="hidden xl:block lg:block">
              ________________________________________
            </div>
            <p>
              With confidential invoice discounting, your customers remain
              unaware you're using external finance, preserving your business
              reputation. Most importantly, invoice finance enables you to
              fulfill larger orders on time-strengthening customer relationships
              and supporting steady growth without cash flow disruptions.
            </p>
          </div>

          <div ref={sectionsRefs.How_invoice_finance_works}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={`px-1 py-1 ${getRightHeadingStyle("How_invoice_finance_works")}`}
              >
                Diagram: How invoice finance (receivables purchase) works
              </span>
            </h1>
          </div>

          <div ref={sectionsRefs.How_We_Can_Help}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={`px-1 py-1 ${getRightHeadingStyle("How_We_Can_Help")}`}
              >
                How We Can Help
              </span>
            </h1>
            <p>
              We offer tailored invoice finance solutions-designed to support both domestic operations and
              international trade.
            </p>
            <p>
              {" "}
              Our product experts bring deep knowledge across sectors, from
              raw materials to finished goods. We understand that every
              business has unique financing needs and we’re here to help you
              identify the right solution-no matter how complex your trade
              cycle may be.
            </p>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="px-3 py-2 text-sm text-white bg-blue-500 border rounded-sm md:text-sm hover:bg-white hover:text-black hover:border-blue-500 font-inter"
            >
              GET IN TOUCH
            </button>
          </div>

          <div ref={sectionsRefs.Want_to_Learn_More_About_Invoice_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={`px-1 py-1 ${getRightHeadingStyle("Want_to_Learn_More_About_Invoice_Finance")}`}
              >
                Want to Learn More About Invoice Finance
              </span>
            </h1>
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
