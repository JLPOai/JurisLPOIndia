"""Static SEO audit of the prerendered site in dist/ (what crawlers see without JavaScript).

Usage:  python tools/audit.py [dist] > audit.json
Prints a JSON list, one entry per page, plus a site-level summary.
"""
import html, io, json, os, re, sys
from html.parser import HTMLParser
from collections import Counter, defaultdict

DIST = sys.argv[1] if len(sys.argv) > 1 else 'dist'
SITE = 'https://jurisconsultants.in'


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.h = []; self.imgs = []; self.links = []; self.text = []; self.stack = []
        self.cur_h = None; self.in_main = 0; self.skip = 0; self.ld = []; self.in_ld = False; self.meta = {}
        self.title = ''; self.in_title = False; self.canon = ''; self.lang = ''; self.a_text = None

    def handle_starttag(self, t, a):
        a = dict(a)
        if t == 'html': self.lang = a.get('lang', '')
        if t == 'title': self.in_title = True
        if t == 'meta':
            k = a.get('name') or a.get('property')
            if k: self.meta[k] = a.get('content', '')
        if t == 'link' and a.get('rel') == 'canonical': self.canon = a.get('href', '')
        if t == 'script' and a.get('type') == 'application/ld+json': self.in_ld = True; self.ld.append('')
        if t in ('script', 'style', 'svg', 'template'): self.skip += 1
        if t == 'main': self.in_main += 1
        if re.fullmatch(r'h[1-6]', t) and self.in_main: self.cur_h = [t, '']
        if t == 'img' and self.in_main: self.imgs.append(a)
        if t == 'a' and self.in_main:
            self.links.append([a.get('href', ''), '']); self.a_text = self.links[-1]

    def handle_endtag(self, t):
        if t == 'title': self.in_title = False
        if t == 'script': self.in_ld = False
        if t in ('script', 'style', 'svg', 'template'): self.skip = max(0, self.skip - 1)
        if t == 'main': self.in_main -= 1
        if self.cur_h and t == self.cur_h[0]:
            self.h.append((self.cur_h[0], ' '.join(self.cur_h[1].split()))); self.cur_h = None
        if t == 'a': self.a_text = None

    def handle_data(self, d):
        if self.in_title: self.title += d
        if self.in_ld: self.ld[-1] += d
        if self.skip: return
        if self.cur_h: self.cur_h[1] += d
        if self.a_text is not None: self.a_text[1] += d
        if self.in_main: self.text.append(d)


pages = []
for root, _, files in os.walk(DIST):
    if 'assets' in root.split(os.sep): continue
    for f in files:
        if f.endswith('.html'):
            fp = os.path.join(root, f)
            rel = os.path.relpath(fp, DIST).replace(os.sep, '/')
            url = '/' + (rel[:-len('index.html')] if rel.endswith('index.html') else rel)
            p = P(); p.feed(io.open(fp, encoding='utf-8').read())
            words = len(re.findall(r"[A-Za-z0-9₹%'’-]+", ' '.join(p.text)))
            types = []
            ld_err = []
            for blob in p.ld:
                try:
                    j = json.loads(blob)
                    g = j.get('@graph', [j]) if isinstance(j, dict) else j
                    for x in g:
                        t = x.get('@type'); types += t if isinstance(t, list) else [t]
                except Exception as e:
                    ld_err.append(str(e))
            lvl = [int(h[0][1]) for h in p.h]
            skips = [(lvl[i - 1], lvl[i]) for i in range(1, len(lvl)) if lvl[i] - lvl[i - 1] > 1]
            internal = [l for l in p.links if l[0].startswith('/') and not l[0].startswith('//')]
            pages.append(dict(
                url=url, title=html.unescape(p.title.strip()), tlen=len(p.title.strip()),
                desc=p.meta.get('description', ''), dlen=len(p.meta.get('description', '')),
                canonical=p.canon, robots=p.meta.get('robots', ''), og_image=p.meta.get('og:image', ''),
                h1=[h[1] for h in p.h if h[0] == 'h1'], h2=[h[1] for h in p.h if h[0] == 'h2'],
                heading_skips=skips, words=words,
                imgs=len(p.imgs), img_no_alt=[i.get('src', '') for i in p.imgs if 'alt' not in i],
                img_empty_alt=sum(1 for i in p.imgs if i.get('alt') == ''),
                img_no_dims=sum(1 for i in p.imgs if not (i.get('width') and i.get('height'))),
                img_lazy=sum(1 for i in p.imgs if i.get('loading') == 'lazy'),
                img_formats=dict(Counter((re.search(r'\.(\w+)(?:\?|$)', i.get('src', '')) or re.search(r'fm=(\w+)|auto=format', i.get('src', '')) or [None, 'unsplash-auto'])[1] or 'unsplash-auto' for i in p.imgs)),
                internal_links=sorted(set(l[0].split('#')[0].split('?')[0] for l in internal)),
                empty_anchor=[l[0] for l in p.links if not l[1].strip()],
                generic_anchor=[l for l in p.links if l[1].strip().lower() in ('read more', 'click here', 'learn more', 'here', 'more', 'view all')],
                ld_types=types, ld_errors=ld_err,
            ))

urls = {p['url'] for p in pages}
inbound = defaultdict(set)
for p in pages:
    for l in p['internal_links']:
        inbound[l].add(p['url'])
for p in pages:
    p['inbound'] = len(inbound.get(p['url'], set()) - {p['url']})
    p['broken_links'] = [l for l in p['internal_links'] if l not in urls and not os.path.splitext(l)[1]]
dupe_t = [t for t, c in Counter(p['title'] for p in pages).items() if c > 1]
dupe_d = [d for d, c in Counter(p['desc'] for p in pages).items() if c > 1]
dupe_h1 = [h for h, c in Counter(x for p in pages for x in p['h1']).items() if c > 1]
print(json.dumps(dict(pages=sorted(pages, key=lambda x: x['url']), dupe_titles=dupe_t, dupe_descs=dupe_d, dupe_h1=dupe_h1), ensure_ascii=False, indent=1))
