#!/usr/bin/env python3
"""Minimal Markdown -> PDF renderer for the QA submission documents.

Supports the subset used by this project: headings, paragraphs, bullet and
numbered lists, pipe tables, fenced code blocks, blockquotes, horizontal rules
and inline **bold**, *italic*, `code`, [links](url).

Usage: python3 md2pdf.py <input.md> [output.pdf]
"""
import html
import re
import sys
import textwrap
import types

# reportlab imports PIL at module load even though these documents contain no
# images; Pillow cannot be built on this device. Provide a minimal stub so the
# text-only PDF pipeline works.
try:  # pragma: no cover
    import PIL  # noqa: F401
except ImportError:
    _pil = types.ModuleType("PIL")
    _image = types.ModuleType("PIL.Image")

    def _pil_unavailable(*_a, **_k):
        raise RuntimeError("PIL is not available in this environment")

    _image.open = _pil_unavailable
    _image.new = _pil_unavailable
    _pil.Image = _image
    sys.modules["PIL"] = _pil
    sys.modules["PIL.Image"] = _image

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import (
    HRFlowable,
    ListFlowable,
    ListItem,
    PageBreak,
    Paragraph,
    Preformatted,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

INK = colors.HexColor("#1f2937")
MUTED = colors.HexColor("#6b7280")
ACCENT = colors.HexColor("#1d4ed8")
CODE_BG = colors.HexColor("#f3f4f6")
TABLE_HEAD = colors.HexColor("#e5e7eb")

S = {
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=20, leading=24,
                            textColor=INK, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=14, leading=17,
                         textColor=INK, spaceBefore=14, spaceAfter=6),
    "h3": ParagraphStyle("h3", fontName="Helvetica-Bold", fontSize=11.5, leading=14,
                         textColor=INK, spaceBefore=10, spaceAfter=4),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9.5, leading=13.5,
                           textColor=INK, spaceAfter=5),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=9.5, leading=13,
                             textColor=INK),
    "quote": ParagraphStyle("quote", fontName="Helvetica-Oblique", fontSize=9, leading=12.5,
                            textColor=MUTED, leftIndent=14, spaceBefore=2, spaceAfter=6),
    "code": ParagraphStyle("code", fontName="Courier", fontSize=7.6, leading=9.6,
                           textColor=INK, backColor=CODE_BG, borderPadding=6,
                           leftIndent=4, spaceBefore=2, spaceAfter=8),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=7.7, leading=9.8,
                           textColor=INK),
    "cellh": ParagraphStyle("cellh", fontName="Helvetica-Bold", fontSize=7.7, leading=9.8,
                            textColor=INK),
    "cellcode": ParagraphStyle("cellcode", fontName="Courier", fontSize=7.2, leading=9.2,
                               textColor=INK),
}

CODE_SPAN = re.compile(r"`([^`]+)`")
LINK = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")
BOLD = re.compile(r"\*\*(.+?)\*\*")
ITALIC = re.compile(r"(?<!\*)\*(?!\*)([^*\n]+?)\*(?!\*)")


def inline(text: str) -> str:
    text = html.escape(text, quote=False)
    text = CODE_SPAN.sub(lambda m: '<font face="Courier" color="#b91c1c">%s</font>' % m.group(1), text)
    text = LINK.sub(lambda m: '<link href="%s" color="#1d4ed8">%s</link>' % (m.group(2), m.group(1)), text)
    text = BOLD.sub(r"<b>\1</b>", text)
    text = ITALIC.sub(r"<i>\1</i>", text)
    return text


def is_table_sep(line: str) -> bool:
    return bool(re.match(r"^\|?[\s:|-]+\|[\s:|-]*$", line)) and "-" in line


def split_row(line: str):
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [c.strip() for c in line.split("|")]


def build_table(rows):
    header, body = rows[0], rows[1:]
    ncols = max(len(r) for r in rows)
    header += [""] * (ncols - len(header))
    data = [[Paragraph(inline(c), S["cellh"]) for c in header]]
    for r in body:
        r += [""] * (ncols - len(r))
        cells = []
        for c in r:
            style = S["cellcode"] if c.startswith("`") and c.endswith("`") and len(c) > 2 else S["cell"]
            cells.append(Paragraph(inline(c), style))
        data.append(cells)
    avail = A4[0] - 4 * cm
    widths = [avail / ncols] * ncols
    t = Table(data, colWidths=widths, repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), TABLE_HEAD),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#d1d5db")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 2.5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2.5),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f9fafb")]),
    ]))
    return t


