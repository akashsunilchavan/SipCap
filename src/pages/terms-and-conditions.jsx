import React from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Head from "next/head";

const TermsAndConditions = () => {
  return (
    <>
      <Head>
            <meta charset="UTF-8" />
            <meta
              name="title"
              content="Terms & Conditions – EXIM Trade Finance Service Policies"
            />
            <meta
              name="description"
              content="Review the comprehensive terms and conditions that govern your use of EXIM Trade Finance services, ensuring compliance and transparency in all transactions."
            />
            <meta
              name="keywords"
              content="terms and conditions, trade finance policies, EXIM Trade Finance legal, service terms "
            />
            <meta name="author" content="Exim Trade Finance" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link rel="canonical" href="https://eximtradefinance.com/terms-and-conditions" />
            <meta name="robots" content="noindex, follow" />
          </Head>
      <Header />
      <div className="max-w-5xl mx-auto xl:py-28 lg:py-28 py-14 px-4 font-inter">
        <h1 className="xl:text-4xl lg:text-4xl text-3xl font-bold text-gray-900 text-center mb-8 pt-10">
          Terms and Conditions
        </h1>
        <p className="text-gray-700 mb-6">
          These Terms and Conditions ("Terms") govern your use of services provided by Exim Trade Finance ("we", "our", "us"), including but not limited to: FastTrack, International Trade Consultancy, Exporting Growth Plan, Export Readiness Evaluation, Target Market Identification, Customs & Compliance Reports, Brexit Consultancy & Audit, Export Strategy Development, Distributor Sourcing, Digital Marketing, Lead Generation, and Training & Events. By accessing or using our services, you agree to be bound by these Terms.
        </p>

        <div className="space-y-6 text-gray-700">
          <div>
            <h2 className="text-xl font-bold text-gray-900">1. Acceptance of Terms</h2>
            <p>By engaging with Exim Trade Finance, you confirm your acceptance of these Terms and our Privacy Policy. If you do not agree, please refrain from using our services.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">2. Service Delivery</h2>
            <p>Exim Trade Finance provides a range of international trade support services aimed at helping businesses expand globally. All services will be delivered based on the terms mutually agreed upon and with the objective of delivering measurable value to your business.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">3. Client Responsibilities</h2>
            <p>Clients are expected to provide timely, accurate, and complete information necessary for service delivery. You remain responsible for compliance with applicable international trade laws and regulations.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">4. Payment Terms</h2>
            <p>All fees must be paid according to the terms outlined in your service agreement.Exim Trade Finance reserves the right to suspend or terminate services in the event of non-payment.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">5. Intellectual Property</h2>
            <p>All materials, reports, and content shared by Exim Trade Finance remain our intellectual property. Clients are granted a limited license to use these materials internally, unless otherwise authorized in writing.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">6. Limitation of Liability</h2>
            <p>Exim Trade Finance shall not be liable for any indirect, incidental, or consequential damages resulting from the use of our services.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">7. Privacy and Data Use</h2>
            <p>We handle personal and business data in accordance with our Privacy Policy, which is accessible on our website.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">8. Amendments</h2>
            <p>These Terms may be updated from time to time. Updates become effective upon being published on our website. Continued use of our services implies acceptance of the revised Terms.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">9. Governing Law</h2>
            <p>These Terms are governed by the applicable laws of the jurisdictions where we operate. Disputes shall be subject to the exclusive jurisdiction of the appropriate courts.</p>
          </div>
          <hr className="border-blue-500 my-6" />

          <div>
            <h2 className="text-xl font-bold text-gray-900">10. Contact Us</h2>
            <p>For questions regarding these Terms, please reach out:</p>
            <div className="mt-4">
              <p><strong>Email:</strong> <a href="mailto:info@eximtradefinance.com" className="text-blue-600">info@eximtradefinance.com</a></p>
              <p><strong>Phone (USA):</strong> <a href="tel:+19295636077" className="text-blue-600">+1 (929) 563-6077</a></p>
              <div className="mt-4">
                <h3 className="text-lg font-bold">Office Address</h3>
                <div className="mt-2">
                  <p><strong> Exim Trade Finance
</strong></p>
                  <p>30 Wall Street, 7–8th Floor, Suite #133</p>
                  <p>New York, NY 10005, USA .</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TermsAndConditions;
