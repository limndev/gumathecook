"""data.js, art.js, sound.js, app.js, style.css 를 index.html 한 파일로 합칩니다."""
import base64
img=lambda f:'data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode()
r=lambda f:open(f,encoding='utf-8').read()
open('index.html','w',encoding='utf-8').write(f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><title>요리왕 구마</title>
<meta name="claude:search" content="초등학교 6학년 실과 식생활 수업용 체험 게임. 고구마 모양 요리사 구마씨와 함께 한 끼 식단을 짜고, 마트에서 신선한 지역·제철·인증 식품을 고르고, 볶기·찌기·튀기기 등으로 요리해 밥상을 차린다. 노랑과 주황 바탕의 그림으로 된 요리 시뮬레이션.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&family=Noto+Sans+KR:wght@400;500;700&display=swap">
<style>
{r('style.css')}</style></head><body>
<header id="top" hidden><div class="in"><button id="logo" data-a="home" aria-label="요리왕 구마, 첫 화면으로"><img src="{img('logo.webp')}" alt=""></button><ol id="steps"></ol><div class="snd"></div></div></header>
<main id="app" tabindex="-1"></main>
<script>{{
const CHEF='{img('gumassi-chef.webp')}',MART='{img('gumassi-mart.webp')}';
{r('data.js')}{r('art.js')}{r('sound.js')}{r('app.js')}}}</script></body></html>
''')
