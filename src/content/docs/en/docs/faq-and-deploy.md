---
title: FAQ & Troubleshooting
description: Fixes for USB service-mode disconnects, WinUSB/Zadig, Windows launch issues, and firmware detection.
---

## USB Service Mode Disconnects (`04DA:2370`)

- Always use a **USB 2.0 cable** or **USB 2.0 port / hub** (USB 3.0 can repeatedly reset the service-mode stack).
- Service mode auto-powers off after **4–7 minutes** of inactivity.

### Manual Windows Driver (Zadig)
1. Enable `Options → List All Devices` in **Zadig**.
2. Select `04DA 2370` (Interface 0), choose **`WinUSB`**, and install.

### macOS Exclusive USB Error
Quit **Image Capture**, **Photos**, and **LUMIX Tether** before connecting.

## `LumixTool.exe` Exits Silently on Windows

Move the extracted folder to **Desktop** or **Documents**, or grant `Users` read/execute access:

```bat
icacls "F:\YourFolder" /grant *S-1-5-32-545:(OI)(CI)RX
```

## Camera Says "No Firmware Update Found"

- Ensure `S5___V30.BIN` (or `S5___V29.bin`) is in **Slot 1 root** with ≤ 16 root entries.
- On macOS, run `dot_clean /Volumes/<SD_NAME>` before ejecting.
