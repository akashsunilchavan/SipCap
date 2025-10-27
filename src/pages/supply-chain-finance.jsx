import React from 'react';
import Header from "@/components/Header";
import Footer from '@/components/Footer';
import Supply_chain_finanace from '@/components/Supply_chain_finanace';
import Head from "next/head";

export default function  receivablesfinance() {
  return (
    <>
     <Head>
        <meta charset="UTF-8" />
        <meta
          name="title"
          content="Supply Chain Finance – Optimize Supplier Payments & Capital"
        />
        <meta
          name="description"
          content="Innovative supply chain finance solutions to streamline supplier payments, improve working capital, and strengthen your export-import business supply chains."
        />
        <meta
          name="keywords"
          content="supply chain finance, trade finance, working capital optimization, supplier finance, export-import finance
"
        />
        <meta name="author" content="Exim Trade Finance" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://eximtradefinance.com/supply-chain-finance" />
        <meta name="robots" content="index, follow" />
      </Head>
    <Header />
    <Supply_chain_finanace/>
    <Footer/> 
    </>
  );
}