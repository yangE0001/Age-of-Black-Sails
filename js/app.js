import './nightfall.js?v=1';
import {flagPath,overview,recordRealm,chapter} from './realms.js?v=1';
import {renderNation} from './nations.js?v=archive-2';
const response = await fetch('./data/world.json').catch(() => null);
if (!response?.ok) {
  document.getElementById('load-error').hidden = false;
  throw new Error('World data unavailable');
}
const data = await response.json();
const {countries, factions, other, albionTopics, archivePlates} = data;
const nationCoverImages = data.covers;
const records = await fetch('./data/records.json?v=artes-1').then(r => r.json());
const rootRecord = '38b6daa83b13803f80d9c65428138e43';
const countryNames = {albion:'ALBION EMPIRE',espada:'KINGDOM OF ESPADA',valen:'VALEN MARITIME',boregne:'ROYAUME DE',ashkari:'ASHUKARI SULTANATE',nevado:'GRAND DUCHY',silvaren:'SILVAREN |'};
function recordId(prefix) {
  return Object.keys(records).find(key => records[key].title.startsWith(prefix));
}
const roots=Object.fromEntries(Object.entries(countryNames).map(([id,name])=>[id,recordId(name)]));
function openRecord(key) {
  const record = records[key];
  if (!record) return;
  const nation = Object.keys(countryNames).find(id => recordId(countryNames[id]) === key);
  if (nation && nation !== 'albion') return openNationPage(nation);
  document.querySelector('#record h1').textContent = record.title;
  const article = document.querySelector('#record article');
  article.classList.remove('profile-reader','country-chapter');
  if (record.chapters) renderProfile(article, key);
  else if (record.parent && records[record.parent]?.cities) {
    const owner = records[record.parent];
    const nav = document.createElement('nav');
    nav.className = 'albion-index chapter-links';
    nav.setAttribute('aria-label', owner.title + ' 자료 목차');
    for (const sibling of owner.chapters) {
      const link = recordLink(sibling, records[sibling].title);
      if (sibling === key) link.setAttribute('aria-current','page');
      nav.append(link);
    }
    const paper = document.createElement('div');
    paper.className = 'albion-overview-paper texture archive-text topic-body';
    paper.innerHTML = record.html;
    paper.append(recordLink(record.parent, owner.title.split(' | ').pop() + ' 전체 보기'));
    article.classList.add('profile-reader','country-chapter');
    article.replaceChildren(nav, paper);
  } else article.innerHTML = record.html;
  const parent = document.querySelector('#record-parent');
  parent.hidden = !record.parent;
  if (record.parent) {
    parent.href = '#record-' + record.parent;
    parent.textContent = records[record.parent].title + ' 전체 보기';
  }
  const view=document.getElementById('record');
  const realm=recordRealm(key,records,roots);
  view.querySelector('.realm-switch')?.remove();
  view.querySelector('.realm-parent')?.remove();
  delete view.dataset.realm;
  article.classList.remove('realm-city');
  if (realm) {
    const root=records[roots[realm]];
    const city=root.cities?.includes(key);
    const order=city ? root.cities : (root.chapters || []);
    if(city || !record.parent){
      const back=document.createElement('a');
      back.href='#nation-'+realm;
      back.textContent=countries[realm].ko+' 전체 보기';
      back.className='realm-parent';
      view.querySelector('.crumb').prepend(back);
    }
    const paper=article.querySelector('.albion-overview-paper')||article;
    if(paper===article) article.classList.add('realm-city');
    chapter(view,realm,paper,record.title,order,key,openRecord,makeZoomable);
  }
  show('record', {route:'record-' + key});
}
function renderProfile(host, key) {
  const page = records[key];
  const paper = document.createElement('div');
  paper.className = 'albion-overview-paper texture archive-text';
  paper.innerHTML = page.html;
  host.replaceChildren(paper);
  host.classList.add('profile-reader');
  if (!page.chapters?.length) return;
  const nav = document.createElement('nav');
  nav.className = 'albion-index chapter-links';
  nav.setAttribute('aria-label', '세부 기록');
  for (const chapter of page.chapters) nav.append(recordLink(chapter, records[chapter].title));
  host.prepend(nav);
}
function recordLink(key, label) {
  const link = document.createElement('a');
  link.className = 'nation-link';
  link.href = '#record-' + key;
  link.textContent = label;
  return link;
}
const codex = recordLink(rootRecord, '세계관 설정집 전체 보기');
const series = document.createElement('small');
series.textContent = 'THE CODEX · 항해 기록';
const title = document.createElement('strong');
title.textContent = codex.textContent;
codex.replaceChildren(series, title);
document.querySelector('#overview .bindings').prepend(codex);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#record-"],.realm-switch a,.realm-parent');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.hash.startsWith('#nation-')) openNationPage(link.hash.slice(8));
  else openRecord(link.hash.slice(8));
});

