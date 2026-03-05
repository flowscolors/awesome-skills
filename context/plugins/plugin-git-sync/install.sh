#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="${1:-$HOME/.opencode/plugins/plugin-git-sync}"
mkdir -p "$TARGET_DIR"
cp -R ./* "$TARGET_DIR/"
echo "Installed plugin-git-sync to $TARGET_DIR"
