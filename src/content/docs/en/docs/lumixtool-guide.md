---
title: LumixTool GUI & One-Click Luminol Installer
description: Connect DC-S5 via Windows, macOS, or Android OTG for RAM-only tweaks or guided Luminol deployment.
---

**LumixTool** is LumiMod's 100% offline graphical toolkit — no Python setup required.

Download from [LumixTool Releases](https://github.com/LumiMod/LumixTool/releases):
- **Windows (x64)**: Extract to Desktop or Documents and run `LumixTool.exe`
- **macOS (Beta)**: Native IOKit USB — no extra driver needed
- **Android (OTG)**: Install APK and connect via USB OTG cable

## 1. Enter Service Mode

1. Power **OFF** the camera.
2. Hold **`PLAY` + `AF-ON`** simultaneously.
3. Flip Power **ON** while holding both keys, then plug in a **USB 2.0 cable** (`04DA:2370`).
4. On Windows first run, open **Connect Camera** and click **One-Click Install Driver**.

## 2. Zero-Flash Safe Tools (RAM Only)

All changes live in volatile RAM and clear completely when you remove the battery:
- **Real-Time LUT**: Activate JPEG LUT baking or export `.VLT` for SD card.
- **Open Gate Unlock**: One-click 6K 3:2, 5.9K 16:9, and unlimited recording.
- **Custom Sounds**: Replace any of the 28 mapped camera audio slots.

## 3. Guided Luminol Installer & Maintenance

Inside LumixTool's **Maintenance** section, you can deploy and maintain Luminol without touching the CLI:
- **One-Click SD Extension**: Load Luminol plugins from SD card without flashing a full firmware image.
- **Safe Firmware Update**: Verifies base firmware safety (Safe-Updater) and guides you through the official update menu.
- **EEPROM Calibration Backup**: Read-only backup of your unique 512 KiB factory calibration.
- **Restore Stock**: Built-in official firmware restore and `MC801.upd` rescue guide.
