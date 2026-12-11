"""Build the final report PDF from docs/final-report.md.

Usage, from the repository root (needs Python 3 with the `markdown` package and Google Chrome):
    python3 assets/final/build-report.py "<output.pdf>"
Markdown -> HTML with a print stylesheet -> Chrome headless print to US Letter.
"""
import pathlib, subprocess, sys, tempfile
import markdown

root = pathlib.Path(__file__).resolve().parents[2]
out = pathlib.Path(sys.argv[1]).resolve()
src = (root / "docs" / "final-report.md").read_text(encoding="utf-8")
body = markdown.markdown(src, extensions=["tables", "fenced_code", "sane_lists"])
css = """
@page { size: Letter; margin: 0.7in 0.75in; }
body { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-size: 10pt; line-height: 1.38; color: #1a1a1a; }
h1 { font-size: 19pt; margin: 0 0 4pt; }
h1 ~ h1 { font-size: 15pt; border-bottom: 1.5pt solid #1a1a1a; padding-bottom: 3pt; margin-top: 14pt; }
h1 ~ h1 ~ h1 { break-before: page; margin-top: 0; }
h2 { font-size: 12.5pt; margin: 14pt 0 4pt; break-after: avoid; }
p, li { margin: 0 0 5pt; }
ul, ol { margin: 0 0 6pt; padding-left: 18pt; }
table { border-collapse: collapse; width: 100%; margin: 4pt 0 8pt; font-size: 8.6pt; line-height: 1.3; }
th, td { border: 0.5pt solid #b5b5b5; padding: 2.5pt 4pt; vertical-align: top; text-align: left; }
th { background: #eef1f4; }
tr { break-inside: avoid; }
code { font-family: Menlo, monospace; font-size: 8.4pt; }
pre { background: #f5f6f7; border: 0.5pt solid #d0d0d0; padding: 5pt 7pt; font-size: 7.8pt; line-height: 1.35; white-space: pre-wrap; break-inside: avoid; }
pre code { font-size: inherit; }
img { max-width: 100%; display: block; margin: 6pt auto 2pt; border: 0.5pt solid #d0d0d0; }
img[src*="screen-"] { max-width: 78%; }
p:has(> img) { break-inside: avoid; break-after: avoid; margin-bottom: 8pt; }
div.pair { display: flex; gap: 8pt; align-items: flex-start; break-inside: avoid; }
div.pair img { width: calc(50% - 4pt); height: auto; max-width: none; margin: 6pt 0 2pt; }
a { color: #0b5cad; text-decoration: none; }
"""
html = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>CatchUp: Final Report</title>
<base href="{(root / 'docs').as_uri()}/"><style>{css}</style></head><body>{body}</body></html>"""
with tempfile.TemporaryDirectory() as tmp:
    page = pathlib.Path(tmp) / "final-report.html"
    page.write_text(html, encoding="utf-8")
    chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    subprocess.run([chrome, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                    "--allow-file-access-from-files", f"--print-to-pdf={out}", page.as_uri()],
                   check=True, capture_output=True)
print(out)
