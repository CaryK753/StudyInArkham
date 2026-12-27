#!/usr/bin/env python3
"""Local SPA static server for StudyInArkham / VividNovel.

- Serves existing static files normally.
- Falls back to index.html (200 OK) for valid History API SPA routes.
- Serves 404.html (404 Not Found) for unknown routes or missing files.
"""
import os
import re
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
SPA_ROUTE_RE = re.compile(r"^/(?:bookshelf|home|atlas|play|gallery|inspector|saves)(?:/.*)?$")


class VividNovelHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".webmanifest": "application/manifest+json; charset=utf-8",
        ".svg": "image/svg+xml",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        clean_path = self.path.split("?", 1)[0].split("#", 1)[0]
        if clean_path == "/sw.js":
            self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
            self.send_header("Service-Worker-Allowed", "/")
        super().end_headers()

    def send_custom_404(self):
        err_path = os.path.join(ROOT, "404.html")
        if os.path.isfile(err_path):
            with open(err_path, "rb") as f:
                body = f.read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
        else:
            super().send_error(404, "File not found")

    def _resolve_target(self):
        clean_path = self.path.split("?", 1)[0].split("#", 1)[0]
        if clean_path == "/":
            return "file", "/index.html"
        local_path = os.path.normpath(os.path.join(ROOT, clean_path.lstrip("/")))
        if not local_path.startswith(ROOT):
            return "404", None
        if os.path.isfile(local_path):
            return "file", clean_path
        if os.path.isdir(local_path) and os.path.isfile(os.path.join(local_path, "index.html")):
            return "file", clean_path.rstrip("/") + "/index.html"
        if SPA_ROUTE_RE.match(clean_path):
            return "file", "/index.html"
        return "404", None

    def do_GET(self):
        kind, target = self._resolve_target()
        if kind == "404":
            self.send_custom_404()
            return
        self.path = target
        super().do_GET()

    def do_HEAD(self):
        kind, target = self._resolve_target()
        if kind == "404":
            self.send_custom_404()
            return
        self.path = target
        super().do_HEAD()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8123
    host = sys.argv[2] if len(sys.argv) > 2 else "127.0.0.1"
    server = ThreadingHTTPServer((host, port), VividNovelHandler)
    print(f"Serving StudyInArkham (SPA mode) at http://{host}:{port}/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
        server.server_close()


if __name__ == "__main__":
    main()
