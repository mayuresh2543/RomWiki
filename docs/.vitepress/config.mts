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
      { text: 'Devices', link: '/devices' },
      { text: 'Redmi Note 12 5G (stone)', link: '/stone_downloads' },
      { text: 'Redmi Note 11 (spes)', link: '/spes_downloads' },
      { text: 'Google Apps', link: '/gapps' }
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
