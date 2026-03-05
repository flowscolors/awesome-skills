#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="${1:-$HOME/.opencode/agents/incident-responder}"
mkdir -p "$TARGET_DIR"
cp -R ./* "$TARGET_DIR/"
echo "Installed incident-responder to $TARGET_DIR"