const pageIds=['home','caribbean','bestiary','factions','islands','country','nation-detail','nation-topic','detail','downloads','admin'];let previous='factions';
let restoringRoute = false;
const peoplePages = ['san-rosa', 'characters', 'killian', 'sunny', 'elwyn', 'rowena'];
pageIds.push('record','sirens',...peoplePages);
history.scrollRestoration = 'manual';
function savePosition() {
  history.replaceState({...history.state, y:window.scrollY}, '');
}
window.addEventListener('pagehide', savePosition);
document.addEventListener('visibilitychange', () => { if (document.hidden) savePosition(); });
let currentEntry = location.href;
const positions = new Map();
const routePositions = new Map();
let departing = null;
document.addEventListener('click', () => {
  departing = {url:location.href, y:scrollY};
}, true);
window.addEventListener('scroll', () => {
  if (currentEntry === location.href) positions.set(history.state?.entry, scrollY);
}, {passive:true});
if (!history.state?.entry) history.replaceState({...history.state,entry:crypto.randomUUID()}, '');
function show(id,opts={}) {
  const route = opts.route || (opts.scroll === 'atlas' ? 'atlas' : id);
  if (!restoringRoute && location.hash !== '#' + route) {
    const y = departing?.url === location.href ? departing.y : scrollY;
    history.replaceState({...history.state,y}, '');
    positions.set(history.state.entry,y);
    routePositions.set(location.hash || '#home',y);
    history.pushState({entry:crypto.randomUUID()}, '', '#' + route);
  }
  currentEntry = location.href;
  for (const key of pageIds) {
    const el = document.getElementById(key);
    el.classList.toggle('active', key === id);
    if (key === 'home') el.style.display = id === 'home' ? '' : 'none';
  }
  const area = peoplePages.includes(id) && id !== 'san-rosa' ? 'characters'
    : ['caribbean','islands','factions','bestiary','sirens','detail'].includes(id) ? 'caribbean'
    : id === 'downloads' ? 'downloads'
    : route === 'home' || id === 'record' ? 'home' : 'atlas';
  document.querySelectorAll('#nav a').forEach(link => {
    if (link.hash === '#' + area) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const saved = restoringRoute ? positions.get(history.state?.entry) ?? history.state?.y : routePositions.get('#' + route);
  departing = null;
  if (saved == null && opts.scroll) document.getElementById(opts.scroll)?.scrollIntoView({behavior:'instant'});
  else window.scrollTo({top:saved ?? 0, behavior:'instant'});
  document.title = (document.querySelector('#'+id+' .view-title')?.textContent || 'AGE OF BLACK SAILS');
}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();if(el.classList.contains('caribbean')&&el.classList.contains('hotspot')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let stage=el.closest('.map-stage');stage.classList.add('zooming');setTimeout(()=>{stage.classList.remove('zooming');show('caribbean')},550)}else show(el.dataset.go,{scroll:el.dataset.scroll})}));
document.querySelectorAll('[data-scroll]').forEach(el=>{if(el.dataset.go)return;el.addEventListener('click',()=>document.getElementById(el.dataset.scroll)?.scrollIntoView({behavior:'smooth'}))});
const factionRecords = {compact:'BLACK FLAG COMPACT',serpents:'CRIMSON SERPENTS',syndicate:'GOLDEN CHAIN',marrow:'IRON MARROW',widows:'SEA WIDOWS',nightfall:'NIGHTFALL',tortuga:'TORTUGA',hunter:'HUNTER',ledger:'THE SALT LEDGER'};
const factionFlags = {
  hunter: 'assets/hunters-guild-flag.webp',
  tortuga: 'assets/tortuga-flag.webp'
};
for (const faction of factions) {
  const record = records[recordId(factionRecords[faction.id])];
  const [name, korean] = record.title.split(' | ');
  Object.assign(faction, {name, ko:korean, desc:record.summary, detail:record.summary});
}
for (const [id, item] of Object.entries(other)) {
  const record = records[recordId(factionRecords[id])];
  item.detail = record.summary;
  const row = document.querySelector('[data-detail="' + id + '"] .row-body');
  if (row) {
    row.querySelector('strong').textContent = record.title;
    row.querySelector('span').textContent = record.summary;
  }
}
document.getElementById('faction-list').innerHTML=factions.map(f=>`<button class="list-row" data-detail="${f.id}"><span class="flag ${f.tone}"><span class="mark">${f.mark}</span></span><span class="row-body"><strong>${f.name} · ${f.ko}</strong><span>${f.desc}</span></span><span class="row-end">세력 보기</span></button>`).join('');
for (const row of document.querySelectorAll('[data-detail]')) {
  const record = records[recordId(factionRecords[row.dataset.detail])];
  const imagePath = factionFlags[row.dataset.detail] || record.plate;
  if (!imagePath) continue;
  const image = document.createElement('img');
  image.alt = record.title;
  image.loading = 'lazy';
  image.src = imagePath;
  const flag = row.querySelector('.flag');
  flag.replaceChildren(image);
}
document.querySelectorAll('[data-detail]').forEach(el=>el.addEventListener('click',()=>{let id=el.dataset.detail,f=factions.find(x=>x.id===id)||other[id];previous=other[id]?'islands':'factions';document.getElementById('detail-back').textContent=previous==='islands'?'섬과 길드':'해적 세력';document.getElementById('detail-crumb').textContent=f.ko||f.name;document.getElementById('detail-flag').innerHTML=`<div class="flag ${f.tone}"><span class="mark">${f.mark}</span></div>`;document.getElementById('detail-title').textContent=f.name+(f.ko?' · '+f.ko:'');document.getElementById('detail-text').textContent=f.detail;show('detail',{route:'detail-'+id})}));
document.getElementById('detail-back').addEventListener('click',()=>show(previous));
function returnToAtlas(){show('home',{scroll:'atlas'});let stage=document.querySelector('.map-stage');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){stage.classList.remove('zooming');stage.classList.add('zoomout');setTimeout(()=>stage.classList.remove('zoomout'),620)}}

