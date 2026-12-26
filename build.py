"""data.js, art.js, sound.js, app.js, style.css 를 index.html 한 파일로 합칩니다."""
import base64,json,glob,os,struct
img=lambda f:'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode()
r=lambda f:open(f,encoding='utf-8').read()
def size(f):
    b=open(f,'rb').read(40)  # webp 크기 읽기
    if b[12:16]==b'VP8X': return 1+int.from_bytes(b[24:27],'little'),1+int.from_bytes(b[27:30],'little')
    if b[12:16]==b'VP8L': n=int.from_bytes(b[21:25],'little');return 1+(n&0x3fff),1+(n>>14&0x3fff)
    return struct.unpack('<HH',b[26:30])
IM={os.path.basename(f)[:-5]:size(f) for f in sorted(glob.glob('img/*.webp'))}
SYM=''.join(f'<symbol id="i-{k}" viewBox="0 0 {w} {h}" preserveAspectRatio="none"><image href="{img(f"img/{k}.webp")}" width="{w}" height="{h}"/></symbol>' for k,(w,h) in IM.items())
mat=lambda i,m:f'<filter id="{i}" color-interpolation-filters="sRGB"><feColorMatrix values="{m}"/></filter>'
FIL=(mat('f-burn','.3 0 0 0 0 0 .22 0 0 0 0 0 .18 0 0 0 0 0 1 0')+mat('f-boil','.62 .3 0 0 .1 .3 .5 0 0 .12 .25 .35 .12 0 .06 0 0 0 1 0')+mat('f-cook','1 0 0 0 0 .06 .86 0 0 0 .05 0 .68 0 0 0 0 0 1 0')
 +mat('f-dry','.7 .5 0 0 .02 .3 .68 0 0 0 .1 .1 .5 0 0 0 0 0 1 0')+mat('f-pale','.75 .4 0 0 .06 .1 .95 0 0 .06 .1 .1 .7 0 .05 0 0 0 1 0'))
open('index.html','w',encoding='utf-8').write(f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><title>요리왕 구마</title>
<meta name="claude:search" content="초등학교 6학년 실과 식생활 수업용 체험 게임. 고구마 모양 요리사 구마씨와 함께 한 끼 식단을 짜고, 마트에서 신선한 지역·제철·인증 식품을 고르고, 볶기·찌기·튀기기 등으로 요리해 밥상을 차린다. 노랑과 주황 바탕의 그림으로 된 요리 시뮬레이션.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&family=Noto+Sans+KR:wght@400;500;700&display=swap">
<style>
{r('style.css')}</style></head><body>
<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>{FIL}{SYM}</defs></svg>
<header id="top" hidden><div class="in"><button id="logo" data-a="home" aria-label="요리왕 구마, 첫 화면으로"><img src="{img('logo.webp')}" alt=""></button><ol id="steps"></ol><div class="snd"></div></div></header>
<main id="app" tabindex="-1"></main>
<script>{{
const CHEF='{img('gumassi-chef.webp')}',MART='{img('gumassi-mart.webp')}';
const IM={json.dumps(IM)};
{r('data.js')}{r('art.js')}{r('sound.js')}{r('app.js')}}}</script></body></html>
''')
