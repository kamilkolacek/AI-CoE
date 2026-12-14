#!/usr/bin/env bash
# Build styled Word files from the Markdown documents in the numbered folders.
#
#   ./scripts/build.sh            # write .docx (and .pdf if LibreOffice is installed) to dist/
#   ./scripts/build.sh --inplace  # write each .docx next to its .md source (what the repo commits)
#
# Documents listed in KEEP (hand-built Word files) are skipped in --inplace mode.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MODE="${1:-dist}"
KEEP=()

command -v pandoc >/dev/null || { echo "pandoc is required: https://pandoc.org/installing.html" >&2; exit 1; }
python3 -c "import docx" 2>/dev/null || { echo "python-docx is required: pip install python-docx" >&2; exit 1; }
SOFFICE="$(command -v soffice || command -v libreoffice || true)"

find "$ROOT" -path "$ROOT/dist" -prune -o -path "$ROOT/[0-9][0-9]-*/*.md" -print \
  | grep -v '/README.md$' | sort | while read -r md; do
  rel="${md#"$ROOT"/}"
  name="$(basename "$md" .md)"
  if [ "$MODE" = "--inplace" ]; then
    for k in ${KEEP[@]+"${KEEP[@]}"}; do [ "$rel" = "$k" ] && continue 2; done
    dir="$(dirname "$md")"
  else
    dir="$ROOT/dist/$(dirname "$rel")"
  fi
  mkdir -p "$dir"
  pandoc "$md" --from gfm --resource-path="$(dirname "$md")" -o "$dir/$name.docx"
  python3 "$ROOT/scripts/style_docx.py" "$dir/$name.docx"
  echo "built ${dir#"$ROOT"/}/$name.docx"
  if [ "$MODE" != "--inplace" ] && [ -n "$SOFFICE" ]; then
    "$SOFFICE" --headless --convert-to pdf --outdir "$dir" "$dir/$name.docx" >/dev/null 2>&1 \
      && echo "built ${dir#"$ROOT"/}/$name.pdf"
  fi
done
