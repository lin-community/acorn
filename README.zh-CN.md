# acorn（橡果）

[English README](README.md) · [官方网站](https://lin-community.github.io/acorn/) · [`llms.txt`](llms.txt)

**100% 纯 Lin（0 FFI）现代 7z 级归档引擎、标准库与 CLI** —— **Lin 森林宇宙**第 4 座旗舰（`Lin` → `grove` → `arbor` → `acorn`），基于 `Lin >= 0.22.0` 构建（`v0.2.6` S 级加固版：刷新全部依赖、新增 Reed-Solomon 多分片损坏自愈与解压炸弹混沌测试、`--ubsan` CI 门禁及 `stdio`/`console` 无头 CLI）。

## 架构理念：吸收与拒绝

- **吸收**：7z 固实（`--solid`）多算法压缩与隐藏文件名（`--hide-names`）、WinRAR 的 Reed-Solomon 自愈恢复记录（`acorn repair`）、`ouch` 极简 CLI 交互、现代认证加密（`Argon2id` + 硬件 `AES-256-GCM` + `BLAKE3`），以及 Lin M:N 纤程多核并行与单二进制分发。
- **拒绝**：纯 CRC32 校验、老旧 AES-CBC / SHA-256 KDF、Zip-Slip 路径穿越与符号链接逃逸、无上限解压炸弹，以及任何 C FFI 外部动态库依赖。

## 核心特性

- **ACRN v1 容器格式（`ACRN\x01\x00`）**：支持分块与 `--solid` 固实模式，内置 5 大纯 Lin 压缩算法（`Zstd`、`Lz4`、`Brotli`、`Gzip`、`Store`），分块级与全档 256 位 **BLAKE3** 完整性校验树。
- **现代认证加密**：RFC 9106 **Argon2id** 密钥派生（严格 `std.rand.Bytes` OS CSPRNG，绝不降级）+ 硬件加速 **AES-256-GCM** 每块结构化 AAD 绑定（阻止分块重排、截断与标志篡改）+ `--hide-names` 加密文件列表 + volatile `Zeroize` 内存清零。
- **Reed-Solomon 比特腐烂自愈（`acorn repair`）**：基于纯 Lin NEON `GF(2^8)` 柯西纠删码（`erasure >=0.1.2`）。开启 `--recovery <1..50>` 后，在归档尾部嵌入冗余校验块与双镜像 BLAKE3 元数据，即使文件头、数据块、清单或 80B 尾注发生多扇区损坏，也能逐字节无损修复并通过 100% BLAKE3 验证。
- **默认拒止安全解包**：统一拦截 Zip-Slip（`..`、绝对路径、反斜杠、Windows 盘符/UNC/保留设备名、NUL 与控制字符）、符号链接逃逸/跳板，并强制执行 `ExtractLimits`（`maxTotalBytes`、`maxFiles`、`maxEntryBytes`、`maxExpansionRatio`、`maxPathLen`、`DecompressBounded`）。
- **7 种格式自动兼容**：支持 `.acorn`、`.zip`、`.tar`、`.tar.gz`/`.tgz`、`.tar.zst`、`.tar.lz4`、`.tar.br` 的自动探测、打包、解包、列表与校验。
- **全平台与 WASI 零警告**：多核纤程分块管线基于 `@When(BuildTarget.HAS_THREADS)` 并自带单线程回退，`native`、`x86_64-linux`、`x86_64-windows`、`wasm32-wasi` 全部 `0` 警告通过。
- **优雅中断清理**：通过 `std.os.ShutdownSignal()` 监听 `SIGINT`/`SIGTERM`，中断时自动清理残留的临时输出文件。

## 快速开始（CLI）

```bash
# 使用固实 Zstd 压缩并内嵌 5% Reed-Solomon 自愈恢复记录
acorn a --solid --recovery 5 release.acorn src/ docs/

# 创建隐藏文件名的加密归档（密码严格通过环境变量传入，绝不泄露于日志或进程参数）
export ACORN_PW="correct-horse-battery-staple"
acorn a --password-env ACORN_PW --hide-names --recovery 5 vault.acorn secrets/

# 校验完整性、修复比特腐烂并按上限安全解包
acorn t --password-env ACORN_PW vault.acorn
acorn r damaged.acorn -o healed.acorn
acorn x --password-env ACORN_PW --max-bytes 256MiB -o restored/ vault.acorn

# Bandizip 级智能防套娃解压与防覆写快速打包
acorn quick-pack --format acorn --solid --recovery 5 src/
acorn x --smart release.acorn

# 启动 100% 纯 Lin 零 FFI 桌面图形界面（macOS Native Crisp 默认主题，严格绑定 127.0.0.1）
acorn gui                         # 或别名 acorn ui
acorn gui vault.acorn             # 启动并直接预览指定归档（支持 -mhe 密码解锁）
acorn gui --pack --vault src/     # 直达「加密保险箱」预设创建窗口
acorn gui --test vault.acorn      # 直达 BLAKE3 校验与 Reed-Solomon 分块健康热力图
acorn gui --port 41234 --no-open  # 指定回环端口且仅打印带令牌 URL，不自动弹窗
```

### 纯 Lin 桌面图形界面（`acorn gui` / `acorn ui` — v0.2.0）

单二进制内置 **macOS Native Crisp** 离线桌面工作台（另支持 `macOS Dark` 与 `Acorn Forest` 主题），零外部 CDN、零 C FFI、零 `unsafe`：
- **默认拒止本地安全**：严格绑定 `127.0.0.1`，每次启动生成 256-bit CSPRNG 一次性会话令牌（通过 `#token=<hex>` 传入后立即 `history.replaceState` 擦除，请求统一校验 `Host` / `Origin` / 恒定时间 `X-Acorn-Token` 与 `<= 1 MiB` 请求体上限，绝不回显密码）。
- **Finder + Bandizip 级体验**：左侧文件夹树 + 面包屑导航 + 复选框多选「解压选中」、右侧秒级单块**快速预览抽屉**（`Space` 触发，`<= 512 KiB`，支持 UTF-8 代码/文本与 PNG/JPEG/WEBP/GIF 安全位图，严禁 SVG 脚本注入）、4 套新建压缩预设卡片、**智能解压**防套娃策略提示、**Reed-Solomon 分块健康热力图**（绿/红/蓝自愈可视化）、内置系统右键菜单安装/卸载面板与快捷键（`⌘/Ctrl+O/N/E`、`Space`、`Esc`）。

### 原生 Direct UI 桌面客户端（`cmd/acorn-desktop` — 零浏览器、零 Electron）

除内置 `acorn gui` 外，`cmd/acorn-desktop` 作为独立子包提供基于 **GPUI + GPUI-Kit（`gui@0.3.0`、`gui-kit@0.2.0`、`window@0.1.3`、`dialogs@0.1.8`）** 的原生桌面窗口客户端，默认采用 **macOS Native Crisp** 主题，同时保持根包 `acorn` 100% `[pure]` 零 FFI：

```bash
cd cmd/acorn-desktop
lin fetch .
lin test --no-cache .                                # 无头 MockWindow 端到端渲染与交互测试
lin run . -- ../../release.acorn --theme light       # 启动原生窗口（支持 light|dark|forest）
lin build --opt speed -o acorn-desktop .             # 编译独立原生桌面可执行文件
```

内置快捷键：`O`（系统文件选择器打开归档）、`E`（智能解压到文件夹）、`Up`/`Down`（10 万行虚拟滚动列表选择）、`Space`（O(1) 快速预览抽屉）、`T`（BLAKE3 校验与 Reed-Solomon 分块健康热力图弹窗）、`R`（RS 自愈修复）、`D`（macOS 浅色/暗黑切换）、`M`（轮换主题）、右键（上下文菜单）、`Esc`（关闭浮层）。

## 一键安装与桌面右键菜单（零 Root / 零管理员提权）

支持 **Windows（`HKCU\Software\Classes`，零 UAC，内嵌纯 Lin 生成 `acorn.ico`，双击 `.acorn` 打开 GUI 预览，支持智能/级联/平铺菜单风格与中英文）**、**macOS（访达快速操作 `~/Library/Services/*.workflow`）** 与 **Linux / 国产信创桌面（统信 UOS / Deepin `dde-file-manager`、银河麒麟 Kylin `peony`、KDE Plasma `dolphin`、GNOME `nautilus` 与 XDG MIME + `acorn.svg` 图标）**，全部纯用户态注册且 100% 可逆卸载：

```bash
# macOS / Linux / 统信 UOS / 银河麒麟 Kylin（免 sudo）
curl -fsSL https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.sh | sh

# 或直接通过 acorn CLI 预览、安装与干净卸载右键菜单
acorn desktop install --dry-run
acorn desktop install --target auto --lang auto --menu-style smart
acorn desktop uninstall --target auto
```

```powershell
# Windows（零 UAC，仅写入当前用户 HKCU）
irm https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.ps1 | iex
```

## 快速开始（纯 Lin 库）

在 `lin.toml` 中引入：

```toml
[dependencies]
acorn = { pkg = "lin-community/acorn", version = ">=0.2.6" }
```

```lin
import acorn

fun Example() -> Unit ! acorn.AcornError {
	let entries: List[acorn.ArchiveEntry] = [
		acorn.ArchiveEntry.Text("notes/hello.txt", "你好，acorn 橡果！"),
	]
	let packed = try acorn.Pack(entries, acorn.PackOptions{
		codec: .Zstd
		level: 3
		solid: true
		recoveryPercent: 5
		password: .Some("strong-passphrase")
		hideNames: true
	})
	let healed = try acorn.Repair(packed.AsSlice())
	let files = try acorn.Extract(healed.0.AsSlice(), acorn.ExtractOptions{
		password: .Some("strong-passphrase")
	})
	Println("restored=${files.Len()}")
	.Ok(.())
}
```

## 同机诚实性能基准

测试环境：**Apple M6（12 核、32 GiB RAM、macOS 27.3 arm64）**，`Lin 0.22.0-rc.1`（`--opt speed`），1 MiB 与 8 MiB 混合源码语料，5 轮中位数：

- **单二进制体积**：**6.69 MiB**（`7,016,356 B`），零第三方 C 动态库依赖
- **冷启动耗时（`acorn --version`）**：中位 **1.74 ms**（最快 `1.57 ms`）

| 工具 / 模式 | 归档体积 | 压缩比 | 打包（CLI） | 解包（CLI） | 实测亮点 |
| --- | ---: | ---: | ---: | ---: | --- |
| **acorn zstd `--solid`（1 MiB，16 文件）** | **37.8 KiB** | **27.76x** | **11.00 ms（90.9 MiB/s）** | **6.36 ms（157.2 MiB/s）** | 比 `tar -czf` **小 6.0 倍、快 2.38 倍** |
| **acorn lz4（1 MiB）** | 393.3 KiB | 2.67x | **5.74 ms（174.1 MiB/s）** | **3.92 ms（255.2 MiB/s）** | 最快端到端；8 MiB 解包达 **511.9 MiB/s** |
| **acorn brotli L4（1 MiB）** | 156.3 KiB | 6.71x | 11.58 ms（86.4 MiB/s） | 5.18 ms（193.1 MiB/s） | 纯 Lin RFC 7932 |
| **acorn gzip L6（1 MiB）** | 241.3 KiB | 4.35x | **14.59 ms（68.6 MiB/s）** | 5.37 ms（186.3 MiB/s） | 打包比系统 `gzip -6` **快 26%** |
| **acorn zstd L3 + 5% RS（1 MiB）** | 150.9 KiB | 6.95x | 27.14 ms（+9.05%） | **3.61 ms 修复** | 逐字节修复 3 个损毁扇区 |
| **acorn zstd L3 + 5% RS（8 MiB）** | 1.11 MiB | 7.20x | 132.30 ms（**+5.51%**） | **6.07 ms 修复** | 含双镜像 BLAKE3 块哈希表 |
| **acorn lz4 + AES-256-GCM（8 MiB，fast KDF）** | 3.00 MiB | 2.67x | **322.9 MiB/s** | **410.6 MiB/s** | 硬件 AES-256-GCM + `--hide-names` |
| **acorn zstd + AES-256-GCM（1 MiB，OWASP）** | 138.4 KiB | 7.58x | 178.97 ms | 160.24 ms | 含约 150 ms OWASP Argon2id（19 MiB, t=2）抗暴力破解 |
| `/usr/bin/gzip -6`（1 MiB） | 230.6 KiB | 4.55x | 18.37 ms（54.4 MiB/s） | 4.78 ms（209.2 MiB/s） | macOS 系统原生 C `gzip` |
| `/usr/bin/tar -czf`（1 MiB，16 文件） | 227.2 KiB | 4.61x | 26.16 ms（38.2 MiB/s） | 11.84 ms（84.4 MiB/s） | macOS 系统 `bsdtar` + `gzip` |
| `python3` `compression.zstd` L3（1 MiB） | 35.6 KiB | 29.47x | 11.20 ms（89.3 MiB/s） | 11.01 ms（90.8 MiB/s） | CLI 端到端（纯内存 C：0.21 / 0.09 ms） |

### 进程内核心库基准（`Lin 0.22.0` GA）

实测命令：`lin bench --opt speed --time 150ms --samples 3 .`（`aarch64-macos`，`v0.2.6`，`0 unsafe`）：

| 基准项 | 中位数 | 均值 | 吞吐 | 分配 / 次 |
| --- | ---: | ---: | ---: | ---: |
| `BenchPackMixedMediaAutoStoreOn` | **`1.2 ms`** | `1.2 ms` | **`408.0 MB/s`** | `3.4 MB / 321` |
| `BenchPackMixedMediaForcedZstd` | **`1.3 ms`** | `1.3 ms` | **`393.2 MB/s`** | `8.4 MB / 515` |
| `BenchSortEntriesForSolid5000` | **`2.2 ms`** | `2.2 ms` | — | `547.0 KB / 4` |
| `BenchSolidPackStreamingZstd` | **`1.9 ms`** | `1.9 ms` | **`134.7 MB/s`** | `2.3 MB / 244` |
| `BenchMultiCoreChunkedZstdPack` | **`1.4 ms`** | `1.4 ms` | **`363.1 MB/s`** | `8.9 MB / 1022` |

## Lin 森林宇宙

- **[Lin](https://linlang-dev.github.io/lin/)** — 原生编译现代系统与应用编程语言
- **[grove](https://lin-community.github.io/grove/)** — 纯 Lin 标准生态工具库
- **[arbor](https://lin-community.github.io/arbor/)** — 全栈单端口四合一 Web 框架
- **[acorn](https://lin-community.github.io/acorn/)** — 纯 Lin 现代 7z 级自愈归档引擎

## 许可证

Apache-2.0 —— 详见 [LICENSE](LICENSE)。
