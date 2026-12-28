// SỬA Ở ĐÂY: liên hệ, giá, sản phẩm, checklist. Lưu lại là trang web đổi theo.

const LIEN_HE = {
  zalo: '0945041023',  // số Zalo, ví dụ '09xxxxxxxx'. Điền vào thì nút "Mở Zalo" tự hiện
  dienThoai: '', // số gọi
  facebook: '',  // link page Facebook, bắt đầu bằng https://
  tiktok: '',    // link kênh TikTok, bắt đầu bằng https://
};

// 9 món trong bộ cơ bản, chia theo chỗ dùng. "hinh" là tên hình vẽ trong trang.js
const MON = [
  { nhom: 'Đeo lên người', mon: [
    { hinh: 'tui', ten: 'Túi đeo hông', loai: 'Total THT16P3011, 8 ngăn, kèm dây đai' },
    { hinh: 'den', ten: 'Đèn đeo đầu', loai: '5 bóng, sạc USB, pin 18650' },
    { hinh: 'gang', ten: 'Găng tay phủ PU', loai: '2 đôi. Chống trượt, không chống cắt hay cách điện' },
    { hinh: 'tai', ten: 'Nút tai', loai: '3M 1100, 2 đôi. Đeo lúc dựng và đứng gần loa, không hợp lúc mix' },
  ] },
  { nhom: 'Điện và jack', mon: [
    { hinh: 'but', ten: 'Bút thử điện', loai: 'Stanley 66-137-S' },
    { hinh: 'tuavit', ten: 'Tua vít 2 đầu', loai: 'Tolsen 20042' },
    { hinh: 'jack', ten: 'Đầu chuyển', loai: 'Canon đực sang 6 ly cái' },
  ] },
  { nhom: 'Quấn và dán', mon: [
    { hinh: 'day', ten: 'Dây dán quấn cáp', loai: 'Cuộn 5 m, cắt dài ngắn tùy ý' },
    { hinh: 'keo', ten: 'Băng keo vải đen', loai: '48 mm x 10 m. Đây không phải băng gaffer' },
  ] },
];

// gia: số tiền (đồng). Để 0 thì trang ghi "Hỏi giá".
const BO = [
  { ma: 'co-ban', ten: 'Bộ cơ bản', so: '9 món', gia: 499000, mota: 'Đủ 9 món ở trên, cho người mới theo nghề âm thanh.' },
  { ma: 'du-dung', ten: 'Bộ đủ dùng', so: '12 món', gia: 1290000, mota: 'Thêm đồng hồ đo điện UNI-T UT33D+, kìm đa năng Tolsen 30046 và đầu chuyển tai nghe 3.5 ly sang 6 ly.' },
];

const TIM_HANG = [
  { ma: 'test-cap', ten: 'Máy test cáp', mota: 'XLR, 6 ly, RCA' },
  { ma: 'laser', ten: 'Thước đo laser', mota: 'Đo sân khấu, đo khoảng treo' },
  { ma: 'macro', ten: 'Bàn phím macro', mota: 'Chuyển clip, tắt hình bằng một phím' },
];

// Tên hiện trong tin nhắn khi khách bấm nút ở phần Phần mềm và Miễn phí
const MUC_KHAC = {
  nhac: 'Phần mềm phát nhạc cho show',
  karaoke: 'Phần mềm karaoke, bản thử',
  mixer: 'Phần mềm điều khiển mixer từ xa, bản thử',
  hu: 'Phần mềm chống hú AI, báo khi có bản mới',
  show: 'Phần mềm quản lý show và kho',
  rider: 'Xin mẫu rider kỹ thuật',
};

const CHECKLIST = [
  { nhom: 'Âm thanh', viec: ['Mixer và stagebox', 'Loa chính, sub, monitor', 'Micro không dây, lá sóng', 'Micro dự phòng khác dải sóng', 'DI box cho laptop, nhạc cụ', 'Chân loa, chân micro'] },
  { nhom: 'Điện và cáp', viec: ['Hỏi điểm đấu điện, loại nguồn', 'Tủ điện, cáp tổng, cáp nhánh', 'Tách điện âm thanh với đèn, LED', 'XLR, DMX, CAT6, HDMI dự phòng', 'Băng keo, dây rút, bọc dây lối đi'] },
  { nhom: 'Hình và ánh sáng', viec: ['Kích thước màn LED, số cabin', 'Processor và máy phát dự phòng', 'Đèn sân khấu, đèn mặt người', 'Bàn điều khiển, DMX splitter', 'Chạy thử video đủ khung hình'] },
  { nhom: 'Trước khi lên xe', viec: ['Pin mới cho mọi micro', 'Nhạc chép vào 2 máy và USB', 'Bạt che nếu diễn ngoài trời', 'Bộ đàm cho từng bộ phận', 'Ghi số lượng đồ mang đi', 'Đếm lại đồ khi về'] },
];
