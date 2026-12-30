#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
APP_DIR="$DIST_DIR/Acorn.app"
VERSION="0.2.2"

if [[ -n "${LIN_BIN:-}" ]]; then
  LIN="$LIN_BIN"
elif [[ -n "${LIN_HOME:-}" && -x "$LIN_HOME/bin/lin" ]]; then
  LIN="$LIN_HOME/bin/lin"
else
  LIN="$(command -v lin)"
fi

echo "==> Building acorn CLI and acorn-desktop (--opt speed) with $LIN"
rm -rf "$APP_DIR"
mkdir -p "$APP_DIR/Contents/MacOS" "$APP_DIR/Contents/Resources"

(cd "$ROOT_DIR" && "$LIN" build --opt speed -o "$APP_DIR/Contents/MacOS/acorn" ./cmd/acorn)
(cd "$ROOT_DIR/cmd/acorn-desktop" && "$LIN" build --opt speed -o "$APP_DIR/Contents/MacOS/acorn-desktop" .)
chmod +x "$APP_DIR/Contents/MacOS/acorn" "$APP_DIR/Contents/MacOS/acorn-desktop"

echo "==> Generating macOS Forest Acorn icon (acorn.icns)"
WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT
ICONSET="$WORK_DIR/acorn.iconset"
mkdir -p "$ICONSET"

python3 - "$ICONSET" <<'PYEOF'
import math, os, struct, sys, zlib

def write_png(path, size):
    rows = []
    cx = cy = size * 0.5
    rad = size * 0.44
    corner = size * 0.22
    for y in range(size):
        row = bytearray([0])
        ny = (y + 0.5) / size
        for x in range(size):
            nx = (x + 0.5) / size
            dx = max(abs(x + 0.5 - cx) - (rad - corner), 0.0)
            dy = max(abs(y + 0.5 - cy) - (rad - corner), 0.0)
            dist = math.hypot(dx, dy) - corner
            if dist > 1.0:
                row.extend((0, 0, 0, 0))
                continue
            alpha = 255 if dist <= 0.0 else int(max(0.0, min(1.0, 1.0 - dist)) * 255)
            # Forest green-to-amber vertical gradient + acorn emblem
            t = max(0.0, min(1.0, nx * 0.45 + ny * 0.55))
            r, g, b = int(6 + 114 * (t ** 1.4)), int(95 + 25 * (1.0 - abs(t - 0.5))), int(70 * (1.0 - t) + 15 * t)
            if abs(nx - 0.5) < 0.035 and 0.16 <= ny <= 0.29:
                r, g, b = 209, 250, 229
            if ((nx - 0.60) / 0.12) ** 2 + ((ny - 0.22) / 0.055) ** 2 <= 1.0:
                r, g, b = 52, 211, 153
            if 0.42 <= ny <= 0.82:
                w = 0.23 * math.sin(((ny - 0.42) / 0.40) * math.pi * 0.82 + 0.35)
                if abs(nx - 0.5) <= max(0.0, w):
                    nt = (ny - 0.42) / 0.40
                    r, g, b = int(253 - 73 * nt), int(224 - 140 * nt), int(128 - 118 * nt)
            if ny <= 0.46 and ((nx - 0.5) / 0.26) ** 2 + ((ny - 0.43) / 0.16) ** 2 <= 1.0:
                ct = max(0.0, min(1.0, (ny - 0.27) / 0.19))
                r, g, b = int(254 - 37 * ct), int(243 - 124 * ct), int(199 - 193 * ct)
                if int((nx + ny) * 26) % 4 == 0:
                    r, g, b = int(r * 0.82), int(g * 0.78), int(b * 0.72)
            row.extend((r, g, b, alpha))
        rows.append(bytes(row))
    raw = b"".join(rows)
    def chunk(tag, payload):
        return struct.pack(">I", len(payload)) + tag + payload + struct.pack(">I", zlib.crc32(tag + payload) & 0xFFFFFFFF)
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 6)) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)

out_dir = sys.argv[1]
for base in (16, 32, 128, 256, 512):
    write_png(os.path.join(out_dir, f"icon_{base}x{base}.png"), base)
    write_png(os.path.join(out_dir, f"icon_{base}x{base}@2x.png"), base * 2)
PYEOF

iconutil -c icns "$ICONSET" -o "$APP_DIR/Contents/Resources/acorn.icns"

