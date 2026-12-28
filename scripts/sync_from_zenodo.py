#!/usr/bin/env python3
"""Sync and verify published Project DELTA PDF suites from Zenodo into public/pdfs/.

Supports Pillar 2 (RP-2 / Higher Education, DOI 10.5281/zenodo.25633486) and
Pillar 3 (RP-3 / Mortgage Protection, DOI 10.5281/zenodo.25633651).

Usage:
    python3 scripts/sync_from_zenodo.py --pillar rp3
    python3 scripts/sync_from_zenodo.py --pillar rp2
    python3 scripts/sync_from_zenodo.py --all
    python3 scripts/sync_from_zenodo.py --all --verify-only
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any, Dict, List, Optional

REPO_ROOT = Path(__file__).resolve().parents[1]
DOWNLOADS_DIR = REPO_ROOT / "public" / "downloads"
MANIFEST_PATH = REPO_ROOT / "src" / "data" / "publications.json"

USER_AGENT = "Project-DELTA-Zenodo-Sync/1.0 (+https://github.com/peterwrixon/project-delta)"

PILLAR_CONFIG: Dict[str, Dict[str, Any]] = {
    "rp2": {
        "pillar": "Pillar 2",
        "slug": "rp2",
        "name": "Higher Education Finance & Public Trust Student Housing",
        "concept_record_id": "25633486",
        "concept_doi": "10.5281/zenodo.25633486",
        "release_version": "Document Suite v1.1",
        "model_version": "v0.6.0",
        "checks_passing": "69/69",
        "locked_tables_url": "https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/locked_tables/DELTA_v0.6.0_PortfolioAPlus_Locked_Tables.md",
        "documents": [
            {
                "code": "PB-2A",
                "filename": "PB-2A_Parliamentary_and_Constituency_Briefing.pdf",
                "title": "Policy Brief 2A: Parliamentary and Constituency Briefing",
                "audience": "MPs, Peers, Select Committees, Devolved Legislators and Parliamentary Researchers",
            },
            {
                "code": "PB-2B",
                "filename": "PB-2B_Sector_Solvency_and_OfS_2026_63_Consultation.pdf",
                "title": "Policy Brief 2B: Sector Solvency, Student Protection and OfS 2026.63",
                "audience": "Universities, OfS 2026.63 Consultation Respondents, DfE, Clinical Colleges and Student Unions",
            },
            {
                "code": "PB-2C",
                "filename": "PB-2C_Fiscal_Rules_Public_Accounting_and_S11001_Capital_Delivery.pdf",
                "title": "Policy Brief 2C: Fiscal Rules, Public Accounting and S.11001 Capital Delivery",
                "audience": "HM Treasury, OBR, ONS, NAO, IFS, Resolution Foundation, MHCLG and GLA",
            },
            {
                "code": "PP-2",
                "filename": "PP-2_Higher_Education_Policy_Paper.pdf",
                "title": "Policy Paper 2: Higher Education Policy Paper",
                "audience": "Flagship narrative policy paper (~10,100 words, 7 embedded charts) and OfS 2026.63 Annex",
            },
            {
                "code": "RP-2",
                "filename": "RP-2_Higher_Education_Research_Paper.pdf",
                "title": "Research Paper 2: Higher Education Research Paper",
                "audience": "Full technical, actuarial, Net TRAC, S.11001 engineering and legal specification (~39,100 words)",
            },
        ],
    },
    "rp3": {
        "pillar": "Pillar 3",
        "slug": "rp3",
        "name": "Preventative Two-Tier Mortgage Protection",
        "concept_record_id": "25633651",
        "concept_doi": "10.5281/zenodo.25633651",
        "release_version": "Document Suite v1.1",
        "model_version": "v0.6.0",
        "checks_passing": "69/69",
        "locked_tables_url": "https://github.com/peterwrixon/delta-antigravity-engine/blob/main/outputs/locked_tables/DELTA_v0.5.0_RP3_Tables.md",
        "documents": [
            {
                "code": "PB-3A",
                "filename": "PB-3A_Parliamentary_Constituency_and_Local_Government_Briefing.pdf",
                "title": "Policy Brief 3A: Parliamentary, Constituency and Local Government Briefing",
                "audience": "MPs, Peers, Select Committees, Devolved Legislators, Councils and Charities",
            },
            {
                "code": "PB-3B",
                "filename": "PB-3B_Prudential_Lending_and_Regulatory_Clearance_Briefing.pdf",
                "title": "Policy Brief 3B: Prudential Lending and Regulatory Clearance Briefing",
                "audience": "PRA, FCA, UK Finance, BSA, Mortgage Lenders, RMBS/CB Investors and Conveyancers",
            },
            {
                "code": "PB-3C",
                "filename": "PB-3C_Fiscal_Rules_Public_Accounting_and_Green_Book_Delivery.pdf",
                "title": "Policy Brief 3C: Fiscal Rules, Public Accounting and Green Book Delivery",
                "audience": "HM Treasury, OBR, ONS, IPA, NAO and Fiscal Think Tanks",
            },
            {
                "code": "PB-3D",
                "filename": "PB-3D_A_Better_Mortgage_Safety_Net_Homeowner_Brief.pdf",
                "title": "Policy Brief 3D: A Better Mortgage Safety Net (Homeowner Brief)",
                "audience": "UK Homeowners, First-Time Buyers and Taxpayers (Plain-English Proposal Brief)",
            },
            {
                "code": "PP-3",
                "filename": "PP-3_Mortgage_Protection_Policy_Paper.pdf",
                "title": "Policy Paper 3: Mortgage Protection Policy Paper",
                "audience": "Executive policy paper with 8 embedded UK Analysis Function charts",
            },
            {
                "code": "RP-3",
                "filename": "RP-3_Mortgage_Protection_Research_Paper.pdf",
                "title": "Research Paper 3: Mortgage Protection Research Paper",
                "audience": "Full technical, actuarial, prudential and legal specification",
            },
        ],
    },
}


def format_size(num_bytes: int) -> str:
    if num_bytes >= 1024 * 1024:
        return f"{num_bytes / (1024 * 1024):.2f} MB"
    return f"{round(num_bytes / 1024)} KB"


def compute_md5(file_path: Path) -> str:
    digest = hashlib.md5()
    with file_path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()


def count_pdf_pages(pdf_path: Path) -> int:
    data = pdf_path.read_bytes()
    if not data.startswith(b"%PDF-"):
        raise ValueError(f"Invalid PDF header in {pdf_path}")
    counts = [
        int(m.group(1))
        for m in re.finditer(rb"/Type\s*/Pages\b[^>]{0,400}?/Count\s+(\d+)", data, flags=re.S)
    ]
    counts += [
        int(m.group(1))
        for m in re.finditer(rb"/Count\s+(\d+)[^>]{0,400}?/Type\s*/Pages\b", data, flags=re.S)
    ]
    if counts:
        return max(counts)
    pages = re.findall(rb"/Type\s*/Page\b(?!s)", data)
    if not pages:
        raise ValueError(f"Could not determine page count for {pdf_path}")
    return len(pages)


def fetch_zenodo_record(record_id: str) -> Dict[str, Any]:
    url = f"https://zenodo.org/api/records/{record_id}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_file(url: str, destination: Path) -> None:
    tmp_path = destination.with_suffix(destination.suffix + ".part")
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=120) as resp, tmp_path.open("wb") as out:
            while True:
                chunk = resp.read(65536)
                if not chunk:
                    break
                out.write(chunk)
        tmp_path.replace(destination)
    finally:
        if tmp_path.exists():
            tmp_path.unlink()


def sync_pillar(pillar_key: str, verify_only: bool = False) -> Dict[str, Any]:
    cfg = PILLAR_CONFIG[pillar_key]
    concept_id = cfg["concept_record_id"]
    record = fetch_zenodo_record(concept_id)

    resolved_record_id = str(record["id"])
    version_doi = str(record.get("doi") or f"10.5281/zenodo.{resolved_record_id}")
    concept_doi = str(record.get("conceptdoi") or cfg["concept_doi"])
    metadata = record.get("metadata", {})
    publication_date = str(metadata.get("publication_date", ""))
    zenodo_title = str(metadata.get("title", ""))
    zenodo_version = str(metadata.get("version", ""))
    license_id = str((metadata.get("license") or {}).get("id", "cc-by-4.0")).upper().replace("CC-BY-4.0", "CC BY 4.0")

    files_by_key = {f["key"]: f for f in record.get("files", [])}
    DOWNLOADS_DIR.mkdir(parents=True, exist_ok=True)

    doc_entries: List[Dict[str, Any]] = []
    expected_keys = {d["filename"] for d in cfg["documents"]}
    extra_keys = sorted(set(files_by_key.keys()) - expected_keys)
    missing_remote = sorted(expected_keys - set(files_by_key.keys()))
    if missing_remote:
        raise RuntimeError(
            f"Zenodo record {concept_id} (resolved {resolved_record_id}) is missing expected files: {missing_remote}"
        )

    ordered_docs = list(cfg["documents"])
    for extra in extra_keys:
        ordered_docs.append(
            {
                "code": Path(extra).stem,
                "filename": extra,
                "title": extra,
                "audience": "Published Zenodo release artifact",
            }
        )

    print(
        f"\n=== {cfg['pillar']} ({pillar_key.upper()}): Concept DOI {concept_doi} "
        f"[record {concept_id} -> v-record {resolved_record_id}, {zenodo_version}, {publication_date}] ==="
    )

    for doc in ordered_docs:
        filename = doc["filename"]
        zfile = files_by_key[filename]
        expected_size = int(zfile["size"])
        expected_md5 = str(zfile["checksum"]).removeprefix("md5:")
        api_download_url = str(zfile["links"]["self"])
        # Direct canonical download URL on the resolved version record (serves HTTP 200)
        encoded_name = urllib.parse.quote(filename)
        zenodo_download_url = f"https://zenodo.org/records/{resolved_record_id}/files/{encoded_name}?download=1"

        local_path = DOWNLOADS_DIR / filename
        action = "VERIFIED"

        needs_download = True
        if local_path.is_file() and local_path.stat().st_size == expected_size:
            if compute_md5(local_path) == expected_md5:
                needs_download = False

        if needs_download:
            if verify_only:
                raise RuntimeError(f"Verification failed: {local_path} missing or MD5 mismatch.")
            download_file(api_download_url, local_path)
            action = "DOWNLOADED"

        actual_size = local_path.stat().st_size
        actual_md5 = compute_md5(local_path)
        if actual_size != expected_size:
            raise RuntimeError(
                f"Size mismatch for {filename}: expected {expected_size}, got {actual_size}"
            )
        if actual_md5 != expected_md5:
            raise RuntimeError(
                f"MD5 mismatch for {filename}: expected {expected_md5}, got {actual_md5}"
            )

        page_count: Optional[int] = None
        if filename.lower().endswith(".pdf"):
            page_count = count_pdf_pages(local_path)
            if page_count <= 0:
                raise RuntimeError(f"Invalid page count ({page_count}) for {filename}")

        print(
            f"  [{action:<10}] {filename:<68} {format_size(actual_size):>8} | "
            f"pages={str(page_count or '-'):>2} | md5={actual_md5}"
        )

        doc_entries.append(
            {
                "code": doc["code"],
                "title": doc["title"],
                "audience": doc["audience"],
                "filename": filename,
                "pages": page_count,
                "size_bytes": actual_size,
                "size_label": format_size(actual_size),
                "md5": actual_md5,
                "local_path": f"/downloads/{filename}",
                "zenodo_url": zenodo_download_url,
            }
        )

    return {
        "pillar": cfg["pillar"],
        "slug": cfg["slug"],
        "name": cfg["name"],
        "title": zenodo_title,
        "doi": concept_doi,
        "version_doi": version_doi,
        "zenodo_record_id": concept_id,
        "zenodo_version_record_id": resolved_record_id,
        "doi_url": f"https://doi.org/{concept_doi}",
        "record_url": f"https://zenodo.org/records/{concept_id}",
        "version_record_url": f"https://zenodo.org/records/{resolved_record_id}",
        "api_url": f"https://zenodo.org/api/records/{concept_id}",
        "badge_url": f"https://zenodo.org/badge/DOI/{concept_doi}.svg",
        "release_version": cfg["release_version"],
        "zenodo_version": zenodo_version,
        "model_version": cfg["model_version"],
        "checks_passing": cfg["checks_passing"],
        "publication_date": publication_date,
        "license": license_id,
        "locked_tables_url": cfg["locked_tables_url"],
        "documents": doc_entries,
    }


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Download and verify Project DELTA release suites from Zenodo."
    )
    group = parser.add_mutually_exclusive_group()
    group.add_argument(
        "--pillar",
        choices=list(PILLAR_CONFIG.keys()),
        help="Sync a specific pillar (rp2 or rp3).",
    )
    group.add_argument(
        "--all",
        action="store_true",
        help="Sync and verify all registered pillars (rp2 and rp3).",
    )
    parser.add_argument(
        "--verify-only",
        action="store_true",
        help="Verify local files against Zenodo API checksums without downloading.",
    )
    parser.add_argument(
        "--write-manifest",
        action="store_true",
        help="Write/update src/data/publications.json with verified Zenodo metadata.",
    )
    args = parser.parse_args()

    targets = [args.pillar] if args.pillar else list(PILLAR_CONFIG.keys())

    existing_manifest: Dict[str, Any] = {}
    if MANIFEST_PATH.is_file():
        existing_manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

    pillars_out: Dict[str, Any] = dict(existing_manifest.get("pillars", {}))
    for key in targets:
        pillars_out[key] = sync_pillar(key, verify_only=args.verify_only)

    if args.write_manifest:
        MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
        manifest_payload = {
            "schema_version": "1.0",
            "project": "Project DELTA",
            "author": "Peter Wrixon",
            "model_repository_url": "https://github.com/peterwrixon/delta-antigravity-engine",
            "software_archive": {
                "doi": "10.5281/zenodo.25068831",
                "zenodo_record_id": "25068831",
                "doi_url": "https://doi.org/10.5281/zenodo.25068831",
                "badge_url": "https://zenodo.org/badge/DOI/10.5281/zenodo.25068831.svg",
            },
            "pillars": {k: pillars_out[k] for k in ["rp2", "rp3"] if k in pillars_out},
        }
        MANIFEST_PATH.write_text(
            json.dumps(manifest_payload, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )
        print(f"\nManifest written: {MANIFEST_PATH.relative_to(REPO_ROOT)}")

    print("\nAll Zenodo downloads and MD5/PDF integrity checks passed.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (urllib.error.URLError, RuntimeError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
