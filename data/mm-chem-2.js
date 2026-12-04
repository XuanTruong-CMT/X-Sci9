/**
 * X-Sci 9 Pro — Sơ đồ tư duy Hóa học 9 (Chương VIII–X: Bài 26 → Bài 35)
 * Đường dẫn: data/mm-chem-2.js
 * Phong cách v1.0.2-GK-CK: Thẻ 5 nhánh • Từ khóa + Công thức + Mũi tên (→) • Trọng tâm GK/CK chuẩn SGK KNTT.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_CHEM_2 = {
    b26: {
      goal: 'Nắm cấu tạo, độ cồn, tính chất hóa học, 2 cách điều chế Ethylic alcohol và tác hại của lạm dụng rượu bia.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Cấu tạo & Tính chất vật lí', [
          '<strong>CTPT:</strong> $\\ce{C2H6O}$ ($M=46$) • <strong>CTCT:</strong> $\\ce{CH3-CH2-OH}$ (nhóm chức <strong>–OH</strong>).',
          '<strong>Vật lí:</strong> Lỏng không màu, mùi đặc trưng, sôi $78,3^\\circ\\text{C}$, nhẹ hơn nước ($D\\approx 0,789\\text{ g/mL}$), tan vô hạn trong nước.'
        ]],
        ['2. Công thức Độ cồn', [
          '<strong>Định nghĩa:</strong> Số mL $\\ce{C2H5OH}$ nguyên chất trong $100\\text{ mL}$ dung dịch ở $20^\\circ\\text{C}$.',
          '<strong>Công thức:</strong> $$\\text{Độ cồn} = \\frac{V_{\\ce{C2H5OH}}}{V_{\\text{dd}}} \\times 100$$',
          S('So sánh nhanh cấu tạo & tính chất Ethylic alcohol vs Acetic acid:', 'chem_alcohol_acid', 'C2H5OH (nhóm –OH) vs CH3COOH (nhóm –COOH)')
        ]],
        ['3. Tính chất hóa học & Điều chế', [
          '<strong>Phản ứng cháy:</strong> $\\ce{C2H5OH + 3O2 ->[t^\\circ] 2CO2 + 3H2O}$ (lửa xanh mờ, tỏa nhiều nhiệt).',
          '<strong>Tác dụng Na:</strong> $\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^}$ (do có nhóm –OH).',
          '<strong>2 cách điều chế:</strong> Lên men tinh bột/glucose ($\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$) • Cộng nước ethylene ($\\ce{C2H4 + H2O ->[t^\\circ, H^+] C2H5OH}$).'
        ]],
        ['4. Ứng dụng & Phòng chống tác hại', [
          '<strong>Ứng dụng:</strong> Cồn y tế $70^\\circ$ sát khuẩn, dung môi, xăng sinh học <strong>E5</strong> ($5\\%$ thể tích ethanol).',
          '<strong>Tác hại:</strong> Tổn thương gan, thần kinh, tai nạn giao thông → người dưới 18 tuổi không uống; đã uống rượu bia tuyệt đối không lái xe.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Độ cồn là số gam cồn trong $100\\text{ g}$ dung dịch → <strong>Chốt:</strong> Độ cồn tính theo <strong>THỂ TÍCH (mL)</strong>, muốn tìm khối lượng phải nhân $D$ ($m = V\\cdot D$).',
          '⚠️ <strong>Hay gài:</strong> Ethylic alcohol làm quỳ tím hóa đỏ → <strong>Chốt:</strong> $\\ce{C2H5OH}$ là chất trung tính, <strong>KHÔNG</strong> làm đổi màu quỳ tím.'
        ]]
      ]
    },

    b27: {
      goal: 'Nắm cấu tạo nhóm –COOH, tính acid, phản ứng ester hóa, lên men giấm và cách phân biệt C₂H₅OH với CH₃COOH.',
      toolkitTab: 'chem2',
      branches: [
        ['1. Cấu tạo & Giấm ăn', [
          '<strong>CTPT:</strong> $\\ce{C2H4O2}$ ($M=60$) • <strong>CTCT:</strong> $\\ce{CH3-COOH}$ (nhóm <strong>–COOH</strong> gây tính acid).',
          '<strong>Vật lí:</strong> Lỏng không màu, vị chua, tan vô hạn trong nước • <strong>Giấm ăn:</strong> dd $\\ce{CH3COOH}$ loãng $2\\text{–}5\\%$.'
        ]],
        ['2. Tính acid đầy đủ của $\\ce{CH3COOH}$', [
          'Làm <strong>quỳ tím hóa đỏ</strong> • Tác dụng kim loại trước H (Mg, Zn, Fe): $\\ce{2CH3COOH + Zn -> (CH3COO)2Zn + H2 ^}$.',
          'Tác dụng oxide base ($\\ce{CuO}$), base ($\\ce{NaOH}$) và muối carbonate ($\\ce{2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2 ^ + H2O}$ → tẩy cặn ấm).'
        ]],
        ['3. Phản ứng Ester hóa & Lên men giấm', [
          '<strong>Ester hóa (thuận nghịch):</strong> $$\\ce{CH3COOH + C2H5OH <=>[H2SO4 đặc, t^\\circ] CH3COOC2H5 + H2O}$$',
          '<strong>Lên men giấm:</strong> $\\ce{C2H5OH + O2 ->[\\text{men giấm}] CH3COOH + H2O}$.'
        ]],
        ['4. Hình họa Thí nghiệm Ester hóa', [
          S('Sơ đồ đun cách thủy điều chế Ethyl acetate ($M = 88$):', 'chem_esterification', 'H2SO4 đặc: xúc tác + hút nước • dd NaCl bão hòa: tách lớp ester nổi rõ trên mặt')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Dùng kim loại Na để phân biệt $\\ce{C2H5OH}$ và $\\ce{CH3COOH}$ → <strong>Chốt:</strong> Cả hai đều sủi bọt $\\ce{H2}$ → phải dùng <strong>quỳ tím</strong> (đỏ) hoặc <strong>$\\ce{CaCO3}$</strong> (sủi $\\ce{CO2}$).',
          '⚠️ <strong>Hay gài:</strong> $\\ce{CH3COOH}$ tác dụng được với Cu tạo $\\ce{H2}$ → <strong>Chốt:</strong> Cu đứng sau H nên <strong>KHÔNG</strong> phản ứng với dd $\\ce{CH3COOH}$.'
        ]]
      ]
    },

    b28: {
      goal: 'Phân biệt Lipid – Chất béo, viết phản ứng xà phòng hóa, giải thích cơ chế giặt rửa và dinh dưỡng hợp lí.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Khái niệm Lipid & Chất béo', [
          '<strong>Lipid:</strong> Hợp chất hữu cơ không tan trong nước, tan trong dung môi hữu cơ (xăng, dầu hỏa) gồm chất béo, sáp, phospholipid...',
          '<strong>Chất béo:</strong> Triester của glycerol và acid béo → công thức chung <strong>$\\ce{(RCOO)3C3H5}$</strong>.'
        ]],
        ['2. Tính chất vật lí & Trạng thái', [
          '<strong>Không tan trong nước, nhẹ hơn nước</strong> (nổi váng trên mặt canh).',
          '<strong>Dầu thực vật:</strong> Thường ở thể lỏng • <strong>Mỡ động vật:</strong> Thường ở thể rắn ở điều kiện thường.'
        ]],
        ['3. Phản ứng Xà phòng hóa', [
          '$$\\ce{(RCOO)3C3H5 + 3NaOH ->[t^\\circ] 3RCOONa + C3H5(OH)3}$$',
          'Tỉ lệ mol chuẩn: $1\\text{ chất béo} : 3\\text{ NaOH} : 3\\text{ muối (xà phòng)} : 1\\text{ glycerol }(M=92)$.',
          '<strong>Bảo toàn khối lượng:</strong> $m_{\\text{chất béo}} + m_{\\ce{NaOH}} = m_{\\text{muối}} + m_{\\text{glycerol}}$.'
        ]],
        ['4. Cơ chế giặt rửa & Dinh dưỡng', [
          S('Cấu tạo phân tử xà phòng và cơ chế làm sạch vết dầu mỡ:', 'chem_saponification', 'Đuôi R– kị nước bám dầu mỡ • Đầu –COO⁻ ưa nước kéo vào nước'),
          '<strong>Dinh dưỡng:</strong> Dự trữ năng lượng, hòa tan vitamin A, D, E, K • Hạn chế mỡ bão hòa & dầu chiên lại nhiều lần.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Dầu hỏa/dầu bôi trơn máy cũng là chất béo → <strong>Chốt:</strong> Dầu khoáng là <strong>hydrocarbon</strong> (không xà phòng hóa), chỉ dầu ăn/mỡ động vật mới là chất béo.',
          '⚠️ <strong>Hay gài:</strong> Nhầm đuôi R– là đầu ưa nước → <strong>Chốt:</strong> Đuôi $R-$ <strong>kị nước</strong> (ưa dầu), đầu $\\ce{-COO^-}$ <strong>ưa nước</strong>.'
        ]]
      ]
    },

    b29: {
      goal: 'So sánh Glucose và Saccharose, nắm phản ứng tráng bạc, lên men rượu, thủy phân và cách nhận biết.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Trạng thái tự nhiên & Tính chất vật lí', [
          '<strong>Glucose ($\\ce{C6H12O6}$, $M=180$):</strong> Nhiều trong nho chín, mật ong, máu người (~$0,1\\%$).',
          '<strong>Saccharose ($\\ce{C12H22O11}$, $M=342$):</strong> Đường mía, đường củ cải, đường thốt nốt.',
          '<strong>Điểm chung:</strong> Rắn kết tinh không màu, vị ngọt (saccharose ngọt hơn), tan tốt trong nước.'
        ]],
        ['2. Tính chất hóa học của Glucose', [
          '<strong>Phản ứng tráng bạc:</strong> $\\ce{C6H12O6 + Ag2O ->[\\text{dd } NH3, t^\\circ] C6H12O7 + 2Ag v}$ ($1\\text{ mol glu} \\to 2\\text{ mol Ag}$).',
          '<strong>Lên men rượu:</strong> $\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$ (không bị thủy phân).'
        ]],
        ['3. Tính chất hóa học của Saccharose', [
          '<strong>Không</strong> tráng bạc trực tiếp • <strong>Phản ứng thủy phân (acid/enzyme, $t^\\circ$):</strong>',
          '$$\\ce{C12H22O11 + H2O ->[\\text{acid/enzyme, } t^\\circ] C6H12O6\\text{ (glucose)} + C6H12O6\\text{ (fructose)}}$$'
        ]],
        ['4. Hình họa Nhận biết Glucose & Saccharose', [
          S('Phân biệt trực tiếp Glucose và Saccharose bằng $\\ce{AgNO3/NH3}$:', 'chem_silver_mirror', 'Glucose → lớp Ag sáng bóng • Saccharose → không phản ứng trực tiếp')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Đun saccharose với $\\ce{H2SO4}$ loãng rồi trung hòa, cho tráng bạc → bảo không phản ứng → <strong>Chốt:</strong> <strong>CÓ tráng bạc</strong> vì sau thủy phân tạo glucose + fructose.',
          '⚠️ <strong>Hay gài:</strong> Quên hệ số $2$ khi tính Ag từ glucose → <strong>Chốt:</strong> Luôn nhớ tỉ lệ $n_{\\ce{Ag}} = 2n_{\\text{glucose}}$.'
        ]]
      ]
    },

    b30: {
      goal: 'So sánh Tinh bột và Cellulose (tính tan, phản ứng thủy phân, nhận biết bằng iodine I₂) và quá trình quang hợp.',
      toolkitTab: 'chem1',
      branches: [
        ['1. Trạng thái & Tính tan', [
          '<strong>Công thức dạng polymer:</strong> $\\ce{(C6H10O5)_n}$ (mắt xích $M = 162$).',
          '<strong>Tinh bột:</strong> Gạo, ngô, khoai, sắn → không tan nước lạnh, tạo <strong>hồ tinh bột</strong> trong nước nóng.',
          '<strong>Cellulose:</strong> Sợi bông (~$98\\%$), gỗ ($40\\text{–}50\\%$), thành TB thực vật → <strong>không tan</strong> cả nước lạnh & nóng.'
        ]],
        ['2. Phản ứng Thủy phân & Quang hợp', [
          '<strong>Thủy phân hoàn toàn (acid/enzyme, $t^\\circ$):</strong> $\\ce{(C6H10O5)_n + nH2O -> nC6H12O6}$ (đều tạo <strong>glucose</strong>).',
          '<strong>Quang hợp tạo tinh bột/cellulose:</strong> $\\ce{6nCO2 + 5nH2O ->[\\text{as, diệp lục}] (C6H10O5)_n + 6nO2 ^}$.'
        ]],
        ['3. Phản ứng màu với Iodine ($\\ce{I2}$)', [
          S('Nhận biết Hồ tinh bột và Cellulose bằng dung dịch Iodine:', 'chem_starch_iodine', 'Hồ tinh bột + I2 → màu xanh tím • Cellulose + I2 → không đổi màu'),
          '<strong>Mẹo nhớ:</strong> Đun nóng hồ tinh bột + $\\ce{I2}$ → mất màu; để nguội → hiện lại màu xanh tím.'
        ]],
        ['4. Ứng dụng & Vai trò sinh học', [
          '<strong>Tinh bột:</strong> Lương thực chính (nhai kĩ cơm thấy ngọt do enzyme amylase thủy phân một phần).',
          '<strong>Cellulose:</strong> Sản xuất giấy, vải cotton, đồ gỗ; chất xơ giúp kích thích nhu động ruột.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Tinh bột và cellulose là đồng phân của nhau vì cùng viết $\\ce{(C6H10O5)_n}$ → <strong>Chốt:</strong> <strong>KHÔNG phải đồng phân</strong> vì số mắt xích khác xa nhau ($m_{\\text{cell}} \\gg n_{\\text{tb}}$).',
          '⚠️ <strong>Hay gài:</strong> Dùng quỳ tím phân biệt hồ tinh bột, glucose, saccharose → <strong>Chốt:</strong> Dùng <strong>$\\ce{I2}$</strong> (nhận hồ tinh bột) → dùng <strong>$\\ce{AgNO3/NH3}$</strong> (nhận glucose) → còn lại saccharose.'
        ]]
      ]
    },

    b31: {
      goal: 'Nắm thành phần, cấu tạo, 3 tính chất đặc trưng của Protein (thủy phân, đông tụ, đốt cháy) và cách phân biệt tơ.',
      branches: [
        ['1. Thành phần & Cấu tạo', [
          '<strong>Nguyên tố:</strong> Luôn có <strong>C, H, O, N</strong> (có thể thêm S, P, Fe...) → khác lipid/carbohydrate (chỉ C, H, O).',
          '<strong>Cấu tạo:</strong> Polymer thiên nhiên gồm rất nhiều đơn phân <strong>amino acid</strong> liên kết với nhau.'
        ]],
        ['2. Tính chất hóa học đặc trưng', [
          '<strong>Thủy phân (acid/base/enzyme, $t^\\circ$):</strong> $\\text{Protein} + \\ce{H2O} \\to \\text{Hỗn hợp amino acid}$ (ứng dụng làm nước mắm).',
          '<strong>Sự đông tụ:</strong> Bị đông cứng khi đun nóng (luộc trứng, riêu cua) hoặc gặp acid/base/muối kim loại nặng (vắt chanh vào sữa).',
          '<strong>Đốt cháy:</strong> Có <strong>mùi khét đặc trưng như tóc cháy / sừng cháy</strong>.'
        ]],
        ['3. Hình họa Phân biệt Tơ bằng đốt cháy', [
          S('Phân biệt sợi protein tự nhiên (tơ tằm, len) và tơ tổng hợp (nylon):', 'chem_protein_polymer', 'Tơ tằm/len cháy mùi tóc khét, tro dễ bóp vụn ↔ Tơ nylon vón cục nhựa cứng')
        ]],
        ['4. Vai trò dinh dưỡng & Sơ cứu', [
          '<strong>Nguồn đạm:</strong> Thịt, cá, trứng, sữa, đậu nành → xây dựng cơ bắp, enzyme, kháng thể, hemoglobin.',
          '<strong>Sơ cứu ngộ độc kim loại nặng:</strong> Uống ngay lòng trắng trứng sống/sữa tươi để protein đông tụ giữ ion kim loại nặng.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Giặt lụa tơ tằm/len bằng nước rất nóng hoặc xà phòng kiềm mạnh → <strong>Chốt:</strong> Protein dễ bị thủy phân/biến tính làm sợi vải xơ cứng, hỏng.',
          '⚠️ <strong>Hay gài:</strong> Phân biệt lòng trắng trứng, hồ tinh bột, glucose → <strong>Chốt:</strong> Đun nóng (đông tụ → trứng) → $\\ce{I2}$ (xanh tím → tinh bột) → tráng bạc (glucose).'
        ]]
      ]
    },

    b32: {
      goal: 'Phân loại Polymer, nắm đặc tính 4 vật liệu polymer (Chất dẻo, Tơ, Cao su, Composite) và nguyên tắc 5R giảm rác nhựa.',
      branches: [
        ['1. Khái niệm & Phân loại Polymer', [
          '<strong>Polymer:</strong> Đại phân tử gồm nhiều mắt xích (monomer) lặp lại với hệ số $n$ rất lớn.',
          '<strong>Thiên nhiên:</strong> Tinh bột, cellulose, tơ tằm, cao su thiên nhiên.',
          '<strong>Tổng hợp:</strong> PE $\\ce{(-CH2-CH2-)_n}$, PP $\\ce{(-CH2-CH(CH3)-)_n}$, PVC $\\ce{(-CH2-CHCl-)_n}$, tơ nylon.'
        ]],
        ['2. Chất dẻo, Tơ & Cao su', [
          '<strong>Chất dẻo (PE, PP, PVC):</strong> Tính dẻo, dễ tạo hình khi đun nóng (túi, hộp chịu nhiệt PP, ống nước PVC).',
          '<strong>Tơ:</strong> Dạng sợi dài, mảnh, bền (bông, tơ tằm, nylon) • <strong>Cao su:</strong> Tính <strong>đàn hồi</strong> cao, cách điện (lốp xe, găng tay).'
        ]],
        ['3. Vật liệu Composite', [
          '<strong>Cấu tạo:</strong> Vật liệu <strong>nền</strong> (polymer) + vật liệu <strong>cốt</strong> (sợi thủy tinh, sợi carbon, bột gỗ).',
          '<strong>Ưu điểm:</strong> Siêu nhẹ, siêu bền, chống ăn mòn → vỏ máy bay, tàu thuyền, cánh tuabin điện gió.'
        ]],
        ['4. Giảm thiểu ô nhiễm nhựa — Nguyên tắc 5R', [
          S('5 chữ R bảo vệ môi trường khỏi rác thải nhựa:', 'chem_protein_polymer', '5R: Renew – Refuse – Reduce – Reuse – Recycle'),
          'Rác nhựa tồn tại hàng trăm năm, vỡ thành <strong>vi nhựa</strong> xâm nhập chuỗi thức ăn.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Đốt rác thải nhựa PVC ngoài trời cho sạch → <strong>Chốt:</strong> PVC chứa Cl nên khi đốt sinh khí độc <strong>HCl và dioxin</strong> cực hại.',
          '⚠️ <strong>Hay gài:</strong> Nhầm mắt xích PE ($M=28$) với PP ($M=42$) và PVC ($M=62,5$) → <strong>Chốt:</strong> Lấy $M_{\\text{polymer}} / M_{\\text{mắt xích}}$ để tìm hệ số trùng hợp $n$.'
        ]]
      ]
    },

    b33: {
      goal: 'Nắm 4 nguyên tố phổ biến nhất vỏ Trái Đất, dạng tồn tại khoáng sản và lợi ích của việc tái chế vật liệu.',
      branches: [
        ['1. Thành phần nguyên tố vỏ Trái Đất', [
          '<strong>4 nguyên tố nhiều nhất (% khối lượng):</strong> <strong>O ($46,1\\%$) > Si ($28,2\\%$) > Al ($8,23\\%$) > Fe ($5,63\\%$)</strong>.',
          'Riêng O và Si cộng lại chiếm tới <strong>$74,3\\%$</strong> (gần 3/4 khối lượng vỏ Trái Đất).'
        ]],
        ['2. Dạng tồn tại trong tự nhiên', [
          'Chủ yếu ở dạng <strong>Oxide</strong> ($\\ce{SiO2}$ trong cát, $\\ce{Al2O3}$ trong bauxite, $\\ce{Fe2O3}$ trong hematite) và <strong>Muối</strong> ($\\ce{CaCO3}$ trong đá vôi, $\\ce{NaCl}$ nước biển, silicate đất sét).',
          'Khoáng sản là tài nguyên <strong>hữu hạn, không tái tạo</strong> trong thời gian ngắn.'
        ]],
        ['3. Biểu đồ vỏ Trái Đất', [
          S('Tỉ lệ % khối lượng các nguyên tố chính trong vỏ Trái Đất:', 'chem_crust_carbon', 'Nguyên tố nhiều nhất: O (46,1%) • Kim loại nhiều nhất: Al (8,23%)')
        ]],
        ['4. Khai thác bền vững & Tái chế', [
          '<strong>Tái chế (nhôm, thép, thủy tinh, giấy):</strong> Tiết kiệm tài nguyên, giảm rác chôn lấp, giảm khí $\\ce{CO2}$.',
          '<strong>Nổi bật:</strong> Tái chế phế liệu nhôm tiết kiệm tới <strong>~$95\\%$ điện năng</strong> so với điện phân quặng bauxite.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Hỏi "Kim loại nhiều nhất vỏ Trái Đất" → chọn Oxygen hoặc Sắt → <strong>Chốt:</strong> Oxygen là phi kim; <strong>Nhôm (Al = 8,23%)</strong> nhiều hơn Sắt (Fe = 5,63%).',
          '⚠️ <strong>Hay gài:</strong> Na, K tồn tại dạng đơn chất tự do trong vỏ Trái Đất → <strong>Chốt:</strong> Hoạt động cực mạnh nên chỉ tồn tại dạng <strong>hợp chất</strong> (muối $\\ce{NaCl, KCl}$).'
        ]]
      ]
    },

    b34: {
      goal: 'Viết chuỗi chuyển hóa Đá vôi (CaCO₃), nắm vai trò Silicon và nguyên liệu 3 ngành công nghiệp Silicate.',
      branches: [
        ['1. Đá vôi ($\\ce{CaCO3}$) & Chuỗi chuyển hóa', [
          '<strong>Nung vôi ($900\\text{–}1000^\\circ\\text{C}$):</strong> $\\ce{CaCO3 ->[t^\\circ] CaO + CO2 ^}$.',
          '<strong>Tôi vôi (tỏa nhiệt mạnh):</strong> $\\ce{CaO + H2O -> Ca(OH)2}$ (dùng khử chua đất phèn, xây dựng).',
          '<strong>Vữa vôi đông cứng:</strong> $\\ce{Ca(OH)2 + CO2 -> CaCO3 v + H2O}$.'
        ]],
        ['2. Silicon (Si) — Nền tảng công nghệ cao', [
          'Điều chế thô: $\\ce{SiO2 + 2C ->[t^\\circ] Si + 2CO ^}$.',
          '<strong>Silicon siêu tinh khiết:</strong> Vật liệu <strong>bán dẫn</strong> chế tạo vi mạch (chip máy tính, điện thoại) và tấm pin Mặt Trời.'
        ]],
        ['3. Công nghiệp Silicate (3 ngành chính)', [
          '<strong>Đồ gốm sứ (gạch, ngói, bát đĩa):</strong> Đất sét (+ cát, thạch anh) → tạo hình, nung (tráng men chống thấm).',
          '<strong>Thủy tinh thường:</strong> Cát trắng ($\\ce{SiO2}$) + đá vôi ($\\ce{CaCO3}$) + soda ($\\ce{Na2CO3}$) nấu chảy ~$1400^\\circ\\text{C}$.',
          '<strong>Xi măng:</strong> Đất sét + đá vôi → nung tạo clanhke → nghiền mịn trộn thêm <strong>~$5\\%$ thạch cao</strong> (điều chỉnh thời gian đông kết).'
        ]],
        ['4. Tài nguyên & Môi trường', [
          S('Liên hệ tài nguyên vỏ Trái Đất với công nghiệp vật liệu:', 'chem_crust_carbon', 'Khai thác đá vôi & silicate gắn liền kiểm soát bụi mịn và khí thải CO2'),
          'Mưa acid ($\\ce{H2SO4, HNO3}$) hòa tan $\\ce{CaCO3}$ làm ăn mòn tượng và công trình đá vôi.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Nhầm nguyên liệu Thủy tinh (có soda $\\ce{Na2CO3}$) với Xi măng (đất sét + đá vôi + 5% thạch cao) → <strong>Chốt:</strong> Phân biệt rõ 3 bộ nguyên liệu.',
          '⚠️ <strong>Hay gài:</strong> Quên an toàn khi tôi vôi sống → <strong>Chốt:</strong> $\\ce{CaO + H2O}$ tỏa nhiệt cực mạnh gây sôi bắn bỏng nhiệt & bỏng kiềm.'
        ]]
      ]
    },

    b35: {
      goal: 'Mô tả Chu trình Carbon, cơ chế Hiệu ứng nhà kính – Ấm lên toàn cầu và giải pháp giảm phát thải khí nhà kính.',
      branches: [
        ['1. Chu trình Carbon (4 quyển)', [
          'Luân chuyển khép kín qua: <strong>Khí quyển – Sinh quyển – Thủy quyển – Thạch quyển</strong>.',
          '<strong>Nguồn phát $\\ce{CO2}$:</strong> Đốt nhiên liệu hóa thạch, hô hấp, cháy rừng, núi lửa.',
          '<strong>Bể hấp thụ $\\ce{CO2}$:</strong> <strong>Quang hợp</strong> cây xanh/tảo biển và hòa tan vào đại dương.'
        ]],
        ['2. Hiệu ứng nhà kính & Ấm lên toàn cầu', [
          '<strong>2 khí nhà kính chính:</strong> $\\ce{CO2}$ (đốt than/dầu, phá rừng) và $\\ce{CH4}$ (chăn nuôi gia súc, ruộng ngập nước).',
          '<strong>Cơ chế:</strong> Cho bức xạ Mặt Trời đi xuống nhưng hấp thụ, giữ lại bức xạ nhiệt tỏa ngược từ mặt đất.'
        ]],
        ['3. Hệ lụy & Tác động tới Việt Nam', [
          S('Sơ đồ Chu trình Carbon và cân bằng phát thải – hấp thụ:', 'chem_crust_carbon', 'Đốt hóa thạch + phá rừng làm tăng vọt CO2 gây ấm lên toàn cầu'),
          '<strong>Hệ quả:</strong> Tan băng → nước biển dâng (xâm nhập mặn ĐBSCL) • Bão lũ/nắng nóng cực đoan • Acid hóa đại dương (hủy san hô).'
        ]],
        ['4. Giải pháp giảm phát thải (Net Zero)', [
          '<strong>Quốc gia:</strong> Chuyển sang điện gió/Mặt Trời, giao thông điện, bảo vệ & trồng mới rừng (rừng ngập mặn).',
          '<strong>Học sinh:</strong> Tiết kiệm điện nước, đi xe đạp/buýt, giảm rác nhựa, tránh lãng phí thức ăn.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Hiệu ứng nhà kính luôn 100% có hại → <strong>Chốt:</strong> Hiệu ứng nhà kính <strong>tự nhiên</strong> có ích (giữ Trái Đất đủ ấm); chỉ sự <strong>gia tăng quá mức</strong> do con người mới gây hại.',
          '⚠️ <strong>Hay gài:</strong> Đốt rơm rạ và chặt rừng không ảnh hưởng chu trình carbon → <strong>Chốt:</strong> Gây <strong>tác động kép</strong>: vừa thải thêm $\\ce{CO2}$ vừa làm mất cây xanh hấp thụ $\\ce{CO2}$.'
        ]]
      ]
    }
};

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_CHEM_2);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_CHEM_2);
  }
})();
