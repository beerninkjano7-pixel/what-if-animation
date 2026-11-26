#!/usr/bin/env bash
# Baut PPTX + PDF. PPTX_SKILL_DIR muss auf das pptx-Skill-Verzeichnis zeigen (validate/soffice/apply_theme).
set -euo pipefail
cd "$(dirname "$0")"
export NODE_PATH="$PWD/node_modules:$(npm root -g)"
node build.js
python3 postprocess.py dist/Wirkungsgrad_Praesentation.pptx
python3 "$PPTX_SKILL_DIR/scripts/office/validate.py" dist/Wirkungsgrad_Praesentation.pptx
(cd dist && python3 "$PPTX_SKILL_DIR/scripts/office/soffice.py" --headless --convert-to pdf Wirkungsgrad_Praesentation.pptx >/dev/null)
node script_pdf.js
