"""Apply the toolkit's house style to a pandoc-generated .docx.

Usage: python3 scripts/style_docx.py input.docx [output.docx]

- US Letter, 1 inch margins, Calibri 11 pt body
- The first Heading 1 becomes the document title; navy section headings
- Tables get borders, a navy header row, banded rows and 9.5 pt text
- Header with the toolkit name and footer with page X of Y
"""
import sys
from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

NAVY = RGBColor(0x1F, 0x38, 0x64)
BLUE = RGBColor(0x2E, 0x55, 0x97)
GREY = RGBColor(0x59, 0x59, 0x59)
FONT = "Calibri"
HEADER_TEXT = "Finance AI Center of Excellence | Northwind Cloud, Inc. (example)"


def set_font(style, size=None, bold=None, color=None):
    style.font.name = FONT
    rpr = style.element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.append(rfonts)
    for attr in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        rfonts.set(qn(attr), FONT)
    for attr in ("w:asciiTheme", "w:hAnsiTheme", "w:cstheme", "w:eastAsiaTheme"):
        if rfonts.get(qn(attr)) is not None:
            del rfonts.attrib[qn(attr)]
    if size:
        style.font.size = Pt(size)
    if bold is not None:
        style.font.bold = bold
    if color is not None:
        style.font.color.rgb = color


def shade(cell, fill):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)
    tcpr.append(shd)


def borders(table):
    tblpr = table._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement(f"w:{edge}")
        e.set(qn("w:val"), "single")
        e.set(qn("w:sz"), "4")
        e.set(qn("w:color"), "BFBFBF")
        b.append(e)
    tblpr.append(b)
    mar = OxmlElement("w:tblCellMar")
    for side, w in (("top", 60), ("bottom", 60), ("left", 100), ("right", 100)):
        e = OxmlElement(f"w:{side}")
        e.set(qn("w:w"), str(w))
        e.set(qn("w:type"), "dxa")
        mar.append(e)
    tblpr.append(mar)
    layout = OxmlElement("w:tblW")
    layout.set(qn("w:w"), "9360")
    layout.set(qn("w:type"), "dxa")
    old = tblpr.find(qn("w:tblW"))
    if old is not None:
        tblpr.remove(old)
    tblpr.append(layout)


def repeat_header(row):
    trpr = row._tr.get_or_add_trPr()
    h = OxmlElement("w:tblHeader")
    trpr.append(h)
    cs = OxmlElement("w:cantSplit")
    trpr.append(cs)


def add_field(run, instr):
    for kind, text in (("begin", None), (None, instr), ("separate", None), (None, "1"), ("end", None)):
        if kind:
            f = OxmlElement("w:fldChar")
            f.set(qn("w:fldCharType"), kind)
            run._r.append(f)
        elif text == instr:
            t = OxmlElement("w:instrText")
            t.set(qn("xml:space"), "preserve")
            t.text = f" {instr} "
            run._r.append(t)
        else:
            t = OxmlElement("w:t")
            t.text = text
            run._r.append(t)


def fit_columns(table, total=9360):
    """Size columns by their longest text, so wide text columns get room and short ones stay narrow."""
    rows = table.rows
    ncols = len(table.columns)
    longest = [0] * ncols
    body_len = [0] * ncols
    word = [0] * ncols
    for i, row in enumerate(rows):
        for j, cell in enumerate(row.cells[:ncols]):
            t = cell.text.strip()
            longest[j] = max(longest[j], len(t))
            if i > 0:
                body_len[j] = max(body_len[j], len(t))
            word[j] = max([word[j]] + [len(w) for w in t.split()])
    # Empty columns in templates are for writing in: give them room.
    weights = [25 if body_len[j] == 0 else min(max(longest[j], 10), 70) for j in range(ncols)]
    floor = [word[j] * 105 + 240 for j in range(ncols)]
    widths = [int(total * w / sum(weights)) for w in weights]
    # Raise columns below their floor, taking the space from the widest columns.
    for _ in range(3):
        short = sum(max(0, floor[j] - widths[j]) for j in range(ncols))
        if not short:
            break
        widths = [max(widths[j], floor[j]) for j in range(ncols)]
        spare = [j for j in range(ncols) if widths[j] > floor[j]]
        room = sum(widths[j] - floor[j] for j in spare)
        for j in spare:
            widths[j] -= int(short * (widths[j] - floor[j]) / room) if room else 0
    grid = table._tbl.tblGrid
    for j, gc in enumerate(grid.findall(qn("w:gridCol"))):
        if j < ncols:
            gc.set(qn("w:w"), str(widths[j]))
    for row in rows:
        for j, cell in enumerate(row.cells[:ncols]):
            tcpr = cell._tc.get_or_add_tcPr()
            old = tcpr.find(qn("w:tcW"))
            if old is not None:
                tcpr.remove(old)
            w = OxmlElement("w:tcW")
            w.set(qn("w:w"), str(widths[j]))
            w.set(qn("w:type"), "dxa")
            tcpr.insert(0, w)
    tblpr = table._tbl.tblPr
    lay = OxmlElement("w:tblLayout")
    lay.set(qn("w:type"), "fixed")
    tblpr.append(lay)


