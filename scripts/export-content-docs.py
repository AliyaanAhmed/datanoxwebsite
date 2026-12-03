#!/usr/bin/env python3
"""Export the rendered website copy as one editable .docx per route.

The exporter intentionally reads the static build output instead of the JSX
source. This gives content editors the copy users see, including content that
is assembled from shared components or markdown posts.
"""

from __future__ import annotations

import csv
import html
import re
import shutil
import zipfile
from html.parser import HTMLParser
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape


ROOT = Path(__file__).resolve().parents[1]
BUILD_ROOT = ROOT / "dist" / "public"
EXPORT_ROOT = ROOT / "exports" / "content-writer"
DOCS_ROOT = EXPORT_ROOT / "pages"
ZIP_PATH = ROOT / "exports" / "datanox-content-docs.zip"

BLOCK_TAGS = {
    "address",
    "article",
    "aside",
    "blockquote",
    "dd",
    "div",
    "figcaption",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "label",
    "li",
    "p",
    "pre",
    "section",
    "summary",
    "td",
    "th",
}
HEADING_LEVELS = {f"h{i}": i for i in range(1, 7)}
SKIP_TAGS = {"script", "style", "svg", "noscript", "template"}


class VisibleCopyParser(HTMLParser):
    """Collect readable copy from the rendered main element."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.in_main = False
        self.main_depth = 0
        self.skip_depth = 0
        self.blocks: list[tuple[str, str]] = []
        self.active: list[dict[str, object]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        if tag == "main":
            self.in_main = True
            self.main_depth = 1
            return
        if not self.in_main:
            return
        if tag in SKIP_TAGS:
            self.skip_depth += 1
            return
        if self.skip_depth:
            return
        if tag in BLOCK_TAGS:
            self._flush_active()
            self.active.append({"tag": tag, "text": []})

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if tag == "main" and self.in_main:
            self._flush_active()
            self.in_main = False
            self.main_depth = 0
            return
        if not self.in_main:
            return
        if tag in SKIP_TAGS and self.skip_depth:
            self.skip_depth -= 1
            return
        if self.skip_depth:
            return
        if tag in BLOCK_TAGS:
            for index in range(len(self.active) - 1, -1, -1):
                if self.active[index]["tag"] == tag:
                    block = self.active.pop(index)
                    text = clean_text("".join(block["text"]))
                    if text:
                        kind = "heading" if tag in HEADING_LEVELS else (
                            "bullet" if tag == "li" else "paragraph"
                        )
                        self.blocks.append((kind if kind != "heading" else tag, text))
                    break

    def handle_data(self, data: str) -> None:
        if not self.in_main or self.skip_depth or not data.strip():
            return
        if self.active:
            for block in self.active:
                block["text"].append(f" {data}")

    def _flush_active(self) -> None:
        while self.active:
            block = self.active.pop()
            text = clean_text("".join(block["text"]))
            if text:
                tag = str(block["tag"])
                kind = "bullet" if tag == "li" else (
                    tag if tag in HEADING_LEVELS else "paragraph"
                )
                self.blocks.append((kind, text))


def clean_text(value: str) -> str:
    value = html.unescape(value)
    value = re.sub(r"\s+", " ", value).strip()
    return value


def visible_copy(markup: str) -> list[tuple[str, str]]:
    parser = VisibleCopyParser()
    parser.feed(markup)
    parser.close()

    # Nested block tags can cause a parent and child to be emitted twice. Keep
    # the first occurrence of adjacent duplicates without changing real copy.
    result: list[tuple[str, str]] = []
    for item in parser.blocks:
        if result and result[-1] == item:
            continue
        result.append(item)
    return result


def metadata(markup: str, blocks: list[tuple[str, str]]) -> tuple[str, str, str]:
    title_match = re.search(
        r'<title[^>]*>(.*?)</title>', markup, flags=re.IGNORECASE | re.DOTALL
    )
    description_match = re.search(
        r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']',
        markup,
        flags=re.IGNORECASE | re.DOTALL,
    )
    h1 = next((text for kind, text in blocks if kind == "h1"), "")
    title = clean_text(title_match.group(1)) if title_match else h1
    description = (
        clean_text(description_match.group(1)) if description_match else ""
    )
    return title, description, h1


def route_for(index_file: Path) -> str:
    relative_parent = index_file.parent.relative_to(BUILD_ROOT)
    if str(relative_parent) == ".":
        return "/"
    return f"/{relative_parent.as_posix()}/"


def filename_for(route: str) -> str:
    if route == "/":
        return "home.docx"
    return f"{route.strip('/').replace('/', '__')}.docx"


def paragraph(text: str = "", *, style: str | None = None, bold: bool = False) -> str:
    style_xml = f'<w:pStyle w:val="{style}"/>' if style else ""
    run_props = "<w:rPr><w:b/></w:rPr>" if bold else ""
    return (
        f"<w:p><w:pPr>{style_xml}</w:pPr>"
        f"<w:r>{run_props}<w:t xml:space=\"preserve\">"
        f"{xml_escape(text)}"
        "</w:t></w:r></w:p>"
    )


def make_document(
    route: str,
    title: str,
    description: str,
    h1: str,
    blocks: list[tuple[str, str]],
) -> bytes:
    body: list[str] = [
        paragraph("Datanox Website — Editorial Copy", style="Title"),
        paragraph(
            "Edit the text in this document and keep the filename unchanged. "
            "When you return the files, the filename will be used to match "
            "your edits to the correct page."
        ),
        paragraph("Page route", style="Heading1"),
        paragraph(route, bold=True),
        paragraph("SEO title", style="Heading2"),
        paragraph(title),
        paragraph("SEO description", style="Heading2"),
        paragraph(description),
        paragraph("Primary page heading", style="Heading2"),
        paragraph(h1),
        paragraph("Visible page copy", style="Heading1"),
    ]

    for kind, text in blocks:
        if kind in HEADING_LEVELS:
            body.append(paragraph(text, style=f"Heading{HEADING_LEVELS[kind]}"))
        elif kind == "bullet":
            body.append(paragraph(f"• {text}"))
        else:
            body.append(paragraph(text))

    body.append(
        paragraph(
            "Editorial note: this export represents page copy, not layout. "
            "Images, animations, navigation, forms, and styling are not "
            "editable in this document."
        )
    )

    document_xml = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    {''.join(body)}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080"/>
    </w:sectPr>
  </w:body>
</w:document>"""

    content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>"""

    root_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>"""

    document_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>"""

    styles = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault>
    <w:pPrDefault><w:pPr><w:spacing w:after="120"/></w:pPr></w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
  <w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="240"/></w:pPr><w:rPr><w:b/><w:sz w:val="34"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/></w:pPr><w:rPr><w:b/><w:sz w:val="28"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="180" w:after="100"/></w:pPr><w:rPr><w:b/><w:sz w:val="24"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="80"/></w:pPr><w:rPr><w:b/><w:sz w:val="22"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading4"><w:name w:val="heading 4"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/></w:pPr><w:rPr><w:b/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading5"><w:name w:val="heading 5"/><w:basedOn w:val="Normal"/><w:rPr><w:b/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading6"><w:name w:val="heading 6"/><w:basedOn w:val="Normal"/><w:rPr><w:b/></w:rPr></w:style>
</w:styles>"""

    core = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"
  xmlns:dc="http://purl.org/dc/elements/1.1/">
  <dc:title>{xml_escape(title or route)}</dc:title>
  <dc:subject>Datanox website editorial copy for {xml_escape(route)}</dc:subject>
  <dc:creator>Datanox</dc:creator>
