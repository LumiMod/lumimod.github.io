export type PluginCategory = 'color' | 'video' | 'monitor' | 'workflow' | 'wireless';

export interface PluginItem {
  id: string;
  file: string;
  category: PluginCategory;
  base: 'BASE' | 'NET';
  badge?: 'DEFAULT' | 'BETA' | 'NET';
  name: { zh: string; en: string };
  summary: { zh: string; en: string };
  specs: { zh: string[]; en: string[] };
}

export const plugins: PluginItem[] = [
  {
    id: 'lut17',
    file: 'lut17.s5p',
    category: 'color',
    base: 'BASE',
    badge: 'DEFAULT',
    name: { zh: '实时 3D LUT 直出与监看', en: 'Real-Time 3D LUT & JPEG' },
    summary: {
      zh: 'SD 卡直读 .S5L / .VLT / .CUB，支持 17³ / 33³ 高精度机内直出 JPEG、取景实时预览、强度调节、格调自动匹配与复古日期水印。',
      en: 'Reads .S5L / .VLT / .CUB directly from SD card. Supports 17³ / 33³ in-camera JPEG baking (~450ms/24MP), live EVF preview, opacity control, and quartz date stamp.',
    },
    specs: {
      zh: ['17³ / 33³ 精度', '24MP ≈ 450 ms', '支持实体键快切'],
      en: ['17³ / 33³ LUT', '24MP ≈ 450 ms', 'Custom Fn binding'],
    },
  },
  {
    id: 'v_patch',
    file: 'v_patch.s5p',
    category: 'video',
    base: 'BASE',
    badge: 'DEFAULT',
    name: { zh: '视频规格与不限时录制', en: '6K Open Gate & Unlimited REC' },
    summary: {
      zh: '解除 30 分钟单段录制上限，新增 MOV 6K 3:2 片门全开 23.98p、5.9K（可选 250M/265M）、4K / C4K / 4:3 变形 400M ALL-I 与 1080p 200M ALL-I。',
      en: 'Removes the 30-minute recording limit and unlocks MOV 6K 3:2 Open Gate 23.98p, 5.9K (up to 265M), 4K/C4K/Anamorphic 400M ALL-I, and 1080p 200M ALL-I.',
    },
    specs: {
      zh: ['6K 3:2 Open Gate', '400M 10-bit ALL-I', '解除 30 分钟限制'],
      en: ['6K 3:2 Open Gate', '400M 10-bit ALL-I', 'No 30-min cap'],
    },
  },
  {
    id: 'wfm',
    file: 'wfm.s5p',
    category: 'monitor',
    base: 'BASE',
    name: { zh: '硬件波形图与矢量示波器', en: 'Hardware Waveform & Vectorscope' },
    summary: {
      zh: '直驱机身硬件示波器（零 CPU 像素负担），支持亮度波形图与矢量示波器、多尺寸、透明度调节、四角停靠与拍照/回放自动避让。',
      en: 'Drives native hardware scopes with zero CPU pixel overhead. Supports Luma Waveform & Vectorscope, 3 sizes, hardware alpha, corner docking, and auto-hide.',
    },
    specs: {
      zh: ['硬件直驱零负担', '波形 / 矢量双模', 'LCD / EVF 自适应'],
      en: ['Zero-CPU hardware', 'WFM & Vectorscope', 'LCD / EVF adaptive'],
    },
  },
  {
    id: 'cinhud',
    file: 'cinhud.s5p',
    category: 'monitor',
    base: 'BASE',
    name: { zh: '电影录制监控 HUD', en: 'Cinema Tally & Telemetry HUD' },
    summary: {
      zh: '提供醒目录制红框（REC Tally）、多画幅参考线（含 3:2 Open Gate 自适应）、机身温度监控、高温告警与超长录制计时。',
      en: 'Adds a clear red REC tally frame, multi-aspect frame markers (including 3:2 Open Gate), real-time thermal telemetry, overheat warning, and extended timer.',
    },
    specs: {
      zh: ['REC 录制红框', '多画幅参考线', '实时温控告警'],
      en: ['Red REC tally', 'Aspect markers', 'Thermal monitor'],
    },
  },
  {
    id: 'dualiso',
    file: 'dualiso.s5p',
    category: 'video',
    base: 'BASE',
    name: { zh: '手动双原生 ISO 锁定', en: 'Manual Dual Native ISO Lock' },
    summary: {
      zh: '在机身内直接手动锁定低增益（Low）或高增益（High）双原生 ISO 电路，满足视频拍摄与弱光环境下对底噪一致性的严苛要求。',
      en: 'Manually lock the sensor to Low or High Dual Native ISO gain circuit directly in-camera for predictable noise floor in cinema and low-light workflows.',
    },
    specs: {
      zh: ['LOW / HIGH 锁定', '视频底噪一致', '零性能开销'],
      en: ['LOW / HIGH lock', 'Consistent noise', 'Zero overhead'],
    },
  },
  {
    id: 'flash',
    file: 'flash.s5p',
    category: 'workflow',
    base: 'BASE',
    name: { zh: '闪光灯四合一优化', en: '4-in-1 Flash Optimization' },
    summary: {
      zh: '大幅缩短外接闪光灯 TTL 快门时滞、解除挂灯 60fps 取景锁频（支持 120Hz）、修复 M 档高速连拍锁速，并支持 Fn2 环境光实时预览。',
      en: 'Reduces external TTL shutter lag, unlocks 120Hz live view with flash mounted, fixes M-mode burst rate throttle, and adds Fn2 ambient preview.',
    },
    specs: {
      zh: ['缩短 TTL 时滞', '解除 60fps 锁频', 'M 档连拍解限'],
      en: ['Lower TTL lag', '120Hz EVF unlock', 'M-mode burst fix'],
    },
  },
  {
    id: 'lumixlab',
    file: 'lumixlab.s5p',
    category: 'wireless',
    base: 'NET',
    badge: 'NET',
    name: { zh: '官方 LUMIX Lab App 兼容', en: 'Official LUMIX Lab Bridge' },
    summary: {
      zh: '搭配 DEVKIT_NET 底座，让初代 S5 兼容松下官方 LUMIX Lab App，支持 BLE 蓝牙配对、USB-C 有线与独立 Wi-Fi 热点传图及传 LUT。',
      en: 'Requires DEVKIT_NET base. Connects DC-S5 to the official Panasonic LUMIX Lab App via BLE pairing, USB-C tether, or standalone Wi-Fi hotspot for photo/LUT sync.',
    },
    specs: {
      zh: ['需 DEVKIT_NET', 'BLE + Wi-Fi 传图', '直传手机 LUT'],
      en: ['Requires NET base', 'BLE + Wi-Fi sync', 'Mobile LUT push'],
    },
  },
  {
    id: 'sfx',
    file: 'sfx.s5p',
    category: 'workflow',
    base: 'BASE',
    name: { zh: '28 槽提示音与对焦静音', en: '28-Slot Audio & AF Mute' },
    summary: {
      zh: '一键彻底静音半按合焦提示音，并支持从 SD 卡 SFX\\00.WAV~27.WAV 加载自定义 16-bit PCM 音效（自动重采样至 48 kHz，最长 3 秒）。',
      en: 'One-toggle AF beep mute plus full 28-slot custom camera sound replacement from SD card SFX\\00.WAV–27.WAV (auto-resampled to 48 kHz, up to 3.0s).',
    },
    specs: {
      zh: ['合焦音一键静音', '28 槽全映射', 'WAV 自动重采样'],
      en: ['AF beep mute', 'All 28 slots', 'Auto 48 kHz WAV'],
    },
  },
  {
    id: 'spktr',
    file: 'spktr.s5p',
    category: 'color',
    base: 'BASE',
    badge: 'BETA',
    name: { zh: '全光谱物理胶片引擎', en: 'Spectral Film Emulation Engine' },
    summary: {
      zh: 'Beta 级机内物理胶片模拟引擎，基于光谱响应与胶片密度模型在机身内直出更具模拟质感的照片（需配合 SPK\\ 资产包）。',
      en: 'Beta in-camera physical film simulation engine driven by spectral response and film density modeling (requires SPK\\ asset pack on SD card).',
    },
    specs: {
      zh: ['全光谱物理建模', '机内直出', 'Beta 实验特性'],
      en: ['Spectral modeling', 'In-camera render', 'Beta feature'],
    },
  },
  {
    id: 'menu_bg',
    file: 'menu_bg.s5p',
    category: 'workflow',
    base: 'BASE',
    name: { zh: '原生菜单自定义壁纸', en: 'Custom Menu Wallpaper' },
    summary: {
      zh: '为松下原生深色菜单注入 960×640 自定义背景图（.S5B 格式），退回取景画面时自动零功耗休眠，不影响拍摄性能。',
      en: 'Injects custom 960×640 (.S5B) background images into the native Panasonic menu UI. Sleeps with zero overhead during live view.',
    },
    specs: {
      zh: ['960×640 .S5B', '取景零功耗休眠', '配套转换脚本'],
      en: ['960×640 .S5B', 'Zero live-view cost', 'CLI converter'],
    },
  },
  {
    id: 'shutoff',
    file: 'shutoff.s5p',
    category: 'workflow',
    base: 'BASE',
    name: { zh: '关机快门帘保护', en: 'Power-Off Shutter Curtain Shield' },
    summary: {
      zh: '关机时自动闭合机械快门帘以减少更换镜头时的传感器进灰风险，类似旗舰机型的传感器防尘保护逻辑。',
      en: 'Closes the mechanical shutter curtain on power-off to help shield the full-frame sensor from dust during lens swaps.',
    },
    specs: {
      zh: ['换镜防尘保护', '无感自动触发', '轻量常驻'],
      en: ['Sensor dust shield', 'Automatic trigger', 'Ultra lightweight'],
    },
  },
  {
    id: 'sd_fix',
    file: 'sd_fix.s5p',
    category: 'workflow',
    base: 'BASE',
    name: { zh: 'SD 卡稳定性与兼容修复', en: 'SD Card Stability Patch' },
    summary: {
      zh: '优化高码率写入与部分第三方 SD 卡的兼容性，减少长时间连拍或高码率视频录制时的异常中断。',
      en: 'Improves high-bitrate write stability and third-party SD card compatibility during sustained bursts and high-bitrate video capture.',
    },
    specs: {
      zh: ['高码率稳定', '日常推荐启用', '极小内存占用'],
      en: ['High-bitrate safe', 'Recommended', 'Tiny footprint'],
    },
  },
  {
    id: 'netssh',
    file: 'netssh.s5p',
    category: 'wireless',
    base: 'NET',
    badge: 'NET',
    name: { zh: '无线 SSH 调试通道', en: 'Wireless SSH Debug Shell' },
    summary: {
      zh: '面向开发者与进阶用户的 CPU3 Linux 无线调试开关，未开启网络开关时严格零功耗开销（需 DEVKIT_NET 底座）。',
      en: 'Developer-focused CPU3 Linux wireless SSH access over camera Wi-Fi. Strictly zero overhead when disabled (requires DEVKIT_NET base).',
    },
    specs: {
      zh: ['需 DEVKIT_NET', '开发者调试', '关闭即零开销'],
      en: ['Requires NET base', 'Dev debugging', 'Zero idle cost'],
    },
  },
];

