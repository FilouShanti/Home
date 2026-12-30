#!/usr/bin/env bash
# A single signed application for Android. Two chunks keep uploads within the transfer limit.
set -euo pipefail
cd "$(dirname "$0")/.."
work="$(mktemp -d)"
trap 'rm -rf -- "$work"' EXIT
cat downloads/transport/Home.part[0-9][0-9] > "$work/Home.apk"
(cd "$work"; sha256sum -c "$OLDPWD/downloads/Home.apk.sha256")
unzip -p "$work/Home.apk" assets/words.bin > "$work/words.bin"
(cd "$work"; sha256sum -c "$OLDPWD/quality/words.sha256")
mv "$work/Home.apk" downloads/Home.apk
mv "$work/words.bin" assets/words.bin
