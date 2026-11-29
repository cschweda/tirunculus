#!/usr/bin/env bash
# Copy the recordings to the server that serves them. Only new or changed
# files travel. Nothing is deleted on the server: an older page that someone
# still has open may ask for an older clip.
#
#   AUDIO_REMOTE   where to copy to    default forge@audio.tirunculus.com:/home/forge/audio.tirunculus.com/public/
#   AUDIO_URL      where they are read default https://audio.tirunculus.com
set -euo pipefail

cd "$(dirname "$0")/../.."
SOURCE="apps/site/public/audio/"
REMOTE="${AUDIO_REMOTE:-forge@audio.tirunculus.com:/home/forge/audio.tirunculus.com/public/}"
URL="${AUDIO_URL:-https://audio.tirunculus.com}"

[ -d "$SOURCE" ] || { echo "No recordings in $SOURCE. Run: pnpm audio" >&2; exit 1; }

echo "Copying $(find "$SOURCE" -name '*.mp3' | wc -l | tr -d ' ') recordings to $REMOTE"
# ssh checks the server's host key as usual: an unknown or changed key stops the copy.
# Only the filter may come up empty; a failed copy still fails the script.
rsync -az --stats --include='*/' --include='*.mp3' --exclude='*' "$SOURCE" "$REMOTE" |
  { grep -E 'files transferred|total size' || true; }

# Check that one recording from each voice can be fetched by a browser.
failed=0
for voice in "$SOURCE"*/; do
  name="$(basename "$voice")"
  clip="$(ls "$voice" | head -1)"
  status="$(curl -s -o /dev/null -w '%{http_code}' "$URL/$name/$clip")"
  if [ "$status" != "200" ]; then
    echo "  $name: $URL/$name/$clip answered $status" >&2
    failed=1
  fi
done
[ "$failed" = 0 ] && echo "Every voice answers at $URL" || exit 1
