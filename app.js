// 직접 운영하는 충전소: 영업시간이나 휴무일이 바뀌면 이 목록만 고친다.
// open: [시작, 끝] 분 단위 구간, off: 휴무 요일(0=일), check: 휴무 여부를 전화로 확인할 요일
const t = (h, m = 0) => h * 60 + m;
const stations = [
  { name: '수소충전소 평화', photo: 'pyeonghwa', since: '2021년부터 운영', hours: '08:00 – 20:00', note: '연중무휴, 평화주유소와 같은 자리', addr: '경기 평택시 현덕면 서해로 504', tel: '031-681-0094', open: [[t(8), t(20)]], off: [] },
  { name: '이천 덕평', photo: 'deokpyeong', since: '2024년 8월 12일부터 운영', hours: '08:00 – 19:00', note: '점심 12:00 – 13:00, 수요일 휴무', addr: '경기 이천시 마장면 각평리 산21-3 (덕평휴게소 강릉 방향)<br>국도로 오실 때: 이천시 호법면 단천리 4-2', query: '덕평휴게소 강릉방향 수소충전소', tel: '031-638-8114', open: [[t(8), t(12)], [t(13), t(19)]], off: [3] },
  { name: '서울 강동', photo: 'gangdong', since: '2026년 11월부터 운영', hours: '05:30 – 20:00', note: '<strong>승용차 충전은 09:30에 시작합니다</strong><br>상용차·버스 05:30 – 09:30<br>승용차 09:30 – 20:00<br>매주 일요일 휴무', openLabel: '지금 승용차 중심 충전', addr: '서울 강동구 상일동 443-9', tel: '02-3013-3220', early: t(5, 30), open: [[t(9, 30), t(20)]], off: [0] },
  // 개소하면 soon 을 지우고 hours, note, open, off 를 채운다
  { name: '평택 동방', photo: 'dongbang', since: '', soon: true, hours: '2027년 1월 개소', note: '', addr: '경기 평택시 신장동 75-1', tel: '031-666-2747', open: [], off: [] },
];

function state(s) {
  if (s.soon) return ['', false];
  const now = new Date(Date.now() + 9 * 3600e3); // 한국 시간
  const day = now.getUTCDay();
  const min = now.getUTCHours() * 60 + now.getUTCMinutes();
  if (s.off.includes(day)) return ['오늘 휴무', false];
  if ((s.check || []).includes(day)) return ['영업 여부 전화 확인', false];
  if (s.open.some(([a, b]) => min >= a && min < b)) return [s.openLabel || '지금 영업시간', true];
  if (s.early && min >= s.early && min < s.open[0][0]) return ['지금 상용차·버스만 충전', true];
  if (s.open.length > 1 && min >= s.open[0][1] && min < s.open[1][0]) return ['점심시간', false];
  return ['영업시간 아님', false];
}

function draw() {
  document.getElementById('list').innerHTML = stations.map((s) => {
    const [label, on] = state(s);
    const url = 'https://map.naver.com/p/search/' + encodeURIComponent(s.query || s.addr);
    return `<li>
      <img class="phone-only" src="/photo/${({"pyeonghwa":"pyeonghwa.webp","deokpyeong":"deokpyeong.webp","gangdong":"gangdong.webp","dongbang":"dongbang.webp","ev":"ev.webp","t450":"t450.webp","tube":"tube.webp","parcel":"parcel.webp","carrier":"carrier.webp","kogas-tech":"kogas-tech.png"})[s.photo]||s.photo}" width="726" height="318" alt="" loading="lazy" onerror="this.remove()">
      <h3>${s.name}<span class="state${on ? ' on' : ''}">${label}</span></h3>
      <p class="hours">${s.hours}</p>
      <p class="note">${s.note}</p>
      <p class="addr">${s.addr}</p>
      ${s.tel ? `<p class="addr">전화 <a class="tel" href="tel:${s.tel.replace(/-/g, '')}">${s.tel}</a></p>` : ''}
      <p class="addr phone-only">${s.since}</p>
      <a class="map" href="${url}" target="_blank" rel="noopener" aria-label="${s.name} 지도 보기">지도 보기</a>
    </li>`;
  }).join('');
}
draw();
setInterval(draw, 60000);
