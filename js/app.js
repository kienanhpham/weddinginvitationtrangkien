/* =====================================================================
   CẤU HÌNH — sửa thông tin thiệp ở đây (không cần đụng chỗ khác)
   ===================================================================== */
const C = {
  email: 'kiennguyenlulu@gmail.com',          // lời chúc + RSVP gửi về đây (qua FormSubmit)
  sides: {
    trai: {
      label: 'Nhà trai',
      event: 'Lễ thành hôn', day: '28', wd: 'CHỦ NHẬT', my: 'THÁNG 3 · 2027', date: '28.03.2027',
      lunar: 'Nhằm ngày 21 tháng 2 năm Đinh Mùi',
      time: '09:00', eatTime: '11:00',                  // giờ MẪU — thay giờ thật
      venue: 'Tư gia nhà trai',
      addr: 'Thôn Chi Đông 3, xã Quang Minh, TP Hà Nội',
      mapEmbed: 'https://maps.google.com/maps?q=21.205743,105.759437&z=16&output=embed',
      mapLink: 'https://www.google.com/maps?q=21.205743,105.759437',
      schedule: [['09:00','Đón khách'],['09:30','Lễ thành hôn'],['10:00','Lễ gia tiên'],['10:30','Chụp ảnh lưu niệm'],['11:00','Tiệc thân mật']],
      gift: { bank: '', account: '', owner: 'Nguyễn Trung Kiên', qr: 'img/qr-nhatrai.png' }
    },
    gai: {
      label: 'Nhà gái',
      event: 'Lễ ăn hỏi', day: '24', wd: 'THỨ NĂM', my: 'THÁNG 12 · 2026', date: '24.12.2026',
      lunar: 'Nhằm ngày 15 tháng 12 năm Bính Ngọ',
      time: '09:00', eatTime: '11:00',
      venue: 'Tư gia nhà gái',
      addr: 'Số nhà 125, tổ 3, đường Đông Lý, Yên Bình, Yên Bái, Lào Cai',
      mapEmbed: 'https://maps.google.com/maps?q=' + encodeURIComponent('125 đường Đông Lý, Yên Bình, Yên Bái, Lào Cai') + '&z=16&output=embed',
      mapLink: 'https://maps.app.goo.gl/6yiUEzfWRAck8dcc8',
      schedule: [['09:00','Đón khách'],['09:30','Lễ ăn hỏi'],['10:00','Lễ gia tiên'],['10:30','Chụp ảnh lưu niệm'],['11:00','Tiệc thân mật']],
      gift: { bank: '', account: '', owner: 'Phan Minh Trang', qr: 'img/qr-nhagai.png' }
    }
  },
  albumCount: 8            // img/album-1.jpg … album-8.jpg
};

/* ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const phone = $('#phone'), env = $('#env'), hint = $('#hint'), music = $('#music'), bgm = $('#bgm');
const scenes = $$('.scene');
let cur = 0, opened = false, busy = false, introTimer = null;

/* ---- co khung 390x844 theo màn hình ---- */
function fit() {
  const s = Math.min(innerWidth / 390, innerHeight / 844);
  document.documentElement.style.setProperty('--s', s.toFixed(4));
}
addEventListener('resize', fit); fit();

/* ---- tách chữ để hiện từng chữ ---- */
$$('[data-split]').forEach(el => {
  const t = el.textContent; el.textContent = '';
  [...t].forEach((ch, i) => { const sp = document.createElement('span'); sp.style.setProperty('--i', i); sp.textContent = ch; el.appendChild(sp); });
});