cat > "$APP_DIR/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>Acorn</string>
  <key>CFBundleDisplayName</key><string>Acorn 橡果</string>
  <key>CFBundleIdentifier</key><string>org.linlang.acorn</string>
  <key>CFBundleVersion</key><string>${VERSION}</string>
  <key>CFBundleShortVersionString</key><string>${VERSION}</string>
  <key>CFBundleExecutable</key><string>acorn-desktop</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleIconFile</key><string>acorn</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>LSMinimumSystemVersion</key><string>12.0</string>
  <key>UTExportedTypeDeclarations</key>
  <array>
    <dict>
      <key>UTTypeIdentifier</key><string>org.linlang.acorn.archive</string>
      <key>UTTypeDescription</key><string>Acorn Self-Healing Archive</string>
      <key>UTTypeConformsTo</key>
      <array>
        <string>public.archive</string>
        <string>public.data</string>
      </array>
      <key>UTTypeTagSpecification</key>
      <dict>
        <key>public.filename-extension</key>
        <array>
          <string>acorn</string>
        </array>
        <key>public.mime-type</key>
        <string>application/x-acorn</string>
      </dict>
    </dict>
  </array>
  <key>CFBundleDocumentTypes</key>
  <array>
    <dict>
      <key>CFBundleTypeName</key><string>Acorn &amp; Standard Archives</string>
      <key>CFBundleTypeRole</key><string>Editor</string>
      <key>LSItemContentTypes</key>
      <array>
        <string>org.linlang.acorn.archive</string>
        <string>public.zip-archive</string>
        <string>public.tar-archive</string>
        <string>org.gnu.gnu-zip-archive</string>
      </array>
      <key>CFBundleTypeExtensions</key>
      <array>
        <string>acorn</string><string>zip</string><string>tar</string>
        <string>gz</string><string>tgz</string><string>zst</string>
        <string>lz4</string><string>br</string>
      </array>
    </dict>
    <dict>
      <key>CFBundleTypeName</key><string>Files and Folders to Pack</string>
      <key>CFBundleTypeRole</key><string>Viewer</string>
      <key>LSItemContentTypes</key>
      <array>
        <string>public.item</string>
        <string>public.folder</string>
        <string>public.data</string>
      </array>
    </dict>
  </array>
</dict>
</plist>
PLIST

echo "==> Creating sample-demo.acorn (--solid --recovery 10)"
DEMO_SRC="$WORK_DIR/acorn-demo"
mkdir -p "$DEMO_SRC/src" "$DEMO_SRC/config" "$DEMO_SRC/notes"
cat > "$DEMO_SRC/README.md" <<'EOF'
# Acorn 橡果 0.2.2 — Demo Archive
100% Pure-Lin modern 7z-class archiver with:
- ACRN v1 chunked & `--solid` Zstd/LZ4/Brotli/Gzip/Store containers
- Auto-Store incompressible media/high-entropy skip
- AES-256-GCM + Argon2id + BLAKE3 authenticated vaults
- Reed-Solomon 10% self-healing recovery blocks (press `T` in Acorn.app!)
EOF
cat > "$DEMO_SRC/src/hello.lin" <<'EOF'
fun Main() {
	Println("Hello from Acorn 橡果 0.2.2 (100% Pure-Lin)!")
}
EOF
cat > "$DEMO_SRC/config/acorn.json" <<'EOF'
{
  "name": "acorn",
  "version": "0.2.2",
  "codec": "zstd",
  "solid": true,
  "recoveryPercent": 10,
  "autoStore": true
}
EOF
cat > "$DEMO_SRC/notes/架构说明.md" <<'EOF'
# 橡果原生桌面端（macOS Native Crisp）
- 字体：Apple San Francisco (`SFNS.ttf`) + macOS 原生中文 `.ttc`（`PingFang.ttc` / `STHeiti Light.ttc`）+ 256 级解析抗锯齿
- 输入法：原生支持 macOS 拼音 / 五笔中文 IME 内联下划线预编辑与光标候选窗跟随
- 快捷键：`O` 打开 · `N` 新建压缩 · `E` 智能解压 · `Space` 快速预览 · `T` 校验与 RS 热力图 · `R` 自愈修复 · `D` 深色模式
EOF

"$APP_DIR/Contents/MacOS/acorn" pack --solid --recovery 10 -o "$DIST_DIR/sample-demo.acorn" "$DEMO_SRC"
cp "$DIST_DIR/sample-demo.acorn" "$APP_DIR/Contents/Resources/sample-demo.acorn"

echo "==> Ad-hoc signing $APP_DIR"
codesign --force --deep --sign - "$APP_DIR"
codesign --verify --deep --strict "$APP_DIR"
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$APP_DIR" >/dev/null 2>&1 || true
echo "==> Done: $APP_DIR & $DIST_DIR/sample-demo.acorn"
