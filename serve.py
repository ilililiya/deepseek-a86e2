#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Высокопроизводительный сервер для архива диалогов DeepSeek:
- Многопоточный (ThreadingHTTPServer): запросы не блокируют друг друга
- Автоматическое GZIP-сжатие: уменьшает размер файлов в 5-8 раз
- Кэширование для мобильного браузера Safari
"""

import os
import sys
import json
import gzip
import socket
import mimetypes
from io import BytesIO
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

COMPRESSIBLE_TYPES = {
    'text/html', 'text/css', 'application/javascript', 'text/javascript',
    'application/json', 'image/svg+xml', 'text/plain', 'text/markdown'
}

# Cache compressed responses for small/medium static files
_gzip_cache = {}

class OptimizedHandler(SimpleHTTPRequestHandler):
    current_port = 8000

    def do_GET(self):
        if self.path == '/api/info':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            data = json.dumps({'ip': get_local_ip(), 'port': OptimizedHandler.current_port})
            self.wfile.write(data.encode('utf-8'))
            return

        super().do_GET()

    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            parts = [p for p in self.path.split('/') if p]
            if not self.path.endswith('/'):
                self.send_response(301)
                self.send_header("Location", self.path + "/")
                self.end_headers()
                return None
            for index in "index.html", "index.htm":
                index_path = os.path.join(path, index)
                if os.path.exists(index_path):
                    path = index_path
                    break
            else:
                return super().send_head()

        ctype, _ = mimetypes.guess_type(path)
        if ctype is None:
            ctype = 'application/octet-stream'

        try:
            f = open(path, 'rb')
        except OSError:
            self.send_error(404, "File not found")
            return None

        # Check if client accepts gzip and file is compressible
        accept_encoding = self.headers.get('Accept-Encoding', '')
        should_compress = ('gzip' in accept_encoding) and (ctype in COMPRESSIBLE_TYPES)

        try:
            fs = os.fstat(f.fileno())
            file_mtime = fs.st_mtime
            raw_size = fs.st_size

            if should_compress and raw_size > 512:
                # Check memory cache
                cache_key = (path, file_mtime)
                if cache_key in _gzip_cache:
                    compressed_data = _gzip_cache[cache_key]
                else:
                    raw_data = f.read()
                    f.close()
                    compressed_data = gzip.compress(raw_data, compresslevel=6)
                    # Cache files under 15MB
                    if len(compressed_data) < 15 * 1024 * 1024:
                        _gzip_cache[cache_key] = compressed_data

                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Encoding", "gzip")
                self.send_header("Content-Length", str(len(compressed_data)))
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Cache-Control", "public, max-age=3600")
                self.end_headers()
                return BytesIO(compressed_data)

            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(raw_size))
            self.send_header("Access-Control-Allow-Origin", "*")
            if any(path.endswith(ext) for ext in ('.css', '.js', '.png', '.jpg', '.jpeg', '.webp', '.svg')):
                self.send_header("Cache-Control", "public, max-age=86400")
            else:
                self.send_header("Cache-Control", "public, max-age=3600")
            self.end_headers()
            return f
        except Exception:
            f.close()
            raise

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

    port = int(os.environ.get('PORT', find_free_port(8000)))
    OptimizedHandler.current_port = port
    server_address = ('0.0.0.0', port)
    local_ip = get_local_ip()

    try:
        httpd = ThreadingHTTPServer(server_address, OptimizedHandler)
    except Exception as e:
        print(f"Ошибка запуска сервера: {e}")
        sys.exit(1)

    print("=" * 70)
    print("🚀 Многопоточный сервер архива DeepSeek с GZIP запущен!")
    print(f"💻 Порт: {port} | Локальный IP: {local_ip}")
    print("=" * 70)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")
        httpd.server_close()

if __name__ == "__main__":
    main()
