import React from 'react';
import Header from "@/components/Header";
import Tradefinance from '@/components/Tradefinance';
import Footer from '@/components/Footer';
import Head from "next/head"; 

export default function  tradefinance() {
  return (
    <>
     <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Comprehensive Trade Finance Solutions – EXIM Trade Finance"
        />
        <meta
          name="description"
          content="Comprehensive trade finance services tailored to support your export-import operations, including working capital loans, credit insurance, and risk management."
        />
        <meta
          name="keywords"
          content="trade finance, export finance, import finance, working capital finance, trade credit solutions"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/trade-finance" />
        <meta name="robots" content="index, follow" />
      </Head>
    <Header />
    <Tradefinance />
    <Footer/> 
    </>
  );
}