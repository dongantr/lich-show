{
const $ = id => document.getElementById(id);
const tien = n => n.toLocaleString('vi-VN') + 'đ';
const luu = (kho, k, v) => { try { kho().setItem(k, JSON.stringify(v)); } catch {} };
const doc = (kho, k) => { try { return JSON.parse(kho().getItem(k)) || {}; } catch { return {}; } };
const LAU = () => localStorage, TAM = () => sessionStorage;

// ---- sóng nhạc trên màn LED của tranh
$('song').setAttribute('d', Array.from({ length: 19 }, (_, i) => {
  const h = 10 + 38 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45));
  return `M${631 + i * 11} ${188 - h}V${188 + h}`;
}).join(''));

// màn hẹp: mở tranh ngay chỗ sân khấu
const cuon = document.querySelector('.cuon');
cuon.scrollLeft = cuon.scrollWidth * .505 - cuon.clientWidth / 2;

// ---- hình vẽ 9 món: v = vàng, n = ngọc, m = mực
const v = '#FFB13D', n = '#2FA9BD', m = '#07161C';
const HINH = {
  tui: `<path d="M8 26H172V42H8Z" fill="${m}"/><path d="M30 42H150V92Q150 112 130 112H50Q30 112 30 92Z" fill="${v}"/><path d="M42 62H84V104H42ZM96 62H138V104H96Z" fill="${n}"/><path d="M52 62V34M60 62V24M108 62V38" stroke="${m}" stroke-width="6"/><path d="M42 74H84M96 74H138" stroke="${m}" stroke-width="3"/>`,
  den: `<path d="M30 84C30 8 150 8 150 84" fill="none" stroke="${m}" stroke-width="13"/><rect x="50" y="54" width="80" height="50" rx="8" fill="${v}"/><circle cx="90" cy="79" r="17" fill="${n}"/><circle cx="64" cy="70" r="6" fill="${n}"/><circle cx="116" cy="70" r="6" fill="${n}"/><circle cx="64" cy="89" r="6" fill="${n}"/><circle cx="116" cy="89" r="6" fill="${n}"/>`,
  gang: `<path d="M58 84 38 62Q32 50 42 47 48 46 54 54L62 62V28Q62 20 69 20T76 28V56H79V18Q79 10 86 10T93 18V56H96V22Q96 14 103 14T110 22V58H113V36Q113 28 120 28T127 36V82Q126 94 118 98H62Z" fill="${n}"/><path d="M62 28Q62 20 69 20T76 28V40H62ZM79 18Q79 10 86 10T93 18V34H79ZM96 22Q96 14 103 14T110 22V36H96ZM113 36Q113 28 120 28T127 36V46H113Z" fill="${v}"/><path d="M58 98H122V114H58Z" fill="${m}"/>`,
  tai: `<path d="M50 84V48Q52 26 66 26T82 48V84Q66 94 50 84ZM98 84V48Q100 26 114 26T130 48V84Q114 94 98 84Z" fill="${v}"/><path d="M50 72Q66 82 82 72V84Q66 94 50 84ZM98 72Q114 82 130 72V84Q114 94 98 84Z" fill="${n}"/>`,
  but: `<path d="M14 50H104V74H14Q8 62 14 50Z" fill="${v}"/><path d="M104 54H138V70H104Z" fill="${m}"/><path d="M138 59H172V65H138Z" fill="${m}"/><rect x="34" y="56" width="34" height="12" fill="${n}"/><circle cx="86" cy="62" r="6" fill="${n}"/>`,
  tuavit: `<rect x="10" y="44" width="76" height="36" rx="13" fill="${v}"/><path d="M22 56H74M22 68H74" stroke="${n}" stroke-width="5"/><path d="M86 56H150L170 59V65L150 68H86Z" fill="${m}"/>`,
  jack: `<rect x="18" y="38" width="62" height="48" rx="5" fill="${m}"/><rect x="80" y="44" width="54" height="36" fill="${v}"/><rect x="134" y="50" width="26" height="24" rx="3" fill="${m}"/><path d="M92 44V80M104 44V80M116 44V80" stroke="${n}" stroke-width="4"/><g fill="${n}"><circle cx="38" cy="52" r="5"/><circle cx="38" cy="72" r="5"/><circle cx="56" cy="62" r="5"/></g>`,
  day: `<path d="M76 88H172V106H76Z" fill="${v}"/><circle cx="76" cy="62" r="44" fill="${v}"/><circle cx="76" cy="62" r="33" fill="none" stroke="${n}" stroke-width="4"/><circle cx="76" cy="62" r="23" fill="none" stroke="${n}" stroke-width="4"/><circle cx="76" cy="62" r="13" fill="#fff"/>`,
  keo: `<path d="M44 30H112V94H44Z" fill="${m}"/><ellipse cx="44" cy="62" rx="24" ry="32" fill="${m}"/><ellipse cx="112" cy="62" rx="24" ry="32" fill="${m}"/><ellipse cx="112" cy="62" rx="20" ry="27" fill="${v}"/><ellipse cx="112" cy="62" rx="13" ry="18" fill="${n}"/><path d="M44 94H20L14 108H92L98 94Z" fill="${m}"/>`,
};
$('mon').innerHTML = MON.map(n => `<div class="nhom"><h3>${n.nhom}</h3><ul>${n.mon.map(x =>
  `<li><svg viewBox="0 0 180 120" aria-hidden="true">${HINH[x.hinh] || ''}</svg><b>${x.ten}</b>${x.loai}</li>`).join('')}</ul></div>`).join('');
