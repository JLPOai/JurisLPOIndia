"""Builds the SEO audit report from tools/audit.py output.
Usage: python tools/audit.py dist > audit.json ; python tools/report.py audit.json reference/seo-audit"""
import csv, html, io, json, os, sys

d = json.load(io.open(sys.argv[1], encoding='utf-8'))
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
SITE = 'https://jurisconsultants.in'
E = html.escape


def ptype(u):
    if u == '/': return 'Home'
    if u.startswith('/practice-areas/') and u != '/practice-areas/': return 'Practice area'
    if u.startswith('/services/') and u != '/services/': return 'Service'
    if u in ('/privacy-policy/', '/cancellation-policy/'): return 'Legal'
    if u == '/404.html': return 'Error'
    return 'Hub / info'


SPECIFIC = {
    '/': [('Critical', '24 "Sample" testimonials and chat reviews are on the page.', 'Replace with genuine reviews that clients have consented to publish, or remove the section before launch. Keep the reviews out of the schema.', 'Open')],
    '/reviews/': [('Critical', '22 items are labelled "Sample" (testimonials and WhatsApp/Instagram-style chats).', 'Publish only genuine, consented reviews, quoted exactly. Never add Review or AggregateRating schema for them. Until then, remove the page from the menu and sitemap, or label it clearly.', 'Open')],
    '/privacy-policy/': [('Critical', 'Placeholder outline only (88 words, contains "Mockup note").', "Publish the firm's approved privacy notice. Cover the DPDP Act 2023: purpose, retention, the rights of the person whose data it is, grievance contact, and the contact-form data.", 'Open')],
    '/cancellation-policy/': [('Critical', 'Placeholder outline only (79 words, contains "Mockup note").', 'Publish the approved cancellation and refund terms.', 'Open')],
    '/insights/': [('High', 'Thin page: "Coming soon" (41 words) is in the sitemap and menu.', 'Publish at least 3 articles (with BlogPosting schema, author, date and sources), or add noindex and remove it from the sitemap until then.', 'Open')],
    '/about/': [('Medium', 'The H2 "Five offices, one standard" conflicts with "6 offices" elsewhere. New York has no address yet.', 'Align the number once the New York address is confirmed. This is a factual heading, so the firm should decide.', 'Open')],
    '/team/': [('Low', '39 social icons point to the firm LinkedIn page or to x.com (home page), not to personal profiles.', 'Add real profile URLs in SOCIAL_LINKS, or hide the X icon. Links to x.com with no profile add no value.', 'Open'),
               ('Medium', 'Added Person schema (ItemList) and BreadcrumbList.', '', 'Fixed')],
    '/glossary/': [('Medium', 'The schema URL pointed to /resources/glossary/, which does not exist.', 'Changed to /glossary/.', 'Fixed')],
    '/404.html': [('Low', 'The 404 page had a canonical tag pointing to the home page.', 'The 404 page is now noindex and has no canonical. After launch, check that the server returns status 404.', 'Fixed')],
}
FIXED_META = {'/': 'Title 73 to 62 characters', '/glossary/': 'Title 73 to 62', '/practice-areas/': 'Title 72 to 55, description 165 to 144',
              '/practice-areas/india-business-setup/': 'Title 72 to 57', '/about/': 'Description 178 to 151', '/india-entry/': 'Description 179 to 148',
              '/services/': 'Description 178 to 150', '/faq/': 'Description 161 to 150', '/team/': 'Description 161 to 150',
              '/privacy-policy/': 'Description 52 to 150', '/cancellation-policy/': 'Description 68 to 127'}

