---
title: LumixTool 图形化工具（含 Luminol 一键刷机）
description: 使用 Windows、macOS 或 Android OTG 连接 DC-S5，体验免刷机功能或一键部署 Luminol。
---

**LumixTool** 是 LumiMod 的离线图形化工具箱，不联网、无需配置 Python，内置完整向导。

前往 [LumixTool Releases](https://github.com/LumiMod/LumixTool/releases) 下载对应版本：
- **Windows (x64)**：解压到桌面或「文档」后运行 `LumixTool.exe`
- **macOS (Beta)**：原生 IOKit 直连，无需装驱动
- **Android (OTG)**：安装 APK，用 OTG 线直连相机

## 1. 进入服务模式

1. 相机**关机**。
2. 同时按住机背的 **回放键（`PLAY`）+ `AF-ON`** 不放。
3. 拨动电源开关至 `ON`，用 **USB 2.0 线** 连接电脑或手机（设备 ID `04DA:2370`）。
4. Windows 首次使用，在「连接相机」页点一次 **一键安装驱动** 即可。

## 2. 免刷机「安全功能」（纯 RAM）

这些操作只修改易失性内存，**拔电池即 100% 恢复原厂**：
- **实时 LUT 直出**：激活照片直出，或把 `.cube` 转为 SD 卡 `.VLT`。
- **片门全开解锁**：一键开启 6K 3:2、5.9K 16:9 与不限时录制。
- **相机音效替换**：自定义全部 28 项机身提示音（自动转 44.1 kHz）。

## 3. 作为 Luminol 的便捷部署工具

在 LumixTool 的 **机身维护 / 风险操作** 区域，可直接通过图形化向导完成 Luminol 部署与维护，无需手敲命令行：

- **一键 SD 扩展**：免刷完整固件，写入轻量化引导器即可从 SD 卡加载 Luminol 插件。
- **固件安全更新**：自动校验底座固件安全性（Safe-Updater），引导通过官方菜单完成刷写。
- **机身校准备份**：只读备份 512 KiB 出厂 EEPROM 校准数据。
- **恢复原厂**：内置官方固件还原与 `MC801.upd` 救砖向导。

:::tip[热重启生效]
纯 RAM 修改完成后，请用**电源开关**关机再开机（不要拔电池）即可生效；若想彻底还原，拔掉电池即可。
:::
