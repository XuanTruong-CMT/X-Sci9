/**
 * X-Sci 9 Pro — Nhóm 4, Chặng 4B: Nâng cấp Sơ đồ tư duy Vật lí 9 — Chương III, IV & V (Bài 11 → Bài 17)
 * Đường dẫn: data/mm-phy-2.js
 * Chuẩn hóa 5 nhánh/bài, nhúng trực tiếp hình họa SVG từ js/svg-phy.js & liên kết Toolkit / Mini-Lab.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_PHY_2 = {
    // ==================== CHƯƠNG III: ĐIỆN ====================
    b11: {
      goal: 'Phát biểu và viết biểu thức Định luật Ohm, phân tích đồ thị $I(U)$ và vận dụng công thức tính điện trở dây dẫn $R = \\rho\\frac{l}{S}$ kèm quy đổi $\\text{mm}^2 \\to \\text{m}^2$.',
      labId: 'ohm', lab: 'ohm', toolkitTab: 'phy',
      branches: [
        ['1. Điện trở & Định luật Ohm', [
          '<strong>Điện trở ($R$):</strong> Đại lượng đặc trưng cho mức độ <strong>cản trở dòng điện</strong> của vật dẫn, đơn vị là ôm ($\\Omega$); $1\\text{ k}\\Omega = 10^3\\ \\Omega$; $1\\text{ M}\\Omega = 10^6\\ \\Omega$.',
          '<strong>Định luật Ohm:</strong> Cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của dây:',
          '$$I = \\frac{U}{R} \\iff U = I\\cdot R \\iff R = \\frac{U}{I}$$'
        ]],
        ['2. Công thức tính điện trở dây dẫn', [
          '<strong>Công thức:</strong> $$R = \\rho\\frac{l}{S}$$ Trong đó: $\\rho$ là điện trở suất ($\\Omega\\cdot\\text{m}$), $l$ là chiều dài dây (m), $S$ là tiết diện dây ($\\text{m}^2$).',
          '<strong>Ý nghĩa điện trở suất $\\rho$:</strong> Vật liệu có $\\rho$ càng nhỏ thì dẫn điện càng tốt (Bạc $1,6\\cdot 10^{-8}$, Đồng $1,7\\cdot 10^{-8}$, Nhôm $2,8\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$).',
          '<strong>Biến trở:</strong> Dùng để điều chỉnh cường độ dòng điện trong mạch bằng cách thay đổi chiều dài phần dây dẫn có dòng điện chạy qua.'
        ]],
        ['3. Hình họa Đồ thị I(U) & Công thức cốt lõi', [
          S('Đồ thị $I(U)$ là đường thẳng đi qua gốc tọa độ; đường càng dốc thì điện trở $R$ càng nhỏ:', 'phy_ohm_graph', 'Đồ thị Định luật Ohm I(U) và công thức tính điện trở dây dẫn')
        ]],
        ['4. Ứng dụng & Tra cứu nhanh', [
          '<strong>Dây dẫn điện:</strong> Dây đồng dẫn điện tốt dùng trong gia đình; dây nhôm nhẹ, rẻ dùng cho đường dây cao áp.',
          '<strong>Vòng màu điện trở:</strong> Dùng <strong>Toolkit Tab 1</strong> để đọc nhanh trị số điện trở 4 vòng màu và tra cứu bảng điện trở suất $\\rho$.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy đơn vị tiết diện (hay sai nhất):</strong> Bắt buộc đổi $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$ (chia cho $10^6$). Nếu cho đường kính $d$, tính $S = \\pi\\frac{d^2}{4}$.',
          '⚠️ <strong>Bẫy bản chất $R$:</strong> Điện trở $R$ của một dây dẫn xác định <strong>KHÔNG phụ thuộc</strong> vào $U$ và $I$ (chỉ phụ thuộc $\\rho, l, S$ và nhiệt độ).'
        ]]
      ]
    },

    b12: {
      goal: 'Viết đúng hệ thức về $I, U, R_{tđ}$ của đoạn mạch nối tiếp và đoạn mạch song song; vận dụng giải bài toán mạch hỗn hợp và giải thích mạng điện gia đình.',
      labId: 'ohm', lab: 'ohm',
      branches: [
        ['1. Đoạn mạch mắc Nối tiếp ($R_1 \\text{ nt } R_2$)', [
          '<strong>Cường độ dòng điện:</strong> Như nhau tại mọi điểm: $$I = I_1 = I_2 = \\dots = I_n$$',
          '<strong>Hiệu điện thế:</strong> Tổng các hiệu điện thế thành phần: $$U = U_1 + U_2 + \\dots + U_n$$',
          '<strong>Điện trở tương đương:</strong> $$R_{tđ} = R_1 + R_2 + \\dots + R_n$$ ($R_{tđ}$ <strong>lớn hơn</strong> mọi điện trở thành phần; tỉ lệ thuận $\\frac{U_1}{U_2} = \\frac{R_1}{R_2}$).'
        ]],
        ['2. Đoạn mạch mắc Song song ($R_1 \\parallel R_2$)', [
          '<strong>Hiệu điện thế:</strong> Như nhau trên các nhánh: $$U = U_1 = U_2 = \\dots = U_n$$',
          '<strong>Cường độ dòng điện:</strong> Bằng tổng cường độ các nhánh: $$I = I_1 + I_2 + \\dots + I_n$$',
          '<strong>Điện trở tương đương:</strong> $$\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots + \\frac{1}{R_n}$$ Riêng 2 điện trở: $R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2}$ ($R_{tđ}$ luôn <strong>nhỏ hơn</strong> từng điện trở thành phần).'
        ]],
        ['3. Hình họa 2 sơ đồ mạch chuẩn', [
          S('Sơ đồ đoạn mạch nối tiếp có Ampe kế đo $I$ chung và Vôn kế đo $U_1, U_2$:', 'phy_circuit_series', 'Đoạn mạch nối tiếp: I = I1 = I2, U = U1 + U2'),
          S('Sơ đồ đoạn mạch song song phân nhánh dòng điện $I = I_1 + I_2$:', 'phy_circuit_parallel', 'Đoạn mạch song song: U = U1 = U2, 1/Rtđ = 1/R1 + 1/R2')
        ]],
        ['4. Ứng dụng thực tế & Mini-Lab', [
          '<strong>Mạng điện gia đình:</strong> Các thiết bị (đèn, quạt, tivi) luôn mắc <strong>song song</strong> vào lưới $220\\text{ V}$ để hoạt động độc lập (1 thiết bị hỏng/tắt không ảnh hưởng thiết bị khác) và cùng nhận đúng $220\\text{ V}$.',
          '<strong>Cầu chì / Aptomat / Công tắc:</strong> Mắc <strong>nối tiếp</strong> với thiết bị cần bảo vệ hoặc đóng ngắt. Mở <strong>Mini-Lab Mạch điện Ohm</strong> để kéo thử $U, R_1, R_2$.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy quên nghịch đảo:</strong> Khi tính $\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2}$, rất nhiều học sinh lấy luôn kết quả cộng mà quên nghịch đảo lại để ra $R_{tđ}$.',
          '⚠️ <strong>Mẹo nhớ mạch song song:</strong> Nếu có $n$ điện trở giống nhau ($R$) mắc song song thì $R_{tđ} = \\frac{R}{n}$; dòng chia tỉ lệ nghịch $\\frac{I_1}{I_2} = \\frac{R_2}{R_1}$.'
        ]]
      ]
    },

    b13: {
      goal: 'Viết và vận dụng công thức tính năng lượng điện tiêu thụ ($W$), công suất điện ($\\mathcal{P}$), đọc hiểu số ghi định mức và tính tiền điện theo kWh.',
      labId: 'ohm', lab: 'ohm', toolkitTab: 'phy',
      branches: [
        ['1. Năng lượng của dòng điện ($W$)', [
          '<strong>Bản chất:</strong> Dòng điện mang năng lượng vì có khả năng thực hiện công và cung cấp nhiệt lượng (điện năng chuyển hóa thành quang năng, nhiệt năng, cơ năng...).',
          '<strong>Công thức tính điện năng tiêu thụ:</strong> $$W = U \\cdot I \\cdot t = \\mathcal{P} \\cdot t = I^2 R t = \\frac{U^2}{R}t\\text{ (J)}$$',
          '<strong>Quy đổi công tơ điện:</strong> $1\\text{ số điện} = 1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3,6\\cdot 10^6\\text{ J}$.'
        ]],
        ['2. Công suất điện ($\\mathcal{P}$)', [
          '<strong>Ý nghĩa:</strong> Năng lượng dòng điện tiêu thụ trong 1 giây (đặc trưng cho tốc độ tiêu thụ điện năng), đơn vị là oát (W).',
          '<strong>Công thức:</strong> $$\\mathcal{P} = \\frac{W}{t} = U \\cdot I = I^2 R = \\frac{U^2}{R}\\text{ (W)}$$'
        ]],
        ['3. Ý nghĩa số ghi định mức & Hình minh họa', [
          '<strong>Ví dụ bóng đèn ghi $220\\text{ V} - 60\\text{ W}$:</strong> Hiệu điện thế định mức $U_{đm} = 220\\text{ V}$; khi mắc đúng vào $220\\text{ V}$ đèn sáng bình thường với công suất $60\\text{ W}$.',
          '<strong>Suy ra từ số ghi:</strong> $I_{đm} = \\frac{\\mathcal{P}_{đm}}{U_{đm}}$ và điện trở đèn $R_đ = \\frac{U_{đm}^2}{\\mathcal{P}_{đm}}$.',
          S('Các thiết bị trong gia đình mắc song song vào mạng $220\\text{ V}$ nên tổng công suất tiêu thụ bằng tổng công suất từng thiết bị:', 'phy_circuit_parallel', 'Mạch song song: P_tổng = P1 + P2')
        ]],
        ['4. Bài toán tính tiền điện gia đình', [
          '<strong>Bước 1:</strong> Đổi công suất $\\mathcal{P}$ sang <strong>kW</strong> ($\\div 1000$) và thời gian $t$ sang <strong>giờ (h)</strong>.',
          '<strong>Bước 2:</strong> Tính số điện $W\\text{ (kWh)} = \\mathcal{P}\\text{ (kW)} \\times t\\text{ (h)}$ rồi nhân đơn giá điện (đồng/kWh).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy đổi $1\\text{ kWh}$:</strong> Không được nhầm $1\\text{ kWh} = 1000\\text{ J}$ hay $3600\\text{ J}$ — chuẩn là <strong>$3,6\\cdot 10^6\\text{ J}$</strong>.',
          '⚠️ <strong>Bẫy mắc sai hiệu điện thế:</strong> Khi $U < U_{đm}$ đèn sáng yếu hơn bình thường ($\\mathcal{P} = \\frac{U^2}{R} < \\mathcal{P}_{đm}$); khi $U > U_{đm}$ đèn sáng mạnh quá mức, dễ cháy hỏng.'
        ]]
      ]
    },

    // ==================== CHƯƠNG IV: ĐIỆN TỪ ====================
    b14: {
      goal: 'Nêu điều kiện xuất hiện dòng điện cảm ứng, giải thích nguyên tắc tạo dòng điện xoay chiều (50 Hz) và phân biệt dòng một chiều (DC) với xoay chiều (AC).',
      branches: [
        ['1. Hiện tượng Cảm ứng điện từ', [
          '<strong>Khái niệm:</strong> Hiện tượng xuất hiện dòng điện (gọi là <strong>dòng điện cảm ứng</strong>) trong cuộn dây dẫn kín khi đặt trong từ trường biến thiên.',
          '<strong>Điều kiện cốt lõi:</strong> <strong>Số đường sức từ xuyên qua tiết diện $S$ của cuộn dây dẫn kín biến thiên</strong> (tăng hoặc giảm).'
        ]],
        ['2. Hình họa Thí nghiệm Faraday', [
          S('Đưa nam châm lại gần hoặc ra xa cuộn dây kín làm kim điện kế lệch về hai phía ngược nhau (chứng tỏ dòng cảm ứng đổi chiều):', 'phy_em_induction', 'Thí nghiệm cảm ứng điện từ: nam châm chuyển động tương đối với cuộn dây')
        ]],
        ['3. Dòng điện xoay chiều (AC)', [
          '<strong>Khái niệm:</strong> Dòng điện có cường độ và <strong>chiều luân phiên thay đổi</strong> theo thời gian (kí hiệu $\\sim$ hoặc AC).',
          '<strong>2 cách tạo ra dòng xoay chiều:</strong> (1) Quay nam châm trước cuộn dây dẫn kín đứng yên; (2) Quay cuộn dây dẫn kín trong từ trường của nam châm đứng yên.',
          S('Đồ thị dòng điện xoay chiều lưới điện Việt Nam (tần số $50\\text{ Hz}$):', 'phy_ac_energy', 'Dòng xoay chiều 50 Hz đổi chiều 100 lần mỗi giây')
        ]],
        ['4. So sánh Dòng 1 chiều (DC) & Xoay chiều (AC)', [
          '<strong>Một chiều (Pin, ắc quy):</strong> Chiều không đổi từ cực $(+)$ sang $(-)$ ngoài nguồn; dùng cho mạch điện tử, điện thoại.',
          '<strong>Xoay chiều (Máy phát điện lưới $220\\text{ V} - 50\\text{ Hz}$):</strong> Dễ tăng/giảm điện áp bằng máy biến áp để truyền tải điện đi xa ít hao phí.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy 50 Hz:</strong> Mỗi chu kì dòng xoay chiều đổi chiều <strong>2 lần</strong> $\\Rightarrow$ dòng điện $50\\text{ Hz}$ đổi chiều <strong>100 lần/giây</strong> (KHÔNG phải 50 lần!).',
          '⚠️ <strong>Bẫy nam châm đứng yên:</strong> Đặt nam châm cực mạnh <strong>đứng yên</strong> trong lòng cuộn dây thì số đường sức từ không đổi $\\Rightarrow$ <strong>KHÔNG có dòng điện cảm ứng</strong>.'
        ]]
      ]
    },

    b15: {
      goal: 'Trình bày và lấy ví dụ thực tiễn cho 4 tác dụng của dòng điện xoay chiều (Nhiệt, Phát sáng, Từ, Sinh lí) cùng quy tắc an toàn điện.',
      branches: [
        ['1. Tác dụng Nhiệt', [
          '<strong>Biểu hiện:</strong> Khi dòng điện xoay chiều chạy qua vật dẫn có điện trở sẽ làm vật dẫn nóng lên, chuyển hóa điện năng thành nhiệt năng.',
          '<strong>Ứng dụng:</strong> Bàn là (bàn ủi), ấm siêu tốc, máy sấy tóc, nồi cơm điện, bếp điện, lò sưởi.'
        ]],
        ['2. Tác dụng Phát sáng', [
          '<strong>Biểu hiện:</strong> Dòng điện xoay chiều làm phát sáng trực tiếp dây tóc bóng đèn (nhiệt độ cao) hoặc chất khí/chất phát quang, bán dẫn.',
          '<strong>Ứng dụng:</strong> Đèn sợi đốt, đèn huỳnh quang (ống tuýp), đèn compact, đèn LED chiếu sáng gia đình và đường phố.'
        ]],
        ['3. Tác dụng Từ', [
          '<strong>Biểu hiện:</strong> Dòng điện xoay chiều chạy qua cuộn dây tạo ra từ trường đổi chiều liên tục, hút/đẩy kim nam châm và các vật liệu từ.',
          '<strong>Ứng dụng:</strong> Động cơ điện (quạt máy, máy giặt, máy bơm), loa điện, chuông điện, nam châm điện công nghiệp, máy chụp cộng hưởng từ (MRI).'
        ]],
        ['4. Tác dụng Sinh lí & Hình minh họa', [
          '<strong>Biểu hiện:</strong> Dòng điện đi qua cơ thể người/động vật gây co giật cơ, kích thích thần kinh, có thể làm ngừng tim nếu cường độ lớn.',
          '<strong>Ứng dụng y học:</strong> Máy khử rung tim cấp cứu, máy điện châm/vật lí trị liệu (dòng nhỏ kiểm soát chặt).',
          S('Dòng điện xoay chiều $50\\text{ Hz}$ là nguồn năng lượng chủ lực vận hành thiết bị đời sống và công nghiệp:', 'phy_ac_energy', 'Đặc trưng dòng điện xoay chiều AC 50 Hz')
        ]],
        ['5. An toàn điện & Bẫy đề', [
          '⚠️ <strong>Bẫy tác dụng Hóa học:</strong> Trong chương trình KHTN 9, dòng xoay chiều <strong>không dùng để mạ điện/điện phân</strong> vì chiều dòng điện liên tục đảo ngược (mạ điện phải dùng dòng một chiều DC).',
          '<strong>An toàn điện:</strong> Không chạm tay ướt vào ổ cắm, ngắt cầu dao trước khi sửa chữa, nối đất vỏ kim loại cho máy giặt/bình nóng lạnh.'
        ]]
      ]
    },

    // ==================== CHƯƠNG V: NĂNG LƯỢNG VỚI CUỘC SỐNG ====================
    b16: {
      goal: 'Chứng tỏ năng lượng trên Trái Đất chủ yếu bắt nguồn từ Mặt Trời qua vòng năng lượng; phân tích ưu nhược điểm và cơ cấu chi phí nhiên liệu hóa thạch.',
      branches: [
        ['1. Vòng năng lượng trên Trái Đất', [
          '<strong>Nguồn năng lượng gốc:</strong> Hầu hết các dạng năng lượng trên Trái Đất đều bắt nguồn từ <strong>năng lượng ánh sáng Mặt Trời</strong>.',
          '<strong>Vòng năng lượng giữa các vật sống:</strong> Ánh sáng Mặt Trời $\\xrightarrow{\\text{quang hợp}}$ Hóa năng trong thực vật $\\to$ Động vật ăn cỏ $\\to$ Động vật ăn thịt $\\to$ Phân hủy trả lại môi trường.',
          '<strong>Vòng tuần hoàn nước:</strong> Nhiệt Mặt Trời làm bốc hơi nước biển $\\to$ Mây $\\to$ Mưa tích nước trên cao (Thế năng) $\\to$ Thủy điện.'
        ]],
        ['2. Năng lượng hóa thạch là gì?', [
          '<strong>Nguồn gốc:</strong> Hình thành từ xác sinh vật (thực vật, vi sinh vật) bị vùi lấp và phân hủy kị khí hàng trăm triệu năm dưới lòng đất ở nhiệt độ và áp suất cao.',
          '<strong>3 loại chính:</strong> <strong>Than đá</strong> (rắn), <strong>Dầu mỏ</strong> (lỏng), <strong>Khí thiên nhiên</strong> (khí — chủ yếu $\\ce{CH4}$).'
        ]],
        ['3. Hình họa Chuyển hóa năng lượng', [
          S('Từ thế năng nước trên hồ cao (tích trữ nhờ Mặt Trời) chuyển hóa thành động năng quay tuabin phát điện:', 'phy_energy_conv', 'Minh họa chuyển hóa Thế năng ↔ Động năng trong tự nhiên')
        ]],
        ['4. Ưu điểm, Nhược điểm & Giá thành', [
          '<strong>Ưu điểm:</strong> Sẵn có, trữ lượng khai thác công nghiệp lớn, công nghệ sử dụng phổ biến, dễ vận chuyển và dự trữ.',
          '<strong>Nhược điểm:</strong> <strong>Không tái tạo</strong> (đang cạn kiệt dần); đốt cháy thải lượng lớn khí nhà kính ($\\ce{CO2}$) và khí độc ($\\ce{SO2, NO_x}$) gây ấm lên toàn cầu và mưa acid.',
          '<strong>Yếu tố ảnh hưởng giá nhiên liệu:</strong> Chi phí khai thác (chiếm tới <strong>~50%</strong> giá bán), chi phí vận chuyển, chế biến, thuế phí và biến động cung – cầu thị trường.'
        ]],
        ['5. Bẫy đề & Trọng tâm ôn tập', [
          '⚠️ <strong>Lưu ý phân biệt:</strong> Than củi (đốt từ gỗ cây mới trồng) là năng lượng sinh khối, KHÔNG phải nhiên liệu hóa thạch; chỉ <strong>than đá, dầu mỏ, khí thiên nhiên</strong> mới là năng lượng hóa thạch.'
        ]]
      ]
    },

    b17: {
      goal: 'Nêu ưu điểm, nhược điểm của các dạng năng lượng tái tạo (Mặt Trời, Gió, Sóng biển, Thủy điện) và đề xuất biện pháp sử dụng tiết kiệm, hiệu quả năng lượng.',
      branches: [
        ['1. Khái niệm Năng lượng tái tạo', [
          'Là năng lượng khai thác từ các nguồn thiên nhiên có khả năng <strong>bổ sung liên tục</strong> trong thời gian ngắn so với đời người (Mặt Trời, Gió, Nước chảy, Sóng biển, Địa nhiệt, Sinh khối).'
        ]],
        ['2. Các dạng Năng lượng tái tạo tiêu biểu', [
          '<strong>Điện Mặt Trời:</strong> Pin quang điện chuyển trực tiếp quang năng $\\to$ điện năng (tuổi thọ pin ~25 năm); máy nước nóng năng lượng Mặt Trời.',
          '<strong>Điện Gió:</strong> Tuabin gió chuyển động năng gió $\\to$ điện năng (điện gió ngoài khơi có tốc độ gió mạnh, ổn định hơn trên đất liền).',
          '<strong>Năng lượng Sóng biển & Thủy điện:</strong> Thiết bị phao nổi (Attenuator) khai thác sóng biển; đập thủy điện khai thác thế năng nước.'
        ]],
        ['3. Hình họa Nguồn năng lượng sạch', [
          S('Tổng quan các nguồn năng lượng tái tạo gắn với năng lượng Mặt Trời:', 'phy_ac_energy', 'Hệ thống nguồn năng lượng tái tạo: Mặt Trời, Gió, Thủy điện, Sóng biển')
        ]],
        ['4. Ưu điểm & Hạn chế cần khắc phục', [
          '<strong>Ưu điểm:</strong> Hầu như vô tận, không phát thải $\\ce{CO2}$ khi vận hành, giảm hiệu ứng nhà kính và bảo vệ môi trường.',
          '<strong>Hạn chế:</strong> Phụ thuộc mạnh vào thời tiết/ngày đêm/mùa; chi phí đầu tư thiết bị và hệ thống pin lưu trữ ban đầu còn cao; cần diện tích lắp đặt lớn.'
        ]],
        ['5. Giải pháp sử dụng hiệu quả & Tiết kiệm', [
          '<strong>Tại gia đình:</strong> Thay đèn sợi đốt bằng <strong>đèn LED</strong>; đặt điều hòa từ <strong>$26^\\circ\\text{C}$ trở lên</strong> kết hợp quạt; tắt thiết bị khi ra khỏi phòng; tận dụng ánh sáng và gió tự nhiên.',
          '<strong>Cộng đồng:</strong> Ưu tiên giao thông công cộng/xe điện, trồng nhiều cây xanh, tái chế rác thải theo nguyên tắc 5R.'
        ]]
      ]
    }
  };

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_PHY_2);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_PHY_2);
  }
})();