rows = []
for p in d['pages']:
    u = p['url']
    issues = []
    if u in FIXED_META:
        issues.append(('Medium', 'Meta length out of range', FIXED_META[u], 'Fixed'))
    if p['tlen'] > 60 and u != '/404.html':
        issues.append(('Low', 'Title is %d characters. Google cuts around 60, so the "| Juris Consultants" suffix may not show.' % p['tlen'], 'Acceptable: the keyword comes first. Optional: drop the suffix or shorten it.', 'Open'))
    if p['heading_skips']:
        issues.append(('Medium', 'Heading levels skip: %s' % ', '.join('h%d→h%d' % tuple(s) for s in p['heading_skips']), 'Card and form titles use <h4> directly under an <h2>. Change them to <h3> and update the CSS selectors (.th-card h4, .ct-* h4, etc.).', 'Open'))
    if p['words'] < 300 and ptype(u) not in ('Error',) and u not in SPECIFIC:
        issues.append(('High', 'Thin content (%d words)' % p['words'], 'Expand with useful, specific content.', 'Open'))
    issues += SPECIFIC.get(u, [])
    pr = min([i[0] for i in issues if i[3] == 'Open'] or ['—'], key=lambda x: ['Critical', 'High', 'Medium', 'Low', '—'].index(x))
    rows.append(dict(url=SITE + u if u != '/404.html' else '(404 page)', type=ptype(u), title=p['title'], tlen=p['tlen'], desc=p['desc'], dlen=p['dlen'],
                     h1=' | '.join(p['h1']), canonical=p['canonical'] or '(none)', robots=p['robots'], schema=', '.join(sorted(set(map(str, p['ld_types'])))),
                     words=p['words'], links_out=len(p['internal_links']), links_in=p['inbound'], imgs=p['imgs'], img_missing_alt=len(p['img_no_alt']),
                     img_decorative=p['img_empty_alt'], priority=pr, issues=issues))

with io.open(os.path.join(OUT, 'page-wise-seo-sheet.csv'), 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['URL', 'Page type', 'Meta title', 'Title chars', 'Meta description', 'Desc chars', 'H1', 'Canonical', 'Robots', 'Schema types', 'Words (main)',
                'Internal links out (main)', 'Internal links in (main)', 'Images', 'Images missing alt', 'Decorative (alt="")', 'Top open priority', 'Issues / actions (priority · status)'])
    for r in rows:
        w.writerow([r['url'], r['type'], r['title'], r['tlen'], r['desc'], r['dlen'], r['h1'], r['canonical'], r['robots'], r['schema'], r['words'], r['links_out'], r['links_in'],
                    r['imgs'], r['img_missing_alt'], r['img_decorative'], r['priority'],
                    '\n'.join('[%s · %s] %s %s' % (i[0], i[3], i[1], ('→ ' + i[2]) if i[2] else '') for i in r['issues'])])

# ---------- HTML report ----------
F = []  # site-level findings: id, priority, status, area, issue, why, fix, verified
def f(*a): F.append(a)
f('C1', 'Critical', 'Fixed', 'Crawlability / URLs', 'Every page lived behind a #/ hash in one HTML file. Search engines treat everything after # as the same URL, so only the home page was indexable. The other 43 pages were invisible.', 'Without unique crawlable URLs, the practice-area and service pages cannot rank or be cited by AI answers.',
  'The router now uses real paths over http(s) (/practice-areas/taxation/) and keeps #/ for local file previews. tools/build.py prerenders all 44 sitemap URLs to dist/<path>/index.html. Each has its own title, description, canonical, Open Graph tags, JSON-LD and full page content in the HTML. Old #/ links are converted to paths client-side.', 'Verified: 44 pages built. No duplicate titles, descriptions or H1s. Canonical = URL on every page. 0 broken internal links. 0 JS errors on 12 pages tested over a static server.')
f('C2', 'Critical', 'Open', 'Indexability', 'vercel.json sends "X-Robots-Tag: noindex, nofollow" on every URL.', 'If this header goes live on jurisconsultants.in, Google drops every page. It is correct for a staging copy, and only for staging.',
  'Keep it on staging. At launch, replace vercel.json with tools/vercel.production.json, which has no noindex header and adds 301 redirects and caching. Check the live headers with: curl -I https://jurisconsultants.in/', 'Verified in vercel.json')