$('bo').innerHTML = BO.map(b => `<div><h3>${b.ten}, ${b.so}</h3><p class="gia">${b.gia ? tien(b.gia) : 'Hỏi giá'}${b.gia ? '<small>Giá dự kiến, chưa gồm ship. Nhận đặt trước.</small>' : ''}</p><p>${b.mota}</p><button type="button" data-ma="${b.ma}">Hỏi bộ này</button></div>`).join('');
$('tim').innerHTML = TIM_HANG.map(t => `<button type="button" data-ma="${t.ma}"><b>${t.ten}</b><span>${t.mota}</span><i>Báo tôi</i></button>`).join('');

// ---- tin nhắn hỏi hàng: { mã: số lượng }. Chỉ bộ đồ nghề có số lượng lớn hơn 1.
const TEN = { ...MUC_KHAC }, GIA = {};
BO.forEach(b => { TEN[b.ma] = `${b.ten}, ${b.so}`; GIA[b.ma] = b.gia; });
TIM_HANG.forEach(t => TEN[t.ma] = 'Báo khi có hàng: ' + t.ten);
const chon = {};
for (const [k, v] of Object.entries(doc(LAU, 'hoi-hang'))) if (TEN[k] && v > 0) chon[k] = k in GIA ? Math.floor(v) || 1 : 1;
const nhan = b => b.querySelector('i') || b;
const GOC = new Map([...document.querySelectorAll('[data-ma]')].map(b => [b, nhan(b).textContent]));
const O = ['ten', 'sdt', 'ghi'];
const nhap = doc(TAM, 'hoi-hang-nhap');
O.forEach(i => $(i).value = typeof nhap[i] === 'string' ? nhap[i] : '');

