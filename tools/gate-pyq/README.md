# Typed GATE CE previous-year questions

Tools used to turn the official GATE CE question papers (gate2026.iitg.ac.in) into typed questions.

- `extract.py <pdf-dir> <out-dir>`: reads the PDF text layer (exact wording), detects sub/superscripts,
  rebuilds ruled data tables as HTML tables, and crops real diagrams as figures.
- `fix/<paper>.json`: hand-typed corrections (KaTeX math in `\( … \)`), applied on top of the extraction,
  for questions whose equations are stacked (fractions, matrices, integrals) or stored with garbled codes.
- `compare.js`, `sheets.py`: side-by-side review of the original paper image and the typed version.
- `build.py`: writes `gate-ce/questions-pyq.js` and the figure files.