f('C3', 'Critical', 'Open', 'Deployment', 'The current deployment serves the raw index.html from the repo root, not the prerendered dist/.', 'Until dist/ is deployed, fix C1 is not live.', 'Run python tools/build.py (needs Chrome) and deploy dist/. vercel.production.json sets "outputDirectory": "dist". Commit dist/ or build in CI.', 'Verified from repo layout')
f('C4', 'Critical', 'Open', 'Trust / E-E-A-T / legal', 'Sample testimonials and chat reviews: 24 labelled items on home, 22 on /reviews/.', "Placeholder reviews on a live law-firm site breach India's fake-review guidelines and the Bar Council advertising rules, and they damage trust signals.", 'Replace with genuine, consented reviews, or remove the sections and drop /reviews/ from the menu and sitemap. Never mark them up as Review or AggregateRating.', 'Verified: "Sample" labels counted in the built HTML. No review schema present.')
f('C5', 'Critical', 'Open', 'Trust / compliance', 'The privacy policy and cancellation policy are placeholder outlines ("Mockup note").', 'They are required trust pages, and the contact form collects personal data, so the DPDP Act 2023 applies.', "Publish the firm's approved text.", 'Verified in the built HTML')
f('H1', 'High', 'Fixed', 'Core Web Vitals (LCP)', 'A full-screen preloader stayed up until window load (every image) plus 1.3 s, for up to 4 s.', 'The main content could not paint under the overlay. That pushes LCP to several seconds on mobile.', 'The loader now hides 350 ms after the first render.', 'Verified in code. Field LCP needs testing after deploy.')
f('H2', 'High', 'Fixed (in draft config)', 'Redirects', 'Legacy slugs (/services/gst-registration-returns/ and 48 others) only redirect in JavaScript. A static host returns 404 first.', 'Crawlers need server-side 301s to pass signals to the new URLs.', 'tools/vercel.production.json contains 49 permanent redirects generated from PA_URL and SV_URL, plus /about-us/, /contact-us/ and /resources/glossary/. Also export the old live site\'s indexed URLs from Search Console and add any that are missing.', 'Verified client-side. Server 301s need testing after deploy.')
f('H3', 'High', 'Fixed', 'Page weight', 'Every page carried the whole site inline: 1.14 MB home, 644 KB per service page.', 'Slow download and parse on mobile. Hurts LCP and INP.', 'The build moves CSS and JS into shared, hashed files (/assets/build/*, cached for a year). The dot-map path is about 50% smaller. A service page is now 47 KB of HTML and home is 449 KB.', 'Verified file sizes')
f('H4', 'High', 'Fixed', 'robots.txt / sitemap', 'robots.txt and sitemap.xml lived in /support/, so /robots.txt returned 404.', 'Crawlers only read /robots.txt at the root.', 'The build copies both to the dist/ root. The sitemap lists the 44 canonical URLs and matches the built pages.', 'Verified')
f('H5', 'High', 'Open', 'Content', '/insights/ is a "Coming soon" page (41 words), linked from the menu and listed in the sitemap.', 'Thin content, and no blog means no topical depth or freshness signals.', 'Publish articles, or noindex the page and remove it from the sitemap until there are some (see the AI section).', 'Verified')
f('H6', 'High', 'Fixed', 'Social metadata', 'No og:image or twitter:image on any page.', 'Shares on LinkedIn, WhatsApp and X showed no preview.', 'Added a site-wide og:image (hero-justice-wide.jpg, 1672×941) with width, height and alt, plus twitter:image. Optional: per-page images.', 'Verified')
f('M1', 'Medium', 'Fixed', 'Meta tags', '4 titles were over 70 characters, 6 descriptions over 160 and 2 under 120.', 'Truncated or weak snippets.', 'Rewritten. See the page-wise sheet. The remaining titles of 63–69 characters only lose the brand suffix.', 'Verified')
f('M2', 'Medium', 'Fixed', 'Schema', 'The glossary BreadcrumbList and DefinedTermSet used the URL /resources/glossary/.', 'Schema pointed at a URL that does not exist.', 'Now /glossary/.', 'Verified')
f('M3', 'Medium', 'Fixed', 'Schema', 'No BreadcrumbList on About, Contact, Team, Insights, Privacy or Refund. No Person markup for the team.', 'Breadcrumb rich results and entity understanding.', 'Added BreadcrumbList to those pages, and an ItemList of Person (name, jobTitle, worksFor, image) on /team/.', 'Verified')
f('M4', 'Medium', 'Open', 'Headings / accessibility', 'Heading levels skip (h2→h4) on 39 pages, and h1→h3 on /about/ and /faq/.', 'Screen-reader navigation and a clean outline. Small SEO impact.', 'Change card and form titles from h4 to h3 and update the CSS selectors.', 'Verified per page')
f('M5', 'Medium', 'Needs testing', 'CLS / images', 'Almost no <img> has width and height attributes. Many sit in aspect-ratio boxes.', 'Possible layout shift.', 'Run PageSpeed Insights on the deployed URL. Add width and height where CLS above 0.1 is reported.', 'Attributes verified missing. Impact not measured.')
f('M6', 'Medium', 'Open', 'Images', 'Most photos are hot-linked from images.unsplash.com.', 'Third-party DNS and TLS cost, no control over caching or file names, and weaker image-search relevance.', 'Self-host the key images as WebP or AVIF with descriptive file names (e.g. gst-registration-delhi.webp), starting with images above the fold.', 'Verified')
f('M7', 'Medium', 'Open', 'Accuracy / E-E-A-T', 'Legal and tax facts in 215 FAQs and on the service pages were drafted for the mockup.', 'Wrong statutory facts on a law-firm site are a YMYL trust risk.', 'Have a partner review each page. Add "Reviewed by <name>, <qualification> · <date>" and reviewedBy schema.', 'Needs review by the firm')
f('M8', 'Info', 'Info', 'Schema', 'FAQPage schema is present on 33 pages.', 'Since 2023 Google shows FAQ rich results only for government and health sites. The markup still helps parsers.', 'Keep it. The schema is generated from the same arrays as the visible FAQs, so they always match.', 'Verified')
f('L1', 'Low', 'Fixed', 'AI search', 'No llms.txt.', 'Gives answer engines a clean index of the pages.', 'The build writes /llms.txt (title, URL and summary for each page).', 'Verified')
f('L2', 'Low', 'Fixed', 'Branding', 'Favicon was the bare SVG mark only.', '', 'Added favicon.ico (16/32/48), SVG, a 32 px PNG, a 180 px apple-touch icon and a web manifest with 192 and 512 px icons.', 'Verified')
f('L3', 'Low', 'Open', 'Links', 'Team social icons link to the company page or to the x.com home page.', 'Empty-value outbound links.', 'Use real profiles, or remove them.', 'Verified')

