// @ts-check
import { themes as prismThemes } from "prism-react-renderer";

const repository = process.env.GITHUB_REPOSITORY?.split("/") ?? [];
const repositoryOwner = repository[0];
const repositoryName = repository[1];
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const url =
  isGitHubActions && repositoryOwner
    ? `https://${repositoryOwner}.github.io`
    : "http://localhost";
const baseUrl = process.env.BASE_URL ?? (isGitHubActions && repositoryName ? `/${repositoryName}/` : "/");

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Ghostty Guide",
  tagline: "A beginner → intermediate guide to the fastest terminal on macOS",
  favicon: "img/favicon.svg",

  future: { v4: true },

  url,
  baseUrl,

  onBrokenLinks: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  i18n: { defaultLocale: "en", locales: ["en"] },

  stylesheets: [
    {
      href: "https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap",
      type: "text/css",
    },
  ],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          routeBasePath: "docs",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: "img/logo.svg",
      colorMode: {
        defaultMode: "dark",
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: "Ghostty Guide",
        logo: {
          alt: "Ghostty",
          src: "img/logo.svg",
        },
        items: [
          {
            type: "docSidebar",
            sidebarId: "guideSidebar",
            position: "left",
            label: "Guide",
          },
          {
            href: "https://ghostty.org/docs",
            label: "Official Docs",
            position: "right",
          },
          {
            href: "https://github.com/ghostty-org/ghostty",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Guide",
            items: [
              { label: "Introduction", to: "/docs/intro" },
              { label: "Getting Started", to: "/docs/getting-started/" },
              { label: "Troubleshooting", to: "/docs/troubleshooting" },
            ],
          },
          {
            title: "Ghostty",
            items: [
              { label: "Official Site", href: "https://ghostty.org" },
              { label: "Documentation", href: "https://ghostty.org/docs" },
              {
                label: "GitHub",
                href: "https://github.com/ghostty-org/ghostty",
              },
            ],
          },
          {
            title: "Resources",
            items: [
              {
                label: "Mitchell Hashimoto's Blog",
                href: "https://mitchellh.com",
              },
              {
                label: "Config Reference",
                href: "https://ghostty.org/docs/config/reference",
              },
            ],
          },
        ],
        copyright: `Community guide — not affiliated with Ghostty or HashiCorp. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.oneLight,
        darkTheme: prismThemes.oneDark,
        additionalLanguages: ["bash", "diff", "json"],
      },
    }),
};

export default config;
