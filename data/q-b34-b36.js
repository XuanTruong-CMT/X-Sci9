/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 5 (Gói 5.12): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 34, Bài 35, Bài 36)
 * Đường dẫn: data/q-b34-b36.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b34": [
    {
      "id": "b34_mc01",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Thành phần hóa học chính của <strong>đá vôi</strong> (cũng như đá phấn, đá cẩm thạch) là hợp chất nào?",
      "opts": [
        "Calcium oxide ($\\ce{CaO}$)",
        "Sodium carbonate ($\\ce{Na2CO3}$)",
        "Calcium carbonate ($\\ce{CaCO3}$)",
        "Silicon dioxide ($\\ce{SiO2}$)"
      ],
      "ans": 2,
      "exp": "Đá vôi có thành phần chính là $\\ce{CaCO3}$ (không tan trong nước, dễ tác dụng với acid)."
    },
    {
      "id": "b34_mc02",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi nung đá vôi ($\\ce{CaCO3}$) ở nhiệt độ cao ($900\\text{–}1000^\\circ\\text{C}$), phản ứng nhiệt phân tạo thành hai sản phẩm là:",
      "opts": [
        "Kim loại Ca và khí $\\ce{O2}$",
        "Vôi tôi ($\\ce{Ca(OH)2}$) và khí $\\ce{H2}$",
        "Vôi sống ($\\ce{CaO}$) và khí $\\ce{CO2}$",
        "Muối $\\ce{CaCl2}$ và nước"
      ],
      "ans": 2,
      "exp": "PTHH nung vôi: $\\ce{CaCO3 ->[t^\\circ] CaO + CO2 ^}$."
    },
    {
      "id": "b34_mc03",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Vôi tôi ($\\ce{Ca(OH)2}$)</strong> dùng để khử chua đất trồng, quét tường và trộn vữa xây dựng được tạo thành khi cho vôi sống ($\\ce{CaO}$) tác dụng với chất nào?",
      "opts": [
        "Dung dịch NaCl",
        "Cát trắng ($\\ce{SiO2}$)",
        "Khí carbon dioxide ($\\ce{CO2}$)",
        "Nước ($\\ce{H2O}$)"
      ],
      "ans": 3,
      "exp": "PTHH tôi vôi (tỏa rất nhiều nhiệt): $\\ce{CaO + H2O -> Ca(OH)2}$."
    },
    {
      "id": "b34_mc04",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Silicon (Si)</strong> siêu tinh khiết có ứng dụng công nghệ cao cốt lõi nào trong thời đại số hiện nay?",
      "opts": [
        "Làm phân bón hóa học trực tiếp",
        "Làm nhiên liệu đốt cho động cơ phản lực",
        "Làm vật liệu bán dẫn chế tạo vi mạch và tấm pin Mặt Trời",
        "Làm thuốc tẩy trắng vải sợi"
      ],
      "ans": 2,
      "exp": "Silicon tinh khiết là vật liệu bán dẫn nền tảng của ngành công nghiệp điện tử (chip, IC) và năng lượng Mặt Trời."
    },
    {
      "id": "b34_mc05",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Ba ngành sản xuất truyền thống cốt lõi của <strong>công nghiệp Silicate</strong> là:",
      "opts": [
        "Sản xuất đồ gốm sứ, sản xuất thủy tinh và sản xuất xi măng",
        "Sản xuất xăng dầu, nhựa PE và cao su",
        "Luyện gang thép, điện phân nhôm và mạ điện",
        "Sản xuất rượu, giấm ăn và xà phòng"
      ],
      "ans": 0,
      "exp": "Công nghiệp silicate gồm 3 ngành: gốm sứ (gạch, ngói, bát đĩa), thủy tinh và xi măng.",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b34_mc06",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguyên liệu chính để sản xuất <strong>gạch, ngói, đồ gốm sứ</strong> truyền thống là gì?",
      "opts": [
        "Dầu mỏ và khí thiên nhiên",
        "Chỉ gồm đá vôi và than đá",
        "Đất sét cùng cát, thạch anh",
        "Quặng hematite và đá vôi"
      ],
      "ans": 2,
      "exp": "Đất sét có tính dẻo khi trộn nước, dễ tạo hình và hóa rắn bền chắc sau khi nung ở nhiệt độ cao."
    },
    {
      "id": "b34_mc07",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Hỗn hợp 3 nguyên liệu chính để nấu chảy sản xuất <strong>thủy tinh thông thường</strong> (cửa kính, chai lọ) là gì?",
      "opts": [
        "Đất sét, than cốc và quặng sắt",
        "Cát trắng, dầu ăn và xà phòng",
        "Đá vôi, muối ăn và nước ngọt",
        "Cát trắng, đá vôi và soda ($\\ce{Na2CO3}$)"
      ],
      "ans": 3,
      "exp": "Nấu chảy cát trắng + đá vôi + soda ở ~$1400^\\circ\\text{C}$ tạo hỗn hợp muối $\\ce{Na2SiO3}$, $\\ce{CaSiO3}$ và $\\ce{SiO2}$."
    },
    {
      "id": "b34_mc08",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Hai nguyên liệu chính để nung tạo clanhke trong sản xuất <strong>xi măng</strong> (trước khi nghiền mịn trộn thêm ~5% thạch cao) là:",
      "opts": [
        "Quặng bauxite và cryolite",
        "Than đá và nhựa đường",
        "Cát trắng và soda",
        "Đất sét và đá vôi"
      ],
      "ans": 3,
      "exp": "Nung hỗn hợp đất sét + đá vôi ở $1400\\text{–}1500^\\circ\\text{C}$ tạo clanhke, nghiền mịn với ~5% thạch cao tạo xi măng."
    },
    {
      "id": "b34_mc09",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong công nghiệp sản xuất xi măng, việc trộn thêm khoảng <strong>$5\\%$ thạch cao ($\\ce{CaSO4\\cdot 2H2O}$)</strong> khi nghiền clanhke nhằm mục đích chính gì?",
      "opts": [
        "Điều chỉnh thời gian đông kết để dễ thi công",
        "Giúp xi măng hòa tan hoàn toàn trong nước mưa",
        "Làm xi măng đổi sang màu xanh lam",
        "Thay thế hoàn toàn đá vôi"
      ],
      "ans": 0,
      "exp": "Nếu không có thạch cao, xi măng sẽ đông cứng quá nhanh ngay khi vừa trộn nước khiến thợ xây không kịp thi công."
    },
    {
      "id": "b34_mc10",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao các công trình kiến trúc, tượng đài làm bằng <strong>đá vôi hoặc đá cẩm thạch</strong> đặt ngoài trời ở vùng công nghiệp thường bị ăn mòn, rỗ bề mặt nhanh hơn bình thường?",
      "opts": [
        "Do đá vôi tự bay hơi ở $35^\\circ\\text{C}$",
        "Do nước mưa tinh khiết làm nóng chảy đá vôi",
        "Mưa acid hòa tan $\\ce{CaCO3}$ tạo muối tan và $\\ce{CO2}$",
        "Do khí $\\ce{N2}$ ăn mòn đá vôi"
      ],
      "ans": 2,
      "exp": "PTHH: $\\ce{CaCO3 + H2SO4 -> CaSO4 + CO2 ^ + H2O}$ và $\\ce{CaCO3 + 2HNO3 -> Ca(NO3)2 + CO2 ^ + H2O}$."
    },
    {
      "id": "b34_mc11",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong nông nghiệp, người nông dân thường bón <strong>bột vôi sống ($\\ce{CaO}$) hoặc vôi tôi ($\\ce{Ca(OH)2}$)</strong> lên ruộng đất bị nhiễm phèn (đất chua) nhằm mục đích gì?",
      "opts": [
        "Tạo lớp thủy tinh phủ kín mặt ruộng",
        "Làm đất chua hơn nữa để diệt cỏ",
        "Cung cấp nguyên tố Nitrogen trực tiếp cho lá cây",
        "Trung hòa acid dư, nâng pH đất cho cây phát triển"
      ],
      "ans": 3,
      "exp": "Vôi có tính base giúp trung hòa acid ($\\ce{H+}$) trong đất phèn chua và diệt một số mầm bệnh hại rễ."
    },
    {
      "id": "b34_mc12",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "TH",
      "q": "Hành động nào sau đây cần tuân thủ nghiêm ngặt về <strong>an toàn lao động</strong> khi tiến hành tôi vôi sống ($\\ce{CaO}$) bằng nước tại công trường?",
      "opts": [
        "Đứng xa, đeo kính bảo hộ vì tỏa nhiệt mạnh gây bỏng",
        "Đậy kín nắp thùng sắt khi đang tôi vôi",
        "Đổ thêm acid đặc vào hố vôi đang sôi",
        "Dùng tay trần khuấy trực tiếp vôi sống trong nước"
      ],
      "ans": 0,
      "exp": "Phản ứng $\\ce{CaO + H2O -> Ca(OH)2}$ tỏa nhiệt cực lớn làm nước sôi bắn dung dịch kiềm mạnh rất nguy hiểm."
    },
    {
      "id": "b34_mc13",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao công đoạn <strong>tráng men</strong> (lớp thủy tinh mỏng) lên bề mặt bát đĩa gốm sứ trước khi nung lại giúp sản phẩm vừa đẹp vừa bền hơn?",
      "opts": [
        "Lớp men làm bát đĩa mềm dẻo có thể uốn cong",
        "Bịt kín lỗ xốp, giúp chống thấm nước và dễ rửa sạch",
        "Lớp men giúp bát đĩa nhẹ hơn không khí",
        "Lớp men giúp bát đĩa dẫn điện tốt như đồng"
      ],
      "ans": 1,
      "exp": "Men gốm khi nung chảy phủ kín các mao quản trên bề mặt xương gốm tạo lớp chống thấm và thẩm mĩ cao."
    },
    {
      "id": "b34_mc14",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "VD",
      "q": "Nung hoàn toàn $50\\text{ tấn}$ đá vôi chứa $80\\%$ $\\ce{CaCO3}$ ($M = 100$) ở nhiệt độ cao (hiệu suất phản ứng đạt $90\\%$). Khối lượng vôi sống ($\\ce{CaO}, M = 56$) thu được là bao nhiêu tấn?",
      "opts": [
        "$28,00\\text{ tấn}$",
        "$18,00\\text{ tấn}$",
        "$22,40\\text{ tấn}$",
        "$20,16\\text{ tấn}$"
      ],
      "ans": 3,
      "exp": "$m_{\\ce{CaCO3}} = 50 \\cdot 80\\% = 40\\text{ tấn}$. $\\ce{CaCO3 ->[t^\\circ] CaO + CO2} \\Rightarrow m_{\\ce{CaO}} = 40 \\cdot \\frac{56}{100} \\cdot 90\\% = 20,16\\text{ tấn}$."
    },
    {
      "id": "b34_mc15",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "VD",
      "q": "Nhỏ dung dịch HCl dư vào $12,5\\text{ g}$ một mẫu đá vôi (chứa $80\\%$ $\\ce{CaCO3}$, tạp chất không phản ứng acid). Thể tích khí $\\ce{CO2}$ thoát ra ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$3,099\\text{ L}$",
        "$1,240\\text{ L}$",
        "$4,958\\text{ L}$",
        "$2,479\\text{ L}$"
      ],
      "ans": 3,
      "exp": "$m_{\\ce{CaCO3}} = 12,5 \\cdot 0,8 = 10\\text{ g} \\Rightarrow n_{\\ce{CaCO3}} = 0,1\\text{ mol} = n_{\\ce{CO2}} \\Rightarrow V = 2,479\\text{ L}$."
    },
    {
      "id": "b34_mc16",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "VD",
      "q": "Để điều chế silicon thô trong công nghiệp, người ta khử cát thạch anh ($\\ce{SiO2}, M = 60$) bằng than cốc (C = 12) trong lò điện: $\\ce{SiO2 + 2C ->[t^\\circ] Si + 2CO ^}$. Từ $120\\text{ kg}$ $\\ce{SiO2}$ (hiệu suất $75\\%$) thu được bao nhiêu kg silicon (Si = 28)?",
      "opts": [
        "$42\\text{ kg}$",
        "$28\\text{ kg}$",
        "$84\\text{ kg}$",
        "$56\\text{ kg}$"
      ],
      "ans": 0,
      "exp": "$n_{\\ce{SiO2}} = 2\\text{ kmol} \\Rightarrow m_{\\ce{Si}} = 2 \\cdot 28 \\cdot 75\\% = 42\\text{ kg}$."
    },
    {
      "id": "b34_mc17",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Sản phẩm rắn tạo thành ngay khi nung đá vôi ($\\ce{CaCO3}$) ở nhiệt độ cao được gọi là gì?",
      "opts": [
        "Thạch cao ($\\ce{CaSO4}$)",
        "Soda ($\\ce{Na2CO3}$)",
        "Vôi sống ($\\ce{CaO}$)",
        "Vôi tôi ($\\ce{Ca(OH)2}$)"
      ],
      "ans": 2,
      "exp": "$\\ce{CaCO3 ->[t^\\circ] CaO + CO2 ^}$ tạo chất rắn vôi sống CaO."
    },
    {
      "id": "b34_mc18",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguyên tố nào sau đây được mệnh danh là <em>'trái tim của ngành công nghiệp bán dẫn'</em> dùng chế tạo chip máy tính và tấm pin Mặt Trời?",
      "opts": [
        "Calcium (Ca)",
        "Silicon (Si) siêu tinh khiết",
        "Lưu huỳnh (S)",
        "Chlorine (Cl)"
      ],
      "ans": 1,
      "exp": "Silicon siêu tinh khiết là vật liệu bán dẫn nền tảng của vi mạch điện tử và pin quang điện."
    },
    {
      "id": "b34_mc19",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi quét nước vôi tôi ($\\ce{Ca(OH)2}$) lên tường nhà, sau vài ngày lớp vôi khô lại trở thành lớp vỏ trắng bám chắc là do xảy ra phản ứng với khí nào trong không khí?",
      "opts": [
        "Khí carbon dioxide ($\\ce{CO2}$)",
        "Khí nitrogen ($\\ce{N2}$)",
        "Khí helium ($\\ce{He}$)",
        "Khí oxygen ($\\ce{O2}$)"
      ],
      "ans": 0,
      "exp": "PTHH: $\\ce{Ca(OH)2 + CO2 -> CaCO3 v + H2O}$ làm vữa vôi đông cứng bền chắc."
    },
    {
      "id": "b34_mc20",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "TH",
      "q": "Sự khác biệt chính về thành phần nguyên liệu khi nấu <strong>thủy tinh thông thường</strong> so với sản xuất <strong>xi măng</strong> là thủy tinh sử dụng thêm nguyên liệu nào?",
      "opts": [
        "Đất sét và thạch cao",
        "Cát trắng ($\\ce{SiO2}$) và soda",
        "Quặng sắt hematite",
        "Than đá và dầu mazut"
      ],
      "ans": 1,
      "exp": "Thủy tinh thường nấu từ cát trắng + đá vôi + soda; còn xi măng nung từ đất sét + đá vôi rồi nghiền trộn ~5% thạch cao."
    },
    {
      "id": "b34_mc21",
      "lessonId": "b34",
      "type": "mc",
      "lvl": "VD",
      "q": "Tại sao khi xây tường nhà, thợ xây phải trộn xi măng với cát và nước vừa đủ dùng trong khoảng $1\\text{–}2\\text{ giờ}$, không trộn quá nhiều để qua ngày hôm sau?",
      "opts": [
        "Cát trắng sẽ tan hết hoàn toàn trong nước lạnh sau vài giờ",
        "Xi măng gặp nước sẽ đông cứng không thể trát lại",
        "Nước làm xi măng biến đổi trở lại thành đất sét mềm",
        "Xi măng sẽ bay hơi hoàn toàn thành khí $\\ce{CO2}$ trong đêm"
      ],
      "ans": 1,
      "exp": "Xi măng chứa các hợp chất silicate và aluminate phản ứng với nước tạo cấu trúc kết tinh rắn chắc (đông kết) không thể làm mềm lại."
    },
    {
      "id": "b34_tf01",
      "lessonId": "b34",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét chuỗi chuyển hóa hóa học của Đá vôi ($\\ce{CaCO3}$) trong xây dựng và nông nghiệp:",
      "stmts": [
        {
          "t": "Cho vôi sống vào nước tạo vôi tôi $\\ce{Ca(OH)2}$ và tỏa nhiều nhiệt.",
          "a": true
        },
        {
          "t": "Vữa vôi (trộn $\\ce{Ca(OH)2}$ với cát và nước) dần đông cứng ngoài không khí nhờ hấp thụ $\\ce{CO2}$ tạo lại $\\ce{CaCO3}$ rắn chắc.",
          "a": true
        },
        {
          "t": "Đá vôi tan rất nhanh trong nước lạnh tinh khiết tạo dung dịch trong suốt.",
          "a": false
        },
        {
          "t": "Nung đá vôi ở nhiệt độ cao tạo vôi sống CaO và giải phóng khí $\\ce{CO2}$.",
          "a": true
        }
      ],
      "exp": "$\\ce{CaCO3}$ hầu như không tan trong nước tinh khiết."
    },
    {
      "id": "b34_tf02",
      "lessonId": "b34",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh nguyên liệu của 3 ngành thuộc công nghiệp Silicate (Gốm sứ, Thủy tinh, Xi măng):",
      "stmts": [
        {
          "t": "Thủy tinh thông thường có nhiệt độ nóng chảy xác định rõ ràng đúng bằng $1000^\\circ\\text{C}$ như kim loại nguyên chất.",
          "a": false
        },
        {
          "t": "Sản xuất thủy tinh thông thường dùng cát trắng ($\\ce{SiO2}$), đá vôi ($\\ce{CaCO3}$) và soda ($\\ce{Na2CO3}$).",
          "a": true
        },
        {
          "t": "Sản xuất gạch ngói, đồ gốm sứ dùng nguyên liệu chính là đất sét.",
          "a": true
        },
        {
          "t": "Sản xuất xi măng dùng đất sét, đá vôi (nung thành clanhke) và trộn thêm ~5% thạch cao khi nghiền mịn.",
          "a": true
        }
      ],
      "exp": "Thủy tinh là chất rắn vô định hình (hỗn hợp muối silicate), khi đun nóng mềm dẻo dần trong khoảng nhiệt độ rộng nên dễ thổi, uốn tạo hình.",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b34_tf03",
      "lessonId": "b34",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét vai trò của <strong>Silicon (Si)</strong> và vấn đề môi trường trong khai thác đá vôi:",
      "stmts": [
        {
          "t": "Quá trình nung đá vôi và sản xuất xi măng hoàn toàn không phát thải khí nhà kính $\\ce{CO2}$.",
          "a": false
        },
        {
          "t": "Nên thay thế các lò nung vôi thủ công lạc hậu bằng lò công nghiệp hiện đại có thu hồi bụi và kiểm soát khí thải.",
          "a": true
        },
        {
          "t": "Khai thác núi đá vôi và nung vôi thủ công không có hệ thống lọc bụi gây ô nhiễm bụi mịn và phát thải lớn khí $\\ce{CO2}$.",
          "a": true
        },
        {
          "t": "Silicon tinh khiết là vật liệu bán dẫn cốt lõi sản xuất chip máy tính, điện thoại và tấm pin Mặt Trời.",
          "a": true
        }
      ],
      "exp": "Sản xuất xi măng và nung vôi là một trong những nguồn phát thải $\\ce{CO2}$ công nghiệp lớn nhất (từ cả đốt nhiên liệu lẫn phản ứng phân hủy $\\ce{CaCO3}$)."
    },
    {
      "id": "b34_tf04",
      "lessonId": "b34",
      "type": "tf",
      "lvl": "VD",
      "q": "Nung $200\\text{ g}$ đá vôi nguyên chất ($\\ce{CaCO3}, M = 100$) ở nhiệt độ cao trong một thời gian, thu được $134\\text{ g}$ chất rắn sau phản ứng:",
      "stmts": [
        {
          "t": "Số mol khí $\\ce{CO2}$ thoát ra là $1,5\\text{ mol}$ ($M_{\\ce{CO2}} = 44$).",
          "a": true
        },
        {
          "t": "Khối lượng chất rắn giảm đi đúng bằng khối lượng khí $\\ce{CO2}$ đã bay ra ($66\\text{ g}$).",
          "a": true
        },
        {
          "t": "Hiệu suất của quá trình nung vôi đạt $75\\%$.",
          "a": true
        },
        {
          "t": "Chất rắn sau phản ứng chỉ gồm duy nhất $\\ce{CaO}$ nguyên chất, không còn $\\ce{CaCO3}$ dư.",
          "a": false
        }
      ],
      "exp": "$n_{\\ce{CaCO3 bđ}} = 2\\text{ mol}$; $n_{\\ce{CO2}} = 66/44 = 1,5\\text{ mol} \\Rightarrow H = 1,5/2 = 75\\%$, vẫn còn $0,5\\text{ mol }\\ce{CaCO3}$ ($50\\text{ g}$) chưa phân hủy."
    },
    {
      "id": "b34_sa01",
      "lessonId": "b34",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của calcium carbonate ($\\ce{CaCO3}$, Ca = 40, C = 12, O = 16) bằng bao nhiêu g/mol?",
      "ans": "100",
      "exp": "$M = 40 + 12 + 16\\cdot 3 = 100\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b34_sa02",
      "lessonId": "b34",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong sản xuất xi măng, người ta nghiền mịn clanhke với khoảng bao nhiêu phần trăm (%) thạch cao để điều chỉnh tốc độ đông kết?",
      "ans": "5",
      "exp": "Trộn thêm khoảng 5% thạch cao.",
      "unit": "%"
    },
    {
      "id": "b34_sa03",
      "lessonId": "b34",
      "type": "sa",
      "lvl": "TH",
      "q": "Nung hoàn toàn $50\\text{ g}$ $\\ce{CaCO3}$ ($M = 100$) thu được bao nhiêu gam vôi sống ($\\ce{CaO}, M = 56$)?",
      "ans": "28",
      "exp": "$n_{\\ce{CaCO3}} = 0,5\\text{ mol} = n_{\\ce{CaO}} \\Rightarrow m_{\\ce{CaO}} = 0,5 \\cdot 56 = 28\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b34_sa04",
      "lessonId": "b34",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho $28\\text{ g}$ vôi sống ($\\ce{CaO}, M = 56$) tác dụng hoàn toàn với nước dư thu được bao nhiêu gam vôi tôi ($\\ce{Ca(OH)2}, M = 74$)?",
      "ans": "37",
      "exp": "$n_{\\ce{CaO}} = 0,5\\text{ mol} = n_{\\ce{Ca(OH)2}} \\Rightarrow m = 0,5 \\cdot 74 = 37\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b34_sa05",
      "lessonId": "b34",
      "type": "sa",
      "lvl": "VD",
      "q": "Nung hoàn toàn $10\\text{ g}$ $\\ce{CaCO3}$ ($M = 100$). Tính thể tích khí $\\ce{CO2}$ thu được ở đkc ($24,79\\text{ L/mol}$, làm tròn 2 chữ số thập phân, đơn vị L).",
      "ans": "2,48",
      "exp": "$n_{\\ce{CO2}} = 0,1\\text{ mol} \\Rightarrow V = 2,479 \\approx 2,48\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b34_sa06",
      "lessonId": "b34",
      "type": "sa",
      "lvl": "VD",
      "q": "Nung $100\\text{ tấn}$ đá vôi chứa $90\\%$ $\\ce{CaCO3}$ với hiệu suất $80\\%$. Tính khối lượng vôi sống ($\\ce{CaO}$) thu được (theo tấn).",
      "ans": "40,32",
      "exp": "$m_{\\ce{CaCO3}} = 90\\text{ tấn} \\Rightarrow m_{\\ce{CaO}} = 90 \\cdot \\frac{56}{100} \\cdot 0,8 = 40,32\\text{ tấn}$.",
      "unit": "tấn",
      "tol": 0.05
    },
    {
      "id": "b34_es01",
      "lessonId": "b34",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết phương trình hóa học của chuỗi chuyển hóa từ đá vôi $\\to$ vôi sống $\\to$ vôi tôi $\\to$ đá vôi (khi vữa vôi đông cứng ngoài không khí). Nêu 3 ứng dụng quan trọng của đá vôi.",
      "rubric": [
        {
          "step": "3 PTHH: (1) $\\ce{CaCO3 ->[t^\\circ] CaO + CO2 ^}$; (2) $\\ce{CaO + H2O -> Ca(OH)2}$; (3) $\\ce{Ca(OH)2 + CO2 -> CaCO3 v + H2O}$.",
          "pts": 0.6
        },
        {
          "step": "3 ứng dụng đá vôi: nung vôi (khử chua đất, xây dựng), sản xuất xi măng, sản xuất thủy tinh (hoặc làm đá xây dựng, phấn viết, bột độn).",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b34_es02",
      "lessonId": "b34",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Lập bảng (hoặc trình bày rõ) nguyên liệu chính và công đoạn cốt lõi của 3 ngành trong <strong>công nghiệp Silicate</strong>: Đồ gốm sứ, Thủy tinh và Xi măng.",
      "rubric": [
        {
          "step": "Đồ gốm sứ: Đất sét (kèm cát, thạch anh) $\\to$ tạo hình, phơi khô, nung nhiệt độ cao (có thể tráng men).",
          "pts": 0.35
        },
        {
          "step": "Thủy tinh: Cát trắng ($\\ce{SiO2}$) + đá vôi ($\\ce{CaCO3}$) + soda ($\\ce{Na2CO3}$) $\\to$ nấu chảy ~$1400^\\circ\\text{C}$ tạo hỗn hợp muối silicate rồi tạo hình, làm nguội chậm.",
          "pts": 0.35
        },
        {
          "step": "Xi măng: Đất sét + đá vôi (thêm ít quặng sắt) $\\to$ nung tạo clanhke $\\to$ nghiền mịn trộn thêm ~5% thạch cao.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b34_es03",
      "lessonId": "b34",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Giải thích vì sao mưa acid gây hư hại nghiêm trọng các công trình, tượng đá vôi ngoài trời (viết PTHH minh họa) và nêu vai trò đặc biệt của nguyên tố <strong>Silicon (Si)</strong> trong cuộc cách mạng công nghiệp 4.0.",
      "rubric": [
        {
          "step": "Mưa acid chứa $\\ce{H2SO4, HNO3}$ hòa tan $\\ce{CaCO3}$: $\\ce{CaCO3 + H2SO4 -> CaSO4 + CO2 ^ + H2O}$ (hoặc với $\\ce{HNO3}$), làm bào mòn, rỗ bề mặt công trình.",
          "pts": 0.5
        },
        {
          "step": "Vai trò Silicon: Silicon siêu tinh khiết là vật liệu bán dẫn nền tảng chế tạo vi mạch điện tử (chip CPU, điện thoại, AI) và tấm pin Mặt Trời sản xuất năng lượng xanh.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b34_es04",
      "lessonId": "b34",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Nung $500\\text{ kg}$ đá vôi chứa $85\\%$ $\\ce{CaCO3}$ (còn lại là tạp chất trơ không bị nhiệt phân) thu được $214,2\\text{ kg}$ vôi sống ($\\ce{CaO}$).<br/>a) Tính hiệu suất của quá trình nung vôi.<br/>b) Tính khối lượng khí $\\ce{CO2}$ đã phát thải ra môi trường trong mẻ nung trên.",
      "rubric": [
        {
          "step": "a) $m_{\\ce{CaCO3 bđ}} = 500 \\cdot 85\\% = 425\\text{ kg}$ ($4,25\\text{ kmol}$). Lí thuyết tạo $4,25 \\cdot 56 = 238\\text{ kg CaO}$.",
          "pts": 0.35
        },
        {
          "step": "Hiệu suất nung vôi: $H = \\frac{214,2}{238} \\cdot 100\\% = 90\\%$.",
          "pts": 0.35
        },
        {
          "step": "b) Số kmol $\\ce{CO2}$ thoát ra $= n_{\\ce{CaO}} = \\frac{214,2}{56} = 3,825\\text{ kmol} \\Rightarrow m_{\\ce{CO2}} = 3,825 \\cdot 44 = 168,3\\text{ kg}$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b35": [
    {
      "id": "b35_mc01",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tự nhiên, nguyên tố <strong>Carbon</strong> luân chuyển khép kín qua 4 quyển nào của Trái Đất?",
      "opts": [
        "Chỉ có mặt trong không khí khô",
        "Chỉ tồn tại cố định trong mỏ than đá",
        "Chỉ luân chuyển trong lòng đại dương",
        "Khí quyển, sinh quyển, thủy quyển và thạch quyển"
      ],
      "ans": 3,
      "exp": "Chu trình carbon diễn ra liên tục giữa khí quyển ($\\ce{CO2}$), sinh quyển (sinh vật), thủy quyển (nước biển) và thạch quyển (đá vôi, nhiên liệu hóa thạch).",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b35_mc02",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Quá trình tự nhiên nào sau đây đóng vai trò chính trong việc <strong>hấp thụ khí $\\ce{CO2}$</strong> từ khí quyển để chuyển hóa thành chất hữu cơ?",
      "opts": [
        "Quá trình phun trào núi lửa",
        "Quá trình đốt cháy than đá trong nhà máy nhiệt điện",
        "Quá trình hô hấp của động vật và con người",
        "Quá trình quang hợp của cây xanh và tảo biển"
      ],
      "ans": 3,
      "exp": "Quang hợp hấp thụ $\\ce{CO2}$ và giải phóng $\\ce{O2}$, đóng vai trò bể chứa carbon tự nhiên quan trọng nhất."
    },
    {
      "id": "b35_mc03",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Hai loại <strong>khí nhà kính</strong> chủ yếu gây nên sự ấm lên toàn cầu do hoạt động của con người hiện nay là:",
      "opts": [
        "Argon (Ar) và Neon (Ne)",
        "Oxygen ($\\ce{O2}$) và Nitrogen ($\\ce{N2}$)",
        "Hydrogen ($\\ce{H2}$) và Helium ($\\ce{He}$)",
        "Carbon dioxide ($\\ce{CO2}$) và Methane ($\\ce{CH4}$)"
      ],
      "ans": 3,
      "exp": "$\\ce{CO2}$ (từ đốt nhiên liệu hóa thạch, phá rừng) và $\\ce{CH4}$ (từ chăn nuôi, ruộng lúa ngập nước, rò rỉ khí đốt) là 2 khí nhà kính chính.",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b35_mc04",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Hoạt động nào sau đây của con người là nguyên nhân lớn nhất làm <strong>tăng vọt nồng độ khí $\\ce{CO2}$</strong> trong khí quyển suốt hai thế kỉ qua?",
      "opts": [
        "Trồng mới rừng phòng hộ ven biển",
        "Đi xe đạp và đi bộ hằng ngày",
        "Sử dụng điện gió và điện Mặt Trời",
        "Đốt nhiên liệu hóa thạch và chặt phá rừng"
      ],
      "ans": 3,
      "exp": "Đốt nhiên liệu hóa thạch giải phóng lượng carbon tích trữ hàng trăm triệu năm trong lòng đất ra khí quyển chỉ trong thời gian ngắn."
    },
    {
      "id": "b35_mc05",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Cơ chế vật lí của <strong>hiệu ứng nhà kính</strong> trong khí quyển Trái Đất diễn ra như thế nào?",
      "opts": [
        "Các khí nhà kính tự bốc cháy tỏa nhiệt trên tầng bình lưu",
        "Các khí nhà kính làm Trái Đất quay nhanh hơn quanh Mặt Trời",
        "Cho bức xạ Mặt Trời vào nhưng giữ lại bức xạ nhiệt",
        "Các khí nhà kính chặn hoàn toàn ánh sáng Mặt Trời không cho chiếu tới Trái Đất"
      ],
      "ans": 2,
      "exp": "Khí nhà kính hoạt động như mái kính giữ nhiệt, làm nhiệt độ trung bình bề mặt Trái Đất tăng lên."
    },
    {
      "id": "b35_mc06",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Hệ lụy trực tiếp và nghiêm trọng nào sau đây là hậu quả của <strong>sự ấm lên toàn cầu</strong>?",
      "opts": [
        "Nhiệt độ trung bình Trái Đất giảm xuống $-50^\\circ\\text{C}$",
        "Khí oxygen tăng lên chiếm 90% bầu khí quyển",
        "Tan băng cực, nước biển dâng và thời tiết cực đoan",
        "Mực nước biển hạ thấp đi 100 mét"
      ],
      "ans": 2,
      "exp": "Ấm lên toàn cầu làm tan băng cực, dâng mực nước biển (đe dọa nặng đồng bằng sông Cửu Long) và gây thời tiết cực đoan."
    },
    {
      "id": "b35_mc07",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Giải pháp vĩ mô nào sau đây trực tiếp giúp <strong>tăng bể hấp thụ $\\ce{CO2}$</strong> tự nhiên trên Trái Đất?",
      "opts": [
        "Đốt rơm rạ sau mỗi vụ thu hoạch ngoài đồng ruộng",
        "Xây thêm nhiều nhà máy nhiệt điện than",
        "Bảo vệ rừng, trồng rừng đầu nguồn và ngập mặn",
        "Tăng cường khai thác dầu mỏ ngoài khơi"
      ],
      "ans": 2,
      "exp": "Cây rừng quang hợp hấp thụ và lưu giữ lâu dài lượng lớn carbon trong sinh khối gỗ và đất rừng."
    },
    {
      "id": "b35_mc08",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Khí nhà kính <strong>methane ($\\ce{CH4}$)</strong> phát sinh nhiều từ hoạt động nông nghiệp nào sau đây?",
      "opts": [
        "Gặt lúa bằng máy",
        "Phơi thóc ngoài nắng",
        "Chăn nuôi gia súc và ruộng lúa ngập nước",
        "Tưới cây bằng nước sạch"
      ],
      "ans": 2,
      "exp": "Vi sinh vật kị khí trong dạ dày động vật nhai lại và trong bùn ruộng ngập nước sinh ra lượng lớn khí $\\ce{CH4}$."
    },
    {
      "id": "b35_mc09",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhận định nào sau đây là <strong>chính xác về mặt khoa học</strong> khi nói về bản chất của <strong>hiệu ứng nhà kính</strong>?",
      "opts": [
        "Tự nhiên là có ích; chỉ tăng quá mức mới gây hại",
        "Chỉ có duy nhất khí $\\ce{O2}$ gây hiệu ứng nhà kính",
        "Hiệu ứng nhà kính chỉ xảy ra bên trong các nhà kính trồng hoa ở Đà Lạt",
        "Hiệu ứng nhà kính luôn hoàn toàn có hại, nếu không có nó Trái Đất sẽ ấm áp hơn"
      ],
      "ans": 0,
      "exp": "Bẫy nhận thức: Không có hiệu ứng nhà kính tự nhiên, nhiệt độ trung bình Trái Đất sẽ xuống khoảng $-18^\\circ\\text{C}$ (băng giá, khó duy trì sự sống)."
    },
    {
      "id": "b35_mc10",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao việc đốt rơm rạ, đốt rác bừa bãi và chặt phá rừng lại tạo ra <strong>'tác động kép'</strong> làm tăng nhanh nồng độ $\\ce{CO2}$ trong khí quyển?",
      "opts": [
        "Vì đốt rác giúp tái chế toàn bộ carbon thành kim cương",
        "Vì chặt rừng làm giảm nhiệt độ mặt đất",
        "Vì tro rơm rạ tạo ra khí oxygen",
        "Vừa thải thêm $\\ce{CO2}$ vừa mất cây xanh hấp thụ $\\ce{CO2}$"
      ],
      "ans": 3,
      "exp": "Phá rừng và đốt sinh khối vừa tăng nguồn phát thải vừa phá hủy bể hấp thụ tự nhiên."
    },
    {
      "id": "b35_mc11",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "TH",
      "q": "Quá trình hòa tan quá mức khí $\\ce{CO2}$ từ khí quyển vào nước đại dương ($\\ce{CO2 + H2O <=> H2CO3}$) gây ra hiện tượng môi trường biển nguy hại nào?",
      "opts": [
        "Giúp rạn san hô phát triển nhanh gấp 10 lần",
        "Làm đóng băng toàn bộ biển nhiệt đới",
        "Acid hóa đại dương, phá hủy san hô và vỏ đá vôi",
        "Làm nước biển trở thành nước ngọt uống được"
      ],
      "ans": 2,
      "exp": "Độ pH nước biển giảm khiến ion $\\ce{H+}$ hòa tan vỏ $\\ce{CaCO3}$ của san hô, sò ốc và sinh vật phù du."
    },
    {
      "id": "b35_mc12",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "TH",
      "q": "Mục tiêu <strong>'Phát thải ròng bằng 0' (Net Zero vào năm 2050)</strong> mà Việt Nam và nhiều quốc gia cam kết tại COP26 có nghĩa là gì?",
      "opts": [
        "Cấm hoàn toàn con người không được thở ra khí $\\ce{CO2}$",
        "Cân bằng giữa lượng khí nhà kính thải ra và hấp thụ",
        "Phá bỏ hết tất cả các nhà máy sản xuất thực phẩm",
        "Tắt toàn bộ mạng lưới điện quốc gia vào năm 2050"
      ],
      "ans": 1,
      "exp": "Net Zero là cắt giảm tối đa phát thải (năng lượng sạch, xe điện) và bù đắp phần phát thải còn lại bằng trồng rừng, công nghệ thu giữ carbon."
    },
    {
      "id": "b35_mc13",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "TH",
      "q": "Hành động thiết thực nào sau đây của học sinh góp phần trực tiếp giảm <strong>'dấu chân carbon'</strong> (lượng $\\ce{CO2}$ phát thải gián tiếp) mỗi ngày?",
      "opts": [
        "Bật tất cả đèn và điều hòa trong nhà cả ngày cho mát",
        "Mỗi ngày mua nhiều chai nước nhựa và túi nylon mới rồi vứt đi",
        "Đốt rác thải sinh hoạt ngay trong sân trường",
        "Đi xe đạp, tiết kiệm điện nước và giảm rác nhựa"
      ],
      "ans": 3,
      "exp": "Tiết kiệm điện, giao thông xanh và giảm lãng phí giúp trực tiếp giảm lượng nhiên liệu hóa thạch phải đốt."
    },
    {
      "id": "b35_mc14",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "VD",
      "q": "Một cây xanh trưởng thành hấp thụ trung bình khoảng $22\\text{ kg}$ khí $\\ce{CO2}$ mỗi năm. Nếu một trường học trồng và chăm sóc tốt $150\\text{ cây xanh}$ thì trong $10\\text{ năm}$, vườn cây của trường hấp thụ được bao nhiêu tấn khí $\\ce{CO2}$?",
      "opts": [
        "$3,3\\text{ tấn}$",
        "$330\\text{ tấn}$",
        "$22\\text{ tấn}$",
        "$33\\text{ tấn}$"
      ],
      "ans": 3,
      "exp": "$m_{\\ce{CO2}} = 150 \\cdot 22 \\cdot 10 = 33\\,000\\text{ kg} = 33\\text{ tấn}$."
    },
    {
      "id": "b35_mc15",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "VD",
      "q": "Một người đi làm cách nhà $10\\text{ km}$ (cả đi và về là $20\\text{ km/ngày}$, $25\\text{ ngày/tháng}$). Nếu đi xe máy xăng phát thải $70\\text{ g }\\ce{CO2}/\\text{km}$, chuyển sang đi xe đạp hoặc xe buýt điện sẽ giúp giảm phát thải bao nhiêu kg $\\ce{CO2}$ mỗi tháng?",
      "opts": [
        "$3,5\\text{ kg}$",
        "$70\\text{ kg}$",
        "$35\\text{ kg}$",
        "$17,5\\text{ kg}$"
      ],
      "ans": 2,
      "exp": "Tổng quãng đường tháng $= 20 \\cdot 25 = 500\\text{ km} \\Rightarrow m_{\\ce{CO2}} = 500 \\cdot 0,07 = 35\\text{ kg}$."
    },
    {
      "id": "b35_mc16",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $12\\text{ tấn}$ than đá chứa $90\\%$ carbon nguyên chất (C = 12, $\\ce{CO2} = 44$). Lượng khí $\\ce{CO2}$ thải ra khí quyển là bao nhiêu tấn?",
      "opts": [
        "$10,8\\text{ tấn}$",
        "$39,6\\text{ tấn}$",
        "$44,0\\text{ tấn}$",
        "$29,7\\text{ tấn}$"
      ],
      "ans": 1,
      "exp": "$m_{\\ce{C}} = 12 \\cdot 90\\% = 10,8\\text{ tấn} \\Rightarrow m_{\\ce{CO2}} = 10,8 \\cdot \\frac{44}{12} = 39,6\\text{ tấn}$."
    },
    {
      "id": "b35_mc17",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong chu trình Carbon tự nhiên, quá trình nào sau đây ở động vật và con người trực tiếp giải phóng khí $\\ce{CO2}$ trở lại khí quyển?",
      "opts": [
        "Quá trình đóng băng nước biển",
        "Quá trình lắng đọng đá vôi",
        "Quá trình hô hấp tế bào",
        "Quá trình quang hợp"
      ],
      "ans": 2,
      "exp": "Hô hấp oxi hóa chất hữu cơ lấy năng lượng và thải khí $\\ce{CO2}$ ra khí quyển."
    },
    {
      "id": "b35_mc18",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "NB",
      "q": "Biện pháp nào sau đây giúp hạn chế phát thải khí $\\ce{CO2}$ trong lĩnh vực <strong>giao thông vận tải</strong>?",
      "opts": [
        "Để động cơ xe máy nổ máy liên tục khi dừng chờ đèn đỏ dài",
        "Tăng số lượng xe tải cũ chạy dầu diesel",
        "Dùng xe buýt điện, tàu điện và đi bộ, xe đạp",
        "Cấm toàn bộ xe đạp trên đường phố"
      ],
      "ans": 2,
      "exp": "Giao thông công cộng xanh và phương tiện điện giúp cắt giảm trực tiếp lượng xăng dầu đốt cháy."
    },
    {
      "id": "b35_mc19",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao việc trồng và bảo vệ <strong>rừng ngập mặn ven biển</strong> có ý nghĩa kép rất lớn trong ứng phó biến đổi khí hậu?",
      "opts": [
        "Vừa hấp thụ $\\ce{CO2}$ vừa chắn sóng chống xói lở",
        "Làm tăng lượng phát thải khí $\\ce{CH4}$",
        "Chỉ dùng để lấy củi đốt hằng ngày",
        "Làm tăng độ mặn của nước ngọt trong đồng ruộng"
      ],
      "ans": 0,
      "exp": "Rừng ngập mặn là bể chứa carbon xanh cực mạnh đồng thời là lá chắn tự nhiên bảo vệ đê biển và cộng đồng ven biển."
    },
    {
      "id": "b35_mc20",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhận xét nào sau đây giải thích đúng nguyên nhân khiến nồng độ khí $\\ce{CO2}$ trong khí quyển tăng vọt kể từ cuộc cách mạng công nghiệp đến nay?",
      "opts": [
        "Tốc độ phát thải $\\ce{CO2}$ vượt xa khả năng hấp thụ",
        "Đại dương bốc hơi hết toàn bộ nước",
        "Cây xanh trên Trái Đất ngừng hoàn toàn quá trình quang hợp",
        "Con người đốt cháy khí nitrogen trong không khí"
      ],
      "ans": 0,
      "exp": "Mất cân bằng giữa phát thải (tăng mạnh) và hấp thụ (giảm do phá rừng) làm $\\ce{CO2}$ tích tụ nhanh trong khí quyển."
    },
    {
      "id": "b35_mc21",
      "lessonId": "b35",
      "type": "mc",
      "lvl": "VD",
      "q": "Một bóng đèn LED tiết kiệm điện giúp một gia đình giảm tiêu thụ $20\\text{ kWh}$ điện mỗi tháng. Biết sản xuất $1\\text{ kWh}$ điện lưới phát thải trung bình $0,7\\text{ kg }\\ce{CO2}$. Trong $1\\text{ năm}$ ($12\\text{ tháng}$), việc thay bóng đèn này giúp giảm phát thải bao nhiêu kg $\\ce{CO2}$?",
      "opts": [
        "$240\\text{ kg}$",
        "$168\\text{ kg}$",
        "$84\\text{ kg}$",
        "$14\\text{ kg}$"
      ],
      "ans": 1,
      "exp": "Điện tiết kiệm 1 năm $= 20 \\cdot 12 = 240\\text{ kWh} \\Rightarrow m_{\\ce{CO2}} = 240 \\cdot 0,7 = 168\\text{ kg}$."
    },
    {
      "id": "b35_tf01",
      "lessonId": "b35",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ Chu trình Carbon và Hiệu ứng nhà kính:",
      "stmts": [
        {
          "t": "Khí quyển Trái Đất càng nhiều $\\ce{CO2}$ thì nhiệt độ Trái Đất càng lạnh đi.",
          "a": false
        },
        {
          "t": "Hô hấp sinh vật, núi lửa, cháy rừng và đốt nhiên liệu hóa thạch đều giải phóng khí $\\ce{CO2}$ vào khí quyển.",
          "a": true
        },
        {
          "t": "Khí $\\ce{CO2}$ và $\\ce{CH4}$ là hai khí nhà kính quan trọng gây ấm lên toàn cầu khi tăng quá mức.",
          "a": true
        },
        {
          "t": "Quang hợp của thực vật xanh và tảo biển là quá trình tự nhiên chủ yếu hấp thụ khí $\\ce{CO2}$ từ khí quyển.",
          "a": true
        }
      ],
      "exp": "Nồng độ $\\ce{CO2}$ càng cao thì hiệu ứng nhà kính càng mạnh, làm nhiệt độ trung bình Trái Đất tăng lên.",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b35_tf02",
      "lessonId": "b35",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét tác động của biến đổi khí hậu và nước biển dâng đối với Việt Nam:",
      "stmts": [
        {
          "t": "Việt Nam là một trong những quốc gia chịu ảnh hưởng nặng nề nhất của biến đổi khí hậu và nước biển dâng.",
          "a": true
        },
        {
          "t": "Nước biển dâng gây xâm nhập mặn sâu vào vùng Đồng bằng sông Cửu Long, ảnh hưởng trực tiếp đến trồng lúa và nguồn nước ngọt.",
          "a": true
        },
        {
          "t": "Biến đổi khí hậu làm gia tăng tần suất bão mạnh, mưa lớn cực đoan gây lũ lụt, sạt lở đất ở miền Trung và miền núi phía Bắc.",
          "a": true
        },
        {
          "t": "Sự ấm lên toàn cầu chỉ ảnh hưởng đến vùng Bắc Cực, hoàn toàn không tác động gì tới khí hậu Việt Nam.",
          "a": false
        }
      ],
      "exp": "Việt Nam có đường bờ biển dài và các đồng bằng thấp nên chịu tác động trực tiếp, rất nặng nề từ nước biển dâng và bão cực đoan."
    },
    {
      "id": "b35_tf03",
      "lessonId": "b35",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét 4 giải pháp ứng phó với sự ấm lên toàn cầu và giảm phát thải khí nhà kính:",
      "stmts": [
        {
          "t": "Bảo vệ rừng đầu nguồn, trồng rừng ngập mặn ven biển để vừa hấp thụ carbon vừa chắn sóng chống xói lở.",
          "a": true
        },
        {
          "t": "Phát triển giao thông công cộng xanh (xe buýt điện, tàu điện) và phương tiện cá nhân chạy điện.",
          "a": true
        },
        {
          "t": "Tăng cường khai thác đốt than đá và dầu mỏ để giữ ấm cho Trái Đất.",
          "a": false
        },
        {
          "t": "Chuyển dịch từ nhiệt điện than sang năng lượng tái tạo (điện gió, điện Mặt Trời, thủy điện).",
          "a": true
        }
      ],
      "exp": "Cần cắt giảm dần nhiên liệu hóa thạch để khống chế mức tăng nhiệt độ toàn cầu."
    },
    {
      "id": "b35_tf04",
      "lessonId": "b35",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét vai trò của đại dương trong chu trình carbon toàn cầu:",
      "stmts": [
        {
          "t": "Nước biển ấm lên làm tăng khả năng hòa tan khí $\\ce{CO2}$ vào đại dương.",
          "a": false
        },
        {
          "t": "Đại dương là một bể hấp thụ carbon khổng lồ nhờ hòa tan $\\ce{CO2}$ và quá trình quang hợp của thực vật phù du, tảo biển.",
          "a": true
        },
        {
          "t": "Khi nước biển hấp thụ quá nhiều $\\ce{CO2}$ dư thừa từ khí quyển sẽ gây ra hiện tượng acid hóa đại dương.",
          "a": true
        },
        {
          "t": "Một phần carbon trong biển được sinh vật sử dụng tạo vỏ đá vôi ($\\ce{CaCO3}$) lắng đọng lâu dài thành đá trầm tích.",
          "a": true
        }
      ],
      "exp": "Theo tính chất vật lí của chất khí, nhiệt độ nước tăng làm GIẢM độ tan của khí $\\ce{CO2}$ trong nước biển."
    },
    {
      "id": "b35_sa01",
      "lessonId": "b35",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong chu trình carbon, nguyên tố Carbon luân chuyển qua mấy quyển chính của Trái Đất (khí quyển, sinh quyển, thủy quyển, thạch quyển)?",
      "ans": "4",
      "exp": "Gồm 4 quyển: khí quyển, sinh quyển, thủy quyển và thạch quyển.",
      "unit": "quyển"
    },
    {
      "id": "b35_sa02",
      "lessonId": "b35",
      "type": "sa",
      "lvl": "TH",
      "q": "Đốt cháy hoàn toàn $12\\text{ g}$ carbon nguyên chất (C = 12) tạo ra bao nhiêu gam khí nhà kính $\\ce{CO2}$ ($M = 44$)?",
      "ans": "44",
      "exp": "$n_{\\ce{C}} = 1\\text{ mol} = n_{\\ce{CO2}} \\Rightarrow m_{\\ce{CO2}} = 44\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b35_sa03",
      "lessonId": "b35",
      "type": "sa",
      "lvl": "TH",
      "q": "Đốt cháy hoàn toàn $1\\text{ tấn}$ carbon nguyên chất thải ra khoảng bao nhiêu tấn khí $\\ce{CO2}$ (làm tròn 2 chữ số thập phân)?",
      "ans": "3,67",
      "exp": "$m_{\\ce{CO2}} = 1 \\cdot \\frac{44}{12} \\approx 3,67\\text{ tấn}$.",
      "unit": "tấn",
      "tol": 0.02
    },
    {
      "id": "b35_sa04",
      "lessonId": "b35",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong danh sách 5 khí: $\\ce{CO2, O2, CH4, N2, He}$ — có bao nhiêu chất thuộc nhóm <strong>khí nhà kính chính</strong> được học trong bài?",
      "ans": "2",
      "exp": "Gồm 2 khí nhà kính chính là $\\ce{CO2}$ và $\\ce{CH4}$.",
      "unit": "khí"
    },
    {
      "id": "b35_sa05",
      "lessonId": "b35",
      "type": "sa",
      "lvl": "VD",
      "q": "Biết trung bình $1\\text{ ha}$ rừng trồng hấp thụ được $10\\text{ tấn }\\ce{CO2}$ mỗi năm. Để hấp thụ hết lượng phát thải $250\\text{ tấn }\\ce{CO2}$ mỗi năm của một nhà máy nhỏ, cần trồng tối thiểu bao nhiêu ha rừng?",
      "ans": "25",
      "exp": "$250 / 10 = 25\\text{ ha}$.",
      "unit": "ha"
    },
    {
      "id": "b35_sa06",
      "lessonId": "b35",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $16\\text{ kg}$ khí methane ($\\ce{CH4}, M = 16$) thải ra bao nhiêu kg khí $\\ce{CO2}$ ($M = 44$)?",
      "ans": "44",
      "exp": "$n_{\\ce{CH4}} = 1\\text{ kmol} = n_{\\ce{CO2}} \\Rightarrow m_{\\ce{CO2}} = 44\\text{ kg}$.",
      "unit": "kg"
    },
    {
      "id": "b35_es01",
      "lessonId": "b35",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Mô tả ngắn gọn <strong>chu trình Carbon</strong> trong tự nhiên: nêu rõ các quá trình chính giải phóng $\\ce{CO2}$ vào khí quyển và các quá trình chính hấp thụ $\\ce{CO2}$ khỏi khí quyển.",
      "rubric": [
        {
          "step": "Các quá trình giải phóng $\\ce{CO2}$: Hô hấp sinh vật, phân hủy xác hữu cơ, cháy rừng, núi lửa và đặc biệt là đốt nhiên liệu hóa thạch (than, dầu, gas).",
          "pts": 0.5
        },
        {
          "step": "Các quá trình hấp thụ $\\ce{CO2}$: Quang hợp của cây xanh/tảo biển (chuyển thành chất hữu cơ) và sự hòa tan một phần $\\ce{CO2}$ vào đại dương tạo trầm tích carbonate.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b35_es02",
      "lessonId": "b35",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích cơ chế gây nên <strong>hiệu ứng nhà kính</strong> và nêu 4 hệ lụy nghiêm trọng của sự ấm lên toàn cầu đối với tự nhiên và đời sống con người.",
      "rubric": [
        {
          "step": "Cơ chế: Khí nhà kính ($\\ce{CO2, CH4}$...) cho bức xạ Mặt Trời đi xuống Trái Đất nhưng hấp thụ và giữ lại bức xạ nhiệt tỏa ngược từ mặt đất làm khí quyển nóng lên.",
          "pts": 0.4
        },
        {
          "step": "4 hệ lụy: (1) Tan băng hai cực làm nước biển dâng (ngập vùng ven biển, xâm nhập mặn); (2) Nắng nóng cực đoan, hạn hán cháy rừng; (3) Bão lũ, thời tiết dị thường gia tăng; (4) Acid hóa đại dương và suy giảm đa dạng sinh học.",
          "pts": 0.6
        }
      ]
    },
    {
      "id": "b35_es03",
      "lessonId": "b35",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Phân biệt <em>hiệu ứng nhà kính tự nhiên</em> với <em>sự gia tăng hiệu ứng nhà kính do con người</em>. Đề xuất 4 giải pháp quan trọng (2 giải pháp cấp quốc gia và 2 hành động của học sinh) để giảm phát thải khí nhà kính.",
      "rubric": [
        {
          "step": "Phân biệt: Hiệu ứng nhà kính tự nhiên ở mức vừa phải có ích (giữ Trái Đất đủ ấm cho sự sống); sự gia tăng quá mức khí nhà kính do đốt nhiên liệu hóa thạch và phá rừng mới gây biến đổi khí hậu cực đoan.",
          "pts": 0.4
        },
        {
          "step": "2 giải pháp quốc gia: Phát triển năng lượng tái tạo (gió, Mặt Trời) thay nhiệt điện than; bảo vệ và trồng mới rừng, phát triển giao thông điện.",
          "pts": 0.3
        },
        {
          "step": "2 hành động học sinh: Tiết kiệm điện nước hằng ngày; đi xe đạp/đi bộ/phương tiện công cộng, hạn chế rác thải nhựa và tích cực trồng cây xanh.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b35_es04",
      "lessonId": "b35",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một hộ gia đình sử dụng $300\\text{ kWh}$ điện lưới mỗi tháng (biết trung bình phát $1\\text{ kWh}$ điện lưới hỗn hợp phát thải $0,7\\text{ kg }\\ce{CO2}$). Gia đình quyết định áp dụng các biện pháp tiết kiệm điện và lắp điện Mặt Trời áp mái nên giảm được $40\\%$ lượng điện mua từ lưới.<br/>a) Tính lượng khí $\\ce{CO2}$ gia đình giảm phát thải được trong 1 năm (12 tháng).<br/>b) Lượng $\\ce{CO2}$ cắt giảm được trong 1 năm đó tương đương khả năng hấp thụ của bao nhiêu cây xanh trưởng thành (biết 1 cây hấp thụ $21\\text{ kg }\\ce{CO2}$/năm)?",
      "rubric": [
        {
          "step": "a) Điện lưới giảm được mỗi tháng: $300 \\cdot 40\\% = 120\\text{ kWh/tháng} \\Rightarrow 1\\text{ năm giảm } 120 \\cdot 12 = 1440\\text{ kWh}$.",
          "pts": 0.35
        },
        {
          "step": "Lượng $\\ce{CO2}$ cắt giảm trong 1 năm: $1440 \\cdot 0,7 = 1008\\text{ kg }\\ce{CO2}$.",
          "pts": 0.35
        },
        {
          "step": "b) Tương đương số cây xanh: $\\frac{1008}{21} = 48$ cây xanh trưởng thành.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b36": [
    {
      "id": "b36_mc01",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Di truyền</strong> là hiện tượng sinh học nào sau đây?",
      "opts": [
        "Con sinh ra có những đặc điểm khác với bố mẹ",
        "Sự trao đổi khí giữa cơ thể và môi trường",
        "Sinh vật lớn lên về kích thước qua thời gian",
        "Truyền đạt tính trạng bố mẹ cho đời con cháu"
      ],
      "ans": 3,
      "exp": "Di truyền là sự truyền đạt các tính trạng từ thế hệ trước (bố mẹ, tổ tiên) sang thế hệ sau (con cháu)."
    },
    {
      "id": "b36_mc02",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Biến dị</strong> là hiện tượng nào sau đây?",
      "opts": [
        "Sự sinh trưởng chiều cao của cây xanh",
        "Quá trình cây quang hợp tạo tinh bột",
        "Con sinh ra giống hệt bố mẹ về mọi đặc điểm",
        "Con sinh ra có những đặc điểm khác nhau và khác với bố mẹ"
      ],
      "ans": 3,
      "exp": "Biến dị là sự sai khác về tính trạng giữa con cái với bố mẹ và giữa các cá thể con với nhau."
    },
    {
      "id": "b36_mc03",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong di truyền học hiện đại, yếu tố nào được coi là <strong>trung tâm của di truyền học</strong> (quy định các tính trạng của cơ thể sinh vật)?",
      "opts": [
        "Gene",
        "Màng tế bào",
        "Ánh sáng Mặt Trời",
        "Nước trong tế bào chất"
      ],
      "ans": 0,
      "exp": "Gene là trung tâm của di truyền học, lưu giữ và truyền đạt thông tin quy định các tính trạng."
    },
    {
      "id": "b36_mc04",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhà khoa học nào được mệnh danh là <strong>'cha đẻ của Di truyền học'</strong> với các thí nghiệm kinh điển trên cây đậu Hà Lan?",
      "opts": [
        "Charles Darwin",
        "Jean-Baptiste Lamarck",
        "Michael Faraday",
        "Gregor Mendel"
      ],
      "ans": 3,
      "exp": "Gregor Mendel (1822–1884) là người đặt nền móng cho Di truyền học hiện đại với phương pháp phân tích các thế hệ lai."
    },
    {
      "id": "b36_mc05",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Đối tượng thí nghiệm chính mà Mendel lựa chọn để nghiên cứu các quy luật di truyền là loài sinh vật nào?",
      "opts": [
        "Cây đậu Hà Lan",
        "Ruồi giấm",
        "Chuột bạch",
        "Cây lúa nước"
      ],
      "ans": 0,
      "exp": "Đậu Hà Lan tự thụ phấn nghiêm ngặt, dễ lai nhân tạo, thời gian sinh trưởng ngắn và có nhiều cặp tính trạng tương phản rõ rệt."
    },
    {
      "id": "b36_mc06",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Hai trạng thái biểu hiện trái ngược nhau của cùng một loại tính trạng (ví dụ: hoa tím và hoa trắng, hạt vàng và hạt xanh) được gọi là gì?",
      "opts": [
        "Cặp tính trạng tương phản",
        "Biến dị tổ hợp",
        "Kiểu gene đồng hợp",
        "Đột biến số lượng"
      ],
      "ans": 0,
      "exp": "Cặp tính trạng tương phản là hai trạng thái biểu hiện trái ngược nhau rõ rệt của cùng một tính trạng."
    },
    {
      "id": "b36_mc07",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong kí hiệu sơ đồ lai của Mendel, các chữ cái <strong>$P, G, F_1$</strong> lần lượt biểu thị cho:",
      "opts": [
        "Thế hệ con thứ nhất, Giao tử và Cặp bố mẹ",
        "Kiểu gene, Kiểu hình và Phép lai",
        "Tính trạng trội, Tính trạng lặn và Giao tử",
        "Cặp bố mẹ xuất phát, Giao tử và Thế hệ con thứ nhất"
      ],
      "ans": 3,
      "exp": "Kí hiệu chuẩn: $P$ (bố mẹ xuất phát), $\\times$ (phép lai), $G$ (giao tử), $F_1, F_2$ (thế hệ con thứ 1, 2).",
      "svg": "bio_mendel_mono"
    },
    {
      "id": "b36_mc08",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Các trạng thái khác nhau của cùng một gene (ví dụ $A$ quy định hoa tím, $a$ quy định hoa trắng) được gọi là gì?",
      "opts": [
        "Nhiễm sắc thể",
        "Allele (alen)",
        "Ribosome",
        "Kiểu hình"
      ],
      "ans": 1,
      "exp": "Allele là các trạng thái/dạng khác nhau của cùng một gene nằm tại một vị trí xác định trên NST."
    },
    {
      "id": "b36_mc09",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "TH",
      "q": "Điểm sáng tạo độc đáo nhất trong <strong>phương pháp nghiên cứu của Mendel</strong> so với các nhà khoa học cùng thời là gì?",
      "opts": [
        "Tạo dòng thuần, lai từng cặp và dùng toán thống kê",
        "Lai ngẫu nhiên tất cả các loài cây rừng với nhau mà không đếm số lượng",
        "Sử dụng kính hiển vi điện tử để quan sát trực tiếp phân tử DNA",
        "Chỉ quan sát thế hệ $F_1$ mà không theo dõi thế hệ $F_2, F_3$"
      ],
      "ans": 0,
      "exp": "Phương pháp phân tích các thế hệ lai kết hợp thống kê toán học giúp Mendel phát hiện chính xác các quy luật di truyền."
    },
    {
      "id": "b36_mc10",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "TH",
      "q": "Phân biệt <strong>kiểu gene</strong> và <strong>kiểu hình</strong>: nhận xét nào sau đây là đúng?",
      "opts": [
        "Hai cá thể có cùng kiểu hình (VD: đều hoa tím) thì luôn có kiểu gene giống hệt nhau",
        "Kiểu gene là tổ hợp gene; kiểu hình là tính trạng ngoài",
        "Kiểu gene nhìn thấy trực tiếp bằng mắt thường, kiểu hình không nhìn thấy",
        "Kiểu gene chỉ có ở động vật, không có ở thực vật"
      ],
      "ans": 1,
      "exp": "Hoa tím có thể mang kiểu gene $AA$ (đồng hợp trội) hoặc $Aa$ (dị hợp) $\\Rightarrow$ cùng kiểu hình nhưng có thể khác kiểu gene."
    },
    {
      "id": "b36_mc11",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "TH",
      "q": "Cơ thể mang kiểu gene nào sau đây được gọi là <strong>dòng thuần chủng (đồng hợp)</strong>?",
      "opts": [
        "$AA$ hoặc $aa$",
        "$AaBb$",
        "$AABb$",
        "$Aa$ (cặp allele khác nhau)"
      ],
      "ans": 0,
      "exp": "Cơ thể đồng hợp ($AA$ đồng hợp trội, $aa$ đồng hợp lặn) khi tự thụ phấn qua nhiều thế hệ không bị phân tính (dòng thuần chủng)."
    },
    {
      "id": "b36_mc12",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "TH",
      "q": "Mối quan hệ giữa hai hiện tượng <strong>di truyền</strong> và <strong>biến dị</strong> trong sinh giới là gì?",
      "opts": [
        "Chỉ có di truyền xảy ra ở thực vật, chỉ có biến dị xảy ra ở động vật",
        "Hai hiện tượng hoàn toàn đối lập nhau và không bao giờ cùng xảy ra ở một sinh vật",
        "Di truyền và biến dị không liên quan đến sinh sản",
        "Hai hiện tượng song song gắn liền với sinh sản"
      ],
      "ans": 3,
      "exp": "Trong cùng một quá trình sinh sản, con vừa mang đặc điểm giống bố mẹ (di truyền) vừa có nét khác bố mẹ (biến dị)."
    },
    {
      "id": "b36_mc13",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao Mendel lại chọn <strong>cây đậu Hà Lan</strong> làm đối tượng thí nghiệm mà không chọn cây gỗ lâu năm (như cây mít, cây xoài)?",
      "opts": [
        "Tự thụ phấn nghiêm ngặt, vòng đời ngắn, tính trạng rõ",
        "Vì đậu Hà Lan không cần nước để sống",
        "Vì cây gỗ lâu năm không có quá trình di truyền",
        "Vì đậu Hà Lan là loài duy nhất có gene"
      ],
      "ans": 0,
      "exp": "Vòng đời ngắn, tự thụ phấn kín trong hoa giúp kiểm soát phép lai chính xác và thu số liệu lớn trong thời gian ngắn."
    },
    {
      "id": "b36_mc14",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở đậu Hà Lan, allele $A$ quy định hoa tím trội hoàn toàn so với allele $a$ quy định hoa trắng. Xét 3 cây đậu có kiểu gene lần lượt là $AA$, $Aa$, $aa$. Nhận xét nào sau đây đúng?",
      "opts": [
        "Có 3 kiểu gene nhưng chỉ biểu hiện ra 2 loại kiểu hình",
        "Cây có kiểu gene $Aa$ biểu hiện kiểu hình hoa trắng",
        "Có 3 kiểu gene và biểu hiện ra 3 loại kiểu hình khác nhau",
        "Chỉ có duy nhất 1 cơ thể thuần chủng là $AA$"
      ],
      "ans": 0,
      "exp": "$AA$ và $Aa$ đều biểu hiện hoa tím (trội hoàn toàn); $aa$ biểu hiện hoa trắng. Có 2 cơ thể thuần chủng là $AA$ và $aa$."
    },
    {
      "id": "b36_mc15",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "VD",
      "q": "Để tạo ra một <strong>dòng thuần chủng</strong> về tính trạng màu hoa ở cây đậu Hà Lan, Mendel đã tiến hành thao tác nào?",
      "opts": [
        "Ngâm hạt đậu trong nước sôi $100^\\circ\\text{C}$",
        "Cho giao phấn ngẫu nhiên cây hoa tím với cây hoa trắng",
        "Chiếu tia X vào hạt đậu để tạo đột biến",
        "Tự thụ phấn nhiều thế hệ đến khi không phân tính"
      ],
      "ans": 3,
      "exp": "Tự thụ phấn qua nhiều thế hệ làm giảm dần tỉ lệ dị hợp $Aa$ (sau $n$ thế hệ còn $1/2^n$) và tăng tỉ lệ đồng hợp tạo dòng thuần."
    },
    {
      "id": "b36_mc16",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "VD",
      "q": "Khi thực hiện phép lai nhân tạo giữa cây đậu Hà Lan hoa tím làm mẹ và cây hoa trắng làm bố, để tránh cây hoa tím tự thụ phấn thì Mendel phải thực hiện thao tác kĩ thuật bắt buộc nào trước khi thụ phấn?",
      "opts": [
        "Nhổ bỏ cây hoa trắng ngay trước khi ra hoa",
        "Cắt bỏ toàn bộ rễ của cây hoa tím",
        "Cắt nhị hoa tím từ lúc nụ rồi bao túi cách li",
        "Tưới nước muối vào hoa trắng"
      ],
      "ans": 2,
      "exp": "Khử đực (cắt nhị từ lúc hoa chưa nở) giúp đảm bảo hạt phấn tự thân không rơi lên nhụy, kiểm soát chính xác bố mẹ phép lai."
    },
    {
      "id": "b36_mc17",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong các kí hiệu di truyền của Mendel, dấu nhân ($\\times$) đặt giữa hai cá thể bố mẹ biểu thị cho điều gì?",
      "opts": [
        "Phép nhân số lượng hạt đậu",
        "Quá trình nguyên phân",
        "Sự đột biến nhiễm sắc thể",
        "Phép lai giữa hai cá thể"
      ],
      "ans": 3,
      "exp": "Dấu $\\times$ biểu thị phép lai giữa cơ thể bố và cơ thể mẹ."
    },
    {
      "id": "b36_mc18",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "NB",
      "q": "Tính trạng nào sau đây ở cây đậu Hà Lan <strong>là một cặp tính trạng tương phản</strong>?",
      "opts": [
        "Thân cao và quả lục",
        "Hoa tím và hạt vàng",
        "Hạt vàng và vỏ nhăn",
        "Hạt trơn và hạt nhăn"
      ],
      "ans": 3,
      "exp": "Cặp tính trạng tương phản phải là 2 trạng thái trái ngược nhau của CÙNG một loại tính trạng (hình dạng hạt: trơn vs nhăn)."
    },
    {
      "id": "b36_mc19",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "TH",
      "q": "Kiểu gene nào sau đây là <strong>thể dị hợp</strong> về tính trạng đang xét?",
      "opts": [
        "$AABB$",
        "$AA$",
        "$aa$",
        "$Aa$"
      ],
      "ans": 3,
      "exp": "Thể dị hợp mang 2 allele khác nhau của cùng một gene ($Aa$)."
    },
    {
      "id": "b36_mc20",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong thí nghiệm lai, Mendel lại phải theo dõi kết quả trên số lượng lớn hàng nghìn cây con ở $F_2$ thay vì chỉ xem 2–3 cây?",
      "opts": [
        "Vì 2–3 cây không có gene",
        "Để thống kê xác suất phản ánh đúng quy luật di truyền",
        "Vì cây đậu Hà Lan không ra hoa nếu trồng ít",
        "Để làm tăng tốc độ quang hợp"
      ],
      "ans": 1,
      "exp": "Quy luật di truyền mang tính thống kê xác suất nên cỡ mẫu càng lớn thì tỉ lệ thực nghiệm càng sát lí thuyết ($3:1$, $9:3:3:1$)."
    },
    {
      "id": "b36_mc21",
      "lessonId": "b36",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở một loài cây, allele $A$ (quả tròn) trội hoàn toàn so với $a$ (quả dài). Khi cho 2 cây có kiểu gene lần lượt là $AA$ và $Aa$ tự thụ phấn riêng rẽ thì cây nào cho đời con đồng nhất $100\\%$ quả tròn (không phân tính)?",
      "opts": [
        "Chỉ có cây có kiểu gene $AA$ (dòng thuần chủng)",
        "Chỉ có cây có kiểu gene $Aa$",
        "Cả hai cây đều không phân tính",
        "Cả hai cây đều phân tính $3:1$"
      ],
      "ans": 0,
      "exp": "Dòng thuần chủng $AA$ tự thụ phấn cho $100\\%\\; AA$ (quả tròn); còn $Aa \\times Aa$ phân tính $3\\text{ tròn} : 1\\text{ dài}$."
    },
    {
      "id": "b36_tf01",
      "lessonId": "b36",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét các khái niệm mở đầu của Di truyền học:",
      "stmts": [
        {
          "t": "Biến dị là hiện tượng con sinh ra khác nhau và khác với bố mẹ về nhiều chi tiết.",
          "a": true
        },
        {
          "t": "Di truyền là hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho thế hệ con cháu.",
          "a": true
        },
        {
          "t": "Gene là nhân tố di truyền nằm trong tế bào, đóng vai trò trung tâm của di truyền học.",
          "a": true
        },
        {
          "t": "Di truyền và biến dị hoàn toàn không liên quan đến quá trình sinh sản.",
          "a": false
        }
      ],
      "exp": "Di truyền và biến dị là hai hiện tượng song song gắn liền với quá trình sinh sản."
    },
    {
      "id": "b36_tf02",
      "lessonId": "b36",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các bước trong phương pháp nghiên cứu di truyền của Gregor Mendel trên đậu Hà Lan:",
      "stmts": [
        {
          "t": "Mendel chỉ tiến hành thí nghiệm trên 3 cây đậu nên kết quả mang tính ngẫu nhiên.",
          "a": false
        },
        {
          "t": "Bước đầu tiên, Mendel tạo các dòng thuần chủng về từng tính trạng trước khi đem lai.",
          "a": true
        },
        {
          "t": "Mendel lai các cặp bố mẹ khác nhau về 1 hoặc một số cặp tính trạng tương phản rồi theo dõi qua các thế hệ $F_1, F_2, F_3$.",
          "a": true
        },
        {
          "t": "Mendel sử dụng toán xác suất thống kê để phân tích số liệu, từ đó rút ra quy luật di truyền.",
          "a": true
        }
      ],
      "exp": "Mendel tiến hành thí nghiệm trên hàng chục nghìn cây đậu Hà Lan trong suốt nhiều năm để đảm bảo độ tin cậy thống kê."
    },
    {
      "id": "b36_tf03",
      "lessonId": "b36",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét hệ thống thuật ngữ và kí hiệu di truyền chuẩn SGK (tham khảo bảng lưới Punnett):",
      "stmts": [
        {
          "t": "Tính trạng trội là tính trạng biểu hiện ngay ở thế hệ $F_1$ khi lai hai dòng thuần chủng tương phản.",
          "a": true
        },
        {
          "t": "Cơ thể có kiểu gene $Aa$ khi tự thụ phấn sẽ luôn cho đời con $100\\%$ mang kiểu hình trội giống mẹ.",
          "a": false
        },
        {
          "t": "Kí hiệu $P_{tc}$ chỉ cặp bố mẹ xuất phát đều thuần chủng.",
          "a": true
        },
        {
          "t": "Cơ thể có kiểu gene $AA$ hoặc $aa$ gọi là thể đồng hợp; cơ thể có kiểu gene $Aa$ gọi là thể dị hợp.",
          "a": true
        }
      ],
      "exp": "Cơ thể dị hợp $Aa$ tự thụ phấn ($Aa \\times Aa$) sẽ phân tính cho tỉ lệ $3\\text{ trội} : 1\\text{ lặn}$ (xuất hiện $25\\%$ lặn $aa$).",
      "svg": "bio_mendel_mono"
    },
    {
      "id": "b36_tf04",
      "lessonId": "b36",
      "type": "tf",
      "lvl": "VD",
      "q": "Ở một giống đậu Hà Lan, xét 2 cặp tính trạng tương phản: Hạt vàng ($A$) trội hoàn toàn so với hạt xanh ($a$); vỏ trơn ($B$) trội hoàn toàn so với vỏ nhăn ($b$):",
      "stmts": [
        {
          "t": "Cây có kiểu gene $AABB$ là dòng thuần chủng mang hai tính trạng trội (hạt vàng, vỏ trơn).",
          "a": true
        },
        {
          "t": "Cây có kiểu gene $AAbb$ mang kiểu hình hạt vàng, vỏ nhăn và là thể đồng hợp về cả hai cặp gene.",
          "a": true
        },
        {
          "t": "Cây có kiểu gene $AaBb$ được gọi là dòng thuần chủng vì mang đủ cả 4 allele.",
          "a": false
        },
        {
          "t": "Cây có kiểu gene $aabb$ là dòng thuần chủng mang hai tính trạng lặn (hạt xanh, vỏ nhăn).",
          "a": true
        }
      ],
      "exp": "$AaBb$ là cơ thể DỊ HỢP hai cặp gene, không phải dòng thuần chủng."
    },
    {
      "id": "b36_sa01",
      "lessonId": "b36",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong bảng 7 cặp tính trạng tương phản ở đậu Hà Lan mà Mendel đã nghiên cứu (màu hoa, vị trí hoa, màu hạt, hình dạng hạt, màu quả, hình dạng quả, chiều cao thân), Mendel đã khảo sát tất cả bao nhiêu cặp tính trạng?",
      "ans": "7",
      "exp": "Mendel nghiên cứu 7 cặp tính trạng tương phản rõ rệt trên cây đậu Hà Lan.",
      "unit": "cặp"
    },
    {
      "id": "b36_sa02",
      "lessonId": "b36",
      "type": "sa",
      "lvl": "NB",
      "q": "Xét 1 gene có 2 allele là $A$ và $a$. Trong quần thể có thể tạo ra tối đa bao nhiêu kiểu gene khác nhau từ 2 allele này?",
      "ans": "3",
      "exp": "Có 3 kiểu gene: $AA$ (đồng hợp trội), $Aa$ (dị hợp) và $aa$ (đồng hợp lặn).",
      "unit": "kiểu gene"
    },
    {
      "id": "b36_sa03",
      "lessonId": "b36",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong 3 kiểu gene $AA, Aa, aa$, có bao nhiêu kiểu gene thuộc <strong>dòng thuần chủng (đồng hợp)</strong>?",
      "ans": "2",
      "exp": "Có 2 kiểu gene đồng hợp thuần chủng là $AA$ và $aa$.",
      "unit": "kiểu gene"
    },
    {
      "id": "b36_sa04",
      "lessonId": "b36",
      "type": "sa",
      "lvl": "TH",
      "q": "Xét 4 kiểu gene sau: $AABB, AaBB, Aabb, aabb$. Có bao nhiêu kiểu gene là <strong>dòng thuần chủng về cả hai cặp gene</strong>?",
      "ans": "2",
      "exp": "Chỉ có $AABB$ và $aabb$ (2 kiểu gene) đồng hợp ở cả hai cặp gene.",
      "unit": "kiểu gene"
    },
    {
      "id": "b36_sa05",
      "lessonId": "b36",
      "type": "sa",
      "lvl": "VD",
      "q": "Nếu cho một cây dị hợp $Aa$ tự thụ phấn liên tiếp qua $2\\text{ thế hệ}$ ($F_1 \\to F_2$), tỉ lệ cá thể mang kiểu gene dị hợp $Aa$ ở thế hệ thứ 2 còn lại là bao nhiêu phần trăm (%)?",
      "ans": "25",
      "exp": "Mỗi thế hệ tự thụ phấn tỉ lệ dị hợp giảm một nửa: $100\\% \\xrightarrow{1} 50\\% \\xrightarrow{2} 25\\%$.",
      "unit": "%"
    },
    {
      "id": "b36_sa06",
      "lessonId": "b36",
      "type": "sa",
      "lvl": "VD",
      "q": "Xét 1 gene quy định màu hoa có 2 allele $A$ (hoa tím) trội hoàn toàn so với $a$ (hoa trắng). Có tối đa bao nhiêu loại <strong>kiểu hình</strong> khác nhau về màu hoa được tạo ra?",
      "ans": "2",
      "exp": "Gồm 2 kiểu hình: hoa tím ($AA, Aa$) và hoa trắng ($aa$).",
      "unit": "kiểu hình"
    },
    {
      "id": "b36_es01",
      "lessonId": "b36",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phát biểu khái niệm <strong>Di truyền</strong>, <strong>Biến dị</strong> và giải thích vì sao nói <strong>Gene là trung tâm của di truyền học</strong>.",
      "rubric": [
        {
          "step": "Di truyền: hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho thế hệ con cháu.",
          "pts": 0.3
        },
        {
          "step": "Biến dị: hiện tượng con sinh ra có những đặc điểm khác nhau và khác bố mẹ.",
          "pts": 0.3
        },
        {
          "step": "Gene là trung tâm di truyền học: mọi tính trạng đều do gene quy định; quá trình truyền đạt thông tin từ gene tạo ra sự di truyền, còn sự tổ hợp lại hoặc biến đổi của gene tạo nên biến dị.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b36_es02",
      "lessonId": "b36",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích vì sao Gregor Mendel lại lựa chọn <strong>cây đậu Hà Lan</strong> làm đối tượng thí nghiệm và nêu tóm tắt 4 bước trong phương pháp nghiên cứu của ông.",
      "rubric": [
        {
          "step": "Lí do chọn đậu Hà Lan: tự thụ phấn nghiêm ngặt dễ tạo dòng thuần, dễ lai nhân tạo, thời gian sinh trưởng ngắn, nhiều cặp tính trạng tương phản rõ rệt.",
          "pts": 0.4
        },
        {
          "step": "4 bước phương pháp Mendel: (1) Tạo dòng thuần chủng; (2) Lai các cặp bố mẹ khác nhau về 1 hoặc vài cặp tính trạng tương phản; (3) Dùng toán xác suất thống kê phân tích số liệu $F_1, F_2, F_3$; (4) Đề xuất giả thuyết quy luật và kiểm chứng thực nghiệm.",
          "pts": 0.6
        }
      ]
    },
    {
      "id": "b36_es03",
      "lessonId": "b36",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Phân biệt các cặp khái niệm sau bằng định nghĩa ngắn gọn và ví dụ minh họa:<br/>a) <em>Kiểu gene</em> và <em>Kiểu hình</em>.<br/>b) <em>Thể đồng hợp (thuần chủng)</em> và <em>Thể dị hợp</em>.",
      "rubric": [
        {
          "step": "a) Kiểu gene: tổ hợp toàn bộ gene trong tế bào (VD: $AA, Aa, aa$); Kiểu hình: tổ hợp tính trạng biểu hiện ra ngoài (VD: hoa tím, hoa trắng).",
          "pts": 0.5
        },
        {
          "step": "b) Thể đồng hợp: cặp allele giống nhau ($AA, aa$), tự thụ phấn không phân tính; Thể dị hợp: cặp allele khác nhau ($Aa$), tự thụ phấn bị phân tính.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b36_es04",
      "lessonId": "b36",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Trong vườn thí nghiệm có một cây đậu Hà Lan đang nở <strong>hoa tím</strong> (biết hoa tím $A$ trội hoàn toàn so với hoa trắng $a$). Làm thế nào để xác định cây hoa tím đó là <strong>thuần chủng ($AA$)</strong> hay <strong>không thuần chủng ($Aa$)</strong>? Nêu cách làm và biện luận kết quả.",
      "rubric": [
        {
          "step": "Cách làm: Cho cây hoa tím đó tự thụ phấn (hoặc đem lai phân tích với cây hoa trắng $aa$).",
          "pts": 0.35
        },
        {
          "step": "Trường hợp 1: Nếu đời con thu được $100\\%$ cây hoa tím (đồng tính) $\\Rightarrow$ cây hoa tím ban đầu thuần chủng ($AA$).",
          "pts": 0.35
        },
        {
          "step": "Trường hợp 2: Nếu đời con xuất hiện cả cây hoa tím và cây hoa trắng (phân tính $3:1$ khi tự thụ hoặc $1:1$ khi lai với $aa$) $\\Rightarrow$ cây hoa tím ban đầu không thuần chủng ($Aa$).",
          "pts": 0.3
        }
      ]
    }
  ]
};

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerQuestionBatch === 'function') {
      window.XSCI9.registerQuestionBatch(PACK);
    } else if (typeof window.XSCI9.registerQuestions === 'function') {
      if (window.XSCI9.registerQuestions.length >= 2) {
        Object.entries(PACK).forEach(([lid, arr]) => window.XSCI9.registerQuestions(lid, arr));
      } else {
        window.XSCI9.registerQuestions(PACK);
      }
    } else {
      window.XSCI9.QUESTIONS = Object.assign(window.XSCI9.QUESTIONS || {}, PACK);
    }
  }
})();
