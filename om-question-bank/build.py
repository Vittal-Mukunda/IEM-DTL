"""Build the OM (IM352IA) unit question banks in the department's course question bank layout.

Source: src/unit1.qb ... src/unit5.qb      Output: question-bank-unit-N.docx
First run figures.py (pictures used by the "F:" lines). Afterwards run to_pdf.ps1 (needs Microsoft Word) to make the PDFs.

Lines inside an answer:
  A: text            paragraph; \\( ... \\) puts maths inside the text
  E: latex           equation on its own line
  F: name | width | caption      picture figures/<name>.png, width in points
  - text             bullet
  | cell | cell |    table row
"""
import re
from pathlib import Path

from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.image.image import Image
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor

import omml

ROOT = Path(__file__).parent
COURSE = "IM352IA – Operations Management"
FONT = "Times New Roman"
HEADERS = ["Q No", "Question", "Marks", "Difficulty Level", "BT Level", "COs", "Sub topics"]
WIDTHS = [36, 406, 42, 62, 38, 34, 102]  # points, 720 in all
HEAD_FILL, Q_FILL, BORDER = "D9E1F2", "F2F2F2", "BFBFBF"


def parse(path):
    lines = path.read_text(encoding="utf-8").split("\n")
    title, parts, question, field = None, {}, None, None
    for line in lines:
        line = line.rstrip()
        if line.startswith("@UNIT"):
            title = [s.strip() for s in line[1:].split("|")]
        elif line.startswith("@PART"):
            part = parts.setdefault("Part " + line.split()[1], [])
        elif line.startswith("## "):
            marks, level, bt, co, topic = line[3:].split(" ", 4)
            topic = re.sub(r"\s*\(manual [^)]*\)", "", topic)  # source note, not printed
            question = dict(marks=marks, level=level, bt=bt, co=co, topic=topic, q=[], a=[])
            part.append(question)
        elif line.startswith(("Q:", "A:")):
            field = line[0].lower()
            if line[2:].strip():
                question[field].append(("p", line[2:].strip()))
        elif line.startswith("E: "):
            field = "a"  # equations and pictures always belong to the answer
            question[field].append(("math", line[3:].strip()))
        elif line.startswith("F: "):
            field = "a"
            name, width, caption = (s.strip() for s in line[3:].split("|"))
            question[field].append(("figure", (name, float(width), caption)))
        elif line.startswith("- "):
            question[field].append(("bullet", line[2:].strip()))
        elif line.startswith("|"):
            # a cell border is a pipe with white space (or the line end) on both sides,
            # so |E| inside a cell survives
            cells = [c.strip() for c in re.split(r"(?:^|(?<=\s))\|(?=\s|$)", line)][1:-1]
            blocks = question[field]
            if blocks and blocks[-1][0] == "table":
                blocks[-1][1].append(cells)
            else:
                blocks.append(("table", [cells]))
        elif line:
            raise ValueError(f"{path.name}: unexpected line {line!r}")
    return title, parts


def element(tag, **attrs):
    node = OxmlElement(tag)
    for key, value in attrs.items():
        node.set(qn("w:" + key), str(value))
    return node


def shade(cell, fill):
    cell._tc.get_or_add_tcPr().append(element("w:shd", val="clear", color="auto", fill=fill))


def set_borders(table):
    borders = element("w:tblBorders")
    for side in ("top", "left", "bottom", "right", "insideH", "insideV"):
        borders.append(element("w:" + side, val="single", sz=4, space=0, color=BORDER))
    table._tbl.tblPr.append(borders)


def set_widths(table, widths):
    table.autofit = False
    for column, width in zip(table._tbl.tblGrid.findall(qn("w:gridCol")), widths):
        column.set(qn("w:w"), str(int(width * 20)))
    for row in table.rows:
        for cell, width in zip(row.cells, widths):
            cell.width = Pt(width)


def row_flag(row, tag):
    row._tr.get_or_add_trPr().append(element("w:" + tag))


MATHS = re.compile(r"\\\((.+?)\\\)")


def add_runs(paragraph, text, size=11, bold=False):
    strong = False
    for index, part in enumerate(MATHS.split(text.replace(" -> ", " → "))):
        if index % 2:
            paragraph._p.append(omml.equation(part, size, bold or strong))
            continue
        for i, piece in enumerate(part.split("**")):
            strong ^= i > 0
            if piece:
                run = paragraph.add_run(piece)
                run.font.size = Pt(size)
                run.bold = bold or strong


def visible(text):
    """Roughly what a line of source looks like on the page, for sizing columns and rows."""
    text = MATHS.sub(lambda found: re.sub(r"\\[a-z]+|[{}_^]", "", found[1]), text)
    return text.replace("**", "")


