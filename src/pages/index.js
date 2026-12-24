import React from 'react';
import Head from '@docusaurus/Head';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/landing/Hero';
import Universities from '@site/src/components/landing/Universities';
import Cast from '@site/src/components/landing/Cast';
import Steps from '@site/src/components/landing/Steps';
import Supervisor from '@site/src/components/landing/Supervisor';
import Details from '@site/src/components/landing/Details';
import CurtainCall from '@site/src/components/landing/CurtainCall';
import styles from '@site/src/components/landing/styles.module.css';

export default function Home() {
  return (
    <HtmlClassNameProvider className="landing-page">
      <Layout
        title="Learn with AI, not from AI"
        description="LEIA lets teachers design AI characters with a role, a personality and an exercise. Students talk to them, in writing or out loud, and hand in their own work.">
        <Head>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;700;800&display=swap"
          />
          <meta name="algolia-site-verification" content="B4D79223C8F75C32" />
        </Head>
        <main className={styles.page}>
          <Hero />
          <Universities />
          <Cast />
          <Steps />
          <Supervisor />
          <Details />
          <CurtainCall />
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