</cp:coreProperties>"""

    app = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Datanox content export</Application>
</Properties>"""

    files = {
        "[Content_Types].xml": content_types,
        "_rels/.rels": root_rels,
        "word/document.xml": document_xml,
        "word/styles.xml": styles,
        "word/_rels/document.xml.rels": document_rels,
        "docProps/core.xml": core,
        "docProps/app.xml": app,
    }

    from io import BytesIO

    buffer = BytesIO()
    with zipfile.ZipFile(buffer, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for name, content in files.items():
            archive.writestr(name, content)
    return buffer.getvalue()


def main() -> None:
    if not BUILD_ROOT.exists():
        raise SystemExit(
            "No static build found. Run `pnpm --filter @workspace/datanox-website run build` first."
        )

    if EXPORT_ROOT.exists():
        shutil.rmtree(EXPORT_ROOT)
    DOCS_ROOT.mkdir(parents=True)

    index_files = sorted(BUILD_ROOT.rglob("index.html"))
    rows: list[dict[str, str]] = []

    for index_file in index_files:
        route = route_for(index_file)
        if route in {"/404/", "/_not-found/"}:
            continue
        markup = index_file.read_text(encoding="utf-8")
        blocks = visible_copy(markup)
        title, description, h1 = metadata(markup, blocks)
        filename = filename_for(route)
        (DOCS_ROOT / filename).write_bytes(
            make_document(route, title, description, h1, blocks)
        )
        rows.append(
            {
                "file": f"pages/{filename}",
                "route": route,
                "title": title,
                "h1": h1,
            }
        )

    with (EXPORT_ROOT / "manifest.csv").open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=["file", "route", "title", "h1"])
        writer.writeheader()
        writer.writerows(rows)

    readme = f"""# Datanox content-writer export

This package contains one editable Word document for each of the {len(rows)} rendered website routes.

## How to edit

1. Open the `.docx` file for the page you want to change.
2. Edit the SEO title, SEO description, headings, and visible copy.
3. Keep each filename unchanged.
4. Return the edited `.docx` files. The filename and `manifest.csv` route mapping let the implementation match each document to the correct page.

The documents represent content, not layout. Images, animations, navigation, forms, and styling are intentionally omitted. Do not edit the `Page route` value unless the URL itself is meant to change.
"""
    (EXPORT_ROOT / "README.md").write_text(readme, encoding="utf-8")

    if ZIP_PATH.exists():
        ZIP_PATH.unlink()
    ZIP_PATH.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(ZIP_PATH, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(EXPORT_ROOT.rglob("*")):
            if path.is_file():
                archive.write(path, path.relative_to(EXPORT_ROOT.parent))

    print(f"Exported {len(rows)} routes")
    print(f"Folder: {EXPORT_ROOT}")
    print(f"Archive: {ZIP_PATH}")


if __name__ == "__main__":
    main()