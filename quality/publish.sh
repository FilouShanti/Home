#!/usr/bin/env bash
# Only run in the publication step, once the Android signature has been checked.
set -euo pipefail
repo="$GITHUB_REPOSITORY"
[[ "$repo" = FilouShanti/Home && "$GITHUB_REF" = refs/heads/main ]]
code="$1"
[[ "$code" =~ ^[1-9][0-9]{4,9}$ ]]
tag="home-$code"
url="https://github.com/$repo/releases/latest/download/Home.apk"
test "$(gh api "repos/$repo/commits/main" --jq .sha)" = "$GITHUB_SHA"
previous="$(gh release list --repo "$repo" --limit 100 --exclude-drafts --exclude-pre-releases --json tagName,isLatest --jq '.[] | select(.isLatest) | .tagName')"
if [[ -n "$previous" && "$previous" != "$tag" ]]; then
  [[ "$previous" =~ ^home-([0-9]+)$ ]] || { echo 'Tag de version à vérifier.' >&2; exit 1; }
  (( code > BASH_REMATCH[1] )) || { echo 'Le code de version a diminué.' >&2; exit 1; }
fi
if [[ "$previous" != "$tag" ]]; then
  sha256sum Home.apk > Home.apk.sha256
  gh release create "$tag" Home.apk Home.apk.sha256 --repo "$repo" --latest --target "$GITHUB_SHA" \
    --title "Home pour Android · $code" --notes "Version de test. Ouvrir Home.apk pour installer ou mettre à jour la série 6. Android 10 ou ultérieur."
fi
# A private or stale download must never pass this check.
unset GH_TOKEN GITHUB_TOKEN
for attempt in 1 2 3 4 5; do
  if curl -q --proto '=https' --proto-redir '=https' -fsSL --connect-timeout 12 --max-time 100 -o "$RUNNER_TEMP/anonymous.apk" "$url" &&
    cmp -s Home.apk "$RUNNER_TEMP/anonymous.apk"; then
    echo "[Télécharger Home.apk]($url)" >> "$GITHUB_STEP_SUMMARY"
    echo 'Téléchargement public identique au fichier signé.'
    exit 0
  fi
  sleep "$((attempt * 3))"
done
echo "Téléchargement public inaccessible ou différent." >&2
exit 1
