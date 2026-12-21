---
title: SD Card Layout & Plugins
description: SD directory structure, LIST.TXT whitelist format, and in-camera controls.
---

## SD Card Directory Layout (Slot 1 `A:\` Primary)

```text
A:\
├── S5_DK.BIN            # Luminol core runtime (required)
├── S5_UD_A.BIN / B.BIN  # Persisted settings & pairing data
├── MODS\
│   ├── LIST.TXT         # Explicit plugin whitelist
│   └── *.s5p            # Plugin binaries
├── LUT\                 # lut17 LUTs (.S5L / .VLT / .CUB)
├── SFX\                 # sfx sounds (00.WAV ~ 27.WAV)
├── BG\                  # menu_bg wallpapers (*.S5B)
└── SPK\                 # spktr physical film assets
```

:::note[FAT32 8.3 Filenames]
FAT32 cards (`≤ 32 GB`) require 8.3 ASCII filenames (e.g. `PORTRA4.S5L`). exFAT cards (`> 32 GB`) allow longer names, though short ASCII names remain recommended.
:::

## In-Camera Menu

Open **`MENU → Setup (Wrench) → Others → Luminol`**:
- **D-Pad / Joystick**: Navigate tabs and options
- **Front / Rear Dials**: Adjust values
- **`SET` / `AF-ON`**: Toggle or confirm
- **`Q.MENU` / `BACK` / Half-Shutter**: Save and return to live view

## Configuring `LIST.TXT`

Only `.s5p` modules listed in `A:\MODS\LIST.TXT` load. Prefix with `#` to disable, or generate your file visually in [Plugins Builder](/en/plugins):

```text
# Daily Photography (Recommended)
lut17.s5p
v_patch.s5p
sfx.s5p
shutoff.s5p
sd_fix.s5p
```
