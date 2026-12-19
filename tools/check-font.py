# 檢查網站用到的字是否都在字型子集裡；缺字會退回系統字型、字形不一致
# 用法：python3 tools/check-font.py（改過任何 html 文字後跑；缺字就重跑 subset-font.py）
import glob, re, html, sys
from fontTools.ttLib import TTFont
cm = TTFont('fonts/noto-tc-sub.woff2').getBestCmap()
miss = {}
for f in glob.glob('**/*.html', recursive=True):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', open(f, encoding='utf-8').read()))
    for c in t:
        if ord(c) > 0x2E80 and ord(c) not in cm:
            miss.setdefault(c, set()).add(f)
if miss:
    for c, fs in miss.items(): print(f'缺字 {c}：{", ".join(sorted(fs))}')
    sys.exit(1)
print('字型子集齊全')
