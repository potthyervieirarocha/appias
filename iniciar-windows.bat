@echo off
cd /d "%~dp0"
python -m pip install -q -U yt-dlp
python dj_local.py %*
pause