TEST = ['Core Web Vitals field data (LCP, INP, CLS): PageSpeed Insights and Search Console after deploy. Lab tools were not available here.',
        'Rich Results Test on one URL of each template (home, practice area, service, team, glossary).',
        'Live HTTP: status codes of the 49 redirects, 404 status of 404.html, HTTPS, and www-to-apex redirect (canonical uses https://jurisconsultants.in/).',
        "The old live site's URL inventory, to find legacy URLs not yet covered by the redirects.",
        'A real-device mobile check below 500 px. Headless Chrome could only go down to 512 px wide, where there was no horizontal overflow on 12 pages.',
        'Search Console: submit the sitemap, run URL Inspection on 5 key pages, and watch Coverage for two weeks.']

DEV = [('Before launch', ['Replace sample reviews and chats with genuine ones, or remove them (C4).', 'Publish the privacy and refund policies (C5).',
                          'Decide on /insights/: publish articles, or noindex it and drop it from the sitemap (H5).', 'Have the firm review the FAQ and page facts (M7). Confirm the New York address and office count (About H2).',
                          'Fix the h4→h3 heading levels (M4).', 'Self-host above-the-fold images as WebP (M6).']),
       ('Build', ['python tools/build.py   # needs Google Chrome; writes dist/ (production design = index.html)',
                  'python tools/audit.py dist > audit.json   # optional re-audit; aim for 0 duplicates and 0 broken links',
                  'Each time content changes in index.html: rebuild, and add any new URL to support/sitemap.xml first (the build checks that every sitemap URL renders with a matching canonical).']),
       ('Deploy (launch day)', ['Copy tools/vercel.production.json over vercel.json (removes noindex; adds outputDirectory dist, cleanUrls, trailingSlash, 49 redirects, caching and security headers).',
                                'Set jurisconsultants.in as the primary domain in Vercel and redirect www to the apex domain.', 'Deploy.']),
       ('After deploy', ['curl -I https://jurisconsultants.in/ : 200, no X-Robots-Tag.', 'curl -I https://jurisconsultants.in/services/gst-registration-returns/ : 308/301 to /services/gst-registration/.',
                         'curl -I https://jurisconsultants.in/nope/ : 404.', 'View source of a service page: content present without JS.', 'Search Console: submit /sitemap.xml and request indexing for home, practice areas and services.',
                         'PageSpeed Insights (mobile) for home, one practice area and one service: LCP < 2.5 s, INP < 200 ms, CLS < 0.1.', 'Rich Results Test: Breadcrumb, Service, Organization (LegalService).', 'Re-check in 2 and 4 weeks: Coverage, Core Web Vitals, queries per page.'])]

