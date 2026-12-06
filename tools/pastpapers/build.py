"""Build <subject>/content/pastpapers.js from the paper lists, the question split and the topic tags."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from split import split
from qpages import qpages

HERE = os.path.dirname(os.path.abspath(__file__))
APP = r'C:/Users/CODIN/OneDrive/Desktop/Revision'
MON = {'January': '01', 'May': '05', 'June': '06', 'November': '11'}

IDS = {
 'biology': 'variety cells molecules transport-cells plant-nutrition human-nutrition respiration gas-exchange plant-transport blood heart excretion nerves homeostasis plant-repro human-repro dna genetics division ecology cycles environment food gm cloning',
 'chemistry': 'states ecm atoms pt moles ionic covalent metallic electrolysis group1 group7 air reactivity extraction acids salts tests energetics rates equilibria organic crude alkanes alkenes alcohols carboxylic esters polymers',
 'physics': 'equations motion forces springs momentum moments mains circuits static waves em light sound energy work resources density state gas magnetism electromag induction atoms halflife nuclear universe stars cosmology',
 'maths': 'rounding negatives primes fractions percentages powers ratio expressions equations formulae sequences graphs measures angles area volume pythagoras trig transform probability statistics recurring indices surds sets compound bounds stdform factorise2 algfrac ctsq subject2 proportion simul quadeq simquad inequal2 arith functions graphs2 calculus circles sinecos trig3d sectors solids similar vectors histograms cumfreq probability2',
 'english': 'g-exam g-unseen g-compare g-poems-a g-poems-b g-poems-c g-poems-d g-tfa-plot g-tfa-okonkwo g-tfa-society g-tfa-themes g-aic-plot g-aic-family g-aic-inspector g-aic-themes g-mac-plot g-mac-macbeth g-mac-lady g-mac-themes g-mac-context',
 'englang': 'g-exam g-p1-short g-p1-q4 g-p1-q5 g-nf-a g-nf-b g-nf-c g-trans-forms g-trans-skills g-p2-reading g-poems-a g-poems-b g-prose-a g-prose-b g-imaginative g-spag',
 'latin': 'g-nouns45 g-adj g-pronouns g-passive g-deponent g-participles g-ablabs g-subj g-purpose g-result g-indstat g-cases g-vocab g-exam g-style g-aeneid g-settext',
}
PREFIX = {'biology': 'ig-', 'chemistry': 'ig-', 'physics': 'ig-', 'maths': '', 'latin': '', 'english': '', 'englang': ''}
META = {
 'biology': ('Pearson Edexcel International GCSE Biology (4BI1)', 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-biology-2017.coursematerials.html'),
 'chemistry': ('Pearson Edexcel International GCSE Chemistry (4CH1)', 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-chemistry-2017.coursematerials.html'),
 'physics': ('Pearson Edexcel International GCSE Physics (4PH1)', 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-physics-2017.coursematerials.html'),
 'maths': ('Pearson Edexcel International GCSE Mathematics A (4MA1), Higher tier', 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-mathematics-a-2016.coursematerials.html'),
 'english': ('Pearson Edexcel International GCSE English Literature (4ET1)', 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-english-literature-2016.coursematerials.html'),
 'englang': ('Pearson Edexcel International GCSE English Language A (4EA1)', 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-english-language-a-2016.coursematerials.html'),
 'latin': ('OCR GCSE Latin (J282), Paper 1: Language', 'https://www.ocr.org.uk/qualifications/gcse/latin-j282-from-2016/assessment/'),
}

def pid(series, paper):
    mon, yr = series.split()
    return f'{yr}-{MON[mon]}-{paper}'

def papers_for(subj):
    """[id, series, paper name, qp, ms] for every non-secure paper, newest first."""
    out = {}
    for line in open(os.path.join(HERE, subj + '.txt')):
        f = line.rstrip('\n').split('|')
        if len(f) < 4: continue
        if f[2] in ('qp', 'ms'):  # series|paper|type|path
            k = pid(f[0], f[1]); out.setdefault(k, [k, f[0], 'Paper ' + f[1], '', ''])[3 if f[2] == 'qp' else 4] = f[3]
        else:  # series|paper|qp|ms
            k = pid(f[0], f[1]); out[k] = [k, f[0], 'Paper ' + f[1], f[2], f[3]]
    return sorted(out.values(), key=lambda p: (p[0][:7], p[2]), reverse=True)

def build(subj):
    valid = set(IDS[subj].split())
    qs = {}
    if subj == 'latin':
        papers, entries = latin()
    elif subj == 'english':
        papers, entries = papers_for(subj), english()
    elif subj == 'englang':
        papers, entries = papers_for(subj), englang()
    else:
        papers = papers_for(subj)
        entries = []
        split_cache = {}
        for line in open(os.path.join(HERE, subj + '-map.txt')):
            line = line.strip()
            if not line: continue
            m = re.match(r'(\d{4})-(\w+) Q(\d+): ([^#]+)(?:#m(\d+) p(\d+))?', line)
            yr, paper, q, tags, mk, pg = m.groups()
            key = f'{yr}-06-{paper}'
            if key not in split_cache:
                f = os.path.join(HERE, 'txt', f'{subj}-{yr}-{paper}.txt')
                sq = {x['q']: x for x in split(f)}
                lay = {} if not sq else qpages(os.path.join(HERE, 'pdf', f'{subj}-{yr}-{paper}.pdf'), max(sq), {k: v['p'] for k, v in sq.items()})
                for k in sq: sq[k]['p'] = lay.get(k, sq[k]['p'])
                split_cache[key] = sq
            info = split_cache[key].get(int(q))
            marks = int(mk) if mk else info['m']
            page = int(pg) if pg else info['p']
            entries.append((key, q, marks, page, tags.split()))
    pids = {p[0] for p in papers}
    for key, q, marks, page, tags in entries:
        assert key in pids, (subj, key)
        for t in tags:
            assert t in valid, (subj, key, q, t)
            qs.setdefault(PREFIX[subj] + t, []).append([key, q, marks, page])
    for v in qs.values(): v.sort(key=lambda e: (e[0][:7], e[0], int(re.match(r'\d+', e[1]).group())), reverse=False)
    for v in qs.values(): v.sort(key=lambda e: e[0][:7], reverse=True)  # newest series first, question order kept
    name, source = META[subj]
    data = {
        'part': 'gcse' if subj in ('latin', 'english', 'englang') else 'igcse',
        'name': name, 'source': source,
        'base': 'https://www.ocr.org.uk/Images/' if subj == 'latin' else 'https://qualifications.pearson.com/content/dam/pdf/',
        'papers': papers, 'qs': qs,
    }
    js = ('/* Past papers: links to the official question papers and mark schemes (they are not copied into the app),\n'
          '   and which past-paper questions go with each topic. */\n'
          'window.SUBJECT.pastPapers = ' + json.dumps(data, separators=(',', ':')) + ';\n')
    js = js.replace('],[', '],\n[')
    open(os.path.join(APP, subj, 'content', 'pastpapers.js'), 'w', encoding='utf-8', newline='\n').write(js)
    tagged = sum(len(v) for v in qs.values())
    print(subj, len(papers), 'papers,', len(entries), 'questions,', tagged, 'topic links,', len(qs), '/', len(valid), 'topics have questions;',
          'none:', sorted(valid - {k[len(PREFIX[subj]):] for k in qs}))

def english():
    """June papers: question, marks, PDF page, topics. Read from the question papers (Paper 1: unseen poem,
    Anthology, Things Fall Apart; Paper 2: An Inspector Calls, Macbeth). 2021 and 2022 had no Anthology section."""
    U, C = ['g-unseen'], ['g-compare']
    rows = {
     '2019-1': [(1, 20, 25, U), (2, 30, 26, C + ['g-poems-b']), (3, 30, 26, C + ['g-poems-b']),
                (12, 40, 29, ['g-tfa-themes', 'g-tfa-society']), (13, 40, 29, ['g-tfa-society', 'g-tfa-okonkwo'])],
     '2019-2': [(3, 30, 20, ['g-aic-family', 'g-aic-themes']), (4, 30, 20, ['g-aic-inspector', 'g-aic-themes']),
                (13, 30, 23, ['g-mac-themes']), (14, 30, 23, ['g-mac-macbeth', 'g-mac-context'])],
     '2021-1': [(1, 20, 21, U), (10, 40, 24, ['g-tfa-okonkwo']), (11, 40, 24, ['g-tfa-themes', 'g-tfa-plot'])],
     '2021-2': [(3, 30, 20, ['g-aic-family', 'g-aic-themes']), (4, 30, 20, ['g-aic-inspector']),
                (13, 30, 23, ['g-mac-themes']), (14, 30, 23, ['g-mac-macbeth', 'g-mac-plot'])],
     '2022-1': [(1, 20, 5, U), (10, 40, 8, ['g-tfa-okonkwo', 'g-tfa-society']), (11, 40, 8, ['g-tfa-society', 'g-tfa-themes'])],
     '2022-2': [(3, 30, 4, ['g-aic-inspector', 'g-aic-plot']), (4, 30, 4, ['g-aic-family', 'g-aic-inspector']),
                (13, 30, 7, ['g-mac-themes', 'g-mac-context']), (14, 30, 7, ['g-mac-macbeth', 'g-mac-lady', 'g-mac-themes'])],
     '2023-1': [(1, 20, 5, U), (2, 30, 6, C + ['g-poems-b']), (3, 30, 6, C + ['g-poems-a']),
                (12, 40, 9, ['g-tfa-society', 'g-tfa-okonkwo']), (13, 40, 9, ['g-tfa-themes', 'g-tfa-society'])],
     '2023-2': [(3, 30, 4, ['g-aic-inspector', 'g-aic-family']), (4, 30, 4, ['g-aic-themes', 'g-aic-family']),
                (13, 30, 7, ['g-mac-plot', 'g-mac-macbeth']), (14, 30, 7, ['g-mac-context', 'g-mac-themes'])],
     '2024-1': [(1, 20, 5, U), (2, 30, 6, C + ['g-poems-b', 'g-poems-c']), (3, 30, 6, C + ['g-poems-a']),
                (12, 40, 9, ['g-tfa-society']), (13, 40, 9, ['g-tfa-okonkwo', 'g-tfa-themes'])],
     '2024-2': [(3, 30, 4, ['g-aic-family', 'g-aic-themes']), (4, 30, 4, ['g-aic-family']),
                (13, 30, 7, ['g-mac-themes', 'g-mac-context']), (14, 30, 7, ['g-mac-context', 'g-mac-themes'])],
     '2025-1': [(1, 20, 5, U), (2, 30, 6, C + ['g-poems-b', 'g-poems-d']), (3, 30, 6, C + ['g-poems-b']),
                (12, 40, 9, ['g-tfa-themes', 'g-tfa-society']), (13, 40, 9, ['g-tfa-society', 'g-tfa-okonkwo'])],
     '2025-2': [(3, 30, 4, ['g-aic-themes', 'g-aic-family']), (4, 30, 4, ['g-aic-family']),
                (13, 30, 7, ['g-mac-macbeth']), (14, 30, 7, ['g-mac-themes', 'g-mac-macbeth'])],
    }
    out = []
    for k, qs in rows.items():
        yr, paper = k.split('-')
        out += [(f'{yr}-06-{paper}', str(q), m, p, t) for q, m, p, t in qs]
    return out

def englang():
    """Every series since June 2018. Pages come from englang-pages.json (question start pages read from the PDFs).
    Paper 1: Q1-3 on the unseen Text One, Q4 on the Anthology Text Two, Q5 compares them, Q6/7 transactional writing.
    Paper 2: Q1 the Anthology poem or story, Q2-4 imaginative writing (choose one)."""
    pages = json.load(open(os.path.join(HERE, 'englang-pages.json')))
    NF = {'hawk': 'g-nf-c', 'bhutan': 'g-nf-c', 'polo': 'g-nf-c', 'explorers': 'g-nf-b', '127': 'g-nf-b',
          'single': 'g-nf-a', 'dyslexic': 'g-nf-a', 'cinderella': 'g-nf-a'}
    P2 = {'hour': 'g-prose-a', 'necklace': 'g-prose-a', 'whistle': 'g-prose-b', 'cigarettes': 'g-prose-b', 'night': 'g-prose-b',
          'disabled': 'g-poems-a', 'outout': 'g-poems-a', 'sarajevo': 'g-poems-a', 'unknown': 'g-poems-b', 'rise': 'g-poems-b'}
    text1 = {'2018-06': 'hawk', '2019-06': 'explorers', '2020-01': '127', '2020-11': 'single', '2021-06': 'bhutan',
             '2021-11': 'explorers', '2022-01': 'dyslexic', '2022-06': 'cinderella', '2023-01': 'hawk', '2023-11': '127',
             '2024-06': 'polo', '2024-11': 'single', '2025-06': 'dyslexic', '2025-11': 'bhutan'}  # 2019-01 is a scan
    text2 = {'2018-06': 'hour', '2019-01': 'rise', '2019-06': 'whistle', '2020-01': 'sarajevo', '2020-11': 'cigarettes',
             '2021-06': 'night', '2021-11': 'rise', '2022-01': 'disabled', '2022-06': 'unknown', '2023-01': 'necklace',
             '2023-06': 'outout', '2023-11': 'hour', '2024-06': 'unknown', '2024-11': 'necklace', '2025-06': 'disabled',
             '2025-11': 'night'}
    out = []
    for p in papers_for('englang'):
        key, series = p[0], p[0][:7]
        pg = pages.get(key, [{}, {}])[0]
        page = lambda q: pg.get(str(q), 1)
        if key.endswith('-1'):
            nf = [NF[text1[series]]] if series in text1 else []
            out += [(key, '1–3', 11, page(1), ['g-p1-short']),
                    (key, '4', 12, page(4), ['g-p1-q4'] + nf),
                    (key, '5', 22, page(5), ['g-p1-q5'] + nf),
                    (key, '6 or 7', 45, page(6), ['g-trans-forms', 'g-trans-skills', 'g-spag'])]
        else:
            out += [(key, '1', 30, page(1), ['g-p2-reading', P2[text2[series]]]),
                    (key, '2, 3 or 4', 30, page(2), ['g-imaginative', 'g-spag'])]
    return out

def latin():
    sets = [  # id, series, qp, ms, translation q, last comprehension q, translation page
        ('753346', '753430', 'June 2025', 19, 10, 2025, ['g-result', 'g-adj']),
        ('727604', '727691', 'June 2024', 21, 12, 2024, ['g-purpose', 'g-adj']),
        ('704833', '704923', 'June 2023', 22, 10, 2023, ['g-result']),
        ('677909', '678006', 'June 2022', 20, 10, 2022, ['g-subj']),
        ('667644', '667652', 'November 2021', 21, 11, 2021, ['g-purpose']),
    ]
    papers, entries = [], []
    for qp, ms, series, tq, tpage, yr, extra in sets:
        key = pid(series, 'L')
        papers.append([key, series, 'Language (J282/01)', qp + '-question-paper-language.pdf', ms + '-mark-scheme-language.pdf'])
        shift = 1 if yr == 2024 else 0  # 2024 has nine passage-1 questions
        d, o1, o2 = 9 + shift, 10 + shift, 11 + shift
        entries += [
            (key, f'1–{8 + shift}', None, 2, ['g-exam']),
            (key, str(d), 4, 4, ['g-vocab']),
            (key, f'{o1} (choice A)', 10, 6, ['g-cases', 'g-subj', 'g-pronouns'] + [x for x in extra if x != 'g-subj'] + ['g-exam']),
            (key, f'{o2} (choice B)', 10, 7, ['g-exam', 'g-vocab']),
            (key, f'{o2 + 1}–{tq - 1}', None, 8, ['g-exam']),
            (key, str(tq), 50, tpage, ['g-exam']),
        ]
    return papers, entries

if __name__ == '__main__':
    for s in sys.argv[1:] or ['biology', 'chemistry', 'physics', 'maths', 'latin', 'english', 'englang']:
        build(s)
