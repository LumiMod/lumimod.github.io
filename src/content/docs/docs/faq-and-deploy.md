---
title: 常见问题与驱动排障
description: USB 连接断开、WinUSB / Zadig 驱动、Windows 闪退与找不到固件更新的解决方法。
---

## USB 服务模式反复断开或无法识别

DC-S5 服务模式对 USB 3.0 兼容性较差，请务必：
- 使用 **USB 2.0 线缆** 或插在电脑的 **USB 2.0 接口 / Hub** 上。
- 服务模式空闲 **4–7 分钟** 会自动关机，操作时尽量连续完成。

### Windows 驱动手动安装（Zadig）
若 LumixTool 的一键驱动安装失败，打开 **Zadig**：
1. 勾选 `Options → List All Devices`。
2. 选中 `04DA 2370`（Interface 0），目标驱动选 **`WinUSB`** 并安装。

### macOS 提示 USB 被占用
彻底退出 **图像捕捉（Image Capture）**、**照片（Photos）** 或 **LUMIX Tether** 后重试。

## Windows 双击 `LumixTool.exe` 几秒后无窗口退出

把解压后的文件夹移到 **桌面** 或 **「文档」** 再运行；或给所在目录添加 `Users` 组读取权限：

```bat
icacls "F:\你的目录" /grant *S-1-5-32-545:(OI)(CI)RX
```

## 相机提示「找不到固件更新」

- 确认文件位于 **卡槽 1 根目录** 且文件名正确（`S5___V30.BIN` 或还原时的 `S5___V29.bin`）。
- 根目录条目保持 ≤ 16 个；macOS 用户弹出卡前务必执行：

```bash
dot_clean /Volumes/<你的SD卡名>
```
