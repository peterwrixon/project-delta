#!/usr/bin/env python3
"""Sync strictly the Release Edition PDFs, 300 DPI PNG charts, and Chart.js JSON specs
from the sibling delta-antigravity-engine repository into public/.

Usage:
    python3 scripts/sync_from_engine.py
    python3 scripts/sync_from_engine.py --pillar rp2
    python3 scripts/sync_from_engine.py --pillar rp3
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

PILLAR2_PDFS: List[str] = [
    "PB-2A_Parliamentary_and_Constituency_Briefing.pdf",
    "PB-2B_Sector_Solvency_and_OfS_2026_63_Consultation.pdf",
    "PB-2C_Fiscal_Rules_Public_Accounting_and_S11001_Capital_Delivery.pdf",
    "PP-2_Higher_Education_Policy_Paper.pdf",
    "RP-2_Higher_Education_Research_Paper.pdf",
]

PILLAR2_CHARTS: List[Tuple[str, str]] = [
    ("pp2_fig0_two_pockets.png", "figure_0"),
    ("pb2_fig_course_funding_split.png", "pb2_course_funding_split"),
    ("pb2a_fig2_fairness_and_family_relief.png", "pb2a_figure_2"),
    ("pp2_fig5_debt_and_fiscal.png", "figure_5"),
]

PILLAR3_PDFS: List[str] = [
    "PB-3A_Parliamentary_Constituency_and_Local_Government_Briefing.pdf",
    "PB-3B_Prudential_Lending_and_Regulatory_Clearance_Briefing.pdf",
    "PB-3C_Fiscal_Rules_Public_Accounting_and_Green_Book_Delivery.pdf",
    "PB-3D_A_Better_Mortgage_Safety_Net_Homeowner_Brief.pdf",
    "PP-3_Mortgage_Protection_Policy_Paper.pdf",
    "RP-3_Mortgage_Protection_Research_Paper.pdf",
]

PILLAR3_CHARTS: List[Tuple[str, str]] = [
    ("pp3_fig0_two_tier_bridge.png", "figure_0"),
    ("pp3_fig1_regional_payments_vs_caps.png", "figure_1"),
    ("pp3_fig2_savings_gate_cliff.png", "figure_2"),
    ("pp3_fig3_emtr_stacking_cap.png", "figure_3"),
    ("pp3_fig4_decile_recovery_mix.png", "figure_4"),
    ("pp3_fig5_sensitivity_scorecard.png", "figure_5"),
    ("pp3_fig6_incidence_vs_counterfactuals.png", "figure_6"),
    ("pp3_fig7_transitional_legacy_rescue.png", "figure_7"),
]


def format_size(num_bytes: int) -> str:
    if num_bytes >= 1024 * 1024:
        return f"{num_bytes / (1024 * 1024):.2f} MB ({num_bytes:,} bytes)"
    return f"{num_bytes / 1024:.1f} KB ({num_bytes:,} bytes)"


def sync_pillar_artefacts(
    engine_dir: Path,
    label: str,
    pdfs: List[str],
    charts: List[Tuple[str, str]],
    spec_rel_path: Path,
    copy_pdfs: bool = True,
) -> None:
    pdf_src_dir = engine_dir / "outputs" / "release_pdfs"
    chart_src_dir = engine_dir / "outputs" / "locked_tables" / "charts"
    spec_src_path = engine_dir / spec_rel_path

    missing: List[Path] = []
    if copy_pdfs:
        for pdf_name in pdfs:
            src = pdf_src_dir / pdf_name
            if not src.is_file() or src.stat().st_size == 0:
                missing.append(src)

    for png_name, _ in charts:
        src = chart_src_dir / png_name
        if not src.is_file() or src.stat().st_size == 0:
            missing.append(src)

    if not spec_src_path.is_file() or spec_src_path.stat().st_size == 0:
        missing.append(spec_src_path)

    if missing:
        raise FileNotFoundError(
            f"Missing or empty {label} artefacts:\n" + "\n".join(f"  - {p}" for p in missing)
        )

    spec_data = json.loads(spec_src_path.read_text(encoding="utf-8"))
    figures = spec_data.get("figures", {})
    missing_keys = [fig_key for _, fig_key in charts if fig_key not in figures]
    if missing_keys:
        raise ValueError(f"{spec_src_path} is missing expected figure keys: {', '.join(missing_keys)}")

    downloads_dst = REPO_ROOT / "public" / "downloads"
    charts_dst = REPO_ROOT / "public" / "charts"
    downloads_dst.mkdir(parents=True, exist_ok=True)
    charts_dst.mkdir(parents=True, exist_ok=True)

    print(f"\n=== {label} ===")
    if copy_pdfs:
        print("Release PDFs -> public/downloads/")
        for pdf_name in pdfs:
            src = pdf_src_dir / pdf_name
            dst = downloads_dst / pdf_name
            shutil.copy2(src, dst)
            print(f"  [OK] {pdf_name:<68} {format_size(dst.stat().st_size)}")

    print("300 DPI PNG Charts & Chart.js JSON Spec -> public/charts/")
    for png_name, _ in charts:
        src = chart_src_dir / png_name
        dst = charts_dst / png_name
        shutil.copy2(src, dst)
        print(f"  [OK] {png_name:<68} {format_size(dst.stat().st_size)}")

    spec_dst = charts_dst / spec_src_path.name
    shutil.copy2(spec_src_path, spec_dst)
    print(f"  [OK] {spec_src_path.name:<68} {format_size(spec_dst.stat().st_size)}")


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
    parser.add_argument(
        "--pillar",
        choices=["rp2", "rp3", "all"],
        default="all",
        help="Pillar artefacts to sync (default: all).",
    )
    parser.add_argument(
        "--charts-only",
        action="store_true",
        help="Sync charts and Chart.js specs only (preserve Zenodo-synced PDFs).",
    )
    args = parser.parse_args()

    engine_dir = args.engine_dir.resolve()
    if not engine_dir.is_dir():
        print(f"ERROR: Sibling engine repository not found at: {engine_dir}", file=sys.stderr)
        return 1

    try:
        if args.pillar in ("rp2", "all"):
            sync_pillar_artefacts(
                engine_dir=engine_dir,
                label="Pillar 2 — Higher Education Suite (Model v0.4.1)",
                pdfs=PILLAR2_PDFS,
                charts=PILLAR2_CHARTS,
                spec_rel_path=Path("outputs/locked_tables/pp2_charts_spec.json"),
                copy_pdfs=not args.charts_only,
            )
        if args.pillar in ("rp3", "all"):
            sync_pillar_artefacts(
                engine_dir=engine_dir,
                label="Pillar 3 — Mortgage Protection Suite (Model v0.5.0)",
                pdfs=PILLAR3_PDFS,
                charts=PILLAR3_CHARTS,
                spec_rel_path=Path("outputs/locked_tables/charts/pp3_charts_spec.json"),
                copy_pdfs=not args.charts_only,
            )
    except (FileNotFoundError, ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: Sync aborted. {exc}", file=sys.stderr)
        return 1

    print("\nEngine sync complete.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
