"""Make the pictures used in the question banks: textbook figures and drawn diagrams.

Textbook figures are cut out of the unit notes PDFs.

Each entry: name -> (unit, page number in the unit notes PDF, box in PDF points x0, y0, x1, y1).
Diagrams with no textbook figure are drawn in LaTeX (tikz/<name>.tex, needs MiKTeX pdflatex).
Output: figures/<name>.png
"""
import subprocess
import tempfile
from pathlib import Path

import pymupdf

ROOT = Path(__file__).parent
NOTES = ROOT.parent / "iem-website/public/notes/sem5/operations-management"

FIGURES = {
    # Unit I
    "fig-1-1": (1, 3, (337, 45, 564, 264)),
    "fig-1-2": (1, 4, (33, 565, 285, 745)),
    "fig-1-3": (1, 5, (291, 473, 565, 625)),
    "fig-1-4": (1, 6, (128, 550, 557, 710)),
    "fig-1-5": (1, 8, (159, 48, 535, 416)),
    "fig-1-6": (1, 13, (212, 135, 565, 300)),
    "fig-a-2": (1, 34, (160, 440, 523, 743)),
    "fig-a-5": (1, 41, (40, 42, 443, 240)),
    "fig-a-6": (1, 44, (232, 428, 470, 600)),
    "fig-a-7": (1, 45, (139, 284, 324, 442)),
    # Unit II
    "fig-3-1": (2, 4, (36, 45, 355, 332)),
    "fig-3-2": (2, 5, (29, 482, 443, 740)),
    "fig-3-3": (2, 7, (44, 48, 517, 389)),
    "fig-3-7": (2, 14, (33, 595, 256, 743)),
    "fig-3-8": (2, 18, (113, 48, 559, 265)),
    "fig-3-9": (2, 18, (36, 482, 302, 740)),
    "fig-3-10": (2, 19, (30, 46, 549, 337)),
    "fig-6-1": (2, 33, (309, 42, 565, 167)),
    "fig-6-2": (2, 34, (176, 452, 559, 563)),
    # Unit III
    "fig-14-1": (3, 4, (178, 45, 535, 323)),
    "fig-14-3": (3, 9, (357, 131, 565, 339)),
    "fig-14-5": (3, 11, (362, 205, 565, 369)),
    "fig-14-8": (3, 20, (33, 48, 250, 212)),
    # Unit IV
    "fig-7-1": (4, 5, (33, 568, 443, 707)),
    "fig-7-2": (4, 7, (36, 212, 512, 583)),
    "fig-7-3": (4, 11, (36, 234, 565, 354)),
    "fig-7-4": (4, 13, (292, 418, 440, 548)),
    "fig-7-5": (4, 16, (33, 478, 190, 610)),
    "fig-16-1": (4, 34, (55, 469, 416, 740)),
    "fig-16-2": (4, 35, (172, 573, 547, 743)),
    "fig-16-4": (4, 37, (178, 329, 547, 740)),
    "fig-16-9": (4, 41, (36, 363, 375, 659)),
    "fig-16-12": (4, 44, (235, 48, 570, 309)),
    "fig-16-13": (4, 46, (46, 201, 423, 334)),
    "fig-16-14": (4, 46, (46, 617, 423, 748)),
    "fig-16-16": (4, 48, (36, 163, 432, 406)),
    "fig-16-20": (4, 53, (122, 42, 568, 201)),
    "fig-16-21": (4, 55, (170, 226, 545, 747)),
    # Unit V
    "fig-15-1": (5, 4, (214, 204, 507, 452)),
    "fig-15-2": (5, 8, (190, 145, 517, 339)),
    "fig-15-sop": (5, 11, (344, 621, 555, 737)),
    "fig-15-5": (5, 14, (190, 572, 545, 749)),
    "fig-15-6": (5, 15, (65, 232, 440, 413)),
    "fig-15-7": (5, 16, (161, 145, 565, 341)),
    "fig-15-8": (5, 16, (71, 484, 565, 651)),
}

# captions that sit inside a box above: text (or a box, for the arrow mark) to white out before cutting
MASKS = {"fig-7-3": ("\u25b2", "FIGURE 7.3", "Drum-Buffer-Rope System", (445, 326, 461, 340))}


def main(dpi=220):
    out = ROOT / "figures"
    out.mkdir(exist_ok=True)
    docs = {}
    for name, (unit, page, box) in FIGURES.items():
        if unit not in docs:
            path = next(p for p in NOTES.glob(f"unit-{unit}-*.pdf") if "slides" not in p.name)
            docs[unit] = pymupdf.open(path)
        for text in MASKS.get(name, ()):
            hits = ([pymupdf.Rect(text)] if isinstance(text, tuple)
                    else docs[unit][page - 1].search_for(text, clip=pymupdf.Rect(box)))
            for hit in hits:
                docs[unit][page - 1].draw_rect(hit + (-1, -1, 1, 1), color=None, fill=(1, 1, 1))
        docs[unit][page - 1].get_pixmap(dpi=dpi, clip=pymupdf.Rect(box)).save(out / f"{name}.png")
    print(f"{len(FIGURES)} textbook figures written to {out}")
    with tempfile.TemporaryDirectory() as tmp:
        sources = sorted((ROOT / "tikz").glob("*.tex"))
        for source in sources:
            # --disable-installer: never fetch LaTeX packages without being asked
            run = subprocess.run(["pdflatex", "--disable-installer", "-interaction=nonstopmode",
                                  "-halt-on-error", f"-output-directory={tmp}", str(source)],
                                 capture_output=True, text=True, errors="replace")
            if run.returncode:
                raise RuntimeError(f"{source.name}:\n{run.stdout[-2000:]}")
            with pymupdf.open(Path(tmp) / f"{source.stem}.pdf") as doc:
                doc[0].get_pixmap(dpi=dpi).save(out / f"{source.stem}.png")
    print(f"{len(sources)} drawn diagrams written to {out}")


if __name__ == "__main__":
    main()
