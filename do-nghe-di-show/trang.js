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

// ---- 9 món và nguồn ảnh
$('mon').innerHTML = MON.map(n => `<div class="nhom"><h3>${n.nhom}</h3><ul>${n.mon.map(x =>
  `<li><img src="anh/mon/${x.hinh}.webp" width="640" height="480" loading="lazy" alt=""><b>${x.ten}</b>${x.loai}</li>`).join('')}</ul></div>`).join('');
const tenMon = Object.fromEntries(MON.flatMap(n => n.mon.map(x => [x.hinh, x.ten])));
$('nguon').hidden = !NGUON_ANH.length;
$('nguon-ds').innerHTML = NGUON_ANH.map(a =>
  `<li><a href="${a.trang}">${tenMon[a.hinh] || a.hinh}</a>: ${a.tacGia}, <a href="${a.linkPhep}">${a.giayPhep}</a></li>`).join('');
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
  L.facebook && lk(L.facebook, 'Facebook'), L.tiktok && lk(L.tiktok, 'TikTok')].filter(Boolean).join(', ') || 'Số Zalo và link page sẽ cập nhật tại đây.';
ve();
}
