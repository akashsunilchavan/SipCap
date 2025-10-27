import React from 'react';
import Header from "@/components/Header";
import Invoicefinance from '@/components/Invoicefinance';
import Footer from '@/components/Footer';
import Head from "next/head";

export default function  invoicefinance() {
  return (
    <>
 <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Invoice Finance Solutions – Improve Cash Flow & Payment Terms"
        />
        <meta
          name="description"
          content="Flexible invoice finance services to help businesses accelerate receivables, improve liquidity, and optimize trade cash flow for sustained growth."
        />
        <meta
          name="keywords"
          content="invoice finance, trade finance, factoring services, export finance, cash flow acceleration
"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/invoice-finance" />
        <meta name="robots" content="index, follow" />
      </Head>
    <Header />
    <Invoicefinance />
    <Footer/> 
    </>
  );
}