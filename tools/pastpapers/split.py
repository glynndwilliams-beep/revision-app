"""Split extracted past-paper text into questions: number, marks, start page, short gist."""
import re, sys, json, glob, os

HERE = os.path.dirname(os.path.abspath(__file__))
BOILER = re.compile(r'DO NOT WRITE IN THIS AREA|\.{4,}|_{4,}|Turn over|P\d{5}[A-Z]?\d*|\*P\d+\*|Answer ALL questions|\(\d+\)\s*$')

def clean(s):
    s = BOILER.sub(' ', s)
    s = re.sub(r'\s+', ' ', s)
    return s.strip()

def split(path):
    raw = open(path, encoding='utf-8', errors='ignore').read()
    pages = raw.split('\f')
    # position -> page index
    starts, pos = [], 0
    for p in pages:
        starts.append(pos); pos += len(p) + 1
    def page_of(i):
        lo = 0
        for k, s in enumerate(starts):
            if s <= i: lo = k
        return lo + 1
    tot = list(re.finditer(r'\(Total for Question (\d+)\s*(?:=|is)\s*(\d+) marks?\)', raw))
    out, prev = [], 0
    # skip cover/periodic table: begin at first line that starts question 1
    m1 = re.search(r'\n\s*1\s+(?=[A-Z(])', raw[: tot[0].start()] if tot else raw)
    if m1: prev = m1.start()
    for t in tot:
        body = raw[prev:t.start()]
        # first line with real words (skip footers, barcodes, page numbers, blank pages)
        first, off = prev, 0
        for line in re.split(r'(?<=[\n\f])', body):
            c = re.sub(r'DO NOT WRITE IN THIS AREA|Turn over|BLANK PAGE|\*\S+\*|\bP\d{5}\w*|\d+', ' ', line)
            if re.search(r'[A-Za-z]{2,}', c):
                first = prev + off; break
            off += len(line)
        out.append({'q': int(t.group(1)), 'm': int(t.group(2)), 'p': page_of(first), 'g': clean(body)})
        prev = t.end()
    return out

if __name__ == '__main__':
    subj, n = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 260
    res = {}
    for f in sorted(glob.glob(os.path.join(HERE, 'txt', subj + '-*.txt'))):
        key = os.path.basename(f)[:-4]
        qs = split(f)
        res[key] = [{k: v for k, v in q.items() if k != 'g'} for q in qs]
        print('##', key, len(qs), 'qs', sum(q['m'] for q in qs), 'marks')
        for q in qs:
            g = re.sub(r'(\. ){3,}|\* \*|BLANK PAGE|\b[A-D] (?=\S)', ' ', q['g'])
            g = re.sub(r'\s+', ' ', g)
            parts = re.split(r'\((?:[a-h]|i{1,3}|iv|v)\)', g)
            gist = parts[0][:90] + ' | ' + ' | '.join(p.strip()[:55] for p in parts[1:] if p.strip())
            print(f"{key[-7:]} Q{q['q']} {q['m']}m: {gist[:n]}")
    json.dump(res, open(os.path.join(HERE, subj + '-qs.json'), 'w'), indent=0)
