import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/RomWiki/',
  title: "Mayuresh's ROMs",
  description: 'High-performance, debloated, and actively maintained custom ROM builds for Xiaomi & POCO devices.',
  appearance: 'dark',
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/RomWiki/assets/logo.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&family=Google+Sans+Text:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap'
      }
    ]
  ],

  themeConfig: {
    logo: '/assets/logo.svg',
    siteTitle: "Mayuresh's ROMs",

    search: {
      provider: 'local'
    },

    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Devices',
        items: [
          { text: 'Supported Devices', link: '/devices' },
          { text: 'Redmi Note 12 5G (stone)', link: '/stone_downloads' },
          { text: 'Redmi Note 11 (spes)', link: '/spes_downloads' }
        ]
      },
      { text: 'Google Apps', link: '/gapps' },
      { text: 'Troubleshooting', link: '/troubleshooting' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/mayuresh2543/RomWiki' },
      {
        icon: {
          svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>'
        },
        link: 'https://t.me/Mayuresh_Releases',
        ariaLabel: 'Telegram Releases'
      }
    ],

    sidebar: [
      {
        text: 'Get Started',
        items: [
          { text: 'Supported Devices', link: '/devices' },
          { text: 'Google Apps', link: '/gapps' },
          { text: 'Troubleshooting', link: '/troubleshooting' }
        ]
      },
      {
        text: 'Devices',
        items: [
          {
            text: 'Redmi Note 12 5G / POCO X5 5G (stone)',
            collapsed: true,
            items: [
              { text: 'Device Info', link: '/stone' },
              { text: 'Downloads', link: '/stone_downloads' },
              { text: 'Installation', link: '/stone/install' }
            ]
          },
          {
            text: 'Redmi Note 11 (spes)',
            collapsed: true,
            items: [
              { text: 'Device Info', link: '/spes' },
              { text: 'Downloads', link: '/spes_downloads' },
              { text: 'Installation', link: '/spes/install' }
            ]
          }
        ]
      },
      {
        text: 'Links',
        items: [
          { text: 'Telegram Releases', link: 'https://t.me/Mayuresh_Releases' }
        ]
      }
    ],

    footer: {
      message: 'Custom ROM Builds maintained by Mayuresh',
      copyright: 'Copyright © 2026 Mayuresh'
    }
  }
})