AI = [('Done', ['All 44 pages serve full text in the HTML, readable by GPTBot, ClaudeBot, PerplexityBot and Google-Extended without running JavaScript.',
                'robots.txt allows all crawlers. /llms.txt lists every page with a one-line summary.',
                'A consistent entity: LegalService schema with @id, legal name, address, phone, email, sameAs (LinkedIn, Facebook, Instagram), office locations, knowsAbout, and Person founders. Team Person list added.',
                'Question-and-answer blocks on every practice and service page, with matching FAQPage schema.']),
      ('Recommended', ['Author and reviewer lines on each service page: "Reviewed by <partner name>, <qualification> · <date>". Add reviewedBy and dateModified in the schema.',
                       'Cite primary sources inside answers (Companies Act 2013 sections, CGST Act, Income-tax Act, FEMA rules) and link to indiacode.nic.in, cbic-gst.gov.in, incometaxindia.gov.in and mca.gov.in. AI answers prefer content they can verify.',
                       'Start /insights/ with dated, specific guides (e.g. "GST registration for a US company\'s Indian subsidiary", "ROC annual filing calendar"), each with BlogPosting schema, an author, a date and sources.',
                       'Add short, quotable fact boxes (fees, timelines, forms, thresholds), but only figures the firm verifies.',
                       'Keep the address, phone and office names (NAP) identical on Google Business Profile, LinkedIn and directories.',
                       'Decide on AI crawler policy: the current robots.txt allows all. To opt out of AI training but keep search, disallow Google-Extended and GPTBot.'])]

pc = {k: sum(1 for x in F if x[1] == k and x[2] != 'Fixed') for k in ('Critical', 'High', 'Medium', 'Low')}
fixed = sum(1 for x in F if x[2].startswith('Fixed'))
col = {'Critical': '#B42318', 'High': '#C4320A', 'Medium': '#B54708', 'Low': '#475467', 'Info': '#475467'}
o = []
o.append('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SEO &amp; AI-search audit · Juris Consultants · 23 Dec 2026</title><style>'
         'body{font:15px/1.55 system-ui,Segoe UI,sans-serif;color:#1d2939;margin:0;background:#f8f9fb}main{max-width:1180px;margin:0 auto;padding:32px 22px 80px}'
         'h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:34px 0 10px;border-bottom:2px solid #e4e7ec;padding-bottom:6px}h3{font-size:15px;margin:18px 0 6px}'
         '.sub{color:#667085;margin:0 0 18px}.k{display:flex;gap:12px;flex-wrap:wrap;margin:14px 0}.k div{background:#fff;border:1px solid #e4e7ec;border-radius:10px;padding:10px 14px;min-width:120px}.k b{display:block;font-size:22px}'
         'table{border-collapse:collapse;width:100%;background:#fff;font-size:13px}th,td{border:1px solid #e4e7ec;padding:7px 8px;vertical-align:top;text-align:left}th{background:#f2f4f7;position:sticky;top:0}'
         '.p{font-weight:700}.st{font-size:12px;padding:1px 7px;border-radius:99px;background:#eef4ff;color:#3538cd;white-space:nowrap}.st.Fixed{background:#ecfdf3;color:#067647}.st.Open{background:#fef3f2;color:#b42318}'
         'code{background:#f2f4f7;padding:1px 5px;border-radius:4px;font-size:12.5px}ul{margin:6px 0 0 18px;padding:0}li{margin:3px 0}.wrap{overflow:auto;max-height:80vh;border:1px solid #e4e7ec}</style></head><body><main>')
o.append('<h1>SEO &amp; AI-search audit: jurisconsultants.in (new site build)</h1><p class="sub">23 December 2026 · Every URL in the sitemap was checked individually: 44 pages plus the 404 page. Source: prerendered build of index.html (navy/gold design). '
         'An issue is marked <b>Verified</b> only when it was measured in the built files or code. Anything that needs a live server or field data is listed under "Needs testing".</p>')
