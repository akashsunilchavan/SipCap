import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import Head from "next/head";

export default function contact() {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Contact EXIM Trade Finance – Get Expert Trade Finance Support"
        />
        <meta
          name="description"
          content="Reach out to EXIM Trade Finance for expert guidance, personalized trade finance solutions, and dedicated customer support tailored for your export-import business needs."
        />
        <meta
          name="keywords"
          content="contact EXIM Trade Finance, customer support, trade finance inquiries, export-import finance help
"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/contact" />
        <meta name="robots" content="index, follow" />
      </Head>
      <Header />
      <Contact />
      <Footer />
    </>
  );
}
