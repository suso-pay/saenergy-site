// 스크롤하면 내용이 아래에서 살짝 올라오며 나타난다.
// 스크립트가 없거나 "동작 줄이기"를 켠 기기에서는 처음부터 전부 보인다(web/style.css 의 "움직임" 부분).
(() => {
  if (!('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // 충전소 카드(#list 안의 li)는 1분마다 다시 그려지므로 목록 통째로 건다.
  const targets = document.querySelectorAll([
    '.sec h2', '.sec .intro', '.chain li', '.goal', '.areas>li', '.shift>div', '.evbox',
    '.shots li', '#list', '.split div', '.regions', '.supply-photo', '.flow li', '.hp',
    '.dnh', '.first', '.mile>h3', '.mile>p', '.mile li', '.part-h', '.fleet>li', '.corp',
    '.labcard>div', '.hist li', '.safe li', '.offices>div', '.closing .wrap>*',
  ].join(','));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      // 화면에 들어왔거나, 메뉴로 건너뛰어 이미 위로 지나간 것은 바로 보여 준다.
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach((el) => {
    // 나란히 있는 항목은 조금씩 늦춰 차례로 나타나게 한다.
    const i = Math.min([...el.parentElement.children].indexOf(el), 4);
    if (el.matches('li, .shift>div, .split div')) el.style.setProperty('--d', i * 70 + 'ms');
    el.classList.add('rv');
    io.observe(el);
  });
  document.documentElement.classList.add('js');
})();
