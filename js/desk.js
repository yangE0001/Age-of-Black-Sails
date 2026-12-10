const repo = 'https://api.github.com/repos/yangE0001/Age-of-Black-Sails';
const file = '/contents/data/lorebook.json';
const byId = id => document.getElementById(id);
const status = message => { byId('desk-status').textContent = message; };
let token = '';
let book;
let sha;
let selected;

async function api(path, options = {}) {
  const result = await fetch(repo + path, {
    ...options, cache: 'no-store',
    headers: {Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json'}
  });
  if (!result.ok) throw new Error(result.status === 409 || result.status === 422
    ? '다른 변경이 먼저 저장됐어요. 원고를 복사하고 다시 로그인해 최신 버전을 확인하세요.'
    : 'GitHub 요청 실패 (' + result.status + '). 계정과 토큰의 저장소 권한을 확인하세요.');
  return result.json();
}
function edit(id) {
  selected = id;
  const entry = book.entries[id];
  byId('entry-name').value = entry?.comment || '';
  byId('entry-keys').value = entry?.key.join(', ') || '';
  byId('entry-source').value = entry?.content || '';
  byId('entry-content').value = entry?.content || '';
  byId('entries').value = id ?? '';
}
function refresh(id) {
  const menu = byId('entries');
  menu.replaceChildren(new Option('새 항목', ''));
  for (const [key, entry] of Object.entries(book.entries)) menu.add(new Option(entry.comment, key));
  edit(id);
}
function logout() {
  token = ''; book = null; sha = null;
  byId('desk').hidden = true; byId('desk-login').hidden = false;
  byId('desk-token').value = '';
  for (const id of ['entry-name','entry-keys','entry-source','entry-content']) byId(id).value = '';
  byId('entries').replaceChildren(); status('');
}
byId('logout').onclick = logout;
byId('desk-login').onsubmit = async event => {
  event.preventDefault();
  const submit = event.currentTarget.querySelector('button');
  submit.disabled = true;
  token = byId('desk-token').value.trim();
  try {
    const metadata = await api('');
    if (!metadata.permissions?.admin) throw new Error('이 저장소 관리자 계정이 필요합니다.');
    const snapshot = await api(file + '?ref=main');
    const bytes = Uint8Array.from(atob(snapshot.content), c => c.charCodeAt(0));
    book = JSON.parse(new TextDecoder().decode(bytes)); sha = snapshot.sha;
    refresh(Object.keys(book.entries)[0]);
    byId('desk-token').value = ''; byId('desk-login').hidden = true; byId('desk').hidden = false;
    status('최신 배포본을 열었어요.');
  } catch (error) { logout(); status(error.message); }
  finally { submit.disabled = false; }
};
byId('entries').onchange = event => edit(event.target.value);
byId('new-entry').onclick = () => edit('');
byId('generate').onclick = () => {
  const name = byId('entry-name').value.trim();
  const source = byId('entry-source').value.trim();
  if (!name || !source) return status('항목 이름과 설정 원문을 입력하세요.');
  const sentences = source.split(/(?<=[.!?。])\s+|\n+/u).filter(Boolean);
  byId('entry-content').value = sentences.slice(0,3).join(' ');
  const keys = new Set(name.split(/\s*[|·()]\s*/u).filter(Boolean));
  for (const match of source.matchAll(/([가-힣]{2,})\s*\(([A-Za-z][A-Za-z -]+)\)/gu)) {
    keys.add(match[1]); keys.add(match[2]);
  }
  for (const entry of Object.values(book.entries)) {
    for (const key of entry.key) if (key.length >= 2 && source.includes(key)) keys.add(key);
  }
  byId('entry-keys').value = [...keys].slice(0,10).join(', ');
  status('원문에서 요약과 키워드를 추렸어요. 검토한 뒤 저장하세요.');
};
byId('publish-entry').onclick = async event => {
  const button = event.currentTarget;
  const comment = byId('entry-name').value.trim();
  const content = byId('entry-content').value.trim();
  const key = [...new Set(byId('entry-keys').value.split(',').map(k=>k.trim()).filter(Boolean))];
  if (!token || !comment || !content || !key.length) return status('이름, 본문, 키워드가 필요합니다.');
  button.disabled = true;
  try {
    const uid = selected ? Number(selected) : Math.max(-1,...Object.keys(book.entries).map(Number))+1;
    const entry = {...(book.entries[uid] || {keysecondary:[],constant:false,selective:true,order:100,position:0,disable:false,probability:100,useProbability:true}),uid,comment,content,key};
    const next = {...book,entries:{...book.entries,[uid]:entry}};
    const bytes = new TextEncoder().encode(JSON.stringify(next,null,1));
    const encoded = btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''));
    const saved = await api(file, {method:'PUT',body:JSON.stringify({message:'로어북 갱신 · '+comment,branch:'main',sha,content:encoded})});
    book = next; sha = saved.content.sha; refresh(String(uid));
    status('저장했어요. GitHub Pages 배포가 끝나면 다운로드에 반영됩니다.');
  } catch (error) { status(error.message); }
  finally { button.disabled = false; }
};

byId('export-book').onclick = () => {
  if (!book) return;
  const link = document.createElement('a');
  const url = URL.createObjectURL(new Blob([JSON.stringify(book,null,1)], {type:'application/json'}));
  link.href = url;
  link.download = 'Age-of-Black-Sails-' + sha.slice(0,8) + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
