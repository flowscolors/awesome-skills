#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="${1:-$HOME/.opencode/mcp/mcp-gateway-deployment}"
mkdir -p "$TARGET_DIR"
cp -R ./* "$TARGET_DIR/"
echo "Installed mcp-gateway-deployment to $TARGET_DIR"
