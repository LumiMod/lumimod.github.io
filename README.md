# LumiMod Official Website (`lumimod-web`)

LumiMod 官方网站与教程文档中心（简体中文 / English 双语），基于 **Astro 5 + Tailwind CSS v4** 构建，纯静态输出，原生适配 **Cloudflare DNS + 腾讯云 EdgeOne Pages** 部署。

## 本地开发

```bash
npm install
npm run dev      # 启动本地开发服务器 (http://localhost:4321)
npm run build    # 生成纯静态产物到 dist/
npm run preview  # 本地预览生产构建
```

## 目录说明

- `src/components/HomePage.astro` — 宣传首页（含交互式 DC-S5 取景器插件演示与 Luminol vs LumixTool 选型对比）
- `src/components/PluginsPage.astro` — 插件图鉴与交互式 `A:\MODS\LIST.TXT` 配置生成器
- `src/content/docs/zh/` & `src/content/docs/en/` — 中英双语 Markdown 教程文档（增删 `.md` 文件即自动生成路由与侧边栏）
- `src/data/plugins.ts` — 插件元数据与场景预设模板

## Cloudflare 域名 + EdgeOne Pages 部署指南

1. 将本目录推送至 GitHub 仓库（如 `LumiMod/lumimod-site`）。
2. 在 **腾讯云 EdgeOne Pages** 控制台新建项目并关联该 GitHub 仓库：
   - **构建命令（Build Command）**：`npm run build`
   - **输出目录（Output Directory）**：`dist`
   - **Node.js 版本**：`20` 或 `22`
3. 在 EdgeOne Pages 中绑定你的自定义域名（如 `lumimod.org` 或 `www.lumimod.org`），获取 EdgeOne 分配的 CNAME 目标地址。
4. 前往 **Cloudflare DNS** 添加对应的 `CNAME` 记录指向 EdgeOne（建议将 Cloudflare 代理状态设为 **仅 DNS / 灰云**，由 EdgeOne 直接承载 CDN 加速与 SSL 证书签发，避免双重代理导致回源延迟或证书冲突）。
5. 如部署到正式域名，同步更新 `astro.config.mjs` 中的 `site` 字段。
