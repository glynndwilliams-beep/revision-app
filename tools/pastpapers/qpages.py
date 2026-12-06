"""Find the PDF page each question starts on: its number sits in the left margin.
The text split gives a guess that can be one page early; look only at that page and the next."""
import pymupdf, re

def _hits(page, q, strict):
    h = page.rect.height
    words = page.get_text('words')
    for w in words:
        x0, y0, x1, y1, txt = w[:5]
        if txt != str(q) or x0 >= 110 or not (40 < y0 < h - 60):
            continue
        line = [v for v in words if abs(v[1] - y0) < 3]
        if any(v[2] <= x0 and (v[2] - v[0]) >= (v[3] - v[1]) for v in line):
            continue  # a (non-sideways) word to its left: not a question number
        after = [v for v in line if v[0] > x1]
        if not strict or (after and re.search(r'[A-Za-z(]', after[0][4])):
            return True
    return False

def qpages(path, nq, guess):
    """guess: {q: page} from the text split."""
    doc = pymupdf.open(path)
    out, prev = {}, 2
    for q in range(1, nq + 1):
        g = guess.get(q)
        if not g: continue
        g = min(g, doc.page_count)
        window = [p for p in (g, g + 1, g - 1, g - 2, g + 2, g - 3) if max(2, prev) <= p <= doc.page_count]
        out[q] = next((p for p in window if _hits(doc[p - 1], q, True)), None) or \
                 next((p for p in window if _hits(doc[p - 1], q, False)), None) or max(g, prev)
        prev = out[q]
    return out
