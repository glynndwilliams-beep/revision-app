Past papers: how <subject>/content/pastpapers.js is made
==========================================================

The app does not contain the papers themselves. Each pastpapers.js holds:
  - papers: every free question paper and mark scheme link (from the exam board's "Course materials" page)
  - qs:     for each topic id, the June questions on that topic: [paper id, question number, marks, PDF page]

Files here
  <subject>.txt       one line per paper: series|paper|question paper path|mark scheme path
                      (biology.txt uses one line per file: series|paper|qp or ms|path)
  <subject>-map.txt   the topic tags, one line per question, e.g.  "2024-1C Q6: group1 tests"
                      (topic ids without the "ig-" prefix; "#m6 p12" sets marks and page by hand)
  split.py            splits a paper's text into questions and marks ("Total for Question n = m marks")
  qpages.py           finds the PDF page each question starts on (its number in the left margin)
  build.py            joins it all and writes <subject>/content/pastpapers.js (Latin's and English Literature's lists are inside build.py;
                      English Language's text for each series is in build.py, its question pages in englang-pages.json)

To add a new June series (for example June 2026, once it is free to download, about a year later)
  1. Add the new lines to <subject>.txt (paths from the Pearson course materials page, after
     "https://qualifications.pearson.com/content/dam/pdf/").
  2. Download the new question papers into a pdf/ folder next to these files, named like
     chemistry-2026-1C.pdf, and make text copies:  pdftotext -layout pdf/X.pdf txt/X.txt
  3. Add the new questions to <subject>-map.txt with their topics.
     build.py reads the text of every June paper in the map, so the older papers need to be in pdf/ and txt/ too
     (they were not kept, to save space: download them again from the links in <subject>.txt).
  4. Change APP at the top of build.py to this Revision folder if it has moved, then run:  python build.py
     (needs Python with PyMuPDF: pip install pymupdf). build.py stops if a topic id is misspelt.
  5. Change VERSION in sw.js so the iPad picks up the new file.
New series that are not split by topic (November, January) only need step 1, then build.py, then step 5.

Checks done when this was built (December 2026): all 256 links opened; every June paper's tagged
questions add up to the paper's full marks; every question's page was checked against the PDF.
Physics June 2019 Paper 1P is a scanned paper with no text, so its questions were entered by hand.
