#!/bin/zsh
cd "${0:A:h}" || exit 1
if ! command -v npm >/dev/null; then
  export PATH="$HOME/.local/node-v24.18.1/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
fi
export PORT="${PORT:-4173}"
if curl -fsS --max-time 2 "http://127.0.0.1:$PORT/" 2>/dev/null | grep -F '动物园 · Zoo' >/dev/null; then
  echo "http://127.0.0.1:$PORT/"
  exit 0
fi
exec npm start
