import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Head from "next/head";

const PrivacyPolicy = () => {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Privacy Policy – EXIM Trade Finance Data Protection Practices"
        />
        <meta
          name="description"
          content="Learn how EXIM Trade Finance protects your privacy, handles personal data securely, and complies with global data protection regulations including GDPR."
        />
        <meta
          name="keywords"
          content="privacy policy, data protection, GDPR compliance, EXIM Trade Finance privacy, personal data security
"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/privacy-policy" />
        <meta name="robots" content="noindex, follow" />
      </Head>
      <Header />
      <div className="max-w-5xl p-6 mx-auto mt-16 xl:mt-32 lg:mt-32 font-inter">
        <h1 className="mb-4 text-2xl font-bold">Privacy Policy - Exim Trade Finance</h1>
        <p className="mb-4">
          At Exim Trade Finance, we prioritize your privacy and the protection of your personal data. If you have any questions regarding this Privacy Policy, please reach out to us at{" "}
          <a href="mailto:info@eximtradefinance.com" className="text-blue-600 underline">info@eximtradefinance.com</a>.
        </p>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Data Usage</h2>
        <p className="mb-4">
          We are committed to maintaining the confidentiality of your personal information. Exim Trade Finance does not sell or share any personal data collected through our website with third parties, except for the purpose of website analytics and reporting, where data is aggregated and anonymized.
        </p>
        <p className="mb-4">
          Some of our website usage data may be shared with third-party services, such as Google Analytics, to help us analyze website traffic and improve user experience.
        </p>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Links to Other Websites</h2>
        <p className="mb-4">
          Occasionally, we may provide links to external websites. Once you leave our site by clicking on a third-party link, we are not responsible for the privacy practices or content of those websites. We encourage you to read the privacy policies of any site you visit externally.
        </p>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Cookies</h2>
        <p className="mb-4">
          Our website uses cookies to enhance user experience and provide tailored content based on your preferences. Cookies are small files stored on your device that remember your activities across sessions.
        </p>
        <p className="mb-4">
          You can adjust your cookie preferences or disable cookies in your browser settings. For more information about cookies, please refer to the relevant help page for your browser:
        </p>
        <ul className="mb-4 list-disc list-inside">
          <li>Chrome</li>
          <li>Firefox</li>
          <li>Safari</li>
        </ul>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Security</h2>
        <p className="mb-4">
          Exim Trade Finance uses appropriate security measures to safeguard your personal data from unauthorized access, disclosure or destruction.
        </p>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">What We Do with Your Information</h2>
        <p className="mb-4">We collect your information for the following purposes:</p>
        <ul className="mb-4 list-disc list-inside">
          <li><strong>Enquiries:</strong> If you contact us, we may respond to your queries by email or phone.</li>
          <li><strong>Website Analytics:</strong> We collect website usage data to better understand user behavior and improve our services. This data is anonymous and does not identify individual users.</li>
        </ul>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Your Rights</h2>
        <p className="mb-4">
          You have rights regarding your personal data under applicable privacy laws. These rights include:
        </p>
        <ul className="mb-4 list-disc list-inside">
          <li>The right to be informed about how your data is used.</li>
          <li>The right to access your data and request its correction or deletion.</li>
          <li>The right to restrict the processing of your data.</li>
          <li>The right to withdraw consent at any time.</li>
        </ul>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Updating Your Information</h2>
        <p className="mb-4">
          If you need to update your personal details held by us, please contact us at the details provided below. We will handle your request promptly and free of charge, except when requests are excessive.
        </p>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Data Retention</h2>
        <p className="mb-4">
          Exim Trade Finance retains your personal data for as long as necessary for business purposes or to comply with legal obligations. If you subscribe to our newsletter, we will keep your data until you opt-out.
        </p>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Effective Date</h2>
        <p className="mb-4">
          This Privacy Policy is effective from the date of publication. We reserve the right to update this policy at any time and such changes will take effect upon posting.
        </p>

        <hr className="my-6 border-blue-500" />

        <h2 className="mb-4 text-xl font-bold">Contact Us</h2>
        <p className="mb-4">
          If you have any questions about our privacy policy or wish to make a request regarding your personal data, you can contact us at:
        </p>
        <address className="mb-4 not-italic">
          Exim Trade Finance<br />
          30 Wall Street, 7–8th Floor, Suite #133<br />
          New York, NY 10005, USA .<br />
          <strong className="text-blue-600">+1 (929) 563-6077</strong><br />
          <a href="mailto:info@eximtradefinance.com" className="text-blue-600 underline">info@eximtradefinance.com</a>
        </address>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
