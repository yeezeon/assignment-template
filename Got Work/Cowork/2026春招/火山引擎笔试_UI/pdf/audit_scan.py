import re, html, sys

DEFAULT = "/Users/yeezeon/Documents/Got Work/Cowork/2026春招/火山引擎笔试_UI/pdf/deck.html"
# 用法: python3 pdf/audit_scan.py [deck.html 路径]  · 不传参默认扫当前 deck.html
# 输出: 页 | 命中类型 | 句子    末尾按类型给出计数

s = open(sys.argv[1] if len(sys.argv) > 1 else DEFAULT).read()
body = s.split('</style>', 1)[1]
pages = re.findall(r'<section class="page[^"]*">(.*?)</section>', body, re.S)

PAT = [
    ('绝对词', re.compile(r'必然|根本|全部|唯一|真正|完全|必须|永远|一律|绝对|所有|没有任何|无一例外|从来|始终')),
    # 二分：含「不是 A 而是 B」「A 而不是 B」「才是」「并非」，以及最朴素的「…不是…」
    ('二分句式', re.compile(r'不是|而不是|才是|并非')),
    ('绝对承诺', re.compile(r'任何|任意|不能|不得|无需')),
    ('对错裁决', re.compile(r'是对的|是错的|正确的|错误的|才叫|只是把|不该|应该')),
    ('自评', re.compile(r'没有一条|唯一的方法论|最强|最锋利|真正的瓶颈|靠推测|推翻了我')),
    ('归因断言', re.compile(r'不是因为|是因为|恰恰|正是|之所以|一旦[^。；]{0,20}就|就会')),
    ('产品裁决', re.compile(r'另一个产品|另一件事|噪声|自相矛盾|反而')),
]

count = {n: 0 for n, _ in PAT}
rows = 0
for i, p in enumerate(pages, 1):
    txt = html.unescape(re.sub(r'<[^>]+>', ' ', p))
    for seg in [x.strip() for x in re.split(r'[。\n]+', txt) if x.strip()]:
        seg = re.sub(r'\s+', ' ', seg)
        if len(seg) < 6:
            continue
        tags = [name for name, rx in PAT if rx.search(seg)]
        if tags:
            rows += 1
            for t in tags:
                count[t] += 1
            print('P%02d | %s | %s' % (i, '+'.join(tags), seg[:130]))

print('\n---- 命中计数（句级，一句可命中多类）----')
for n, c in count.items():
    print('%-6s %d' % (n, c))
print('%-6s %d' % ('命中句', rows))