document.querySelectorAll('[data-detail]').forEach(button => button.addEventListener('click', () => {
  const key = recordId(factionRecords[button.dataset.detail]);
  document.querySelector('#detail .record-body')?.remove();
  if (!key) return;
  const article = document.createElement('article');
  article.className = 'record-body';
  renderProfile(article, key);
  document.querySelector('#detail .shell').append(article);
  const flag = document.querySelector('#detail-flag');
  const imagePath = factionFlags[button.dataset.detail] || records[key].plate;
  if (imagePath) {
    const image = document.createElement('img');
    image.alt = records[key].title;
    image.src = imagePath;
    flag.replaceChildren(image);
  }
}));
document.querySelectorAll('[data-zoom-out]').forEach(el=>el.addEventListener('click',returnToAtlas));
let selectedCountry='nevado';
const labelPositions = {
  valen:[[30,26],[74,35],[36,48],[78,60],[76,77]],
  espada:[[35,30],[87,26],[81,38],[60,53],[39,74]],
  silvaren:[[82,75]], nevado:[[65,57]], boregne:[[76,45]],
  ashkari:[[53,52],[10,51]]
};
document.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement && event.target.src.startsWith('https://www.notion.so/image/')) {
    event.target.hidden = true;
    const wrap=event.target.closest('.zoomable-photo');
    if(wrap) wrap.hidden=true;
  }
}, true);
function openCountry(id) {
  const country = countries[id];
  if (!country) return;
  selectedCountry = id;
  document.getElementById('country-title').textContent = country.name;
  document.getElementById('country-crumb').textContent = country.ko;
  document.getElementById('country-map-label').textContent = country.name + ' · ' + country.ko;
  document.getElementById('country-summary-title').textContent = country.name + ' · ' + country.ko;
  const isAlbion = id === 'albion';
  const flag = document.getElementById('country-summary-flag');
  flag.hidden = false;
  flag.alt = country.ko + ' 국기';
  flag.src = flagPath(id);
  document.getElementById('country-summary').classList.add('has-flag');
  if (isAlbion) flag.src = document.querySelector('#albion-nation .albion-banner img').src;
  document.getElementById('country-summary-text').textContent = records[recordId(countryNames[id])]?.summary || country.summary;
  document.getElementById('nation-page-button').textContent = country.ko + ' 상세 보기';
  const map = document.getElementById('country-map');
  map.hidden = true;
  let plate = document.getElementById('regional-map');
  if (!plate) {
    plate = document.createElement('img');
    plate.id = 'regional-map';
    map.after(plate);
    makeZoomable(plate);
  }
  plate.parentElement.hidden = isAlbion;
  if (!isAlbion) {
    plate.src = 'assets/map-' + id + '.webp';
    plate.alt = country.ko + ' 확대 지도';
    plate.parentElement.setAttribute('aria-label', plate.alt + ' 크게 보기');
  }
  document.getElementById('regional-labels')?.remove();
  if (!isAlbion) {
    const overlay = document.createElement('div');
    overlay.id = 'regional-labels';
    plate.parentElement.after(overlay);
    records[recordId(countryNames[id])].cities.forEach((key, i) => {
      const link = recordLink(key, records[key].title);
      link.className = 'city-hotspot';
      const [x, y] = labelPositions[id][i];
      Object.assign(link.style,{left:(x-8)+'%',top:(y-2.25)+'%',width:'16%',height:'4.5%'});
      link.title = link.textContent;
      link.setAttribute('aria-label', link.title);
      link.textContent = '↗';
      overlay.append(link);
    });
  }
  map.style.setProperty('--country-x', country.x + '%');
  map.style.setProperty('--country-y', country.y + '%');
  map.style.setProperty('--country-size', country.size + '%');
  map.setAttribute('aria-label',country.ko + ' 확대 지도');
  document.getElementById('albion-city-atlas').hidden = !isAlbion;
  document.getElementById('city-directory').hidden = false;
  cityLinks.replaceChildren();
  if (isAlbion) cityLinks.append(...albionCityLinks);
  else for (const city of records[recordId(countryNames[id])].cities || []) {
    cityLinks.append(recordLink(city, records[city].title));
  }
  document.getElementById('city-directory').hidden = !cityLinks.childElementCount;
  document.querySelector('.country-frame').classList.add('has-city-map');
  document.querySelector('#country .sea-note').hidden = !isAlbion;
  show('country', {route:'country-' + id});
}
function openNationPage(id) {
  const country = countries[id];
  if (!country) return;
  selectedCountry = id;
  document.getElementById('nation-crumb').textContent = country.ko;
  const key = recordId(countryNames[id]);
  const host = document.getElementById('nation-record');
  host.hidden = id === 'albion';
  if (!host.hidden) renderNation(host, id, key, records, openRecord, makeZoomable);
  document.getElementById('albion-nation').hidden = id !== 'albion';
  const cover = document.getElementById('nation-cover-image');
  cover.src = nationCoverImages[id];
  cover.alt = country.ko + ' 국가 커버 이미지';
  if (id === 'albion') loadArchiveImages(document.getElementById('albion-nation'));
  const profile=id==='albion'?document.getElementById('albion-nation'):host;
  overview(id,profile,makeZoomable);
  for(const img of profile.querySelectorAll('.archive-photo img')) {
    if(!img.closest('button,a')) makeZoomable(img);
  }
  show('nation-detail', {route:'nation-' + id});
  document.title = country.ko + ' · AGE OF BLACK SAILS';
}
document.querySelectorAll('[data-country]').forEach(el=>el.addEventListener('click',()=>{let id=el.dataset.country,c=countries[id],stage=document.querySelector('.map-stage');if(el.classList.contains('hotspot')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){stage.style.transformOrigin=c.x+'% '+c.y+'%';stage.classList.add('zooming');setTimeout(()=>{stage.classList.remove('zooming');stage.style.transformOrigin='';openCountry(id)},550)}else openCountry(id)}));
document.getElementById('nation-page-button').addEventListener('click',()=>openNationPage(selectedCountry));
document.getElementById('back-country').addEventListener('click',()=>openCountry(selectedCountry));

