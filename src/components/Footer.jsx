import React from "react";
function Footer() {
  return (
    <footer className="text-black bg-[#F1F0F5] rounded-b-full rounded-l-3xl rounded-r-3xl body-font pt-10 font-inter">
      <div className="container px-4 mx-auto mb-10">
        <div className="xl:flex xl:flex-row xl:justify-evenly lg:flex lg:flex-row lg:justify-evenly">
          <div className="flex flex-row space-x-20">
            <div className="flex flex-col" data-aos="fade-up">
              <h4 className="text-[#113091] xl:text-[24px] lg:text-[24px] font-Schibsted-Grotesk font-semibold mb-2">
                Our Services
              </h4>
              <ul className="text-[16px] space-y-4 flex-grow">
                <li>
                  <a href="trade-finance" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Trade Finance
                  </a>
                </li>

                <li>
                  <a href="invoice-finance" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Invoice Finance
                  </a>
                </li>
                <li>
                  <a
                    href="supply-chain-finance"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Supply Chain Finance
                  </a>
                </li>
                <li>
                  <a
                    href="invoice-finance-factoring"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Invoice Finance Factoring
                  </a>
                </li>

                <li>
                  <a
                    href="purchase-order-finance"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Purchase Order Finance
                  </a>
                </li>
                <li>
                  <a href="receivables-finance" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Receivables Finance
                  </a>
                </li>
                <li>
                  <a href="export-factoring" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Export Factoring
                  </a>
                </li>
              </ul>
            </div>

            <div
              className="flex flex-col mb-4 xl:mb-0 lg:mb-0"
              data-aos="fade-down"
            >
              <h4 className="text-[#113091]  font-Schibsted-Grotesk  xl:text-[24px] lg:text-[24px] font-semibold mb-2 ">
                Company
              </h4>
              <ul className="text-[16px] space-y-4 flex-grow">
                <li>
                  <a href="about-us" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="contact" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Resources
                  </a>
                </li>
                <li>
                  <a href="privacy-policy" className="hover:text-blue-500 font-Schibsted-Grotesk">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="terms-and-conditions"
                    className="hover:text-blue-500 font-Schibsted-Grotesk"
                  >
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="flex flex-col mb-4 xl:mb-0 lg:mb-0"
            data-aos="fade-up"
          >
            <h4 className="text-[#113091] font-Schibsted-Grotesk  xl:text-[24px] lg:text-[24px] font-semibold mb-2 ">
              Head Quarter
            </h4>
            <div className="flex-grow -mt-6 font-Schibsted-Grotesk">
              <br />
              Exim Trade Finance
              <br />
              30 Wall Street, 7-8 Fl Suite #133, <br></br>New York, NY, 10005,
              USA .
              <br />
              <a
                href="mailto:info@eximtradefinance.com"
                className="font-semibold text-blue-500 hover:text-blue-600 font-Schibsted-Grotesk"
              >
                info@eximtradefinance.com
              </a>
              <div className="mt-3 text-slate-700">
                <div className="flex list-none font-Schibsted-Grotesk">
                  <h1 className="font-semibold text-blue-500 font-Schibsted-Grotesk">Tel: </h1>
                  <li> +1 (929) 563-6077 </li>{" "}
                </div>

              
              </div>
            </div>
          </div>

          <div
            data-aos="fade-down"
            className="flex flex-col items-center w-full xl:w-96 lg:w-96 xl:items-start lg:items-start"
          >
            <a
              href="#"
              className="flex items-center justify-center mb-3 ml-16 text-black"
            >
              <img
                src="/SipCap-logo.png"
                alt="EximTradeFinance Logo"
                className="h-14"
              />
            </a>
            <div className="text-black text-[16px] mt-4 font-Schibsted-Grotesk">
              <p>
                We provide flexible trade finance solutions to help businesses
                grow across borders. Our goal is to simplify finance and
                strengthen your cash flow at every stage.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-10 bg-gradient-to-r from-blue-400 to-blue-500">
        <div className="flex flex-wrap items-center justify-between w-full mx-auto py-7 sm:flex-row">
          <p className="text-sm text-black font-inter">
            © 2025. <strong className="text-white">EximTradeFinance</strong> All
            Rights Reserved.
          </p>
          <p className="py-2 space-x-10 xl:py-0 lg:py-0">
            <a
              href="terms-and-conditions"
              className="text-sm text-white hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="terms-and-conditions"
              className="text-sm text-white hover:underline"
            >
              Terms & Conditions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


