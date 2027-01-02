# acorn (橡果)

[中文文档](README.zh-CN.md) · [Official Website](https://lin-community.github.io/acorn/) · [`llms.txt`](llms.txt)

**100% Pure-Lin (`0` FFI!) modern 7z-class archiver, library, and CLI** — the 4th flagship in the **Lin Forest Universe** (`Lin` → `grove` → `arbor` → `acorn`), built on `Lin >= 0.22.0` (`v0.2.6` S-grade release with refreshed deps, Reed-Solomon multi-shard chaos & decompression-bomb guards, `--ubsan` CI, and `stdio`/`console` CLI).

## Philosophy: Absorb vs Refuse

- **Absorb**: 7z solid cross-file compression & encrypted file-list (`--hide-names`), WinRAR's Reed-Solomon self-healing recovery record (`acorn repair`), `ouch`'s ergonomic CLI UX, modern authenticated encryption (`Argon2id` + hardware `AES-256-GCM` + `BLAKE3`), and Lin M:N fiber multi-core parallelism in one zero-dep single binary.
- **Refuse**: CRC32-only integrity, legacy AES-CBC / SHA-256 KDF, Zip-Slip / symlink-pivot vulnerabilities, unbounded decompression bombs, and third-party C FFI dependencies.

## Highlights

- **ACRN v1 Container (`ACRN\x01\x00`)**: Chunked & `--solid` modes, 5 pluggable Pure-Lin codecs (`Zstd`, `Lz4`, `Brotli`, `Gzip`, `Store`), per-chunk & archive-wide 256-bit **BLAKE3** integrity tree.
- **Authenticated Encryption**: RFC 9106 **Argon2id** KDF (fail-closed `std.rand.Bytes` CSPRNG salt/nonce, never degrades) + hardware **AES-256-GCM** with per-chunk structured AAD (`magic || domain || codec || flags || chunkIndex || totalChunks || uncompressedLen || saltPrefix`) blocking chunk-reordering/truncation + `--hide-names` encrypted manifest + volatile `Zeroize`.
- **Reed-Solomon Self-Healing (`acorn repair`)**: Built on NEON `GF(2^8)` Cauchy Reed-Solomon (`erasure >=0.1.2`). Optional `--recovery <1..50>` embeds parity blocks plus dual-mirrored BLAKE3 metadata so corrupted headers, chunk payloads, manifests, and even damaged footers heal byte-for-byte with 100% BLAKE3 verification.
- **Fail-Closed Extraction Security**: Rejects Zip-Slip (`..`, leading `/`, `\`, Windows drive/UNC prefixes, NUL/control chars, reserved device names), rejects symlink escapes & pivots by default, and enforces configurable `ExtractLimits` (`maxTotalBytes`, `maxFiles`, `maxEntryBytes`, `maxExpansionRatio`, `maxPathLen`, `DecompressBounded`).
- **7-Format Auto-Detection**: Pack, extract, list, and test `.acorn`, `.zip`, `.tar`, `.tar.gz`/`.tgz`, `.tar.zst`, `.tar.lz4`, and `.tar.br`.
- **Cross-Platform & WASI-Ready**: Multi-core fiber chunk pipeline under `@When(BuildTarget.HAS_THREADS)` with clean single-thread fallback so `native`, `x86_64-linux`, `x86_64-windows`, and `wasm32-wasi` all compile with `0` warnings.
- **Graceful Signal Cleanup**: Native `std.os.ShutdownSignal()` (`SIGINT`/`SIGTERM`) automatically cleans up temporary partial output files on interruption.

## Quickstart (CLI)

```bash
# Pack with solid Zstd compression + 5% Reed-Solomon recovery record
acorn a --solid --recovery 5 release.acorn src/ docs/

# Pack an encrypted vault with hidden filenames (password read strictly from env)
export ACORN_PW="correct-horse-battery-staple"
acorn a --password-env ACORN_PW --hide-names --recovery 5 vault.acorn secrets/

# Verify integrity & block health, self-heal bit-rot, and extract safely
acorn t --password-env ACORN_PW vault.acorn
acorn r damaged.acorn -o healed.acorn
acorn x --password-env ACORN_PW --max-bytes 256MiB -o restored/ vault.acorn
```

### CLI Subcommands & Flags

| Command | Aliases | Purpose |
| --- | --- | --- |
| `acorn pack` | `a`, `add` | Pack files/directories into `.acorn`, `.zip`, `.tar`, `.tar.{gz,zst,lz4,br}` |
| `acorn quick-pack` | `qpack`, `qp` | Bandizip-style collision-safe quick pack (`--format acorn|zip|tar.zst`) |
| `acorn extract` | `x` | Safely extract archive (`--smart`, `--into-folder`, `--only <path>`) with Zip-Slip & bomb guards |
| `acorn list` | `l`, `ls` | List entries, sizes, and BLAKE3 prefixes |
| `acorn test` | `t`, `verify` | Verify BLAKE3 root/chunks, AEAD tags, and RS recovery block health |
| `acorn repair` | `r`, `heal` | Self-heal corrupted `.acorn` sectors via embedded Reed-Solomon parity |
| `acorn info` | `inspect` | Print container header, codec, flags, recovery geometry, and BLAKE3 root |
| `acorn desktop` | `install`, `uninstall` | Register/remove zero-UAC Bandizip-grade right-click menus (`--lang`, `--menu-style`) |
| `acorn gui` | `ui` | Launch macOS Native Crisp Pure-Lin desktop GUI (`--pack`, `--vault`, `--extract`, `--test`, `--repair`) |
| `acorn --version` | `version`, `-V` | Print semantic version |

Key flags: `-c/--codec zstd|lz4|brotli|gzip|store`, `-l/--level 1..9`, `--solid`, `--recovery <0..50>`, `--password-env <VAR>`, `--hide-names`, `--kdf standard|high|fast`, `-j/--threads <N>`, `--max-bytes <size>`, `--max-files <N>`, `--max-ratio <N>`, `-o/--output <path>`, `-f/--force`, `--smart`, `--into-folder`, `--only <path>`, `--format acorn|zip|tar.zst`, `--dry-run`, `--target auto|windows|macos|uos|kylin|kde|gnome|xdg`, `--lang auto|zh|en`, `--menu-style smart|cascaded|flat`, `--port <N>`, `--no-open`.

### Desktop GUI (`acorn gui`) — v0.2.0 macOS Native Crisp Experience

Launch a zero-FFI, zero-CDN offline desktop workspace directly from the same single binary:

```bash
acorn gui                                   # Ephemeral 127.0.0.1 port + frameless app window
acorn gui release.acorn                     # Open archive directly in Explorer View
acorn gui --pack --vault src/ docs/         # Deep-link straight into Encrypted Vault preset
acorn gui --test release.acorn              # Run BLAKE3 + RS Block Health Heatmap immediately
acorn ui --port 41234 --no-open             # Print authenticated loopback URL without launching a browser
```

Protected fail-closed by a 256-bit CSPRNG one-time `#token=<hex>` (scrubbed via `history.replaceState` and sent as `X-Acorn-Token`), strict `Host`/`Origin` validation, `<= 1 MiB` JSON cap, and `ExtractLimits`. Features **macOS Native Crisp Light** default theme (plus `macOS Dark` & `Acorn Forest`), bilingual **中文 / EN**, Folder Tree + Breadcrumbs, multi-select `Extract Selected`, O(1) single-chunk **Quick Preview Drawer** (`Space`, `<= 512 KiB`, text & raster images only), **Bandizip Smart Extract** layout hints, 4-preset New Archive cards, **Reed-Solomon Block Health Heatmap**, and in-app Desktop Right-Click Menu installer.

### Native Direct UI Desktop App (`cmd/acorn-desktop`) — Zero Browser, Zero Electron

For a standalone native OS window rendered directly via **GPUI + GPUI-Kit (`gui@0.3.0`, `gui-kit@0.2.0`, `window@0.1.3`, `dialogs@0.1.8`)** with the **macOS Native Crisp** default theme (keeping root `acorn` 100% `[pure]`):

```bash
cd cmd/acorn-desktop
lin fetch .
lin test --no-cache .                                # Headless MockWindow E2E tests
lin run . -- ../../release.acorn --theme light       # Open native window (light|dark|forest)
lin build --opt speed -o acorn-desktop .             # Build standalone native desktop binary
```

Keyboard shortcuts: `O` (native Open dialog), `E` (Smart Extract folder dialog), `Up`/`Down` (virtualized file list), `Space` (O(1) Quick Preview drawer), `T` (BLAKE3 + Reed-Solomon Block Health Heatmap), `R` (RS self-healing repair), `D` (macOS Light/Dark toggle), `M` (cycle themes), `Right-Click` (context menu), `Esc` (dismiss overlays).

## Install & Right-Click Context Menus (Zero Root / Zero UAC)

Install `acorn` in user-space and register Bandizip-grade Explorer (embedded `acorn.ico` + HKCU cascades, double-click opens GUI preview) / Finder Quick Actions / Linux & Xinchuang (统信 UOS · 银河麒麟 Kylin · Deepin · KDE · GNOME) right-click menus in one line:

```bash
# macOS / Linux / 统信 UOS / 银河麒麟 Kylin (zero root)
curl -fsSL https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.sh | sh

# Or register/preview/remove menus directly from acorn CLI
acorn desktop install --dry-run
acorn desktop install --target auto --lang auto --menu-style smart
acorn desktop uninstall --target auto
```

```powershell
# Windows (zero UAC — HKCU\Software\Classes only)
irm https://raw.githubusercontent.com/lin-community/acorn/main/scripts/install.ps1 | iex
```

## Quickstart (Pure-Lin Library)

Add `acorn` in `lin.toml`:

```toml
[dependencies]
acorn = { pkg = "lin-community/acorn", version = ">=0.2.6" }
```

Pack, verify, self-heal, and extract in pure Lin:

```lin
import acorn

fun Example() -> Unit ! acorn.AcornError {
	let entries: List[acorn.ArchiveEntry] = [
		acorn.ArchiveEntry.Text("notes/hello.txt", "Hello from acorn!"),
		acorn.ArchiveEntry.Text("notes/config.toml", "mode = \"solid\"\n"),
	]

	let packed = try acorn.Pack(entries, acorn.PackOptions{
		codec: .Zstd
		level: 3
		solid: true
		recoveryPercent: 5
		password: .Some("strong-passphrase")
		hideNames: true
	})

	let verified = try acorn.Verify(packed.AsSlice(), acorn.ExtractOptions{
		password: .Some("strong-passphrase")
	})
	Println("valid=${verified.valid}, chunks=${verified.chunksVerified}")

	// If bit-rot occurs, self-heal byte-for-byte via Reed-Solomon:
	let repaired = try acorn.Repair(packed.AsSlice())
	let files = try acorn.Extract(repaired.0.AsSlice(), acorn.ExtractOptions{
		password: .Some("strong-passphrase")
		limits: acorn.ExtractLimits.Default()
	})
	Println("restored=${files.Len()}")
	.Ok(.())
}
```

## Honest Same-Machine Benchmarks

Measured on **Apple M6 (12 cores, 32 GiB RAM, macOS 27.3 arm64)** with `Lin 0.22.0-rc.1` (`--opt speed`), realistic 1 MiB & 8 MiB mixed source-code corpus, median of 5 runs:

- **Single Binary Size**: **6.69 MiB** (`7,016,356 B`) — zero external C codec/crypto libraries (`libSystem.B.dylib` only)
- **Cold Start (`acorn --version`)**: **1.74 ms** median (`1.57 ms` min)

| Tool / Mode | Archive Size | Ratio | Pack (CLI) | Unpack (CLI) | Notes |
| --- | ---: | ---: | ---: | ---: | --- |
| **acorn zstd `--solid` (1 MiB, 16 files)** | **37.8 KiB** | **27.76x** | **11.00 ms (90.9 MiB/s)** | **6.36 ms (157.2 MiB/s)** | **6.0x smaller & 2.38x faster** than `tar -czf` |
| **acorn lz4 (1 MiB)** | 393.3 KiB | 2.67x | **5.74 ms (174.1 MiB/s)** | **3.92 ms (255.2 MiB/s)** | Fastest CLI pack/unpack; **511.9 MiB/s** unpack at 8 MiB |
| **acorn brotli L4 (1 MiB)** | 156.3 KiB | 6.71x | 11.58 ms (86.4 MiB/s) | 5.18 ms (193.1 MiB/s) | Pure-Lin RFC 7932 |
| **acorn gzip L6 (1 MiB)** | 241.3 KiB | 4.35x | **14.59 ms (68.6 MiB/s)** | 5.37 ms (186.3 MiB/s) | **+26% faster pack** than `/usr/bin/gzip -6` |
| **acorn zstd L3 + 5% RS (1 MiB)** | 150.9 KiB | 6.95x | 27.14 ms (+9.05%) | **3.61 ms repair** | Heals 3 destroyed sectors byte-for-byte (100% BLAKE3) |
| **acorn zstd L3 + 5% RS (8 MiB)** | 1.11 MiB | 7.20x | 132.30 ms (**+5.51%**) | **6.07 ms repair** | Includes dual-mirrored BLAKE3 hash tables |
| **acorn lz4 + AES-256-GCM (8 MiB, fast KDF)** | 3.00 MiB | 2.67x | **322.9 MiB/s** | **410.6 MiB/s** | Hardware AES-256-GCM + `--hide-names` |
| **acorn zstd + AES-256-GCM (1 MiB, OWASP KDF)** | 138.4 KiB | 7.58x | 178.97 ms | 160.24 ms | Includes ~150 ms OWASP Argon2id (19 MiB, t=2) KDF |
| `/usr/bin/gzip -6` (1 MiB) | 230.6 KiB | 4.55x | 18.37 ms (54.4 MiB/s) | 4.78 ms (209.2 MiB/s) | macOS system C `gzip` |
| `/usr/bin/tar -czf` (1 MiB, 16 files) | 227.2 KiB | 4.61x | 26.16 ms (38.2 MiB/s) | 11.84 ms (84.4 MiB/s) | macOS system `bsdtar` + `gzip` |
| `python3` `compression.zstd` L3 (1 MiB) | 35.6 KiB | 29.47x | 11.20 ms (89.3 MiB/s) | 11.01 ms (90.8 MiB/s) | CLI end-to-end (in-process C: 0.21 / 0.09 ms) |

### In-Process Library Benchmarks (`Lin 0.22.0` GA)

Measured with `lin bench --opt speed --time 150ms --samples 3 .` (`aarch64-macos`, `v0.2.6`, `0 unsafe`):

| Benchmark | Median | Mean | Throughput | Alloc / op |
| --- | ---: | ---: | ---: | ---: |
| `BenchPackMixedMediaAutoStoreOn` | **`1.2 ms`** | `1.2 ms` | **`408.0 MB/s`** | `3.4 MB / 321` |
| `BenchPackMixedMediaForcedZstd` | **`1.3 ms`** | `1.3 ms` | **`393.2 MB/s`** | `8.4 MB / 515` |
| `BenchSortEntriesForSolid5000` | **`2.2 ms`** | `2.2 ms` | — | `547.0 KB / 4` |
| `BenchSolidPackStreamingZstd` | **`1.9 ms`** | `1.9 ms` | **`134.7 MB/s`** | `2.3 MB / 244` |
| `BenchMultiCoreChunkedZstdPack` | **`1.4 ms`** | `1.4 ms` | **`363.1 MB/s`** | `8.9 MB / 1022` |

## Architecture (Acyclic Pure-Lin Layers)

```text
src/
├── acorn.lin          # Root pub import facade + Pack / Extract / List / Verify / Inspect / Repair
├── core/              # Codec, ArchiveFormat, ArchiveEntry, PackOptions, KdfParams, reports, AcornError
├── security/          # ExtractLimits, ExtractOptions, Zip-Slip & symlink escape/pivot guards
├── codec/             # Pluggable Store / Zstd / Lz4 / Brotli / Gzip + DecompressBounded
├── crypto/            # Argon2id KDF, fail-closed OS CSPRNG, hardware AES-256-GCM AAD, volatile Zeroize
├── recovery/          # NEON GF(2^8) Cauchy Reed-Solomon parity, mirrored header & BLAKE3 repair
├── parallel/          # M:N Lin fiber chunk pipeline (HAS_THREADS) + WASI single-thread fallback
├── format/            # ACRN v1 wire codec, chunked/solid writer, verifier, extractor & RS repairer
└── compat/            # Auto-detect & safe pack/extract across 7 formats + atomic FS operations
cmd/acorn/             # Zero-friction CLI + native SIGINT/SIGTERM partial-file cleanup
cmd/acorn-desktop/     # Standalone Native Direct UI desktop app (GPUI + GPUI-Kit, zero browser)
```

## Lin Forest Universe

- **[Lin](https://linlang-dev.github.io/lin/)** — Modern systems & application language
- **[grove](https://lin-community.github.io/grove/)** — Pure-Lin standard ecosystem toolkit
- **[arbor](https://lin-community.github.io/arbor/)** — Full-stack 4-in-1 web framework
- **[acorn](https://lin-community.github.io/acorn/)** — Pure-Lin modern 7z-class self-healing archiver

## License

Apache-2.0 — see [LICENSE](LICENSE).