let activeAlbionTopic = '';
function loadArchiveImages(container) {
  for (const image of container.querySelectorAll('img[data-plate]:not([src])')) {
    image.src = archivePlates[image.dataset.plate];
    makeZoomable(image);
  }
}
function returnToParent() {
  const parent = albionTopics[activeAlbionTopic]?.parent;
  if (parent && albionTopics[parent]) {
    openAlbionTopic(parent);
  } else {
    openNationPage('albion');
    if (parent === 'foreign') document.getElementById('albion-foreign').scrollIntoView();
  }
}
function openAlbionTopic(key) {
  const topic = albionTopics[key];
  if (!topic) return;
  
  activeAlbionTopic = key;
  selectedCountry = 'albion';
  for (const id of ['topic-crumb', 'topic-title']) document.getElementById(id).textContent = topic.title;
  const article = document.getElementById('topic-article');
  article.innerHTML = topic.html;
  loadArchiveImages(article);
  document.querySelector('#nation-topic .albion-readmore a').href = topic.url;
  document.getElementById('topic-back-bottom').textContent = topic.parent === 'foreign'
    ? '대외관계로 돌아가기' : topic.parent ? albionTopics[topic.parent].title + ' 목록으로' : '알비온으로 돌아가기';
  const index = document.getElementById('topic-index');
  index.innerHTML = '<span class="small-label">THE ARCHIVE · 자료 목차</span>';
  for (const [id, chapter] of Object.entries(albionTopics)) {
    if (chapter.parent) continue;
    const button = document.createElement('button');
    button.dataset.albionTopic = id;
    button.textContent = chapter.title;
    if (id === key || id === topic.parent) button.className = 'current';
    index.append(button);
  }
  const jump = document.getElementById('chapter-jump');
  jump.replaceChildren();
  const headings = article.querySelectorAll('h2, h3');
  if (headings.length > 1) {
    const label = document.createElement('label');
    label.textContent = '이 페이지 목차';
    const menu = document.createElement('select');
    menu.add(new Option('항목으로 이동', ''));
    for (const heading of headings) menu.add(new Option(heading.textContent, heading.id));
    menu.addEventListener('change', () => {
      document.getElementById(menu.value)?.scrollIntoView();
      menu.selectedIndex = 0;
    });
    label.append(menu);
    jump.append(label);
  }
  const topicView=document.getElementById('nation-topic');
  const paper=topicView.querySelector('.topic-body');
  paper.querySelectorAll(':scope > .realm-orn,:scope > .realm-title,:scope > .realm-pager').forEach(node=>node.remove());
  const order=Object.keys(albionTopics).filter(k=>!albionTopics[k].parent || k==='treaty');
  if (!index.querySelector('[data-albion-topic="treaty"]')){
    const link=document.createElement('button');
    link.dataset.albionTopic='treaty';
    link.textContent=albionTopics.treaty.title;
    link.classList.toggle('current',key==='treaty');
    index.append(link);
  }
  chapter(topicView,'albion',paper,topic.title,order,key,openAlbionTopic,makeZoomable);
  show('nation-topic', {route:'nation-albion-' + key});
  document.title = topic.title + ' · 알비온 제국';
}