def picture_size(name, width):
    image = Image.from_file(str(ROOT / "figures" / f"{name}.png"))
    aspect = image.px_width / image.px_height
    width = min(width, WIDTHS[1] - 14, 330 * aspect)  # a picture never outgrows the page
    return width, width / aspect


def height(blocks):
    """Estimated height of an answer in points."""
    total = 0
    for kind, value in blocks:
        if kind == "table":
            total += 15 * len(value) + 6
        elif kind == "figure":
            total += picture_size(value[0], value[1])[1] + 18
        elif kind == "math":
            total += 34 if "\\frac" in value else 20
        else:
            total += 13 * (len(visible(value)) // 80 + 1) + 2
    return total


def fill_cell(cell, blocks, size=11, keep=False):
    """Write paragraphs, bullets and nested tables into a cell."""
    first = True

    def paragraph(after=2):
        nonlocal first
        p = cell.paragraphs[0] if first else cell.add_paragraph()
        first = False
        p.paragraph_format.keep_with_next = keep
        p.paragraph_format.space_after = Pt(after)
        return p

    for kind, value in blocks:
        if kind == "p":
            add_runs(paragraph(), value, size)
        elif kind == "math":
            p = paragraph(after=4)
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.left_indent = Pt(18)
            p._p.append(omml.display(value, size))
        elif kind == "figure":
            name, width, caption = value
            p = paragraph(after=0)
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.keep_with_next = True
            p.add_run().add_picture(str(ROOT / "figures" / f"{name}.png"),
                                    width=Pt(picture_size(name, width)[0]))
            p = paragraph(after=5)
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            run = p.add_run(caption)
            run.font.size = Pt(9)
            run.italic = True
        elif kind == "bullet":
            p = paragraph()
            p.paragraph_format.left_indent = Pt(28)
            p.paragraph_format.first_line_indent = Pt(-12)
            p.paragraph_format.tab_stops.add_tab_stop(Pt(28))
            add_runs(p, "•\t" + value, size)
        else:
            if first:
                paragraph(after=0).paragraph_format.line_spacing = Pt(4)
            columns = max(len(r) for r in value)
            table = cell.add_table(rows=len(value), cols=columns)
            set_borders(table)
            text = [[visible(r[c]) if c < len(r) else "" for r in value] for c in range(columns)]
            # points: 6 per character keeps a word or number whole, 5 is a typical line; 14 is cell padding
            least = [6 * max([len(w) for t in col for w in t.split()] + [1]) + 14 for col in text]
            want = [max(5 * max(map(len, col)) + 14, low) for col, low in zip(text, least)]
            room = WIDTHS[1] - 14
            if sum(want) <= room:
                widths = [w * min(room / sum(want), 1.6) for w in want]
            else:
                share = max(room - sum(least), 0) / max(sum(want) - sum(least), 1)
                widths = [low + (w - low) * share for w, low in zip(want, least)]
                widths = [w * min(room / sum(widths), 1) for w in widths]
            set_widths(table, widths)
            for r, (row, cells) in enumerate(zip(table.rows, value)):
                row_flag(row, "cantSplit")
                for c, text in enumerate(cells):
                    p = row.cells[c].paragraphs[0]
                    p.paragraph_format.keep_with_next = keep or r < len(value) - 1
                    add_runs(p, text, 10)
                    if r == 0:
                        shade(row.cells[c], HEAD_FILL)
            # Word needs a paragraph after a nested table; keep it tiny
            tail = cell.paragraphs[-1]
            tail.paragraph_format.line_spacing = Pt(4)
            tail.paragraph_format.keep_with_next = keep
            first = False


def centred(container, text, size, bold=False, underline=False, first=False):
    p = container.paragraphs[0] if first else container.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(text)
    run.font.size = Pt(size)
    run.bold, run.underline = bold, underline
    return p


def floating(run, picture_width, x, y):
    """Turn the inline picture in `run` into one anchored to the page, beside the letterhead."""
    inline = run._r.find(qn("w:drawing"))[0]
    anchor = OxmlElement("wp:anchor")
    for key, value in dict(distT=0, distB=0, distL=0, distR=0, simplePos=0, relativeHeight=1,
                           behindDoc=0, locked=0, layoutInCell=1, allowOverlap=1).items():
        anchor.set(key, str(value))
    pos = OxmlElement("wp:simplePos")
    pos.set("x", "0")
    pos.set("y", "0")
    anchor.append(pos)
    for tag, offset in (("wp:positionH", x), ("wp:positionV", y)):
        node = OxmlElement(tag)
        node.set("relativeFrom", "page")
        off = OxmlElement("wp:posOffset")
        off.text = str(Pt(offset))
        node.append(off)
        anchor.append(node)
    children = {child.tag: child for child in inline}
    anchor.append(children[qn("wp:extent")])
    anchor.append(OxmlElement("wp:wrapNone"))
    for tag in ("wp:docPr", "wp:cNvGraphicFramePr", "a:graphic"):
        if qn(tag) in children:
            anchor.append(children[qn(tag)])
    inline.getparent().replace(inline, anchor)


def letterhead(section):
    header = section.header
    centred(header, "R V COLLEGE OF ENGINEERING", 12, first=True)
    centred(header, "(An autonomous institution affiliated to VTU, Belagavi)", 12)
    centred(header, "DEPARTMENT OF", 11)
    centred(header, "INDUSTRIAL ENGINEERING & MANAGEMENT", 14, bold=True)
    header.add_paragraph().paragraph_format.line_spacing = Pt(8)
    run = header.paragraphs[0].add_run()
    run.add_picture(str(ROOT / "rv-logo.png"), width=Pt(70))
    floating(run, 70, 19, 22)

    p = section.footer.paragraphs[0]
    run = p.add_run()
    run.bold = True
    run._r.append(element("w:fldChar", fldCharType="begin"))
    code = element("w:instrText")
    code.text = "PAGE"
    run._r.append(code)
    run._r.append(element("w:fldChar", fldCharType="separate"))
    text = element("w:t")
    text.text = "1"
    run._r.append(text)
    run._r.append(element("w:fldChar", fldCharType="end"))
    tail = p.add_run(" | P a g e")
    tail.font.color.rgb = RGBColor(0x7F, 0x7F, 0x7F)


def question_table(document, questions):
    table = document.add_table(rows=1, cols=len(HEADERS))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_borders(table)
    for cell, text in zip(table.rows[0].cells, HEADERS):
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        add_runs(p, text, 11, bold=True)
        shade(cell, HEAD_FILL)
    row_flag(table.rows[0], "tblHeader")
    row_flag(table.rows[0], "cantSplit")

    for number, item in enumerate(questions, 1):
        q_row = table.add_row()
        row_flag(q_row, "cantSplit")
        cells = q_row.cells
        values = [f"{number}.", None, item["marks"], item["level"], item["bt"], item["co"], item["topic"]]
        for i, (cell, value) in enumerate(zip(cells, values)):
            shade(cell, Q_FILL)
            if i == 1:
                fill_cell(cell, item["q"], keep=True)
                continue
            p = cell.paragraphs[0]
            p.paragraph_format.keep_with_next = True
            if 1 < i < 6:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            add_runs(p, value, 9 if i == 6 else 11)

        a_row = table.add_row()
        if height(item["a"]) < 150:  # short answers stay whole, long ones may run over a page
            row_flag(a_row, "cantSplit")
        a_row.cells[0].paragraphs[0].add_run("A").font.size = Pt(11)
        a_row.cells[0].paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        fill_cell(a_row.cells[1], item["a"])
    set_widths(table, WIDTHS)


def build(number):
    title, parts = parse(ROOT / "src" / f"unit{number}.qb")
    document = Document()
    normal = document.styles["Normal"]
    normal.font.name = FONT
    normal.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(0)
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.line_spacing = 1.0
    document.core_properties.title = f"{COURSE} – Question Bank – {title[0].title().replace(title[0].split()[1].title(), title[0].split()[1])}"
    document.core_properties.author = "Department of IEM, RVCE"

    section = document.sections[0]
    section.orientation = WD_ORIENT.LANDSCAPE
    section.page_width, section.page_height = Pt(841.9), Pt(595.3)
    section.left_margin = section.right_margin = Pt(61)
    section.top_margin, section.bottom_margin = Pt(100), Pt(56)
    section.header_distance, section.footer_distance = Pt(28), Pt(28)
    letterhead(section)

    centred(document, COURSE, 12, bold=True, first=False)
    centred(document, title[0], 12, bold=True, underline=True)
    centred(document, title[1], 11)
    # python-docx starts with no body paragraph, so the three lines above are the first ones
    for index, (name, questions) in enumerate(parts.items()):
        heading = centred(document, name, 12, bold=True, underline=True)
        heading.paragraph_format.space_before = Pt(10)
        heading.paragraph_format.space_after = Pt(4)
        heading.paragraph_format.keep_with_next = True
        heading.paragraph_format.page_break_before = index > 0
        question_table(document, questions)

    document.save(ROOT / f"question-bank-unit-{number}.docx")
    for name, questions in parts.items():
        marks = sum(int(q["marks"]) for q in questions)
        print(f"Unit {number} {name}: {len(questions)} questions, {marks} marks")


if __name__ == "__main__":
    for n in range(1, 6):
        build(n)
