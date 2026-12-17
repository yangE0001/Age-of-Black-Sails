// Layout for existing nation routes. The archive renderer owns the text, links and plates.
const realms = {
  albion:['알비온','IMPERIAL ARCHIVES','✦','assets/albion-flag.webp'],
  boregne:['보레뉴','ROYAUME DE BORÈGNE','⚜','assets/realm-boregne.webp'],
  espada:['에스파다','KINGDOM OF ESPADA','✠','assets/realm-espada.png'],
  nevado:['네바도','GRAND DUCHY OF NEVADO','❄','assets/realm-nevado.webp'],
  silvaren:['실바렌','SILVAREN','❧','assets/realm-silvaren.webp'],
  valen:['발렌','VALEN MARITIME STATES','✧','assets/realm-valen.png'],
  ashkari:['아슈카리','ASHUKARI SULTANATE','☀','assets/realm-ashkari.png']
};
const styles = document.createElement('link');
styles.rel = 'stylesheet';
styles.href = new URL('../css/realms.css?v=1',import.meta.url).href;
document.head.append(styles);
const el = (tag, cls, text='') => Object.assign(document.createElement(tag),{className:cls,textContent:text});
const romans = 'I II III IV V VI VII VIII IX X XI XII'.split(' ');
const mobile = matchMedia('(max-width: 800px)');
export const flagPath = id => realms[id][3];

function switcher(view,id) {
  let bar = view.querySelector('.realm-switch');
  if (!bar) {
    bar = el('nav','realm-switch');
    bar.setAttribute('aria-label','국가별 기록');
    for (const [key,[name]] of Object.entries(realms)) {
      const a = el('a','',name);
      a.href = '#nation-' + key;
      bar.append(a);
    }
    view.prepend(bar);
  }
  for (const a of bar.children) {
    if (a.hash === '#nation-'+id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
}

function indexMenu(index) {
  if (!index || index.querySelector('.realm-toggle')) return;
  const toggle=el('button','realm-toggle','☰　기록 목차');
  toggle.type='button';
  function expand(on) {
    index.classList.toggle('expanded',on);
    toggle.setAttribute('aria-expanded',String(on));
    index.scrollTop=0;
  }
  toggle.onclick=()=>expand(!index.classList.contains('expanded'));
  index.prepend(toggle);
  expand(false);
  if (index.dataset.bound) return;
  index.dataset.bound='true';
  index.addEventListener('click',e=>{
    if (mobile.matches && !e.target.closest('.realm-toggle')) {
      index.classList.remove('expanded');
      index.querySelector('.realm-toggle')?.setAttribute('aria-expanded','false');
      index.scrollTop=0;
    }
  },true);
  index.addEventListener('keydown',e=>{
    if(e.key==='Escape' && index.classList.contains('expanded')) {
      const control=index.querySelector('.realm-toggle');
      control.click(); control.focus();
    }
  });
}

export function overview(id,host,makeZoomable) {
  const view=document.getElementById('nation-detail');
  view.dataset.realm=id;
  switcher(view,id);
  const cover=view.querySelector('#nation-cover-image');
  makeZoomable(cover);
  cover.parentElement.setAttribute('aria-label',cover.alt+' 확대 보기');
  const hero=host.querySelector('.albion-hero');
  let flagButton=view.querySelector('.realm-flag');
  if(!flagButton) {
    flagButton=el('button','realm-flag','국기 보기　⤢');
    view.querySelector('.crumb').append(flagButton);
  }
  flagButton.onclick=()=>host.querySelector('.albion-banner .zoomable-photo').click();
  if(hero.dataset.styled) return;
  hero.dataset.styled='yes';
  const heading=hero.querySelector('.albion-heading');
  const title=heading.querySelector('h1');
  const name=host.querySelector('.albion-overview-paper > h2').textContent;
  const english=heading.querySelector('.small-label');
  english.classList.add('realm-orn');
  english.textContent=realms[id][1];
  title.textContent=name;
  const lead=hero.querySelector('.albion-lead');
  const facts=host.querySelector('.albion-facts');
  facts.after(lead);
  if (id!=='albion') title.after(el('div','realm-mark',realms[id][2]));
  else {
    const motto=heading.querySelector('.albion-motto');
    motto.prepend(motto.querySelector('small'));
    const paths=["M3 28H29M5 25H27M7 22V13M13 22V13M19 22V13M25 22V13M3 10L16 3L29 10Z", "M6 23L3 8L11 15L16 5L21 15L29 8L26 23ZM6 20H26M7 26H25", "M16 2L28 6V15Q27 24 16 30Q5 24 4 15V6ZM16 7L18 12L23 14L18 16L16 22L14 16L9 14L14 12Z", "M16 3A13 13 0 1 0 16.1 3M16 6A10 10 0 1 0 16.1 6M16 9L18 14L23 16L18 18L16 23L14 18L9 16L14 14Z"];
    [...facts.children].forEach((cell,i)=>{
      const icon=el('span','fact-icon');
      icon.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+paths[i]+'"/></svg>';
      cell.prepend(icon);
    });
  }
  const banner=hero.querySelector('.albion-banner');
  banner.querySelector('img').src=flagPath(id);
  const extra=el('details','realm-guides');
  const summary=el('summary','');
  const section=host.querySelector('.albion-feature-grid').parentElement;
  section.before(extra);
  summary.append(section.querySelector('.albion-section-head h2'));
  extra.append(summary,section);
  // Keep the original flag, its source caption and all three introductory cards.
  extra.before(banner);
  const index=host.querySelector('.albion-index');
  if(id==='albion'){
    const treaty=el('button','','알비온–발렌 해상방위협정');
    treaty.dataset.albionTopic='treaty';index.append(treaty);
  }
  indexMenu(index);
  host.querySelector('.albion-overview-paper > .small-label').classList.add('realm-orn');
}

// Resolve deep links directly, even when no parent page was visited first.
export function recordRealm(key,records,roots) {
  for(const [id,root] of Object.entries(roots)){
    const page=records[root];
    if(key===root || page?.chapters?.includes(key) || page?.cities?.includes(key)) return id;
  }
  return null;
}

export function chapter(view,id,paper,title,order,active,open,makeZoomable) {
  view.dataset.realm=id;
  switcher(view,id);
  const pos=order.indexOf(active);
  const label=el('div','realm-orn',(pos>=0?romans[pos]+' · ':'')+realms[id][1]);
  const heading=el('h2','realm-title',title);
  paper.prepend(label,heading);
  for(const image of paper.querySelectorAll('img:not([hidden])')) {
    if (!image.closest('a,button')) makeZoomable(image);
  }
  indexMenu(view.querySelector('.albion-index'));
  if(pos<0) return;
  const pager=el('div','realm-pager');
  for (const step of [-1,1]) {
    const button=el('button','',step<0?'‹ 이전 기록':'다음 기록 ›');
    button.onclick=()=>open(order[(pos+step+order.length)%order.length]);
    pager.append(button);
  }
  paper.append(pager);
}
