---
title: Luminol Install, Base & Rescue
description: Reversible Ver 3.0 → Ver 2.0 base firmware architecture, mandatory EEPROM backup, and CLI steps.
---

Most users should deploy via **[LumixTool](/en/docs/lumixtool-guide)**. If you prefer the CLI or want to understand the safety architecture, follow below.

## Reversible by Design

- **Flash Once**: Installer presents `Ver. 3.0` (`S5___V30.BIN`) to pass official `V2.90` checks, then installs as **`Ver. 2.0`** — allowing official `S5___V29.bin` to flash back to stock anytime.
- **Standard Base (`DEVKIT_BASE`)** touches only `[03] program` (47/48 partitions bit-identical).
- **Network Base (`DEVKIT_NET`)** adds 4 bridge files in `[30] rootfs1` for `lumixlab` / `netssh`.
- **Pull-Card Stock & Crash Fuse**: All plugins live on SD (`A:\S5_DK.BIN`, `A:\MODS\`). Pull the card to return to stock; 2 consecutive abnormal reboots auto-trip safe mode.

:::danger[Two Absolute Rules]
1. **Never place `MC801e.upd` on any SD card root** (bypasses factory calibration protection). Channel 4 rescue uses `MC801.upd` exclusively.
2. **Never power off, pull the battery, or eject the SD card during flashing.** Use an official battery ≥ 80% and keep Slot 1 root clean (run `dot_clean` on macOS).
:::

## 4-Step CLI Deployment

```bash
# 1. Probe camera & back up 512 KiB live EEPROM (store offline!)
python3 tools/s5_usb_deploy.py probe
python3 tools/s5_usb_deploy.py backup-eeprom --out-dir ./my_s5_eeprom_backup

# 2. Stage SD card with 90 MB readback SHA-256 verification
python3 tools/deploy_sd.py stage-first-flash --target /path/to/sd_card

# 3. Pure-RAM unlock, then run the camera's official update menu
python3 tools/s5_usb_deploy.py unlock-flash --backup-dir ./my_s5_eeprom_backup

# 4. Daily SD-only hot updates (never re-flash)
python3 tools/deploy_sd.py sync-mods --target /path/to/sd_card
```
