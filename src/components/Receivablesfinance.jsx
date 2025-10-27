import React, { useRef, useState, useEffect } from "react";
import Homecontactform from "@/components/Homecontactform";
export default function Receivablesfinance() {
  const sectionsRefs = {
    What_Is_Receivables_Finance: useRef(null),
    How_Do_Receivables_Arise: useRef(null),
    How_receivables_finance_finance_works: useRef(null),
    The_Quality_of_the_Receivable_Matters: useRef(null),
    How_Can_Receivables_Be_Financed: useRef(null),
    Key_Benefits_of_Receivables_Finance: useRef(null),
    How_We_Can_Help: useRef(null),
    Learn_more_about_receivables_finance: useRef(null),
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
      title:
        "What’s the Difference Between Invoice Discounting and Invoice Factoring?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Both are types of invoice finance, but they differ in control and
            visibility:
          </p>
          <ul className="pl-5 space-y-2 list-disc">
            <li>
              <strong>Factoring</strong> involves selling your invoices to a
              finance provider who manages your customer collections and often
              takes over your sales ledger. The customer is usually aware of the
              arrangement and businesses can typically receive up to 90% of the
              invoice value upfront.
            </li>
            <li>
              <strong>Invoice Discounting</strong>, on the other hand, allows
              your business to retain control of collections. It's often done
              confidentially, so customers may not know a finance provider is
              involved. Funds are advanced against a bulk value of invoices,
              with regular reconciliations. It’s ideal for companies with solid
              internal credit control systems.
            </li>
          </ul>
          <p>
            The main distinction lies in who manages customer payments-
            <strong>the funder</strong> (factoring) or{" "}
            <strong>your business</strong> (discounting).
          </p>
        </div>
      ),
    },
    {
      title: "What is Factoring?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Factoring is a financial service that allows businesses to access
            immediate working capital by selling their receivables to a finance
            provider (the factor). Alongside funding, the factor often manages
            credit control and collections, saving time and reducing risk.
          </p>
          <p>There are different types of factoring:</p>
          <ul className="pl-5 space-y-2 list-disc">
            <li>
              <strong>Full-turnover factoring</strong>: All receivables are
              sold.
            </li>
            <li>
              <strong>Selective factoring</strong>: Only chosen invoices are
              financed.
            </li>
            <li>
              <strong>With or without recourse</strong>: The funder may or may
              not assume the risk of customer non-payment.
            </li>
          </ul>
          <p>
            Factoring is commonly used for domestic invoices but can also be
            structured for international trade through a two-factor system-one
            in the seller’s country and one in the buyer’s-ensuring secure,
            cross-border transactions.
          </p>
        </div>
      ),
    },
    {
      title: "What is Invoice Discounting?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Invoice discounting enables a business to borrow against its
            outstanding invoices while keeping control over customer
            relationships and collections. It is mainly used to improve
            short-term cash flow by reducing the time between issuing an invoice
            and receiving payment.
          </p>
          <p>Depending on the setup, it can be:</p>
          <ul className="pl-5 space-y-2 list-disc">
            <li>Disclosed or confidential</li>
            <li>With or without recourse</li>
            <li>Selective or full ledger</li>
          </ul>
          <p>
            Discounting works best for businesses with strong accounting
            practices and reliable customers. In most cases, the finance
            provider does not interact directly with your clients, offering a
            discreet way to manage cash flow while maintaining your brand
            reputation.
          </p>
        </div>
      ),
    },
    {
      title:
        "How Do Interest Rates Work in Invoice Finance and How Much Can Be Advanced?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            Invoice finance provides early access to cash by advancing funds
            against unpaid invoices-typically up to 90% of the invoice value.
            Instead of waiting 30 to 90 days for customer payment, businesses
            receive immediate working capital. The remaining balance is paid
            once the customer settles the invoice, minus any agreed fees.
          </p>
          <p>The cost of invoice finance generally includes:</p>
          <ul className="pl-5 space-y-2 list-disc">
            <li>
              Interest charges, often tied to a base rate (e.g., central bank or
              market rate)
            </li>
            <li>
              A management or service fee, based on invoice volume or facility
              usage
            </li>
          </ul>
          <p>
            Before approval, the lender usually assesses the business’s
            financial health, reviews existing debts and may conduct a customer
            credit audit. Importantly, invoice finance can complement existing
            facilities like loans or overdrafts.
          </p>
        </div>
      ),
    },
    {
      title: "What Are the Costs Involved in Invoice Finance?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>
            When reviewing a financing agreement, businesses should consider the
            full range of potential costs, including:
          </p>
          <ul className="pl-5 space-y-2 list-disc">
            <li>Discount or interest rates</li>
            <li>Management/service fees</li>
            <li>Transaction fees</li>
            <li>Audit and monitoring charges</li>
            <li>Early termination or notice period fees</li>
            <li>Annual account maintenance fees</li>
            <li>Charges for trust accounts or credit protection services</li>
            <li>Additional fees for non-payment risk (re-factoring)</li>
          </ul>
          <p>
            Each finance provider structures fees differently, so it’s essential
            to evaluate the full cost breakdown outlined in the offer letter.
          </p>
        </div>
      ),
    },
    {
      title: "What Is Required for Invoice Finance?",
      content: (
        <div className="space-y-3 text-base font-inter">
          <p>Invoice finance typically involves three key parties:</p>
          <ol className="pl-5 space-y-2 list-decimal">
            <li>The business issuing the invoice</li>
            <li>The debtor (your customer) responsible for payment</li>
            <li>The financier providing the advance</li>
          </ol>
          <p>
            The business sells a product or service, issues an invoice and
            receives a portion of that invoice’s value upfront-turning the
            receivable into cash. The receivable itself acts as an asset that
            gives the business the right to collect payment and the funder uses
            that asset as the basis for advancing funds.
          </p>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="relative w-full min-h-screen overflow-x-hidden font-sans">
        <div
          className="relative xl:h-[90vh] lg:h-[90vh] h-[55vh] bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url('about_1.jpg')` }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 space-y-10 text-center text-white bg-black/50 ">
            <h1 className="mt-32 text-4xl font-bold md:text-5xl font-urbanist">
              Receivables Finance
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
          <div className="mx-auto mt-32 space-y-3 text-center max-full xl:px-6 lg:px-6 xl:mt-44 lg:mt-44">
            <h1 className="text-2xl font-semibold xl:text-4xl lg:text-4xl font-urbanist">
              {" "}
              Welcome to EximTradeFinance’s Receivables Finance Hub
            </h1>
            <p className="px-2 font-inter xl:px-10 lg:px-10">
              We help businesses unlock working capital by turning unpaid
              customer invoices into immediate cash-through both recourse and
              non-recourse receivables financing options. Whether you're
              exploring factoring, invoice discounting, or want to understand
              how receivables finance fits into your broader trade strategy,
              this hub offers practical insights, tools and resources to support
              your growth.
            </p>
          </div>
        </div>
      </div>
      <div className="items-center px-2 py-16 xl:px-14 lg:px-14 xl:flex lg:flex">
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
          <button  onClick={() => (window.location.href = "/contact")} className="px-3 py-2 text-sm text-black bg-white rounded-full md:text-sm font-inter">
            GET IN TOUCH
          </button>
        </div>
        <div className="xl:w-3/4 lg:w-3/4 ">
          <img
            src="/receivables-finance.jpg"
            className=" xl:h-64 xl:w-[600px]  lg:h-64  lg:w-[600px]"
          />
        </div>
      </div>

      <div className="justify-between px-4 space-x-2 xl:flex lg:flex xl:px-10 lg:px-10 xl:space-y-0 lg:space-y-0 ">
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

        <div className="xl:pt-24 lg:pt-24 space-y-4 text-[#0d0d2c] xl:px-6 lg:px-6 xl:py-6 lg:py-6 font-urbanist xl:w-[860px] lg:w-[860px]">
          <div ref={sectionsRefs.What_Is_Receivables_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle("What_Is_Receivables_Finance")}
              >
                What Is Receivables Finance?
              </span>
            </h1>
            <div className="space-y-4">
              <p>
                Receivables finance allows a business to access funds tied up in
                customer invoices. When a company sells goods or services on
                credit, the amount due becomes a receivable-an asset on the
                seller’s books and a liability for the buyer. Rather than
                waiting 30, 60, or 90 days for payment, the seller can receive
                early funds from a financier.
              </p>
              <p>
                This accelerates cash flow, reduces the need for working capital
                and improves operational efficiency. Key metrics involved
                include:
              </p>
              <p>
                <strong> DSO (Days Sales Outstanding):</strong> How quickly the
                seller turns receivables into cash.{" "}
              </p>
              <p>
                <strong> DPO (Days Payable Outstanding): </strong>How long the
                buyer can delay payment without penalty.{" "}
              </p>
            </div>
          </div>

          <div ref={sectionsRefs.How_Do_Receivables_Arise}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <spanFrequently
                Asked
                Questions
                className={getRightHeadingStyle("How_Do_Receivables_Arise")}
              >
                How Do Receivables Arise?
              </spanFrequently>
            </h1>
            <div className="space-y-4">
              <p className="pt-2">
                Receivables are created every time a business sells a product or
                service on credit. In a typical supply chain, raw materials may
                pass through multiple hands-each sale generating a receivable.
                These receivables can be financed at any stage, offering
                liquidity for both upstream and downstream partners.
              </p>
              <p>
                This is why{" "}
                <strong>
                  {" "}
                  receivables finance is central to many trade finance
                  strategies{" "}
                </strong>
                - enabling businesses to fund production, manage cash flow and
                support growth at every link in the value chain.
              </p>
            </div>
          </div>

          <div
            ref={sectionsRefs.How_receivables_finance_finance_works}
            className=""
          >
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl ">
              <span
                className={getRightHeadingStyle(
                  "How_receivables_finance_finance_works"
                )}
              >
                Diagram: How Receivables finance works
              </span>
            </h1>
            <div className="flex justify-center ">
              <img
                src="/How-receivables-finance-finance-works.png"
                className=""
              />
            </div>
          </div>

          <div ref={sectionsRefs.The_Quality_of_the_Receivable_Matters}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "The_Quality_of_the_Receivable_Matters"
                )}
              >
                The Quality of the Receivable Matters
              </span>
            </h1>
            <div className="space-y-3">
              <p>
                The strength and reliability of a receivable plays a critical
                role in determining how-and whether-it can be financed. Finance
                providers often seek credit enhancements such as buyer
                guarantees, credit insurance, or irrevocable payment commitments
                like promissory notes or payment undertakings. These reduce the
                risk of non-payment and improve the attractiveness of the
                receivable as a financial asset.{" "}
              </p>
              <p>
                Receivables backed by clear payment obligations are more
                valuable and easier to fund. The closer a receivable is to being
                an unconditional promise to pay, the more financing options
                become available. In contrast, if a seller still has performance
                obligations to fulfill, some funders may hesitate to extend
                financing or may price in more risk.{" "}
              </p>
              <p>
                {" "}
                <strong> Timing also matters: </strong>receivables with shorter
                maturity periods-like 30 days-are typically more favorable for
                funding compared to those tied to long production or shipping
                cycles.{" "}
              </p>
            </div>
          </div>

          <div ref={sectionsRefs.How_Can_Receivables_Be_Financed}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "How_Can_Receivables_Be_Financed"
                )}
              >
                How Can Receivables Be Financed?
              </span>
            </h1>
            <p className="mb-4">
              Once a receivable becomes an unconditional obligation of the
              buyer, it can be financed based on the buyer’s credit risk. The
              method of financing-such as factoring, discounting, or
              securitization-depends on the structure of the transaction and the
              level of risk the finance provider is willing to take. The better
              the quality and clarity of the receivable, the easier and more
              cost-effective it is to secure financing.
            </p>
          </div>

          <div ref={sectionsRefs.Key_Benefits_of_Receivables_Finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "Key_Benefits_of_Receivables_Finance"
                )}
              >
                Key Benefits of Receivables Finance
              </span>
            </h1>
            <div className="space-y-2">
              <p>
                {" "}
                <strong> Improved Cash Flow: </strong>Get paid faster without
                waiting for customer payments.
              </p>
              <p>
                {" "}
                <strong> Outsourced Credit Management:</strong> Some providers
                handle your sales ledger and collections.
              </p>
              <p>
                {" "}
                <strong>Risk Mitigation: </strong>Funders often conduct due
                diligence on your customers and may offer credit protection.
              </p>
              <p>
                {" "}
                <strong>Confidentiality Options: </strong>Solutions like
                confidential discounting keep financing arrangements private.
              </p>
              <p>
                {" "}
                <strong>Supports Growth: </strong>Free up working capital to
                fulfill larger orders and expand operations.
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
              At EximTradeFinance, we partner with a network of over 270 global
              funders-including banks, lenders and alternative finance
              providers-to connect your business with tailored receivables
              finance solutions. Whether you're selling to local or
              international clients, our experts work with you to build
              flexible, scalable funding strategies.
            </p>
            <p className="mb-2">
              {" "}
              From manufacturing to media, our sector-specific specialists help
              you navigate complex financing needs and unlock capital from
              outstanding invoices.{" "}
            </p>

            <button
              onClick={() => (window.location.href = "/contact")}
              className="px-3 py-2 text-sm text-white bg-blue-500 border rounded-sm md:text-sm hover:bg-white hover:text-black hover:border-blue-500 font-inter"
            >
              GET IN TOUCH
            </button>
          </div>

          <div ref={sectionsRefs.Learn_more_about_receivables_finance}>
            <h1 className="py-4 font-bold xl:text-3xl lg:text-3xl">
              <span
                className={getRightHeadingStyle(
                  "Learn_more_about_receivables_finance"
                )}
              >
                Want to learn more about receivables finance?
              </span>
            </h1>
            <p className="mb-4">
              Explore our in-depth articles, expert interviews and real-world
              insights into receivables finance. Whether you're new to the
              concept or ready to expand your trade lines, our resources will
              guide you through the latest trends, tools and best practices.
            </p>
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
