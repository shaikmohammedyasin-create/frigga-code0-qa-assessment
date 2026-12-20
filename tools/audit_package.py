#!/usr/bin/env python3
"""Final package audit for the Frigga Code0 QA submission.

Checks:
  1. Required deliverable types exist.
  2. Evidence files referenced by EVIDENCE_INDEX section A exist on disk.
  3. Tracker CSV is valid (31 unique TC IDs, allowed statuses only).
  4. XLSX tracker opens with 31 rows.
  5. Every PDF opens and contains extractable text.
  6. Cross-document counts agree with the tracker CSV totals, and supplied
     screenshot evidence (clean crops + originals) exists on disk.
  7. No document asserts that Code0 tests were executed or passed.

Exit code 0 only if every check passes.
"""
import csv
import glob
import os
import re
import sys

from openpyxl import load_workbook
from pypdf import PdfReader

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PKG = os.path.join(ROOT, "FRIGGA_CODE0_QA_FINAL_SUBMISSION")
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))


def find(rel):
    return os.path.join(PKG, rel)


# 1. Required deliverables
required = [
    "01_Environment_and_Setup_Report/01_Test_Plan_and_Environment.md",
    "01_Environment_and_Setup_Report/01_Environment_and_Setup_Report.md",
    "02_Test_Cases_and_Execution_Tracker/02_Test_Cases_31.csv",
    "02_Test_Cases_and_Execution_Tracker/02_Test_Cases_31.xlsx",
    "02_Test_Cases_and_Execution_Tracker/LIVE_RUN_EXECUTION_REPORT.md",
    "03_Scenario_Coverage_Matrix/03_Scenario_Coverage_Matrix.md",
    "04_Bug_Reports/BUG_REGISTER.md",
    "05_Evidence_Screenshots_and_Recordings/EVIDENCE_INDEX.md",
    "06_Code0_Workflow_Reflections/06_Code0_Workflow_Reflections.md",
    "07_Final_QA_Report/07_Final_QA_Report.md",
    "08_Submission_Email/08_Submission_Email_Draft.txt",
]
for rel in required:
    check(f"deliverable exists: {rel}", os.path.isfile(find(rel)))

# 2. Evidence files referenced in section A of the evidence index exist
ev = open(find("05_Evidence_Screenshots_and_Recordings/EVIDENCE_INDEX.md"), encoding="utf-8").read()
section_a = ev.split("## B.")[0]
refs = re.findall(r"`terminal/([^`]+)`", section_a)
check("evidence index references at least 8 files", len(refs) >= 8, f"{len(refs)} refs")
for name in refs:
    check(f"evidence file exists: terminal/{name}",
          os.path.isfile(find(f"05_Evidence_Screenshots_and_Recordings/terminal/{name}")))
shot_refs = re.findall(r"`(screenshots_clean)/([^`]+)`", section_a)
check("evidence index references published clean screenshot crops", len(shot_refs) >= 4, f"{len(shot_refs)} refs")
for folder, name in shot_refs:
    check(f"screenshot exists: {folder}/{name}",
          os.path.isfile(find(f"05_Evidence_Screenshots_and_Recordings/{folder}/{name}")))
import subprocess as _sp
_tracked = _sp.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True).stdout
check("public repo contains no unedited original screenshots",
      "screenshots_supplied_originals/" not in _tracked)

# 3. Tracker CSV
with open(find("02_Test_Cases_and_Execution_Tracker/02_Test_Cases_31.csv"),
          newline="", encoding="utf-8") as f:
    rows = list(csv.reader(f))
header, data = rows[0], rows[1:]
check("CSV has 31 rows x 13 columns",
      len(data) == 31 and all(len(r) == 13 for r in data), f"{len(data)} rows")
check("CSV TC IDs unique", len({r[0] for r in data}) == 31)
check("CSV statuses allowed", {r[8] for r in data} <= {"PASS", "FAIL", "BLOCKED", "NOT RUN"},
      str(sorted({r[8] for r in data})))

# 4. XLSX
wb = load_workbook(find("02_Test_Cases_and_Execution_Tracker/02_Test_Cases_31.xlsx"))
ws = wb["31 Test Cases"]
check("XLSX tracker has 31 data rows", ws.max_row - 1 == 31, f"{ws.max_row - 1}")
check("XLSX has Summary sheet", "Summary" in wb.sheetnames)

# 5. PDFs
pdfs = sorted(glob.glob(os.path.join(ROOT, "**", "*.pdf"), recursive=True))
check("at least 13 PDFs generated", len(pdfs) >= 13, f"{len(pdfs)} PDFs")
for p in pdfs:
    r = PdfReader(p)
    text = "".join((pg.extract_text() or "") for pg in r.pages)
    check(f"PDF opens with text: {os.path.relpath(p, ROOT)}",
          len(r.pages) > 0 and len(text.strip()) > 50, f"{len(r.pages)} pages")

# 6. Cross-document count consistency
docs = {
    "final QA report": open(find("07_Final_QA_Report/07_Final_QA_Report.md"), encoding="utf-8").read(),
    "live-run report": open(find("02_Test_Cases_and_Execution_Tracker/LIVE_RUN_EXECUTION_REPORT.md"), encoding="utf-8").read(),
    "bug register": open(find("04_Bug_Reports/BUG_REGISTER.md"), encoding="utf-8").read(),
    "readiness": open(os.path.join(ROOT, "FINAL_SUBMISSION_READINESS_REPORT.md"), encoding="utf-8").read(),
    "final report": open(os.path.join(ROOT, "FINAL_REPORT.md"), encoding="utf-8").read(),
}
counts = {}
for r in data:
    counts[r[8]] = counts.get(r[8], 0) + 1
totals = f"PASS: {counts.get('PASS', 0)} \u00b7 FAIL: {counts.get('FAIL', 0)} \u00b7 BLOCKED: {counts.get('BLOCKED', 0)} \u00b7 NOT RUN: {counts.get('NOT RUN', 0)}"
for name, text in docs.items():
    if name == "bug register":
        continue
    check(f"{name}: totals match tracker CSV", totals in text, totals)
check("bug register: zero confirmed Code0 defects",
      re.search(r"None\. Zero confirmed defects|Confirmed Code0 defects \| 0", docs["bug register"]) is not None)
check("readiness verdict is NOT READY",
      "NOT READY FOR SUBMISSION" in docs["readiness"])

# 7. No fabricated execution claims
for name, text in docs.items():
    bad = re.search(r"\b31/31 (passed|PASS)\b|\ball tests passed\b|100% pass rate", text, re.I)
    check(f"{name}: no fabricated pass claim", bad is None, bad.group(0) if bad else "")

# Report
fails = 0
for name, ok, detail in results:
    fails += 0 if ok else 1
    print(f"{'PASS' if ok else 'FAIL'}  {name}" + (f"  [{detail}]" if detail and not ok else ""))
print(f"\n{len(results) - fails}/{len(results)} audit checks passed; {fails} failed.")
sys.exit(0 if fails == 0 else 1)
