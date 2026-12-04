#!/bin/sh
cd "$(dirname "$0")"
python3 -m pip install -q -U yt-dlp
python3 dj_local.py "$@"
