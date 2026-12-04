/**
 * X-Sci 9 Pro — Sơ đồ tư duy Vật lí 9 (Chương III–V: Bài 11 → Bài 17)
 * Đường dẫn: data/mm-phy-2.js
 * Phong cách v1.0.2-GK-CK: Thẻ 5 nhánh • Từ khóa + Công thức + Mũi tên (→) • Trọng tâm GK/CK chuẩn SGK KNTT.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_PHY_2 = {
    b11: {
      goal: 'Phát biểu Định luật Ohm, tính điện trở dây dẫn $R = \\rho l/S$ và đọc đồ thị $I(U)$.',
      labId: 'ohm',
      toolkitTab: 'phy',
      branches: [
        ['1. Định luật Ohm', [
          '<strong>Phát biểu:</strong> $I$ tỉ lệ thuận với $U$ và tỉ lệ nghịch với $R$.',
          '<strong>Công thức:</strong> $$I = \\frac{U}{R} \\Rightarrow R = \\frac{U}{I}\\;(\\Omega)$$ $1\\text{ k}\\Omega = 10^3\\ \\Omega$, $1\\text{ M}\\Omega = 10^6\\ \\Omega$.'
        ]],
        ['2. Điện trở dây dẫn ($R$)', [
          '<strong>Công thức:</strong> $$R = \\rho\\frac{l}{S}$$ $\\rho$ ($\\Omega\\cdot\\text{m}$): điện trở suất • $l$ (m): chiều dài • $S$ ($\\text{m}^2$): tiết diện.',
          '<strong>Dẫn điện tốt → kém ($\\rho$ tăng):</strong> Ag ($1,6\\cdot 10^{-8}$) → Cu ($1,7\\cdot 10^{-8}$) → Al ($2,8\\cdot 10^{-8}$) → Nicrôm ($1,1\\cdot 10^{-6}$).'
        ]],
        ['3. Đồ thị $I(U)$ & Biến trở', [
          'Đồ thị $I(U)$ là <strong>đường thẳng qua gốc $O$</strong> → càng dốc (gần trục $I$) thì $R$ càng nhỏ.',
          '<strong>Biến trở:</strong> Thay đổi chiều dài dây dẫn có dòng qua → điều chỉnh $R$ → điều chỉnh $I$.'
        ]],
        ['4. Hình họa Đồ thị & Công thức Ohm', [
          S('So sánh hai đường đặc trưng $I(U)$ và công thức trọng tâm:', 'phy_ohm_graph', 'Đồ thị I(U) và công thức Định luật Ohm')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Tăng $U$ gấp 2 lần → $R$ tăng gấp 2 lần → <strong>Chốt:</strong> $R$ <strong>KHÔNG phụ thuộc $U, I$</strong> (chỉ phụ thuộc $\\rho, l, S, t^\\circ$).',
          '⚠️ <strong>Hay gài:</strong> Đổi $1\\text{ mm}^2 = 10^{-3}\\text{ m}^2$ → <strong>Chốt:</strong> $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$ (chia $1\\,000\\,000$).'
        ]]
      ]
    },

    b12: {
      goal: 'Nắm vững hệ thức $I, U, R_{tđ}$ của mạch nối tiếp, mạch song song và giải mạch điện cơ bản.',
      labId: 'ohm',
      branches: [
        ['1. Đoạn mạch Nối tiếp', [
          '<strong>Cường độ:</strong> $I = I_1 = I_2$ • <strong>Hiệu điện thế:</strong> $U = U_1 + U_2$ ($\\frac{U_1}{U_2} = \\frac{R_1}{R_2}$).',
          '<strong>Điện trở tương đương:</strong> $R_{tđ} = R_1 + R_2$ (tăng lên khi mắc thêm).',
          S('Sơ đồ đoạn mạch nối tiếp:', 'phy_circuit_series', 'Mạch nối tiếp: I bằng nhau, U cộng lại, Rtđ = R₁ + R₂')
        ]],
        ['2. Đoạn mạch Song song', [
          '<strong>Hiệu điện thế:</strong> $U = U_1 = U_2$ • <strong>Cường độ:</strong> $I = I_1 + I_2$ ($\\frac{I_1}{I_2} = \\frac{R_2}{R_1}$).',
          '<strong>Điện trở tương đương:</strong> $\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\Rightarrow R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2}$ (nhỏ hơn từng nhánh).'
        ]],
        ['3. Hình họa Mạch song song', [
          S('Sơ đồ mạch rẽ song song & ứng dụng lưới 220V:', 'phy_circuit_parallel', 'Mạch song song: U bằng nhau, I cộng lại, Rtđ nhỏ hơn mỗi nhánh')
        ]],
        ['4. Ứng dụng mạch điện gia đình', [
          '<strong>Đèn, quạt, tivi, tủ lạnh:</strong> Mắc <strong>song song</strong> vào lưới $220\\text{ V}$ → nhận đúng $U_{đm}$, hoạt động độc lập.',
          '<strong>Công tắc, cầu chì, aptomat:</strong> Mắc <strong>nối tiếp</strong> với thiết bị để ngắt mạch an toàn.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Mắc song song tính xong $\\frac{1}{R_{tđ}}$ quên nghịch đảo → <strong>Chốt:</strong> Luôn nghịch đảo cuối cùng và kiểm tra $R_{tđ} < \\min(R_1, R_2)$.',
          '⚠️ <strong>Hay gài:</strong> Bật thêm nhiều thiết bị song song thì $R_{tđ}$ tăng → <strong>Chốt:</strong> $R_{tđ}$ <strong>giảm</strong> $\\Rightarrow I$ mạch chính <strong>tăng</strong> (dễ quá tải ổ cắm).'
        ]]
      ]
    },

    b13: {
      goal: 'Tính năng lượng điện ($W$), công suất điện ($\\mathcal{P}$), đọc số ghi thiết bị và tính tiền điện theo kWh.',
      toolkitTab: 'phy',
      branches: [
        ['1. Năng lượng của dòng điện ($W$)', [
          '<strong>Công thức:</strong> $$W = U \\cdot I \\cdot t = \\mathcal{P} \\cdot t\\text{ (J)}$$',
          '<strong>Đo trực tiếp:</strong> Bằng <strong>công tơ điện</strong> (đơn vị kWh = số điện).'
        ]],
        ['2. Công suất điện ($\\mathcal{P}$)', [
          '<strong>Công thức tổng quát:</strong> $$\\mathcal{P} = U \\cdot I\\text{ (W)}$$',
          '<strong>Mạch chỉ có điện trở thuần $R$:</strong> $\\mathcal{P} = I^2 R = \\frac{U^2}{R}$.'
        ]],
        ['3. Ý nghĩa số ghi định mức', [
          'Ghi <strong>$220\\text{ V} - 60\\text{ W}$</strong> → mắc đúng $U_{đm}=220\\text{ V}$ thiết bị hoạt động bình thường với $\\mathcal{P}_{đm}=60\\text{ W}$.',
          'Suy ra nhanh: $I_{đm} = \\frac{\\mathcal{P}_{đm}}{U_{đm}}$ và $R = \\frac{U_{đm}^2}{\\mathcal{P}_{đm}}$.'
        ]],
        ['4. Quy đổi kWh & Tiền điện', [
          '<strong>1 số điện:</strong> $1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3,6 \\cdot 10^6\\text{ J}$.',
          '<strong>Tính tiền điện:</strong> Đổi $\\mathcal{P}$ sang kW, $t$ sang giờ $\\Rightarrow W\\text{ (kWh)} = \\mathcal{P}_{\\text{kW}} \\cdot t_{\\text{h}} \\Rightarrow$ nhân đơn giá.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> $1\\text{ kWh} = 1000\\text{ J}$ hoặc $3600\\text{ J}$ → <strong>Chốt:</strong> $1\\text{ kWh} = 3,6 \\cdot 10^6\\text{ J}$ ($3\\,600\\,000\\text{ J}$).',
          '⚠️ <strong>Hay gài:</strong> Mắc đèn $220\\text{ V}-100\\text{ W}$ vào $110\\text{ V}$ → công suất giảm còn $50\\text{ W}$ → <strong>Chốt:</strong> $\\mathcal{P} = U^2/R \\Rightarrow U$ giảm 2 lần thì $\\mathcal{P}$ giảm <strong>4 lần</strong> ($25\\text{ W}$).'
        ]]
      ]
    },

    b14: {
      goal: 'Nắm điều kiện xuất hiện dòng điện cảm ứng và nguyên tắc tạo dòng điện xoay chiều (AC).',
      branches: [
        ['1. Hiện tượng Cảm ứng điện từ (Faraday 1831)', [
          '<strong>Điều kiện bắt buộc:</strong> Số đường sức từ xuyên qua tiết diện cuộn dây dẫn <strong>kín</strong> <strong>biến thiên</strong> (tăng hoặc giảm).',
          'Nam châm đứng yên hoặc chuyển động cùng tốc độ với cuộn dây $\\Rightarrow$ không đổi số đường sức $\\Rightarrow I = 0$.'
        ]],
        ['2. Minh họa thí nghiệm cảm ứng điện từ', [
          S('Thí nghiệm nam châm chuyển động trước cuộn dây nối điện kế:', 'phy_em_induction', 'Đưa lại gần / kéo ra xa → kim điện kế lệch ngược chiều nhau')
        ]],
        ['3. Nguyên tắc tạo dòng điện xoay chiều', [
          '<strong>Định nghĩa:</strong> Dòng điện có cường độ và chiều <strong>luân phiên thay đổi</strong> theo thời gian (kí hiệu $\\sim$ / AC).',
          '<strong>2 cách tạo:</strong> (1) Quay nam châm trước cuộn dây đứng yên • (2) Quay cuộn dây trong từ trường nam châm đứng yên.',
          '<strong>Cấu tạo máy phát AC:</strong> 2 bộ phận chính là <strong>Nam châm</strong> và <strong>Cuộn dây dẫn</strong>.'
        ]],
        ['4. Tần số lưới điện Việt Nam', [
          S('Đồ thị dòng điện xoay chiều 50 Hz:', 'phy_ac_energy', 'Lưới điện Việt Nam: 220 V – 50 Hz (đổi chiều 100 lần/giây)'),
          '<strong>Ưu điểm AC:</strong> Dễ tăng/hạ áp bằng máy biến áp để truyền tải điện đi xa ít hao phí.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Dòng xoay chiều $50\\text{ Hz}$ đổi chiều $50$ lần/giây → <strong>Chốt:</strong> Mỗi chu kì đổi chiều 2 lần $\\Rightarrow 50 \\times 2 = 100\\text{ lần/giây}$.',
          '⚠️ <strong>Hay gài:</strong> Nam châm rất mạnh đặt yên trong cuộn dây sẽ sinh dòng mạnh → <strong>Chốt:</strong> Đứng yên $\\Rightarrow$ không biến thiên $\\Rightarrow$ dòng cảm ứng bằng $0$.'
        ]]
      ]
    },

    b15: {
      goal: 'Nhận diện 4 tác dụng của dòng điện xoay chiều, phân biệt ứng dụng AC/DC và thực hành an toàn điện.',
      branches: [
        ['1. Tác dụng Nhiệt & Phát sáng', [
          '<strong>Tác dụng nhiệt:</strong> Làm nóng dây dẫn → bàn là, ấm siêu tốc, nồi cơm điện, máy sấy tóc.',
          '<strong>Tác dụng phát sáng:</strong> Đèn sợi đốt (nóng sáng), đèn huỳnh quang, đèn LED (tiết kiệm điện nhất).'
        ]],
        ['2. Tác dụng Từ', [
          'Dòng AC sinh từ trường <strong>đổi chiều liên tục</strong> → lực từ đổi chiều theo tần số dòng điện.',
          '<strong>Ứng dụng:</strong> Động cơ quạt điện, máy bơm nước, máy giặt, loa điện, máy chụp cộng hưởng từ (MRI).'
        ]],
        ['3. Tác dụng Sinh lí', [
          '<strong>Nguy hiểm:</strong> Dòng điện qua cơ thể gây co giật cơ, bỏng điện, có thể ngừng tim.',
          '<strong>Ứng dụng y học (kiểm soát chặt):</strong> Máy khử rung tim cấp cứu, máy điện xung vật lí trị liệu.'
        ]],
        ['4. An toàn điện & So sánh AC – DC', [
          '<strong>Quy tắc an toàn:</strong> Ngắt aptomat trước khi sửa • Tay khô, đi dép cách điện • Nối đất vỏ kim loại • Không cắm quá tải 1 ổ.',
          '<strong>Cấp cứu điện giật:</strong> Ngắt nguồn / dùng vật cách điện khô tách dây → sơ cứu → gọi 115.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Dùng trực tiếp dòng xoay chiều để mạ điện hoặc nạp ắc quy → <strong>Chốt:</strong> Mạ điện/nạp ắc quy bắt buộc dùng <strong>dòng một chiều (DC)</strong> vì cực âm/dương phải cố định.',
          '⚠️ <strong>Hay gài:</strong> Thay dây chì đứt bằng dây đồng to cho bền → <strong>Chốt:</strong> Cấm tuyệt đối vì dây đồng không tự đứt khi quá tải, dễ gây cháy nhà.'
        ]]
      ]
    },

    b16: {
      goal: 'Mô tả vòng năng lượng từ Mặt Trời trên Trái Đất và đánh giá ưu – nhược điểm của năng lượng hóa thạch.',
      branches: [
        ['1. Vòng năng lượng trên Trái Đất', [
          '<strong>Nguồn gốc chung:</strong> Hầu hết năng lượng (thức ăn, gió, thủy điện, hóa thạch) đều bắt nguồn từ <strong>Mặt Trời</strong>.',
          '<strong>Vật sống:</strong> Ánh sáng $\\xrightarrow{\\text{quang hợp}}$ hóa năng thực vật → động vật → tiêu hao nhiệt qua hô hấp.',
          S('Vòng tuần hoàn nước & chuyển hóa cơ năng:', 'phy_energy_conv', 'Nhiệt Mặt Trời → bốc hơi → mưa hồ cao (Wt) → nước chảy (Wđ) → điện năng')
        ]],
        ['2. Năng lượng hóa thạch', [
          '<strong>3 loại chính:</strong> <strong>Than đá</strong> (rắn) • <strong>Dầu mỏ</strong> (lỏng) • <strong>Khí thiên nhiên</strong> (khí).',
          '<strong>Hình thành:</strong> Xác sinh vật bị vùi lấp hàng trăm triệu năm (tài nguyên <strong>không tái tạo</strong>).'
        ]],
        ['3. Ưu điểm & Nhược điểm', [
          '<strong>Ưu điểm:</strong> Sẵn có công nghiệp, mật độ năng lượng cao, dễ vận chuyển/dự trữ, phát điện ổn định.',
          '<strong>Nhược điểm:</strong> Trữ lượng hữu hạn • Đốt thải $\\ce{CO2}$ (hiệu ứng nhà kính), $\\ce{SO2, NO_x}$ (mưa acid), bụi mịn.'
        ]],
        ['4. Các yếu tố giá nhiên liệu', [
          '<strong>Chi phí khai thác:</strong> Chiếm tỉ trọng rất lớn (~$50\\%$ giá bán).',
          'Ngoài ra phụ thuộc: chi phí vận chuyển – lọc hóa dầu, thuế môi trường và cung – cầu thế giới.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Xếp <em>than củi</em> vào nhóm nhiên liệu hóa thạch → <strong>Chốt:</strong> Than củi đốt từ gỗ trồng hiện đại là năng lượng <strong>sinh khối</strong> (không phải hóa thạch).',
          '⚠️ <strong>Hay gài:</strong> Nhà máy thủy điện chuyển hóa 100% thế năng thành điện → <strong>Chốt:</strong> Luôn có hao phí thành nhiệt do ma sát đường ống và điện trở cuộn dây.'
        ]]
      ]
    },

    b17: {
      goal: 'Phân tích ưu – nhược điểm của 4 dạng năng lượng tái tạo sạch và đề xuất biện pháp tiết kiệm năng lượng.',
      branches: [
        ['1. Khái niệm Năng lượng tái tạo', [
          '<strong>Đặc điểm:</strong> Tự bổ sung liên tục trong tự nhiên trong thời gian ngắn, không phát thải $\\ce{CO2}$ khi vận hành.',
          S('4 dạng năng lượng tái tạo trọng tâm:', 'phy_ac_energy', 'Điện Mặt Trời, điện gió, thủy điện và năng lượng sóng biển')
        ]],
        ['2. Mặt Trời & Điện gió', [
          '<strong>Điện Mặt Trời:</strong> Pin quang điện (quang năng → điện năng trực tiếp) • Tuổi thọ ~$25\\text{ năm}$.',
          '<strong>Điện gió:</strong> Động năng gió → quay tuabin → điện năng • Gió ngoài khơi mạnh và ổn định hơn đất liền.'
        ]],
        ['3. Thủy điện & Sóng biển', [
          '<strong>Thủy điện:</strong> Ổn định, sạch nhưng xây đập lớn ảnh hưởng dòng chảy, phù sa & hệ sinh thái hạ lưu.',
          '<strong>Sóng biển:</strong> Phao khớp nối (Attenuator) chuyển cơ năng sóng → điện năng.'
        ]],
        ['4. Ưu – Nhược điểm & Tiết kiệm điện', [
          '<strong>Thách thức:</strong> Điện gió/Mặt Trời phụ thuộc thời tiết, ngày đêm → cần pin lưu trữ & vốn đầu tư ban đầu cao.',
          '<strong>Tiết kiệm điện:</strong> Dùng đèn LED • Bật điều hòa $\\ge 26^\\circ\\text{C}$ kèm quạt • Tắt thiết bị khi ra khỏi phòng • Tận dụng ánh sáng tự nhiên.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Điện gió ngoài khơi rẻ và dễ bảo trì hơn trên đất liền → <strong>Chốt:</strong> Ngoài khơi gió mạnh hơn nhưng nước mặn ăn mòn & sóng bão làm chi phí lắp đặt, bảo trì <strong>cao hơn</strong>.',
          '⚠️ <strong>Hay gài:</strong> Pin Mặt Trời phát điện tốt nhất vào ban đêm hoặc mưa bão → <strong>Chốt:</strong> Pin quang điện cần ánh sáng chiếu vào; ban đêm dùng điện từ pin lưu trữ/lưới.'
        ]]
      ]
    }
};

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_PHY_2);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_PHY_2);
  }
})();
