"""Prerender the single-file site into one static HTML file per URL.

Usage (from the project folder):
    python tools/build.py                 # builds index.html into dist/
    python tools/build.py index-2.html    # builds another design variant

Every URL in support/sitemap.xml becomes dist/<path>/index.html, with its own
<title>, meta description, canonical, Open Graph tags, JSON-LD and the page
content already in the HTML, so search engines and AI crawlers can read each
page without running JavaScript. The page script still runs in the browser and
takes over navigation (real paths, no #).

Needs Google Chrome (headless). No other dependencies.
"""
import html, io, json, os, re, shutil, subprocess, sys, tempfile, threading, time, urllib.parse
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
OUT = os.path.join(ROOT, sys.argv[2] if len(sys.argv) > 2 else 'dist')
SITE = 'https://jurisconsultants.in'
# Optional 3rd argument: the domain that actually serves the files (e.g. https://jurislpoindia.vercel.app).
# Link previews (WhatsApp, Teams, LinkedIn) load og:image from it. Leave it out for the live jurisconsultants.in build.
IMG_BASE = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else SITE
PORT = 8765
CHROME = next((p for p in [
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'] if os.path.exists(p)), None)
NOT_FOUND = '/this-page-does-not-exist/'

# Runs in each page: as soon as the page script has rendered, send the result to this build server.
CAPTURE = """<script>
(function wait(){
  if(!window.__v){setTimeout(wait,50);return;}
  var q=function(s){var e=document.querySelector(s);return e?(e.getAttribute('content')||e.getAttribute('href')||''):'';};
  var ld=document.getElementById('ld-dyn');
  fetch('/__capture',{method:'POST',headers:{'X-Page':'__PAGE__'},body:JSON.stringify({html:window.__v.html||'',title:document.title,desc:q('meta[name="description"]'),kw:q('meta[name="keywords"]'),
    canonical:q('link[rel="canonical"]'),ld:ld?ld.textContent:'',path:location.pathname})}).then(function(){parent.postMessage('captured','*');});
})();
</script>"""
# The one page Chrome opens: it loads every site page in a frame, four at a time.
RUNNER = """<!DOCTYPE html><script>
var todo=__PATHS__;
function next(f){if(!todo.length){f.remove();return;}f.src=todo.shift();}
addEventListener('message',function(e){if(e.data!=='captured')return;[].forEach.call(document.querySelectorAll('iframe'),function(f){if(f.contentWindow===e.source)next(f);});});
addEventListener('load',function(){for(var i=0;i<4;i++){var f=document.createElement('iframe');f.width=1366;f.height=900;document.body.appendChild(f);next(f);}});
</script><body>"""
CAPTURED = {}  # path -> data


def absolute_assets(s):
    """Asset paths must not depend on the page's folder depth."""
    s = re.sub(r'''(?<=["'(])(assets/)''', r'/\1', s)
    s = s.replace('href="favicon.ico"', 'href="/favicon.ico"').replace('href="site.webmanifest"', 'href="/site.webmanifest"')
    return s


def event_media():
    """Photos and videos for the Events page: {folder: [files]} from assets/events/."""
    base = os.path.join(ROOT, 'assets', 'events')
    out = {}
    for d in sorted(os.listdir(base)) if os.path.isdir(base) else []:
        if os.path.isdir(os.path.join(base, d)):
            files = sorted(f for f in os.listdir(os.path.join(base, d)) if re.search(r'\.(jpe?g|png|webp|avif|gif|mp4|webm|mov)$', f, re.I))
            if files:
                out[d] = files
    return out


def template():
    s = io.open(os.path.join(ROOT, SRC), encoding='utf-8').read()
    s = absolute_assets(s)
    s = s.replace('/*EVENT_MEDIA*/{}/*END*/', json.dumps(event_media(), ensure_ascii=False).replace('</', '<\\/'), 1)
    s = re.sub(r'<noscript><div style="max-width:860px.*?</noscript>\n?', '', s, flags=re.S)  # prerendered pages make it redundant
    return s


TEMPLATE = template()


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass

    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if not os.path.splitext(path)[1]:
            body = (RUNNER.replace('__PATHS__', json.dumps(PAGES)) if path == '/__all' else TEMPLATE.replace('</body>', CAPTURE.replace('__PAGE__', path) + '</body>', 1)).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get('Content-Length', 0)))
        CAPTURED.setdefault(self.headers.get('X-Page'), json.loads(body))
        self.send_response(204)
        self.end_headers()


PAGES = []


def capture_all(paths):
    """Render every page in one headless Chrome. Returns the captured data in the same order."""
    PAGES[:] = paths
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as prof:
        chrome = subprocess.Popen([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', '--blink-settings=imagesEnabled=false', '--window-size=1366,900',
                                   '--user-data-dir=' + prof, '--remote-debugging-port=0', 'http://127.0.0.1:%d/__all' % PORT],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            seen, last = 0, time.time()
            while len(CAPTURED) < len(paths):
                time.sleep(.1)
                if len(CAPTURED) > seen:
                    seen, last = len(CAPTURED), time.time()
                elif time.time() - last > 60:
                    raise RuntimeError('no capture for ' + ', '.join(p for p in paths if p not in CAPTURED))
        finally:
            chrome.kill()  # its helper processes exit with it
            chrome.wait()
    return [CAPTURED[p] for p in paths]


def attr(v):
    return html.escape(v, quote=True)


def to_path(h):
    """Same rule as toPath() in the page script: #/a/b?x=1 -> /a/b/?x=1"""
    h = h[1:] if h.startswith('#') else h
    q = ''
    if '?' in h:
        h, q = h.split('?', 1); q = '?' + q
    h = h.strip('/')
    return '/' + (h + '/' if h else '') + q


ASSETS = {}


def shared(kind, body):
    """Write a CSS/JS block once to assets/build/ under a content hash, so every page reuses the cached file."""
    import hashlib
    name = 'assets/build/%s.%s' % (hashlib.sha1(body.encode('utf-8')).hexdigest()[:10], kind)
    ASSETS[name] = body
    return '/' + name


def finish(s):
    out = []
    pos = 0
    for m in re.finditer(r'<(script|style)\b([^>]*)>(.*?)</\1>', s, flags=re.S):
        pre = s[pos:m.start()]
        out.append(re.sub(r'href="(#/[^"]*)"', lambda x: 'href="%s"' % to_path(html.unescape(x.group(1))), pre))
        tag, attrs, body = m.group(1), m.group(2), m.group(3)
        if tag == 'style' and len(body) > 2000:
            out.append('<link rel="stylesheet" href="%s">' % shared('css', body))
        elif tag == 'script' and 'src=' not in attrs and 'ld+json' not in attrs and len(body) > 2000:
            out.append('<script src="%s"></script>' % shared('js', body))
        else:
            out.append(m.group(0))
        pos = m.end()
    out.append(re.sub(r'href="(#/[^"]*)"', lambda x: 'href="%s"' % to_path(html.unescape(x.group(1))), s[pos:]))
    return ''.join(out)


def page(d, noindex=False):
    s = TEMPLATE
    s = re.sub(r'<title>.*?</title>', '<title>' + html.escape(d['title'], quote=False) + '</title>', s, count=1, flags=re.S)
    s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + attr(d['desc']), s, count=1)
    s = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m.group(1) + attr(d['canonical']), s, count=1)
    s = re.sub(r'(<meta name="keywords" content=")[^"]*', lambda m: m.group(1) + attr(d.get('kw', '')), s, count=1)
    s = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")' + re.escape(SITE), lambda m: m.group(1) + IMG_BASE, s)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + attr(d['title']), s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + attr(d['desc']), s, count=1)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + attr(d['canonical']), s, count=1)
    extra = '<meta name="twitter:title" content="%s">\n<meta name="twitter:description" content="%s">\n' % (attr(d['title']), attr(d['desc']))
    if d['ld']:
        extra += '<script type="application/ld+json" id="ld-dyn">' + d['ld'].replace('</', '<\\/') + '</script>\n'
    if noindex:
        s = s.replace('<meta name="robots" content="index, follow, max-image-preview:large">', '<meta name="robots" content="noindex">')
        s = re.sub(r'<link rel="canonical"[^>]*>\n?', '', s, count=1)
        s = re.sub(r'<meta property="og:url"[^>]*>\n?', '', s, count=1)
    s = s.replace('</head>', extra + '</head>', 1)
    s = s.replace('<main id="app" tabindex="-1"></main>', '<main id="app" tabindex="-1">' + d['html'] + '</main>', 1)
    return finish(s)


