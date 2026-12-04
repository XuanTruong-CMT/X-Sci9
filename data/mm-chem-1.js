/**
 * X-Sci 9 Pro — Sơ đồ tư duy Hóa học 9 (Chương VI & VII: Bài 18 → Bài 25)
 * Đường dẫn: data/mm-chem-1.js
 * Phong cách v1.0.2-GK-CK: Thẻ 5 nhánh • Từ khóa + Công thức + Mũi tên (→) • Trọng tâm GK/CK chuẩn SGK KNTT.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_CHEM_1 = {
    b18: {
      goal: 'Nắm 4 tính chất vật lí chung, 4 nhóm phản ứng hóa học của kim loại và bài toán tính theo PTHH ở đkc ($24,79\\text{ L/mol}$).',
      labId: 'activity',
      toolkitTab: 'chem1',
      branches: [
        ['1. Tính chất vật lí chung & Kỉ lục', [
          '<strong>4 tính chất chung:</strong> Tính dẻo • Dẫn điện • Dẫn nhiệt • Có ánh kim.',
          '<strong>Kỉ lục SGK:</strong> Dẻo nhất: <strong>Au</strong> • Dẫn điện: <strong>Ag > Cu > Au > Al > Fe</strong> • Lỏng ở đkt: <strong>Hg</strong> ($-39^\\circ\\text{C}$) • $t^\\circ_{nc}$ cao nhất: <strong>W</strong> ($3410^\\circ\\text{C}$).'
        ]],
        ['2. Tác dụng Phi kim ($\\ce{O2, Cl2, S}$)', [
          '<strong>Với $\\ce{O2}$:</strong> Hầu hết tạo oxide (trừ Au, Pt) → $\\ce{3Fe + 2O2 ->[t^\\circ] Fe3O4}$ • $\\ce{2Mg + O2 ->[t^\\circ] 2MgO}$.',
          '<strong>Với $\\ce{Cl2}$:</strong> Tạo muối chloride → $\\ce{2Fe + 3Cl2 ->[t^\\circ] 2FeCl3}$ (sắt hóa trị <strong>III</strong>).'
        ]],
        ['3. Tác dụng Nước & Dung dịch Acid', [
          '<strong>Với $\\ce{H2O}$ ($t^\\circ$ thường):</strong> K, Na, Ca → base + $\\ce{H2 ^}$ (VD: $\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$).',
          '<strong>Với dd HCl, $\\ce{H2SO4}$ loãng:</strong> Kim loại trước H → muối + $\\ce{H2 ^}$ (VD: $\\ce{Fe + 2HCl -> FeCl2 + H2 ^}$, $\\ce{2Al + 6HCl -> 2AlCl3 + 3H2 ^}$).'
        ]],
        ['4. Tác dụng Dung dịch Muối', [
          'Từ Mg trở đi: Kim loại đứng trước đẩy kim loại đứng sau khỏi dd muối.',
          '<strong>Ví dụ chuẩn:</strong> $\\ce{Fe + CuSO4 -> FeSO4 + Cu v}$ (đồng đỏ nâu bám đinh sắt, màu xanh lam nhạt dần).',
          S('Tra nhanh khả năng phản ứng theo Dãy hoạt động hóa học:', 'chem_reactivity_series', 'Dãy HĐHH kim loại chuẩn SGK KHTN 9 KNTT')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Viết $\\ce{Fe + HCl -> FeCl3}$ → <strong>Chốt:</strong> $\\ce{Fe + HCl}$ tạo <strong>$\\ce{FeCl2}$ (II)</strong>; chỉ $\\ce{Fe + Cl2}$ mới tạo <strong>$\\ce{FeCl3}$ (III)</strong>.',
          '⚠️ <strong>Hay gài:</strong> Dùng $22,4\\text{ L/mol}$ cho khí ở đkc → <strong>Chốt:</strong> Chuẩn SGK GDPT 2018 ($25^\\circ\\text{C}, 1\\text{ bar}$): $V = n \\times 24,79\\text{ L}$.'
        ]]
      ]
    },

    b19: {
      goal: 'Thuộc thứ tự Dãy hoạt động hóa học của kim loại và vận dụng 4 ý nghĩa dự đoán phản ứng.',
      labId: 'activity',
      toolkitTab: 'chem1',
      branches: [
        ['1. Thứ tự chuẩn SGK KNTT', [
          '$$\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$$',
          'Mức độ hoạt động hóa học <strong>giảm dần từ trái sang phải</strong>.'
        ]],
        ['2. Ý nghĩa 1 & 2 (Với Nước & Acid)', [
          '<strong>Nhóm K, Na, Ca:</strong> Phản ứng nước ở nhiệt độ thường → dung dịch kiềm + $\\ce{H2 ^}$.',
          '<strong>Kim loại đứng trước (H):</strong> Phản ứng dd HCl, $\\ce{H2SO4}$ loãng → muối + $\\ce{H2 ^}$.',
          '<strong>Cu, Ag, Au (sau H):</strong> Không tác dụng dd HCl, $\\ce{H2SO4}$ loãng.'
        ]],
        ['3. Ý nghĩa 3 (Đẩy kim loại từ muối)', [
          '<strong>Từ Mg trở đi:</strong> Kim loại mạnh đứng trước đẩy kim loại yếu đứng sau ra khỏi dd muối.',
          '<strong>Ứng dụng làm sạch muối:</strong> Làm sạch dd $\\ce{FeSO4}$ lẫn $\\ce{CuSO4}$ → dùng bột <strong>Fe dư</strong> rồi lọc.'
        ]],
        ['4. Thước màu Dãy HĐHH trực quan', [
          S('Phân vùng phản ứng trên Dãy hoạt động hóa học:', 'chem_reactivity_series', '3 vùng phản ứng quan trọng trên Dãy HĐHH kim loại')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Thả Na vào dd $\\ce{CuSO4}$ thu được Cu màu đỏ → <strong>Chốt:</strong> Na tác dụng $\\ce{H2O}$ trước ($\\ce{H2 ^}$ + NaOH) → tạo kết tủa xanh lam <strong>$\\ce{Cu(OH)2 v}$</strong>.',
          '⚠️ <strong>Hay gài:</strong> Dùng Zn làm sạch dd $\\ce{FeSO4}$ lẫn $\\ce{CuSO4}$ → <strong>Chốt:</strong> Zn đẩy cả Fe lẫn Cu tạo tạp chất $\\ce{ZnSO4}$ (phải dùng Fe dư).'
        ]]
      ]
    },

    b20: {
      goal: 'Phân biệt phương pháp tách Al, Fe, Zn trong công nghiệp và so sánh hợp kim Gang, Thép, Inox, Duralumin.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Nguyên tắc tách kim loại theo mức hoạt động', [
          '<strong>Mạnh (K, Na, Ca, Mg, Al):</strong> Điện phân nóng chảy → $\\ce{2Al2O3 ->[\\text{đpnc, cryolite}] 4Al + 3O2 ^}$.',
          '<strong>Trung bình (Zn, Fe, Pb...):</strong> Nhiệt luyện (dùng C, CO ở $t^\\circ$ cao) → $\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2}$, $\\ce{ZnO + C ->[t^\\circ] Zn + CO ^}$.',
          '<strong>Yếu (Au, Pt):</strong> Thường gặp dạng đơn chất tự do trong tự nhiên.'
        ]],
        ['2. Lò cao luyện Gang & Điện phân Nhôm', [
          S('Lò cao luyện gang từ quặng hematite ($\\ce{Fe2O3}$):', 'chem_blast_furnace', 'Lò cao: CO khử Fe2O3; đá vôi CaCO3 tạo xỉ CaSiO3 nổi bảo vệ gang'),
          S('Bể điện phân nóng chảy $\\ce{Al2O3}$:', 'chem_al_electrolysis', 'Cryolite hạ t°nc từ 2050°C xuống ~950°C, tiết kiệm điện năng')
        ]],
        ['3. Hợp kim là gì? Ưu điểm', [
          '<strong>Khái niệm:</strong> Vật liệu kim loại chứa kim loại cơ bản + kim loại khác hoặc phi kim.',
          '<strong>Ưu điểm:</strong> Cứng hơn, bền cơ học hơn, chống ăn mòn tốt hơn kim loại nguyên chất.'
        ]],
        ['4. Các hợp kim trọng tâm SGK', [
          '<strong>Gang:</strong> Fe + $2\\text{–}5\\%$ C (cứng, giòn, dễ đúc → bệ máy, nắp cống).',
          '<strong>Thép:</strong> Fe + $< 2\\%$ C (cứng, dẻo, chịu lực → xây dựng, cầu đường) • Luyện thép: thổi $\\ce{O2}$ giảm C trong gang lỏng.',
          '<strong>Inox:</strong> Fe–C + Cr, Ni (chống gỉ) • <strong>Duralumin:</strong> Al + Cu, Mg, Mn (nhẹ, bền → vỏ máy bay).'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Dùng khí CO khử $\\ce{Al2O3}$ để tách nhôm → <strong>Chốt:</strong> Al hoạt động mạnh, $\\ce{Al2O3}$ bền nhiệt nên chỉ tách bằng <strong>điện phân nóng chảy</strong>.',
          '⚠️ <strong>Hay gài:</strong> Nhầm hàm lượng C giữa Gang và Thép → <strong>Chốt:</strong> Gang $2\\text{–}5\\%$ C (nhiều C hơn → giòn); Thép $< 2\\%$ C (ít C hơn → dẻo bền).'
        ]]
      ]
    },

    b21: {
      goal: 'Nêu ứng dụng của C, S, Cl₂ và phân biệt sự khác nhau cơ bản giữa Phi kim với Kim loại.',
      branches: [
        ['1. Ứng dụng Carbon (C)', [
          '<strong>Than hoạt tính:</strong> Xốp, hấp phụ mạnh → lõi lọc nước, khử mùi, mặt nạ phòng độc.',
          '<strong>Kim cương:</strong> Cứng nhất tự nhiên → mũi khoan, dao cắt kính, trang sức.',
          '<strong>Than chì (graphite):</strong> Mềm, <strong>dẫn điện tốt</strong> → ruột bút chì, điện cực pin.'
        ]],
        ['2. Ứng dụng Lưu huỳnh (S) & Chlorine ($\\ce{Cl2}$)', [
          '<strong>Lưu huỳnh (rắn màu vàng):</strong> Sản xuất $\\ce{H2SO4}$, lưu hóa cao su, làm diêm.',
          '<strong>Chlorine (khí vàng lục, độc):</strong> Khử trùng nước sinh hoạt, tẩy trắng, sản xuất nhựa PVC và nước Javel ($\\ce{Cl2 + 2NaOH -> NaCl + NaClO + H2O}$).'
        ]],
        ['3. Khác nhau giữa Kim loại & Phi kim', [
          '<strong>Trạng thái & Vật lí:</strong> Kim loại chủ yếu rắn (trừ Hg), dẫn điện/nhiệt, dẻo, ánh kim ↔ Phi kim đủ 3 thể (lỏng: $\\ce{Br2}$), hầu hết cách điện (trừ than chì), giòn.',
          '<strong>Hóa học:</strong> Kim loại nhường e (ion dương), + $\\ce{O2}$ thường tạo <strong>oxide base</strong> ↔ Phi kim nhận e (ion âm), + $\\ce{O2}$ thường tạo <strong>oxide acid</strong> ($\\ce{CO2, SO2}$).'
        ]],
        ['4. Bảng so sánh trực quan', [
          S('Đối chiếu tính chất vật lí và hóa học của Kim loại vs Phi kim:', 'chem_metal_nonmetal', 'Kim loại vs Phi kim: trạng thái, dẫn điện, nhường/nhận e, loại oxide')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Mọi phi kim đều không dẫn điện → <strong>Chốt:</strong> <strong>Than chì</strong> là phi kim dẫn điện tốt.',
          '⚠️ <strong>Hay gài:</strong> Kim cương và than chì là 2 nguyên tố khác nhau → <strong>Chốt:</strong> Đều là đơn chất của cùng nguyên tố <strong>Carbon (C)</strong>, chỉ khác cấu trúc tinh thể.'
        ]]
      ]
    },

    b22: {
      goal: 'Phân biệt hợp chất hữu cơ (HCHC) với vô cơ, Hydrocarbon với Dẫn xuất và viết đúng công thức cấu tạo theo hóa trị.',
      branches: [
        ['1. Khái niệm Hợp chất hữu cơ', [
          '<strong>Định nghĩa:</strong> Hợp chất của <strong>Carbon (C)</strong> (trừ $\\ce{CO, CO2, H2CO3}$ và các muối carbonate $\\ce{CaCO3, Na2CO3, NaHCO3}$...).',
          '<strong>Thành phần:</strong> Luôn có C, thường có H, có thể thêm O, N, Cl...'
        ]],
        ['2. Phân loại HCHC (2 nhóm)', [
          '<strong>Hydrocarbon:</strong> Chỉ gồm 2 nguyên tố <strong>C và H</strong> (VD chuẩn SGK: $\\ce{CH4, C2H6, C2H4, C3H8, C4H10}$).',
          '<strong>Dẫn xuất hydrocarbon:</strong> Ngoài C, H còn có O, N, Cl... (VD: $\\ce{C2H5OH, CH3COOH, C6H12O6, CH3Cl}$).'
        ]],
        ['3. CTPT, CTCT & Quy tắc hóa trị', [
          '<strong>CTPT:</strong> Cho biết thành phần và số lượng nguyên tử mỗi nguyên tố (VD: $\\ce{C2H6O}$).',
          '<strong>CTCT:</strong> Cho biết <strong>trật tự liên kết</strong> giữa các nguyên tử → $\\ce{CH3-CH2-OH} \\ne \\ce{CH3-O-CH3}$ (cùng $\\ce{C2H6O}$).',
          '<strong>Hóa trị bắt buộc:</strong> <strong>C (IV) • H (I) • O (II)</strong> → mỗi nguyên tử C luôn đủ đúng 4 nét gạch hóa trị.'
        ]],
        ['4. Hình họa Liên kết của Carbon', [
          S('Minh họa hóa trị IV của Carbon trong $\\ce{CH4}$ (liên kết đơn) và $\\ce{C2H4}$ (liên kết đôi):', 'chem_alkane_alkene', 'C luôn đủ 4 nét gạch hóa trị: CH4 (4 LK đơn) và C2H4 (1 LK đôi + 2 LK đơn)')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Chọn HCHC trong dãy chứa $\\ce{CO2, CaCO3, NaHCO3, H2CO3}$ → <strong>Chốt:</strong> Loại ngay vì đây đều là hợp chất <strong>VÔ CƠ</strong>.',
          '⚠️ <strong>Hay gài:</strong> Chọn $\\ce{CH3Cl}$ là hydrocarbon vì không có O → <strong>Chốt:</strong> Có thêm Cl nên là <strong>dẫn xuất hydrocarbon</strong>.'
        ]]
      ]
    },

    b23: {
      goal: 'Nắm công thức chung, gọi tên 4 alkane đầu dãy, viết PTHH đốt cháy và ứng dụng làm nhiên liệu.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Khái niệm & Công thức chung', [
          '<strong>Alkane:</strong> Hydrocarbon mạch hở, phân tử <strong>chỉ chứa liên kết đơn</strong> (C–C, C–H).',
          '<strong>Công thức chung:</strong> $$\\ce{C_nH_{2n+2}}\\;(n \\ge 1)$$',
          '<strong>4 khí đầu dãy ($C_1\\text{–}C_4$):</strong> $\\ce{CH4}$ (Methane) • $\\ce{C2H6}$ (Ethane) • $\\ce{C3H8}$ (Propane) • $\\ce{C4H10}$ (Butane).'
        ]],
        ['2. Cấu tạo & Hình họa Methane', [
          '<strong>$\\ce{C4H10}$ có 2 CTCT:</strong> Mạch thẳng ($\\ce{CH3-CH2-CH2-CH3}$) và mạch nhánh ($\\ce{CH3-CH(CH3)-CH3}$).',
          S('Mô hình liên kết đơn bền vững của Methane ($\\ce{CH4}$):', 'chem_alkane_alkene', 'Alkane chỉ có liên kết đơn nên không phản ứng cộng nước Br2')
        ]],
        ['3. Phản ứng cháy (Đặc trưng nhất)', [
          'Cháy hoàn toàn tỏa rất nhiều nhiệt → tạo $\\ce{CO2}$ và $\\ce{H2O}$ (luôn có $n_{\\ce{H2O}} > n_{\\ce{CO2}}$).',
          '<strong>PTHH chuẩn:</strong> $\\ce{CH4 + 2O2 ->[t^\\circ] CO2 + 2H2O}$ • $\\ce{C3H8 + 5O2 ->[t^\\circ] 3CO2 + 4H2O}$ • $\\ce{2C4H10 + 13O2 ->[t^\\circ] 8CO2 + 10H2O}$.'
        ]],
        ['4. Ứng dụng & An toàn gas LPG', [
          '<strong>$\\ce{CH4}$:</strong> Khí thiên nhiên, khí biogas • <strong>$\\ce{C3H8, C4H10}$:</strong> Khí gas hóa lỏng LPG.',
          '<strong>An toàn rò rỉ gas:</strong> Khóa van bình → mở cửa thông thoáng → <strong>CẤM</strong> bật công tắc điện/bật lửa.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Dẫn $\\ce{CH4}$ qua nước bromine thấy mất màu → <strong>Chốt:</strong> Alkane chỉ có liên kết đơn nên <strong>KHÔNG</strong> làm mất màu nước $\\ce{Br2}$.',
          '⚠️ <strong>Hay gài:</strong> Tỉ lệ nổ mạnh nhất của $\\ce{CH4 : O2}$ là $1:1$ → <strong>Chốt:</strong> Theo PTHH tỉ lệ thể tích nổ mạnh nhất là <strong>$1 : 2$</strong>.'
        ]]
      ]
    },

    b24: {
      goal: 'Hiểu cấu tạo liên kết đôi của Alkene (Ethylene), 3 phản ứng đặc trưng (cộng Br₂, trùng hợp, cháy) và cách nhận biết.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Khái niệm & Cấu tạo Ethylene', [
          '<strong>Alkene:</strong> Hydrocarbon mạch hở, có <strong>1 liên kết đôi C=C</strong> → công thức chung $\\ce{C_nH_{2n}}$ ($n \\ge 2$).',
          '<strong>Ethylene ($\\ce{CH2=CH2}$, $M=28$):</strong> Khí không màu, không mùi, ít tan trong nước; trong nối đôi có <strong>1 liên kết kém bền</strong> dễ đứt.'
        ]],
        ['2. Phản ứng cộng & Nhận biết', [
          '<strong>Làm mất màu da cam nước bromine:</strong> $$\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$$',
          S('Thí nghiệm phân biệt $\\ce{CH4}$ và $\\ce{C2H4}$ bằng dung dịch $\\ce{Br2}$:', 'chem_bromine_test', 'C2H4 làm mất màu nước Br2; CH4 không hiện tượng')
        ]],
        ['3. Phản ứng Trùng hợp & Cháy', [
          '<strong>Trùng hợp tạo nhựa PE:</strong> $$\\ce{nCH2=CH2 ->[t^\\circ, p, xt] (-CH2-CH2-)_n}$$',
          '<strong>Phản ứng cháy:</strong> $\\ce{C2H4 + 3O2 ->[t^\\circ] 2CO2 + 2H2O}$ (đốt alkene luôn có <strong>$n_{\\ce{CO2}} = n_{\\ce{H2O}}$</strong>).'
        ]],
        ['4. Ứng dụng thực tế', [
          'Tổng hợp nhựa PE (túi, màng bọc), điều chế ethylic alcohol ($\\ce{C2H4 + H2O ->[t^\\circ, H^+] C2H5OH}$).',
          '<strong>Nông nghiệp:</strong> Kích thích quả xanh mau chín đều (quả chín tự tiết khí ethylene).'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Cân bằng sai $\\ce{C2H4 + 2O2}$ → <strong>Chốt:</strong> Cần đúng <strong>$3\\ce{O2}$</strong> ($\\ce{C2H4 + 3O2 -> 2CO2 + 2H2O}$).',
          '⚠️ <strong>Hay gài:</strong> Tinh chế $\\ce{CH4}$ lẫn $\\ce{C2H4}$ bằng nước vôi trong → <strong>Chốt:</strong> Dẫn qua <strong>dung dịch $\\ce{Br2}$ dư</strong> ($\\ce{C2H4}$ bị giữ lại, $\\ce{CH4}$ thoát ra sạch).'
        ]]
      ]
    },

    b25: {
      goal: 'Phân loại nhiên liệu, hiểu cấu tạo mỏ dầu, chưng cất phân đoạn dầu mỏ và quy tắc sử dụng nhiên liệu an toàn – hiệu quả.',
      branches: [
        ['1. Phân loại nhiên liệu (3 trạng thái)', [
          '<strong>Rắn:</strong> Than đá, củi khô • <strong>Lỏng:</strong> Xăng, dầu hỏa, dầu diesel, cồn • <strong>Khí:</strong> Gas LPG, khí thiên nhiên, biogas.',
          '<strong>Cấu tạo mỏ dầu (từ trên xuống):</strong> Khí mỏ dầu (chủ yếu $\\ce{CH4}$) → Dầu lỏng → Nước mặn.'
        ]],
        ['2. Chế biến dầu mỏ', [
          '<strong>Chưng cất phân đoạn (vật lí):</strong> Tách theo <strong>nhiệt độ sôi</strong> khác nhau.',
          '<strong>Cracking (hóa học):</strong> Bẻ gãy mạch dài → tăng lượng xăng + tạo alkene (ethylene).',
          S('Tháp chưng cất phân đoạn dầu mỏ:', 'chem_oil_distillation', 'Trên đỉnh nhẹ nhất (LPG, xăng) → dưới đáy nặng nhất (mazut, nhựa đường)')
        ]],
        ['3. 3 nguyên tắc dùng nhiên liệu hiệu quả', [
          '<strong>(1) Cung cấp đủ $\\ce{O2}$:</strong> Quạt gió, chỉnh cửa gió bếp gas cho lửa xanh.',
          '<strong>(2) Tăng diện tích tiếp xúc:</strong> Chẻ nhỏ củi, tạo lỗ than tổ ong, phun sương dầu.',
          '<strong>(3) Điều chỉnh lượng vừa đủ:</strong> Không vặn lửa tràn đáy nồi, đậy vung khi đun.'
        ]],
        ['4. An toàn phòng cháy & Khí độc', [
          '<strong>Đám cháy xăng dầu:</strong> Dùng cát khô, chăn ướt hoặc bình $\\ce{CO2}$/bột.',
          '<strong>Phòng kín:</strong> Cấm đốt than sưởi ấm vì thiếu $\\ce{O2}$ sinh khí độc <strong>$\\ce{CO}$</strong> không màu, không mùi.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Dội nước dập đám cháy xăng dầu → <strong>Chốt:</strong> Xăng nhẹ hơn & không tan trong nước → nổi loang làm lửa cháy lan rộng hơn.',
          '⚠️ <strong>Hay gài:</strong> Chưng cất dầu mỏ là phản ứng hóa học → <strong>Chốt:</strong> Chưng cất là quá trình <strong>vật lí</strong>; chỉ cracking mới là quá trình <strong>hóa học</strong>.'
        ]]
      ]
    }
};

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_CHEM_1);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_CHEM_1);
  }
})();
