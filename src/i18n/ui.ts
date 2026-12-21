export type Locale = 'zh' | 'en';

export function getLocaleFromPath(pathname: string): Locale {
  return pathname.startsWith('/en') ? 'en' : 'zh';
}

export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') {
    if (clean === '/') return '/en';
    return clean.startsWith('/en') ? clean : `/en${clean}`;
  }
  if (clean === '/en' || clean === '/en/') return '/';
  return clean.startsWith('/en/') ? clean.slice(3) : clean;
}

export const ui = {
  zh: {
    siteName: 'LumiMod',
    tagline: 'For a better lumix.',
    description:
      '面向 Panasonic LUMIX 用户的开源固件增强与离线工具生态：Luminol 模块化 SD 卡插件套件与 LumixTool 跨平台离线工具箱。',
    nav: {
      home: '概览',
      plugins: '插件图鉴',
      docs: '教程文档',
      github: 'GitHub',
      start: '快速开始',
    },
    theme: {
      toLight: '切换浅色纸面模式',
      toDark: '切换深色光学模式',
    },
    langSwitch: 'EN',
    langSwitchTitle: 'Switch to English',
    search: {
      placeholder: '搜索文档、插件或报错...',
      shortcut: '搜索',
      empty: '没有找到匹配的结果。',
      close: '关闭',
    },
    docs: {
      onThisPage: '本页大纲',
      prev: '上一篇',
      next: '下一篇',
      editOnGithub: '在 GitHub 上完善此文档',
      groups: {
        start: '快速开始',
        luminol: 'Luminol 底座与插件',
        lumixtool: 'LumixTool 离线工具箱',
        reference: '安全、救砖与参考',
      },
    },
    footer: {
      disclaimer:
        'LumiMod 为独立开源社区组织，与 Panasonic Corporation 无任何官方隶属关系。固件刷写与服务模式操作均存在固有硬件风险，请在充分阅读文档并备份出厂校准后谨慎使用。',
      products: '核心项目',
      resources: '文档与教程',
      community: '开源社区',
      license: 'MIT 开源协议',
    },
  },
  en: {
    siteName: 'LumiMod',
    tagline: 'For a better lumix.',
    description:
      'Open-source firmware enhancement and offline toolkit ecosystem for Panasonic LUMIX cameras — Luminol modular SD plugin suite and LumixTool.',
    nav: {
      home: 'Overview',
      plugins: 'Plugins',
      docs: 'Tutorials',
      github: 'GitHub',
      start: 'Get Started',
    },
    theme: {
      toLight: 'Switch to light manual mode',
      toDark: 'Switch to dark optical mode',
    },
    langSwitch: '中文',
    langSwitchTitle: '切换至简体中文',
    search: {
      placeholder: 'Filter guides or topics...',
      shortcut: 'Search',
      empty: 'No matching results found.',
      close: 'Close',
    },
    docs: {
      onThisPage: 'On this page',
      prev: 'Previous',
      next: 'Next',
      editOnGithub: 'Edit on GitHub',
      groups: {
        start: 'Getting Started',
        luminol: 'Luminol Suite',
        lumixtool: 'LumixTool',
        reference: 'Safety, Rescue & Reference',
      },
    },
    footer: {
      disclaimer:
        'LumiMod is an independent open-source collective unaffiliated with Panasonic Corporation. Firmware flashing and service-mode RAM operations carry inherent hardware risk. Always back up factory EEPROM calibration before flashing.',
      products: 'Projects',
      resources: 'Documentation',
      community: 'Open Source',
      license: 'MIT License',
    },
  },
} as const;
