---
title: Luminol 安装、底座与救砖
description: 了解底座固件的 Ver 3.0 → Ver 2.0 可逆机制、强制 EEPROM 备份与命令行部署流程。
---

大多数用户推荐直接通过 **[LumixTool](/docs/lumixtool-guide)** 的图形化向导完成备份与安装；如果你想了解底层原理或使用命令行脚本部署，请按以下流程操作。

## 为什么安全可逆？

- **底座只刷一次**：刷入包外壳版本号为 `Ver. 3.0`（`S5___V30.BIN`），原生通过 `V2.90` 检查；刷完后机身实际版本为 **`Ver. 2.0`**，随时可将松下官方 `S5___V29.bin` 放入 SD 卡一键刷回原厂。
- **标准底座 (`DEVKIT_BASE`)** 仅改动 `[03] program`，其余 `47/48` 分区 0 字节差异。
- **网络底座 (`DEVKIT_NET`)** 额外增补 `[30] rootfs1` 4 个桥接文件，用于支持 `lumixlab` / `netssh`。
- **拔卡即回原厂**：所有插件运行于 SD 卡 `A:\S5_DK.BIN` 与 `A:\MODS\`，拔卡重启立刻退回原厂；连续异常重启 2 次自动触发熔断。

:::danger[两条绝对红线]
1. **严禁在任何 SD 卡根目录创建或保留 `MC801e.upd`**（会跳过出厂校准保护）；通道 4 盲刷救砖仅使用 `MC801.upd`。
2. 刷写期间**严禁断电、拔电池或拔卡**，请使用电量 ≥ 80% 的原厂电池，并保持卡槽 1 根目录干净（macOS 用户请用 `dot_clean` 清理 `._*` 文件）。
:::

## 命令行 4 步部署（进阶）

```bash
# 1. 服务模式下检查连接并强制备份 512 KiB 活体 EEPROM（务必离线保存）
python3 tools/s5_usb_deploy.py probe
python3 tools/s5_usb_deploy.py backup-eeprom --out-dir ./my_s5_eeprom_backup

# 2. 防呆配卡 + 90 MB 读回 SHA-256 校验（网络底座加 --net-firmware）
python3 tools/deploy_sd.py stage-first-flash --target /path/to/sd_card

# 3. 纯 RAM 解锁刷机，随后在相机菜单完成刷写
python3 tools/s5_usb_deploy.py unlock-flash --backup-dir ./my_s5_eeprom_backup

# 4. 日常热更新 SD 卡插件（无需再刷机）
python3 tools/deploy_sd.py sync-mods --target /path/to/sd_card
```
