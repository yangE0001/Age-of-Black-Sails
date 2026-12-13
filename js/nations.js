const profiles = {
  espada: {
    facts: ['수도','통치자','통치 가문','화폐'],
    lead: '황금 무역로를 지키는 해양 왕국. 루브리카타의 왕실과 알타르나 성좌가 권위를 나누고, 드워프와 함께 발전시킨 정밀가공 기술이 광산과 공방을 잇는다.',
    cards: [
      ['역사','MARITIME HISTORY','황금항로를 둘러싼 경쟁','알비온과 150년에 걸쳐 항로와 항구를 다퉜다. 해상패권이 기운 뒤에도 황금선단은 수인대륙의 산 로사에서 금과 은, 희귀 광물을 싣고 본국으로 향한다.'],
      ['정치와 통치','CROWN & FAITH','국왕과 알타르나 성좌','국왕은 세속의 일을 다스린다. 성좌는 프리모르디아 신앙을 바탕으로 왕권에 정당성을 부여하고 그 행사에 관여한다.'],
      ['경제와 화폐','MINES & WORKSHOPS','금광에서 공방까지','광산에서 나온 금속, 포도밭의 수확물, 드워프와의 기술 교류가 에스파다의 내륙 경제를 떠받친다.']]
  },
  nevado: {
    facts:['지리','통치 구조','군사 전통','주요 산업'],
    lead:'대륙의 남북을 잇는 고개마다 장창병이 선다. 산 너머에서 경쟁하는 왕국들도 차관을 얻거나 계약을 공증받을 때면 네바도를 찾는다.',
    cards:[
      ['군사와 해상 활동','MOUNTAIN DEFENCE','고개를 지키는 장창병','기병이 속도를 내기 어려운 산길은 네바도 창병의 전장이다. 험준한 고개가 작은 대공국의 방어선을 이룬다.'],
      ['법과 치안','LAW & CONTRACT','국경을 건너는 공증','계약과 신분, 소유권을 증명하려는 이들이 네바도를 찾는다. 국제 교역에서 이곳의 공증은 국경을 넘어 효력을 발휘한다.'],
      ['경제와 화폐','BANKING & CREDIT','경쟁국이 찾는 같은 은행','왕국과 귀족, 상단은 이곳에 자산을 맡기고 차관을 얻는다. 서로 경쟁하는 나라들과 거래할 수 있어야 네바도의 중립에도 실익이 있다.']]
  },
  boregne: {
    facts:['수도','정치체제','국가적 위상','대표 산물'],
    lead:'네바도 산맥 북쪽 평야에서는 기병을 기르고, 수도 오르세인에서는 궁정의 유행을 만든다. 향수와 예복, 왕의 총애를 좇는 경쟁이 귀족을 궁정에 붙들어 둔다.',
    cards:[
      ['역사','COURT & CROWN','반란 이후의 궁정','귀족 반란을 겪은 왕은 귀족들을 궁정으로 불러들였다. 이제 가문의 위신은 궁정 의례와 사치를 감당하는 데에도 달려 있다.'],
      ['경제와 화폐','ROYAL WORKSHOPS','왕실 특허를 받은 공방','왕실은 고급 제조업에 특허와 후원을 내린다. 궁정에서 유행한 향수와 사치품은 보레뉴를 대표하는 상품이 된다.'],
      ['군사와 해상 활동','CAVALRY','평야에서 자란 기병 전통','탁 트인 북쪽 평야는 기병을 운용하기에 알맞다. 보레뉴는 아슈카리산 말을 사들여 육상 전력을 뒷받침한다.']]
  },
  ashkari: {
    facts:['수도','통치자','통치 가문','화폐'],
    lead:'자하르 대호와 강을 따라 도시가 들어서고, 초원과 고원에서는 가축 떼가 이동한다. 두 생활권을 잇는 술탄국에서 물을 보존하고 나누는 일은 신앙이자 생활의 규범이다.',
    cards:[
      ['경제와 화폐','LAKE & STEPPE','호숫가의 도시와 초원의 목축민','자하르 수계의 농업·어업·수운과 건조지대의 목축이 서로의 생계를 받친다.'],
      ['정치와 통치','SULTAN & COUNCILS','술탄, 데완, 쿠랄','술탄에게 최종 결정권이 있다. 중앙 귀족회의 데완과 부족장 협의체 쿠랄은 각기 다른 생활권의 이해를 국정에 반영한다.'],
      ['종교와 신앙','FAITH & CUSTOM','물을 나누는 관습','물을 아끼고 분배하는 방식에는 절제와 공존에 관한 믿음이 담겨 있다. 신앙과 생활관습이 만나는 자리다.']]
  },
  valen: {
    facts:['국호','구성','통치 구조','화폐'],
    lead:'북쪽 육로의 짐수레와 남쪽 바다의 상선이 만나는 반도. 한때 서로 싸우던 다섯 도시국가는 각자의 항구를 다스리면서 공동의 항로와 시장을 지킨다.',
    cards:[
      ['지리와 도시','PORTS & TRADE','반도의 다섯 도시국가','멜리온·오르테아·펠라스·세레네·네시아. 각 도시의 기록에서 항구와 배후지의 모습을 살펴볼 수 있다.'],
      ['정치와 통치','THE COUNCIL','다섯 도시가 함께 결정하는 일','도시마다 지켜 온 자치권이 있다. 연합 전체에 걸친 문제는 다섯 도시의 대표가 모이는 연합평의회에서 다룬다.'],
      ['법과 치안','HARBOUR LAW','항구에 들어선 배의 법','발렌의 항구에서 먼저 따지는 것은 선박의 출신보다 항구에서의 행동이다. 입항한 선원에게는 발렌법이 적용된다.']]
  },
  silvaren: {
    facts:['외국에서의 명칭','정치적 성격','주요 주민','주요 산업'],
    lead:'빙원과 침엽수림 아래, 화산의 열이 온천을 데운다. 인간과 엘프의 마을은 각자의 생활권을 지키며 약초와 물자를 나누고, 함께 결정할 일이 생기면 대표들을 보낸다.',
    cards:[
      ['지리와 도시','FORESTS & HOT SPRINGS','눈 덮인 산 아래의 에르덴','만년설과 화산지대, 숲과 온천이 한 섬에 공존한다. 에르덴의 정착지 기록에서 사람들이 살아가는 풍경으로 이어진다.'],
      ['정치와 통치','VILLAGE ASSEMBLIES','왕실 대신 마을 대표들','외국에서는 실바렌을 왕국이라 부른다. 실제로 공동의 사안을 조정하는 이들은 각 마을에서 나온 대표들이다.'],
      ['문화와 생활','REST & RECOVERY','사람이 쉬어 가는 숲','약초와 온천은 주민의 생활과 방문객의 요양을 잇는다. 몸과 마음이 회복될 수 있는 환경을 지키는 일이 공동체의 관심사다.']]
  }
};

