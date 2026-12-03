// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";
import starlight from "@astrojs/starlight";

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
