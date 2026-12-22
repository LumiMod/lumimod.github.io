import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://lumimod.win',
  output: 'static',
  compressHTML: true,
  prefetch: true,
  integrations: [
    starlight({
      title: 'LumiMod Docs',
      logo: {
        src: './public/lumimod-avatar.png',
        alt: 'LumiMod',
      },
      defaultLocale: 'root',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
        en: {
          label: 'English',
          lang: 'en',
        },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/LumiMod' },
      ],
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:type', content: 'website' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: 'LumiMod' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://lumimod.win/og-cover.png' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://lumimod.win/og-cover.png' },
        },
        {
          tag: 'script',
          content: `(function(){var t=localStorage.getItem('lumimod-theme')||localStorage.getItem('starlight-theme')||'dark';localStorage.setItem('starlight-theme',t);localStorage.setItem('lumimod-theme',t);document.documentElement.dataset.theme=t;new MutationObserver(function(){var dt=document.documentElement.dataset.theme;if(dt==='light'||dt==='dark'){localStorage.setItem('lumimod-theme',dt);localStorage.setItem('starlight-theme',dt);}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});})();`,
        },
      ],
      customCss: ['./src/styles/starlight-custom.css'],
      sidebar: [
        {
          label: '快速开始',
          translations: { en: 'Getting Started' },
          items: [
            { slug: 'docs/getting-started' },
            { slug: 'docs/lumixtool-guide' },
          ],
        },
        {
          label: 'Luminol 插件套件',
          translations: { en: 'Luminol Suite' },
          items: [
            { slug: 'docs/install-and-rescue' },
            { slug: 'docs/plugins-manual' },
          ],
        },
        {
          label: '排障与参考',
          translations: { en: 'Troubleshooting' },
          items: [
            { slug: 'docs/faq-and-deploy' },
          ],
        },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
