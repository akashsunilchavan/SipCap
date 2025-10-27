import React from "react";
import Head from "next/head"; 
import Header from "@/components/Header"; 
import Home from "@/components/Home";
import Footer from "@/components/Footer"; 

export default function Page() {
  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <title>
          EXIM Trade Finance – Expert Export & Import Finance Solutions
        </title>
        <meta
          name="description"
          content="EXIM Trade Finance offers specialized export and import finance solutions to boost your international trade, optimize working capital, and manage cash flows effectively."
        />
        <meta
          name="keywords"
          content="EXIM trade finance, export finance, import finance, international trade finance, working capital solutions, cash flow management"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/" />
        <meta name="robots" content="index, follow" />
      </Head>

      <Header />
      <Home />
      <Footer />
    </>
  );
}