def main():
    if not CHROME:
        sys.exit('Google Chrome not found')
    urls = re.findall(r'<loc>([^<]+)</loc>', io.open(os.path.join(ROOT, 'support', 'sitemap.xml'), encoding='utf-8').read())
    paths = [u.replace(SITE, '') or '/' for u in urls]
    srv = ThreadingHTTPServer(('127.0.0.1', PORT), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    os.makedirs(OUT, exist_ok=True)
    report = []
    try:
        captured = capture_all(paths + [NOT_FOUND])
        for root, _, files in os.walk(OUT):  # only now that every page is captured; folders stay (this drive refuses folder deletes)
            for f in files:
                os.remove(os.path.join(root, f))
        for p, d in zip(paths, captured):
            if d['path'] != p:
                raise RuntimeError('%s redirected to %s: fix the sitemap' % (p, d['path']))
            if d['canonical'] != SITE + p:
                raise RuntimeError('%s has canonical %s' % (p, d['canonical']))
            dest = os.path.join(OUT, p.strip('/'), 'index.html')
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            io.open(dest, 'w', encoding='utf-8').write(page(d))
            report.append((p, d['title'], d['desc']))
            print('ok ', p)
        d = captured[-1]
        d['canonical'] = SITE + '/'
        io.open(os.path.join(OUT, '404.html'), 'w', encoding='utf-8').write(page(d, noindex=True))
        print('ok  404.html')
    finally:
        srv.shutdown()
    shutil.copytree(os.path.join(ROOT, 'assets'), os.path.join(OUT, 'assets'), dirs_exist_ok=True)
    for name, body in ASSETS.items():
        dest = os.path.join(OUT, name)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        io.open(dest, 'w', encoding='utf-8').write(body)
    # plain-text page index for AI answer engines (llmstxt.org)
    lines = ['# Juris Consultants', '', '> Corporate law, tax, IPR and compliance firm in New Delhi, India, with offices in Noida, Pune, Singapore, Houston, New York and Dublin.', '', '## Pages', '']
    lines += ['- [%s](%s%s): %s' % (t.split(' | ')[0], SITE, p, desc) for p, t, desc in report]
    io.open(os.path.join(OUT, 'llms.txt'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    for f in ['favicon.ico', 'site.webmanifest']:
        shutil.copy(os.path.join(ROOT, f), OUT)
    for f in ['robots.txt', 'sitemap.xml']:
        shutil.copy(os.path.join(ROOT, 'support', f), OUT)
    print('\n%d pages written to %s' % (len(report), OUT))


if __name__ == '__main__':
    main()
