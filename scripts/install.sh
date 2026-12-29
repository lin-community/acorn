#!/usr/bin/env sh
# acorn (橡果) user-space installer for Linux / macOS / 统信 UOS / 银河麒麟 Kylin (zero root).
set -eu

INSTALL_DIR="${ACORN_INSTALL_DIR:-$HOME/.local/bin}"
WITH_DESKTOP="${ACORN_DESKTOP_INSTALL:-1}"
DESKTOP_TARGET="${ACORN_DESKTOP_TARGET:-auto}"

mkdir -p "$INSTALL_DIR"

if command -v lin >/dev/null 2>&1; then
  echo "==> Building acorn CLI from source via Lin toolchain..."
  TMP_DIR="$(mktemp -d)"
  trap 'rm -rf "$TMP_DIR"' EXIT INT TERM
  if [ -f "./lin.toml" ] && grep -q 'name = "acorn"' ./lin.toml; then
    lin build --opt speed -o "$INSTALL_DIR/acorn" ./cmd/acorn
  else
    git clone --depth 1 https://github.com/lin-community/acorn.git "$TMP_DIR/acorn"
    (cd "$TMP_DIR/acorn" && lin fetch . && lin build --opt speed -o "$INSTALL_DIR/acorn" ./cmd/acorn)
  fi
else
  echo "error: Lin toolchain not found. Install Lin first:" >&2
  echo "  curl -fsSL https://linlang-dev.github.io/lin/install.sh | sh" >&2
  exit 1
fi

chmod 0755 "$INSTALL_DIR/acorn"
echo "==> Installed: $INSTALL_DIR/acorn ($("$INSTALL_DIR/acorn" --version))"

if [ "$WITH_DESKTOP" = "1" ]; then
  echo "==> Registering user-space file association & right-click menu (target=$DESKTOP_TARGET)..."
  "$INSTALL_DIR/acorn" desktop install --target "$DESKTOP_TARGET"
fi

case ":${PATH:-}:" in
  *":$INSTALL_DIR:"*) ;;
  *) echo "Tip: add $INSTALL_DIR to your PATH (e.g. export PATH=\"$INSTALL_DIR:\$PATH\")." ;;
esac
