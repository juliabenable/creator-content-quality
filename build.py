#!/usr/bin/env python3
"""Builds the self-contained pages from src/.

  python3 build.py

Each src/<page>.html may contain:
  /*{{DATA}}*/   -> src/data.js
  /*{{DATA3}}*/  -> src/data-v3.js   review link version 3: its copy, its notes, who said what (Dec 15 call)
  /*{{IMG_P}}*/  -> window.IMG_P = { id: dataURI }   one poster per draft (still at 1s, 360px wide)
  /*{{IMG_S}}*/  -> window.IMG_S = { id: [5 dataURIs] }  the five stills, 168px wide
  /*{{IMG_L}}*/  -> window.IMG_L = { id: [5 dataURIs] }  the five stills, 360px wide (review link fallback)
  /*{{IMG3}}*/   -> adds the drafts listed in src/drafts-v3.tsv to IMG_P, IMG_L and IMG_S (version 3 and the hub only,
                    so versions 1 and 2 build exactly as before)
Output goes to the folder root. Videos are not copied: pages stream them from Benable's S3.
The build fails on any long dash, so nothing that ships as copy carries one.
"""
import base64, io, json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
PAGES = ['index.html', 'review.html', 'review-v2.html', 'review-v3.html', 'content-tab.html', 'options.html']


def uri(img, quality):
    buf = io.BytesIO()
    img.convert('RGB').save(buf, 'JPEG', quality=quality, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()


def images(tsv='drafts.tsv'):
    ids = []
    for line in open(os.path.join(SRC, tsv)):
        i = line.split('\t')[0]
        if not i.strip() or i == 'chidimma-reel':
            continue
        ids.append('chidimma' if i == 'chidimma-tt' else i)
    posters, strips, large = {}, {}, {}
    for i in ids:
        f = 'chidimma-tt' if i == 'chidimma' else i
        frames = [Image.open(os.path.join(SRC, 'frames', f'{f}-{k}.jpg')) for k in range(5)]
        posters[i] = uri(frames[0], 62)
        large[i] = [uri(im, 58) for im in frames]
        small = []
        for im in frames:
            im = im.copy()
            im.thumbnail((168, 320))
            small.append(uri(im, 55))
        strips[i] = small
    return posters, strips, large


def main():
    posters, strips, large = images()
    p3, s3, l3 = images('drafts-v3.tsv')
    data = open(os.path.join(SRC, 'data.js')).read()
    data3 = open(os.path.join(SRC, 'data-v3.js')).read()
    for page in PAGES:
        path = os.path.join(SRC, page)
        if not os.path.exists(path):
            print('skip', page)
            continue
        html = open(path).read()
        # the extra drafts go only into the image sets this page loads
        img3 = 'Object.assign(window.IMG_P,' + json.dumps(p3) + ');'
        if '/*{{IMG_L}}*/' in html:
            img3 += 'Object.assign(window.IMG_L,' + json.dumps(l3) + ');'
        if '/*{{IMG_S}}*/' in html:
            img3 += 'Object.assign(window.IMG_S,' + json.dumps(s3) + ');'
        html = html.replace('/*{{DATA}}*/', data)
        html = html.replace('/*{{DATA3}}*/', data3)
        html = html.replace('/*{{SCALE_CSS}}*/', open(os.path.join(SRC, 'scales.css')).read())
        html = html.replace('/*{{SCALE_JS}}*/', open(os.path.join(SRC, 'scales.js')).read())
        html = html.replace('/*{{IMG_P}}*/', 'window.IMG_P=' + json.dumps(posters) + ';')
        html = html.replace('/*{{IMG_S}}*/', 'window.IMG_S=' + json.dumps(strips) + ';')
        html = html.replace('/*{{IMG_L}}*/', 'window.IMG_L=' + json.dumps(large) + ';')
        html = html.replace('/*{{IMG3}}*/', img3)
        for bad in ('—', '–'):
            if bad in html:
                at = html.index(bad)
                sys.exit(f'{page}: long dash near: {html[max(0, at - 60):at + 20]!r}')
        open(os.path.join(ROOT, page), 'w').write(html)
        print(page, round(len(html) / 1024), 'KB')


if __name__ == '__main__':
    main()
