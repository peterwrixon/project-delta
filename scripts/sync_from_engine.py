#!/usr/bin/env python3
"""Sync strictly the Release Edition v2.1 PDFs, 300 DPI PNG charts, and Chart.js JSON spec
from the sibling delta-antigravity-engine repository into public/.

Usage:
    python3 scripts/sync_from_engine.py
    python3 scripts/sync_from_engine.py --engine-dir ../delta-antigravity-engine
"""

from __future__ import annotations

import argparse
import json
import shutil
import sys
from pathlib import Path
from typing import List, Tuple

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_ENGINE_DIR = REPO_ROOT.parent / "delta-antigravity-engine"

EXPECTED_PDFS: List[str] = [
    "PB-2A_Parliamentary_and_Constituency_Briefing.pdf",
    "PB-2B_Sector_Solvency_and_OfS_2026_63_Consultation.pdf",
    "PB-2C_Fiscal_Rules_Public_Accounting_and_S11001_Capital_Delivery.pdf",
    "PP-2_Higher_Education_Policy_Paper.pdf",
    "RP-2_Higher_Education_Research_Paper.pdf",
]

EXPECTED_CHARTS: List[Tuple[str, str]] = [
    ("pp2_fig0_two_pockets.png", "figure_0"),
    ("pb2_fig_course_funding_split.png", "pb2_course_funding_split"),
    ("pb2a_fig2_fairness_and_family_relief.png", "pb2a_figure_2"),
    ("pp2_fig5_debt_and_fiscal.png", "figure_5"),
]

CHART_SPEC_FILENAME = "pp2_charts_spec.json"


def format_size(num_bytes: int) -> str:
    """Format byte counts in clean KB / MB units for audit output."""
    if num_bytes >= 1024 * 1024:
        return f"{num_bytes / (1024 * 1024):.2f} MB ({num_bytes:,} bytes)"
    return f"{num_bytes / 1024:.1f} KB ({num_bytes:,} bytes)"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Sync Project DELTA release PDFs and charts from the sibling engine repo."
    )
    parser.add_argument(
        "--engine-dir",
        type=Path,
        default=DEFAULT_ENGINE_DIR,
        help="Path to the sibling delta-antigravity-engine repository (default: ../delta-antigravity-engine).",
    )
    args = parser.parse_args()

    engine_dir = args.engine_dir.resolve()
    if not engine_dir.is_dir():
        print(f"ERROR: Sibling engine repository not found at: {engine_dir}", file=sys.stderr)
        return 1

    pdf_src_dir = engine_dir / "outputs" / "release_pdfs"
    chart_src_dir = engine_dir / "outputs" / "locked_tables" / "charts"
    spec_src_path = engine_dir / "outputs" / "locked_tables" / CHART_SPEC_FILENAME

    # Validate all expected artefacts before copying anything
    missing: List[Path] = []
    for pdf_name in EXPECTED_PDFS:
        src = pdf_src_dir / pdf_name
        if not src.is_file() or src.stat().st_size == 0:
            missing.append(src)

    for png_name, _ in EXPECTED_CHARTS:
        src = chart_src_dir / png_name
        if not src.is_file() or src.stat().st_size == 0:
            missing.append(src)

    if not spec_src_path.is_file() or spec_src_path.stat().st_size == 0:
        missing.append(spec_src_path)

    if missing:
        print("ERROR: Sync aborted. Missing or empty expected release artefacts:", file=sys.stderr)
        for path in missing:
            print(f"  - {path}", file=sys.stderr)
        return 1

    # Validate Chart.js JSON spec contains all 4 required figure entries
    try:
        spec_data = json.loads(spec_src_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"ERROR: Invalid JSON in {spec_src_path}: {exc}", file=sys.stderr)
        return 1

    figures = spec_data.get("figures", {})
    missing_keys = [fig_key for _, fig_key in EXPECTED_CHARTS if fig_key not in figures]
    if missing_keys:
        print(
            f"ERROR: Chart.js spec {spec_src_path} is missing expected figure keys: {', '.join(missing_keys)}",
            file=sys.stderr,
        )
        return 1

    downloads_dst = REPO_ROOT / "public" / "downloads"
    charts_dst = REPO_ROOT / "public" / "charts"
    downloads_dst.mkdir(parents=True, exist_ok=True)
    charts_dst.mkdir(parents=True, exist_ok=True)

    print(f"Syncing Project DELTA release artefacts from: {engine_dir}")
    print("")
    print("Release PDFs -> public/downloads/")
    for pdf_name in EXPECTED_PDFS:
        src = pdf_src_dir / pdf_name
        dst = downloads_dst / pdf_name
        shutil.copy2(src, dst)
        print(f"  [OK] {pdf_name:<68} {format_size(dst.stat().st_size)}")

    print("")
    print("300 DPI PNG Charts & Chart.js JSON Spec -> public/charts/")
    for png_name, _ in EXPECTED_CHARTS:
        src = chart_src_dir / png_name
        dst = charts_dst / png_name
        shutil.copy2(src, dst)
        print(f"  [OK] {png_name:<68} {format_size(dst.stat().st_size)}")

    spec_dst = charts_dst / CHART_SPEC_FILENAME
    shutil.copy2(spec_src_path, spec_dst)
    print(f"  [OK] {CHART_SPEC_FILENAME:<68} {format_size(spec_dst.stat().st_size)}")

    print("")
    print(
        f"Sync complete: {len(EXPECTED_PDFS)} PDFs, {len(EXPECTED_CHARTS)} PNG charts, "
        f"and 1 Chart.js JSON spec (v{spec_data.get('engine_version', 'unknown')}) copied."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
