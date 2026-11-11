from concurrent.futures import ThreadPoolExecutor, as_completed
from html import unescape
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urldefrag
import subprocess
import mimetypes
import re

ROOT = Path(__file__).parent
PUBLIC = ROOT / "public"
CAPTURE = ROOT / "captured-performance-pack.html"
HTML_OUT = PUBLIC / "index.html"
HOSTS = {"cdn.shopify.com", "cdnjs.cloudflare.com", "unpkg.com"}
ASSET_RE = re.compile(r"https?://(?:cdn\.shopify\.com|cdnjs\.cloudflare\.com|unpkg\.com)/[^\s\"'<>`\\)]+", re.I)
REL_RE = re.compile(r"(?:from\s*|import\s*\(|@import\s+|url\()\s*[\"']?([^\"')\s;]+)", re.I)


def canonical(raw, base=None):
    raw = unescape(raw.strip().replace("\\/", "/"))
    if not raw or raw.startswith(("data:", "blob:", "#", "javascript:", "mailto:")):
        return None
    value = urljoin(base, raw) if base else raw
    value, _ = urldefrag(value)
    p = urlsplit(value)
    if p.scheme not in ("http", "https") or p.hostname not in HOSTS:
        return None
    return value


def disk_path(url):
    p = urlsplit(url)
    if p.hostname == "cdn.shopify.com":
        prefix = "__shopify"
    else:
        prefix = "__external/" + p.hostname
    rel = p.path.lstrip("/")
    return PUBLIC / prefix / rel


def fetch(url):
    target = disk_path(url)
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        result = subprocess.run(
            ["curl", "--fail", "--location", "--silent", "--show-error", "--max-time", "45", "--output", str(target), url],
            text=True, capture_output=True, timeout=50,
        )
        if result.returncode:
            target.unlink(missing_ok=True)
            return url, target, b"", "", result.stderr.strip() or f"curl exited {result.returncode}"
        return url, target, target.read_bytes(), "", None
    except Exception as e:
        return url, target, b"", "", str(e)


def refs(content, base):
    text = content.decode("utf-8", "ignore") if isinstance(content, bytes) else content
    found = {u for match in ASSET_RE.findall(text) if (u := canonical(match, base))}
    # Follow relative JS imports and CSS asset references; ignore relative HTML navigation.
    for raw in REL_RE.findall(text):
        if raw.startswith(("./", "../", "/")):
            u = canonical(raw, base)
            if u and urlsplit(u).path.lower().endswith((".js", ".css", ".mjs", ".woff", ".woff2", ".ttf", ".otf", ".svg", ".png", ".webp", ".jpg", ".jpeg", ".gif", ".glb", ".gltf", ".bin", ".wasm", ".hdr", ".ktx2")):
                found.add(u)
    return found


def local_url(url):
    p = urlsplit(url)
    prefix = "/__shopify" if p.hostname == "cdn.shopify.com" else "/__external/" + p.hostname
    # Keep source query strings; the local server ignores them when locating the cached file.
    return prefix + p.path + (("?" + p.query) if p.query else "")


html = CAPTURE.read_text()
queue = list(refs(html, "https://shopify.supply/collections/performance-pack"))
seen = set()
failures = []
with ThreadPoolExecutor(max_workers=12) as pool:
    while queue:
        batch = [u for u in dict.fromkeys(queue) if u not in seen]
        queue = []
        if not batch:
            break
        futures = {pool.submit(fetch, u): u for u in batch}
        for future in as_completed(futures):
            url, target, data, content_type, error = future.result()
            seen.add(url)
            if error:
                failures.append((url, error))
                continue
            if target.suffix.lower() in (".js", ".mjs", ".css"):
                queue.extend(refs(data, url) - seen)
        print(f"Cached {len(seen)} assets; queued {len(queue)} more", flush=True)

# Rewrite the captured response to consume the downloaded bundle from this project.
for url in sorted(seen, key=len, reverse=True):
    html = html.replace(url, local_url(url))
# Rewrite stable CDN prefixes in JS payload URLs that are composed dynamically at runtime.
html = html.replace("https://cdn.shopify.com/", "http://localhost:4173/__shopify/")
HTML_OUT.parent.mkdir(parents=True, exist_ok=True)
HTML_OUT.write_text(html)

# Cache and rewrite absolute asset URLs inside compiled JavaScript and CSS files.
for path in PUBLIC.rglob("*"):
    if not path.is_file() or path.suffix.lower() not in (".js", ".mjs", ".css"):
        continue
    try:
        source = path.read_text()
    except UnicodeDecodeError:
        continue
    updated = source
    for match in sorted(set(ASSET_RE.findall(source)), key=len, reverse=True):
        url = canonical(match)
        if url:
            updated = updated.replace(match, local_url(url))
    updated = updated.replace("https://cdn.shopify.com/", "http://localhost:4173/__shopify/")
    if updated != source:
        path.write_text(updated)

size = sum(p.stat().st_size for p in PUBLIC.rglob("*") if p.is_file())
print(f"Done: {len(seen)} remote files, {size / 1024 / 1024:.1f} MiB, {len(failures)} failures")
for url, error in failures[:12]:
    print("FAILED", url, error)
