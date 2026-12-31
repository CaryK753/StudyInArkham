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

    def serve_video_range(self):
        # Chrome needs byte ranges to resume a music-timed scene at its saved page.
        match = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""))
        if not self.path.endswith(".mp4") or not match or not any(match.groups()):
            return False
        with open(self.translate_path(self.path), "rb") as stream:
            size = os.fstat(stream.fileno()).st_size
            left, right = match.groups()
            start = int(left) if left else max(0, size - int(right))
            end = min(size - 1, int(right)) if left and right else size - 1
            if start > end:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{size}")
                self.end_headers()
                return True
            self.send_response(206)
            self.send_header("Content-Type", "video/mp4")
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
            self.send_header("Content-Length", str(end - start + 1))
            self.end_headers()
            stream.seek(start)
            while stream.tell() <= end:
                chunk = stream.read(min(65536, end + 1 - stream.tell()))
                if not chunk:
                    break
                self.wfile.write(chunk)
        return True

    def do_GET(self):
        kind, target = self._resolve_target()
        if kind == "404":
            self.send_custom_404()
            return
        self.path = target
        if not self.serve_video_range():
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
