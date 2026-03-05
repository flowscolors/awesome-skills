#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="${1:-$HOME/.opencode/skills/skill-qa-checklist}"
mkdir -p "$TARGET_DIR"
cp -R ./* "$TARGET_DIR/"
echo "Installed skill-qa-checklist to $TARGET_DIR"
