#!/usr/bin/env python3
import http.server
import socketserver
import os

# 设置工作目录
os.chdir('F:\\shijie')

PORT = 8000

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"服务器运行在端口 {PORT}")
    print(f"请在浏览器中打开: http://localhost:{PORT}/galgame_final.html")
    httpd.serve_forever()