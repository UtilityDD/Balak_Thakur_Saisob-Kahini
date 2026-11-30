# -*- coding: utf-8 -*-
"""Serve the SVG + image-prop review desk, with live SVG/image links and saved comments."""
from __future__ import annotations

import json
import mimetypes
import sys
import traceback
from datetime import datetime, timezone
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import unquote, urlparse

HOST = "0.0.0.0"
PORT = 3200

SHARED = Path(r"C:\Dipankar\Balak_Thakur_AI_Studio\02_Shared_Assets")
PROD_SRC = Path(r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\src")
PROD_IMG = Path(r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images")
COMMENTS = SHARED / "library_review_comments.json"
HTML_NAME = "SVG_ImageProp_Library_REVIEW.html"
LOG = Path(r"C:\Dipankar\Balak_Thakur_Production\_asset_census\review_server.log")


def log(msg: str) -> None:
    line = "[%s] %s\n" % (datetime.now().strftime("%d/%b/%Y %H:%M:%S"), msg)
    try:
        with LOG.open("a", encoding="utf-8") as f:
            f.write(line)
    except OSError:
        pass
    try:
        sys.stdout.write(line)
        sys.stdout.flush()
    except OSError:
        pass


def safe_under(root: Path, rel: str) -> Path | None:
    if not rel or ".." in Path(rel).parts:
        return None
    target = (root / rel).resolve()
    try:
        target.relative_to(root.resolve())
    except ValueError:
        return None
    return target if target.is_file() else None


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    timeout = 30

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SHARED), **kwargs)

    def log_message(self, fmt, *args):
        log(fmt % args)

    def log_error(self, fmt, *args):
        log("ERROR " + (fmt % args))

    def handle_one_request(self):
        try:
            super().handle_one_request()
        except (ConnectionResetError, BrokenPipeError, TimeoutError, ConnectionAbortedError):
            pass
        except Exception:
            log("handler crash\n" + traceback.format_exc())

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path)

        if path in ("/", "/index.html"):
            path = "/" + HTML_NAME
            self.path = path

        if path == "/api/comments":
            return self._send_json(self._read_comments())

        if path.startswith("/svg/"):
            return self._send_file(safe_under(PROD_SRC, path[5:]), "text/plain; charset=utf-8")

        if path.startswith("/img/"):
            found = safe_under(PROD_IMG, path[5:])
            if not found:
                self.send_error(404, "image not found")
                return
            ctype = mimetypes.guess_type(str(found))[0] or "application/octet-stream"
            return self._send_file(found, ctype)

        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/comments":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length)
        try:
            body = json.loads(raw.decode("utf-8") or "{}")
        except json.JSONDecodeError:
            self.send_error(400, "bad json")
            return
        data = self._read_comments()
        cid = str(body.get("id") or "").strip()
        if not cid:
            self.send_error(400, "missing id")
            return
        text = str(body.get("text") or "").strip()
        verdict = str(body.get("verdict") or "").strip()
        at = str(body.get("at") or "")
        if not text and not verdict:
            data["comments"].pop(cid, None)
        else:
            data["comments"][cid] = {
                "text": text,
                "verdict": verdict,
                "at": at,
                "bn": str(body.get("bn") or ""),
                "en": str(body.get("en") or ""),
                "kind": str(body.get("kind") or ""),
            }
        data["updated"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        COMMENTS.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        self._send_json({"ok": True, "count": len(data["comments"])})

    def _read_comments(self) -> dict:
        if COMMENTS.exists():
            try:
                data = json.loads(COMMENTS.read_text(encoding="utf-8"))
                data.setdefault("comments", {})
                return data
            except json.JSONDecodeError:
                pass
        return {"updated": None, "comments": {}}

    def _send_json(self, obj: dict):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Connection", "close")
        self.end_headers()
        self.wfile.write(raw)

    def _send_file(self, path: Path | None, ctype: str):
        if path is None:
            self.send_error(404)
            return
        data = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Connection", "close")
        self.end_headers()
        self.wfile.write(data)
        self.wfile.flush()


class Server(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 64


if __name__ == "__main__":
    COMMENTS.parent.mkdir(parents=True, exist_ok=True)
    if not COMMENTS.exists():
        COMMENTS.write_text('{"updated": null, "comments": {}}\n', encoding="utf-8")
    httpd = Server((HOST, PORT), Handler)
    log("Review desk  http://127.0.0.1:%s/%s" % (PORT, HTML_NAME))
    log("LAN          http://192.168.1.8:%s/%s" % (PORT, HTML_NAME))
    log("SVG sources  /svg/   from %s" % PROD_SRC)
    log("Image plates /img/   from %s" % PROD_IMG)
    log("Comments     %s" % COMMENTS)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()
        log("stopped")
