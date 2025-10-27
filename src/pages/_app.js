import React, { useEffect } from "react";
import Head from "next/head";
import CookieConsent from "../components/CookieConsent";
import "../styles/globals.css";
// import Layout from "@/components/Layout";
import AOS from "aos";
import "aos/dist/aos.css";

import "@mantine/core/styles.css";

import { MantineProvider } from "@mantine/core";
function MyApp({ Component, pageProps }) {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-in-out",
      offset: 80,
      once: false,
    });
  }, []);
  return (
    <React.Fragment>
      <MantineProvider>
        <Head>
          <meta charSet="utf-8" />
          <title>SipCap</title>
          <link rel="icon" type="image/x-icon" href="/favicon.png" />
          <meta name="robots" content="index, follow" />
          <meta
            name="viewport"
            content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no, shrink-to-fit=no, viewport-fit=cover"
          />
          <meta name="keywords" content="Client cunsultant" />

          <link
            href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;700&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,100..900;1,100..900&family=Parkinsans:wght@300..800&family=Syne:wght@400..800&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Arimo:ital,wght@0,400..700;1,400..700&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap"
            rel="stylesheet"
          ></link>

          <link
            href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:ital,wght@0,400..900;1,400..900&display=swap"
            rel="stylesheet"
          ></link>

          <link
            href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:ital,wght@0,300..900;1,300..900&display=swap"
            rel="stylesheet"
          ></link>
        </Head>

        {/* <Layout> */}
        <Component {...pageProps} />
        {/* </Layout> */}
        <CookieConsent />
      </MantineProvider>
    </React.Fragment>
  );
}

export default MyApp;
