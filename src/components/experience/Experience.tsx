import React, { useEffect, useState } from "react";
import { Element } from "react-scroll";
import airly from "@/../public/icons/airly.jpg";
import dviz from "@/../public/icons/dviz.png";
import stradig from "@/../public/icons/stradig.png";
import ExperienceCalender from "./ExperienceCalender";
import ExperienceTimeline, { ExperienceEntry } from "./ExperienceTimeline";
import TechText from "../common/TechText";
import ExperienceYearAnimated from "./ExperienceYearAnimated";
import SectionComeIntoViewWithAnimation from "../common/SectionComeIntoViewWithAnimation";

const experiences: ExperienceEntry[] = [
  {
    company: "Dviz Technologies",
    companyLink: "https://dviz.tech/",
    logo: dviz,
    employment: "Full-time, remote",
    roles: [
      {
        title: "Software Engineer",
        start: "2026-03",
        highlights: [
          "Developed an agentic RAG system and RAG tooling with the LangChain framework for an AI-provider-agnostic orchestration platform.",
          "Implemented reliable, fast document parsing using LlamaParse and Tesseract OCR.",
          "Built a dedicated FastAPI microservice for RAG, with data ingestion and retrieval pipelines in Node.js and FastAPI optimized through batching and Google's Gemma embedding model.",
          "Built a multi-vendor AI chatbot (spanning multiple AI providers) with the Vercel AI SDK, using semantic search to optimize tool selection and reduce token usage.",
        ],
        tags: ["LangChain", "RAG", "FastAPI", "Node.js", "Vercel AI SDK", "LlamaParse", "Tesseract OCR", "RabbitMQ"],
      },
    ],
  },
  {
    company: "StraDig Technology",
    logo: stradig,
    employment: "Contract, remote",
    roles: [
      {
        title: "Lead Software Engineer",
        start: "2026-01",
        end: "2026-02",
        highlights: [
          "Led the development of AI-powered web platforms and enterprise applications, improving overall product performance, scalability, and user engagement.",
          "Engineered high-performance, responsive user interfaces that enhanced user experience and reduced page load times significantly across multiple client projects.",
          "Mentored and directed the engineering team that accelerated product delivery cycles and improved development efficiency through modern architecture, best practices and automation practices.",
        ],
        tags: [],
      },
    ],
  },
  {
    company: "Airly Studio",
    companyLink: "https://airlystudio.com/",
    logo: airly,
    employment: "Full-time, remote",
    roles: [
      {
        title: "Software Engineer II",
        start: "2025-09",
        end: "2025-12",
        highlights: [
          "Led R&D on multi-LLM software solutions, combining ChatGPT, Claude, and Llama in Shopify applications using LangChain and RAG to deliver model-agnostic functionality.",
          "Developed and launched 2 in-house Shopify application MVPs with RemixJS, Prisma, PostgreSQL, and TypeScript.",
          "Integrated Shopify's rich GraphQL APIs with NodeJS-based RemixJS servers and delivered features such as user interaction tracking and analytics.",
          "Engineered VueJS and ReactJS into Shopify stores via Shopify apps for rendering rich, animated and highly UX-optimized UI components while leveraging Shopify's Liquid server-side rendering templating engine.",
          "Upgraded a legacy access-token-based authentication system by implementing refresh tokens, token blacklisting and refresh token rotation.",
        ],
        tags: ["LangChain", "RAG", "Shopify", "Remix", "GraphQL", "Prisma", "PostgreSQL", "TypeScript", "Vue.js", "React", "Liquid"],
      },
      {
        title: "Software Engineer I",
        start: "2023-11",
        end: "2025-09",
        highlights: [
          "Designed, shipped and maintained 5+ production-grade full-stack software solutions using the MERN stack.",
          "Delivered pixel-perfect, fully cross-browser compatible, and mobile-responsive user interfaces by transforming Figma designs into production-grade applications, including projects such as Evil Eye Remedy, Boxy and Dispense Go.",
          "Eliminated recurring state management bugs by refactoring the frontend around a centralized Redux store with Redux Toolkit. Implemented optimistic updates, request deduplication, and intelligent caching to give users a near-instant, responsive UI and cut API costs.",
          "Refactored entire ExpressJS backend codebase from JavaScript to TypeScript and introduced a feature-module based architecture by following DRY patterns.",
          "Supported deployment and infrastructure setup, including setting up VPS, SSL certifications and proxies with Nginx.",
          "Introduced server logging, best practices for writing modularized code, and added global observability layers with LGTM stack resulting in 0 downtime for in-house software.",
          "Delivered content-driven websites such as Uplift NW using CraftCMS. Implemented complex forms and multi-file upload features using 3rd party plugins.",
          "Developed internal tools and MVPs, including a fully featured talent-hunt system, advanced analytics dashboard, and drag and drop form builder, used internally across the company.",
        ],
        tags: ["MongoDB", "Express.js", "React", "Node.js", "Redux Toolkit", "TypeScript", "Nginx", "LGTM stack", "Craft CMS"],
      },
    ],
  },
];

const Experience = () => {
  return (
    <SectionComeIntoViewWithAnimation>
      <Element name="Experience">
        <section className="w-full min-h-fit pt-12 my-10">
          {/* The canvas wordmark is decorative; the real heading stays in the document for screen readers and SEO. */}
          <h2 className="sr-only">Experience</h2>
          <div aria-hidden className="mt-16 mb-6 h-[110px] md:h-[180px]">
            <TechText
              text="Experience"
              fontWeight={700}
              fontSize={160}
              color="#0369a1"
              accentColor="#0284c7"
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
            />
          </div>
          <p className="text-sky-800">
            As a hobby, I always try to keep up with the latest trends in the industry. With{" "}
            <ExperienceYearAnimated />
            of professional experience, I have designed, shipped and maintained production-grade full-stack
            applications, Shopify apps and AI systems, from agentic RAG pipelines to multi-provider chatbots, and led an
            engineering team along the way.
            <br />I work with <strong>TypeScript</strong>, <strong>JavaScript</strong> and <strong>Python</strong>{" "}
            across <strong>Node.js</strong>, <strong>NestJS</strong>, <strong>Express.js</strong>,{" "}
            <strong>FastAPI</strong>, <strong>Next.js</strong>, <strong>React</strong>, <strong>Remix</strong> and{" "}
            <strong>React Native</strong>, with databases such as <strong>MongoDB</strong>, <strong>MySQL</strong>,{" "}
            <strong>PostgreSQL</strong> and <strong>Qdrant</strong>, ORMs such as <strong>Prisma</strong> and{" "}
            <strong>Drizzle</strong>, <strong>Docker</strong>, and AI frameworks such as <strong>LangChain</strong>{" "}
            and the <strong>Vercel AI SDK</strong>.
          </p>

          <ExperienceCalender years={3} />

          <ExperienceTimeline entries={experiences} />
        </section>
      </Element>
    </SectionComeIntoViewWithAnimation>
  );
};

export default Experience;