export function renderNation(host, id, key, records, openRecord, makeZoomable) {
  const page = records[key], profile = profiles[id];
  const [, korean] = page.title.split(' | ');
  const country = {espada:'ESPADA',nevado:'NEVADO',ashkari:'ASHUKARI',valen:'VALEN',boregne:'BORÈGNE',silvaren:'SILVAREN'}[id];
  const source = document.createElement('div');
  source.innerHTML = page.html;
  const factRows = new Map([...source.querySelectorAll('tbody tr')].map(row => [...row.cells].map(cell => cell.textContent.trim())));
  host.innerHTML = '<div class="albion-hero"><div class="albion-heading"><span class="small-label"></span><h1></h1><p class="albion-lead"></p></div><figure class="albion-banner"><img><figcaption></figcaption></figure></div><dl class="albion-facts"></dl><section><div class="albion-section-head"><div><span class="small-label">START HERE · 먼저 읽기</span><h2></h2></div></div><div class="albion-feature-grid"></div></section><div class="albion-archive"><aside class="albion-index"><span class="small-label">THE ARCHIVE · 자료 목차</span></aside><article class="albion-overview-paper texture"><span class="small-label">THE NATIONAL RECORD · 국가 기록</span><h2></h2><div class="albion-core archive-text"></div></article></div>';
  const find = selector => host.querySelector(selector);
  find('.albion-heading .small-label').textContent = 'THE NATIONS · ' + korean;
  const title = find('h1');
  title.textContent = country;
  const form = {espada:'KINGDOM',nevado:'GRAND DUCHY',ashkari:'SULTANATE',valen:'MARITIME STATES',boregne:'ROYAUME'}[id];
  if (form) title.append(Object.assign(document.createElement('em'),{textContent:form}));
  find('.albion-lead').textContent = profile.lead;
  if (id === 'espada') find('.albion-heading').insertAdjacentHTML('beforeend','<a class="nation-link" href="#san-rosa">산 로사 항구 보기 ›</a>');
  const quotation = source.querySelector('blockquote');
  if (quotation?.textContent.trim()) {
    const motto = document.createElement('div');
    motto.className = 'albion-motto'; motto.textContent = quotation.textContent.trim();
    if (id === 'espada') motto.append(Object.assign(document.createElement('small'),{textContent:quotation.nextElementSibling.textContent}));
    find('.albion-heading').append(motto);
  }
  const flag = find('.albion-banner img');
  flag.alt = korean + ' 국기'; flag.src = page.plate;
  const flagLink = source.querySelector('.plate-link').cloneNode(false);
  flagLink.textContent = 'THE FLAG OF ' + country;
  find('figcaption').append(flagLink); makeZoomable(flag);
  source.querySelector('figure')?.remove();
  for (const label of profile.facts) {
    const item = document.createElement('div');
    item.append(Object.assign(document.createElement('dt'),{textContent:label}),Object.assign(document.createElement('dd'),{textContent:factRows.get(label)}));
    find('dl').append(item);
  }
  find('.albion-section-head h2').textContent = korean + ' · 먼저 읽을 세 가지 기록';
  const chapter = title => page.chapters.find(k=>records[k].title===title);
  for (const [topic,label,heading,description] of profile.cards) {
    const button = document.createElement('button');
    button.className = 'albion-feature';
    button.innerHTML = '<span class="small-label"></span><h3></h3><p></p><span>관련 기록 열기</span>';
    button.children[0].textContent=label; button.children[1].textContent=heading; button.children[2].textContent=description;
    button.onclick = () => openRecord(chapter(topic));
    find('.albion-feature-grid').append(button);
  }
  const paper = find('.archive-text');
  paper.append(...source.childNodes);
  find('.albion-overview-paper > h2').textContent = korean;
  function indexButton(text, action) {
    const button=document.createElement('button');
    button.textContent=text; button.onclick=action; find('aside').append(button);
  }
  for (const h of paper.querySelectorAll('h2')) {
    h.textContent=h.textContent.split('|').pop().trim();
    indexButton(h.textContent,()=>h.scrollIntoView());
  }
  for (const k of page.chapters) indexButton(records[k].title,()=>openRecord(k));
}
