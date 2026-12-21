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
          tag: 'script',
          content: `if (!localStorage.getItem('starlight-theme')) { localStorage.setItem('starlight-theme', 'dark'); document.documentElement.dataset.theme = 'dark'; }`,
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