def convert(md: str):
    flow = []
    lines = md.replace("\r\n", "\n").split("\n")
    i = 0
    n = len(lines)

    def flush_para(buf):
        if buf:
            flow.append(Paragraph(inline(" ".join(buf)), S["body"]))
            buf.clear()

    para = []
    while i < n:
        line = lines[i]
        stripped = line.strip()

        if stripped.startswith("```"):
            flush_para(para)
            i += 1
            code = []
            while i < n and not lines[i].strip().startswith("```"):
                code.append(lines[i])
                i += 1
            i += 1
            wrapped = []
            for cl in code:
                wrapped.extend(textwrap.wrap(cl, width=112, replace_whitespace=False,
                                             drop_whitespace=False) or [""])
            flow.append(Preformatted("\n".join(wrapped), S["code"]))
            continue

        if not stripped:
            flush_para(para)
            i += 1
            continue

        m = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if m:
            flush_para(para)
            level, text = len(m.group(1)), m.group(2)
            if level == 1:
                flow.append(Paragraph(inline(text), S["title"]))
            elif level == 2:
                flow.append(Paragraph(inline(text), S["h2"]))
            else:
                flow.append(Paragraph(inline(text), S["h3"]))
            i += 1
            continue

        if stripped.startswith("|") and i + 1 < n and is_table_sep(lines[i + 1]):
            flush_para(para)
            rows = [split_row(lines[i])]
            i += 2
            while i < n and lines[i].strip().startswith("|"):
                rows.append(split_row(lines[i]))
                i += 1
            flow.append(build_table(rows))
            flow.append(Spacer(1, 6))
            continue

        if re.match(r"^[-*]\s+", stripped):
            flush_para(para)
            items = []
            while i < n and re.match(r"^[-*]\s+", lines[i].strip()):
                items.append(Paragraph(inline(lines[i].strip()[2:]), S["bullet"]))
                i += 1
            flow.append(ListFlowable([ListItem(it, leftIndent=12) for it in items],
                                     bulletType="bullet", start="•", leftIndent=16,
                                     bulletFontSize=8, spaceAfter=6))
            continue

        if re.match(r"^\d+\.\s+", stripped):
            flush_para(para)
            items = []
            while i < n and re.match(r"^\d+\.\s+", lines[i].strip()):
                items.append(Paragraph(inline(re.sub(r"^\d+\.\s+", "", lines[i].strip())), S["bullet"]))
                i += 1
            flow.append(ListFlowable([ListItem(it, leftIndent=12) for it in items],
                                     bulletType="1", leftIndent=16, bulletFontSize=8,
                                     spaceAfter=6))
            continue

        if stripped.startswith(">"):
            flush_para(para)
            quote = []
            while i < n and lines[i].strip().startswith(">"):
                quote.append(lines[i].strip().lstrip(">").strip())
                i += 1
            flow.append(Paragraph(inline(" ".join(quote)), S["quote"]))
            continue

        if re.match(r"^(-{3,}|\*{3,}|_{3,})$", stripped):
            flush_para(para)
            flow.append(Spacer(1, 4))
            flow.append(HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#d1d5db")))
            flow.append(Spacer(1, 6))
            i += 1
            continue

        para.append(stripped)
        i += 1

    flush_para(para)
    return flow


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawString(2 * cm, 1.1 * cm,
                      "Frigga Cloud Labs - Code0 QA Assessment - Mohammed Yasin Shaik")
    canvas.drawRightString(A4[0] - 2 * cm, 1.1 * cm, f"Page {doc.page}")
    canvas.restoreState()


def main():
    src = sys.argv[1]
    dst = sys.argv[2] if len(sys.argv) > 2 else re.sub(r"\.md$", ".pdf", src)
    md = open(src, encoding="utf-8").read()
    doc = SimpleDocTemplate(dst, pagesize=A4, leftMargin=2 * cm, rightMargin=2 * cm,
                            topMargin=1.8 * cm, bottomMargin=1.8 * cm,
                            title=src.split("/")[-1], author="Mohammed Yasin Shaik")
    doc.build(convert(md), onFirstPage=footer, onLaterPages=footer)
    print(f"wrote {dst}")


if __name__ == "__main__":
    main()
