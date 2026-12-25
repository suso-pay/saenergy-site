// 휴대폰: 위쪽 메뉴를 버튼으로 접는다. 스크립트가 없으면 메뉴가 그대로 펼쳐져 있다.
const top_ = document.querySelector('.top');
const nav = top_.querySelector('nav');
nav.id = 'menu';
const b = document.createElement('button');
b.type = 'button';
b.className = 'menu-btn';
b.setAttribute('aria-controls', 'menu');
const set = (open) => {
  top_.classList.toggle('open', open);
  b.setAttribute('aria-expanded', open);
  b.textContent = open ? '닫기' : '메뉴';
};
b.onclick = () => set(!top_.classList.contains('open'));
nav.before(b);
top_.classList.add('has-menu');
set(false);
nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && top_.classList.contains('open')) { set(false); b.focus(); } });
document.addEventListener('click', (e) => { if (!top_.contains(e.target) || e.target === top_) set(false); });
