"""Verify all HTML links, centralized data-ref bindings, and JSON-LD schemas."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def main() -> None:
    links_js = (ROOT / "assets" / "links.js").read_text(encoding="utf-8")
    defined_refs = set(re.findall(r"^\s{2}([a-z0-9_]+):\s*\{", links_js, flags=re.M))
    html_files = sorted(ROOT.glob("*.html"))

    errors = []
    used_refs = set()
    jsonld_ok = 0

    for hf in html_files:
        txt = hf.read_text(encoding="utf-8")
        for href in re.findall(r'href="([^"]+)"', txt):
            if href.startswith(("http://", "https://", "mailto:", "#")):
                continue
            if not (ROOT / href).exists():
                errors.append(f"{hf.name}: broken local href -> {href}")
        for ref in re.findall(r'data-ref="([^"]+)"', txt):
            used_refs.add(ref)
            if ref not in defined_refs:
                errors.append(f"{hf.name}: undefined data-ref -> {ref}")
        for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', txt, flags=re.S):
            try:
                json.loads(blk)
                jsonld_ok += 1
            except Exception as e:
                errors.append(f"{hf.name}: invalid JSON-LD -> {e}")

    print("HTML_FILES:", [f.name for f in html_files])
    print("DEFINED_REFS:", len(defined_refs), "USED_REFS:", len(used_refs))
    print("JSONLD_BLOCKS_VALID:", jsonld_ok)
    if errors:
        print("ERRORS:", errors)
        raise SystemExit(1)
    print("ALL_CHECKS_PASSED_ZERO_ERRORS")


if __name__ == "__main__":
    main()
