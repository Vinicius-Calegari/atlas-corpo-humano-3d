"""Prepare the built viewer and study files for the authenticated Railway connector.

Usage: python tools/prepare-railway-patch.py /absolute/path/variables.json
The output contains static application code, not account credentials.
"""
import base64
import gzip
import hashlib
import io
import json
from pathlib import Path
import sys
import tarfile

root = Path(__file__).resolve().parent.parent
payload = io.BytesIO()
with tarfile.open(fileobj=payload, mode="w", format=tarfile.USTAR_FORMAT) as archive:
    for name in ["index.html", "female.html", "viewer.js", "study.html", "study.js",
                 "bone-repair.html", "genetics.html", "genetics.js", "data/genetics.json",
                 "biochemistry.html", "biochemistry.js", "data/biochemistry.json"]:
        data = (root / "dist" / name).read_bytes()
        entry = tarfile.TarInfo(name)
        entry.size, entry.mode, entry.mtime = len(data), 0o644, 0
        archive.addfile(entry, io.BytesIO(data))
compressed = gzip.compress(payload.getvalue(), mtime=0)
encoded = base64.b64encode(compressed).decode()
chunks = [encoded[i:i+32000] for i in range(0, len(encoded), 32000)]
digest = hashlib.sha256(compressed).hexdigest()
variables = {f"ATLAS_STATIC_PATCH_{i:02d}": chunk for i, chunk in enumerate(chunks)}
variables.update({
    "ATLAS_STATIC_PATCH_COUNT": str(len(chunks)),
    "ATLAS_STATIC_PATCH_SHA256": digest,
    "ATLAS_STATIC_PATCH_RELEASE": digest,
    "ATLAS_BRAND_BOOTSTRAP_B64": base64.b64encode((root / "src/start-atlas.sh").read_bytes()).decode(),
})
Path(sys.argv[1]).write_text(json.dumps(variables))
print(f"Static patch: {len(compressed):,} compressed bytes, {len(chunks)} chunks; SHA-256 {digest}")
