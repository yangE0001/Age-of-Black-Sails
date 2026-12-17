// Upgrade only the shared frame. Preserve the original prose and interactive map nodes.
const oldHeader = document.querySelector('.masthead');
if (oldHeader) {
  const theme = document.createElement('link');
  theme.rel = 'stylesheet';
  theme.href = new URL('../css/nightfall.css?v=1', import.meta.url).href;
  document.head.append(theme);

  oldHeader.outerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<g id="ray"><path d="M50 1L57 43 50 50 43 43Z" stroke="currentColor" fill="#130f09"/><path d="M50 1L50 50 43 43Z" fill="currentColor"/></g>
<g id="rays"><use href="#ray"/><use href="#ray" transform="rotate(90 50 50)"/><use href="#ray" transform="rotate(180 50 50)"/><use href="#ray" transform="rotate(270 50 50)"/></g>
<symbol id="compass" viewBox="0 0 100 100"><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="35"/><circle cx="50" cy="50" r="31" stroke-width="4" stroke-dasharray="1.2 4.89"/><circle cx="50" cy="50" r="26"/></g><use href="#rays" transform="translate(11 11) scale(.78) rotate(45 50 50)"/><use href="#rays"/><circle cx="50" cy="50" r="5" stroke="currentColor" fill="#231a12"/></symbol>
<symbol id="curl" viewBox="0 0 200 34"><g stroke="currentColor" fill="none"><path d="M0 17H188M58 17C98 17 107 4 145 9S181 30 168 29C159 28 166 21 169 25M79 17C103 17 122 32 141 23S149 1 139 6C132 9 138 15 141 10"/><path fill="currentColor" d="M109 17Q122 15 130 11Q123 19 109 17M92 17Q123 21 135 28Q110 26 92 17M151 11Q162 11 175 4Q169 15 151 11M180 17L189 14 199 17 189 20Z"/></g></symbol>
<symbol id="corner" viewBox="0 0 100 100"><g fill="none" stroke="currentColor"><path d="M2 98V2H98M6 73V6H73M3 59Q4 37 30 30T61 3M3 16Q28 17 26 32T14 41Q8 36 15 33M16 3Q17 28 32 26T41 14Q36 8 33 15"/><path fill="currentColor" d="M9 9Q20 10 23 23Q10 20 9 9M8 66Q7 48 27 41Q12 52 8 66M66 8Q48 7 41 27Q52 12 66 8M30 30L41 41 32 37Z"/></g></symbol>
</defs></svg>
<header class="watch"><a class="logotype" href="#home" data-go="home"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#compass"/></svg><span>AGE OF BLACK SAILS</span></a>
<nav id="nav" aria-label="주 메뉴"><a href="#home" data-go="home">WORLD</a><a href="#atlas" data-go="home" data-scroll="atlas">ATLAS</a><a href="#caribbean" data-go="caribbean">CARIBBEAN</a><a href="#characters" data-go="characters">GALLERY</a><a href="#downloads" data-go="downloads">LOREBOOK</a></nav>
<button id="sound" title="Nightfall Tide" aria-label="배경음악 켜기" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 18" width="20" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M1 5Q4 1 8 4T15 4T23 4M1 10Q4 6 8 9T15 9T23 9M1 15Q4 11 8 14T15 14T23 14"/></svg>SOUND <span>OFF</span></button>
<button id="toggle" aria-controls="nav" aria-expanded="false" aria-label="메뉴"><svg width="23" height="20" stroke="currentColor"><path d="M0 3H23M0 10H23M0 17H23"/></svg></button><span id="msg" role="status"></span>
</header>`;
  document.querySelector('.cover-hero').outerHTML = `<section class="nightfall" aria-label="달빛 아래 검은 돛과 해도">
<div class="sea"></div><div class="sky"></div><div class="veil"></div><div class="mist"></div>
<div class="edge" aria-hidden="true"><svg viewBox="0 0 100 100"><use href="#corner"/></svg><svg viewBox="0 0 100 100"><use href="#corner"/></svg><svg viewBox="0 0 100 100"><use href="#corner"/></svg><svg viewBox="0 0 100 100"><use href="#corner"/></svg></div>
<h1 aria-label="Age of Black Sails"><span class="row"><svg aria-hidden="true" viewBox="0 0 200 34"><use href="#curl"/></svg><span class="foil">AGE OF</span><svg aria-hidden="true" viewBox="0 0 200 34"><use href="#curl"/></svg></span><span class="title gold"><span><b>B</b>LACK</span> <span><b>S</b>AILS</span></span><span class="rose"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#compass"/></svg></span></h1>
<button class="explore" data-scroll="overview">세계관 펼쳐보기<i></i></button></section>`;

  const overview = document.getElementById('overview');
  const prose = overview.querySelector('.lore-prose');
  overview.outerHTML = `<article id="overview"><div class="label"><svg aria-hidden="true" viewBox="0 0 200 34"><use href="#curl"/></svg> THE WORLD <svg aria-hidden="true" viewBox="0 0 200 34"><use href="#curl"/></svg></div><h2>세계관 개요</h2><div class="paper folio"></div><div class="bindings"><a class="artes" href="#record-artes"><small>THE ARTES · 세계의 규칙</small><strong>마법과 연금술</strong></a></div></article>`;
  document.querySelector('#overview .paper').append(prose);

  const atlas = document.getElementById('atlas');
  const lede = atlas.querySelector('.lede');
  atlas.className = 'atlas';
  atlas.querySelector('.section-head').outerHTML = `<div class="label"><svg aria-hidden="true" viewBox="0 0 200 34"><use href="#curl"/></svg> THE ATLAS <svg aria-hidden="true" viewBox="0 0 200 34"><use href="#curl"/></svg></div><h2>알려진 세계</h2>`;
  atlas.querySelector('h2').after(lede);
}
