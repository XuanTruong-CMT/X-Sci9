/**
 * X-Sci 9 Pro — Nhóm 4, Chặng 4A: Nâng cấp Sơ đồ tư duy Vật lí 9 — Chương I & II (Bài 1 → Bài 10)
 * Đường dẫn: data/mm-phy-1.js
 * Chuẩn hóa 4–5 nhánh/bài, nhúng trực tiếp hình họa SVG từ js/svg-phy.js & liên kết Mini-Lab.
 */
(function () {
  // Helper tạo thẻ lá có hình SVG tương thích kép cả 2 bản index.html (text/t, caption/cap)
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_PHY_1 = {
    // ==================== CHƯƠNG I: NĂNG LƯỢNG CƠ HỌC ====================
    b01: {
      goal: 'Nhận biết dụng cụ thí nghiệm KHTN 9 (Quang, Điện từ, Hóa, Sinh), quy tắc an toàn hóa chất và viết/thuyết trình báo cáo khoa học chuẩn 8 mục.',
      branches: [
        ['1. Dụng cụ Quang & Điện từ', [
          '<strong>Quang học:</strong> Bộ đèn 12V, đèn laser, bản bán trụ thủy tinh, lăng kính, thấu kính hội tụ/phân kì, giá quang học đồng trục.',
          S('<strong>Điện từ:</strong> Điện kế (vạch 0 ở giữa để phát hiện chiều dòng cảm ứng), đồng hồ đo điện đa năng, cuộn dây gắn 2 đèn LED mắc song song ngược chiều.', 'phy_em_induction', 'Minh họa điện kế & cuộn dây trong thí nghiệm điện từ')
        ]],
        ['2. Dụng cụ Hóa học & Sinh học', [
          '<strong>Hóa học:</strong> Bát sứ, phễu chiết (tách chất lỏng không trộn lẫn), bình cầu, ống nghiệm, lưới tản nhiệt (lót dưới đáy cốc khi đun để tránh nứt vỡ).',
          '<strong>Sinh học:</strong> Kính hiển vi quang học (vật kính 100× dùng dầu soi kính), bộ tiêu bản cố định NST, mô hình cấu trúc DNA.'
        ]],
        ['3. Quy tắc sử dụng & Bảo quản hóa chất', [
          'Đọc kĩ nhãn mác, không nếm hoặc ngửi trực tiếp hóa chất; lấy hóa chất rắn bằng thìa thủy tinh/nhựa, chất lỏng bằng ống hút nhỏ giọt.',
          '<strong>Bảo quản đặc biệt:</strong> Kim loại kiềm (Na, K) ngâm trong dầu hỏa; hóa chất dễ phân hủy bởi ánh sáng ($\\ce{AgNO3}$) đựng trong lọ thủy tinh tối màu.'
        ]],
        ['4. Báo cáo & Thuyết trình Khoa học', [
          '<strong>Cấu trúc 8 mục:</strong> (1) Tiêu đề → (2) Tóm tắt → (3) Giới thiệu → (4) Phương pháp → (5) Kết quả → (6) Thảo luận → (7) Kết luận → (8) Tài liệu tham khảo.',
          '<strong>Hình thức thuyết trình:</strong> Bài trình chiếu (PowerPoint/Canva — ít chữ, nhiều sơ đồ/ảnh) hoặc báo cáo treo tường (khổ A0/A1).'
        ]],
        ['5. Lưu ý an toàn thực hành', [
          '⚠️ <strong>Bẫy thường gặp:</strong> Không bao giờ đổ nước vào acid đặc; khi dùng laser tuyệt đối không chiếu thẳng vào mắt; luôn kiểm tra thang đo trước khi cắm điện kế.'
        ]]
      ]
    },

    b02: {
      goal: 'Phát biểu khái niệm, viết biểu thức tính Động năng ($W_đ$), Thế năng trọng trường ($W_t$) và vận dụng giải bài toán quy đổi đơn vị chuẩn SI.',
      toolkitTab: 'phy',
      branches: [
        ['1. Động năng ($W_đ$)', [
          '<strong>Khái niệm:</strong> Năng lượng mà vật có được do <strong>chuyển động</strong>.',
          '<strong>Công thức:</strong> $$W_đ = \\frac{1}{2}mv^2\\text{ (J)}$$ Trong đó $m$ là khối lượng (kg), $v$ là tốc độ (m/s).',
          'Động năng phụ thuộc vào khối lượng $m$ và <strong>bình phương</strong> tốc độ $v^2$ (vật đứng yên thì $W_đ = 0$).'
        ]],
        ['2. Thế năng trọng trường ($W_t$)', [
          '<strong>Khái niệm:</strong> Năng lượng vật có được khi ở một độ cao $h$ so với vị trí chọn làm gốc thế năng.',
          '<strong>Công thức:</strong> $$W_t = P \\cdot h = 10m \\cdot h\\text{ (J)}$$ Trong đó $P$ là trọng lượng (N), $h$ là độ cao so với gốc (m).',
          'Thế năng mang tính tương đối: phụ thuộc vào <strong>vị trí chọn làm mốc thế năng</strong> (thường chọn mặt đất).'
        ]],
        ['3. Hình họa & Minh họa trực quan', [
          S('Quan sát sự thay đổi độ cao $h$ và tốc độ $v$ của vật trong quá trình dao động:', 'phy_energy_conv', 'Mối liên hệ độ cao h (Wt) và tốc độ v (Wđ)')
        ]],
        ['4. Ứng dụng thực tiễn', [
          '<strong>Thủy điện:</strong> Đặt tuabin càng thấp so với mặt hồ chứa thì $h$ càng lớn $\\Rightarrow$ thế năng nước càng lớn, phát điện càng mạnh.',
          '<strong>An toàn giao thông:</strong> Xe tải nặng ($m$ lớn) hoặc chạy quá tốc độ ($v$ lớn) có động năng cực lớn, quãng đường phanh dài và gây tai nạn nghiêm trọng.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy tỉ lệ bình phương:</strong> Tốc độ tăng gấp $2$ lần (giữ nguyên $m$) thì động năng tăng gấp $2^2 = 4$ lần (KHÔNG phải 2 lần!).',
          '⚠️ <strong>Bẫy đơn vị:</strong> Phải đổi $v$ từ $\\text{km/h} \\xrightarrow{\\div 3,6} \\text{m/s}$ và $m$ từ $\\text{g} \\xrightarrow{\\div 1000} \\text{kg}$ trước khi thay số.'
        ]]
      ]
    },

    b03: {
      goal: 'Nêu khái niệm Cơ năng, phân tích quá trình chuyển hóa Động năng ↔ Thế năng và phân biệt trường hợp cơ năng bảo toàn / không bảo toàn.',
      branches: [
        ['1. Khái niệm Cơ năng ($W_C$)', [
          '<strong>Định nghĩa:</strong> Tổng động năng và thế năng trọng trường của vật được gọi là cơ năng.',
          '<strong>Biểu thức:</strong> $$W_C = W_đ + W_t = \\frac{1}{2}mv^2 + Ph\\text{ (J)}$$'
        ]],
        ['2. Sự chuyển hóa Động năng ↔ Thế năng', [
          '<strong>Vật chuyển động đi lên</strong> (ném lên, con lắc đi từ O ra biên): $v$ giảm, $h$ tăng $\\Rightarrow W_đ \\to W_t$.',
          '<strong>Vật chuyển động đi xuống</strong> (rơi tự do, trượt dốc): $h$ giảm, $v$ tăng $\\Rightarrow W_t \\to W_đ$.',
          S('Sơ đồ chuyển hóa cơ năng của con lắc đơn qua các vị trí biên A, B và cân bằng O:', 'phy_energy_conv', 'Con lắc đơn: Tại A, B có Wt max; tại O có Wđ max')
        ]],
        ['3. Bảo toàn & Hao phí cơ năng', [
          '<strong>Bỏ qua sức cản không khí và ma sát:</strong> Cơ năng được <strong>bảo toàn</strong> ($W_C = \\text{const}$), độ giảm thế năng đúng bằng độ tăng động năng.',
          '<strong>Có ma sát / lực cản:</strong> Một phần cơ năng chuyển hóa thành <strong>nhiệt năng</strong> làm nóng vật và môi trường (con lắc dao động tắt dần).'
        ]],
        ['4. Ứng dụng thực tế', [
          'Tàu lượn siêu tốc (đỉnh đầu tiên cao nhất để tích trữ cơ năng cho toàn chặng), búa máy đóng cọc, đập thủy điện (Thế năng $\\to$ Động năng $\\to$ Điện năng).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Mẹo giải nhanh bài rơi tự do (bỏ qua lực cản):</strong> Tại vị trí chạm đất ($h=0$), toàn bộ thế năng ban đầu chuyển thành động năng: $\\frac{1}{2}mv^2 = Ph = 10mh \\Rightarrow v = \\sqrt{20h}$ (không phụ thuộc khối lượng $m$).'
        ]]
      ]
    },

    b04: {
      goal: 'Viết công thức tính Công cơ học ($A$), Công suất ($\\mathcal{P}$), phân biệt khi nào lực thực hiện công và quy đổi thành thạo các đơn vị J, kJ, W, kW, HP, cal, BTU.',
      toolkitTab: 'phy',
      branches: [
        ['1. Công cơ học ($A$)', [
          '<strong>Điều kiện có công:</strong> Có lực $\\vec{F}$ tác dụng lên vật và làm vật <strong>dịch chuyển</strong> một quãng đường $s$ (không vuông góc với lực).',
          '<strong>Công thức (khi $\\vec{F}$ cùng hướng dịch chuyển):</strong> $$A = F \\cdot s\\text{ (J)}$$ Với $F$ (N), $s$ (m).',
          '<strong>Quy đổi đơn vị:</strong> $1\\text{ kJ} = 10^3\\text{ J}$; $1\\text{ cal} = 4,186\\text{ J}$; $1\\text{ BTU} = 1055\\text{ J}$.'
        ]],
        ['2. Công suất ($\\mathcal{P}$)', [
          '<strong>Ý nghĩa:</strong> Đặc trưng cho <strong>tốc độ thực hiện công</strong> (công thực hiện được trong 1 giây).',
          '<strong>Công thức:</strong> $$\\mathcal{P} = \\frac{A}{t} = F \\cdot v\\text{ (W)}$$ Với $t$ là thời gian (s), $v$ là tốc độ đều (m/s).',
          '<strong>Đơn vị khác:</strong> $1\\text{ kW} = 10^3\\text{ W}$; $1\\text{ MW} = 10^6\\text{ W}$; <strong>1 mã lực:</strong> $1\\text{ HP} = 746\\text{ W}$.'
        ]],
        ['3. Hình họa phân biệt A > 0 và A = 0', [
          S('So sánh trường hợp lực cùng phương dịch chuyển và lực vuông góc phương dịch chuyển:', 'phy_work_power', 'Điều kiện để lực thực hiện công cơ học')
        ]],
        ['4. Ứng dụng & Bài toán kéo vật lên cao', [
          'Kéo đều vật khối lượng $m$ lên độ cao $h$: lực tối thiểu $F = P = 10m \\Rightarrow A = Ph = 10mh$.',
          'Công suất máy bơm, động cơ ô tô, máy điều hòa (BTU/h) cho biết khả năng làm việc nhanh hay chậm.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy A = 0:</strong> Vận động viên đứng yên giữ tạ nặng trên cao ($s = 0$) HOẶC người xách cặp đi đều trên đường nằm ngang ($\\vec{P} \\perp \\vec{s}$) thì <strong>công cơ học bằng 0</strong>.',
          '⚠️ <strong>Bẫy công suất vs công:</strong> Máy có công suất lớn hơn chưa chắc sinh công lớn hơn nếu thời gian hoạt động ngắn hơn.'
        ]]
      ]
    },

    // ==================== CHƯƠNG II: ÁNH SÁNG ====================
    b05: {
      goal: 'Phát biểu định luật khúc xạ ánh sáng, tính chiết suất tuyệt đối & tỉ đối, vẽ chính xác đường truyền tia sáng khi qua mặt phân cách 2 môi trường.',
      labId: 'refraction', lab: 'refraction',
      branches: [
        ['1. Hiện tượng & Định luật Khúc xạ', [
          '<strong>Hiện tượng:</strong> Tia sáng truyền xiên góc qua mặt phân cách giữa 2 môi trường trong suốt khác nhau bị <strong>gãy khúc</strong> tại điểm tới $I$.',
          '<strong>Định luật khúc xạ:</strong> Tia khúc xạ nằm trong mặt phẳng tới và ở bên kia pháp tuyến $NN\'$ so với tia tới; tỉ số $\\sin i / \\sin r$ không đổi:',
          '$$\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1} \\iff n_1 \\sin i = n_2 \\sin r$$'
        ]],
        ['2. Chiết suất môi trường ($n$)', [
          '<strong>Chiết suất tuyệt đối:</strong> $$n = \\frac{c}{v} \\ge 1$$ Trong đó $c = 3\\cdot 10^8\\text{ m/s}$ (tốc độ ánh sáng trong chân không), $v$ là tốc độ trong môi trường.',
          '<strong>Giá trị hay gặp:</strong> Không khí $n \\approx 1$; Nước $n \\approx 1,333$; Thủy tinh $n \\approx 1,5$; Kim cương $n \\approx 2,417$.'
        ]],
        ['3. Hình họa đường truyền tia khúc xạ', [
          S('Ánh sáng đi từ môi trường chiết suất nhỏ (không khí) sang lớn (nước) thì tia khúc xạ lệch LẠI GẦN pháp tuyến ($r < i$):', 'phy_refraction', 'Sơ đồ khúc xạ ánh sáng khi n1 < n2 (r < i)')
        ]],
        ['4. Hiện tượng thực tế & Mini-Lab', [
          'Nhìn chiếc đũa cắm nghiêng trong cốc nước thấy như bị gãy; nhìn đáy bể nước thấy cạn hơn thực tế; nhìn cá dưới nước thấy ở vị trí cao hơn thực.',
          'Dùng <strong>Mini-Lab Khúc xạ & PXTP</strong> để kéo góc tới $i$ và quan sát trực tiếp góc $r$ thay đổi.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Chiếu vuông góc mặt phân cách ($i = 0^\\circ$):</strong> Tia sáng truyền thẳng ($r = 0^\\circ$), không bị lệch hướng nhưng tốc độ vẫn thay đổi.',
          '⚠️ <strong>Nhầm góc tới $i$:</strong> Góc tới $i$ là góc hợp bởi tia tới và <strong>pháp tuyến</strong> (KHÔNG phải mặt phân cách!).'
        ]]
      ]
    },

    b06: {
      goal: 'Nêu đủ 2 điều kiện xảy ra hiện tượng phản xạ toàn phần, tính góc tới hạn $i_{th}$ và giải thích nguyên tắc hoạt động của sợi cáp quang.',
      labId: 'refraction', lab: 'refraction',
      branches: [
        ['1. Khái niệm Phản xạ toàn phần (PXTP)', [
          'Là hiện tượng toàn bộ tia sáng tới bị <strong>phản xạ trở lại</strong> môi trường ban đầu tại mặt phân cách, <strong>không còn tia khúc xạ</strong>.'
        ]],
        ['2. 2 Điều kiện bắt buộc xảy ra PXTP', [
          '<strong>Điều kiện 1:</strong> Ánh sáng truyền từ môi trường có chiết suất <strong>lớn sang nhỏ</strong> ($n_1 > n_2$, VD: từ nước hoặc thủy tinh ra không khí).',
          '<strong>Điều kiện 2:</strong> Góc tới lớn hơn hoặc bằng góc tới hạn ($i \\ge i_{th}$), với: $$\\sin i_{th} = \\frac{n_2}{n_1}$$',
          '<strong>Mốc nhớ nhanh:</strong> Nước → Không khí: $i_{th} \\approx 48,6^\\circ$; Thủy tinh ($n=1,5$) → Không khí: $i_{th} \\approx 41,8^\\circ$.'
        ]],
        ['3. Hình họa PXTP & Cấu tạo Cáp quang', [
          S('Cấu tạo sợi cáp quang dẫn sáng nhờ phản xạ toàn phần liên tiếp trong lõi:', 'phy_tir', 'Điều kiện PXTP và nguyên lí dẫn sáng của sợi cáp quang')
        ]],
        ['4. Ứng dụng & Hiện tượng tự nhiên', [
          '<strong>Cáp quang:</strong> Lõi bằng thủy tinh/nhựa siêu sạch có chiết suất $n_1$ lớn hơn lớp vỏ $n_2$ → truyền Internet tốc độ cao, ống nội soi y học.',
          '<strong>Ảo ảnh trên đường nhựa/sa mạc:</strong> Lớp không khí sát mặt đường bị nung nóng có chiết suất nhỏ hơn lớp trên → tia sáng từ bầu trời bị PXTP hắt lên mắt tạo cảm giác có vũng nước.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy kinh điển:</strong> Ánh sáng đi từ <strong>không khí vào nước</strong> ($n_1 < n_2$) thì dù góc tới $i$ lớn tới $89^\\circ$ vẫn <strong>KHÔNG BAO GIỜ</strong> xảy ra phản xạ toàn phần!'
        ]]
      ]
    },

    b07: {
      goal: 'Mô tả cấu tạo lăng kính, giải thích hiện tượng tán sắc ánh sáng trắng thành 7 màu cầu vồng và giải thích nguyên nhân vật có màu sắc khác nhau.',
      branches: [
        ['1. Lăng kính & Đường truyền tia sáng', [
          '<strong>Cấu tạo:</strong> Khối chất trong suốt (thủy tinh, nhựa) đồng chất, thường có tiết diện thẳng là hình tam giác.',
          'Khi chiếu tia sáng đơn sắc từ không khí qua lăng kính, tia ló luôn bị <strong>lệch về phía đáy</strong> của lăng kính.'
        ]],
        ['2. Tán sắc ánh sáng trắng', [
          '<strong>Hiện tượng:</strong> Chiếu chùm sáng trắng (ánh sáng Mặt Trời) qua lăng kính thu được dải màu biến thiên liên tục: <strong>Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím</strong>.',
          '<strong>Nguyên nhân:</strong> Ánh sáng trắng là hỗn hợp của nhiều ánh sáng màu; chiết suất của lăng kính khác nhau với mỗi màu ($n_{\\text{đỏ}} < \\dots < n_{\\text{tím}}$).',
          '<strong>Quy luật góc lệch:</strong> Tia <strong>Đỏ lệch ít nhất</strong>, tia <strong>Tím lệch nhiều nhất</strong> về phía đáy.'
        ]],
        ['3. Hình họa Tán sắc qua Lăng kính', [
          S('Quang phổ 7 màu liên tục thu được trên màn khi chiếu ánh sáng trắng qua lăng kính:', 'phy_prism', 'Tán sắc ánh sáng trắng qua lăng kính (Đỏ lệch ít, Tím lệch nhất)')
        ]],
        ['4. Màu sắc của vật dưới ánh sáng', [
          '<strong>Ánh sáng đơn sắc:</strong> Có một màu nhất định và <strong>không bị tán sắc</strong> khi qua lăng kính.',
          '<strong>Nguyên tắc nhìn thấy màu:</strong> Vật có màu nào là do vật đó <strong>phản xạ tốt ánh sáng màu đó</strong> và hấp thụ các màu còn lại (vật màu trắng phản xạ hầu hết các màu; vật màu đen hấp thụ tất cả các màu).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy chiếu ánh sáng màu:</strong> Chiếu ánh sáng ĐỎ vào chiếc lá màu LỤC thì lá hấp thụ ánh sáng đỏ và không có ánh sáng lục để phản xạ → mắt nhìn thấy lá có <strong>màu đen</strong>!'
        ]]
      ]
    },

    b08: {
      goal: 'Phân biệt thấu kính hội tụ & phân kì, nắm vững 2 tia sáng đặc biệt dựng ảnh và đặc điểm ảnh trong mọi trường hợp vị trí vật.',
      labId: 'lens', lab: 'lens',
      branches: [
        ['1. Phân biệt 2 loại Thấu kính', [
          '<strong>Thấu kính Hội tụ (TKHT):</strong> Phần rìa <strong>mỏng hơn</strong> phần giữa; chùm tới song song trục chính cho chùm ló <strong>hội tụ tại tiêu điểm $F\'$</strong>.',
          '<strong>Thấu kính Phân kì (TKPK):</strong> Phần rìa <strong>dày hơn</strong> phần giữa; chùm tới song song trục chính cho chùm ló <strong>loé rộng</strong> có đường kéo dài đi qua $F$.'
        ]],
        ['2. 2 Tia sáng đặc biệt dựng ảnh', [
          '<strong>Tia 1 (qua quang tâm $O$):</strong> Truyền thẳng, không bị đổi hướng.',
          '<strong>Tia 2 (song song trục chính):</strong> Cho tia ló đi qua tiêu điểm ảnh $F\'$ (TKHT) hoặc có đường kéo dài đi qua tiêu điểm $F$ (TKPK).'
        ]],
        ['3. Đặc điểm ảnh qua TKHT (có hình SVG)', [
          S('<strong>Trường hợp $d > f$:</strong> Cho <strong>ảnh thật, ngược chiều</strong> vật ($d > 2f$: nhỏ hơn; $d = 2f$: bằng vật; $f < d < 2f$: lớn hơn vật).', 'phy_lens_conv_real', 'Dựng ảnh thật qua TKHT khi d > f'),
          S('<strong>Trường hợp $d < f$:</strong> Cho <strong>ảnh ảo, cùng chiều, LỚN HƠN vật</strong> (ứng dụng kính lúp).', 'phy_lens_conv_virt', 'Dựng ảnh ảo lớn hơn vật qua TKHT khi d < f')
        ]],
        ['4. Đặc điểm ảnh qua TKPK (có hình SVG)', [
          S('<strong>Mọi vị trí đặt vật:</strong> TKPK luôn cho <strong>ảnh ảo, cùng chiều, NHỎ HƠN vật</strong> và luôn nằm trong khoảng tiêu cự $OF$.', 'phy_lens_div', 'Dựng ảnh ảo nhỏ hơn vật qua TKPK')
        ]],
        ['5. Bẫy đề & Cách nhận biết nhanh', [
          '⚠️ <strong>Mẹo phân biệt không chạm tay:</strong> Đưa thấu kính lại gần trang sách ($d < f$): thấy chữ <strong>to lên</strong> là TKHT; thấy chữ <strong>nhỏ đi</strong> là TKPK.',
          '⚠️ <strong>Công thức thấu kính (nâng cao ôn vào 10):</strong> TKHT ảnh thật $\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d\'}$; ảnh ảo $\\frac{1}{f} = \\frac{1}{d} - \\frac{1}{d\'}$; TKPK $\\frac{1}{f} = \\frac{1}{d\'} - \\frac{1}{d}$.'
        ]]
      ]
    },

    b09: {
      goal: 'Trình bày phương án bố trí thí nghiệm, thao tác đo và công thức tính tiêu cự thấu kính hội tụ theo phương pháp Silbermann ($d = d\' = 2f$).',
      labId: 'lens', lab: 'lens',
      branches: [
        ['1. Nguyên lí phương pháp Silbermann', [
          'Khi đặt vật sáng (chữ F) vuông góc trục chính cách TKHT đúng $d = 2f$, ảnh thu được trên màn là <strong>ảnh thật, ngược chiều, cao bằng vật ($h\' = h$)</strong> và cách thấu kính $d\' = 2f$.',
          'Khi đó khoảng cách từ vật đến màn là $L = d + d\' = 4f$, suy ra công thức tính tiêu cự:',
          '$$f = \\frac{d + d\'}{4}$$'
        ]],
        ['2. Bố trí thí nghiệm & Hình họa SVG', [
          S('Sơ đồ giá quang học đồng trục gồm Đèn + Vật chữ F, Thấu kính hội tụ đặt chính giữa và Màn hứng ảnh:', 'phy_silbermann', 'Phương pháp Silbermann đo tiêu cự TKHT (d = d\' = 2f)')
        ]],
        ['3. Quy trình 4 bước thực hành', [
          '<strong>Bước 1:</strong> Lắp nguồn sáng (vật $h$), TKHT và màn chắn đồng trục trên giá quang học.',
          '<strong>Bước 2:</strong> Đặt vật và màn sát thấu kính, sau đó <strong>dịch đều cả vật và màn ra xa dần thấu kính</strong> theo 2 phía sao cho luôn giữ $d = d\'$.',
          '<strong>Bước 3:</strong> Dừng lại khi ảnh trên màn rõ nét nhất và có chiều cao bằng vật ($h\' = h$); đo $d$ và $d\'$ (lặp lại ít nhất 3 lần).',
          '<strong>Bước 4:</strong> Tính giá trị trung bình $\\bar{f} = \\frac{\\bar{d} + \\bar{d\'}}{4}$ và sai số phép đo.'
        ]],
        ['4. Phương pháp mở rộng (Bessel)', [
          'Cố định vật và màn cách nhau một khoảng $L > 4f$. Dịch chuyển TKHT trong khoảng vật–màn sẽ tìm được <strong>2 vị trí</strong> cho ảnh rõ nét trên màn cách nhau đoạn $l$: $$f = \\frac{L^2 - l^2}{4L}$$'
        ]],
        ['5. Lưu ý giảm sai số thí nghiệm', [
          '⚠️ <strong>Lưu ý thực hành:</strong> Tâm vật sáng, quang tâm $O$ của thấu kính và tâm màn chắn phải nằm trên <strong>cùng một đường thẳng</strong> (đồng trục) để ảnh không bị lệch mép màn.'
        ]]
      ]
    },

    b10: {
      goal: 'Nêu cấu tạo, công dụng, công thức số bội giác $G$ của kính lúp và thành thạo phương pháp dựng ảnh tỉ lệ xích + giải tam giác đồng dạng.',
      labId: 'lens', lab: 'lens',
      branches: [
        ['1. Cấu tạo & Công dụng của Kính lúp', [
          '<strong>Cấu tạo:</strong> Là một <strong>thấu kính hội tụ</strong> có tiêu cự ngắn (thường $f < 25\\text{ cm}$).',
          '<strong>Công dụng:</strong> Dùng để quan sát các vật nhỏ (sửa đồng hồ, soi mạch điện tử, quan sát gân lá, côn trùng nhỏ).'
        ]],
        ['2. Số bội giác ($G$) & Cách dùng', [
          '<strong>Công thức:</strong> $$G = \\frac{25}{f\\text{ (cm)}}$$ (Trên vành kính thường ghi $2\\times, 3\\times, 5\\times...$).',
          '<strong>Cách đặt vật:</strong> Phải đặt vật <strong>trong khoảng tiêu cự</strong> ($d < f$) để mắt nhìn thấy <strong>ảnh ảo, cùng chiều, lớn hơn vật</strong>.',
          'Kính lúp có tiêu cự $f$ càng nhỏ thì số bội giác $G$ càng lớn (phóng đại càng mạnh).'
        ]],
        ['3. Hình họa dựng ảnh qua Kính lúp', [
          S('Vật AB đặt trong khoảng OF ($d < f$) tạo ảnh ảo A\'B\' lớn hơn vật:', 'phy_lens_conv_virt', 'Nguyên lí tạo ảnh phóng đại của Kính lúp (d < f)')
        ]],
        ['4. Phương pháp giải bài tập Thấu kính (Tam giác đồng dạng)', [
          '<strong>Bước 1:</strong> Chọn tỉ lệ xích hợp lí (VD: $1\\text{ cm}$ trên giấy ứng với $5\\text{ cm}$ thực tế) và dựng ảnh bằng 2 tia đặc biệt.',
          '<strong>Bước 2:</strong> Xét 2 cặp tam giác vuông đồng dạng chuẩn:',
          '• $\\Delta OAB \\sim \\Delta OA\'B\' \\Rightarrow \\frac{A\'B\'}{AB} = \\frac{OA\'}{OA} = \\frac{d\'}{d}$<br/>• $\\Delta F\'OI \\sim \\Delta F\'A\'B\' \\Rightarrow \\frac{A\'B\'}{OI} = \\frac{F\'A\'}{F\'O}$ (với $OI = AB$).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy đơn vị của $G$:</strong> Trong công thức $G = 25/f$, bắt buộc thay $f$ bằng đơn vị <strong>cm</strong> (VD: kính lúp ghi $5\\times \\Rightarrow f = 25/5 = 5\\text{ cm}$).',
          '⚠️ <strong>Bẫy vị trí vật:</strong> Nếu đưa kính lúp ra xa vật hơn tiêu cự ($d > f$) sẽ tạo ảnh thật ngược chiều, mắt nhìn gần sẽ bị nhòe.'
        ]]
      ]
    }
  };

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_PHY_1);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_PHY_1);
  }
})();
