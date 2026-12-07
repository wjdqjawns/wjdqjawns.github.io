"""
Local dev server for the portfolio site (no browser caching).

Usage (from anywhere):
    python tools/serve.py [port]      # default port 8000

Serves the repository root, so /pages/home.html, /styles/..., /data/... resolve
the same way they do on GitHub Pages. Every response carries Cache-Control:
no-store, so edited CSS/JS/HTML files are never served from the browser cache.
"""
import http.server
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    server = http.server.ThreadingHTTPServer(("", port), NoCacheHandler)
    print(f"Serving {ROOT} at http://localhost:{port}/  (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
