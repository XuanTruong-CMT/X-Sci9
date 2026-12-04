/**
 * X-Sci 9 Pro — Nhóm 4, Chặng 4C: Nâng cấp Sơ đồ tư duy Hóa học 9 — Chương VI & VII (Bài 18 → Bài 25)
 * Đường dẫn: data/mm-chem-1.js
 * Chuẩn hóa 5 nhánh/bài, nhúng trực tiếp hình họa SVG từ js/svg-chem.js & liên kết Toolkit / Mini-Lab.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_CHEM_1 = {
    // ==================== CHƯƠNG VI: KIM LOẠI & PHI KIM ====================
    b18: {
      goal: 'Nêu tính chất vật lí chung của kim loại, viết đầy đủ PTHH cho 4 tính chất hóa học cơ bản (với phi kim, nước, acid, dung dịch muối) và phân biệt hóa trị sắt.',
      labId: 'activity', lab: 'reactivity', toolkitTab: 'chem1',
      branches: [
        ['1. Tính chất vật lí chung của Kim loại', [
          '<strong>4 tính chất vật lí chung:</strong> Tính <strong>dẻo</strong> (Au dẻo nhất), <strong>dẫn điện</strong> (Ag > Cu > Au > Al > Fe), <strong>dẫn nhiệt</strong> tốt và có <strong>ánh kim</strong>.',
          '<strong>Khác biệt riêng:</strong> Nhiệt độ nóng chảy cao nhất là <strong>W</strong> ($3410^\\circ\\text{C}$, làm dây tóc bóng đèn), thấp nhất là <strong>Hg</strong> ($-39^\\circ\\text{C}$, lỏng ở đkt); nhẹ nhất Li, nặng nhất Os; cứng nhất Cr.'
        ]],
        ['2. Tính chất hóa học (4 phản ứng cốt lõi)', [
          '<strong>+ Phi kim ($\\ce{O2, Cl2, S}$):</strong> $$\\ce{3Fe + 2O2 ->[t^\\circ] Fe3O4} \\quad ; \\quad \\ce{2Fe + 3Cl2 ->[t^\\circ] 2FeCl3}$$ $$\\ce{2Cu + O2 ->[t^\\circ] 2CuO}\\text{ (màu đen)} \\quad ; \\quad \\ce{Fe + S ->[t^\\circ] FeS}$$',
          '<strong>+ Nước ($\\ce{H2O}$):</strong> K, Na, Ca tác dụng ở $t^\\circ$ thường ($\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$); Zn, Fe phản ứng với hơi nước ở $t^\\circ$ cao ($\\ce{Zn + H2O ->[t^\\circ] ZnO + H2 ^}$).',
          '<strong>+ Dung dịch Acid (HCl, $\\ce{H2SO4}$ loãng):</strong> Kim loại đứng trước H giải phóng $\\ce{H2}$: $$\\ce{Fe + 2HCl -> FeCl2 + H2 ^} \\quad ; \\quad \\ce{2Al + 6HCl -> 2AlCl3 + 3H2 ^}$$',
          '<strong>+ Dung dịch Muối:</strong> Kim loại mạnh hơn (trừ K, Na, Ca) đẩy kim loại yếu hơn: $$\\ce{Fe + CuSO4 -> FeSO4 + Cu v} \\quad ; \\quad \\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag v}$$'
        ]],
        ['3. Hình họa Trực quan & Đối chiếu', [
          S('Vị trí kim loại quyết định khả năng phản ứng với nước, acid và dung dịch muối:', 'chem_reactivity_series', 'Dãy hoạt động hóa học giúp dự đoán 4 loại phản ứng của kim loại')
        ]],
        ['4. Ứng dụng & Thực hành Mini-Lab', [
          '<strong>Ứng dụng theo tính chất:</strong> Cu, Al làm dây dẫn điện; Al, Fe làm nồi chảo; Au, Ag làm trang sức; Al, thép làm khung xây dựng và phương tiện giao thông.',
          'Mở <strong>Mini-Lab Dãy HĐHH</strong> để thả trực tiếp Na, Mg, Zn, Fe, Cu, Ag vào các ống nghiệm và quan sát hiện tượng.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy hóa trị của Sắt (Fe):</strong> Tác dụng với $\\ce{HCl}$ hoặc $\\ce{CuSO4}$ chỉ tạo muối <strong>sắt(II)</strong> ($\\ce{FeCl2, FeSO4}$); đốt trong khí $\\ce{Cl2}$ lên thẳng <strong>sắt(III)</strong> ($\\ce{FeCl3}$ nâu đỏ); đốt trong $\\ce{O2}$ tạo $\\ce{Fe3O4}$.',
          '⚠️ <strong>Bẫy thể tích mol khí (GDPT 2018):</strong> Ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$), $1\\text{ mol}$ khí $\\ce{H2}$ chiếm <strong>$24,79\\text{ L}$</strong> (không dùng $22,4\\text{ L}$).'
        ]]
      ]
    },

    b19: {
      goal: 'Viết đúng thứ tự Dãy hoạt động hóa học của kim loại (SGK KHTN 9) và vận dụng 4 ý nghĩa để dự đoán chiều phản ứng hóa học.',
      labId: 'activity', lab: 'reactivity', toolkitTab: 'chem1',
      branches: [
        ['1. Dãy hoạt động hóa học chuẩn SGK', [
          '<strong>Thứ tự giảm dần mức độ hoạt động (trái → phải):</strong> $$\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$$',
          '<strong>Mẹo học thuộc nhanh:</strong> <em>"Khi Nào Cần May Áo Záp Sắt Phải (Hỏi) Cửa Hàng Á Âu"</em>.'
        ]],
        ['2. 4 Ý nghĩa dự đoán phản ứng', [
          '<strong>Ý nghĩa 1 (Chiều hoạt động):</strong> Mức độ hoạt động hóa học của kim loại <strong>giảm dần</strong> từ trái sang phải.',
          '<strong>Ý nghĩa 2 (Với nước):</strong> Các kim loại đứng trước Mg (<strong>K, Na, Ca</strong>) phản ứng với nước ở nhiệt độ thường tạo dung dịch kiềm và khí $\\ce{H2}$.',
          '<strong>Ý nghĩa 3 (Với dung dịch acid):</strong> Kim loại đứng trước H phản ứng với dung dịch acid loãng ($\\ce{HCl, H2SO4}$) giải phóng khí $\\ce{H2}$; Cu, Ag, Au không phản ứng.',
          '<strong>Ý nghĩa 4 (Với dung dịch muối):</strong> Từ <strong>Mg trở đi</strong>, kim loại đứng trước đẩy kim loại đứng sau ra khỏi dung dịch muối.'
        ]],
        ['3. Hình họa Thước màu Dãy HĐHH', [
          S('Phân vùng phản ứng với nước, acid loãng và dung dịch muối theo vị trí trên dãy HĐHH:', 'chem_reactivity_series', 'Thước màu Dãy hoạt động hóa học của kim loại')
        ]],
        ['4. Cơ sở thực nghiệm xây dựng dãy', [
          'So sánh tốc độ sủi bọt khí $\\ce{H2}$ khi cho các kim loại vào nước hoặc dung dịch HCl; quan sát hiện tượng kim loại bám vào thanh kim loại khác trong dung dịch muối.',
          'Dùng <strong>Toolkit Tab 2</strong> hoặc <strong>Mini-Lab Dãy HĐHH</strong> để kiểm tra nhanh bất kì cặp kim loại – dung dịch nào.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy K, Na, Ca vào dung dịch muối:</strong> Không đẩy trực tiếp ra kim loại! Ví dụ cho Na vào dd $\\ce{CuSO4}$: Na tác dụng với $\\ce{H2O}$ trước tạo $\\ce{NaOH + H2 ^}$, sau đó $\\ce{2NaOH + CuSO4 -> Cu(OH)2 v (xanh lam) + Na2SO4}$.',
          '⚠️ <strong>Bẫy hỗn hợp 2 muối / 2 kim loại:</strong> Kim loại mạnh hơn phản ứng trước; ion kim loại yếu hơn bị đẩy ra trước (thứ tự ưu tiên theo khoảng cách xa nhau nhất trong dãy).'
        ]]
      ]
    },

    b20: {
      goal: 'Trình bày phương pháp tách các kim loại phổ biến (Al, Fe, Zn), phân biệt gang – thép – hợp kim và nắm rõ các phản ứng trong lò cao luyện gang.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Nguyên tắc & Phương pháp tách Kim loại', [
          '<strong>Trong tự nhiên:</strong> Đa số kim loại tồn tại ở dạng hợp chất trong quặng (chỉ Au, Pt thường ở dạng đơn chất).',
          '<strong>Kim loại hoạt động mạnh (K, Na, Ca, Mg, Al):</strong> Dùng <strong>điện phân nóng chảy</strong>. Tách Al từ quặng bauxite ($\\ce{Al2O3}$): $$\\ce{2Al2O3 ->[\\text{đpnc, cryolite}] 4Al + 3O2 ^}$$',
          '<strong>Kim loại hoạt động trung bình (Zn, Fe, Sn, Pb):</strong> Dùng <strong>nhiệt luyện</strong> (khử oxide bằng C, CO ở $t^\\circ$ cao): $$\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2} \\quad ; \\quad \\ce{ZnO + C ->[t^\\circ] Zn + CO}$$'
        ]],
        ['2. Hình họa Luyện kim (Lò cao & Bể điện phân)', [
          S('Sơ đồ 3 giai đoạn phản ứng trong Lò cao luyện gang từ quặng hematite ($\\ce{Fe2O3}$):', 'chem_blast_furnace', 'Sơ đồ Lò cao luyện gang (tạo CO, khử Fe2O3, tạo xỉ CaSiO3)'),
          S('Sơ đồ bể điện phân nóng chảy $\\ce{Al2O3}$ có mặt cryolite tách nhôm lỏng ở cực âm:', 'chem_al_electrolysis', 'Điện phân nóng chảy Al2O3 tách nhôm (Cryolite hạ t° nóng chảy)')
        ]],
        ['3. Hợp kim phổ biến & Ưu điểm', [
          '<strong>Khái niệm:</strong> Vật liệu kim loại chứa ít nhất 1 kim loại cơ bản và một số nguyên tố khác (kim loại hoặc phi kim); thường <strong>cứng hơn, bền hơn, chống ăn mòn tốt hơn</strong> kim loại nguyên chất.',
          '<strong>Hợp kim thông dụng:</strong> <strong>Gang</strong> (Fe + 2–5% C, cứng giòn), <strong>Thép</strong> (Fe + < 2% C, dẻo dai chịu lực), <strong>Inox</strong> (Fe–Cr–Ni chống gỉ), <strong>Duralumin</strong> (Al–Cu–Mg–Mn nhẹ bền, làm vỏ máy bay).'
        ]],
        ['4. Sản xuất Gang & Luyện Thép', [
          '<strong>Luyện gang (Lò cao):</strong> Nguyên liệu gồm quặng sắt ($\\ce{Fe2O3}$), than cốc (C), đá vôi ($\\ce{CaCO3}$) và không khí nóng; đá vôi tạo xỉ $\\ce{CaSiO3}$ nổi lên bảo vệ gang lỏng.',
          '<strong>Luyện thép (Lò thổi $\\ce{O2}$):</strong> Thổi khí oxygen vào gang lỏng để oxi hóa giảm hàm lượng C xuống dưới 2% và loại bỏ tạp chất Si, Mn, S, P.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Vai trò của Cryolite ($\\ce{Na3AlF6}$):</strong> Hạ nhiệt độ nóng chảy của $\\ce{Al2O3}$ từ ~$2050^\\circ\\text{C}$ xuống ~$950^\\circ\\text{C}$ (tiết kiệm điện), tăng độ dẫn điện và tạo lớp nổi ngăn Al nóng chảy bị oxi hóa.',
          '⚠️ <strong>Tách Zn từ quặng sphalerite (ZnS):</strong> Phải qua 2 bước: (1) Đốt quặng $\\ce{2ZnS + 3O2 ->[t^\\circ] 2ZnO + 2SO2 ^}$; (2) Khử $\\ce{ZnO + C ->[t^\\circ] Zn + CO ^}$.'
        ]]
      ]
    },

    b21: {
      goal: 'Nêu được ứng dụng thực tiễn của Carbon, Lưu huỳnh, Chlorine và trình bày sự khác nhau cơ bản giữa phi kim với kim loại về tính chất vật lí, hóa học.',
      branches: [
        ['1. Ứng dụng 3 Phi kim tiêu biểu', [
          '<strong>Carbon (C):</strong> <em>Than hoạt tính</em> có bề mặt xốp hấp phụ tốt → lọc nước, khử mùi, mặt nạ phòng độc; <em>Kim cương</em> rất cứng → dao cắt kính, mũi khoan; <em>Than chì</em> dẫn điện → lõi pin, điện cực, ruột bút chì.',
          '<strong>Lưu huỳnh (S):</strong> Sản xuất sulfuric acid ($\\ce{H2SO4}$), lưu hóa cao su (tăng độ bền đàn hồi), chế tạo diêm, thuốc trừ nấm.',
          '<strong>Chlorine ($\\ce{Cl2}$):</strong> Khử trùng nước sinh hoạt, tẩy trắng bột giấy/vải sợi, sản xuất nước Javel ($\\ce{NaClO}$), nhựa PVC và chất tẩy rửa.'
        ]],
        ['2. Khác biệt về Tính chất Vật lí', [
          '<strong>Trạng thái (đkt):</strong> Phi kim tồn tại đủ 3 thể — rắn (C, S, P, $\\ce{I2}$), lỏng ($\\ce{Br2}$), khí ($\\ce{O2, N2, Cl2, H2}$); còn kim loại hầu hết ở thể rắn (trừ Hg lỏng).',
          '<strong>Dẫn điện, nhiệt & $t^\\circ_{nc}$:</strong> Phi kim thường <strong>không dẫn điện</strong> (trừ than chì), nhiệt độ nóng chảy và khối lượng riêng thường <strong>nhỏ hơn</strong> kim loại.'
        ]],
        ['3. Khác biệt về Tính chất Hóa học', [
          '<strong>Xu hướng tạo ion:</strong> Khi phản ứng, kim loại dễ <strong>nhường electron</strong> tạo ion dương ($\\ce{Na+, Mg^{2+}}$); phi kim dễ <strong>nhận electron</strong> tạo ion âm ($\\ce{Cl-, O^{2-}}$).',
          '<strong>Sản phẩm với Oxygen:</strong> Kim loại thường tạo <strong>oxide base</strong> ($\\ce{Na2O, CaO, CuO}$); phi kim thường tạo <strong>oxide acid</strong> ($\\ce{CO2, SO2, P2O5}$).'
        ]],
        ['4. Hình họa Đối chiếu Kim loại vs Phi kim', [
          S('Bảng trực quan so sánh nhanh 6 tiêu chí vật lí và hóa học giữa Kim loại và Phi kim:', 'chem_metal_nonmetal', 'So sánh tính chất cơ bản của Kim loại và Phi kim')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Ngoại lệ hay ra thi:</strong> Phi kim dẫn điện tốt là <strong>than chì (graphite)</strong>; phi kim duy nhất ở thể lỏng là <strong>bromine ($\\ce{Br2}$)</strong>; kim loại duy nhất ở thể lỏng là <strong>thủy ngân (Hg)</strong>.'
        ]]
      ]
    },

    // ==================== CHƯƠNG VII: CHẤT HỮU CƠ & HYDROCARBON ====================
    b22: {
      goal: 'Phân biệt hợp chất hữu cơ với hợp chất vô cơ, hiểu ý nghĩa CTPT & CTCT, quy tắc hóa trị IV của Carbon và phân loại Hydrocarbon với Dẫn xuất hydrocarbon.',
      branches: [
        ['1. Khái niệm Hợp chất hữu cơ (HCHC)', [
          '<strong>Định nghĩa:</strong> Hợp chất hữu cơ là <strong>hợp chất của carbon</strong> (trừ các hợp chất vô cơ quen thuộc: $\\ce{CO, CO2, H2CO3}$, muối carbonate $\\ce{CaCO3, Na2CO3}$, muối carbide, cyanide...).',
          '<strong>Thành phần nguyên tố:</strong> Luôn có <strong>C</strong>, thường có H, ngoài ra có thể có O, N, Cl, S, P...'
        ]],
        ['2. Công thức phân tử (CTPT) & Cấu tạo (CTCT)', [
          '<strong>CTPT:</strong> Cho biết thành phần nguyên tố và số lượng nguyên tử mỗi nguyên tố (VD: $\\ce{C2H6O}$).',
          '<strong>CTCT:</strong> Cho biết <strong>trật tự liên kết</strong> giữa các nguyên tử trong phân tử (VD: $\\ce{CH3-CH2-OH}$ khác $\\ce{CH3-O-CH3}$ dù cùng CTPT $\\ce{C2H6O}$).',
          '<strong>Quy tắc hóa trị:</strong> Trong HCHC, <strong>C luôn có hóa trị IV</strong>, H hóa trị I, O hóa trị II; các nguyên tử C liên kết trực tiếp tạo mạch không phân nhánh, mạch nhánh hoặc mạch vòng.'
        ]],
        ['3. Phân loại Hợp chất hữu cơ', [
          '<strong>1. Hydrocarbon:</strong> Phân tử <strong>chỉ gồm 2 nguyên tố C và H</strong> (VD: $\\ce{CH4, C2H4, C4H10, C6H6}$).',
          '<strong>2. Dẫn xuất của hydrocarbon:</strong> Ngoài C, H còn có nguyên tố khác như O, N, Cl... (VD: $\\ce{C2H5OH, CH3COOH, C6H12O6, CH3Cl}$).'
        ]],
        ['4. Hình họa Liên kết của nguyên tử Carbon', [
          S('Minh họa nguyên tử Carbon luôn đảm bảo đủ 4 nét gạch hóa trị (liên kết đơn hoặc liên kết đôi):', 'chem_alkane_alkene', 'Cấu tạo 2D minh họa hóa trị IV của Carbon trong CH4 và C2H4')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy nhận diện HCHC:</strong> Rất hay gài $\\ce{CO2, NaHCO3, CaCO3, H2CO3}$ vào danh sách để chọn chất hữu cơ — nhớ loại hết các chất vô cơ chứa C này!',
          '⚠️ <strong>Mẹo kiểm tra CTCT đúng/sai:</strong> Đếm số gạch quanh mỗi nguyên tử: C phải đúng 4 gạch, O đúng 2 gạch, H đúng 1 gạch.'
        ]]
      ]
    },

    b23: {
      goal: 'Nêu khái niệm, công thức chung $\\ce{C_nH_{2n+2}}$, danh pháp C1–C4, viết đúng phương trình phản ứng cháy của alkane và giải thích ứng dụng làm nhiên liệu.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Khái niệm & Công thức chung Alkane', [
          '<strong>Khái niệm:</strong> Alkane là những <strong>hydrocarbon mạch hở</strong> trong phân tử <strong>chỉ chứa các liên kết đơn</strong> (C–C, C–H).',
          '<strong>Công thức tổng quát:</strong> $$\\ce{C_nH_{2n+2}} \\quad (n \\ge 1)$$',
          '<strong>Danh pháp 4 alkane đầu dãy (C1–C4):</strong> $\\ce{CH4}$ (<strong>Methane</strong>), $\\ce{C2H6}$ (<strong>Ethane</strong>), $\\ce{C3H8}$ (<strong>Propane</strong>), $\\ce{C4H10}$ (<strong>Butane</strong> — có 2 đồng phân mạch thẳng và nhánh).'
        ]],
        ['2. Tính chất vật lí & Phản ứng cháy', [
          '<strong>Vật lí:</strong> $C_1\\text{–}C_4$ là chất khí ở đkt; không tan trong nước, nhẹ hơn nước; methane nhẹ hơn không khí ($M = 16 < 29$).',
          '<strong>Phản ứng cháy hoàn toàn (tỏa nhiều nhiệt):</strong> $$\\ce{CH4 + 2O2 ->[t^\\circ] CO2 + 2H2O}$$ $$\\ce{2C4H10 + 13O2 ->[t^\\circ] 8CO2 + 10H2O}$$',
          '<strong>Nhận xét tỉ lệ sản phẩm cháy:</strong> Khi đốt cháy alkane luôn thu được số mol nước lớn hơn số mol $\\ce{CO2}$: $$n_{\\ce{H2O}} > n_{\\ce{CO2}} \\quad \\text{và} \\quad n_{\\text{alkane}} = n_{\\ce{H2O}} - n_{\\ce{CO2}}$$'
        ]],
        ['3. Hình họa Cấu tạo 2D của Methane', [
          S('Phân tử Methane ($\\ce{CH4}$) chỉ gồm 4 liên kết đơn C–H bền vững nên không làm mất màu nước bromine:', 'chem_alkane_alkene', 'Cấu tạo 2D của Methane (Alkane) so với Ethylene (Alkene)')
        ]],
        ['4. Ứng dụng thực tiễn & Cân bằng nhanh', [
          '<strong>Nhiên liệu:</strong> Khí gas hóa lỏng LPG (hỗn hợp chính là <strong>propane $\\ce{C3H8}$ và butane $\\ce{C4H10}$</strong>), khí thiên nhiên (chủ yếu $\\ce{CH4}$), xăng, dầu hỏa, diesel, sáp nến.',
          'Dùng <strong>Toolkit Tab 3</strong> để cân bằng nhanh mọi phản ứng cháy của alkane.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy an toàn hỗn hợp nổ:</strong> Hỗn hợp khí $\\ce{CH4}$ và $\\ce{O2}$ theo tỉ lệ thể tích $1 : 2$ là hỗn hợp nổ mạnh (nguyên nhân cháy nổ hầm mỏ than).',
          '⚠️ <strong>Bẫy phân biệt:</strong> Alkane <strong>không làm mất màu dung dịch nước bromine</strong> ở điều kiện thường.'
        ]]
      ]
    },

    b24: {
      goal: 'Trình bày đặc điểm cấu tạo có liên kết đôi C=C của alkene (ethylene), viết PTHH phản ứng cháy, cộng $\\ce{Br2}$, trùng hợp tạo PE và ứng dụng thực tiễn.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Khái niệm & Cấu tạo Ethylene ($\\ce{C2H4}$)', [
          '<strong>Khái niệm Alkene:</strong> Hydrocarbon mạch hở, phân tử có chứa <strong>1 liên kết đôi C=C</strong>; công thức chung $\\ce{C_nH_{2n}}$ ($n \\ge 2$).',
          '<strong>Ethylene ($\\ce{CH2=CH2}$):</strong> Chất khí không màu, không mùi, ít tan trong nước, hơi nhẹ hơn không khí ($M = 28 \\approx 29$).',
          '<strong>Đặc điểm quyết định tính chất:</strong> Trong liên kết đôi C=C có <strong>1 liên kết kém bền</strong> dễ bị đứt ra trong các phản ứng cộng và trùng hợp.'
        ]],
        ['2. 3 Tính chất hóa học đặc trưng', [
          '<strong>1. Phản ứng cháy (tỏa nhiệt):</strong> $$\\ce{C2H4 + 3O2 ->[t^\\circ] 2CO2 + 2H2O} \\quad (n_{\\ce{CO2}} = n_{\\ce{H2O}})$$',
          '<strong>2. Phản ứng cộng dung dịch Bromine (thuốc thử nhận biết):</strong> $$\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$$ Làm <strong>mất màu da cam</strong> của nước bromine.',
          '<strong>3. Phản ứng trùng hợp tạo nhựa PE:</strong> $$\\ce{nCH2=CH2 ->[t^\\circ, p, \\text{xt}] (-CH2-CH2-)_n}\\text{ (polyethylene)}$$'
        ]],
        ['3. Hình họa Thí nghiệm nước Bromine & CTCT', [
          S('Phân biệt nhanh khí Methane ($\\ce{CH4}$) và Ethylene ($\\ce{C2H4}$) bằng dung dịch nước bromine:', 'chem_bromine_test', 'Ethylene làm mất màu nước bromine; Methane không hiện tượng')
        ]],
        ['4. Ứng dụng của Ethylene', [
          'Tổng hợp polymer (nhựa PE, PVC làm túi, ống nước, bao bì), điều chế <strong>ethylic alcohol</strong> ($\\ce{C2H4 + H2O ->[t^\\circ, H^+] C2H5OH}$), acetic acid.',
          '<strong>Nông nghiệp:</strong> Làm hormone thực vật <strong>kích thích quả xanh mau chín</strong> (quả chín như chuối, táo tự sinh khí ethylene).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bài toán dẫn hỗn hợp ($\\ce{CH4, C2H4}$) qua bình nước $\\ce{Br2}$ dư:</strong> Chỉ $\\ce{C2H4}$ bị giữ lại $\\Rightarrow$ <strong>khối lượng bình $\\ce{Br2}$ tăng đúng bằng khối lượng $\\ce{C2H4}$</strong>; khí thoát ra khỏi bình là $\\ce{CH4}$ tinh khiết.'
        ]]
      ]
    },

    b25: {
      goal: 'Trình bày thành phần dầu mỏ, khí thiên nhiên, quy trình chưng cất phân đoạn dầu mỏ và quy tắc sử dụng nhiên liệu an toàn, hiệu quả, giảm ô nhiễm.',
      branches: [
        ['1. Nhiên liệu & Cấu tạo Mỏ dầu', [
          '<strong>Khái niệm:</strong> Nhiên liệu là những chất cháy được, khi cháy tỏa nhiều nhiệt và phát sáng (rắn: than, củi; lỏng: xăng, dầu, cồn; khí: gas, khí thiên nhiên, biogas).',
          '<strong>Cấu tạo mỏ dầu (3 lớp từ trên xuống):</strong> (1) Lớp <strong>khí mỏ dầu</strong> (khí đồng hành, giàu $\\ce{CH4}$) → (2) Lớp <strong>dầu lỏng</strong> (hỗn hợp nhiều hydrocarbon) → (3) Lớp <strong>nước mặn</strong> dưới đáy.'
        ]],
        ['2. Chế biến Dầu mỏ (Chưng cất phân đoạn)', [
          '<strong>Nguyên tắc:</strong> Dựa vào sự khác nhau về <strong>nhiệt độ sôi</strong> của các phân đoạn hydrocarbon trong tháp chưng cất.',
          '<strong>Thứ tự thu sản phẩm (từ đỉnh tháp nhiệt độ thấp xuống đáy nhiệt độ cao):</strong> Khí đốt (LPG) → Xăng → Dầu hỏa → Dầu diesel → Dầu nhờn/mazut → Nhựa đường.',
          '<strong>Cracking:</strong> Bẻ gãy mạch hydrocarbon nặng thành mạch ngắn để <strong>tăng sản lượng xăng</strong> và thu alkene (ethylene, propylene).'
        ]],
        ['3. Hình họa Tháp chưng cất Dầu mỏ', [
          S('Các phân đoạn sản phẩm tách ra theo từng tầng nhiệt độ trong tháp chưng cất dầu thô:', 'chem_oil_distillation', 'Sơ đồ chưng cất phân đoạn dầu mỏ theo nhiệt độ sôi')
        ]],
        ['4. Sử dụng nhiên liệu Hiệu quả & An toàn', [
          '<strong>Tăng hiệu suất cháy:</strong> Cung cấp đủ không khí/oxygen (quạt gió), tăng diện tích tiếp xúc nhiên liệu với không khí (đập nhỏ than, phun sương dầu, tạo lỗ than tổ ong), duy trì ngọn lửa vừa đủ.',
          '<strong>An toàn phòng cháy gas:</strong> Đặt bình gas thẳng đứng nơi thông thoáng, xa nguồn lửa; khóa van sau khi nấu; khi ngửi mùi gas <strong>tuyệt đối không bật công tắc điện/bật lửa</strong>, lập tức mở thoáng cửa và khóa van bình.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy ngộ độc khí trong phòng kín:</strong> Tuyệt đối <strong>không đốt than củi/than tổ ong sưởi ấm trong phòng kín</strong> vì cháy thiếu oxygen sinh khí độc <strong>$\\ce{CO}$</strong> không màu, không mùi, gây ngạt tử vong.',
          '⚠️ <strong>Bản chất chưng cất dầu mỏ:</strong> Là quá trình <strong>vật lí</strong> (tách theo $t^\\circ$ sôi); còn <strong>cracking</strong> là quá trình <strong>hóa học</strong>.'
        ]]
      ]
    }
  };

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_CHEM_1);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_CHEM_1);
  }
})();
