#!/bin/bash
# Pasang mesin suara (Supertonic 3 lewat sherpa-onnx). Pakai: siapkan-suara.sh <folder>
set -e; mkdir -p "$1"; cd "$1"
[ -x v/bin/python ] || python3 -m venv v
v/bin/python -c "import sherpa_onnx,sys; sys.exit(not sherpa_onnx.__version__.startswith('1.'))" 2>/dev/null || v/bin/pip -q install 'sherpa-onnx<2' numpy
M=sherpa-onnx-supertonic-3-tts-int8-2026-05-11
[ -f $M/voice.bin ] || curl -sSL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$M.tar.bz2 | tar xj
echo siap