def main(src, dst):
    doc = Document(src)
    by_name = {s.name: s for s in doc.styles}

    class _Styles:
        def __getitem__(self, k):
            return by_name[k] if k in by_name else doc.styles[k]

        def __iter__(self):
            return iter(by_name.values())

    styles = _Styles()

    for name in ("Normal", "Body Text", "First Paragraph", "Compact"):
        if name in [s.name for s in styles]:
            set_font(styles[name], 11)
            pf = styles[name].paragraph_format
            pf.space_after = Pt(6)
            pf.line_spacing = 1.1
    if "Compact" in [s.name for s in styles]:
        styles["Compact"].paragraph_format.space_after = Pt(3)
    set_font(styles["Title"], 22, True, NAVY)
    set_font(styles["Heading 1"], 22, True, NAVY)
    set_font(styles["Heading 2"], 14, True, NAVY)
    set_font(styles["Heading 3"], 12, True, BLUE)
    for h, before in (("Heading 1", 0), ("Heading 2", 16), ("Heading 3", 10)):
        pf = styles[h].paragraph_format
        pf.space_before = Pt(before)
        pf.space_after = Pt(6)
        pf.keep_with_next = True
    for name in ("Hyperlink",):
        if name in [s.name for s in styles]:
            styles[name].font.color.rgb = BLUE

    # The first Heading 1 is the title: add a rule under it.
    for p in doc.paragraphs:
        if p.style.name == "Heading 1":
            ppr = p._p.get_or_add_pPr()
            bdr = OxmlElement("w:pBdr")
            bottom = OxmlElement("w:bottom")
            bottom.set(qn("w:val"), "single")
            bottom.set(qn("w:sz"), "12")
            bottom.set(qn("w:space"), "6")
            bottom.set(qn("w:color"), "1F3864")
            bdr.append(bottom)
            ppr.append(bdr)
            p.paragraph_format.space_after = Pt(12)
            break

    for p in doc.paragraphs:
        if p.text.lstrip().startswith(("\u2610", "\u2612")):
            ppr = p._p.get_or_add_pPr()
            num = ppr.find(qn("w:numPr"))
            if num is not None:
                ppr.remove(num)
            p.paragraph_format.left_indent = Inches(0.25)
            p.paragraph_format.first_line_indent = Inches(0)
            p.paragraph_format.space_after = Pt(3)

    for table in doc.tables:
        table.alignment = WD_TABLE_ALIGNMENT.LEFT
        borders(table)
        fit_columns(table)
        for i, row in enumerate(table.rows):
            if i == 0:
                repeat_header(row)
            for cell in row.cells:
                if i == 0:
                    shade(cell, "1F3864")
                elif i % 2 == 0:
                    shade(cell, "F2F5FA")
                for para in cell.paragraphs:
                    para.paragraph_format.space_after = Pt(2)
                    para.paragraph_format.space_before = Pt(0)
                    for run in para.runs:
                        run.font.size = Pt(9.5)
                        run.font.name = FONT
                        if i == 0:
                            run.font.bold = True
                            run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

    for section in doc.sections:
        section.page_width = Inches(8.5)
        section.page_height = Inches(11)
        for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
            setattr(section, side, Inches(1))
        hp = section.header.paragraphs[0]
        hp.text = ""
        hr = hp.add_run(HEADER_TEXT)
        hr.font.size = Pt(8)
        hr.font.color.rgb = GREY
        hr.font.name = FONT
        hp.alignment = 2
        fp = section.footer.paragraphs[0]
        fp.text = ""
        fp.alignment = 1
        for part in ("Page ", "PAGE", " of ", "NUMPAGES"):
            r = fp.add_run()
            r.font.size = Pt(8)
            r.font.color.rgb = GREY
            r.font.name = FONT
            if part in ("PAGE", "NUMPAGES"):
                add_field(r, part)
            else:
                r.text = part

    doc.save(dst)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else sys.argv[1])
