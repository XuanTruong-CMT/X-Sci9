/**
 * X-Sci 9 Pro — Sơ đồ tư duy Vật lí 9 (Chương I & II: Bài 1 → Bài 10)
 * Đường dẫn: data/mm-phy-1.js
 * Phong cách v1.0.2-GK-CK: Thẻ 5 nhánh • Từ khóa + Công thức + Mũi tên (→) • Trọng tâm GK/CK chuẩn SGK KNTT.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_PHY_1 = {
    b01: {
      goal: 'Nhận biết dụng cụ thực hành KHTN 9, quy tắc an toàn hóa chất và viết báo cáo khoa học 8 mục.',
      branches: [
        ['1. Dụng cụ Quang & Điện từ', [
          '<strong>Quang học:</strong> Đèn 12V, laser, bản bán trụ, lăng kính, thấu kính hội tụ/phân kì, giá quang học đồng trục.',
          S('<strong>Điện từ:</strong> Điện kế (vạch 0 giữa → phát hiện chiều dòng điện), đồng hồ đa năng, cuộn dây 2 đèn LED ngược cực.', 'phy_em_induction', 'Điện kế & cuộn dây trong thí nghiệm cảm ứng điện từ')
        ]],
        ['2. Dụng cụ Hóa & Sinh học', [
          '<strong>Hóa học:</strong> Bát sứ (đun/cô cạn) • Phễu chiết (tách 2 chất lỏng không tan) • Lưới tản nhiệt (tránh nứt cốc thủy tinh).',
          '<strong>Sinh học:</strong> Kính hiển vi (vật kính $100\\times$ → cần dầu soi kính) • Tiêu bản NST • Mô hình DNA.'
        ]],
        ['3. An toàn & Bảo quản hóa chất', [
          'Đọc kĩ nhãn → lấy rắn bằng thìa sạch, lấy lỏng bằng ống hút nhỏ giọt → không đổ thừa ngược lại lọ gốc.',
          '<strong>Bảo quản:</strong> Na, K → ngâm dầu hỏa (tránh khí ẩm) • $\\ce{AgNO3}$ → lọ tối màu (tránh ánh sáng phân hủy).'
        ]],
        ['4. Báo cáo & Thuyết trình (8 mục)', [
          '<strong>8 mục chuẩn:</strong> Tiêu đề → Tóm tắt → Giới thiệu → Phương pháp → Kết quả → Thảo luận → Kết luận → Tài liệu tham khảo.',
          '<strong>Thuyết trình:</strong> Slide ít chữ, nhiều sơ đồ/bảng biểu hoặc Poster khổ A0/A1.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Pha loãng $\\ce{H2SO4}$ đặc bằng cách đổ nước vào acid → <strong>Chốt:</strong> Rót từ từ acid đặc vào nước theo đũa thủy tinh.',
          '⚠️ <strong>Hay gài:</strong> Chiếu laser trực tiếp để quan sát tia sáng → <strong>Chốt:</strong> Tuyệt đối không chiếu laser vào mắt; kiểm tra thang đo điện kế trước khi nối mạch.'
        ]]
      ]
    },

    b02: {
      goal: 'Nắm vững khái niệm, công thức Động năng ($W_đ$), Thế năng trọng trường ($W_t$) và quy đổi đơn vị chuẩn SI.',
      toolkitTab: 'phy',
      branches: [
        ['1. Động năng ($W_đ$)', [
          '<strong>Bản chất:</strong> Năng lượng do <strong>chuyển động</strong> ($v = 0 \\Rightarrow W_đ = 0$).',
          '<strong>Công thức:</strong> $$W_đ = \\frac{1}{2}mv^2\\text{ (J)}$$ $m$ (kg), $v$ (m/s) → phụ thuộc $m$ và <strong>$v^2$</strong>.'
        ]],
        ['2. Thế năng trọng trường ($W_t$)', [
          '<strong>Bản chất:</strong> Năng lượng do <strong>độ cao $h$</strong> so với gốc thế năng (thường chọn mặt đất).',
          '<strong>Công thức:</strong> $$W_t = P \\cdot h = 10m \\cdot h\\text{ (J)}$$ $P$ (N), $h$ (m) → đổi gốc thế năng $\\Rightarrow W_t$ thay đổi.'
        ]],
        ['3. Minh họa trực quan', [
          S('Biến thiên $h$ ($W_t$) và $v$ ($W_đ$) của con lắc đơn:', 'phy_energy_conv', 'Liên hệ độ cao h (Wt) và tốc độ v (Wđ)')
        ]],
        ['4. Ứng dụng thực tiễn', [
          '<strong>Thủy điện:</strong> Hồ chứa cao + tuabin đặt thấp → $h$ lớn → $W_t$ lớn → phát điện mạnh.',
          '<strong>An toàn giao thông:</strong> Xe nặng ($m$ lớn) hoặc chạy nhanh ($v$ lớn) → $W_đ$ rất lớn → quãng đường phanh dài.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Tốc độ tăng $2$ lần → $W_đ$ tăng $2$ lần → <strong>Chốt:</strong> $W_đ \\propto v^2 \\Rightarrow$ tăng $2^2 = 4$ lần.',
          '⚠️ <strong>Hay gài:</strong> Thay trực tiếp $\\text{km/h}$ và $\\text{g}$ vào công thức → <strong>Chốt:</strong> Đổi $\\text{km/h} \\xrightarrow{\\div 3,6} \\text{m/s}$, $\\text{g} \\xrightarrow{\\div 1000} \\text{kg}$.'
        ]]
      ]
    },

    b03: {
      goal: 'Tính Cơ năng ($W_C$), phân tích chuyển hóa $W_đ \\leftrightarrow W_t$ và vận dụng bảo toàn cơ năng.',
      toolkitTab: 'phy',
      branches: [
        ['1. Khái niệm & Công thức Cơ năng', [
          '<strong>Cơ năng ($W_C$):</strong> Tổng động năng và thế năng của vật.',
          '<strong>Công thức:</strong> $$W_C = W_đ + W_t = \\frac{1}{2}mv^2 + Ph\\text{ (J)}$$'
        ]],
        ['2. Chuyển hóa $W_đ \\leftrightarrow W_t$', [
          '<strong>Vật rơi / trượt xuống:</strong> $h$ giảm, $v$ tăng $\\Rightarrow W_t \\to W_đ$.',
          '<strong>Vật ném lên / leo dốc:</strong> $v$ giảm, $h$ tăng $\\Rightarrow W_đ \\to W_t$.',
          S('Sơ đồ chuyển hóa cơ năng con lắc đơn:', 'phy_energy_conv', 'Chuyển hóa Wt ↔ Wđ (Biên A, B: Wt max; Điểm O: Wđ max)')
        ]],
        ['3. Định luật bảo toàn cơ năng', [
          '<strong>Điều kiện:</strong> Bỏ qua ma sát & sức cản không khí $\\Rightarrow W_C = W_đ + W_t = \\text{không đổi}$.',
          '<strong>Hệ quả rơi tự do:</strong> $W_{t\\max} = W_{đ\\max} \\Rightarrow v_{\\text{chạm đất}} = \\sqrt{20h}$ (không phụ thuộc $m$).'
        ]],
        ['4. Khi có ma sát / lực cản', [
          'Cơ năng <strong>giảm dần</strong> $\\Rightarrow$ phần hao hụt chuyển hóa thành <strong>nhiệt năng</strong> (và âm thanh).',
          '<strong>Tàu lượn siêu tốc:</strong> Đỉnh đầu tiên cao nhất → đủ $W_C$ vượt các đỉnh sau thấp hơn.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Tại đỉnh cao nhất ($v = 0$) thì cơ năng bằng $0$ → <strong>Chốt:</strong> $W_đ = 0$ nhưng $W_t = W_{t\\max} \\Rightarrow W_C = W_t > 0$.',
          '⚠️ <strong>Hay gài:</strong> Thả rơi vật nặng hơn cùng độ cao (bỏ qua cản) thì chạm đất nhanh hơn → <strong>Chốt:</strong> $v = \\sqrt{20h}$ độc lập với khối lượng $m$.'
        ]]
      ]
    },

    b04: {
      goal: 'Phân biệt điều kiện có Công cơ học ($A$), tính Công suất ($\\mathcal{P}$) và quy đổi đơn vị J, W, HP, cal, BTU.',
      toolkitTab: 'phy',
      branches: [
        ['1. Công cơ học ($A$)', [
          '<strong>Điều kiện có công:</strong> Có lực $F$ tác dụng + vật dịch chuyển $s > 0$ (không vuông góc $\\vec{F}$).',
          '<strong>Công thức (lực cùng hướng dịch chuyển):</strong> $$A = F \\cdot s\\text{ (J)}$$ $1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$.'
        ]],
        ['2. Công suất ($\\mathcal{P}$)', [
          '<strong>Ý nghĩa:</strong> Tốc độ thực hiện công (công thực hiện trong $1\\text{ s}$).',
          '<strong>Công thức:</strong> $$\\mathcal{P} = \\frac{A}{t} = F \\cdot v\\text{ (W)}$$ $1\\text{ W} = 1\\text{ J/s}$, $1\\text{ kW} = 1000\\text{ W}$.'
        ]],
        ['3. Đơn vị thực tế hay gặp', [
          '<strong>Công / Năng lượng:</strong> $1\\text{ kJ} = 1000\\text{ J}$ • $1\\text{ cal} \\approx 4,186\\text{ J}$ • $1\\text{ BTU} \\approx 1055\\text{ J}$.',
          '<strong>Công suất:</strong> $1\\text{ HP (mã lực)} = 746\\text{ W}$ • $1\\text{ MW} = 10^6\\text{ W}$.'
        ]],
        ['4. Minh họa khi nào $A > 0$ và $A = 0$', [
          S('Phân biệt trường hợp lực sinh công và lực không sinh công:', 'phy_work_power', 'Lực vuông góc hướng dịch chuyển (P ⊥ s) hoặc đứng yên (s = 0) ⇒ A = 0')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Xách cặp đi ngang $50\\text{ m}$ → tính công trọng lực $A = P\\cdot s$ → <strong>Chốt:</strong> $\\vec{P} \\perp \\vec{s} \\Rightarrow A_P = 0\\text{ J}$.',
          '⚠️ <strong>Hay gài:</strong> Dùng $\\mathcal{P} = F\\cdot v$ nhưng để $v$ theo $\\text{km/h}$ → <strong>Chốt:</strong> Bắt buộc đổi $v$ sang $\\text{m/s}$ ($\\div 3,6$) và $t$ sang giây.'
        ]]
      ]
    },

    b05: {
      goal: 'Phát biểu Định luật khúc xạ ánh sáng, tính chiết suất $n$ và giải thích hiện tượng quang học đời sống.',
      labId: 'refraction',
      branches: [
        ['1. Hiện tượng khúc xạ ánh sáng', [
          '<strong>Định nghĩa:</strong> Tia sáng truyền xiên góc qua mặt phân cách 2 môi trường trong suốt → bị <strong>gãy khúc</strong>.',
          '<strong>Chiếu vuông góc ($i = 0^\\circ$):</strong> $r = 0^\\circ$ → tia sáng truyền thẳng (tốc độ vẫn đổi).'
        ]],
        ['2. Định luật khúc xạ & Chiết suất', [
          'Tia khúc xạ nằm trong mặt phẳng tới, ở <strong>bên kia pháp tuyến</strong> so với tia tới.',
          '<strong>Hệ thức:</strong> $$\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1} \\iff n_1\\sin i = n_2\\sin r$$',
          '<strong>Chiết suất tuyệt đối:</strong> $n = \\frac{c}{v} \\ge 1$ ($c = 3\\cdot 10^8\\text{ m/s}$). Không khí $n \\approx 1$, nước $1,333$, thủy tinh $1,5$.'
        ]],
        ['3. Chiều lệch tia khúc xạ', [
          '<strong>$n_1 < n_2$ (khí → nước/kính):</strong> $r < i$ → lệch <strong>gần</strong> pháp tuyến.',
          '<strong>$n_1 > n_2$ (nước/kính → khí):</strong> $r > i$ → lệch <strong>xa</strong> pháp tuyến.'
        ]],
        ['4. Hình họa & Hiện tượng thực tế', [
          S('Đường truyền tia sáng từ không khí vào nước:', 'phy_refraction', 'Khúc xạ khí → nước: n₁ < n₂ ⇒ r < i'),
          '<strong>Thực tế:</strong> Đũa cắm nghiêng trông như gãy ở mặt nước • Bể bơi trông nông hơn độ sâu thật.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Cho góc giữa tia tới và <em>mặt phân cách</em> là $30^\\circ$ → lấy $i = 30^\\circ$ → <strong>Chốt:</strong> Góc tới hợp với <strong>pháp tuyến</strong> $\\Rightarrow i = 90^\\circ - 30^\\circ = 60^\\circ$.',
          '⚠️ <strong>Hay gài:</strong> Góc $i$ tăng $2$ lần → $r$ tăng $2$ lần → <strong>Chốt:</strong> Tỉ lệ theo $\\sin i / \\sin r$, KHÔNG tỉ lệ bậc nhất $i / r$.'
        ]]
      ]
    },

    b06: {
      goal: 'Nắm 2 điều kiện xảy ra Phản xạ toàn phần (PXTP), tính góc tới hạn $i_{th}$ và ứng dụng sợi cáp quang.',
      labId: 'refraction',
      branches: [
        ['1. Hiện tượng Phản xạ toàn phần', [
          '<strong>Định nghĩa:</strong> Toàn bộ tia sáng tới bị phản xạ ngược lại môi trường cũ tại mặt phân cách → <strong>không có tia khúc xạ</strong>.',
          'Khi xảy ra PXTP: góc phản xạ $i\' = i$.'
        ]],
        ['2. Hai điều kiện bắt buộc', [
          '<strong>ĐK 1 (Chiết suất):</strong> Truyền từ chiết suất lớn sang nhỏ ($n_1 > n_2$).',
          '<strong>ĐK 2 (Góc tới):</strong> $$i \\ge i_{th}\\quad\\text{với }\\sin i_{th} = \\frac{n_2}{n_1}$$',
          '<strong>Mốc hay gặp ra khí ($n_2=1$):</strong> Nước $i_{th}\\approx 48,6^\\circ$ • Thủy tinh $41,8^\\circ$ • Kim cương $24,4^\\circ$.'
        ]],
        ['3. Sợi cáp quang & Ảo ảnh', [
          '<strong>Cáp quang:</strong> Lõi $n_1 >$ vỏ $n_2$ → ánh sáng PXTP liên tiếp dọc lõi (Internet, ống nội soi y học).',
          '<strong>Ảo ảnh đường nhựa nóng:</strong> Khí sát mặt đường nóng ($n$ nhỏ) → ánh sáng bầu trời bị PXTP hắt lên mắt.'
        ]],
        ['4. Hình họa PXTP & Cáp quang', [
          S('Điều kiện PXTP và đường truyền tia sáng trong sợi cáp quang:', 'phy_tir', 'PXTP tại i ≥ ith và ứng dụng truyền sáng trong sợi cáp quang')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Chiếu từ không khí vào nước góc $i = 80^\\circ$ có PXTP không? → <strong>Chốt:</strong> KHÔNG BAO GIỜ (vì $n_1 < n_2$).',
          '⚠️ <strong>Hay gài:</strong> Lắp công thức ngược $\\sin i_{th} = n_1/n_2 > 1$ → <strong>Chốt:</strong> Luôn lấy <strong>nhỏ chia lớn</strong> ($n_2 / n_1 < 1$).'
        ]]
      ]
    },

    b07: {
      goal: 'Hiểu hiện tượng tán sắc ánh sáng trắng qua lăng kính và giải thích màu sắc của các vật dưới ánh sáng màu.',
      branches: [
        ['1. Lăng kính & Đường truyền tia sáng', [
          '<strong>Cấu tạo:</strong> Khối trong suốt đồng chất (thủy tinh/nhựa), tiết diện tam giác.',
          '<strong>Tính chất:</strong> Tia sáng đơn sắc qua lăng kính (trong không khí) luôn <strong>lệch về phía đáy</strong>, không đổi màu.'
        ]],
        ['2. Hiện tượng Tán sắc ánh sáng trắng', [
          '<strong>Hiện tượng:</strong> Ánh sáng trắng qua lăng kính → tách dải 7 màu liên tục: <strong>Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím</strong>.',
          '<strong>Nguyên nhân:</strong> Ánh sáng trắng gồm nhiều màu + chiết suất tăng từ đỏ đến tím ($n_{\\text{đỏ}} < \\dots < n_{\\text{tím}}$) → <strong>Đỏ lệch ít nhất, Tím lệch nhiều nhất</strong>.'
        ]],
        ['3. Hình họa Tán sắc qua Lăng kính', [
          S('Chùm sáng trắng tách thành 7 màu lệch về phía đáy lăng kính:', 'phy_prism', 'Tán sắc ánh sáng trắng (Đỏ lệch ít nhất, Tím lệch nhiều nhất)')
        ]],
        ['4. Màu sắc của vật', [
          '<strong>Vật màu X:</strong> Phản xạ tốt ánh sáng màu X, hấp thụ các màu khác.',
          '<strong>Vật trắng:</strong> Phản xạ tốt mọi ánh sáng màu → chiếu màu nào thấy màu đó.',
          '<strong>Vật đen:</strong> Hấp thụ hầu hết mọi ánh sáng màu → áo trắng mùa hè mát hơn áo đen.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Chiếu ánh sáng ĐỎ vào lá cây màu LỤC → thấy màu vàng/đỏ → <strong>Chốt:</strong> Lá lục hấp thụ ánh sáng đỏ → thấy màu <strong>ĐEN</strong>.',
          '⚠️ <strong>Hay gài:</strong> Lăng kính tự nhuộm màu cho ánh sáng trắng → <strong>Chốt:</strong> Lăng kính chỉ <em>tách</em> các ánh sáng màu vốn đã có sẵn trong ánh sáng trắng.'
        ]]
      ]
    },

    b08: {
      goal: 'Phân biệt Thấu kính hội tụ (TKHT) và Thấu kính phân kì (TKPK), dựng ảnh bằng 2 tia đặc biệt và tính $d\', h\'$.',
      labId: 'lens',
      branches: [
        ['1. Nhận diện TKHT & TKPK', [
          '<strong>TKHT:</strong> Rìa mỏng hơn giữa • Chùm tới song song trục chính → hội tụ tại $F\'$.',
          '<strong>TKPK:</strong> Rìa dày hơn giữa • Chùm tới song song trục chính → tia ló kéo dài đi qua $F$.',
          '<strong>Quang tâm $O$:</strong> Mọi tia qua $O$ đều <strong>truyền thẳng</strong> • Tiêu cự $OF = OF\' = f$.'
        ]],
        ['2. Đặc điểm ảnh qua TKHT', [
          '<strong>$d > 2f$:</strong> Ảnh thật, ngược chiều, nhỏ hơn vật • <strong>$d = 2f$:</strong> Ảnh thật, ngược chiều, bằng vật ($d\'=2f$).',
          '<strong>$f < d < 2f$:</strong> Ảnh thật, ngược chiều, lớn hơn vật • <strong>$d < f$:</strong> Ảnh ảo, cùng chiều, lớn hơn vật.',
          S('Dựng ảnh thật ($d > f$) qua TKHT:', 'phy_lens_conv_real', 'TKHT (d > f): Ảnh thật, ngược chiều vật')
        ]],
        ['3. Đặc điểm ảnh qua TKPK', [
          '<strong>Mọi vị trí đặt vật:</strong> Luôn cho <strong>ảnh ảo, cùng chiều, nhỏ hơn vật</strong> và nằm trong khoảng $OF$ ($d\' < f$).',
          S('Dựng ảnh ảo qua TKPK:', 'phy_lens_div', 'TKPK: Luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật')
        ]],
        ['4. Hệ thức tam giác đồng dạng', [
          '<strong>Độ phóng đại:</strong> $\\frac{h\'}{h} = \\frac{d\'}{d}$ (từ $\\Delta OAB \\sim \\Delta OA\'B\'$).',
          '<strong>Liên hệ $d, d\', f$:</strong> TKHT ảnh thật: $\\frac{1}{f}=\\frac{1}{d}+\\frac{1}{d\'}$ • TKHT ảnh ảo: $\\frac{1}{f}=\\frac{1}{d}-\\frac{1}{d\'}$ • TKPK: $\\frac{1}{f}=\\frac{1}{d\'}-\\frac{1}{d}$.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Nhìn chữ gần kính thấy chữ to lên → kết luận là TKPK → <strong>Chốt:</strong> Chữ to lên là <strong>TKHT</strong> ($d < f$); chữ nhỏ đi mới là <strong>TKPK</strong>.',
          '⚠️ <strong>Hay gài:</strong> Ảnh cùng chiều vật là ảnh thật → <strong>Chốt:</strong> Qua 1 thấu kính đơn: cùng chiều = <strong>ảnh ảo</strong> (không hứng được trên màn), ngược chiều = <strong>ảnh thật</strong>.'
        ]]
      ]
    },

    b09: {
      goal: 'Thực hành đo tiêu cự TKHT theo phương pháp Silbermann ($f = (d + d\')/4$) và tính giá trị trung bình.',
      labId: 'lens',
      branches: [
        ['1. Nguyên tắc Silbermann', [
          'Đặt vật và màn đối xứng 2 bên TKHT ($d = d\'$) sao cho ảnh thật rõ nét, ngược chiều và <strong>cao bằng vật ($h\' = h$)</strong>.',
          '<strong>Công thức:</strong> $$d = d\' = 2f \\Rightarrow f = \\frac{d + d\'}{4} = \\frac{L}{4}$$'
        ]],
        ['2. Dụng cụ & Lắp đặt chuẩn', [
          'Đèn chiếu khe chữ F (vật sáng) + TKHT cần đo + màn hứng có vạch mm + giá quang học có thước đo.',
          '<strong>Bắt buộc:</strong> Căn chỉnh tâm vật, quang tâm $O$, tâm màn <strong>cùng độ cao & thẳng hàng (đồng trục)</strong>.'
        ]],
        ['3. Sơ đồ bố trí thực hành', [
          S('Giá quang học thực hành phương pháp Silbermann:', 'phy_silbermann', 'Silbermann: d = d\' = 2f ⇒ L = d + d\' = 4f')
        ]],
        ['4. Quy trình đo & Xử lí số liệu', [
          'Đặt sát kính → dịch đều vật & màn ra xa (giữ $d = d\'$) → dừng khi ảnh rõ nét & $h\' = h$ → ghi $L = d + d\'$.',
          'Lặp lại <strong>3 lần đo</strong> → tính trung bình $\\bar{f} = \\frac{f_1 + f_2 + f_3}{3}$ để giảm sai số ngẫu nhiên.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Lấy $f = (d + d\')/2$ → <strong>Chốt:</strong> Vì $d = 2f, d\' = 2f$ nên phải chia cho <strong>4</strong> ($f = L/4$).',
          '⚠️ <strong>Hay gài:</strong> Dùng Silbermann đo tiêu cự TKPK → <strong>Chốt:</strong> TKPK không tạo ảnh thật trên màn nên <strong>không dùng được</strong> phương pháp này.'
        ]]
      ]
    },

    b10: {
      goal: 'Hiểu cấu tạo Kính lúp, tính số bội giác $G = 25/f$ và giải bài toán dựng ảnh thấu kính.',
      labId: 'lens',
      branches: [
        ['1. Cấu tạo & Số bội giác Kính lúp', [
          '<strong>Cấu tạo:</strong> Là một <strong>thấu kính hội tụ tiêu cự ngắn</strong> ($f < 25\\text{ cm}$) dùng quan sát vật nhỏ.',
          '<strong>Số bội giác:</strong> $$G = \\frac{25}{f\\text{ (cm)}}$$ Kính ghi $2,5\\times \\Rightarrow f = 10\\text{ cm}$ ($f$ càng nhỏ $\\Rightarrow G$ càng lớn).'
        ]],
        ['2. Cách sử dụng Kính lúp đúng', [
          '<strong>Vị trí vật:</strong> Phải đặt vật <strong>trong khoảng tiêu cự ($d < f$)</strong>.',
          '<strong>Tính chất ảnh:</strong> Ảnh ảo, cùng chiều, lớn hơn vật → dịch vật gần $F$ (vẫn $d < f$) thì ảnh càng to.'
        ]],
        ['3. Hình họa tạo ảnh qua Kính lúp', [
          S('Đường truyền 2 tia đặc biệt tạo ảnh ảo phóng đại qua kính lúp:', 'phy_lens_conv_virt', 'Kính lúp (d < f): Ảnh ảo, cùng chiều, lớn hơn vật')
        ]],
        ['4. Phương pháp giải bài tập Thấu kính', [
          '<strong>Bước 1:</strong> Chọn tỉ lệ xích hợp lí → vẽ vật $AB$, kính, $F, F\'$ → vẽ 2 tia (qua $O$ và $\\parallel$ trục chính).',
          '<strong>Bước 2:</strong> Dùng 2 cặp tam giác đồng dạng $\\Delta OAB \\sim \\Delta OA\'B\'$ và $\\Delta F\'OI \\sim \\Delta F\'A\'B\'$ tính $d\', h\'$.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Thay $f$ đơn vị mét vào $G = 25/f$ → <strong>Chốt:</strong> Bắt buộc để $f$ theo đơn vị <strong>cm</strong>.',
          '⚠️ <strong>Hay gài:</strong> Tính khoảng cách vật – ảnh ảo bằng $d + d\'$ → <strong>Chốt:</strong> Ảnh ảo nằm <strong>cùng phía</strong> vật nên khoảng cách là $|d\' - d|$ (chỉ ảnh thật mới là $d + d\'$).'
        ]]
      ]
    }
};

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_PHY_1);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_PHY_1);
  }
})();
