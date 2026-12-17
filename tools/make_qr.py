"""Generate a QR code from the actual public URL: python tools/make_qr.py https://..."""
from sys import argv
from urllib.parse import urlparse
import ipaddress

def main():
    if len(argv) != 2:
        raise SystemExit("Usage: python tools/make_qr.py https://public-site-url")
    url = argv[1].strip()
    parsed = urlparse(url)
    host = parsed.hostname or ""
    if parsed.scheme not in ("https", "http") or "." not in host or host.endswith((".localhost", ".local", ".example")) or parsed.username or any(ch.isspace() for ch in url):
        raise SystemExit("Use the real public URL, not a local preview.")
    try:
        private = not ipaddress.ip_address(host).is_global
    except ValueError:
        private = False
    if private or host in {"example.com", "example.org", "example.net", "0.0.0.0"}:
        raise SystemExit("Use the real public URL, not a placeholder.")
    try:
        import qrcode
    except ImportError:
        raise SystemExit('Install the QR module first: python -m pip install "qrcode[pil]"') from None
    qrcode.make(url, box_size=10, border=4).save("qr-site.png")
    print("qr-site.png created. Scan it to check the destination.")

if __name__ == "__main__":
    main()
