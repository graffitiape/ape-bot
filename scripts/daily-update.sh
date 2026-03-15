#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
echo "Running APE-BOT via Claude Code (interactive)..."
claude --prompt "/project:generate-suggestions"
