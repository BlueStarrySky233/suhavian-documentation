// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '苏哈维语文档',
  tagline: 'Suhavian 发音、词形与句法',
  favicon: 'img/suhavian-mark.png',
  future: {v4: true},
  url: 'https://bluestarrysky233.github.io',
  baseUrl: '/suhavian-documentation',
  organizationName: 'BlueStarrySky233',
  projectName: 'suhavian-documentation',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          exclude: ['tutorial-basics/**', 'tutorial-extras/**'],
        },
        blog: false,
        pages: {exclude: ['markdown-page.mdx']},
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: '苏哈维语',
        logo: {src: 'img/suhavian-mark.png', alt: '', width: 32, height: 32},
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'suhavianSidebar',
            position: 'left',
            label: '文档',
          },
          {
            href: 'https://github.com/BlueStarrySky233/suhavian-documentation',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {label: '入门', to: '/docs/intro'},
          {label: '语法', to: '/docs/grammar'},
          {label: '动词', to: '/docs/verbs'},
        ],
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