document.addEventListener('click',e=>{let topic=e.target.closest('[data-albion-topic]');if(topic){e.preventDefault();openAlbionTopic(topic.dataset.albionTopic);}let scroll=e.target.closest('[data-albion-scroll]');if(scroll)document.getElementById(scroll.dataset.albionScroll)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})});
document.getElementById('topic-back-overview').addEventListener('click',()=>openNationPage('albion'));
document.getElementById('topic-back-bottom').addEventListener('click',returnToParent);
document.getElementById('topic-back-country').addEventListener('click',()=>openCountry('albion'));
document.body.classList.add('js');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));


/* Regional map links align to the labels printed in the map. */
const cityHotspots = document.getElementById('city-hotspots');
const cityLinks = document.getElementById('city-links');
for (const city of data.cities) {
  const route = '#nation-albion-' + city.topic;
  const hotspot = document.createElement('a');
  hotspot.className = 'city-hotspot';
  hotspot.href = route;
  hotspot.dataset.albionTopic = city.topic;
  hotspot.setAttribute('aria-label', city.ko + ' 상세 보기');
  hotspot.title = city.ko + ' 상세 보기';
  Object.assign(hotspot.style, {
    left: city.x + '%', top: city.y + '%',
    width: city.w + '%', height: city.h + '%'
  });
  const mark = document.createElement('span');
  mark.textContent = '↗';
  mark.setAttribute('aria-hidden', 'true');
  hotspot.append(mark);
  cityHotspots.append(hotspot);
  const link = document.createElement('a');
  link.href = route;
  link.dataset.albionTopic = city.topic;
  link.textContent = city.ko;
  cityLinks.append(link);
}

