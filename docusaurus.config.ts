import type * as Preset from '@docusaurus/preset-classic';
import type {Config} from '@docusaurus/types';
import {themes as prismThemes} from 'prism-react-renderer';

const baseUrl = '/';

const config: Config = {
  title: 'OmniTrust Public Key Infrastructure',
  tagline: 'OTPKI',
  favicon: 'img/omni-trust.ico',

  future: {
    v4: true
  },

  // GitHub Pages requirements.  Do not change without consulting
  // https://docusaurus.io/docs/deployment#docusaurusconfigjs-settings
  url: 'https://docs.otpki.com',
  baseUrl: baseUrl,
  organizationName: 'otpki',
  projectName: 'otpki-docs',
  deploymentBranch: 'gh-pages',
  trailingSlash: true,
  // end GitHub Pages

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          editUrl: ({docPath}) =>
            `https://github.com/otpki/otpki-docs/commits/main/docs/${docPath.split('/').map(encodeURIComponent).join('/')}`
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml'
        }
      } satisfies Preset.Options
    ]
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true
    },
    navbar: {
      logo: {
        alt: 'OTPKI Logo',
        src: 'img/OTPKI-color.svg'
      },
      items: [
        {
          to: '/docs/reference/api-documentation',
          label: 'API Documentation',
          position: 'right'
        },
        {
          type: 'html',
          position: 'right',
          value: `<a class="navbar__item ot-website-link" href="https://omnitrust.com/" target="_blank" rel="noreferrer" aria-label="OmniTrust website"><img class="ot-website-logo" src="${baseUrl}img/ot-logo-color.svg" alt="OmniTrust" /></a>`
        }
      ]
    },
    footer: {
      style: 'dark',
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} OmniTrust Security LLC. All rights reserved.`
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula
    },
    algolia: {
      // The application ID provided by Algolia
      appId: 'GXOGKO5A67',

      // Public API key (it is safe to commit it)
      apiKey: '90eafa10ac7f63845a78f6b364009af5',

      indexName: 'docs_otpki_com_gxogko5a67_pages',

      // Optional: see doc section below
      contextualSearch: true,

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      replaceSearchResultPathname: {
        from: '/docs/', // or as RegExp: /\/docs\//
        to: '/'
      },

      // Optional: Algolia search parameters
      searchParameters: {},

      // Optional: path for search page that enabled by default (`false` to disable it)
      searchPagePath: 'search',

      // Optional: whether the insights feature is enabled or not on Docsearch (`false` by default)
      insights: false
    }
  } satisfies Preset.ThemeConfig
};

export default config;
