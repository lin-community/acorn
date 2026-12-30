(() => {
  "use strict";

  const I18N = {
    en: {
      "meta.title": "acorn 0.1.1 · Pure-Lin 7z-Class Archiver & Self-Healing Vault | Lin Programming Language",
      "meta.desc": "Built with Lin Programming Language (Lin Lang): 100% Pure-Lin (0 FFI) modern 7z-class archiver, library, and CLI with Zstd/LZ4/Brotli/Gzip solid compression, Argon2id + AES-256-GCM + BLAKE3 encryption, and Reed-Solomon self-healing recovery records.",
      "nav.skip": "Skip to content",
      "nav.quickstart": "Quickstart",
      "nav.features": "Capabilities",
      "nav.builder": "Builder",
      "nav.benchmarks": "Benchmarks",
      "nav.architecture": "Format & Layers",
      "nav.cli": "CLI & Universe",
      "hero.release": "v0.1.1 · 100% Pure-Lin (0 FFI)",
      "hero.badge": "Lin >= 0.22.0-rc.1 · Apache-2.0",
      "hero.title": "Self-healing archives, armored in Pure Lin.",
      "hero.lead": "The 4th flagship in the Lin Forest Universe: a zero-FFI, 7z-class archiver, library, and CLI uniting Zstd/LZ4/Brotli/Gzip solid compression, Argon2id + hardware AES-256-GCM + BLAKE3 encryption, and Reed-Solomon bit-rot recovery in one 6.69 MiB binary.",
      "hero.ctaPrimary": "Configure Command",
      "hero.tabCli": "CLI",
      "hero.tabApi": "Lin API",
      "hero.tabHeal": "Self-Heal",
      "hero.foot.cli.tag": "3-line Vault & Recovery",
      "hero.foot.cli.hint": "Solid Zstd · Argon2id + AES-256-GCM · 5% RS parity",
      "hero.foot.api.tag": "Pure-Lin Library API",
      "hero.foot.api.hint": "Zero FFI · Native + wasm32-wasi · --race clean",
      "hero.foot.heal.tag": "Bit-Rot Self-Healing",
      "hero.foot.heal.hint": "Heals 3 corrupted sectors in 3.61 ms · 100% BLAKE3 match",
      "kpi.bin": "Zero-FFI Single Binary",
      "kpi.cold": "Cold Start (Median)",
      "kpi.lz4": "LZ4 Unpack (8 MiB CLI)",
      "kpi.heal": "3-Block RS Self-Heal",
      "features.eyebrow": "01 / ABSORB VS REFUSE",
      "features.title": "Modern archival DNA. Zero legacy footguns.",
      "features.sub": "Absorbing 7z solid compression, WinRAR Reed-Solomon repair, and ouch CLI ergonomics while refusing CRC32-only integrity, legacy KDFs, Zip-Slip, and decompression bombs.",
      "hl.1.title": "5 Pure-Lin Codecs + Solid Mode",
      "hl.1.desc": "Pluggable Zstd, LZ4, Brotli, Gzip, and Store with M:N Lin fiber chunk parallelism and 7z-style --solid extension sorting (27.76x ratio on source trees, 6x smaller than tar.gz).",
      "hl.2.title": "Argon2id + Hardware AES-256-GCM",
      "hl.2.desc": "Fail-closed OS CSPRNG salt & nonce, per-chunk structured AAD blocking reordering & truncation, --hide-names encrypted manifest (-mhe), BLAKE3 tree digests, and volatile Zeroize.",
      "hl.3.title": "Reed-Solomon Bit-Rot Self-Healing",
      "hl.3.desc": "Built on NEON GF(2^8) Cauchy RS (erasure): embed 1-50% parity + mirrored metadata footer so acorn repair automatically heals corrupted headers, data sectors, and footers in milliseconds.",
      "hl.4.title": "Fail-Closed Security & 7 Formats",
      "hl.4.desc": "Auto-detects .acorn, .zip, .tar, .tar.gz, .tar.zst, .tar.lz4, and .tar.br while rejecting Zip-Slip, Windows drive/UNC/reserved names, symlink pivots, and decompression bombs.",
      "builder.eyebrow": "02 / INTERACTIVE BUILDER",
      "builder.title": "Command & Recovery-Record Configurator",
      "builder.sub": "Tune format, codec, solid packing, AES-256-GCM encryption, and Reed-Solomon parity to preview exact block resilience, CLI workflows, and Lin PackOptions code.",
      "builder.reset": "Reset Defaults",
      "builder.format": "1. Archive Format",
      "builder.codec": "2. Codec & Compression Level",
      "builder.recovery": "3. Reed-Solomon Recovery Record",
      "builder.security": "4. Mode, Vault & Limits",
      "builder.cliOut": "Generated CLI Workflow",
      "builder.apiOut": "Equivalent Lin Library Call",
      "opt.solid.title": "--solid",
      "opt.solid.desc": "Cross-file LZ77 dictionary",
      "opt.enc.title": "AES-256-GCM",
      "opt.enc.desc": "Argon2id + --password-env",
      "opt.hide.title": "--hide-names",
      "opt.hide.desc": "Encrypted file-list (-mhe)",
      "opt.strict.title": "Strict Budget",
      "opt.strict.desc": "--max-bytes 64MiB cap",
      "bench.eyebrow": "03 / HONEST SAME-MACHINE BENCHMARKS",
      "bench.title": "Measured throughput, compression ratio & repair speed",
      "bench.sub": "Apple M6 (12 cores, 32 GiB RAM, macOS 27.3 arm64), Lin 0.22.0-rc.1 --opt speed, exact 1 MiB & 8 MiB mixed source-code corpus, median of 5 runs.",
      "bench.tab.pack": "1 MiB Pack",
      "bench.tab.unpack": "1 MiB Unpack",
      "bench.tab.bulk": "8 MiB + AES-GCM",
      "bench.col.tool": "Tool / Mode",
      "bench.col.size": "Archive Size",
      "bench.col.ratio": "Ratio",
      "bench.col.pack": "Pack (CLI)",
      "bench.col.unpack": "Unpack (CLI)",
      "bench.col.notes": "Verified Highlight",
      "bench.footnote": "Honest methodology: CLI rows include full process startup (1.74 ms for acorn), disk I/O, and BLAKE3 integrity hashing. On the 1 MiB 16-file source tree, acorn --solid Zstd L3 is 6.0x smaller and 2.38x faster than /usr/bin/tar -czf. In-process C libzstd (Python 3.14 memory-to-memory, zero spawn/I/O) runs at 4751.5 / 11183.5 MiB/s; CLI-to-CLI Python libzstd is 89.3 / 90.8 MiB/s. Standard OWASP Argon2id (19 MiB, t=2) deliberately adds ~150 ms brute-force resistance per archive open.",
      "arch.eyebrow": "04 / ACRN V1 FORMAT & LAYERS",
      "arch.title": "Binary layout & acyclic Pure-Lin architecture",
      "arch.sub": "Every byte from Header through Manifest is covered by a 256-bit BLAKE3 root, optional AES-256-GCM per-chunk AAD, and optional Cauchy Reed-Solomon parity with mirrored metadata.",
      "arch.badge": "0 FFI · WASI & Native 0w",
      "cli.eyebrow": "05 / CLI & LIN FOREST UNIVERSE",
      "cli.title": "Zero-friction CLI & ecosystem companions",
      "cli.sub": "Install via Lin, embed directly as a pure library, or pair acorn with Lin, grove, and arbor.",
      "desk.eyebrow": "DESKTOP INTEGRATION · ZERO ROOT",
      "desk.title": "Install & Right-Click Menu (Windows / macOS / Linux · UOS · Kylin)",
      "desk.sub": "One user-space command registers file associations and native context menus (Compress, Extract, Verify, Repair) with 100% reversible uninstall and zero UAC/sudo.",
      "desk.tab.uos": "UOS / Deepin",
      "desk.tab.kylin": "Kylin (Peony)",
      "uni.eyebrow": "LIN FOREST UNIVERSE",
      "uni.title": "Four flagships, one Pure-Lin foundation",
      "footer.copy": "Apache-2.0 · Built for Lin >= 0.22.0-rc.1",
      "footer.packages": "Packages",
      "common.copy": "Copy",
      "common.copied": "Copied",
      "toast.copied": "Copied to clipboard!"
    },
    zh: {
      "meta.title": "acorn 0.1.1 (橡果) · 纯 Lin 现代 7z 级自愈归档引擎 | Lin Lang 编程语言",
      "meta.desc": "基于 Lin Programming Language (Lin Lang) 构建的 100% 纯 Lin（零 FFI）现代 7z 级归档库与 CLI：ACRN v1 分块/固实多算法容器（Zstd/LZ4/Brotli/Gzip/Store）、Argon2id + 硬件 AES-256-GCM + BLAKE3 认证加密、Reed-Solomon 比特腐烂自愈恢复记录与 Zip/Tar 兼容。",
      "nav.skip": "跳转到正文",
      "nav.quickstart": "快速开始",
      "nav.features": "核心能力",
      "nav.builder": "命令构建器",
      "nav.benchmarks": "实测基准",
      "nav.architecture": "格式与架构",
      "nav.cli": "CLI 与森林宇宙",
      "hero.release": "v0.1.1 · 100% 纯 Lin（0 FFI）",
      "hero.badge": "Lin >= 0.22.0-rc.1 · Apache-2.0",
      "hero.title": "纯 Lin 锻造，\n可自愈的现代归档保险库。",
      "hero.lead": "Lin 森林宇宙第 4 座旗舰（橡果 acorn）：单二进制 6.69 MiB 零 FFI，融合 Zstd/LZ4/Brotli/Gzip 固实压缩、Argon2id + 硬件 AES-256-GCM + BLAKE3 认证加密与 Reed-Solomon 纠删自愈恢复记录。",
      "hero.ctaPrimary": "定制归档命令",
      "hero.tabCli": "终端 CLI",
      "hero.tabApi": "Lin 库调用",
      "hero.tabHeal": "比特自愈",
      "hero.foot.cli.tag": "3 行加密与自愈归档",
      "hero.foot.cli.hint": "固实 Zstd · Argon2id + AES-256-GCM · 5% RS 冗余",
      "hero.foot.api.tag": "纯 Lin 库 API",
      "hero.foot.api.hint": "零 FFI · 原生与 wasm32-wasi 0 警告 · --race 通过",
      "hero.foot.heal.tag": "比特腐烂自动修复",
      "hero.foot.heal.hint": "3.61 ms 修复 3 个损毁扇区 · 100% BLAKE3 逐字节一致",
      "kpi.bin": "零 FFI 单二进制体积",
      "kpi.cold": "冷启动中位耗时",
      "kpi.lz4": "LZ4 解包吞吐（8 MiB）",
      "kpi.heal": "3 扇区损毁自愈耗时",
      "features.eyebrow": "01 / 吸收与拒绝",
      "features.title": "吸收经典之长，拒绝历史技术债。",
      "features.sub": "融合 7z 固实压缩与隐藏文件名、WinRAR 恢复记录、ouch 极简 CLI 体验，同时坚决拒绝纯 CRC32 校验、弱 KDF、Zip-Slip 穿越与解压炸弹。",
      "hl.1.title": "5 大纯 Lin 算法 + 固实模式",
      "hl.1.desc": "内置 Zstd、LZ4、Brotli、Gzip 与 Store，支持 Lin M:N 纤程多核分块并行及 7z 风格 --solid 扩展名排序（源码树压缩率达 27.76x，体积仅为 tar.gz 的 1/6）。",
      "hl.2.title": "Argon2id + 硬件 AES-256-GCM",
      "hl.2.desc": "严格 OS CSPRNG 盐与随机数（绝不降级），分块 AAD 绑定防重排/截断，--hide-names 隐藏文件列表（-mhe），BLAKE3 校验树与 volatile Zeroize 内存清零。",
      "hl.3.title": "Reed-Solomon 比特腐烂自愈",
      "hl.3.desc": "基于纯 Lin NEON GF(2^8) 柯西纠删码（erasure）：可选 1-50% 恢复记录与双镜像头尾，acorn repair 可在毫秒级自动修复损毁的文件头、数据块与尾注。",
      "hl.4.title": "默认拒止安全 + 7 种格式兼容",
      "hl.4.desc": "自动识别 .acorn/.zip/.tar/.tar.gz/.tar.zst/.tar.lz4/.tar.br，统一拦截 Zip-Slip、Windows 盘符/保留设备名、符号链接逃逸与解压比率炸弹。",
      "builder.eyebrow": "02 / 交互式配置器",
      "builder.title": "命令行与 Reed-Solomon 恢复记录构建器",
      "builder.sub": "自由组合容器格式、压缩算法、固实模式、AES-256-GCM 加密与 RS 冗余比例，实时预览条带容错能力、CLI 命令与等价 Lin 代码。",
      "builder.reset": "重置默认",
      "builder.format": "1. 容器格式",
      "builder.codec": "2. 压缩算法与等级",
      "builder.recovery": "3. Reed-Solomon 恢复记录冗余度",
      "builder.security": "4. 模式、加密保险库与安全预算",
      "builder.cliOut": "生成的 CLI 工作流",
      "builder.apiOut": "等价 Lin 标准库调用",
      "opt.solid.title": "--solid 固实模式",
      "opt.solid.desc": "跨文件共享 LZ77 字典",
      "opt.enc.title": "AES-256-GCM 加密",
      "opt.enc.desc": "Argon2id + 环境变量密码",
      "opt.hide.title": "--hide-names",
      "opt.hide.desc": "加密文件列表（-mhe）",
      "opt.strict.title": "严格解压预算",
      "opt.strict.desc": "--max-bytes 64MiB 上限",
      "bench.eyebrow": "03 / 同机诚实性能基准",
      "bench.title": "真实测量的吞吐、压缩率与自愈速度",
      "bench.sub": "Apple M6（12 核、32 GiB RAM、macOS 27.3 arm64），Lin 0.22.0-rc.1 --opt speed，1 MiB 与 8 MiB 混合源码语料，5 轮中位数。",
      "bench.tab.pack": "1 MiB 打包",
      "bench.tab.unpack": "1 MiB 解包",
      "bench.tab.bulk": "8 MiB + AES-GCM",
      "bench.col.tool": "工具 / 模式",
      "bench.col.size": "归档体积",
      "bench.col.ratio": "压缩比",
      "bench.col.pack": "打包（CLI）",
      "bench.col.unpack": "解包（CLI）",
      "bench.col.notes": "实测亮点",
      "bench.footnote": "诚实说明：CLI 行均包含完整进程启动（acorn 中位 1.74 ms）、磁盘读写与 BLAKE3 完整性校验。在 1 MiB 16 文件源码树上，acorn --solid Zstd L3 比系统 /usr/bin/tar -czf 体积小 6.0 倍、打包快 2.38 倍。纯内存 Python 3.14 C libzstd（无进程启动/IO）为 4751.5 / 11183.5 MiB/s；同等 CLI 端到端 Python libzstd 为 89.3 / 90.8 MiB/s。OWASP 标准 Argon2id（19 MiB, t=2）刻意提供约 150 ms 抗暴力破解延迟。",
      "arch.eyebrow": "04 / ACRN V1 格式与分层架构",
      "arch.title": "二进制布局与零循环纯 Lin 分层",
      "arch.sub": "从 64B Header 到 Manifest 全域由 256 位 BLAKE3 根哈希保护，支持每块 AES-256-GCM AAD 绑定与带双镜像头尾的柯西 Reed-Solomon 纠删恢复区。",
      "arch.badge": "0 FFI · 原生与 WASI 0 警告",
      "cli.eyebrow": "05 / CLI 与 Lin 森林宇宙",
      "cli.title": "零摩擦命令行与森林生态伙伴",
      "cli.sub": "一行命令安装 CLI，或直接作为纯 Lin 库嵌入项目，与 Lin、grove、arbor 协同构建全栈工程。",
      "desk.eyebrow": "桌面集成 · 零 Root / 零管理员权限",
      "desk.title": "一键安装与右键菜单（Windows / macOS / Linux · 统信 UOS · 银河麒麟）",
      "desk.sub": "纯用户态注册 .acorn 文件关联与原生右键菜单（压缩、解压、校验与自愈修复），100% 支持干净卸载，无需 sudo 或 UAC 提权。",
      "desk.tab.uos": "统信 UOS / Deepin",
      "desk.tab.kylin": "银河麒麟 Kylin",
      "uni.eyebrow": "LIN 森林宇宙",
      "uni.title": "四大旗舰，同根纯 Lin",
      "footer.copy": "Apache-2.0 · 面向 Lin >= 0.22.0-rc.1 构建",
      "footer.packages": "包索引",
      "common.copy": "复制",
      "common.copied": "已复制",
      "toast.copied": "已复制到剪贴板！"
    }
  };

  const HERO_TABS = {
    cli: {
      kind: "sh",
      code: `$ export ACORN_PW="strong-passphrase"\n$ acorn a --solid --recovery 5 --password-env ACORN_PW --hide-names vault.acorn src/\n$ acorn t --password-env ACORN_PW vault.acorn && acorn x -o out/ vault.acorn`
    },
    api: {
      kind: "lin",
      code: `import acorn\nlet bytes = try acorn.Pack(entries, .{ codec: .Zstd; solid: true; recoveryPercent: 5 })\nlet files = try acorn.Extract(bytes.AsSlice(), acorn.ExtractOptions.Default())`
    },
    heal: {
      kind: "sh",
      code: `$ acorn t damaged.acorn  # FAIL: 3 corrupted blocks (repairable=true)\n$ acorn r damaged.acorn  # REPAIRED: 3/84 blocks in 3.61 ms (BLAKE3 100%)\n$ acorn x -o restored/ damaged.acorn`
    }
  };

  const FORMATS = [
    { id: "acorn", label: ".acorn" },
    { id: "zip", label: ".zip" },
    { id: "tar.zst", label: ".tar.zst" },
    { id: "tar.gz", label: ".tar.gz" },
    { id: "tar.lz4", label: ".tar.lz4" },
    { id: "tar.br", label: ".tar.br" },
    { id: "tar", label: ".tar" }
  ];

  const CODECS = ["zstd", "lz4", "brotli", "gzip", "store"];
  const RECOVERY_STEPS = [0, 5, 10, 20, 50];

  const BENCH_VIEWS = {
    pack: {
      title: { en: "1 MiB Corpus — Pack Throughput (CLI End-to-End, Higher is Better)", zh: "1 MiB 语料 — 打包吞吐量（CLI 端到端，越高越好）" },
      hint: "MiB/s · Apple M6 arm64",
      unit: " MiB/s",
      rows: [
        { name: "acorn lz4", val: 174.1, acorn: true },
        { name: "acorn zstd --solid (16f)", val: 90.9, acorn: true },
        { name: "python3 libzstd CLI", val: 89.3, acorn: false },
        { name: "acorn brotli L4", val: 86.4, acorn: true },
        { name: "acorn gzip L6", val: 68.6, acorn: true },
        { name: "system gzip -6", val: 54.4, acorn: false },
        { name: "acorn zstd L3 (chunked)", val: 38.5, acorn: true },
        { name: "system tar -czf (16f)", val: 38.2, acorn: false }
      ]
    },
    unpack: {
      title: { en: "1 MiB Corpus — Unpack Throughput (CLI End-to-End, Higher is Better)", zh: "1 MiB 语料 — 解包吞吐量（CLI 端到端，越高越好）" },
      hint: "MiB/s · includes BLAKE3 verify",
      unit: " MiB/s",
      rows: [
        { name: "acorn lz4", val: 255.2, acorn: true },
        { name: "system gzip -dc", val: 209.2, acorn: false },
        { name: "acorn brotli L4", val: 193.1, acorn: true },
        { name: "acorn gzip L6", val: 186.3, acorn: true },
        { name: "acorn zstd --solid (16f)", val: 157.2, acorn: true },
        { name: "python3 libzstd CLI", val: 90.8, acorn: false },
        { name: "system tar -xzf (16f)", val: 84.4, acorn: false }
      ]
    },
    bulk: {
      title: { en: "8 MiB Bulk Throughput — Multi-Core Fibers + Hardware AES-256-GCM", zh: "8 MiB 批量吞吐 — 多核纤程 + 硬件 AES-256-GCM 加密" },
      hint: "MiB/s · CLI End-to-End",
      unit: " MiB/s",
      rows: [
        { name: "acorn lz4 unpack", val: 511.9, acorn: true },
        { name: "acorn store unpack", val: 423.5, acorn: true },
        { name: "acorn lz4 + AES-GCM unpack", val: 410.6, acorn: true },
        { name: "acorn lz4 pack", val: 400.2, acorn: true },
        { name: "acorn store + AES-GCM unpack", val: 325.0, acorn: true },
        { name: "acorn lz4 + AES-GCM pack", val: 322.9, acorn: true },
        { name: "acorn zstd L3 unpack", val: 210.6, acorn: true }
      ]
    }
  };

  const BENCH_TABLE = [
    { tool: "acorn zstd --solid (16-file tree)", size: "37.8 KiB", ratio: "27.76x", pack: "11.00 ms (90.9 MiB/s)", unpack: "6.36 ms (157.2 MiB/s)", note: { en: "6.0x smaller & 2.38x faster than tar -czf", zh: "比 tar -czf 小 6.0 倍、快 2.38 倍" }, hi: true },
    { tool: "acorn lz4 (1 MiB)", size: "393.3 KiB", ratio: "2.67x", pack: "5.74 ms (174.1 MiB/s)", unpack: "3.92 ms (255.2 MiB/s)", note: { en: "Fastest CLI pack/unpack; 511.9 MiB/s at 8 MiB", zh: "最快吞吐；8 MiB 解包达 511.9 MiB/s" }, hi: true },
    { tool: "acorn brotli L4 (1 MiB)", size: "156.3 KiB", ratio: "6.71x", pack: "11.58 ms (86.4 MiB/s)", unpack: "5.18 ms (193.1 MiB/s)", note: { en: "High ratio Pure-Lin RFC 7932", zh: "高压缩比纯 Lin RFC 7932" }, hi: true },
    { tool: "acorn gzip L6 (1 MiB)", size: "241.3 KiB", ratio: "4.35x", pack: "14.59 ms (68.6 MiB/s)", unpack: "5.37 ms (186.3 MiB/s)", note: { en: "+26% faster pack than /usr/bin/gzip -6", zh: "打包比系统 gzip -6 快 26%" }, hi: true },
    { tool: "acorn zstd L3 + 5% RS (1 MiB)", size: "150.9 KiB", ratio: "6.95x", pack: "27.14 ms (36.8 MiB/s)", unpack: "3.61 ms repair", note: { en: "Heals 3 destroyed sectors byte-for-byte", zh: "3.61 ms 逐字节修复 3 个损毁扇区" }, hi: true },
    { tool: "acorn zstd L3 + 5% RS (8 MiB)", size: "1.11 MiB", ratio: "7.20x", pack: "132.30 ms (+5.51%)", unpack: "6.07 ms repair", note: { en: "+5.51% overhead incl. mirrored BLAKE3 hashes", zh: "仅 +5.51% 空间开销，6.07 ms 自愈" }, hi: true },
    { tool: "acorn AES-256-GCM (--hide-names)", size: "138.4 KiB", ratio: "7.58x", pack: "29.67 ms (fast) / 179 ms (OWASP)", unpack: "11.32 ms / 160 ms", note: { en: "Bulk 8 MiB LZ4+AES-GCM: 410.6 MiB/s unpack", zh: "8 MiB LZ4+AES-GCM 解包 410.6 MiB/s" }, hi: true },
    { tool: "/usr/bin/gzip -6 (baseline)", size: "230.6 KiB", ratio: "4.55x", pack: "18.37 ms (54.4 MiB/s)", unpack: "4.78 ms (209.2 MiB/s)", note: { en: "macOS system C gzip", zh: "macOS 系统原生 C gzip" }, hi: false },
    { tool: "/usr/bin/tar -czf (16-file tree)", size: "227.2 KiB", ratio: "4.61x", pack: "26.16 ms (38.2 MiB/s)", unpack: "11.84 ms (84.4 MiB/s)", note: { en: "macOS bsdtar + gzip", zh: "macOS 系统 bsdtar + gzip" }, hi: false },
    { tool: "python3 compression.zstd L3", size: "35.6 KiB", ratio: "29.47x", pack: "11.20 ms (89.3 MiB/s)", unpack: "11.01 ms (90.8 MiB/s)", note: { en: "CLI end-to-end (in-proc C: 0.21 / 0.09 ms)", zh: "CLI 端到端（纯内存 C: 0.21 / 0.09 ms）" }, hi: false }
  ];

  const WIRE_SEGMENTS = [
    { name: "Header (64 B)", desc: { en: "ACRN\\x01\\x00, codec, flags, Argon2id params, CSPRNG salt + nonceSeed", zh: "ACRN\\x01\\x00 魔数、算法、标志位、Argon2id 参数与 CSPRNG 盐/随机数" }, accent: false },
    { name: "Chunk Payloads", desc: { en: "Parallel Zstd/LZ4/Brotli/Gzip chunks or --solid blocks + per-chunk AES-GCM AAD", zh: "多核并行压缩分块或 --solid 固实流 + 每块 AES-256-GCM AAD 认证" }, accent: false },
    { name: "Manifest + MAC/AEAD", desc: { en: "Chunk BLAKE3 tree root, file hashes & metadata (encrypted if --hide-names)", zh: "分块 BLAKE3 根哈希与文件清单（--hide-names 时整段 AEAD 加密）" }, accent: false },
    { name: "RS Recovery (Optional)", desc: { en: "ACRR primary meta + m Cauchy GF(2^8) parity blocks + ACRREND mirrored meta", zh: "ACRR 恢复头 + m 块柯西 GF(2^8) 校验块 + ACRREND 镜像恢复尾" }, accent: true },
    { name: "Footer (80 B)", desc: { en: "Manifest/recovery offsets, 256-bit archive BLAKE3 root, ACRNEND\\x01 trailer", zh: "清单与恢复区偏移、256 位全档 BLAKE3 根哈希与 ACRNEND\\x01 尾魔数" }, accent: false }
  ];

  const LAYERS = [
    { num: "L0", name: "acorn.core", desc: { en: "Codecs, formats, ArchiveEntry, PackOptions, KdfParams, reports, sanitized AcornError", zh: "算法/格式枚举、条目与配置结构、各类报告及脱敏 AcornError" } },
    { num: "L1", name: "acorn.security", desc: { en: "ValidateArchivePath, symlink escape/pivot checks, ExtractLimits & ratio bomb guards", zh: "Zip-Slip 路径防护、符号链接逃逸拦截与解压炸弹预算控制" } },
    { num: "L2", name: "acorn.codec", desc: { en: "Unified Store / Zstd / LZ4 / Brotli / Gzip with fail-closed DecompressBounded", zh: "5 大纯 Lin 压缩算法统一封装与增量上限解压" } },
    { num: "L2", name: "acorn.crypto", desc: { en: "Argon2id KDF, fail-closed OS CSPRNG, hardware AES-256-GCM AAD, volatile Zeroize", zh: "Argon2id 派生、CSPRNG 熵源、硬件 AES-256-GCM AAD 与内存清零" } },
    { num: "L2", name: "acorn.recovery", desc: { en: "NEON GF(2^8) Cauchy Reed-Solomon parity, BLAKE3 shard scan & footer-independent heal", zh: "NEON GF(2^8) 柯西纠删码、逐块 BLAKE3 定位与无依赖尾注自愈" } },
    { num: "L3", name: "acorn.parallel", desc: { en: "M:N Lin fiber chunk pipeline (--race clean) with zero-warning WASI fallback", zh: "多核 Lin 纤程分块管线（--race 零竞争）与 WASI 单线程回退" } },
    { num: "L4", name: "acorn.format", desc: { en: "ACRN v1 wire codec, chunked/solid writer, verifier, extractor & RS repairer", zh: "ACRN v1 二进制编解码、分块/固实写入、全链校验与自愈修复" } },
    { num: "L5", name: "acorn.compat + CLI", desc: { en: "Auto-detect .acorn/.zip/.tar.{gz,zst,lz4,br}, atomic FS writes & SIGINT cleanup", zh: "7 种主流格式兼容、原子落盘与 SIGINT/SIGTERM 优雅清理" } }
  ];

  const CLI_CARDS = [
    { title: { en: "Pack Solid + Recovery", zh: "固实压缩 + 恢复记录" }, desc: { en: "Maximum cross-file compression with 5% bit-rot self-healing.", zh: "跨文件高压缩率并内嵌 5% Reed-Solomon 自愈冗余。" }, cmd: "acorn a --solid --recovery 5 release.acorn src/" },
    { title: { en: "Encrypted Hidden Vault", zh: "加密隐藏文件名保险库" }, desc: { en: "Argon2id + AES-256-GCM with password strictly via env var.", zh: "环境变量传入密码，整份文件列表与分块全链路认证加密。" }, cmd: "acorn a --password-env ACORN_PW --hide-names vault.acorn secrets/" },
    { title: { en: "Safe Bounded Extract", zh: "限额安全解包" }, desc: { en: "Auto-detects any of 7 formats with Zip-Slip & bomb guards.", zh: "自动识别 7 种格式并强制执行字节数与防路径穿越限制。" }, cmd: "acorn x --max-bytes 256MiB -o out/ bundle.tar.zst" },
    { title: { en: "Verify Integrity", zh: "完整性与健康度校验" }, desc: { en: "Verifies BLAKE3 root, chunk AEAD tags, and RS block health.", zh: "校验 BLAKE3 根哈希、AEAD 标签并诊断受损扇区数量。" }, cmd: "acorn t --password-env ACORN_PW vault.acorn" },
    { title: { en: "Self-Heal Bit-Rot", zh: "比特腐烂自动修复" }, desc: { en: "Reconstructs damaged sectors via Cauchy RS GF(2^8) parity.", zh: "利用柯西纠删码逐字节修复损坏区块并二次验证 BLAKE3。" }, cmd: "acorn r damaged.acorn -o healed.acorn" },
    { title: { en: "Desktop Right-Click Menu", zh: "桌面右键菜单集成" }, desc: { en: "Zero-root Explorer, Finder, UOS, Kylin, KDE & GNOME menus.", zh: "零提权一键注册资源管理器、访达、统信 UOS、银河麒麟与 KDE/GNOME 右键菜单。" }, cmd: "acorn desktop install" },
    { title: { en: "Pure-Lin Desktop GUI", zh: "纯 Lin 桌面图形界面" }, desc: { en: "Zero-FFI offline app window on 127.0.0.1 with 256-bit token auth.", zh: "零 FFI 离线独立窗口，256-bit 会话令牌保护，可视化压缩/解压/校验与自愈修复。" }, cmd: "acorn gui" }
  ];

  const DESKTOP_TABS = {
    windows: {
      scope: "HKCU\\Software\\Classes (Zero UAC / User-Scope)",
      code: `$ irm https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.ps1 | iex\n$ acorn desktop install --target windows\n$ acorn desktop uninstall --target windows`,
      menus: { en: ".acorn association + Compress / Extract Here / Extract to Folder / Repair", zh: ".acorn 关联 + 使用 Acorn 压缩 / 解压到当前 / 解压到文件夹 / 校验与修复" },
      hint: { en: "Preview safely with --dry-run", zh: "支持 --dry-run 预览，0 UAC 弹窗" }
    },
    macos: {
      scope: "~/Library/Services/*.workflow (Finder Quick Actions)",
      code: `$ curl -fsSL https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.sh | sh\n$ acorn desktop install --target macos\n$ acorn desktop uninstall --target macos`,
      menus: { en: "Finder Quick Actions: Compress with Acorn & Extract with Acorn", zh: "访达快速操作：使用 Acorn 压缩 & 使用 Acorn 解压" },
      hint: { en: "Zero root · removes .workflow bundles cleanly", zh: "零 root · 卸载彻底清除 .workflow" }
    },
    uos: {
      scope: "~/.local/share/deepin/dde-file-manager/oem-menuextensions/",
      code: `$ curl -fsSL https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.sh | sh\n$ acorn desktop install --target uos\n$ acorn desktop uninstall --target uos`,
      menus: { en: "UOS / Deepin DDE File Manager: Pack / Extract / RS Repair + XDG MIME", zh: "统信 UOS / Deepin 文管右键：压缩 / 解压 / 自愈修复 + XDG MIME" },
      hint: { en: "User-space ~/.local/share · Xinchuang ready", zh: "纯用户态 ~/.local/share · 信创开箱即用" }
    },
    kylin: {
      scope: "~/.local/share/peony-extensions/ + applications/acorn.desktop",
      code: `$ curl -fsSL https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.sh | sh\n$ acorn desktop install --target kylin\n$ acorn desktop uninstall --target kylin`,
      menus: { en: "Kylin UKUI Peony menu actions + application/x-acorn MIME", zh: "银河麒麟 Peony 文管右键动作 + application/x-acorn MIME" },
      hint: { en: "User-space ~/.local/share · reversible uninstall", zh: "纯用户态 ~/.local/share · 可随时完整卸载" }
    },
    linux: {
      scope: "~/.local/share/{kio/servicemenus,nautilus/scripts,mime}/",
      code: `$ acorn desktop install --target kde     # KDE Plasma Dolphin\n$ acorn desktop install --target gnome   # GNOME Nautilus (0755 scripts)\n$ acorn desktop install --target xdg     # Universal XDG + all DEs`,
      menus: { en: "KDE Dolphin ServiceMenu + GNOME Nautilus scripts + XDG MIME", zh: "KDE Dolphin 服务菜单 + GNOME Nautilus 脚本 + XDG MIME" },
      hint: { en: "Zero sudo · auto-detects via XDG_CURRENT_DESKTOP", zh: "免 sudo · 支持 --target auto 自动识别桌面" }
    }
  };

  const UNIVERSE = [
    { name: "Lin", role: { en: "Language & Compiler", zh: "语言与零依赖编译器" }, desc: { en: "Memory-safe systems & application language with M:N fibers, SIMD, and single-binary builds.", zh: "原生编译、M:N 纤程调度、SIMD 向量化与零外部运行时依赖。" }, href: "https://linlang-dev.github.io/lin/", current: false },
    { name: "grove", role: { en: "Standard Ecosystem", zh: "标准生态工具库" }, desc: { en: "100% Pure-Lin batteries-included libraries for web, config, crypto, templates, and data.", zh: "覆盖 Web、配置、加密、模板与数据处理的纯 Lin 生态基石。" }, href: "https://lin-community.github.io/grove/", current: false },
    { name: "arbor", role: { en: "Full-Stack Web", zh: "全栈 Web 框架" }, desc: { en: "Single-Port 4-in-1 (HTTP+WS+SSE+MCP), zero-reflection @Controller codegen & std.hot reload.", zh: "单端口四合一（HTTP+WS+SSE+MCP）、编译期零反射注解与签名热更新。" }, href: "https://lin-community.github.io/arbor/", current: false },
    { name: "acorn", role: { en: "Archiver & Vault (You are here)", zh: "现代自愈归档引擎（当前）" }, desc: { en: "Pure-Lin 7z-class archiver with Zstd/LZ4/Brotli/Gzip, AES-256-GCM, and RS self-healing.", zh: "纯 Lin 7z 级多算法归档库与 CLI，融合硬件 AES-256-GCM 与纠删自愈。" }, href: "#top", current: true }
  ];

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlightSh(src) {
    return src.split("\n").map((line) => {
      const hashIdx = line.indexOf(" #");
      let head = line;
      let comment = "";
      if (hashIdx >= 0) {
        head = line.slice(0, hashIdx);
        comment = `<span class="tok-cm">${escapeHtml(line.slice(hashIdx))}</span>`;
      }
      const re = /(\$|\b(?:acorn|export)\b|--?[a-zA-Z0-9_-]+|"[^"]*")/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(head)) !== null) {
        if (m.index > last) out += escapeHtml(head.slice(last, m.index));
        const tok = m[0];
        if (tok === "$") out += `<span class="tok-prompt">$</span>`;
        else if (tok.startsWith("-")) out += `<span class="tok-flag">${escapeHtml(tok)}</span>`;
        else if (tok.startsWith('"')) out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
        else out += `<span class="tok-cmd">${escapeHtml(tok)}</span>`;
        last = re.lastIndex;
      }
      if (last < head.length) out += escapeHtml(head.slice(last));
      return out + comment;
    }).join("\n");
  }

  function highlightLin(src) {
    return src.split("\n").map((line) => {
      const re = /(\/\/.*$|"[^"]*"|\b(?:import|let|var|try|pub|fun|true|false|match)\b|\b(?:Pack|Extract|Repair|PackOptions|ExtractOptions|ExtractLimits|KdfParams|Codec|Zstd|Lz4|Brotli|Gzip|Store|Some|None)\b|\b\d+(?:_\d+)*\b)/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        if (m.index > last) out += escapeHtml(line.slice(last, m.index));
        const tok = m[0];
        if (tok.startsWith("//")) out += `<span class="tok-cm">${escapeHtml(tok)}</span>`;
        else if (tok.startsWith('"')) out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
        else if (/^\d/.test(tok)) out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
        else if (/^(?:import|let|var|try|pub|fun|true|false|match)$/.test(tok)) out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
        else out += `<span class="tok-ty">${escapeHtml(tok)}</span>`;
        last = re.lastIndex;
      }
      if (last < line.length) out += escapeHtml(line.slice(last));
      return out;
    }).join("\n");
  }

  // Option 2 Smart Chinese-First Auto-Detect (`acorn-doc-lang-v2`)
  const LANG_KEY = "acorn-doc-lang-v2";
  const params = new URLSearchParams(location.search);
  const qLang = params.get("lang");
  function detectDefaultLang() {
    if (typeof navigator !== "undefined") {
      const langs = Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
      if (langs.some((l) => typeof l === "string" && /^zh\b|^zh[-_]/i.test(l.trim()))) {
        return "zh";
      }
    }
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Taipei|Macau)$/i.test(tz)) {
        return "zh";
      }
    } catch {}
    return "en";
  }
  const forcedDefault = document.documentElement.dataset.defaultLang;
  let lang = (forcedDefault === "zh" || forcedDefault === "en") ? forcedDefault : detectDefaultLang();
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (!forcedDefault && (saved === "zh" || saved === "en")) lang = saved;
  } catch {}
  if (qLang === "zh" || qLang === "en") lang = qLang;

  let heroTab = "cli";
  let activeBench = "pack";
  let activeDesk = "windows";
  const state = {
    format: "acorn",
    codec: "zstd",
    level: 3,
    recovery: 5,
    solid: true,
    encrypt: true,
    hideNames: true,
    strict: false
  };

  let toastTimer = null;
  const toastEl = document.getElementById("toast");

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function showToast(key) {
    toastEl.textContent = t(key);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  function copyText(text, btn) {
    const done = () => {
      if (btn) {
        btn.classList.add("copied");
        setTimeout(() => btn.classList.remove("copied"), 1400);
      }
      showToast("toast.copied");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
      done();
    }
  }

  function renderHero() {
    const item = HERO_TABS[heroTab];
    const codeEl = document.querySelector("#heroCode code");
    codeEl.innerHTML = item.kind === "lin" ? highlightLin(item.code) : highlightSh(item.code);
    document.getElementById("heroCopyBtn").dataset.copyRaw = item.code.replace(/^\$ /gm, "");
    document.getElementById("heroFootTag").textContent = t(`hero.foot.${heroTab}.tag`);
    document.getElementById("heroFootHint").textContent = t(`hero.foot.${heroTab}.hint`);
  }

  function renderBuilder() {
    const isNative = state.format === "acorn";
    const fmtHost = document.getElementById("formatChips");
    fmtHost.innerHTML = "";
    FORMATS.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.format === f.id ? " active" : "");
      btn.textContent = f.label;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(state.format === f.id));
      btn.addEventListener("click", () => {
        state.format = f.id;
        renderBuilder();
      });
      fmtHost.appendChild(btn);
    });

    const codecHost = document.getElementById("codecChips");
    codecHost.innerHTML = "";
    CODECS.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.codec === c ? " active" : "");
      btn.textContent = c;
      btn.disabled = !isNative;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(state.codec === c));
      btn.addEventListener("click", () => {
        state.codec = c;
        renderBuilder();
      });
      codecHost.appendChild(btn);
    });

    const levelSlider = document.getElementById("levelSlider");
    levelSlider.value = String(state.level);
    levelSlider.disabled = !isNative || state.codec === "store" || state.codec === "lz4";
    document.getElementById("levelVal").textContent = isNative
      ? (lang === "zh" ? `等级 ${state.level}` : `Level ${state.level}`)
      : (lang === "zh" ? "格式内置算法" : "Format-defined");

    const recHost = document.getElementById("recoveryChips");
    recHost.innerHTML = "";
    RECOVERY_STEPS.forEach((pct) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.recovery === pct ? " active" : "");
      btn.textContent = pct === 0 ? (lang === "zh" ? "关闭 (0%)" : "Off (0%)") : `${pct}%`;
      btn.disabled = !isNative;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(state.recovery === pct));
      btn.addEventListener("click", () => {
        state.recovery = pct;
        renderBuilder();
      });
      recHost.appendChild(btn);
    });

    const effRec = isNative ? state.recovery : 0;
    const kBlocks = 40;
    const mBlocks = effRec === 0 ? 0 : Math.max(2, Math.ceil((80 * effRec) / 100));
    const visData = 24;
    const visParity = effRec === 0 ? 0 : Math.max(1, Math.round((visData * effRec) / 100));
    const stripeHost = document.getElementById("stripeVisual");
    stripeHost.innerHTML = "";
    for (let i = 0; i < visData; i++) {
      const cell = document.createElement("span");
      cell.className = "stripe-cell" + (effRec === 0 ? " off" : "");
      stripeHost.appendChild(cell);
    }
    for (let i = 0; i < visParity; i++) {
      const cell = document.createElement("span");
      cell.className = "stripe-cell parity";
      stripeHost.appendChild(cell);
    }
    document.getElementById("recoveryVal").textContent = effRec === 0
      ? (lang === "zh" ? "未启用" : "Disabled")
      : (lang === "zh" ? `${effRec}%（可自愈 ${mBlocks} 块损毁）` : `${effRec}% (heals ${mBlocks} blocks)`);
    document.getElementById("stripeCaption").textContent = effRec === 0
      ? (lang === "zh"
        ? (isNative ? "仅启用 BLAKE3 完整性校验（检测到损坏时报错，无冗余修复）。" : "Reed-Solomon 恢复记录为原生 .acorn 容器专属特性。")
        : (isNative ? "BLAKE3 integrity detection only (no RS parity blocks embedded)." : "Reed-Solomon recovery records are exclusive to native .acorn containers."))
      : (lang === "zh"
        ? `80 数据条带 + ${mBlocks} 柯西 GF(2^8) 校验块 + 双镜像尾注：任意损毁 ≤ ${mBlocks} 块（含头/尾）均可逐字节修复。`
        : `80 data shards + ${mBlocks} Cauchy GF(2^8) parity blocks + mirrored metadata: heals up to ${mBlocks} destroyed blocks (even header/footer) byte-for-byte.`);

    const solidEl = document.getElementById("optSolid");
    const encEl = document.getElementById("optEncrypt");
    const hideEl = document.getElementById("optHideNames");
    const strictEl = document.getElementById("optStrict");
    solidEl.checked = state.solid;
    encEl.checked = state.encrypt;
    hideEl.checked = state.hideNames && state.encrypt;
    strictEl.checked = state.strict;
    solidEl.closest(".toggle-card").classList.toggle("disabled", !isNative);
    encEl.closest(".toggle-card").classList.toggle("disabled", !isNative);
    hideEl.closest(".toggle-card").classList.toggle("disabled", !isNative || !state.encrypt);

    const ext = `.${state.format}`;
    const archName = `bundle${ext}`;
    const packFlags = [];
    if (isNative) {
      packFlags.push(`--codec ${state.codec}`);
      if (state.codec !== "store" && state.codec !== "lz4") packFlags.push(`--level ${state.level}`);
      if (state.solid) packFlags.push("--solid");
      if (state.recovery > 0) packFlags.push(`--recovery ${state.recovery}`);
      if (state.encrypt) {
        packFlags.push("--password-env ACORN_PW");
        if (state.hideNames) packFlags.push("--hide-names");
      }
    }
    const extFlags = [];
    if (isNative && state.encrypt) extFlags.push("--password-env ACORN_PW");
    if (state.strict) extFlags.push("--max-bytes 64MiB");

    const cliLines = [];
    if (isNative && state.encrypt) cliLines.push(`$ export ACORN_PW="your-passphrase"`);
    cliLines.push(`$ acorn a ${packFlags.join(" ")}${packFlags.length ? " " : ""}${archName} src/ docs/`);
    if (isNative && state.recovery > 0) {
      cliLines.push(`$ acorn t ${extFlags.join(" ")}${extFlags.length ? " " : ""}${archName} && acorn r ${archName}`);
    }
    cliLines.push(`$ acorn x ${extFlags.join(" ")}${extFlags.length ? " " : ""}-o extracted/ ${archName}`);
    const cliSrc = cliLines.join("\n");
    document.querySelector("#builderCliCode code").innerHTML = highlightSh(cliSrc);
    document.getElementById("copyBuilderCli").dataset.copyRaw = cliSrc.replace(/^\$ /gm, "");

    const codecEnum = state.codec.charAt(0).toUpperCase() + state.codec.slice(1);
    const fmtMap = { acorn: "Acorn", zip: "Zip", "tar.zst": "TarZst", "tar.gz": "TarGz", "tar.lz4": "TarLz4", "tar.br": "TarBr", tar: "Tar" };
    const apiLines = ["import acorn", ""];
    if (isNative) {
      const optFields = [`  codec: .${codecEnum}`, `  level: ${state.level}`];
      if (state.solid) optFields.push("  solid: true");
      if (state.recovery > 0) optFields.push(`  recoveryPercent: ${state.recovery}`);
      if (state.encrypt) {
        optFields.push("  password: .Some(pw)");
        if (state.hideNames) optFields.push("  hideNames: true");
      }
      apiLines.push(`let archive = try acorn.Pack(entries, acorn.PackOptions{\n${optFields.join("\n")}\n})`);
    } else {
      apiLines.push(`let archive = try acorn.PackFormat(.${fmtMap[state.format]}, entries, acorn.PackOptions.Default())`);
    }
    const limExpr = state.strict ? "acorn.ExtractLimits.Strict()" : "acorn.ExtractLimits.Default()";
    const pwExpr = isNative && state.encrypt ? "\n  password: .Some(pw)" : "";
    apiLines.push(`let out = try acorn.Extract(archive.AsSlice(), acorn.ExtractOptions{\n  limits: ${limExpr}${pwExpr}\n})`);
    if (isNative && state.recovery > 0) {
      apiLines.push("let healed = try acorn.Repair(damaged.AsSlice())");
    }
    const apiSrc = apiLines.join("\n");
    document.querySelector("#builderApiCode code").innerHTML = highlightLin(apiSrc);
    document.getElementById("copyBuilderApi").dataset.copyRaw = apiSrc;
    void kBlocks;
  }

  function renderBenchmarks() {
    const view = BENCH_VIEWS[activeBench];
    document.getElementById("benchChartTitle").textContent = view.title[lang];
    document.getElementById("benchChartHint").textContent = view.hint;
    const maxVal = Math.max(...view.rows.map((r) => r.val));
    const host = document.getElementById("benchBars");
    host.innerHTML = view.rows.map((r) => {
      const pct = Math.max(4, Math.round((r.val / maxVal) * 100));
      return `
        <div class="bar-row">
          <span class="bar-name" title="${escapeHtml(r.name)}">${escapeHtml(r.name)}</span>
          <div class="bar-track"><div class="bar-fill ${r.acorn ? "acorn" : ""}" style="width:${pct}%"></div></div>
          <span class="bar-val">${r.val.toFixed(1)}${view.unit}</span>
        </div>
      `;
    }).join("");

    document.getElementById("benchRows").innerHTML = BENCH_TABLE.map((r) => `
      <tr class="${r.hi ? "row-hi" : ""}">
        <td class="mono">${escapeHtml(r.tool)}</td>
        <td class="mono">${escapeHtml(r.size)}</td>
        <td class="mono">${escapeHtml(r.ratio)}</td>
        <td class="mono">${escapeHtml(r.pack)}</td>
        <td class="mono">${escapeHtml(r.unpack)}</td>
        <td>${escapeHtml(r.note[lang])}</td>
      </tr>
    `).join("");
  }

  function renderArchitecture() {
    document.getElementById("wireStrip").innerHTML = WIRE_SEGMENTS.map((s) => `
      <div class="wire-seg ${s.accent ? "accent" : ""}">
        <strong>${escapeHtml(s.name)}</strong>
        <span>${escapeHtml(s.desc[lang])}</span>
      </div>
    `).join("");

    document.getElementById("layerGrid").innerHTML = LAYERS.map((l) => `
      <li class="layer-card">
        <span class="layer-num">${l.num}</span>
        <h3>${escapeHtml(l.name)}</h3>
        <p>${escapeHtml(l.desc[lang])}</p>
      </li>
    `).join("");
  }

  function renderCliAndUniverse() {
    const cliHost = document.getElementById("cliGrid");
    cliHost.innerHTML = "";
    CLI_CARDS.forEach((c) => {
      const card = document.createElement("article");
      card.className = "cli-card";
      card.innerHTML = `
        <div class="cli-card-head">
          <h3>${escapeHtml(c.title[lang])}</h3>
          <button type="button" class="copy-btn cli-copy">
            <svg class="icon icon-copy" aria-hidden="true"><use href="#i-copy"></use></svg>
            <svg class="icon icon-tick" aria-hidden="true"><use href="#i-tick"></use></svg>
            <span>${t("common.copy")}</span>
          </button>
        </div>
        <p>${escapeHtml(c.desc[lang])}</p>
        <div class="cli-cmd"><code>${escapeHtml(c.cmd)}</code></div>
      `;
      card.querySelector(".cli-copy").addEventListener("click", (e) => copyText(c.cmd, e.currentTarget));
      cliHost.appendChild(card);
    });

    document.getElementById("universeGrid").innerHTML = UNIVERSE.map((u) => `
      <a class="uni-card ${u.current ? "current" : ""}" href="${u.href}" ${u.current ? "" : 'target="_blank" rel="noopener noreferrer"'}>
        <span class="uni-name">${escapeHtml(u.name)}${u.current ? "" : '<svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg>'}</span>
        <span class="uni-role">${escapeHtml(u.role[lang])}</span>
        <span class="uni-desc">${escapeHtml(u.desc[lang])}</span>
      </a>
    `).join("");
  }

  function renderDesktop() {
    const item = DESKTOP_TABS[activeDesk];
    document.getElementById("deskScopeBadge").textContent = item.scope;
    document.querySelector("#deskCode code").innerHTML = highlightSh(item.code);
    document.getElementById("copyDeskBtn").dataset.copyRaw = item.code.replace(/^\$ /gm, "");
    document.getElementById("deskMenusTag").textContent = item.menus[lang];
    document.getElementById("deskUninstallHint").textContent = item.hint[lang];
  }

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("meta.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = t("meta.desc");
    document.getElementById("langLabel").textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    renderHero();
    renderBuilder();
    renderBenchmarks();
    renderArchitecture();
    renderCliAndUniverse();
    renderDesktop();
  }

  // Event listeners
  document.getElementById("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("acorn-doc-theme", next); } catch {}
  });

  document.getElementById("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    applyI18n();
  });

  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  document.querySelectorAll(".win-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      heroTab = btn.getAttribute("data-hero-tab");
      document.querySelectorAll(".win-tab").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderHero();
    });
  });

  document.querySelectorAll("[data-bench]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBench = btn.getAttribute("data-bench");
      document.querySelectorAll("[data-bench]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderBenchmarks();
    });
  });

  document.querySelectorAll("[data-desk]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDesk = btn.getAttribute("data-desk");
      document.querySelectorAll("[data-desk]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderDesktop();
    });
  });

  document.getElementById("levelSlider").addEventListener("input", (e) => {
    state.level = Number(e.target.value);
    renderBuilder();
  });
  document.getElementById("optSolid").addEventListener("change", (e) => {
    state.solid = e.target.checked;
    renderBuilder();
  });
  document.getElementById("optEncrypt").addEventListener("change", (e) => {
    state.encrypt = e.target.checked;
    if (!state.encrypt) state.hideNames = false;
    renderBuilder();
  });
  document.getElementById("optHideNames").addEventListener("change", (e) => {
    state.hideNames = e.target.checked;
    renderBuilder();
  });
  document.getElementById("optStrict").addEventListener("change", (e) => {
    state.strict = e.target.checked;
    renderBuilder();
  });
  document.getElementById("resetBuilderBtn").addEventListener("click", () => {
    state.format = "acorn";
    state.codec = "zstd";
    state.level = 3;
    state.recovery = 5;
    state.solid = true;
    state.encrypt = true;
    state.hideNames = true;
    state.strict = false;
    renderBuilder();
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn));
  });
  ["heroCopyBtn", "copyBuilderCli", "copyBuilderApi", "copyDeskBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => copyText(el.dataset.copyRaw || "", el));
  });

  applyI18n();
})();