const albionCityLinks = [...cityLinks.children];

/* Full-screen illustration reader. The stored image is displayed at native
   resolution when enlarged, and closing it retains the reading position. */
const imageViewer = document.getElementById('image-viewer');
const viewerImage = document.getElementById('viewer-image');
const viewerStage = document.getElementById('viewer-stage');
let zoom = 1;
let pinchStart = null;
let lastImageButton = null;
function updateZoom(value) {
  zoom = Math.max(1, Math.min(5, value));
  const width = viewerStage.clientWidth;
  const height = viewerStage.clientHeight;
  if (!viewerImage.naturalWidth || !width || !height) return;
  const fit = Math.min(width / viewerImage.naturalWidth, height / viewerImage.naturalHeight, 1);
  const scale = Math.max(1, zoom);
  viewerImage.style.width = Math.round(viewerImage.naturalWidth * fit * scale) + 'px';
  viewerImage.style.height = Math.round(viewerImage.naturalHeight * fit * scale) + 'px';
  document.getElementById('viewer-zoom-out').disabled = zoom === 1;
  document.getElementById('viewer-zoom-in').disabled = zoom === 5;
}
function openImage(image, button) {
  if (!image.src) return;
  lastImageButton = button;
  viewerImage.alt = image.alt;
  // The monochrome Rowena portrait uses a CSS filter on the color file.
  viewerImage.style.filter = image.closest('#rowena') ? getComputedStyle(image).filter : '';
  document.getElementById('viewer-caption').textContent =
    image.closest('figure')?.querySelector('figcaption:not(:has(button))')?.textContent || image.alt;
  viewerImage.src = image.currentSrc || image.src;
  document.getElementById('viewer-original').href = viewerImage.src;
  zoom = 1;
  imageViewer.showModal();
  document.body.classList.add('viewing-image');
  updateZoom(1);
  viewerStage.scrollTo(0, 0);
}
function makeZoomable(image) {
  if (image.parentElement.classList.contains('zoomable-photo')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'zoomable-photo';
  button.setAttribute('aria-label', (image.alt || '삽화') + ' 확대 보기');
  image.before(button);
  button.append(image);
  const icon = document.createElement('span');
  icon.className = 'photo-zoom-mark';
  icon.textContent = '⤢';
  icon.setAttribute('aria-hidden', 'true');
  button.append(icon);
  button.addEventListener('click', () => openImage(image, button));
}
viewerImage.addEventListener('load', () => updateZoom(zoom));
window.addEventListener('resize', () => { if (imageViewer.open) updateZoom(zoom); });
document.getElementById('viewer-zoom-in').addEventListener('click', () => updateZoom(zoom * 1.4));
document.getElementById('viewer-zoom-out').addEventListener('click', () => updateZoom(zoom / 1.4));
document.getElementById('viewer-reset').addEventListener('click', () => updateZoom(1));
document.getElementById('viewer-close').addEventListener('click', () => imageViewer.close());
imageViewer.addEventListener('close', () => {
  document.body.classList.remove('viewing-image');
  if (lastImageButton?.isConnected) lastImageButton.focus({preventScroll:true});
  viewerImage.removeAttribute('src');
});
const touchDistance = touches => Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
viewerStage.addEventListener('touchstart', event => {
  if (event.touches.length === 2) pinchStart = {distance:touchDistance(event.touches), zoom};
}, {passive:true});
viewerStage.addEventListener('touchmove', event => {
  if (event.touches.length !== 2 || !pinchStart) return;
  event.preventDefault();
  updateZoom(pinchStart.zoom * touchDistance(event.touches) / pinchStart.distance);
}, {passive:false});
viewerStage.addEventListener('touchend', () => { pinchStart = null; });
viewerStage.addEventListener('touchcancel', () => { pinchStart = null; });
makeZoomable(document.querySelector('#albion-nation .albion-banner img'));
document.querySelectorAll('#bestiary article img, #sirens img, .bio-head img').forEach(makeZoomable);

/* Hash routes work on a static host, including returning to a previous page. */
function restoreRoute() {
  const route = location.hash.slice(1);
  restoringRoute = true;
  try {
    if (route.startsWith('record-') && records[route.slice(7)]) openRecord(route.slice(7));
    else if (peoplePages.includes(route)) show(route);
    else if (route === 'sirens') show('sirens');
    else if (route === 'atlas') show('home', {scroll:'atlas'});
    else if (route.startsWith('nation-albion-') && albionTopics[route.slice(14)]) openAlbionTopic(route.slice(14));
    else if (route.startsWith('nation-') && countries[route.slice(7)]) openNationPage(route.slice(7));
    else if (route.startsWith('country-') && countries[route.slice(8)]) openCountry(route.slice(8));
    else if (route.startsWith('detail-')) {
      const entry = Array.from(document.querySelectorAll('[data-detail]')).find(el => el.dataset.detail === route.slice(7));
      if (entry) entry.click();
      else show('home');
    }
    else if (['home','caribbean','bestiary','factions','islands','downloads','admin'].includes(route)) show(route);
    else show('home');
  } finally {
    restoringRoute = false;
  }
}
window.addEventListener('hashchange', restoreRoute);
restoreRoute();

document.querySelectorAll('.bio-head figure').forEach(figure => {
  const image = figure.querySelector('img');
  const buttons = figure.querySelectorAll('[data-portrait]');
  const name = figure.closest('.bio-head').querySelector('h1').textContent;
  buttons.forEach(button => button.addEventListener('click', () => {
    image.src = 'assets/' + (button.dataset.portrait === 'rowena' ? 'rowena-color' : button.dataset.portrait) + '.webp';
    image.alt = name + ' ' + button.textContent;
    image.closest('button').setAttribute('aria-label', image.alt + ' 확대 보기');
    buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  }));
});
