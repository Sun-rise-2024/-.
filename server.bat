@echo off
cd /d F:\shijie
echo Starting web server...
echo Open http://localhost:8000/galgame_final.html in your browser
python -m http.server 8000
pause