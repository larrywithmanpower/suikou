# 字型子集：只留網站實際用到的字，免連 Google Fonts（訪客 IP 不外送）
# 新增或修改文章後重跑：python3 tools/subset-font.py <NotoSansTC[wght].ttf 路徑>
import sys, glob, re, html
from fontTools import subset
chars = set()
for f in glob.glob('**/*.html', recursive=True):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', open(f, encoding='utf-8').read()))
    chars |= set(t)
chars |= set('「」、，。？！：；（）・…—0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz$%+-−→←✓ ')
opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['*']
font = subset.load_font(sys.argv[1], opts)
s = subset.Subsetter(opts); s.populate(text=''.join(chars)); s.subset(font)
subset.save_font(font, 'fonts/noto-tc-sub.woff2', opts)
print(len(chars), 'chars')
