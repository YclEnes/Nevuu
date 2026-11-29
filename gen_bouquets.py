# Çiçek buketi sayfalarını üretir (engine.js kullanır). Çalıştır: python gen_bouquets.py
FL={
'zambak':dict(title='Zambak Buketi',kind='disc',N=9,D=0.66,R=[0.15,0.17],P=dict(n=6,pw=1.5,base=0.12,cr=0.14,rib=1),pals=[['WHITE','ORANGE']]),
'papatya':dict(title='Papatya Buketi',kind='disc',N=14,D=0.68,R=[0.11,0.13],P=dict(n=13,pw=1.7,base=0.3,cr=0.28),pals=[['WHITE','GOLD_CENTER']]),
'aycicegi':dict(title='Ayçiçeği Buketi',kind='disc',N=7,D=0.62,R=[0.20,0.22],P=dict(n=17,pw=1.3,base=0.4,cr=0.5,seeds=1),pals=[['SUN','DARK_CENTER']]),
'cigdem':dict(title='Mor Çiğdem Buketi',kind='disc',N=14,D=0.68,R=[0.10,0.12],P=dict(n=6,pw=0.5,base=0.35,cr=0.2,rib=1),pals=[['PURPLE','YELLOW']]),
'kiraz':dict(title='Kiraz Çiçeği Buketi',kind='disc',N=15,D=0.68,R=[0.10,0.12],P=dict(n=5,pw=0.5,base=0.3,cr=0.17,notch=1),pals=[['SAKURA','SAKCEN']]),
'menekse':dict(title='Hercai Menekşe Buketi',kind='pansy',N=14,D=0.68,R=[0.10,0.12],P={},pals=[['PURPLE','YELLOW']]),
'sakayik':dict(title='Şakayık Buketi',kind='rose',N=9,D=0.64,R=[0.17,0.2],P=dict(bands=3.4,wob=9),pals=[['PEONY','PEONY']]),
'karanfil':dict(title='Karanfil Buketi',kind='carn',N=12,D=0.68,R=[0.11,0.13],P=dict(n=14),pals=[['RED','RED'],['PINK','PINK'],['RED','RED']]),
'sumbul':dict(title='Sümbül Buketi',kind='floret',N=9,D=0.46,R=[0.045],len=0.34,rad=0.035,florets=14,P={},pals=[['BLUE','BLUE'],['PURPLE','PURPLE'],['BLUE','BLUE']]),
'lavanta':dict(title='Lavanta Buketi',kind='floret',N=14,D=0.44,R=[0.03],len=0.4,rad=0.028,florets=17,P={},pals=[['LAV','LAV']]),
'lale':dict(title='Lale Buketi',kind='tulip',N=10,D=0.64,R=[0.12,0.14],P={},pals=[['RED','RED'],['PINK','PINK'],['YELLOW','YELLOW'],['ORANGE','ORANGE'],['PURPLE','PURPLE'],['RED','RED']]),
'orkide':dict(title='Orkide Buketi',kind='orchid',N=9,D=0.66,R=[0.15,0.17],P={},pals=[['WHITE','MAGENTA'],['PINK','MAGENTA'],['WHITE','MAGENTA']]),
'nergis':dict(title='Nergis Buketi',kind='disc',N=11,D=0.66,R=[0.13,0.15],P=dict(n=6,pw=1.0,base=0.28,cr=0.4,ring=1),pals=[['WHITE','ORANGE'],['YELLOW','ORANGE'],['YELLOW','YELLOW']]),
}

import json
PAGE='''<!DOCTYPE html>
<html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%(title)s</title>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%%;background:#0b0b0f;overflow:hidden}
#t{position:absolute;inset:0;margin:0;padding:0;color:#fff;font:14px/16px "Cascadia Mono",Consolas,Menlo,"DejaVu Sans Mono",monospace;white-space:pre;overflow:hidden}
#m{position:absolute;visibility:hidden;white-space:pre;font:14px/16px "Cascadia Mono",Consolas,Menlo,"DejaVu Sans Mono",monospace}#t,#m{-webkit-text-size-adjust:100%%;text-size-adjust:100%%}@media(max-width:700px){#t,#m{font-size:10px;line-height:12px}}</style></head>
<body><pre id="t"></pre><span id="m">MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM</span>
<script src="engine.js"></script>
<script>start(%(cfg)s);</script></body></html>
'''
for k,c in FL.items():
    open(k+'-buketi.html','w',encoding='utf-8').write(PAGE%dict(title=c['title'],cfg=json.dumps(c,ensure_ascii=False)))
print('sayfalar:',', '.join(k+'-buketi.html' for k in FL))
