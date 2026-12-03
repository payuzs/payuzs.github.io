// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLlmsTxt from "starlight-llms-txt";
import starlightSeo from "starlight-seo";

export default defineConfig({
  site: "https://payuzs.github.io",
  image: {
    service: passthroughImageService(),
  },
  integrations: [
    starlight({
      title: "payuzs",
      description:
        "Unified open-source payment gateway and Banking-as-a-Service (BaaS) SDKs and documentation for Uzbekistan.",
      defaultLocale: "root",
      locales: {
        root: {
          label: "English",
          lang: "en",
        },
        uz: {
          label: "O'zbekcha",
          lang: "uz",
        },
        ru: {
          label: "Русский",
          lang: "ru",
        },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/payuzs/payuzs",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/payuzs/payuzs.github.io/edit/main/",
      },
      components: {
        Footer: "./src/components/Footer.astro",
      },
      plugins: [
        starlightLlmsTxt({
          projectName: "payuzs",
          description:
            "Unified open-source payment gateway and Banking-as-a-Service (BaaS) TypeScript SDKs and developer documentation for Uzbekistan.",
          details:
            "payuzs provides zero-dependency TypeScript/JavaScript SDKs and verified provider guides for Uzbekistan's payment systems (including Click checkout, Prepare/Complete webhooks, signature verification, and Merchant Shop API). Documentation is published in English, Uzbek, and Russian.",
          promote: [
            "index*",
            "guides/getting-started*",
            "guides/architecture*",
            "providers/**",
          ],
          customSets: [
            {
              label: "Guides",
              paths: ["guides/**"],
              description: "Getting started and package architecture guides",
            },
            {
              label: "Payment Providers",
              paths: ["providers/**"],
              description:
                "Provider integration guides and roadmap (Click, Payme, Uzum, Paynet)",
            },
            {
              label: "SDK Reference",
              paths: ["reference/**"],
              description:
                "API reference for ClickClient, ClickWebhookHandler, and @payuzs/core",
            },
          ],
          optionalLinks: [
            {
              label: "payuzs GitHub Repository",
              url: "https://github.com/payuzs/payuzs",
              description:
                "Source code for @payuzs/sdk, @payuzs/click, and @payuzs/core",
            },
            {
              label: "payuzs Discussions",
              url: "https://github.com/payuzs/.github/discussions",
              description:
                "Community Q&A, ideas, and documentation discussions",
            },
          ],
        }),
        starlightSeo({
          site: {
            name: "payuzs",
            alternateName: "payuzs.github.io",
            description: {
              en: "Unified open-source payment gateway and Banking-as-a-Service (BaaS) SDKs and documentation for Uzbekistan.",
              uz: "O'zbekiston to'lov tizimlari va Banking-as-a-Service (BaaS) API'lari uchun ochiq kodli SDK va yagona hujjatlar.",
              ru: "Единый open-source SDK и документация для платёжных шлюзов и Banking-as-a-Service (BaaS) API Узбекистана.",
            },
            about: {
              type: "SoftwareSourceCode",
              name: "payuzs SDK",
              url: "https://github.com/payuzs/payuzs",
            },
          },
          publisher: {
            type: "Organization",
            name: "payuzs",
            url: "https://payuzs.github.io/",
            logo: "https://payuzs.github.io/favicon.svg",
            sameAs: ["https://github.com/payuzs"],
          },
          title: {
            templates: [
              {
                match: "/",
                template: {
                  en: "payuzs — Uzbekistan Payment & BaaS SDKs & Docs",
                  uz: "payuzs — O'zbekiston to'lov va BaaS SDK hujjatlari",
                  ru: "payuzs — SDK и документация платёжных API Узбекистана",
                },
              },
              {
                match: "/guides/**",
                template: {
                  en: "{title} — payuzs Developer Guide",
                  uz: "{title} — payuzs dasturchi qo'llanmasi",
                  ru: "{title} — Руководство разработчика payuzs",
                },
              },
              {
                match: "/providers/**",
                template: {
                  en: "{title} — payuzs Payment API Docs",
                  uz: "{title} — payuzs to'lov API hujjatlari",
                  ru: "{title} — Документация платёжных API payuzs",
                },
              },
              {
                match: "/reference/**",
                template: {
                  en: "{title} — payuzs SDK Reference",
                  uz: "{title} — payuzs SDK ma'lumotnomasi",
                  ru: "{title} — Справочник SDK payuzs",
                },
              },
            ],
          },
          image: {
            src: "/og-default.png",
            width: 1200,
            height: 630,
            alt: {
              en: "payuzs — Uzbekistan Payment & BaaS SDKs and Documentation",
              uz: "payuzs — O'zbekiston to'lov va BaaS SDK va hujjatlari",
              ru: "payuzs — SDK и документация платёжных и BaaS API Узбекистана",
            },
          },
          breadcrumbs: {
            groups: "link",
            home: {
              en: "Docs",
              uz: "Hujjatlar",
              ru: "Документация",
            },
          },
          exclude: ["/googleb6f8ea78447057d4.html"],
        }),
      ],
      sidebar: [
        {
          label: "Getting Started",
          translations: {
            uz: "Boshlash",
            ru: "Начало работы",
          },
          items: [
            {
              slug: "guides/getting-started",
            },
            {
              slug: "guides/architecture",
            },
          ],
        },
        {
          label: "Payment Providers",
          translations: {
            uz: "To'lov provayderlari",
            ru: "Платёжные провайдеры",
          },
          items: [
            {
              slug: "providers/click",
            },
            {
              slug: "providers/roadmap",
            },
          ],
        },
        {
          label: "SDK Reference",
          translations: {
            uz: "SDK ma'lumotnomasi",
            ru: "Справочник SDK",
          },
          items: [
            {
              slug: "reference/click-client",
            },
            {
              slug: "reference/click-webhook",
            },
            {
              slug: "reference/core",
            },
          ],
        },
      ],
    }),
  ],
});
