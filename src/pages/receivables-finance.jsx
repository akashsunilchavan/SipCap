import React from "react";
import Header from "@/components/Header";
import Receivablesfinance from "@/components/Receivablesfinance";
import Footer from "@/components/Footer";
import Head from "next/head";

export default function receivablesfinance() {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Receivables Finance Solutions – Optimize Working Capital"
        />
        <meta
          name="description"
          content="Flexible receivables finance options to maximize your working capital, manage outstanding invoices, and enhance liquidity for export-import businesses."
        />
        <meta
          name="keywords"
          content="receivables finance, invoice finance, working capital optimization, trade receivables management

    "
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://eximtradefinance.com/receivables-finance"
        />
        <meta name="robots" content="index, follow" />
      </Head>
      <Header />
      <Receivablesfinance />
      <Footer />
    </>
  );
}