o.append('<div class="k"><div><b>44</b>indexable URLs (was 1)</div><div><b>%d</b>findings fixed</div><div><b style="color:#B42318">%d</b>Critical open</div><div><b style="color:#C4320A">%d</b>High open</div><div><b>%d</b>Medium open</div><div><b>0</b>duplicate titles / descriptions / H1s</div><div><b>0</b>broken internal links</div></div>' % (fixed, pc['Critical'], pc['High'], pc['Medium']))
o.append('<h2>1. Technical SEO report</h2><table><tr><th>#</th><th>Priority</th><th>Status</th><th>Area</th><th>Issue</th><th>Why it matters</th><th>Fix / developer instructions</th><th>Evidence</th></tr>')
for x in F:
    o.append('<tr><td>%s</td><td class="p" style="color:%s">%s</td><td><span class="st %s">%s</span></td><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>' % (x[0], col.get(x[1], '#000'), x[1], x[2].split(' ')[0], E(x[2]), E(x[3]), E(x[4]), E(x[5]), E(x[6]), E(x[7])))
o.append('</table><h3>Needs testing on the live site (not verifiable offline)</h3><ul>' + ''.join('<li>%s</li>' % E(t) for t in TEST) + '</ul>')
o.append('<h2>2. AI SEO (AI Overviews, AI Mode, ChatGPT, Perplexity)</h2>')
for h, items in AI:
    o.append('<h3>%s</h3><ul>%s</ul>' % (h, ''.join('<li>%s</li>' % E(i) for i in items)))
o.append('<h2>3. Page-wise SEO correction sheet</h2><p>The same data is in <code>page-wise-seo-sheet.csv</code>, which opens in Excel. Word and link counts cover the page content (&lt;main&gt;) only; the header and footer add links to every page.</p><div class="wrap"><table><tr><th>URL</th><th>Type</th><th>Meta title (chars)</th><th>Meta description (chars)</th><th>H1</th><th>Schema</th><th>Words</th><th>Links out / in</th><th>Img (alt missing / decorative)</th><th>Issues &amp; actions</th></tr>')
for r in rows:
    iss = ''.join('<li><span class="p" style="color:%s">%s</span> <span class="st %s">%s</span> %s%s</li>' % (col.get(i[0]), i[0], i[3], i[3], E(i[1]), (' → ' + E(i[2])) if i[2] else '') for i in r['issues']) or '<li>No issues found</li>'
    o.append('<tr><td>%s</td><td>%s</td><td>%s <b>(%d)</b></td><td>%s <b>(%d)</b></td><td>%s</td><td>%s</td><td>%d</td><td>%d / %d</td><td>%d (%d / %d)</td><td><ul>%s</ul></td></tr>' % (
        E(r['url']), r['type'], E(r['title']), r['tlen'], E(r['desc']), r['dlen'], E(r['h1']), E(r['schema']), r['words'], r['links_out'], r['links_in'], r['imgs'], r['img_missing_alt'], r['img_decorative'], iss))
o.append('</table></div><h2>4. Developer implementation checklist and pre/post-deployment checklist</h2>')
for h, items in DEV:
    o.append('<h3>%s</h3><ul>%s</ul>' % (h, ''.join('<li>☐ %s</li>' % E(i) for i in items)))
o.append('<h2>5. What was changed in this pass</h2><ul>' + ''.join('<li>%s</li>' % E(t) for t in [
    'index.html, index-2.html and index-3.html: the dual-mode router (real paths over http(s), #/ for local files), a click handler for in-app navigation, server-side-safe legacy redirects, a faster preloader, rewritten titles and descriptions, the glossary schema URL fix, new BreadcrumbList and Person schema, og:image and twitter:image, compressed map paths, and the favicon set.',
    'New tools/build.py (prerender into dist/), tools/audit.py (this audit), tools/report.py (this report) and tools/vercel.production.json (launch config: not yet active).',
    'New favicon.ico, site.webmanifest and assets/logos/favicon*.png and icon-*.png.',
    'Unchanged on purpose: vercel.json (staging noindex), the page headings and body copy (apart from meta tags), and the sample review content (needs real reviews from the firm).']) + '</ul></main></body></html>')
io.open(os.path.join(OUT, 'SEO-Audit-Report.html'), 'w', encoding='utf-8').write(''.join(o))
print('written', len(rows), 'rows')