export const presets = {
  daily: {
    id: 'daily',
    name: { zh: '模板 A · 日常拍照轻装', en: 'Preset A · Daily Photography' },
    desc: { zh: '默认推荐，适合街拍与日常直出，仅需标准底座', en: 'Recommended everyday photo setup on Standard Base' },
    files: ['lut17.s5p', 'v_patch.s5p', 'sfx.s5p', 'shutoff.s5p', 'sd_fix.s5p'],
  },
  cinema: {
    id: 'cinema',
    name: { zh: '模板 B · 视频创作增强', en: 'Preset B · Cinema & Video' },
    desc: { zh: '6K 片门全开 + 硬件波形图 + 红框 HUD + 双原生 ISO 锁定', en: '6K Open Gate, hardware scopes, REC tally HUD, Dual Native ISO lock' },
    files: ['lut17.s5p', 'v_patch.s5p', 'wfm.s5p', 'cinhud.s5p', 'dualiso.s5p'],
  },
  wireless: {
    id: 'wireless',
    name: { zh: '模板 C · 全能无线联机', en: 'Preset C · Full Wireless Suite' },
    desc: { zh: '需刷入 DEVKIT_NET 底座，包含 LUMIX Lab 与闪光灯优化', en: 'Requires DEVKIT_NET base; adds LUMIX Lab App & flash optimization' },
    files: ['lut17.s5p', 'v_patch.s5p', 'sfx.s5p', 'menu_bg.s5p', 'flash.s5p', 'lumixlab.s5p', 'netssh.s5p'],
  },
} as const;
