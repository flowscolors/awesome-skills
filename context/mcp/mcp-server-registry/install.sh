#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="${1:-$HOME/.opencode/mcp/mcp-server-registry}"
mkdir -p "$TARGET_DIR"
cp -R ./* "$TARGET_DIR/"
echo "Installed mcp-server-registry to $TARGET_DIR"
