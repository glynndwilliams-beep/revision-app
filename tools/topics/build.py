"""Makes shared/topics.js, the list of every topic that the revision timetable uses.
Run it from the Revision folder after adding, renaming or removing topics:
    python tools/topics/build.py
It opens the subject files in Microsoft Edge (hidden) and writes the list. Then change VERSION in sw.js."""
import base64, functools, http.server, json, os, re, subprocess, sys, tempfile, threading

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
EDGE = next((p for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
                         r'C:\Program Files\Microsoft\Edge\Application\msedge.exe') if os.path.exists(p)), None)
if not EDGE:
    sys.exit('Microsoft Edge was not found.')


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    page = subprocess.run([EDGE, '--headless', '--disable-gpu', '--no-first-run', '--user-data-dir=' + tmp,
                           '--virtual-time-budget=30000', '--dump-dom',
                           f'http://127.0.0.1:{srv.server_port}/tools/topics/collect.html'],
                          capture_output=True, timeout=90).stdout.decode('utf-8', 'replace')
srv.shutdown()
m = re.search(r'TOPICS([A-Za-z0-9+/=]+)END', page)
if not m:
    sys.exit('Could not read the topics: ' + page[-300:])
subs = json.loads(base64.b64decode(m.group(1)))
j = functools.partial(json.dumps, ensure_ascii=False)
out = ['/* Every topic in the app, for the revision timetable. Made by tools/topics/build.py – do not edit by hand.',
       '   A topic is [id, title, icon, size (how much there is to do), 1 if it has a Make notes tab]. */', 'window.TOPICS = [']
for s in subs:
    out.append(f"  {{ id: {j(s['id'])}, title: {j(s['title'])}, icon: {j(s['icon'])}, parts: [")
    for p in s['parts']:
        out.append(f"    {{ id: {j(p['id'])}, title: {j(p['title'])}, topics: [")
        out += ['      ' + j(t) + ',' for t in p['topics']]
        out.append('    ] },')
    out.append('  ] },')
out.append('];\n')
with open(os.path.join(ROOT, 'shared', 'topics.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write('\n'.join(out))
for s in subs:
    print(s['id'], [(p['title'], len(p['topics']), sum(t[4] for t in p['topics'])) for p in s['parts']])
