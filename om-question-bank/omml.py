"""Turn the small part of LaTeX maths used in the .qb files into native Word equations (OMML)."""
import re

from docx.oxml import OxmlElement
from docx.oxml.ns import qn

TOKEN = re.compile(r"\\[A-Za-z]+|\\.|\d+(?:,\d+)*(?:\.\d+)?|.", re.S)
SYMBOLS = {
    "times": "×", "div": "÷", "le": "≤", "ge": "≥", "approx": "≈", "cdot": "·", "cdots": "⋯",
    "Sigma": "Σ", "alpha": "α", "sigma": "σ", "rightarrow": "→", "Rightarrow": "⇒", "pm": "±",
    "sum": "∑", ",": "\u2009", "quad": "\u2003", "%": "%", "$": "$", "{": "{", "}": "}",
}


def m(tag, **attrs):
    node = OxmlElement("m:" + tag)
    for key, value in attrs.items():
        node.set(qn("m:" + key), str(value))
    return node


def box(tag, children):
    node = m(tag)
    for child in children:
        node.append(child)
    return node


def run(text, size, bold, plain=False):
    node = m("r")
    word = text.isalpha() and not plain
    style = ("bi" if word else "b") if bold else ("p" if plain else None)
    if style:
        node.append(box("rPr", [m("sty", val=style)]))
    fmt = OxmlElement("w:rPr")
    fonts = OxmlElement("w:rFonts")
    fonts.set(qn("w:ascii"), "Cambria Math")
    fonts.set(qn("w:hAnsi"), "Cambria Math")
    fmt.append(fonts)
    half = OxmlElement("w:sz")
    half.set(qn("w:val"), str(int(size * 2)))
    fmt.append(half)
    node.append(fmt)
    t = m("t")
    t.text = text.replace("-", "\u2010") if plain else text
    t.set(qn("xml:space"), "preserve")
    node.append(t)
    return node


class Parser:
    def __init__(self, latex, size):
        self.tokens = TOKEN.findall(latex)
        self.pos = 0
        self.size = size
        self.source = latex

    def peek(self):
        return self.tokens[self.pos] if self.pos < len(self.tokens) else None

    def take(self):
        token = self.peek()
        if token is None:
            raise ValueError(f"equation ends too soon: {self.source!r}")
        self.pos += 1
        return token

    def expect(self, token):
        if self.take() != token:
            raise ValueError(f"expected {token!r} in equation {self.source!r}")

    def skip_spaces(self):
        while self.peek() is not None and self.peek().isspace():
            self.pos += 1

    def sequence(self, stop, bold):
        out = []
        while True:
            self.skip_spaces()
            if self.peek() is None or self.peek() == stop:
                return out
            out += self.scripted(bold)

    def scripted(self, bold):
        """An atom together with any subscript and superscript."""
        self.skip_spaces()
        if self.peek() == "\\sum" and self.tokens[self.pos + 1:self.pos + 2] in (["_"], ["^"]):
            self.pos += 1
            low, high = self.scripts(bold)
            props = box("naryPr", [m("chr", val="∑"), m("limLoc", val="undOvr")])
            body = self.scripted(bold)
            return [box("nary", [props, box("sub", low or []), box("sup", high or []), box("e", body)])]
        base = self.atom(bold)
        low, high = self.scripts(bold)
        if low and high:
            return [box("sSubSup", [box("e", base), box("sub", low), box("sup", high)])]
        if low:
            return [box("sSub", [box("e", base), box("sub", low)])]
        if high:
            return [box("sSup", [box("e", base), box("sup", high)])]
        return base

    def scripts(self, bold):
        low = high = None
        while True:
            self.skip_spaces()
            if self.peek() == "_":
                self.pos += 1
                low = self.atom(bold)
            elif self.peek() == "^":
                self.pos += 1
                high = self.atom(bold)
            else:
                return low, high

    def group(self, bold):
        self.skip_spaces()
        self.expect("{")
        out = self.sequence("}", bold)
        self.expect("}")
        return out

    def raw_group(self):
        self.skip_spaces()
        self.expect("{")
        depth, text = 1, ""
        while True:
            token = self.take()
            depth += {"{": 1, "}": -1}.get(token, 0)
            if not depth:
                return text
            text += token[1:] if token.startswith("\\") else token

    def atom(self, bold):
        self.skip_spaces()
        if self.peek() == "{":
            return self.group(bold)
        token = self.take()
        if token == "\\frac":
            top = self.group(bold)
            bottom = self.group(bold)
            return [box("f", [box("num", top), box("den", bottom)])]
        if token == "\\sqrt":
            props = box("radPr", [m("degHide", val=1)])
            return [box("rad", [props, m("deg"), box("e", self.group(bold))])]
        if token == "\\bar":
            props = box("barPr", [m("pos", val="top")])
            return [box("bar", [props, box("e", self.group(bold))])]
        if token == "\\text":
            return [run(self.raw_group(), self.size, bold, plain=True)]
        if token == "\\mathbf":
            return self.group(True)
        if token == "\\max":
            return [run("max", self.size, bold, plain=True)]
        if token == "\\left":
            opening = self.take()
            inside = self.sequence("\\right", bold)
            self.expect("\\right")
            closing = self.take()
            props = box("dPr", [m("begChr", val=opening), m("endChr", val=closing)])
            return [box("d", [props, box("e", inside)])]
        if token.startswith("\\"):
            if token[1:] not in SYMBOLS:
                raise ValueError(f"unknown command {token} in equation {self.source!r}")
            return [run(SYMBOLS[token[1:]], self.size, bold)]
        return [run("−" if token == "-" else token, self.size, bold)]


def equation(latex, size=11, bold=False):
    """An <m:oMath> element for use inside a line of text."""
    return box("oMath", Parser(latex, size).sequence(None, bold))


def display(latex, size=11):
    """A left-aligned equation on its own line."""
    return box("oMathPara", [box("oMathParaPr", [m("jc", val="left")]), equation(latex, size)])