/* ---- dựng nội dung theo nhà trai / nhà gái ---- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const render = {
  place: k => { const s = C.sides[k]; return `<div class="blk" data-k="${k}">
    <div style="left:34px;top:168px;font-size:23px;color:#6e1a26">${esc(s.event)}</div>
    <div class="bigd" style="left:34px;right:auto;top:198px"><b>${s.day}</b><div class="dm"><span>${s.wd}</span><i>${s.my}</i><span style="font-size:15px;letter-spacing:.1em">${s.time}</span></div></div>
    <div class="c sub" style="top:736px;font-size:15.5px;padding:0 24px;font-style:italic;line-height:1.25">${esc(s.addr)}</div>
    <button class="lnk" data-map="${k}" style="top:786px">Xem đường đi →</button></div>`; },
  info: k => { const s = C.sides[k]; return `<div class="blk" data-k="${k}">
    <div class="bigd t" style="top:206px"><div class="dd"><span>${s.wd}</span><span style="font-size:15px">${s.date}</span><small>${esc(s.lunar)}</small></div><div class="big-time">${s.eatTime}</div></div>
    <div class="c" style="top:604px;font-size:24px;color:#6e1a26">${esc(s.venue)}</div>
    <div class="c sub" style="top:642px;font-size:15px;padding:0 26px;line-height:1.25">${esc(s.addr)}</div>
    <button class="lnk" data-map="${k}" style="top:700px">Xem đường đi →</button></div>`; },
  sched: k => { const s = C.sides[k]; return `<div class="blk" data-k="${k}"><ul class="sch" style="top:170px">${
    s.schedule.map((r, i) => `<li style="--i:${i}"><span>${r[0]}</span>${esc(r[1])}</li>`).join('')}</ul></div>`; }
};
$$('.slot').forEach(sl => { sl.style.cssText = 'position:absolute;inset:0'; sl.innerHTML = Object.keys(C.sides).map(k => render[sl.dataset.render](k)).join(''); });

/* ---- tab nhà trai / nhà gái (đồng bộ mọi cảnh) ---- */
function setSide(k) {
  phone.dataset.side = k;
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.side === k));
}
$$('.tabs button').forEach(b => b.addEventListener('click', () => setSide(b.dataset.side)));
setSide('trai');

/* ---- điều hướng cảnh ---- */
function hintText(i) { return i <= 1 ? 'Mở lời mời' : scenes[i].dataset.name; }
function setHint(i) {
  hint.classList.remove('show');
  setTimeout(() => {
    hint.innerHTML = hintText(i) + ' <span>→</span>';
    hint.classList.toggle('light', i === 0);
    if (opened) hint.classList.add('show');
  }, 350);
}
function show(i) {
  scenes.forEach((s, n) => s.classList.toggle('on', n === i));
  cur = i; setHint(i);
}
function go(i) {
  if (!opened || busy) return;
  clearTimeout(introTimer);
  if (i >= scenes.length) return restart();
  if (i < 0 || i === cur) return;
  busy = true; show(i); setTimeout(() => busy = false, 850);
}
const next = () => go(cur + 1), prev = () => go(cur - 1);
hint.addEventListener('click', next);

/* ---- mở thiệp / lặp lại ---- */
function openCard() {
  if (opened) return;
  opened = true;
  env.classList.add('open');
  show(0);
  hint.classList.add('show');
  music.classList.add('show');
  playMusic();
  window.Petals && Petals.start();
  introTimer = setTimeout(() => go(1), 5600);
}
$('#btnOpen').addEventListener('click', openCard);
env.addEventListener('click', e => { if (e.target === env) openCard(); });

function restart() {
  busy = true; opened = false;
  scenes.forEach(s => s.classList.remove('on'));
  hint.classList.remove('show');
  env.classList.remove('open'); env.classList.add('up'); void env.offsetWidth;
  env.classList.remove('up');
  setTimeout(() => { busy = false; openCard(); }, 1200);
}

/* ---- vuốt / lăn chuột / phím ---- */
let ty = null;
phone.addEventListener('touchstart', e => { ty = e.target.closest('.modal,input,textarea,iframe') ? null : e.touches[0].clientY; }, { passive: true });
phone.addEventListener('touchend', e => {
  if (ty === null) return; const d = ty - e.changedTouches[0].clientY; ty = null;
  if (Math.abs(d) > 55) d > 0 ? next() : prev();
}, { passive: true });
let wl = 0;
addEventListener('wheel', e => {
  if (e.target.closest('.modal')) return; const t = Date.now(); if (t - wl < 1000 || Math.abs(e.deltaY) < 20) return;
  wl = t; e.deltaY > 0 ? next() : prev();
}, { passive: true });
addEventListener('keydown', e => {
  if (e.target.closest('input,textarea')) return;
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});

/* ---- nhạc nền ---- */
let musicOn = true, noAudio = false;
$$('#bgm source').pop().addEventListener('error', () => { noAudio = true; music.classList.remove('show'); music.style.display = 'none'; });
function playMusic() { if (noAudio) return; bgm.volume = .7; bgm.play().catch(() => { musicOn = false; music.classList.add('off'); }); }
music.addEventListener('click', () => {
  if (bgm.paused) { bgm.play(); music.classList.remove('off'); } else { bgm.pause(); music.classList.add('off'); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) bgm.pause(); else if (opened && !music.classList.contains('off')) bgm.play().catch(() => {}); });

/* ---- popup ---- */
const openModal = id => $('#' + id).classList.add('on');
const closeModals = () => $$('.modal').forEach(m => m.classList.remove('on'));
$$('[data-close]').forEach(b => b.addEventListener('click', closeModals));
$$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModals(); }));
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200); };

