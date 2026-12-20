# Tools

Supporting scripts used to build and verify this assessment package. They are
workspace tooling, not part of the submission package.

| File | Purpose |
| :--- | :--- |
| `md2pdf.py` | Markdown → PDF renderer (reportlab). Supports headings, paragraphs, bullets, numbered lists, pipe tables, code blocks, blockquotes, rules and inline bold/italic/code/links. A minimal PIL stub is injected because Pillow cannot be built on this device and the documents contain no images. |
| `audit_package.py` | Final package audit: required deliverables exist, evidence references resolve, CSV/XLSX tracker valid, every PDF opens with text, cross-document counts agree, and no document claims fabricated test passes. |

Usage (from the workspace root):

```bash
python3 tools/md2pdf.py path/to/report.md          # writes report.pdf next to it
python3 tools/audit_package.py                     # exits 0 only when all checks pass
```

Dependencies: `reportlab`, `openpyxl`, `pypdf` (installed with pip; no Pillow).