const tong = () => Object.keys(chon).reduce((a, k) => a + (GIA[k] || 0) * chon[k], 0);
function soan() {
  const v = i => $(i).value.trim();
  luu(TAM, 'hoi-hang-nhap', Object.fromEntries(O.map(i => [i, $(i).value])));
  $('tin').value = ['Chào An, mình muốn hỏi:', ...Object.keys(chon).map(k => `- ${TEN[k]}${k in GIA ? ` x ${chon[k]}` : ''}`),
    tong() && `Tạm tính: ${tien(tong())}, chưa gồm ship`, v('ghi') && 'Ghi chú: ' + v('ghi'), v('ten') && 'Tên: ' + v('ten'), v('sdt') && 'Liên hệ: ' + v('sdt')].filter(Boolean).join('\n');
}
function ve() {
  const ks = Object.keys(chon);
  luu(LAU, 'hoi-hang', chon);
  $('dem').hidden = !ks.length; $('dem').textContent = ks.length;
  $('ds').innerHTML = ks.map(k => `<li><span>${TEN[k]}</span>${k in GIA
    ? `<button type="button" data-k="${k}" data-d="-1" aria-label="Bớt một ${TEN[k]}">−</button>${chon[k]}<button type="button" data-k="${k}" data-d="1" aria-label="Thêm một ${TEN[k]}">+</button>`
    : `<button type="button" data-k="${k}" data-d="-1" aria-label="Bỏ ${TEN[k]}">×</button>`}</li>`).join('')
    + (tong() ? `<li><span>Tạm tính, chưa gồm ship</span><b id="tong">${tien(tong())}</b></li>` : '')
    || '<li class="khong">Chưa chọn món nào. Bạn cũng có thể viết thẳng vào ô ghi chú.</li>';
  GOC.forEach((chu, b) => { const co = b.dataset.ma in chon; b.setAttribute('aria-pressed', co); nhan(b).textContent = co ? 'Đã thêm, bấm để bỏ' : chu; });
  soan();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const { ma, k, d } = b.dataset;
  if (ma) { if (ma in chon) delete chon[ma]; else chon[ma] = 1; ve(); }
  else if (k) {
    chon[k] += +d; if (chon[k] < 1) delete chon[k]; ve();
    ($('ds').querySelector(`[data-k="${k}"][data-d="${d}"]`) || $('ghi')).focus({ preventScroll: true });
  }
});
$('f').addEventListener('input', soan);
$('f').addEventListener('submit', async e => {
  e.preventDefault();
  if (!Object.keys(chon).length && !$('ghi').value.trim()) { $('bao').textContent = 'Chọn một món ở trên hoặc viết vào ghi chú trước.'; return; }
  try { await navigator.clipboard.writeText($('tin').value); $('bao').textContent = LIEN_HE.zalo ? 'Đã chép. Mở Zalo rồi dán vào khung chat.' : 'Đã chép tin nhắn.'; }
  catch { $('tin').focus(); $('tin').select(); $('bao').textContent = 'Máy không cho chép tự động. Tin nhắn đã được bôi đen, bạn chép bằng tay.'; }
});

// ---- checklist, nhớ theo tên việc nên đổi thứ tự không bị lệch
const tich = doc(LAU, 'checklist');
$('cl').innerHTML = CHECKLIST.map(n => `<fieldset><legend>${n.nhom}</legend>${n.viec.map(v => `<label><input type="checkbox" value="${v}"${tich[v] ? ' checked' : ''}><span>${v}</span></label>`).join('')}</fieldset>`).join('');
$('cl').addEventListener('change', e => { if (e.target.checked) tich[e.target.value] = 1; else delete tich[e.target.value]; luu(LAU, 'checklist', tich); $('cl-bao').textContent = ''; });
$('xoa-cl').addEventListener('click', () => { for (const k in tich) delete tich[k]; luu(LAU, 'checklist', tich); $('cl').querySelectorAll('input').forEach(i => i.checked = false); $('cl-bao').textContent = 'Đã xóa hết dấu tích.'; });
$('chep-cl').addEventListener('click', async () => {
  const t = CHECKLIST.map(n => n.nhom + '\n' + n.viec.map(v => `[${tich[v] ? 'x' : ' '}] ${v}`).join('\n')).join('\n\n');
  try { await navigator.clipboard.writeText(t); $('cl-bao').textContent = 'Đã chép checklist, dán vào Zalo hoặc ghi chú.'; }
  catch { $('cl-bao').textContent = 'Máy không cho chép tự động. Bạn chụp màn hình phần này nhé.'; }
});

// ---- liên hệ
const L = LIEN_HE, so = s => s.replace(/\D/g, ''), lk = (u, t) => `<a href="${u}">${t}</a>`;
if (L.zalo) { $('zalo').hidden = false; $('zalo').href = 'https://zalo.me/' + so(L.zalo); }
$('lh').innerHTML = [L.zalo && 'Zalo ' + lk('https://zalo.me/' + so(L.zalo), L.zalo), L.dienThoai && 'Gọi ' + lk('tel:' + so(L.dienThoai), L.dienThoai),
  L.facebook && lk(L.facebook, 'Facebook'), L.tiktok && lk(L.tiktok, 'TikTok')].filter(Boolean).join(', ') || 'Bản xem thử, chưa điền số Zalo và link page.';
ve();
}
