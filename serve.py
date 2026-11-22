#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Локальный сервер для просмотра архива диалогов DeepSeek.
Позволяет открывать архив как с этого Mac, так и с iPhone, iPad
и любых других устройств в вашей сети Wi-Fi.
"""

import os
import sys
import json
import socket
import webbrowser
from http.server import HTTPServer, SimpleHTTPRequestHandler

class QuietHandler(SimpleHTTPRequestHandler):
    current_port = 8000

    def do_GET(self):
        if self.path == '/api/info':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.end_headers()
            data = json.dumps({'ip': get_local_ip(), 'port': QuietHandler.current_port})
            self.wfile.write(data.encode('utf-8'))
            return
        super().do_GET()

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

    def log_message(self, format, *args):
        pass

def get_local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
    except Exception:
        ip = '127.0.0.1'
    finally:
        s.close()
    return ip

def find_free_port(start_port=8000, max_port=8100):
    for port in range(start_port, max_port):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(('0.0.0.0', port))
                return port
            except OSError:
                continue
    return start_port

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(base_dir)

    # Use PORT from environment (for Cloud hosting like Render/Railway) or find free local port
    port = int(os.environ.get('PORT', find_free_port(8000)))
    QuietHandler.current_port = port
    server_address = ('0.0.0.0', port)
    local_ip = get_local_ip()

    mac_url = f"http://localhost:{port}"
    phone_url = f"http://{local_ip}:{port}"

    try:
        httpd = HTTPServer(server_address, QuietHandler)
    except Exception as e:
        print(f"Ошибка запуска сервера: {e}")
        sys.exit(1)

    print("=" * 70)
    print("🚀 Локальный сервер архива DeepSeek запущен!")
    print("")
    print(f"💻 На этом компьютере Mac:  {mac_url}")
    if local_ip != '127.0.0.1':
        print(f"📱 С iPhone, iPad, Android: {phone_url}")
        print("   (устройства должны быть подключены к одной сети Wi-Fi)")
    print("")
    print("✨ Поиск по 1 006 чатам, медиафайлы и экспорт активны.")
    print("Для завершения работы нажмите Ctrl+C в этом окне.")
    print("=" * 70)

    # Open browser on Mac automatically
    try:
        webbrowser.open(mac_url)
    except Exception:
        pass

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен. До встречи!")
        httpd.server_close()

if __name__ == "__main__":
    main()
