import importlib, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from notes_lib import build
OUT = "/home/claude/final-tg-si-prep"
SUBJ = [("s_science","last-minute-science.html","Last-Minute-Notes-General-Science.pdf"),
        ("s_history","last-minute-history.html","Last-Minute-Notes-History.pdf"),
        ("s_geography","last-minute-geography.html","Last-Minute-Notes-Geography.pdf"),
        ("s_telangana","last-minute-telangana.html","Last-Minute-Notes-Telangana-Movement.pdf"),
        ("s_arith","last-minute-arithmetic.html","Last-Minute-Notes-Arithmetic.pdf"),
        ("s_reason","last-minute-reasoning.html","Last-Minute-Notes-Reasoning.pdf"),
        ("s_english","last-minute-english.html","Last-Minute-Notes-English.pdf")]
for mod, html, pdf in SUBJ:
    spec = importlib.import_module(mod).SPEC
    print(mod, build(spec, os.path.join(OUT, html), pdf))
