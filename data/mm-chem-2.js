/**
 * X-Sci 9 Pro — Nhóm 4, Chặng 4D: Nâng cấp Sơ đồ tư duy Hóa học 9 — Chương VIII, IX & X (Bài 26 → Bài 35)
 * Đường dẫn: data/mm-chem-2.js
 * Chuẩn hóa 5 nhánh/bài, nhúng trực tiếp hình họa SVG từ js/svg-chem.js & liên kết Toolkit.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_CHEM_2 = {
    // ==================== CHƯƠNG VIII: ETHYLIC ALCOHOL & ACETIC ACID ====================
    b26: {
      goal: 'Viết công thức cấu tạo, tính độ cồn, trình bày tính chất hóa học (cháy, tác dụng Na), 2 phương pháp điều chế ethylic alcohol và tác hại của lạm dụng rượu bia.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Cấu tạo, Tính chất vật lí & Độ cồn', [
          '<strong>Công thức:</strong> CTPT $\\ce{C2H6O}$, CTCT $\\ce{CH3-CH2-OH}$ (viết gọn $\\ce{C2H5OH}$); có <strong>nhóm –OH</strong> quyết định tính chất hóa học đặc trưng.',
          '<strong>Vật lí:</strong> Chất lỏng không màu, mùi đặc trưng, vị cay, sôi ở $78,3^\\circ\\text{C}$, nhẹ hơn nước ($D \\approx 0,789\\text{ g/mL}$), <strong>tan vô hạn trong nước</strong>, hòa tan được iodine và nhiều chất hữu cơ.',
          '<strong>Độ cồn (độ rượu):</strong> Là số mL ethylic alcohol nguyên chất có trong $100\\text{ mL}$ dung dịch ở $20^\\circ\\text{C}$: $$\\text{Độ cồn} = \\frac{V_{\\ce{C2H5OH}}}{V_{\\text{dd}}} \\times 100$$'
        ]],
        ['2. Tính chất hóa học & Điều chế', [
          '<strong>Phản ứng cháy (ngọn lửa xanh mờ, tỏa nhiều nhiệt):</strong> $$\\ce{C2H5OH + 3O2 ->[t^\\circ] 2CO2 + 3H2O}$$',
          '<strong>Tác dụng kim loại mạnh (Na, K):</strong> Thay thế nguyên tử H trong nhóm –OH giải phóng khí $\\ce{H2}$: $$\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^}$$',
          '<strong>2 Phương pháp điều chế:</strong><br/>• <em>Lên men tinh bột / glucose:</em> $\\ce{(C6H10O5)_n ->[+H2O] C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$.<br/>• <em>Cộng nước vào ethylene (công nghiệp):</em> $\\ce{CH2=CH2 + H2O ->[t^\\circ, \\text{acid}] C2H5OH}$.'
        ]],
        ['3. Hình họa Nhóm chức –OH & Độ cồn', [
          S('So sánh trực quan nhóm –OH của Ethylic alcohol với nhóm –COOH của Acetic acid:', 'chem_alcohol_acid', 'Cấu tạo nhóm chức –OH và công thức tính Độ cồn theo thể tích')
        ]],
        ['4. Ứng dụng & Tác hại lạm dụng rượu bia', [
          '<strong>Ứng dụng:</strong> Pha chế xăng sinh học <strong>E5</strong> (5% thể tích ethanol + 95% xăng khoáng), sản xuất acetic acid, dung môi pha sơn/nước hoa, cồn y tế $70^\\circ$ sát khuẩn.',
          '<strong>Sức khỏe:</strong> Lạm dụng rượu bia gây tổn thương gan, dạ dày, hệ thần kinh, tăng nguy cơ tai nạn giao thông (nghiêm cấm uống rượu bia khi lái xe).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy tính Độ cồn:</strong> Độ cồn tính theo <strong>THỂ TÍCH (mL)</strong>, không tính theo khối lượng! Khi cần tính khối lượng cồn nguyên chất phải nhân thêm khối lượng riêng $m = V \\cdot D$.',
          '⚠️ <strong>Bẫy cồn tác dụng Na trong dung dịch:</strong> Nếu cho Na vào cồn $90^\\circ$ (có chứa nước) thì cả $\\ce{C2H5OH}$ và $\\ce{H2O}$ đều phản ứng với Na tạo khí $\\ce{H2}$.'
        ]]
      ]
    },

    b27: {
      goal: 'Trình bày cấu tạo nhóm –COOH, tính acid yếu, phản ứng ester hóa tạo ethyl acetate, phương pháp lên men giấm và các ứng dụng thực tế của acetic acid.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Cấu tạo & Tính chất vật lí', [
          '<strong>Công thức:</strong> CTPT $\\ce{C2H4O2}$, CTCT $\\ce{CH3-COOH}$; nhóm <strong>–COOH</strong> (carboxyl) gây nên tính acid đặc trưng.',
          '<strong>Vật lí:</strong> Chất lỏng không màu, vị chua, mùi đặc trưng, sôi ở $118^\\circ\\text{C}$, tan vô hạn trong nước; <strong>giấm ăn</strong> là dung dịch chứa <strong>$2\\%\\text{–}5\\%$</strong> acetic acid.'
        ]],
        ['2. Tính acid & Phản ứng Ester hóa', [
          '<strong>Tính acid đầy đủ:</strong> Làm quỳ tím hóa đỏ nhạt; tác dụng kim loại trước H, oxide base, base và muối carbonate:<br/>$$\\ce{2CH3COOH + Mg -> (CH3COO)2Mg + H2 ^}$$ $$\\ce{2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2 ^ + H2O}$$ $$\\ce{CH3COOH + NaOH -> CH3COONa + H2O}$$',
          '<strong>Phản ứng Ester hóa (thuận nghịch):</strong> Đun nóng với ethylic alcohol có xúc tác $\\ce{H2SO4}$ đặc tạo ethyl acetate mùi thơm nhẹ, nổi lớp trên: $$\\ce{CH3COOH + C2H5OH <=>[H2SO4 đặc, t^\\circ] CH3COOC2H5 + H2O}$$',
          '<strong>Điều chế lên men giấm:</strong> $$\\ce{C2H5OH + O2 ->[\\text{men giấm}] CH3COOH + H2O}$$'
        ]],
        ['3. Hình họa Thí nghiệm Ester hóa', [
          S('Sơ đồ đun cách thủy $60\\text{–}70^\\circ\\text{C}$ tạo lớp ester ethyl acetate không tan, nổi trên dung dịch NaCl bão hòa:', 'chem_esterification', 'Thí nghiệm điều chế Ethyl acetate (CH3COOC2H5)')
        ]],
        ['4. Ứng dụng thực tế', [
          'Làm giấm ăn trong chế biến thực phẩm; <strong>tẩy cặn vôi ($\\ce{CaCO3}$)</strong> bám đáy ấm đun nước; sản xuất chất dẻo, tơ nhân tạo, dược phẩm, dung môi công nghiệp.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Vai trò của $\\ce{H2SO4}$ đặc & dd NaCl bão hòa:</strong> $\\ce{H2SO4}$ đặc vừa làm <strong>xúc tác</strong> vừa <strong>hút nước</strong> để tăng hiệu suất; dung dịch NaCl bão hòa giúp ester <strong>tách lớp nổi rõ</strong> hơn.',
          '⚠️ <strong>Bẫy nhận biết $\\ce{C2H5OH}$ và $\\ce{CH3COOH}$:</strong> Dùng quỳ tím (acid hóa đỏ) hoặc đá vôi $\\ce{CaCO3}$ (acid sủi bọt khí $\\ce{CO2}$); không dùng Na vì cả hai đều giải phóng $\\ce{H2}$.'
        ]]
      ]
    },

    // ==================== CHƯƠNG IX: LIPID – CARBOHYDRATE – PROTEIN – POLYMER ====================
    b28: {
      goal: 'Phân biệt lipid và chất béo, viết phương trình phản ứng xà phòng hóa, hiểu cơ chế giặt rửa của xà phòng và nguyên tắc sử dụng chất béo hợp lí cho sức khỏe.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Khái niệm Lipid & Chất béo', [
          '<strong>Lipid:</strong> Nhóm hợp chất hữu cơ có trong tế bào sống, không tan trong nước nhưng tan trong dung môi hữu cơ (xăng, dầu hỏa, benzene...), gồm chất béo, sáp, steroid, phospholipid.',
          '<strong>Chất béo:</strong> Là <strong>triester của glycerol và các acid béo</strong>, công thức tổng quát $\\ce{(RCOO)3C3H5}$ (dầu thực vật thường ở thể lỏng, mỡ động vật thường ở thể rắn ở đkt).',
          '<strong>Tính chất vật lí:</strong> Không tan trong nước, <strong>nhẹ hơn nước</strong> (nổi trên mặt nước), tan tốt trong xăng, dầu.'
        ]],
        ['2. Phản ứng Xà phòng hóa (Thủy phân trong kiềm)', [
          '<strong>Phương trình tổng quát:</strong> $$\\ce{(RCOO)3C3H5 + 3NaOH ->[t^\\circ] 3RCOONa + C3H5(OH)3}$$',
          '<strong>Sản phẩm:</strong> Muối sodium (hoặc potassium) của acid béo — thành phần chính của <strong>xà phòng</strong> — và <strong>glycerol</strong> $\\ce{C3H5(OH)3}$.'
        ]],
        ['3. Hình họa Phản ứng & Cơ chế giặt rửa', [
          S('Cấu tạo phân tử xà phòng gồm đuôi kị nước (bám vết dầu mỡ) và đầu ưa nước (kéo vết bẩn hòa vào nước):', 'chem_saponification', 'Phản ứng xà phòng hóa chất béo và cơ chế tẩy rửa của xà phòng')
        ]],
        ['4. Vai trò sinh học & Dinh dưỡng phòng béo phì', [
          '<strong>Vai trò:</strong> Nguồn cung cấp và dự trữ năng lượng cao cho cơ thể, cấu tạo màng tế bào, hòa tan vitamin tan trong dầu (A, D, E, K).',
          '<strong>Ăn uống lành mạnh:</strong> Ưu tiên chất béo không bão hòa (dầu ô liu, dầu đậu nành, cá béo giàu omega-3, các loại hạt); hạn chế mỡ động vật, đồ chiên rán nhiều lần để phòng béo phì và bệnh tim mạch.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy tẩy vết dầu mỡ trên áo:</strong> Nước lạnh không hòa tan dầu mỡ — phải dùng xà phòng/nước rửa chén hoặc dung môi hữu cơ (xăng thơm, cồn).',
          '⚠️ <strong>Bẫy tỉ lệ mol xà phòng hóa:</strong> Luôn cần đúng <strong>$3\\text{ mol NaOH}$</strong> cho $1\\text{ mol}$ chất béo và thu được $1\\text{ mol}$ glycerol ($M = 92$).'
        ]]
      ]
    },

    b29: {
      goal: 'Nêu tính chất vật lí, cấu tạo sơ lược và phân biệt được Glucose ($\\ce{C6H12O6}$) với Saccharose ($\\ce{C12H22O11}$) qua phản ứng tráng bạc, lên men rượu và thủy phân.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Khái niệm Carbohydrate & Trạng thái tự nhiên', [
          '<strong>Carbohydrate:</strong> Hợp chất hữu cơ chứa C, H, O thường có dạng chung $\\ce{C_n(H2O)_m}$ (gồm glucose, saccharose, tinh bột, cellulose).',
          '<strong>Glucose ($\\ce{C6H12O6}$, $M = 180$):</strong> Chất rắn kết tinh, không màu, vị ngọt, tan tốt trong nước; có nhiều trong <strong>quả nho chín</strong>, mật ong và trong máu người (~0,1%).',
          '<strong>Saccharose ($\\ce{C12H22O11}$, $M = 342$):</strong> Rắn kết tinh, không màu, ngọt hơn glucose, tan rất tốt trong nước; có nhiều trong <strong>cây mía</strong>, củ cải đường, hoa thốt nốt.'
        ]],
        ['2. Tính chất hóa học cốt lõi', [
          '<strong>1. Phản ứng Tráng bạc của Glucose (với $\\ce{AgNO3/NH3}, t^\\circ$):</strong> $$\\ce{C6H12O6 + Ag2O ->[\\text{dd } NH3, t^\\circ] C6H12O7 + 2Ag v}$$ (Tạo lớp bạc sáng bóng bám thành ống nghiệm; <strong>Saccharose KHÔNG phản ứng</strong>).',
          '<strong>2. Lên men rượu từ Glucose:</strong> $$\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$$',
          '<strong>3. Thủy phân Saccharose (acid hoặc enzyme, $t^\\circ$):</strong> $$\\ce{C12H22O11 + H2O ->[\\text{acid/enzyme, } t^\\circ] C6H12O6\\text{ (glucose)} + C6H12O6\\text{ (fructose)}}$$'
        ]],
        ['3. Hình họa Thí nghiệm Tráng bạc phân biệt', [
          S('So sánh hiện tượng khi đun nóng nhẹ Glucose và Saccharose với dung dịch $\\ce{AgNO3}$ trong $\\ce{NH3}$:', 'chem_silver_mirror', 'Glucose tạo lớp gương bạc sáng; Saccharose không phản ứng trực tiếp')
        ]],
        ['4. Ứng dụng & Vai trò sinh học', [
          '<strong>Glucose:</strong> Cung cấp năng lượng trực tiếp cho tế bào (truyền dịch y tế cho người suy nhược), tráng gương/ruột phích, sản xuất cồn và vitamin C.',
          '<strong>Saccharose:</strong> Làm đường ăn thực phẩm, bánh kẹo, nước giải khát và pha chế thuốc (cần hạn chế đường tinh luyện để tránh sâu răng, tiểu đường).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy Saccharose tráng bạc:</strong> Saccharose <strong>KHÔNG tráng bạc trực tiếp</strong>, nhưng dung dịch <strong>SAU KHI thủy phân</strong> (chứa glucose + fructose) lại tham gia phản ứng tráng bạc (1 mol saccharose thủy phân cho $4\\text{ mol Ag}$).',
          '⚠️ <strong>Bẫy tỉ lệ mol:</strong> $1\\text{ mol}$ glucose tráng bạc tạo <strong>$2\\text{ mol Ag}$</strong>; lên men tạo <strong>$2\\text{ mol }\\ce{C2H5OH} + 2\\text{ mol }\\ce{CO2}$</strong>.'
        ]]
      ]
    },

    b30: {
      goal: 'So sánh trạng thái, cấu tạo, phản ứng thủy phân và phản ứng màu đặc trưng với dung dịch iodine ($\\ce{I2}$) giữa Tinh bột và Cellulose.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Trạng thái tự nhiên & Tính chất vật lí', [
          '<strong>Tinh bột $\\ce{(C6H10O5)_n}$:</strong> Chất rắn dạng bột màu trắng, <strong>không tan trong nước lạnh</strong>, tan một phần trong nước nóng tạo <strong>hồ tinh bột</strong>; có nhiều trong gạo, ngô, khoai, sắn.',
          '<strong>Cellulose $\\ce{(C6H10O5)_m}$:</strong> Chất rắn dạng sợi màu trắng, <strong>không tan trong nước</strong> (cả nước nóng) và dung môi hữu cơ thông thường; tạo khung thành tế bào thực vật (bông gần 98%, gỗ 40–50%).'
        ]],
        ['2. Tính chất hóa học & Quang hợp', [
          '<strong>Phản ứng màu với Iodine (nhận biết tinh bột):</strong> Nhỏ dung dịch $\\ce{I2}$ vào hồ tinh bột (hoặc lát khoai/cơm) xuất hiện màu <strong>xanh tím</strong> đặc trưng (đun nóng mất màu, để nguội hiện lại); cellulose <strong>không</strong> tạo màu xanh tím.',
          '<strong>Phản ứng thủy phân hoàn toàn (đều tạo Glucose):</strong> $$\\ce{(C6H10O5)_n + nH2O ->[\\text{acid hoặc enzyme, } t^\\circ] nC6H12O6}$$',
          '<strong>Sự tạo thành trong cây xanh (Quang hợp):</strong> $$\\ce{6nCO2 + 5nH2O ->[\\text{ánh sáng, diệp lục}] (C6H10O5)_n + 6nO2 ^}$$'
        ]],
        ['3. Hình họa Thí nghiệm phân biệt bằng Iodine', [
          S('Nhỏ dung dịch $\\ce{I2}$ vào ống nghiệm hồ tinh bột và mẫu sợi cellulose:', 'chem_starch_iodine', 'Hồ tinh bột chuyển xanh tím với dung dịch I2; Cellulose không đổi màu')
        ]],
        ['4. Ứng dụng & Vai trò sinh học', [
          '<strong>Tinh bột:</strong> Nguồn lương thực chính cung cấp năng lượng; sản xuất glucose, ethylic alcohol, hồ dán.',
          '<strong>Cellulose:</strong> Sản xuất giấy, sợi bông vải dệt, vật liệu xây dựng đồ gỗ; là <strong>chất xơ</strong> hỗ trợ tiêu hóa (người không có enzyme tiêu hóa cellulose như động vật ăn cỏ).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy đồng phân kinh điển:</strong> Tuy cùng viết dạng $\\ce{(C6H10O5)_n}$, nhưng số mắt xích của cellulose lớn hơn rất nhiều ($m \\gg n$) nên tinh bột và cellulose <strong>KHÔNG PHẢI đồng phân của nhau</strong>!',
          '⚠️ <strong>Chuỗi phân biệt 3 lọ (Glucose, Saccharose, Hồ tinh bột):</strong> Dùng $\\ce{I2}$ nhận Hồ tinh bột (xanh tím) → dùng $\\ce{AgNO3/NH3}$ ($t^\\circ$) nhận Glucose (tráng bạc) → còn lại Saccharose.'
        ]]
      ]
    },

    b31: {
      goal: 'Nêu thành phần nguyên tố, cấu tạo chuỗi peptide, 3 tính chất hóa học đặc trưng (thủy phân, đông tụ, đốt cháy mùi khét) và cách phân biệt tơ tằm với tơ nylon.',
      branches: [
        ['1. Thành phần & Cấu tạo phân tử Protein', [
          '<strong>Thành phần nguyên tố:</strong> Gồm <strong>C, H, O, N</strong> (luôn có Nitrogen) và có thể thêm lượng nhỏ S, P, Fe...',
          '<strong>Cấu tạo:</strong> Hợp chất hữu cơ thiên nhiên có khối lượng phân tử rất lớn, cấu tạo từ nhiều đơn phân <strong>amino acid</strong> liên kết với nhau bằng <strong>liên kết peptide</strong> tạo chuỗi polypeptide.'
        ]],
        ['2. 3 Tính chất hóa học đặc trưng', [
          '<strong>1. Phản ứng thủy phân:</strong> Đun nóng với dung dịch acid, base hoặc nhờ xúc tác enzyme tạo ra hỗn hợp các <strong>amino acid</strong>: $$\\text{Protein} + \\ce{H2O} \\xrightarrow{\\text{acid/base/enzyme, } t^\\circ} \\text{Hỗn hợp amino acid}$$',
          '<strong>2. Sự đông tụ Protein:</strong> Dưới tác dụng của <strong>nhiệt độ cao</strong> (luộc trứng, nấu riêu cua), <strong>acid</strong> (vắt chanh vào sữa tươi), <strong>base</strong> hoặc muối kim loại nặng, protein bị biến tính và <strong>đông tụ</strong> thành khối rắn.',
          '<strong>3. Phản ứng phân hủy bởi nhiệt (đốt cháy):</strong> Protein cháy tạo ra chất bay hơi có <strong>mùi khét đặc trưng</strong> (giống mùi tóc cháy hoặc sừng cháy).'
        ]],
        ['3. Hình họa Thí nghiệm phân biệt sợi tơ', [
          S('Dùng phương pháp đốt cháy phân biệt tơ tằm/len (protein) với tơ nylon (tơ tổng hợp):', 'chem_protein_polymer', 'Đốt tơ tằm có mùi khét tóc cháy, tro vỡ vụn; tơ nylon vón cục cứng')
        ]],
        ['4. Vai trò sinh học & Thực phẩm giàu Protein', [
          '<strong>Vai trò:</strong> Thành phần thiết yếu cấu tạo cơ thể sống (cơ bắp, tóc, móng, da, enzyme, kháng thể, hemoglobin vận chuyển oxygen).',
          '<strong>Nguồn thực phẩm:</strong> Thịt, cá, trứng, sữa, tôm cua (đạm động vật) và đậu nành, các loại đậu hạt (đạm thực vật).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Giải thích hiện tượng đời sống:</strong> Nấu canh cua thấy thịt cua nổi thành mảng (đông tụ protein bởi nhiệt); lòng trắng trứng giúp giải độc tạm thời khi nuốt nhầm muối kim loại nặng ($\\ce{Pb^{2+}, Hg^{2+}}$) do tạo phức đông tụ giữ ion độc.'
        ]]
      ]
    },

    b32: {
      goal: 'Nêu khái niệm polymer, phân loại chất dẻo – tơ – cao su – composite, viết phản ứng trùng hợp tạo PE/PP và vận dụng nguyên tắc 5R bảo vệ môi trường.',
      branches: [
        ['1. Khái niệm & Phân loại Polymer', [
          '<strong>Khái niệm:</strong> Polymer là những chất có khối lượng phân tử rất lớn, gồm nhiều <strong>mắt xích</strong> (monomer) liên kết lặp đi lặp lại với nhau (hệ số $n$ rất lớn).',
          '<strong>Phân loại theo nguồn gốc:</strong><br/>• <em>Polymer thiên nhiên:</em> Tinh bột, cellulose, tơ tằm, cao su thiên nhiên.<br/>• <em>Polymer tổng hợp:</em> Polyethylene (PE), polypropylene (PP), PVC, tơ nylon, cao su buna.'
        ]],
        ['2. 4 Loại vật liệu Polymer thông dụng', [
          '<strong>Chất dẻo:</strong> Có tính dẻo (dễ uốn, đúc khuôn): <strong>PE</strong> $\\ce{(-CH2-CH2-)_n}$ (túi nylon, màng bọc), <strong>PP</strong> (hộp thực phẩm, ống hút), <strong>PVC</strong> (ống nước, vỏ bọc dây điện).',
          '<strong>Tơ:</strong> Vật liệu dạng sợi mảnh, bền (tơ thiên nhiên: bông, tơ tằm; tơ tổng hợp: nylon, polyester).',
          '<strong>Cao su:</strong> Có tính <strong>đàn hồi</strong> cao, không thấm nước/khí, cách điện (lốp xe, găng tay, dây thun).',
          '<strong>Vật liệu Composite:</strong> Tổ hợp từ 2 thành phần trở lên gồm <strong>vật liệu cốt</strong> (sợi thủy tinh, sợi carbon) + <strong>vật liệu nền</strong> (nhựa polymer) → siêu nhẹ, siêu bền (thân máy bay, tàu thuyền, ống dẫn).'
        ]],
        ['3. Hình họa Nguyên tắc 5R giảm rác thải nhựa', [
          S('5 bước hành động giảm thiểu ô nhiễm rác thải nhựa khó phân hủy sinh học:', 'chem_protein_polymer', 'Nguyên tắc 5R: Renew – Refuse – Reduce – Reuse – Recycle')
        ]],
        ['4. Phản ứng trùng hợp & Ô nhiễm nhựa', [
          '<strong>Tổng hợp PE:</strong> $$\\ce{nCH2=CH2 ->[t^\\circ, p, \\text{xt}] (-CH2-CH2-)_n}$$',
          '<strong>Tác hại rác thải nhựa:</strong> Hầu hết chất dẻo tổng hợp mất hàng trăm năm mới phân hủy, tạo <strong>vi nhựa</strong> xâm nhập chuỗi thức ăn và gây ô nhiễm đại dương; đốt nhựa bừa bãi sinh khí độc (HCl từ PVC, dioxin).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Nhớ đúng 5 chữ R:</strong> <strong>Renew</strong> (làm mới) – <strong>Refuse</strong> (từ chối nhựa dùng 1 lần) – <strong>Reduce</strong> (tiết giảm) – <strong>Reuse</strong> (tái sử dụng) – <strong>Recycle</strong> (tái chế).',
          '⚠️ <strong>Lưu ý tên mắt xích:</strong> PE điều chế từ <em>ethylene</em> ($\\ce{CH2=CH2}$); PP điều chế từ <em>propylene</em> ($\\ce{CH2=CH-CH3}$).'
        ]]
      ]
    },

    // ==================== CHƯƠNG X: TÀI NGUYÊN VỎ TRÁI ĐẤT ====================
    b33: {
      goal: 'Nêu hàm lượng các nguyên tố phổ biến nhất trong vỏ Trái Đất, dạng hợp chất chủ yếu (oxide, muối) và giải thích lợi ích của việc tái chế tài nguyên.',
      branches: [
        ['1. Thành phần nguyên tố Vỏ Trái Đất', [
          '<strong>4 nguyên tố chiếm tỉ lệ khối lượng cao nhất:</strong> <strong>Oxygen (46,1%)</strong> > <strong>Silicon (28,2%)</strong> > <strong>Aluminium (8,23%)</strong> > <strong>Iron (5,63%)</strong>.',
          '<strong>Nhận xét nhanh:</strong> Phi kim nhiều nhất là <strong>O</strong>; bán kim/nguyên tố nhiều thứ hai là <strong>Si</strong>; kim loại phổ biến nhất là <strong>Al</strong> (nhôm), thứ hai là <strong>Fe</strong> (sắt).'
        ]],
        ['2. Dạng tồn tại của các chất trong tự nhiên', [
          'Hầu hết nguyên tố tồn tại ở dạng <strong>hợp chất</strong> trong đá và khoáng vật, chủ yếu thuộc 2 nhóm:',
          '• <strong>Oxide:</strong> $\\ce{SiO2}$ (cát thạch anh), $\\ce{Al2O3}$ (quặng bauxite), $\\ce{Fe2O3}$ (quặng hematite), $\\ce{Fe3O4}$ (magnetite).<br/>• <strong>Muối:</strong> Muối silicate (đất sét, cao lanh, mica), muối carbonate ($\\ce{CaCO3}$ trong đá vôi), muối halide ($\\ce{NaCl}$ trong nước biển).'
        ]],
        ['3. Hình họa Biểu đồ nguyên tố Vỏ Trái Đất', [
          S('Biểu đồ tỉ lệ phần trăm khối lượng các nguyên tố chủ yếu cấu tạo nên lớp vỏ Trái Đất:', 'chem_crust_carbon', 'Hàm lượng O (46,1%), Si (28,2%), Al (8,23%), Fe (5,63%) trong vỏ Trái Đất')
        ]],
        ['4. Khai thác hợp lí & Lợi ích Tái chế', [
          '<strong>Tài nguyên khoáng sản là hữu hạn:</strong> Khai thác quá mức gây cạn kiệt mỏ, sạt lở đất và ô nhiễm nguồn nước.',
          '<strong>Lợi ích tái chế (kim loại, thủy tinh, giấy, nhựa):</strong> Tiết kiệm tài nguyên thiên nhiên, <strong>tiết kiệm năng lượng</strong> (tái chế nhôm tiết kiệm tới ~95% điện năng so với điện phân quặng bauxite) và giảm phát thải khí nhà kính.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy kim loại vs nguyên tố nhiều nhất:</strong> <em>Nguyên tố</em> nhiều nhất vỏ Trái Đất là <strong>Oxygen</strong>; nhưng <em>kim loại</em> nhiều nhất vỏ Trái Đất là <strong>Aluminium (Al)</strong> (nhiều bạn hay chọn nhầm Fe!).'
        ]]
      ]
    },

    b34: {
      goal: 'Trình bày các phản ứng và ứng dụng của đá vôi ($\\ce{CaCO3}$), vai trò silicon bán dẫn và nguyên liệu – quy trình sản xuất gốm sứ, thủy tinh, xi măng.',
      branches: [
        ['1. Đá vôi ($\\ce{CaCO3}$) & Ứng dụng', [
          '<strong>Thành phần chính:</strong> Calcium carbonate ($\\ce{CaCO3}$), không tan trong nước, dễ phản ứng với acid (sủi bọt $\\ce{CO2}$).',
          '<strong>Chuỗi chuyển hóa nung vôi:</strong> $$\\ce{CaCO3 ->[t^\\circ] CaO + CO2 ^} \\quad ; \\quad \\ce{CaO + H2O -> Ca(OH)2}$$',
          '<strong>Ứng dụng:</strong> Nung vôi sống ($\\ce{CaO}$) khử chua đất nông nghiệp, làm vật liệu xây dựng, sản xuất xi măng, thủy tinh, phấn viết bảng, bột độn giấy/nhựa.'
        ]],
        ['2. Silicon (Si) & Ngành Công nghiệp Bán dẫn', [
          '<strong>Điều chế từ cát ($\\ce{SiO2}$):</strong> Khử $\\ce{SiO2}$ ở nhiệt độ cao trong lò điện rồi tinh chế đạt độ tinh khiết siêu cao.',
          '<strong>Ứng dụng công nghệ cao:</strong> Silicon tinh khiết là <strong>vật liệu bán dẫn</strong> cốt lõi chế tạo <strong>vi mạch (chip máy tính, điện thoại)</strong> và <strong>pin Mặt Trời</strong>.'
        ]],
        ['3. Công nghiệp Silicate (3 ngành truyền thống)', [
          '<strong>1. Đồ gốm, sứ (gạch, ngói, bát đĩa):</strong> Nguyên liệu chính là <strong>đất sét</strong> (giàu aluminium silicate), thạch anh, fenspat → tạo hình, phơi khô, nung nhiệt độ cao (tráng men).',
          '<strong>2. Thủy tinh:</strong> Nấu chảy hỗn hợp <strong>cát trắng ($\\ce{SiO2}$), đá vôi ($\\ce{CaCO3}$), soda ($\\ce{Na2CO3}$)</strong> ở ~$1400^\\circ\\text{C}$ tạo hỗn hợp muối silicate $\\ce{Na2SiO3}$ và $\\ce{CaSiO3}$.',
          '<strong>3. Xi măng:</strong> Nung hỗn hợp <strong>đất sét + đá vôi</strong> (thêm ít quặng sắt) tạo <em>clanhke</em>, sau đó nghiền mịn trộn thêm <strong>~5% thạch cao</strong> (điều chỉnh tốc độ đông kết).'
        ]],
        ['4. Hình họa Liên hệ Tài nguyên Silicate', [
          S('Oxygen và Silicon chiếm gần 75% khối lượng vỏ Trái Đất — nền tảng của toàn bộ ngành công nghiệp Silicate:', 'chem_crust_carbon', 'O (46,1%) và Si (28,2%) tạo nên cát, đất sét, đá vôi, silicate')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy hiện tượng mưa acid phá hủy công trình đá vôi:</strong> Các acid trong nước mưa ($\\ce{H2SO4, HNO3}$) hòa tan $\\ce{CaCO3}$: $\\ce{CaCO3 + H2SO4 -> CaSO4 + CO2 ^ + H2O}$.',
          '⚠️ <strong>Nhớ nguyên liệu phân biệt:</strong> Gốm sứ (đất sét) • Thủy tinh (cát + đá vôi + soda) • Xi măng (đất sét + đá vôi + thạch cao).'
        ]]
      ]
    },

    b35: {
      goal: 'Trình bày chu trình carbon trong tự nhiên, giải thích nguyên nhân hiệu ứng nhà kính – sự ấm lên toàn cầu và đề xuất giải pháp giảm phát thải $\\ce{CO2}$.',
      branches: [
        ['1. Chu trình Carbon trong tự nhiên', [
          'Carbon luân chuyển liên tục giữa <strong>khí quyển ($\\ce{CO2}$)</strong>, <strong>sinh quyển</strong>, <strong>thủy quyển</strong> và <strong>thạch quyển</strong> (đá vôi, nhiên liệu hóa thạch).',
          '<strong>Quá trình giải phóng $\\ce{CO2}$ vào khí quyển:</strong> Hô hấp của sinh vật, phân hủy xác hữu cơ, cháy rừng, núi lửa và đặc biệt là <strong>đốt nhiên liệu hóa thạch</strong> (than đá, dầu mỏ, khí thiên nhiên).',
          '<strong>Quá trình hấp thụ $\\ce{CO2}$:</strong> <strong>Quang hợp</strong> của cây xanh/tảo biển và sự hòa tan một phần $\\ce{CO2}$ vào đại dương.'
        ]],
        ['2. Hiệu ứng nhà kính & Ấm lên toàn cầu', [
          '<strong>Các khí nhà kính chính:</strong> <strong>$\\ce{CO2}$</strong> (chủ yếu từ đốt nhiên liệu hóa thạch) và <strong>$\\ce{CH4}$</strong> (từ chăn nuôi, ruộng lúa ngập nước, rò rỉ khí đốt).',
          '<strong>Cơ chế:</strong> Các khí nhà kính cho bức xạ Mặt Trời chiếu xuống Trái Đất nhưng lại <strong>hấp thụ và giữ bức xạ nhiệt</strong> tỏa ngược từ mặt đất → nhiệt độ trung bình Trái Đất tăng lên.',
          '<strong>Hệ lụy:</strong> Băng ở hai cực tan nhanh, <strong>nước biển dâng</strong> (đe dọa vùng đồng bằng ven biển), nắng nóng cực đoan, hạn hán, bão lũ dữ dội và suy giảm đa dạng sinh học.'
        ]],
        ['3. Hình họa Chu trình Carbon & Nhà kính', [
          S('Cân bằng giữa nguồn phát thải khí nhà kính ($\\ce{CO2, CH4}$) và giải pháp hấp thụ/giảm phát thải:', 'chem_crust_carbon', 'Chu trình Carbon, khí nhà kính CO2/CH4 và giải pháp ứng phó')
        ]],
        ['4. Giải pháp giảm phát thải & Phát triển bền vững', [
          '<strong>Chuyển dịch năng lượng:</strong> Giảm dần điện than/nhiên liệu hóa thạch, tăng mạnh <strong>năng lượng tái tạo</strong> (điện Mặt Trời, điện gió, thủy điện) và phương tiện giao thông điện.',
          '<strong>Tăng bể hấp thụ Carbon:</strong> Bảo vệ rừng tự nhiên, tích cực trồng rừng mới và rừng ngập mặn ven biển.',
          '<strong>Hành động cá nhân:</strong> Tiết kiệm điện nước, hạn chế rác nhựa (5R), đi bộ/xe đạp/xe buýt khi có thể.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy bản chất Hiệu ứng nhà kính:</strong> Hiệu ứng nhà kính tự nhiên ở mức vừa phải là <strong>có ích</strong> (giữ Trái Đất đủ ấm cho sự sống); chỉ sự <strong>gia tăng quá mức</strong> khí nhà kính do hoạt động con người mới gây biến đổi khí hậu cực đoan.'
        ]]
      ]
    }
  };

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_CHEM_2);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_CHEM_2);
  }
})();
