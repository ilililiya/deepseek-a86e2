#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
DeepSeek Web Viewer - Comprehensive Stability & Functionality Test Suite
Tests HTML, CSS, JS, JSON data integrity, and local HTTP endpoints.
"""

import sys
import os
import json
import re
import socket
import threading
import time
import http.server
import urllib.request

failed_tests = []
passed_tests = []

def test(name):
    def decorator(fn):
        def wrapper():
            print(f"[RUNNING] {name}...", end=" ")
            try:
                fn()
                print("PASSED \u2705")
                passed_tests.append(name)
            except Exception as e:
                print(f"FAILED \u274c: {e}")
                failed_tests.append((name, str(e)))
        return wrapper
    return decorator

@test("HTML Structure & Security Check")
def test_html():
    with open("index.html", "r", encoding="utf-8") as f:
        html = f.read()

    # Required IDs
    required_ids = [
        "authScreen", "authPinView", "authLoginView", "pinInput", "btnAuthSubmit",
        "btnShowLoginView", "btnBackToPinView", "loginUserInput", "loginPassInput",
        "btnLoginSubmit", "appContainer", "sidebar", "chatStream", "btnScrollBottom",
        "searchInput", "tabChats", "tabDashboard", "changePinModal", "btnMobileBack"
    ]
    for el_id in required_ids:
        assert f'id="{el_id}"' in html, f"Missing element with id='{el_id}'"

    # Security: No plaintext default passwords in placeholders
    assert "7777" not in html, "Found hardcoded '7777' in HTML!"
    assert 'placeholder="admin"' not in html.lower(), "Found 'admin' placeholder in HTML!"
    assert "по умолчанию" not in html.lower(), "Found 'по умолчанию' hint in HTML!"

    # iOS PWA tags
    assert 'apple-mobile-web-app-capable' in html, "Missing apple-mobile-web-app-capable meta"
    assert 'apple-touch-icon' in html, "Missing apple-touch-icon"

@test("CSS Syntax & iOS 27 Design Integrity")
def test_css():
    with open("viewer.css", "r", encoding="utf-8") as f:
        css = f.read()

    # Brackets check
    stack = []
    for i, ch in enumerate(css):
        if ch == '{': stack.append(('{', i))
        elif ch == '}':
            assert len(stack) > 0, f"Unmatched closing brace at {i}"
            stack.pop()
    assert len(stack) == 0, f"Unclosed {len(stack)} braces in CSS"

    # iOS 27 design features
    assert "backdrop-filter" in css, "Missing backdrop-filter for glassmorphism"
    assert "env(safe-area-inset-top" in css, "Missing safe-area-inset-top for iPhone"
    assert "env(safe-area-inset-bottom" in css, "Missing safe-area-inset-bottom for iPhone"
    assert ".btn-scroll-bottom" in css, "Missing .btn-scroll-bottom selector"
    assert ".code-mac-dots" in css, "Missing macOS traffic lights styling"
    assert ".message-user" in css and ".message-asst" in css, "Missing message bubble positioning classes"

@test("JS Syntax & Code Flow Integrity")
def test_js():
    with open("viewer.js", "r", encoding="utf-8") as f:
        js = f.read()

    # Balance check
    stack = []
    brackets = {'{': '}', '(': ')', '[': ']'}
    in_str = None
    escape = False
    in_line_comment = False
    in_block_comment = False

    for i, ch in enumerate(js):
        if in_line_comment:
            if ch == '\n': in_line_comment = False
            continue
        if in_block_comment:
            if js[i-1:i+1] == '*/': in_block_comment = False
            continue
        if in_str:
            if escape: escape = False
            elif ch == '\\': escape = True
            elif ch == in_str: in_str = None
            continue
        if js[i:i+2] == '//': in_line_comment = True; continue
        if js[i:i+2] == '/*': in_block_comment = True; continue
        if ch in ('"', "'", '`'): in_str = ch; continue

        if ch in brackets: stack.append((ch, i))
        elif ch in brackets.values():
            assert len(stack) > 0, f"Unmatched {ch} at {i}"
            op, _ = stack.pop()
            assert brackets[op] == ch, f"Mismatched {op} and {ch} at {i}"
    assert len(stack) == 0, f"Unclosed brackets in JS: {stack[:5]}"

    # Critical logic present
    assert "btnScrollBottom" in js, "Missing btnScrollBottom handler in JS"
    assert "CHAT_PAGE_SIZE" in js, "Missing progressive CHAT_PAGE_SIZE in JS"
    assert "computeHash" in js, "Missing computeHash function in JS"
    assert "verifyPin" in js, "Missing verifyPin function in JS"
    assert "renderMathInElement" in js, "Missing scoped KaTeX in JS"

@test("Data Files Integrity (Catalog, Search Index, Stats)")
def test_data():
    with open("catalog.json", "r", encoding="utf-8") as f:
        cat = json.load(f)
    assert len(cat) > 1000, f"Catalog has {len(cat)} items, expected >1000"

    with open("stats.json", "r", encoding="utf-8") as f:
        stats = json.load(f)
    assert "total_chats" in stats and stats["total_chats"] > 1000, "Invalid stats.json"

    # Test giant session file 88e56215-418c-43a9-9197-8587b4be55dc
    sample_file = "chat_sessions/88e56215-418c-43a9-9197-8587b4be55dc.json"
    with open(sample_file, "r", encoding="utf-8") as f:
        sess = json.load(f)
    assert "messages" in sess and len(sess["messages"]) == 252, "88e56215 session corrupted!"

@test("Local HTTP Server & Asset Delivery")
def test_http_delivery():
    # Pick a random free port
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.bind(("", 0))
    port = sock.getsockname()[1]
    sock.close()

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, format, *args):
            pass

    server = http.server.HTTPServer(("127.0.0.1", port), QuietHandler)
    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()
    time.sleep(0.3)

    test_endpoints = [
        "/",
        "/index.html",
        "/viewer.css",
        "/viewer.js",
        "/catalog.json",
        "/manifest.json",
        "/assets/vendor/marked.min.js",
        "/assets/vendor/highlight.min.js",
        "/assets/vendor/katex.min.js",
        "/chat_sessions/88e56215-418c-43a9-9197-8587b4be55dc.json"
    ]

    try:
        for ep in test_endpoints:
            url = f"http://127.0.0.1:{port}{ep}"
            req = urllib.request.Request(url, headers={"User-Agent": "DeepSeekTestRunner/1.0"})
            with urllib.request.urlopen(req, timeout=3) as resp:
                assert resp.status == 200, f"Expected 200 for {ep}, got {resp.status}"
                data = resp.read()
                assert len(data) > 0, f"Empty response for {ep}"
    finally:
        server.shutdown()
        server.server_close()

@test("Liquid Glass Icon Assets Verification")
def test_icons():
    from PIL import Image
    expected_icons = {
        "assets/icons/apple-touch-icon.png": (180, 180),
        "assets/icons/icon-192.png": (192, 192),
        "assets/icons/icon-512.png": (512, 512),
        "assets/icons/favicon.png": (64, 64)
    }
    for path, expected_size in expected_icons.items():
        assert os.path.exists(path), f"Missing icon at {path}"
        with Image.open(path) as img:
            assert img.size == expected_size, f"Icon {path} size is {img.size}, expected {expected_size}"
            assert img.format == "PNG", f"Icon {path} format is {img.format}, expected PNG"

    with open("manifest.json", "r", encoding="utf-8") as f:
        mf = json.load(f)
    assert mf.get("background_color") == "#000000", "manifest.json background_color is not #000000"
    assert mf.get("theme_color") == "#000000", "manifest.json theme_color is not #000000"

@test("Light & Dark Theme System Integrity")
def test_theme_system():
    with open("index.html", "r", encoding="utf-8") as f:
        html = f.read()
    assert 'data-theme="light"' in html, "index.html does not initialize with data-theme='light'"
    assert 'highlightThemeStyle' in html, "Missing #highlightThemeStyle link in index.html"

    with open("viewer.css", "r", encoding="utf-8") as f:
        css = f.read()
    assert '[data-theme="light"]' in css, "Missing [data-theme='light'] block in viewer.css"
    assert '[data-theme="dark"]' in css, "Missing [data-theme='dark'] block in viewer.css"

    with open("viewer.js", "r", encoding="utf-8") as f:
        js = f.read()
    assert 'highlight-light.min.css' in js, "viewer.js does not reference highlight-light.min.css"
    assert 'highlight-dark.min.css' in js, "viewer.js does not reference highlight-dark.min.css"

def main():
    print("=" * 60)
    print("Running DeepSeek Archive iOS 27 System Test Suite")
    print("=" * 60)

    test_html()
    test_css()
    test_js()
    test_data()
    test_icons()
    test_theme_system()
    test_http_delivery()

    print("=" * 60)
    print(f"Results: {len(passed_tests)} Passed, {len(failed_tests)} Failed")
    print("=" * 60)

    if failed_tests:
        for name, err in failed_tests:
            print(f" - {name}: {err}")
        sys.exit(1)
    else:
        print("ALL TESTS PASSED WITH 100% SUCCESS \U0001f389")
        sys.exit(0)

if __name__ == "__main__":
    main()