/* bản đồ */
phone.addEventListener('click', e => {
  const b = e.target.closest('[data-map]'); if (!b) return;
  const s = C.sides[b.dataset.map];
  $('#mapTitle').textContent = s.venue + ' — ' + s.label;
  $('#mapFrame').src = s.mapEmbed; $('#mapAddr').textContent = s.addr; $('#mapLink').href = s.mapLink;
  openModal('mapModal');
});
/* quà mừng */
$$('[data-gift]').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.gift, s = C.sides[k], g = s.gift; setSide(k);
  $('#giftTitle').textContent = 'Mừng cưới — ' + s.label;
  const qr = $('#giftQr'); qr.innerHTML = '';
  const img = new Image(); img.alt = 'QR'; img.onload = () => qr.appendChild(img); img.onerror = () => qr.textContent = 'Mã QR sẽ cập nhật'; img.src = g.qr;
  $('#giftRows').innerHTML =
    `<div class="row"><b>Ngân hàng:</b> ${esc(g.bank || 'Đang cập nhật')}</div>
     <div class="row"><b>Số tài khoản:</b> ${esc(g.account || 'Đang cập nhật')}</div>
     <div class="row"><b>Chủ tài khoản:</b> ${esc(g.owner || 'Đang cập nhật')}</div>`;
  openModal('giftModal');
}));
/* album */
const th = $('#albTh'), big = $('#albBig');
for (let i = 1; i <= 4; i++) {
  const b = document.createElement('button'); b.innerHTML = `<img src="img/album-${i}.jpg" alt="">`; if (i === 1) b.classList.add('on');
  b.addEventListener('click', () => { $$('button', th).forEach(x => x.classList.remove('on')); b.classList.add('on'); big.style.opacity = 0; setTimeout(() => { big.src = `img/album-${i}.jpg`; big.style.opacity = 1; }, 250); });
  th.appendChild(b);
}
$('#btnMore').addEventListener('click', () => {
  const g = $('#lbGrid'); if (!g.children.length) for (let i = 1; i <= C.albumCount; i++) { const im = new Image(); im.src = `img/album-${i}.jpg`; im.loading = 'lazy'; g.appendChild(im); }
  openModal('lbModal');
});
/* viết chữ 囍 ở cảnh lời chúc */
new MutationObserver(() => {
  const on = $('#s9').classList.contains('on'), ink = $('#wishInk');
  ink.style.animation = 'none'; void ink.offsetWidth;
  if (on) ink.style.animation = 'kWrite 2s steps(14,end) 1.7s both'; else ink.style.clipPath = 'inset(0 100% 0 0)';
}).observe($('#s9'), { attributes: true, attributeFilter: ['class'] });
$('#btnWish').addEventListener('click', () => openModal('wishModal'));

/* ---- gửi form về Gmail (FormSubmit.co) ---- */
async function send(fields) {
  const body = Object.assign({ _subject: 'Thiệp cưới Trung Kiên & Minh Trang', _template: 'table', _captcha: 'false' }, fields);
  try { const log = JSON.parse(localStorage.getItem('thiep-log') || '[]'); log.push(Object.assign({ at: new Date().toISOString() }, fields)); localStorage.setItem('thiep-log', JSON.stringify(log)); } catch (_) {}
  const r = await fetch('https://formsubmit.co/ajax/' + C.email, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || String(j.success) === 'false') throw new Error(j.message || 'send failed');
}
function bindForm(form, btn, build, okMsg, after) {
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (form._hp !== undefined) return;
    if ($('input[name=_honey]', form).value) return;
    const label = btn.textContent; btn.disabled = true; btn.textContent = 'Đang gửi…';
    try { await send(build(new FormData(form))); toast(okMsg); form.reset(); after && after(); }
    catch (err) { toast('Chưa gửi được, bạn thử lại nhé'); }
    btn.disabled = false; btn.textContent = label;
  });
}
bindForm($('#rsvpForm'), $('#rsBtn'), f => ({ 'Loại': 'XÁC NHẬN THAM DỰ', 'Họ tên': f.get('name'), 'Tham dự': f.get('attend'), 'Lời nhắn': f.get('message') || '(không có)' }), 'Đã gửi hồi đáp. Cảm ơn bạn!');
bindForm($('#wishForm'), $('#wBtn'), f => ({ 'Loại': 'LỜI CHÚC', 'Họ tên': f.get('name'), 'Lời chúc': f.get('message') }), 'Lời chúc đã được gửi. Cảm ơn bạn!', closeModals);

/* cho phép gõ trong form mà không bị phím mũi tên/space chuyển cảnh: đã chặn ở keydown */
