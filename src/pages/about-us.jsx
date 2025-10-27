import React from "react";
import Header from "@/components/Header";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Head from "next/head";

export default function about() {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="About EXIM Trade Finance – Leading Trade Finance Experts"
        />
        <meta
          name="description"
          content="Discover the mission, vision, and expertise behind EXIM Trade Finance, committed to empowering exporters and importers with tailored finance solutions."
        />
        <meta
          name="keywords"
          content="EXIM Trade Finance, company overview, about us, trade finance experts, export-import finance company
"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/about-us" />
        <meta name="robots" content="index, follow" />
      </Head>
      <Header />
      <About />
      <Footer />
    </>
  );
}
