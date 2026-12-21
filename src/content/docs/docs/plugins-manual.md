---
title: SD 卡目录与内置插件
description: SD 卡目录约定、LIST.TXT 插件白名单写法与机身菜单操作。
---

## SD 卡目录结构（优先读取卡槽 1 `A:\`）

```text
A:\
├── S5_DK.BIN            # Luminol 核心运行时（必选）
├── S5_UD_A.BIN / B.BIN  # 插件设置与配对数据（勿删）
├── MODS\
│   ├── LIST.TXT         # 插件白名单（每行一个 .s5p）
│   └── *.s5p            # 插件文件
├── LUT\                 # lut17 滤镜（.S5L / .VLT / .CUB）
├── SFX\                 # sfx 提示音（00.WAV ~ 27.WAV）
├── BG\                  # menu_bg 菜单壁纸（*.S5B）
└── SPK\                 # spktr 物理胶片资产包
```

:::note[FAT32 8.3 短文件名]
`≤ 32 GB` 的 FAT32 卡须遵守 8.3 英文短文件名（如 `PORTRA4.S5L`、`01.WAV`）；`> 32 GB` 的 exFAT 卡支持长文件名，但仍建议保持纯英文短名。
:::

## 呼出机身菜单

插卡开机后进入 **`MENU → 设置（扳手图标）→ 其他 → Luminol`**：

- **方向键 / 摇杆**：移动选中项与切换标签
- **前后拨盘**：快速增减参数
- **`SET` / `AF-ON`**：开关或确认
- **`Q.MENU` / `BACK` / 半按快门**：保存并退回取景

## 用 `LIST.TXT` 开关插件

只有写在 `A:\MODS\LIST.TXT` 里的插件才会加载，行前加 `#` 即可停用。可直接前往 [插件图鉴与配置器](/plugins) 勾选生成：

```text
# 日常拍照轻装版（推荐）
lut17.s5p
v_patch.s5p
sfx.s5p
shutoff.s5p
sd_fix.s5p
```

```bash
# 将 .cube 预烘焙为更快切换的 .S5L
python3 tools/bake_s5l.py --in my_film.cube --out /path/to/sd/LUT/FILM01.S5L --title "Kodak 2383"
```
