import React from "react";
import Header from "@/components/Header";
import Purchaseorderfinance from "@/components/Purchaseorderfinance";
import Footer from "@/components/Footer";
import Head from "next/head";

export default function purchaseorderfinance() {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Purchase Order Finance – Fund Large Export & Import Orders"
        />
        <meta
          name="description"
          content="Secure purchase order finance to fulfill large-scale export and import orders seamlessly without straining your cash flow or working capital."
        />
        <meta
          name="keywords"
          content="purchase order finance, trade finance, export order funding, import order finance, working capital
"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href="https://eximtradefinance.com/purchase-order-finance"
        />
        <meta name="robots" content="index, follow" />
      </Head>
      <Header />
      <Purchaseorderfinance />
      <Footer />
    </>
  );
}
