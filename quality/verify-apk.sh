#!/usr/bin/env bash
set -euo pipefail
apk="${1:-Home.apk}"
tools="${BUILD_TOOLS:-$ANDROID_HOME/build-tools/35.0.0}"
tmp="$(mktemp -d)"
trap 'rm -rf -- "$tmp"' EXIT
"$tools/apksigner" verify --print-certs "$apk" > "$tmp/identity"
grep -Fxq 'Signer #1 certificate SHA-256 digest: 09e885a829dd55265442a45ab2a7c73dcd3b37fdd72c0af75ddbe3123a8df6c2' "$tmp/identity"
test "$(grep -c 'certificate SHA-256 digest:' "$tmp/identity")" -eq 1
"$tools/aapt2" dump badging "$apk" > "$tmp/app"
grep -q "^package: name='app\.home\.pocket\.six' versionCode=" "$tmp/app"
code="$(sed -n "s/^package: .*versionCode='\([0-9]\+\)'.*/\1/p" "$tmp/app")"
[[ "$code" =~ ^[1-9][0-9]{4,9}$ && "$code" -ge 60200 && "$code" -le 2100000000 ]]
if [[ -n "${EXPECTED_CODE:-}" ]]; then test "$code" = "$EXPECTED_CODE"; fi
"$tools/zipalign" -c -P 16 4 "$apk"
unzip -tqq "$apk"
printf '%s\n' "$code"
