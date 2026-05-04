import Head from "next/head";
import React from "react";
import dynamic from "next/dynamic";
import { NextSeo } from "next-seo";
// Dynamic import
const Home = dynamic(() => import("../src/features/home/Home"));
const About = dynamic(() => import("../src/features/about"));
const Experience = dynamic(() => import("../src/features/experience"));
const Works = dynamic(() => import("../src/features/showCase"));
const ContactMe = dynamic(() => import("../src/features/contact"));
const Layout = dynamic(() => import("../src/features/layout/Layout"));

const SITE_URL = process.env.SELF_URL || "http://localhost:3000";
const PAGE_TITLE =
  "Wang Wang Zhang — Senior AI Engineer | Generative AI | LLM Systems";
const PAGE_DESC =
  "Senior AI Engineer and Full-Stack Product Builder with 7+ years designing production-grade generative AI systems, LLM applications, and scalable cloud-native platforms.";

export default function HomePage() {
  return (
    <React.Fragment>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content={PAGE_DESC} />
        <meta
          name="keywords"
          content="Senior AI Engineer, Generative AI, LLM, RAG, AI Agents, Vector Databases, FastAPI, Python, React, Next.js, TypeScript, MLOps, Adept AI"
        />
        <meta name="author" content="Wang Wang Zhang" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <title>{PAGE_TITLE}</title>
      </Head>
      <NextSeo
        title={PAGE_TITLE}
        description={PAGE_DESC}
        openGraph={{
          type: "website",
          url: `${SITE_URL}/`,
          title: PAGE_TITLE,
          description: PAGE_DESC,
          images: [
            {
              url: `${SITE_URL}/home/illustration.png`,
              width: 800,
              height: 600,
              alt: "Wang Wang Zhang illustration",
            },
          ],
        }}
      />
      <Layout>
        <Home />
        <About />
        <Experience />
        <Works />
        <ContactMe />
      </Layout>
    </React.Fragment>
  );
}
