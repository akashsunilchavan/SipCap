import React from "react";
import Header from "@/components/Header";
import Invoicefinancefactoring from "@/components/Invoicefinancefactoring";
import Footer from "@/components/Footer";
import Head from "next/head";

export default function invoicefinancefactoring() {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Invoice Finance & Factoring Services – Accelerate Cash Flow"
        />
        <meta
          name="description"
          content="Invoice finance and factoring solutions designed to enhance business liquidity, reduce debtor risk, and maintain stable cash flow in international trading environments."
        />
        <meta
          name="keywords"
          content="invoice finance, factoring, trade finance, export finance, cash flow management, debtor risk reduction

"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://eximtradefinance.com/invoice-finance-factoring"
        />
        <meta name="robots" content="index, follow" />
      </Head>
      <Header />
      <Invoicefinancefactoring />
      <Footer />
    </>
  );
}
