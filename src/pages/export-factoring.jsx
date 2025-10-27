import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Head from "next/head";

import Export_factoring from "@/components/Export_factoring";
const resources = () => {
  return (
    <>
      <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Export Factoring Services – Improve Cash Flow & Reduce Risk"
        />
        <meta
          name="description"
          content="Unlock effective export factoring services that accelerate your cash flow, minimize credit risk, and streamline invoice management for international trade success."
        />
        <meta
          name="keywords"
          content="export factoring, invoice factoring, trade finance, export credit management, cash flow solutions"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/export-factoring" />
        <meta name="robots" content="index, follow" />
      </Head>
      <Header />
      <Export_factoring />
      <Footer />
    </>
  );
};

export default resources;
