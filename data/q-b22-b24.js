/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 3 (Gói 5.8): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 22, Bài 23, Bài 24)
 * Đường dẫn: data/q-b22-b24.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b22": [
    {
      "id": "b22_mc01",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Hợp chất hữu cơ</strong> là hợp chất của nguyên tố nào sau đây (trừ CO, $\\ce{CO2}$, $\\ce{H2CO3}$, muối carbonate...)?",
      "opts": [
        "Carbon (C)",
        "Oxygen (O)",
        "Nitrogen (N)",
        "Silicon (Si)"
      ],
      "ans": 0,
      "exp": "Hợp chất hữu cơ là hợp chất của carbon (trừ một số hợp chất vô cơ quen thuộc như $\\ce{CO, CO2, H2CO3}$, muối carbonate...)."
    },
    {
      "id": "b22_mc02",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong các hợp chất chứa carbon sau đây, chất nào là <strong>hợp chất vô cơ</strong>?",
      "opts": [
        "$\\ce{CH4}$ (methane)",
        "$\\ce{C2H5OH}$ (ethylic alcohol)",
        "$\\ce{CH3COOH}$ (acetic acid)",
        "$\\ce{CaCO3}$ (đá vôi)"
      ],
      "ans": 3,
      "exp": "$\\ce{CaCO3}$, $\\ce{NaHCO3}$, $\\ce{CO}$, $\\ce{CO2}$ là các hợp chất vô cơ dù trong phân tử có nguyên tố C."
    },
    {
      "id": "b22_mc03",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "Dãy chất nào sau đây chỉ gồm các <strong>hợp chất hữu cơ</strong>?",
      "opts": [
        "$\\ce{CaCO3, C2H6, H2CO3, CO}$",
        "$\\ce{CH4, C2H4, C2H5OH, CH3COOH}$",
        "$\\ce{NaCl, C2H4, C2H5OH, H2O}$",
        "$\\ce{CH4, CO2, C6H12O6, Na2CO3}$"
      ],
      "ans": 1,
      "exp": "Cả 4 chất $\\ce{CH4, C2H4, C2H5OH, CH3COOH}$ đều là hợp chất hữu cơ."
    },
    {
      "id": "b22_mc04",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Hydrocarbon</strong> là những hợp chất hữu cơ mà trong phân tử chỉ chứa hai nguyên tố nào?",
      "opts": [
        "Carbon (C) và Oxygen (O)",
        "Carbon (C) và Hydrogen (H)",
        "Hydrogen (H) và Oxygen (O)",
        "Carbon (C), Hydrogen (H) và Oxygen (O)"
      ],
      "ans": 1,
      "exp": "Hydrocarbon chỉ gồm 2 nguyên tố C và H (VD: $\\ce{CH4, C2H4, C3H8, C4H10}$)."
    },
    {
      "id": "b22_mc05",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "Chất nào sau đây thuộc nhóm <strong>dẫn xuất của hydrocarbon</strong>?",
      "opts": [
        "$\\ce{CH4}$",
        "$\\ce{C4H10}$",
        "$\\ce{C2H4}$",
        "$\\ce{C2H5OH}$"
      ],
      "ans": 3,
      "exp": "$\\ce{C2H5OH}$ có thêm nguyên tố O ngoài C và H nên là dẫn xuất của hydrocarbon."
    },
    {
      "id": "b22_mc06",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hầu hết các hợp chất hữu cơ, nguyên tố <strong>Carbon (C)</strong> luôn có hóa trị mấy?",
      "opts": [
        "Hóa trị III",
        "Hóa trị I",
        "Hóa trị IV",
        "Hóa trị II"
      ],
      "ans": 2,
      "exp": "Trong hợp chất hữu cơ, C luôn có hóa trị IV, H hóa trị I, O hóa trị II.",
      "svg": "chem_alkane_alkene"
    },
    {
      "id": "b22_mc07",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Công thức cấu tạo (CTCT)</strong> cho biết thông tin nào mà công thức phân tử (CTPT) không thể hiện đầy đủ?",
      "opts": [
        "Trật tự liên kết giữa các nguyên tử trong phân tử",
        "Chỉ cho biết tên gọi của nguyên tố",
        "Chỉ cho biết tổng khối lượng mol của chất",
        "Chỉ cho biết trạng thái rắn, lỏng hay khí"
      ],
      "ans": 0,
      "exp": "CTCT biểu diễn rõ trật tự và kiểu liên kết (đơn, đôi, ba) giữa các nguyên tử trong phân tử."
    },
    {
      "id": "b22_mc08",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "Dãy chất nào sau đây chỉ gồm toàn các <strong>hydrocarbon</strong>?",
      "opts": [
        "$\\ce{CH3Cl, C2H4, C4H10, CO2}$",
        "$\\ce{CH4, C2H5OH, C3H8, C2H4}$",
        "$\\ce{CH4, C2H6, C2H4, C3H8}$",
        "$\\ce{C6H12O6, CH3COOH, C2H6, CH4}$"
      ],
      "ans": 2,
      "exp": "$\\ce{CH4, C2H6, C2H4, C3H8}$ chỉ gồm 2 nguyên tố C và H."
    },
    {
      "id": "b22_mc09",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "TH",
      "q": "Công thức cấu tạo nào sau đây viết <strong>sai quy tắc hóa trị</strong> trong hợp chất hữu cơ?",
      "opts": [
        "$\\ce{CH2=CH2}$",
        "$\\ce{CH3-CH3-CH3}$",
        "$\\ce{CH3-CH2-OH}$",
        "$\\ce{CH3-CH2-CH3}$"
      ],
      "ans": 1,
      "exp": "Trong $\\ce{CH3-CH3-CH3}$, nguyên tử C ở giữa có 3 liên kết với H và 2 liên kết với 2 C bên cạnh $\\Rightarrow$ hóa trị V (sai, C phải hóa trị IV)."
    },
    {
      "id": "b22_mc10",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "TH",
      "q": "Hai chất $\\ce{CH3-CH2-OH}$ (ethylic alcohol) và $\\ce{CH3-O-CH3}$ (dimethyl ether) có cùng công thức phân tử $\\ce{C2H6O}$ nhưng tính chất hóa học rất khác nhau là do đâu?",
      "opts": [
        "Do thành phần nguyên tố của chúng khác nhau",
        "Do chúng có trật tự liên kết giữa các nguyên tử khác nhau",
        "Do hóa trị của carbon trong hai chất khác nhau",
        "Do chúng có khối lượng mol khác nhau"
      ],
      "ans": 1,
      "exp": "Cùng CTPT $\\ce{C2H6O}$ nhưng khác CTCT (khác nhóm chức) nên có tính chất hóa học hoàn toàn khác nhau."
    },
    {
      "id": "b22_mc11",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "TH",
      "q": "Liên kết hóa học chủ yếu giữa các nguyên tử trong phân tử hợp chất hữu cơ là loại liên kết nào?",
      "opts": [
        "Liên kết kim loại",
        "Liên kết ion",
        "Chỉ có liên kết hydrogen",
        "Liên kết cộng hóa trị"
      ],
      "ans": 3,
      "exp": "Các nguyên tử phi kim (C, H, O, N, Cl...) liên kết với nhau chủ yếu bằng liên kết cộng hóa trị."
    },
    {
      "id": "b22_mc12",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "TH",
      "q": "Ứng với công thức phân tử $\\ce{C4H10}$ (mạch hở, chỉ có liên kết đơn), có thể viết được bao nhiêu công thức cấu tạo khác nhau?",
      "opts": [
        "3 công thức cấu tạo",
        "4 công thức cấu tạo",
        "2 công thức cấu tạo",
        "1 công thức cấu tạo duy nhất"
      ],
      "ans": 2,
      "exp": "Gồm $\\ce{CH3-CH2-CH2-CH3}$ (mạch thẳng) và $\\ce{CH3-CH(CH3)-CH3}$ (mạch nhánh)."
    },
    {
      "id": "b22_mc13",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "TH",
      "q": "Đặc điểm nào sau đây là tính chất <strong>phổ biến</strong> của đa số các hợp chất hữu cơ?",
      "opts": [
        "Đều dẫn điện rất tốt ở trạng thái rắn như kim loại",
        "Đều có nhiệt độ nóng chảy trên $1500^\\circ\\text{C}$ và không cháy được",
        "Dễ bay hơi, kém bền nhiệt, dễ cháy, tan dung môi hữu cơ",
        "Đều tan vô hạn trong nước lạnh"
      ],
      "ans": 2,
      "exp": "Phần lớn HCHC có nhiệt độ nóng chảy/sôi thấp, dễ cháy (tạo $\\ce{CO2, H2O}$) và phản ứng thường chậm hơn hợp chất vô cơ."
    },
    {
      "id": "b22_mc14",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "VD",
      "q": "Phần trăm khối lượng của nguyên tố <strong>Carbon (C = 12)</strong> trong phân tử methane ($\\ce{CH4}$, H = 1) bằng bao nhiêu?",
      "opts": [
        "$75\\%$",
        "$25\\%$",
        "$80\\%$",
        "$60\\%$"
      ],
      "ans": 0,
      "exp": "$M_{\\ce{CH4}} = 16 \\Rightarrow \\%C = \\frac{12}{16} \\cdot 100\\% = 75\\%$."
    },
    {
      "id": "b22_mc15",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "VD",
      "q": "Một hydrocarbon X có khối lượng mol $M = 30\\text{ g/mol}$, trong đó nguyên tố Carbon chiếm $80\\%$ về khối lượng. Công thức phân tử của X là:",
      "opts": [
        "$\\ce{CH4}$",
        "$\\ce{C2H4}$",
        "$\\ce{C3H8}$",
        "$\\ce{C2H6}$"
      ],
      "ans": 3,
      "exp": "$m_C = 30 \\cdot 80\\% = 24 \\Rightarrow$ số nguyên tử C $= 24/12 = 2$; $m_H = 30 - 24 = 6 \\Rightarrow$ số nguyên tử H $= 6 \\Rightarrow \\ce{C2H6}$."
    },
    {
      "id": "b22_mc16",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "VD",
      "q": "Một hợp chất hữu cơ Y chứa C, H, O có khối lượng mol $M = 46\\text{ g/mol}$, trong đó $\\%C = 52,17\\%$, $\\%H = 13,04\\%$, còn lại là O. Công thức phân tử của Y là:",
      "opts": [
        "$\\ce{C2H6O}$",
        "$\\ce{C2H4O2}$",
        "$\\ce{C3H8O}$",
        "$\\ce{CH4O}$"
      ],
      "ans": 0,
      "exp": "Số C $= \\frac{46 \\cdot 52,17}{100 \\cdot 12} \\approx 2$; số H $= \\frac{46 \\cdot 13,04}{100 \\cdot 1} \\approx 6$; số O $= \\frac{46 - 24 - 6}{16} = 1 \\Rightarrow \\ce{C2H6O}$."
    },
    {
      "id": "b22_mc17",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hợp chất hữu cơ, <strong>hóa trị đúng</strong> của ba nguyên tố Carbon (C), Hydrogen (H) và Oxygen (O) lần lượt là:",
      "opts": [
        "IV, I, II",
        "III, I, II",
        "IV, II, I",
        "II, I, IV"
      ],
      "ans": 0,
      "exp": "Quy tắc hóa trị trong HCHC: C luôn hóa trị IV, H hóa trị I, O hóa trị II."
    },
    {
      "id": "b22_mc18",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm chất nào sau đây đều là <strong>hợp chất vô cơ</strong> (dù có chứa nguyên tố Carbon)?",
      "opts": [
        "$\\ce{C3H8, C4H10, C6H12O6, CH4}$",
        "$\\ce{CH4, C2H4, C2H5OH, CH3COOH}$",
        "$\\ce{CH3Cl, C2H6, C2H5OH, CO2}$",
        "$\\ce{CO, CO2, H2CO3, CaCO3}$"
      ],
      "ans": 3,
      "exp": "Oxide của carbon ($\\ce{CO, CO2}$), carbonic acid ($\\ce{H2CO3}$) và muối carbonate ($\\ce{CaCO3, Na2CO3}$) là hợp chất vô cơ."
    },
    {
      "id": "b22_mc19",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "TH",
      "q": "Công thức cấu tạo thu gọn nào sau đây viết <strong>đúng hóa trị</strong> cho hợp chất hữu cơ có công thức phân tử $\\ce{C3H8}$?",
      "opts": [
        "$\\ce{CH2=CH-CH3}$",
        "$\\ce{CH3-CH3-CH2}$",
        "$\\ce{CH4-CH2-CH2}$",
        "$\\ce{CH3-CH2-CH3}$"
      ],
      "ans": 3,
      "exp": "Trong $\\ce{CH3-CH2-CH3}$, mỗi nguyên tử C đều đủ 4 liên kết (hóa trị IV) và tổng là 3 C, 8 H."
    },
    {
      "id": "b22_mc20",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "TH",
      "q": "Dựa vào thành phần nguyên tố, chất nào sau đây là <strong>dẫn xuất của hydrocarbon</strong>?",
      "opts": [
        "Propane ($\\ce{C3H8}$)",
        "Ethylene ($\\ce{C2H4}$)",
        "Acetic acid ($\\ce{CH3COOH}$)",
        "Methane ($\\ce{CH4}$)"
      ],
      "ans": 2,
      "exp": "$\\ce{CH3COOH}$ có nguyên tố Oxygen ngoài C và H nên thuộc nhóm dẫn xuất của hydrocarbon."
    },
    {
      "id": "b22_mc21",
      "lessonId": "b22",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong phân tử chất hữu cơ $\\ce{CH3-CH2-OH}$ (ethylic alcohol), tổng số liên kết đơn giữa các nguyên tử trong một phân tử là bao nhiêu?",
      "opts": [
        "$6$ liên kết đơn",
        "$7$ liên kết đơn",
        "$9$ liên kết đơn",
        "$8$ liên kết đơn"
      ],
      "ans": 3,
      "exp": "Gồm: 1 LK (C–C) + 5 LK (C–H) + 1 LK (C–O) + 1 LK (O–H) = $8$ liên kết đơn."
    },
    {
      "id": "b22_tf01",
      "lessonId": "b22",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét định nghĩa và phân loại hợp chất hữu cơ:",
      "stmts": [
        {
          "t": "Đường saccharose, tinh bột, dầu ăn, nhựa PE đều là hợp chất hữu cơ.",
          "a": true
        },
        {
          "t": "Mọi hợp chất hữu cơ đều nhất thiết phải chứa nguyên tố Carbon.",
          "a": true
        },
        {
          "t": "Hợp chất hữu cơ được chia thành hai loại chính: Hydrocarbon và Dẫn xuất của hydrocarbon.",
          "a": true
        },
        {
          "t": "Tất cả các hợp chất có chứa nguyên tố Carbon đều là hợp chất hữu cơ.",
          "a": false
        }
      ],
      "exp": "$\\ce{CO, CO2, H2CO3}$, muối carbonate ($\\ce{CaCO3, Na2CO3}$) có chứa C nhưng là hợp chất VÔ CƠ."
    },
    {
      "id": "b22_tf02",
      "lessonId": "b22",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát hình minh họa cấu tạo 2D của Methane ($\\ce{CH4}$) và Ethylene ($\\ce{C2H4}$):",
      "stmts": [
        {
          "t": "Phân tử $\\ce{CH4}$ có 4 liên kết đơn, còn phân tử $\\ce{C2H4}$ có 1 liên kết đôi C=C và 4 liên kết đơn C–H.",
          "a": true
        },
        {
          "t": "Mỗi nguyên tử Hydrogen luôn có 1 nét gạch hóa trị (hóa trị I).",
          "a": true
        },
        {
          "t": "Cả $\\ce{CH4}$ và $\\ce{C2H4}$ đều thuộc nhóm dẫn xuất của hydrocarbon.",
          "a": false
        },
        {
          "t": "Mỗi nguyên tử Carbon trong cả hai phân tử đều có đúng 4 nét gạch hóa trị (hóa trị IV).",
          "a": true
        }
      ],
      "exp": "Cả $\\ce{CH4}$ và $\\ce{C2H4}$ chỉ chứa C và H nên đều thuộc nhóm HYDROCARBON.",
      "svg": "chem_alkane_alkene"
    },
    {
      "id": "b22_tf03",
      "lessonId": "b22",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét hai công thức cấu tạo: (1) $\\ce{CH3-CH2-OH}$ và (2) $\\ce{CH3-O-CH3}$:",
      "stmts": [
        {
          "t": "Cả hai chất đều thuộc nhóm dẫn xuất của hydrocarbon.",
          "a": true
        },
        {
          "t": "Trong cả hai công thức, nguyên tử Oxygen đều đảm bảo đúng hóa trị II.",
          "a": true
        },
        {
          "t": "Vì có cùng công thức phân tử nên hai chất này có tính chất vật lí và hóa học hoàn toàn giống nhau.",
          "a": false
        },
        {
          "t": "Cả hai chất đều có cùng công thức phân tử là $\\ce{C2H6O}$ ($M = 46\\text{ g/mol}$).",
          "a": true
        }
      ],
      "exp": "Khác công thức cấu tạo (chất (1) có nhóm –OH tác dụng được với Na, chất (2) không có –OH nên không tác dụng Na)."
    },
    {
      "id": "b22_tf04",
      "lessonId": "b22",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho các chất sau: $\\ce{NaHCO3, C3H8, CH3Cl, C2H4, CO2, CH3COOH}$:",
      "stmts": [
        {
          "t": "Có đúng 2 hợp chất vô cơ trong dãy trên là $\\ce{NaHCO3}$ và $\\ce{CO2}$.",
          "a": true
        },
        {
          "t": "Có đúng 2 hydrocarbon trong dãy trên là $\\ce{C3H8}$ và $\\ce{C2H4}$.",
          "a": true
        },
        {
          "t": "Chất $\\ce{CH3Cl}$ là hydrocarbon vì không chứa nguyên tố Oxygen.",
          "a": false
        },
        {
          "t": "Có đúng 2 dẫn xuất của hydrocarbon là $\\ce{CH3Cl}$ và $\\ce{CH3COOH}$.",
          "a": true
        }
      ],
      "exp": "$\\ce{CH3Cl}$ có chứa nguyên tố Chlorine (Cl) ngoài C và H nên là dẫn xuất của hydrocarbon."
    },
    {
      "id": "b22_sa01",
      "lessonId": "b22",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong phân tử hợp chất hữu cơ, nguyên tố Carbon luôn có hóa trị bằng mấy? (Nhập số nguyên)",
      "ans": "4",
      "exp": "Carbon luôn có hóa trị IV trong hợp chất hữu cơ."
    },
    {
      "id": "b22_sa02",
      "lessonId": "b22",
      "type": "sa",
      "lvl": "NB",
      "q": "Cho dãy 5 chất: $\\ce{CH4, CO2, C2H5OH, CaCO3, C2H4}$. Có bao nhiêu chất là <strong>hợp chất hữu cơ</strong>?",
      "ans": "3",
      "exp": "3 hợp chất hữu cơ là $\\ce{CH4, C2H5OH, C2H4}$ ($\\ce{CO2, CaCO3}$ là vô cơ).",
      "unit": "chất"
    },
    {
      "id": "b22_sa03",
      "lessonId": "b22",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong phân tử ethane ($\\ce{CH3-CH3}$) có tổng cộng bao nhiêu liên kết đơn (tính cả liên kết C–C và C–H)?",
      "ans": "7",
      "exp": "Gồm 1 liên kết C–C và 6 liên kết C–H $\\Rightarrow$ tổng 7 liên kết đơn.",
      "unit": "liên kết"
    },
    {
      "id": "b22_sa04",
      "lessonId": "b22",
      "type": "sa",
      "lvl": "TH",
      "q": "Ứng với công thức phân tử $\\ce{C2H6O}$, có thể viết được tối đa bao nhiêu công thức cấu tạo đúng hóa trị?",
      "ans": "2",
      "exp": "Gồm 2 CTCT: $\\ce{CH3-CH2-OH}$ và $\\ce{CH3-O-CH3}$.",
      "unit": "CTCT"
    },
    {
      "id": "b22_sa05",
      "lessonId": "b22",
      "type": "sa",
      "lvl": "VD",
      "q": "Tính phần trăm khối lượng của nguyên tố Carbon (C = 12, H = 1) trong phân tử ethane ($\\ce{C2H6}$).",
      "ans": "80",
      "exp": "$M_{\\ce{C2H6}} = 30 \\Rightarrow \\%C = \\frac{24}{30} \\cdot 100\\% = 80\\%$.",
      "unit": "%"
    },
    {
      "id": "b22_sa06",
      "lessonId": "b22",
      "type": "sa",
      "lvl": "VD",
      "q": "Một hydrocarbon mạch hở có công thức phân tử $\\ce{C3H8}$ có bao nhiêu liên kết đơn trong một phân tử?",
      "ans": "10",
      "exp": "Mạch $\\ce{CH3-CH2-CH3}$ gồm 2 liên kết C–C và 8 liên kết C–H $\\Rightarrow 10$ liên kết đơn.",
      "unit": "liên kết"
    },
    {
      "id": "b22_es01",
      "lessonId": "b22",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân loại các chất sau thành 3 nhóm (Hợp chất vô cơ, Hydrocarbon, Dẫn xuất của hydrocarbon): $\\ce{CO2, CH4, C2H5OH, CaCO3, C3H8, CH3COOH, C2H4, CH3Cl}$.",
      "rubric": [
        {
          "step": "Hợp chất vô cơ: $\\ce{CO2, CaCO3}$.",
          "pts": 0.3
        },
        {
          "step": "Hydrocarbon (chỉ gồm C, H): $\\ce{CH4, C3H8, C2H4}$.",
          "pts": 0.35
        },
        {
          "step": "Dẫn xuất của hydrocarbon (có thêm O, Cl): $\\ce{C2H5OH, CH3COOH, CH3Cl}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b22_es02",
      "lessonId": "b22",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết công thức cấu tạo đầy đủ và thu gọn của các chất có công thức phân tử sau: (a) $\\ce{C3H8}$; (b) $\\ce{C2H6O}$ (viết đủ 2 đồng phân); (c) $\\ce{CH3Cl}$.",
      "rubric": [
        {
          "step": "(a) $\\ce{CH3-CH2-CH3}$ (đảm bảo mỗi C đủ 4 gạch, H đủ 1 gạch).",
          "pts": 0.3
        },
        {
          "step": "(b) $\\ce{CH3-CH2-OH}$ và $\\ce{CH3-O-CH3}$.",
          "pts": 0.4
        },
        {
          "step": "(c) $\\ce{CH3-Cl}$ (C liên kết 3 H và 1 Cl).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b22_es03",
      "lessonId": "b22",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Giải thích vì sao có rất nhiều hợp chất hữu cơ khác nhau dù chúng chủ yếu chỉ được tạo nên từ vài nguyên tố (C, H, O, N...). Nêu 2 ví dụ minh họa cùng CTPT nhưng khác CTCT.",
      "rubric": [
        {
          "step": "Nguyên tử C có hóa trị IV có khả năng liên kết trực tiếp với nhau tạo mạch không nhánh, mạch nhánh, mạch vòng với liên kết đơn, đôi, ba khác nhau.",
          "pts": 0.5
        },
        {
          "step": "Trật tự liên kết khác nhau tạo nên các chất khác nhau (VD: $\\ce{C2H6O}$ có $\\ce{CH3-CH2-OH}$ và $\\ce{CH3-O-CH3}$; $\\ce{C4H10}$ có mạch thẳng và mạch nhánh).",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b22_es04",
      "lessonId": "b22",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Đốt cháy hoàn toàn một hợp chất hữu cơ X chỉ thu được khí $\\ce{CO2}$ và hơi nước. Biết khối lượng mol của X là $M = 44\\text{ g/mol}$, thành phần phần trăm khối lượng của C là $81,82\\%$, còn lại là H. Tìm công thức phân tử và viết công thức cấu tạo của X.",
      "rubric": [
        {
          "step": "Tính khối lượng từng nguyên tố trong 1 mol X: $m_C = 44 \\cdot 81,82\\% \\approx 36\\text{ g} \\Rightarrow$ số nguyên tử C $= 36/12 = 3$.",
          "pts": 0.4
        },
        {
          "step": "$m_H = 44 - 36 = 8\\text{ g} \\Rightarrow$ số nguyên tử H $= 8/1 = 8 \\Rightarrow$ CTPT là $\\ce{C3H8}$ (Propane).",
          "pts": 0.35
        },
        {
          "step": "Viết đúng CTCT thu gọn: $\\ce{CH3-CH2-CH3}$.",
          "pts": 0.25
        }
      ]
    }
  ],
  "b23": [
    {
      "id": "b23_mc01",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Alkane</strong> là những hydrocarbon mạch hở mà trong phân tử chỉ chứa loại liên kết nào?",
      "opts": [
        "Có chứa nhóm chức –OH",
        "Có chứa 1 liên kết đôi C=C",
        "Có chứa 1 liên kết ba C≡C",
        "Chỉ chứa các liên kết đơn"
      ],
      "ans": 3,
      "exp": "Alkane là hydrocarbon no mạch hở, phân tử chỉ gồm các liên kết đơn bền vững.",
      "svg": "chem_alkane_alkene"
    },
    {
      "id": "b23_mc02",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tổng quát của dãy đồng đẳng <strong>Alkane</strong> là gì?",
      "opts": [
        "$\\ce{C_nH_{2n+2}}$ ($n \\ge 1$)",
        "$\\ce{C_nH_{2n-2}}$ ($n \\ge 2$)",
        "$\\ce{C_nH_{2n}}$ ($n \\ge 2$)",
        "$\\ce{C_nH_{2n+1}OH}$"
      ],
      "ans": 0,
      "exp": "Alkane có công thức chung $\\ce{C_nH_{2n+2}}$ với $n \\ge 1$ (VD: $\\ce{CH4, C2H6, C3H8, C4H10}$)."
    },
    {
      "id": "b23_mc03",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Tên gọi IUPAC chuẩn theo SGK KHTN 9 của 4 alkane đầu dãy ($\\ce{CH4, C2H6, C3H8, C4H10}$) lần lượt là:",
      "opts": [
        "Methane, Ethane, Propane, Butane",
        "Metan, Etylen, Propan, Buten",
        "Methane, Propane, Ethane, Butane",
        "Ethane, Methane, Butane, Propane"
      ],
      "ans": 0,
      "exp": "C1: Methane, C2: Ethane, C3: Propane, C4: Butane."
    },
    {
      "id": "b23_mc04",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở điều kiện thường, trạng thái vật lí của 4 alkane đầu dãy ($C_1\\text{–}C_4$) là gì?",
      "opts": [
        "Đều là chất rắn màu trắng",
        "Đều là chất lỏng tan vô hạn trong nước",
        "Đều có màu vàng lục và mùi hắc",
        "Đều là chất khí không màu, không tan trong nước"
      ],
      "ans": 3,
      "exp": "Từ $C_1$ đến $C_4$ là chất khí ở đkt, không tan trong nước."
    },
    {
      "id": "b23_mc05",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Khí gas hóa lỏng dùng trong bếp gas gia đình (<strong>LPG</strong>) có thành phần chính là hỗn hợp hai alkane nào?",
      "opts": [
        "Methane ($\\ce{CH4}$) và Ethylene ($\\ce{C2H4}$)",
        "Propane ($\\ce{C3H8}$) và Butane ($\\ce{C4H10}$)",
        "Ethane ($\\ce{C2H6}$) và Propene ($\\ce{C3H6}$)",
        "Chỉ gồm khí $\\ce{CO2}$ và $\\ce{N2}$"
      ],
      "ans": 1,
      "exp": "Khí gas hóa lỏng LPG gồm chủ yếu propane ($\\ce{C3H8}$) và butane ($\\ce{C4H10}$), được trộn thêm chất tạo mùi để dễ phát hiện rò rỉ."
    },
    {
      "id": "b23_mc06",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Thành phần chính của <strong>khí thiên nhiên</strong> và <strong>khí biogas</strong> (khí sinh học) là alkane nào?",
      "opts": [
        "Pentane ($\\ce{C5H12}$)",
        "Methane ($\\ce{CH4}$)",
        "Propane ($\\ce{C3H8}$)",
        "Butane ($\\ce{C4H10}$)"
      ],
      "ans": 1,
      "exp": "Khí thiên nhiên, khí mỏ dầu và khí biogas đều có thành phần chính là methane ($\\ce{CH4}$)."
    },
    {
      "id": "b23_mc07",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đốt cháy hoàn toàn bất kì alkane nào trong không khí đều thu được hai sản phẩm chính là gì?",
      "opts": [
        "$\\ce{CO2}$ và $\\ce{H2O}$",
        "$\\ce{CO}$ và $\\ce{H2}$",
        "$\\ce{CaCO3}$ và $\\ce{H2O}$",
        "$\\ce{C}$ và $\\ce{O2}$"
      ],
      "ans": 0,
      "exp": "Phản ứng cháy hoàn toàn alkane: $\\ce{C_nH_{2n+2} + \\frac{3n+1}{2}O2 ->[t^\\circ] nCO2 + (n+1)H2O}$."
    },
    {
      "id": "b23_mc08",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi dẫn khí <strong>methane ($\\ce{CH4}$)</strong> đi qua dung dịch nước bromine màu da cam ở điều kiện thường, hiện tượng xảy ra là:",
      "opts": [
        "Nước bromine mất màu hoàn toàn ngay lập tức",
        "Không có hiện tượng gì",
        "Dung dịch chuyển sang màu xanh tím",
        "Xuất hiện kết tủa màu trắng"
      ],
      "ans": 1,
      "exp": "Alkane chỉ có liên kết đơn bền nên không tham gia phản ứng cộng với dung dịch nước bromine.",
      "svg": "chem_bromine_test"
    },
    {
      "id": "b23_mc09",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "TH",
      "q": "Hỗn hợp khí methane ($\\ce{CH4}$) và khí oxygen ($\\ce{O2}$) gây nổ mạnh nhất khi trộn theo tỉ lệ thể tích $V_{\\ce{CH4}} : V_{\\ce{O2}}$ bằng bao nhiêu?",
      "opts": [
        "$1 : 4$",
        "$2 : 1$",
        "$1 : 2$",
        "$1 : 1$"
      ],
      "ans": 2,
      "exp": "Theo PTHH $\\ce{CH4 + 2O2 ->[t^\\circ] CO2 + 2H2O}$, tỉ lệ thể tích phản ứng vừa đủ nổ mạnh nhất là $1 : 2$."
    },
    {
      "id": "b23_mc10",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "TH",
      "q": "Phương trình hóa học nào sau đây biểu diễn <strong>đúng và đã cân bằng</strong> phản ứng cháy hoàn toàn của butane ($\\ce{C4H10}$)?",
      "opts": [
        "$\\ce{2C4H10 + 13O2 ->[t^\\circ] 8CO2 + 10H2O}$",
        "$\\ce{2C4H10 + 9O2 ->[t^\\circ] 8CO2 + 10H2O}$",
        "$\\ce{C4H10 + 6O2 ->[t^\\circ] 4CO2 + 5H2O}$",
        "$\\ce{C4H10 + 13O2 ->[t^\\circ] 4CO2 + 10H2O}$"
      ],
      "ans": 0,
      "exp": "Kiểm tra số nguyên tử O: vế phải có $8\\cdot 2 + 10\\cdot 1 = 26$ O $\\Rightarrow$ vế trái cần $13\\ce{O2}$."
    },
    {
      "id": "b23_mc11",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đốt cháy hoàn toàn một alkane, mối quan hệ giữa số mol $\\ce{H2O}$ và số mol $\\ce{CO2}$ thu được luôn thỏa mãn:",
      "opts": [
        "$n_{\\ce{H2O}} < n_{\\ce{CO2}}$",
        "$n_{\\ce{H2O}} > n_{\\ce{CO2}}$",
        "$n_{\\ce{H2O}} = n_{\\ce{CO2}}$",
        "$n_{\\ce{H2O}} = 2n_{\\ce{CO2}}$ với mọi alkane"
      ],
      "ans": 1,
      "exp": "Từ $1\\text{ mol }\\ce{C_nH_{2n+2}}$ tạo $n\\text{ mol }\\ce{CO2}$ và $(n+1)\\text{ mol }\\ce{H2O} \\Rightarrow n_{\\ce{H2O}} - n_{\\ce{CO2}} = 1 = n_{\\text{alkane}}$."
    },
    {
      "id": "b23_mc12",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh khối lượng riêng của khí methane ($\\ce{CH4}, M = 16$) và khí butane ($\\ce{C4H10}, M = 58$) với không khí ($M_{\\text{kk}} \\approx 29$):",
      "opts": [
        "Cả hai khí đều nặng hơn không khí",
        "Methane nhẹ hơn không khí, còn butane nặng hơn không khí",
        "Methane nặng hơn không khí, butane nhẹ hơn không khí",
        "Cả hai khí đều nhẹ hơn không khí"
      ],
      "ans": 1,
      "exp": "Do butane (gas LPG) nặng hơn không khí ($58 > 29$) nên khi rò rỉ gas sẽ tích tụ sát mặt sàn nhà — rất dễ bắt lửa."
    },
    {
      "id": "b23_mc13",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong các bình gas dân dụng (chứa propane và butane vốn không mùi), nhà sản xuất phải pha thêm một lượng rất nhỏ hợp chất hữu cơ chứa lưu huỳnh có mùi hắc khó chịu?",
      "opts": [
        "Để ngăn gas phản ứng với vỏ bình sắt",
        "Giúp phát hiện sớm rò rỉ gas để phòng cháy nổ",
        "Để làm tăng nhiệt lượng khi đốt gas",
        "Để gas chuyển sang màu xanh dễ nhìn thấy"
      ],
      "ans": 1,
      "exp": "Propane và butane nguyên chất không màu, không mùi; chất tạo mùi (mercaptan) đóng vai trò cảnh báo an toàn rò rỉ."
    },
    {
      "id": "b23_mc14",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $2,479\\text{ L}$ khí methane ($\\ce{CH4}$, ở đkc). Thể tích khí oxygen ($\\ce{O2}$, ở đkc) cần dùng là bao nhiêu?",
      "opts": [
        "$1,240\\text{ L}$",
        "$2,479\\text{ L}$",
        "$7,437\\text{ L}$",
        "$4,958\\text{ L}$"
      ],
      "ans": 3,
      "exp": "PTHH: $\\ce{CH4 + 2O2 ->[t^\\circ] CO2 + 2H2O}$. Cùng điều kiện đo nên $V_{\\ce{O2}} = 2V_{\\ce{CH4}} = 2 \\cdot 2,479 = 4,958\\text{ L}$."
    },
    {
      "id": "b23_mc15",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $4,4\\text{ g}$ khí propane ($\\ce{C3H8}$, $M = 44$) thu được thể tích khí $\\ce{CO2}$ (ở đkc, $24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$7,437\\text{ L}$",
        "$9,916\\text{ L}$",
        "$2,479\\text{ L}$",
        "$4,958\\text{ L}$"
      ],
      "ans": 0,
      "exp": "$n_{\\ce{C3H8}} = 4,4/44 = 0,1\\text{ mol}$. $\\ce{C3H8 + 5O2 -> 3CO2 + 4H2O} \\Rightarrow n_{\\ce{CO2}} = 0,3\\text{ mol} \\Rightarrow V = 0,3 \\cdot 24,79 = 7,437\\text{ L}$."
    },
    {
      "id": "b23_mc16",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn một alkane X thu được $0,3\\text{ mol }\\ce{CO2}$ và $0,4\\text{ mol }\\ce{H2O}$. Tên gọi của alkane X là gì?",
      "opts": [
        "Butane ($\\ce{C4H10}$)",
        "Ethane ($\\ce{C2H6}$)",
        "Propane ($\\ce{C3H8}$)",
        "Methane ($\\ce{CH4}$)"
      ],
      "ans": 2,
      "exp": "$n_X = n_{\\ce{H2O}} - n_{\\ce{CO2}} = 0,4 - 0,3 = 0,1\\text{ mol} \\Rightarrow$ số nguyên tử C $= \\frac{n_{\\ce{CO2}}}{n_X} = \\frac{0,3}{0,1} = 3 \\Rightarrow \\ce{C3H8}$ (Propane)."
    },
    {
      "id": "b23_mc17",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Chất nào sau đây <strong>không phải</strong> là một alkane?",
      "opts": [
        "$\\ce{CH4}$ (Methane)",
        "$\\ce{C2H4}$",
        "$\\ce{C3H8}$ (Propane)",
        "$\\ce{C4H10}$ (Butane)"
      ],
      "ans": 1,
      "exp": "Alkane có CTTQ $\\ce{C_nH_{2n+2}}$; $\\ce{C2H4}$ thuộc dãy alkene ($\\ce{C_nH_{2n}}$)."
    },
    {
      "id": "b23_mc18",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "NB",
      "q": "Khí sinh học (<strong>biogas</strong>) thu được từ việc ủ kị khí chất thải chăn nuôi có thành phần cháy chủ yếu là alkane nào?",
      "opts": [
        "Propane ($\\ce{C3H8}$)",
        "Ethane ($\\ce{C2H6}$)",
        "Methane ($\\ce{CH4}$)",
        "Butane ($\\ce{C4H10}$)"
      ],
      "ans": 2,
      "exp": "Khí biogas chứa chủ yếu $\\ce{CH4}$ (60–70%), dùng làm nhiên liệu đun nấu rất sạch và tiết kiệm."
    },
    {
      "id": "b23_mc19",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong phản ứng cháy hoàn toàn của propane ($\\ce{C3H8 + 5O2 ->[t^\\circ] 3CO2 + 4H2O}$), khi đốt $1\\text{ mol }\\ce{C3H8}$ thu được số mol $\\ce{CO2}$ và $\\ce{H2O}$ lần lượt là:",
      "opts": [
        "$3\\text{ mol }\\ce{CO2}$ và $4\\text{ mol }\\ce{H2O}$",
        "$5\\text{ mol }\\ce{CO2}$ và $4\\text{ mol }\\ce{H2O}$",
        "$3\\text{ mol }\\ce{CO2}$ và $3\\text{ mol }\\ce{H2O}$",
        "$4\\text{ mol }\\ce{CO2}$ và $3\\text{ mol }\\ce{H2O}$"
      ],
      "ans": 0,
      "exp": "Theo hệ số cân bằng: $1\\text{ mol }\\ce{C3H8} \\to 3\\text{ mol }\\ce{CO2} + 4\\text{ mol }\\ce{H2O}$."
    },
    {
      "id": "b23_mc20",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "TH",
      "q": "Khí nào sau đây <strong>nhẹ hơn không khí</strong> ($M_{\\text{kk}} \\approx 29$) và khi rò rỉ trong hầm lò than thường tích tụ ở phía trần hầm gây nguy cơ nổ khí mỏ?",
      "opts": [
        "Methane ($\\ce{CH4}, M = 16$)",
        "Carbon dioxide ($\\ce{CO2}, M = 44$)",
        "Propane ($\\ce{C3H8}, M = 44$)",
        "Butane ($\\ce{C4H10}, M = 58$)"
      ],
      "ans": 0,
      "exp": "Khí $\\ce{CH4}$ có $M = 16 < 29$ nên nhẹ hơn không khí và bay lên tập trung ở nóc hầm mỏ."
    },
    {
      "id": "b23_mc21",
      "lessonId": "b23",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $3,2\\text{ g}$ khí methane ($\\ce{CH4}, M = 16$) thu được bao nhiêu gam khí $\\ce{CO2}$ ($M = 44$)?",
      "opts": [
        "$8,8\\text{ g}$",
        "$17,6\\text{ g}$",
        "$3,2\\text{ g}$",
        "$4,4\\text{ g}$"
      ],
      "ans": 0,
      "exp": "$n_{\\ce{CH4}} = 3,2/16 = 0,2\\text{ mol} = n_{\\ce{CO2}} \\Rightarrow m_{\\ce{CO2}} = 0,2 \\cdot 44 = 8,8\\text{ g}$."
    },
    {
      "id": "b23_tf01",
      "lessonId": "b23",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét cấu tạo và tính chất của khí <strong>Methane ($\\ce{CH4}$)</strong>:",
      "stmts": [
        {
          "t": "Methane là chất khí không màu, không mùi, ít tan trong nước và nhẹ hơn không khí.",
          "a": true
        },
        {
          "t": "Methane là alkane đơn giản nhất, phân tử gồm 1 nguyên tử C liên kết đơn với 4 nguyên tử H.",
          "a": true
        },
        {
          "t": "Methane làm mất màu dung dịch nước bromine rất nhanh ở nhiệt độ thường.",
          "a": false
        },
        {
          "t": "Khi đốt cháy hoàn toàn trong oxygen, methane tỏa nhiều nhiệt tạo $\\ce{CO2}$ và $\\ce{H2O}$.",
          "a": true
        }
      ],
      "exp": "Methane chỉ có liên kết đơn bền nên không làm mất màu nước bromine.",
      "svg": "chem_alkane_alkene"
    },
    {
      "id": "b23_tf02",
      "lessonId": "b23",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét phản ứng đốt cháy hoàn toàn $5,8\\text{ g}$ khí butane ($\\ce{C4H10}$, $M = 58$) trong oxygen dư (đkc $24,79\\text{ L/mol}$):",
      "stmts": [
        {
          "t": "Số mol khí $\\ce{CO2}$ sinh ra là $0,4\\text{ mol}$ và số mol $\\ce{H2O}$ là $0,5\\text{ mol}$.",
          "a": true
        },
        {
          "t": "Số mol butane đem đốt là $0,1\\text{ mol}$.",
          "a": true
        },
        {
          "t": "Khối lượng nước sinh ra là $18\\text{ g}$.",
          "a": false
        },
        {
          "t": "Thể tích khí $\\ce{O2}$ (đkc) cần dùng là $16,1135\\text{ L}$ ($0,65\\text{ mol}$).",
          "a": true
        }
      ],
      "exp": "$n_{\\ce{H2O}} = 0,5\\text{ mol} \\Rightarrow m_{\\ce{H2O}} = 0,5 \\cdot 18 = 9\\text{ g}$ (không phải $18\\text{ g}$)."
    },
    {
      "id": "b23_tf03",
      "lessonId": "b23",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các ứng dụng thực tiễn của nhóm Alkane trong đời sống:",
      "stmts": [
        {
          "t": "Các alkane mạch dài hơn ở thể lỏng là thành phần chính của xăng, dầu hỏa, dầu diesel.",
          "a": true
        },
        {
          "t": "Các alkane mạch rất dài ở thể rắn dùng làm sáp nến (paraffin) và nhựa đường.",
          "a": true
        },
        {
          "t": "Propane và butane là thành phần chính của khí gas hóa lỏng LPG dùng đun nấu.",
          "a": true
        },
        {
          "t": "Khí methane được dùng làm nguyên liệu trực tiếp để phản ứng trùng hợp tạo nhựa PE.",
          "a": false
        }
      ],
      "exp": "Nhựa PE được tổng hợp bằng phản ứng trùng hợp từ ethylene ($\\ce{C2H4}$, alkene), không phải từ methane."
    },
    {
      "id": "b23_tf04",
      "lessonId": "b23",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét sự an toàn khi sử dụng bếp gas LPG (propane và butane) trong gia đình:",
      "stmts": [
        {
          "t": "Khi gas rò rỉ phải mở rộng cửa thông gió, khóa ngay van bình gas và tuyệt đối không bật công tắc điện hay bật lửa.",
          "a": true
        },
        {
          "t": "Nếu ngửi thấy mùi gas rò rỉ trong bếp, việc đầu tiên cần làm là lập tức bật đèn điện lên cho sáng rồi mới đi khóa van gas.",
          "a": false
        },
        {
          "t": "Do khí gas LPG nặng hơn không khí nên khi rò rỉ thường tập trung ở khu vực thấp sát nền nhà.",
          "a": true
        },
        {
          "t": "Cần đặt bình gas ở vị trí thẳng đứng, nơi thông thoáng, cách xa nguồn nhiệt và ổ cắm điện.",
          "a": true
        }
      ],
      "exp": "Bật công tắc điện tạo tia lửa điện nhỏ có thể kích nổ hỗn hợp khí gas – không khí ngay lập tức."
    },
    {
      "id": "b23_sa01",
      "lessonId": "b23",
      "type": "sa",
      "lvl": "NB",
      "q": "Phân tử alkane có 5 nguyên tử Carbon (Pentane) thì có bao nhiêu nguyên tử Hydrogen?",
      "ans": "12",
      "exp": "Theo công thức $\\ce{C_nH_{2n+2}}$: với $n = 5$ thì số H $= 2\\cdot 5 + 2 = 12$ ($\\ce{C5H12}$).",
      "unit": "nguyên tử H"
    },
    {
      "id": "b23_sa02",
      "lessonId": "b23",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của khí propane ($\\ce{C3H8}$, biết C = 12, H = 1) bằng bao nhiêu g/mol?",
      "ans": "44",
      "exp": "$M = 12\\cdot 3 + 1\\cdot 8 = 44\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b23_sa03",
      "lessonId": "b23",
      "type": "sa",
      "lvl": "TH",
      "q": "Tổng hệ số cân bằng tối giản của tất cả các chất trong phương trình $\\ce{C3H8 + O2 ->[t^\\circ] CO2 + H2O}$ bằng bao nhiêu?",
      "ans": "13",
      "exp": "PTHH: $\\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$. Tổng hệ số $= 1 + 5 + 3 + 4 = 13$."
    },
    {
      "id": "b23_sa04",
      "lessonId": "b23",
      "type": "sa",
      "lvl": "TH",
      "q": "Đốt cháy hoàn toàn $0,2\\text{ mol}$ khí $\\ce{CH4}$ thu được bao nhiêu gam nước ($\\ce{H2O}, M = 18$)?",
      "ans": "7,2",
      "exp": "$n_{\\ce{H2O}} = 2n_{\\ce{CH4}} = 0,4\\text{ mol} \\Rightarrow m_{\\ce{H2O}} = 0,4 \\cdot 18 = 7,2\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b23_sa05",
      "lessonId": "b23",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $3\\text{ g}$ khí ethane ($\\ce{C2H6}, M = 30$) thu được thể tích khí $\\ce{CO2}$ (đkc, $24,79\\text{ L/mol}$) là bao nhiêu lít (làm tròn 2 chữ số thập phân)?",
      "ans": "4,96",
      "exp": "$n_{\\ce{C2H6}} = 0,1\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 0,2\\text{ mol} \\Rightarrow V = 0,2 \\cdot 24,79 = 4,958 \\approx 4,96\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b23_sa06",
      "lessonId": "b23",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn một alkane X thu được $0,2\\text{ mol }\\ce{CO2}$ và $0,25\\text{ mol }\\ce{H2O}$. Số nguyên tử Carbon trong phân tử X là bao nhiêu?",
      "ans": "4",
      "exp": "$n_X = 0,25 - 0,2 = 0,05\\text{ mol} \\Rightarrow n = \\frac{0,2}{0,05} = 4$ ($\\ce{C4H10}$, Butane).",
      "unit": "nguyên tử C"
    },
    {
      "id": "b23_es01",
      "lessonId": "b23",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu khái niệm alkane, viết công thức chung, gọi tên 4 alkane đầu dãy và viết 2 công thức cấu tạo ứng với $\\ce{C4H10}$.",
      "rubric": [
        {
          "step": "Khái niệm & CTTQ: Hydrocarbon mạch hở chỉ có liên kết đơn; $\\ce{C_nH_{2n+2}}$ ($n \\ge 1$).",
          "pts": 0.35
        },
        {
          "step": "Tên 4 alkane: $\\ce{CH4}$ (Methane), $\\ce{C2H6}$ (Ethane), $\\ce{C3H8}$ (Propane), $\\ce{C4H10}$ (Butane).",
          "pts": 0.3
        },
        {
          "step": "2 CTCT của $\\ce{C4H10}$: $\\ce{CH3-CH2-CH2-CH3}$ (mạch không nhánh) và $\\ce{CH3-CH(CH3)-CH3}$ (mạch nhánh).",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b23_es02",
      "lessonId": "b23",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết phương trình hóa học phản ứng cháy hoàn toàn của Methane ($\\ce{CH4}$), Propane ($\\ce{C3H8}$) và Butane ($\\ce{C4H10}$). Giải thích vì sao alkane được dùng làm nhiên liệu phổ biến.",
      "rubric": [
        {
          "step": "Viết đúng và cân bằng 3 PTHH: $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$; $\\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$; $\\ce{2C4H10 + 13O2 -> 8CO2 + 10H2O}$.",
          "pts": 0.6
        },
        {
          "step": "Giải thích: Alkane khi cháy tỏa lượng nhiệt rất lớn, cháy sạch ít muội than nếu đủ oxygen nên dùng rộng rãi làm gas LPG, xăng, dầu.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b23_es03",
      "lessonId": "b23",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Đốt cháy hoàn toàn $4,958\\text{ L}$ khí methane ($\\ce{CH4}$, ở đkc $24,79\\text{ L/mol}$).<br/>a) Tính thể tích khí $\\ce{O2}$ (đkc) và thể tích không khí cần dùng (biết oxygen chiếm $20\\%$ thể tích không khí).<br/>b) Dẫn toàn bộ khí $\\ce{CO2}$ thu được vào dung dịch $\\ce{Ca(OH)2}$ dư, tính khối lượng kết tủa trắng thu được.",
      "rubric": [
        {
          "step": "a) $n_{\\ce{CH4}} = 4,958/24,79 = 0,2\\text{ mol}$. $\\ce{CH4 + 2O2 -> CO2 + 2H2O} \\Rightarrow V_{\\ce{O2}} = 2 \\cdot 4,958 = 9,916\\text{ L}$.",
          "pts": 0.4
        },
        {
          "step": "Thể tích không khí: $V_{\\text{kk}} = 5 \\cdot V_{\\ce{O2}} = 49,58\\text{ L}$.",
          "pts": 0.25
        },
        {
          "step": "b) $n_{\\ce{CO2}} = 0,2\\text{ mol} = n_{\\ce{CaCO3}} \\Rightarrow m_{\\ce{CaCO3}} = 0,2 \\cdot 100 = 20\\text{ g}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b23_es04",
      "lessonId": "b23",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Đốt cháy hoàn toàn $8,8\\text{ g}$ một alkane X thu được $14,874\\text{ L}$ khí $\\ce{CO2}$ (ở đkc $24,79\\text{ L/mol}$). Xác định công thức phân tử và tên gọi của X.",
      "rubric": [
        {
          "step": "Tính $n_{\\ce{CO2}} = \\frac{14,874}{24,79} = 0,6\\text{ mol}$. Đặt CTTQ của X là $\\ce{C_nH_{2n+2}}$.",
          "pts": 0.3
        },
        {
          "step": "Từ tỉ lệ $n_X = \\frac{0,6}{n}$ và $M_X = 14n + 2$, lập phương trình: $\\frac{0,6}{n} \\cdot (14n + 2) = 8,8$.",
          "pts": 0.4
        },
        {
          "step": "Giải ra: $8,4n + 1,2 = 8,8n \\Rightarrow 0,4n = 1,2 \\Rightarrow n = 3 \\Rightarrow$ CTPT là $\\ce{C3H8}$ (Propane).",
          "pts": 0.3
        }
      ]
    }
  ],
  "b24": [
    {
      "id": "b24_mc01",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Alkene</strong> là những hydrocarbon mạch hở mà trong phân tử có đặc điểm cấu tạo nào sau đây?",
      "opts": [
        "Có chứa 1 liên kết ba C≡C",
        "Có chứa 1 liên kết đôi C=C",
        "Có chứa 2 nhóm chức –OH",
        "Chỉ chứa các liên kết đơn C–C"
      ],
      "ans": 1,
      "exp": "Alkene là hydrocarbon mạch hở có 1 liên kết đôi C=C trong phân tử, CTTQ $\\ce{C_nH_{2n}}$ ($n \\ge 2$).",
      "svg": "chem_alkane_alkene"
    },
    {
      "id": "b24_mc02",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tổng quát của dãy đồng đẳng <strong>Alkene</strong> là gì?",
      "opts": [
        "$\\ce{C_nH_{2n}}$ ($n \\ge 2$)",
        "$\\ce{C_nH_{2n}O2}$",
        "$\\ce{C_nH_{2n+2}}$ ($n \\ge 1$)",
        "$\\ce{C_nH_{2n-2}}$ ($n \\ge 2$)"
      ],
      "ans": 0,
      "exp": "Alkene có công thức chung $\\ce{C_nH_{2n}}$ với $n \\ge 2$ (đầu dãy là ethylene $\\ce{C2H4}$)."
    },
    {
      "id": "b24_mc03",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Đặc điểm cấu tạo nào trong phân tử <strong>ethylene ($\\ce{CH2=CH2}$)</strong> làm cho nó dễ tham gia phản ứng cộng và phản ứng trùng hợp?",
      "opts": [
        "Trong liên kết đôi C=C có 1 liên kết kém bền dễ bị đứt ra",
        "Phân tử có khối lượng mol lớn hơn không khí",
        "Phân tử có chứa nguyên tử oxygen",
        "Phân tử chỉ có các liên kết đơn rất bền"
      ],
      "ans": 0,
      "exp": "Liên kết kém bền trong nối đôi C=C dễ đứt ra để cộng thêm nguyên tử/nhóm nguyên tử hoặc nối tiếp thành mạch polymer.",
      "svg": "chem_alkane_alkene"
    },
    {
      "id": "b24_mc04",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Thuốc thử hóa học đơn giản và đặc trưng nhất dùng để phân biệt khí <strong>methane ($\\ce{CH4}$)</strong> và khí <strong>ethylene ($\\ce{C2H4}$)</strong> là gì?",
      "opts": [
        "Dung dịch nước bromine",
        "Dung dịch NaCl bão hòa",
        "Giấy quỳ tím ẩm",
        "Nước cất lạnh"
      ],
      "ans": 0,
      "exp": "Ethylene làm mất màu da cam của dung dịch nước bromine, còn methane không có hiện tượng.",
      "svg": "chem_bromine_test"
    },
    {
      "id": "b24_mc05",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Sản phẩm của phản ứng cộng giữa ethylene ($\\ce{CH2=CH2}$) với dung dịch bromine ($\\ce{Br2}$) là chất nào?",
      "opts": [
        "$\\ce{C2H6} + \\ce{Br2}$",
        "$\\ce{CH2Br-CH2Br}$",
        "$\\ce{CH2=CHBr} + \\ce{HBr}$",
        "$\\ce{CH3-CH2Br}$"
      ],
      "ans": 1,
      "exp": "PTHH phản ứng cộng: $\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$."
    },
    {
      "id": "b24_mc06",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Phản ứng <strong>trùng hợp ethylene</strong> ($\\ce{nCH2=CH2 ->[t^\\circ, p, xt] (-CH2-CH2-)_n}$) tạo ra loại chất dẻo phổ biến nào?",
      "opts": [
        "Poly(vinyl chloride) (nhựa PVC)",
        "Polyethylene (nhựa PE)",
        "Tơ tằm",
        "Cao su thiên nhiên"
      ],
      "ans": 1,
      "exp": "Trùng hợp ethylene tạo nhựa polyethylene (PE) dùng làm túi nylon, màng bọc thực phẩm, bao bì."
    },
    {
      "id": "b24_mc07",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong nông nghiệp, khí ethylene có ứng dụng sinh học đặc biệt nào sau đây?",
      "opts": [
        "Kích thích quả xanh mau chín đều",
        "Diệt trùng nguồn nước ao hồ",
        "Làm phân đạm bón rễ lúa",
        "Làm thuốc diệt cỏ dại"
      ],
      "ans": 0,
      "exp": "Ethylene là hormone thực vật kích thích quả chín nhanh; nhiều loại quả chín như chuối, táo tự giải phóng khí ethylene."
    },
    {
      "id": "b24_mc08",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Phản ứng cộng nước vào ethylene ở nhiệt độ cao, xúc tác acid ($\\ce{CH2=CH2 + H2O ->[t^\\circ, H^+]}$) được dùng trong công nghiệp để điều chế chất nào?",
      "opts": [
        "Acetic acid ($\\ce{CH3COOH}$)",
        "Ethylic alcohol ($\\ce{C2H5OH}$)",
        "Glucose ($\\ce{C6H12O6}$)",
        "Methane ($\\ce{CH4}$)"
      ],
      "ans": 1,
      "exp": "$\\ce{CH2=CH2 + H2O ->[t^\\circ, H^+] C2H5OH}$ là phương pháp sản xuất ethylic alcohol quan trọng trong công nghiệp."
    },
    {
      "id": "b24_mc09",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đốt cháy hoàn toàn bất kì một alkene nào ($\\ce{C_nH_{2n}}$), tỉ lệ số mol giữa $\\ce{CO2}$ và $\\ce{H2O}$ thu được luôn là:",
      "opts": [
        "$n_{\\ce{H2O}} > n_{\\ce{CO2}}$",
        "$n_{\\ce{CO2}} = n_{\\ce{H2O}}$",
        "$n_{\\ce{CO2}} > n_{\\ce{H2O}}$",
        "$n_{\\ce{H2O}} = 2n_{\\ce{CO2}}$"
      ],
      "ans": 1,
      "exp": "$\\ce{C_nH_{2n} + \\frac{3n}{2}O2 ->[t^\\circ] nCO2 + nH2O}$ nên luôn có $n_{\\ce{CO2}} = n_{\\ce{H2O}}$."
    },
    {
      "id": "b24_mc10",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "TH",
      "q": "Để làm sạch khí <strong>methane ($\\ce{CH4}$)</strong> có lẫn tạp chất khí <strong>ethylene ($\\ce{C2H4}$)</strong>, người ta dẫn hỗn hợp khí đi từ từ qua bình đựng lượng dư dung dịch nào?",
      "opts": [
        "Dung dịch nước bromine ($\\ce{Br2}$) dư",
        "Dung dịch HCl dư",
        "Dung dịch NaOH dư",
        "Nước vôi trong $\\ce{Ca(OH)2}$ dư"
      ],
      "ans": 0,
      "exp": "$\\ce{C2H4}$ phản ứng bị giữ lại trong bình nước bromine tạo chất lỏng $\\ce{C2H4Br2}$; khí $\\ce{CH4}$ không phản ứng thoát ra tinh khiết."
    },
    {
      "id": "b24_mc11",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao khi đặt một quả chuối đã chín vàng vào chung túi kín với nải chuối còn xanh thì nải chuối xanh lại chín nhanh hơn bình thường?",
      "opts": [
        "Vì quả chuối chín tiết ra khí $\\ce{Br2}$",
        "Vì quả chuối chín hút hết khí oxygen trong túi",
        "Quả chuối chín tiết khí ethylene làm quả xanh chín",
        "Vì quả chuối chín tỏa ra nhiệt độ $100^\\circ\\text{C}$"
      ],
      "ans": 2,
      "exp": "Quả chín tự sinh ra khí ethylene ($\\ce{C2H4}$), trong túi kín khí này tích tụ kích thích quá trình chín đồng loạt."
    },
    {
      "id": "b24_mc12",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "TH",
      "q": "Chất nào sau đây có công thức phân tử thuộc dãy đồng đẳng alkene (chứa 1 liên kết đôi C=C)?",
      "opts": [
        "Butane ($\\ce{C4H10}$)",
        "Propane ($\\ce{C3H8}$)",
        "Ethane ($\\ce{C2H6}$)",
        "Propene"
      ],
      "ans": 3,
      "exp": "Propene ($\\ce{C3H6}$) thỏa mãn $\\ce{C_nH_{2n}}$ và có 1 liên kết đôi C=C nên là alkene."
    },
    {
      "id": "b24_mc13",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "TH",
      "q": "Dẫn hỗn hợp khí gồm $\\ce{CH4}$ và $\\ce{C2H4}$ qua bình đựng dung dịch nước bromine dư thấy khối lượng bình nước bromine tăng thêm $m\\text{ gam}$. Giá trị $m$ đúng bằng khối lượng của chất nào?",
      "opts": [
        "Khối lượng của khí $\\ce{C2H4}$ đã bị giữ lại phản ứng",
        "Khối lượng của $\\ce{Br2}$ đã phản ứng",
        "Tổng khối lượng của cả $\\ce{CH4}$ và $\\ce{C2H4}$",
        "Khối lượng của khí $\\ce{CH4}$"
      ],
      "ans": 0,
      "exp": "Chỉ $\\ce{C2H4}$ bị hấp thụ vào bình dung dịch $\\ce{Br2}$ tạo sản phẩm lỏng $\\ce{C2H4Br2}$ không bay hơi $\\Rightarrow \\Delta m_{\\text{bình}} = m_{\\ce{C2H4}}$."
    },
    {
      "id": "b24_mc14",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "VD",
      "q": "Dẫn $2,479\\text{ L}$ khí ethylene ($\\ce{C2H4}$, ở đkc $24,79\\text{ L/mol}$) vào dung dịch nước bromine dư. Khối lượng $\\ce{Br2}$ ($M = 160$) đã tham gia phản ứng là bao nhiêu?",
      "opts": [
        "$2,8\\text{ g}$",
        "$32\\text{ g}$",
        "$16\\text{ g}$",
        "$8\\text{ g}$"
      ],
      "ans": 2,
      "exp": "$n_{\\ce{C2H4}} = 2,479/24,79 = 0,1\\text{ mol} = n_{\\ce{Br2}} \\Rightarrow m_{\\ce{Br2}} = 0,1 \\cdot 160 = 16\\text{ g}$."
    },
    {
      "id": "b24_mc15",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "VD",
      "q": "Dẫn $4,958\\text{ L}$ hỗn hợp khí gồm $\\ce{CH4}$ và $\\ce{C2H4}$ (ở đkc) qua bình đựng dung dịch nước bromine dư, thấy khối lượng bình tăng thêm $2,8\\text{ g}$ (C = 12, H = 1). Thành phần phần trăm theo thể tích của $\\ce{C2H4}$ trong hỗn hợp là:",
      "opts": [
        "$40\\%$",
        "$50\\%$",
        "$25\\%$",
        "$75\\%$"
      ],
      "ans": 1,
      "exp": "$n_{\\text{hh}} = 4,958/24,79 = 0,2\\text{ mol}$. $m_{\\ce{C2H4}} = 2,8\\text{ g} \\Rightarrow n_{\\ce{C2H4}} = 2,8/28 = 0,1\\text{ mol} \\Rightarrow \\%V_{\\ce{C2H4}} = \\frac{0,1}{0,2} \\cdot 100\\% = 50\\%$."
    },
    {
      "id": "b24_mc16",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $5,6\\text{ g}$ khí ethylene ($\\ce{C2H4}$, $M = 28$). Thể tích khí oxygen ($\\ce{O2}$, ở đkc $24,79\\text{ L/mol}$) cần dùng là bao nhiêu?",
      "opts": [
        "$4,958\\text{ L}$",
        "$12,395\\text{ L}$",
        "$9,916\\text{ L}$",
        "$14,874\\text{ L}$"
      ],
      "ans": 3,
      "exp": "$n_{\\ce{C2H4}} = 5,6/28 = 0,2\\text{ mol}$. $\\ce{C2H4 + 3O2 -> 2CO2 + 2H2O} \\Rightarrow n_{\\ce{O2}} = 0,6\\text{ mol} \\Rightarrow V = 0,6 \\cdot 24,79 = 14,874\\text{ L}$."
    },
    {
      "id": "b24_mc17",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Alkene đơn giản nhất trong dãy đồng đẳng alkene có công thức phân tử và tên gọi là gì?",
      "opts": [
        "$\\ce{C3H6}$ — Propene",
        "$\\ce{C2H6}$ — Ethane",
        "$\\ce{CH4}$ — Methane",
        "$\\ce{C2H4}$ — Ethylene"
      ],
      "ans": 3,
      "exp": "Vì alkene phải có 1 liên kết đôi C=C nên cần tối thiểu 2 nguyên tử C ($\\ce{C2H4}$ — Ethylene)."
    },
    {
      "id": "b24_mc18",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "NB",
      "q": "Trạng thái vật lí và tính tan của khí ethylene ($\\ce{C2H4}$) ở điều kiện thường là:",
      "opts": [
        "Chất lỏng màu da cam, tan vô hạn trong nước",
        "Chất khí màu vàng lục, mùi hắc",
        "Chất rắn màu trắng, có vị ngọt",
        "Chất khí không màu, không mùi, ít tan trong nước"
      ],
      "ans": 3,
      "exp": "Ethylene là chất khí không màu, không mùi, ít tan trong nước, nhẹ hơn không khí một chút ($28 < 29$)."
    },
    {
      "id": "b24_mc19",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "TH",
      "q": "Phản ứng hóa học nào sau đây là <strong>phản ứng đặc trưng</strong> dùng để phân biệt alkene ($\\ce{C2H4}$) với alkane ($\\ce{CH4}$)?",
      "opts": [
        "Phản ứng cộng làm mất màu dung dịch nước bromine",
        "Phản ứng cháy trong oxygen tạo $\\ce{CO2}$ và $\\ce{H2O}$",
        "Phản ứng với giấy quỳ tím khô",
        "Phản ứng với dung dịch NaOH loãng"
      ],
      "ans": 0,
      "exp": "Cả alkane và alkene đều cháy tạo $\\ce{CO2, H2O}$, nhưng chỉ alkene làm mất màu dung dịch nước bromine."
    },
    {
      "id": "b24_mc20",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi dẫn từ từ khí <strong>propene ($\\ce{CH2=CH-CH3}$)</strong> đi qua dung dịch nước bromine màu da cam, hiện tượng xảy ra là:",
      "opts": [
        "Dung dịch nước bromine bị mất màu da cam",
        "Xuất hiện kết tủa màu trắng",
        "Dung dịch chuyển sang màu xanh tím",
        "Không có hiện tượng gì"
      ],
      "ans": 0,
      "exp": "Propene thuộc dãy alkene có 1 liên kết đôi C=C nên cộng $\\ce{Br2}$ tương tự ethylene làm mất màu nước bromine."
    },
    {
      "id": "b24_mc21",
      "lessonId": "b24",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $0,15\\text{ mol}$ một alkene X thu được $0,45\\text{ mol }\\ce{CO2}$. Công thức phân tử của alkene X là:",
      "opts": [
        "$\\ce{C4H8}$ (Butene)",
        "$\\ce{C2H4}$ (Ethylene)",
        "$\\ce{C3H8}$ (Propane)",
        "$\\ce{C3H6}$ (Propene)"
      ],
      "ans": 3,
      "exp": "Số nguyên tử C $= \\frac{n_{\\ce{CO2}}}{n_X} = \\frac{0,45}{0,15} = 3$. Do X là alkene ($\\ce{C_nH_{2n}}$) $\\Rightarrow \\ce{C3H6}$."
    },
    {
      "id": "b24_tf01",
      "lessonId": "b24",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát thí nghiệm sục khí Methane ($\\ce{CH4}$) và Ethylene ($\\ce{C2H4}$) vào hai ống nghiệm chứa dung dịch nước bromine:",
      "stmts": [
        {
          "t": "Phương trình hóa học là $\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$.",
          "a": true
        },
        {
          "t": "Ở ống nghiệm sục khí $\\ce{CH4}$, nước bromine giữ nguyên màu da cam.",
          "a": true
        },
        {
          "t": "Ở ống nghiệm sục khí $\\ce{C2H4}$, nước bromine bị mất màu da cam.",
          "a": true
        },
        {
          "t": "Cả hai khí đều làm mất màu dung dịch nước bromine như nhau.",
          "a": false
        }
      ],
      "exp": "Chỉ ethylene (alkene có liên kết đôi) mới làm mất màu nước bromine.",
      "svg": "chem_bromine_test"
    },
    {
      "id": "b24_tf02",
      "lessonId": "b24",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét phân tử Ethylene ($\\ce{CH2=CH2}$, $M = 28\\text{ g/mol}$):",
      "stmts": [
        {
          "t": "Khi đốt cháy $1\\text{ mol }\\ce{C2H4}$ chỉ cần $2\\text{ mol }\\ce{O2}$.",
          "a": false
        },
        {
          "t": "Trong phân tử ethylene có 4 liên kết đơn C–H và 1 liên kết đôi C=C.",
          "a": true
        },
        {
          "t": "Ethylene là chất khí không màu, không mùi, ít tan trong nước và nhẹ hơn không khí một chút ($28 < 29$).",
          "a": true
        },
        {
          "t": "Khi đốt cháy hoàn toàn ethylene luôn thu được số mol $\\ce{CO2}$ bằng số mol $\\ce{H2O}$.",
          "a": true
        }
      ],
      "exp": "PTHH: $\\ce{C2H4 + 3O2 ->[t^\\circ] 2CO2 + 2H2O}$ nên $1\\text{ mol }\\ce{C2H4}$ cần đúng $3\\text{ mol }\\ce{O2}$."
    },
    {
      "id": "b24_tf03",
      "lessonId": "b24",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét phản ứng trùng hợp và các ứng dụng công nghiệp của Ethylene:",
      "stmts": [
        {
          "t": "Phản ứng trùng hợp ethylene tạo thành polyethylene (PE) là chất rắn trắng, không tan trong nước, không độc.",
          "a": true
        },
        {
          "t": "Ethylene được dùng để tổng hợp nhiều polymer và kích thích quả chín trong nông nghiệp.",
          "a": true
        },
        {
          "t": "Nhựa PE rất dễ bị vi sinh vật phân hủy nhanh trong đất chỉ sau vài tuần.",
          "a": false
        },
        {
          "t": "Cộng nước vào ethylene có xúc tác acid ở nhiệt độ cao là phương pháp công nghiệp sản xuất ethylic alcohol.",
          "a": true
        }
      ],
      "exp": "Nhựa PE rất khó phân hủy sinh học (tồn tại hàng trăm năm trong môi trường) nên cần áp dụng nguyên tắc 5R."
    },
    {
      "id": "b24_tf04",
      "lessonId": "b24",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho $0,15\\text{ mol}$ khí ethylene ($\\ce{C2H4}$) tác dụng hoàn toàn với dung dịch $\\ce{Br2}$ dư (C = 12, H = 1, Br = 80):",
      "stmts": [
        {
          "t": "Nếu đốt cháy $0,15\\text{ mol }\\ce{C2H4}$ này sẽ thu được $0,15\\text{ mol }\\ce{CO2}$.",
          "a": false
        },
        {
          "t": "Số mol $\\ce{Br2}$ đã phản ứng là $0,15\\text{ mol}$ (tương ứng $24\\text{ g}$).",
          "a": true
        },
        {
          "t": "Khối lượng sản phẩm $\\ce{C2H4Br2}$ ($M = 188$) tạo thành là $28,2\\text{ g}$.",
          "a": true
        },
        {
          "t": "Khối lượng khí ethylene tham gia phản ứng là $4,2\\text{ g}$.",
          "a": true
        }
      ],
      "exp": "Mỗi phân tử $\\ce{C2H4}$ có 2 nguyên tử C nên đốt $0,15\\text{ mol }\\ce{C2H4}$ tạo $0,30\\text{ mol }\\ce{CO2}$."
    },
    {
      "id": "b24_sa01",
      "lessonId": "b24",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của khí ethylene ($\\ce{C2H4}$, C = 12, H = 1) bằng bao nhiêu g/mol?",
      "ans": "28",
      "exp": "$M = 12\\cdot 2 + 1\\cdot 4 = 28\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b24_sa02",
      "lessonId": "b24",
      "type": "sa",
      "lvl": "NB",
      "q": "Một phân tử alkene có 4 nguyên tử Carbon (Butene) thì có bao nhiêu nguyên tử Hydrogen?",
      "ans": "8",
      "exp": "Theo $\\ce{C_nH_{2n}}$: với $n = 4$ thì số H $= 8$ ($\\ce{C4H8}$).",
      "unit": "nguyên tử H"
    },
    {
      "id": "b24_sa03",
      "lessonId": "b24",
      "type": "sa",
      "lvl": "TH",
      "q": "Tổng hệ số cân bằng tối giản của các chất trong phương trình $\\ce{C2H4 + O2 ->[t^\\circ] CO2 + H2O}$ bằng bao nhiêu?",
      "ans": "8",
      "exp": "PTHH: $\\ce{C2H4 + 3O2 -> 2CO2 + 2H2O}$. Tổng hệ số $= 1 + 3 + 2 + 2 = 8$."
    },
    {
      "id": "b24_sa04",
      "lessonId": "b24",
      "type": "sa",
      "lvl": "TH",
      "q": "Một đoạn mạch polymer polyethylene $\\ce{(-CH2-CH2-)_n}$ có khối lượng phân tử trung bình bằng $28\\,000\\text{ amu}$. Hệ số trùng hợp $n$ (số mắt xích) bằng bao nhiêu?",
      "ans": "1000",
      "exp": "Khối lượng 1 mắt xích $\\ce{-CH2-CH2-}$ là $28 \\Rightarrow n = \\frac{28\\,000}{28} = 1000$.",
      "unit": "mắt xích"
    },
    {
      "id": "b24_sa05",
      "lessonId": "b24",
      "type": "sa",
      "lvl": "VD",
      "q": "Cho $2,8\\text{ g}$ khí ethylene ($\\ce{C2H4}, M = 28$) tác dụng hoàn toàn với dung dịch $\\ce{Br2}$ dư. Tính khối lượng sản phẩm $\\ce{C2H4Br2}$ ($M = 188$) thu được (theo gam).",
      "ans": "18,8",
      "exp": "$n_{\\ce{C2H4}} = 0,1\\text{ mol} = n_{\\ce{C2H4Br2}} \\Rightarrow m = 0,1 \\cdot 188 = 18,8\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b24_sa06",
      "lessonId": "b24",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $2,479\\text{ L}$ khí $\\ce{C2H4}$ (ở đkc $24,79\\text{ L/mol}$) thu được bao nhiêu gam khí $\\ce{CO2}$ ($M = 44$)?",
      "ans": "8,8",
      "exp": "$n_{\\ce{C2H4}} = 0,1\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 0,2\\text{ mol} \\Rightarrow m_{\\ce{CO2}} = 0,2 \\cdot 44 = 8,8\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b24_es01",
      "lessonId": "b24",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết phương trình hóa học cho 3 tính chất hóa học đặc trưng của Ethylene ($\\ce{C2H4}$): (1) Phản ứng cháy; (2) Phản ứng cộng dung dịch $\\ce{Br2}$; (3) Phản ứng trùng hợp tạo PE.",
      "rubric": [
        {
          "step": "(1) Phản ứng cháy: $\\ce{C2H4 + 3O2 ->[t^\\circ] 2CO2 + 2H2O}$.",
          "pts": 0.35
        },
        {
          "step": "(2) Phản ứng cộng bromine: $\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$.",
          "pts": 0.35
        },
        {
          "step": "(3) Phản ứng trùng hợp: $\\ce{nCH2=CH2 ->[t^\\circ, p, xt] (-CH2-CH2-)_n}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b24_es02",
      "lessonId": "b24",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày phương pháp hóa học để phân biệt 3 bình khí riêng biệt mất nhãn: <strong>Methane ($\\ce{CH4}$), Ethylene ($\\ce{C2H4}$) và Carbon dioxide ($\\ce{CO2}$)</strong>. Viết PTHH minh họa.",
      "rubric": [
        {
          "step": "Bước 1: Dẫn lần lượt từng khí qua dung dịch nước vôi trong $\\ce{Ca(OH)2}$ dư: khí làm đục nước vôi trong là <strong>$\\ce{CO2}$</strong> ($\\ce{CO2 + Ca(OH)2 -> CaCO3 v + H2O}$).",
          "pts": 0.45
        },
        {
          "step": "Bước 2: Dẫn 2 khí còn lại qua dung dịch nước bromine: khí làm mất màu da cam của nước bromine là <strong>$\\ce{C2H4}$</strong> ($\\ce{C2H4 + Br2 -> C2H4Br2}$).",
          "pts": 0.4
        },
        {
          "step": "Khí không có hiện tượng gì là <strong>$\\ce{CH4}$</strong>.",
          "pts": 0.15
        }
      ]
    },
    {
      "id": "b24_es03",
      "lessonId": "b24",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Dẫn $7,437\\text{ L}$ hỗn hợp khí gồm $\\ce{CH4}$ và $\\ce{C2H4}$ (ở đkc $24,79\\text{ L/mol}$) qua bình đựng dung dịch nước bromine dư. Sau phản ứng hoàn toàn, thấy có $32\\text{ g}$ $\\ce{Br2}$ đã phản ứng (Br = 80).<br/>a) Tính phần trăm thể tích của mỗi khí trong hỗn hợp ban đầu.<br/>b) Nếu đốt cháy hoàn toàn lượng khí thoát ra khỏi bình bromine thì thu được bao nhiêu lít $\\ce{CO2}$ ở đkc?",
      "rubric": [
        {
          "step": "a) $n_{\\text{hh}} = 7,437/24,79 = 0,3\\text{ mol}$. Chỉ $\\ce{C2H4}$ phản ứng với $\\ce{Br2}$: $n_{\\ce{C2H4}} = n_{\\ce{Br2}} = 32/160 = 0,2\\text{ mol}$.",
          "pts": 0.35
        },
        {
          "step": "$n_{\\ce{CH4}} = 0,3 - 0,2 = 0,1\\text{ mol}$. Vậy $\\%V_{\\ce{C2H4}} = \\frac{0,2}{0,3} \\cdot 100\\% \\approx 66,67\\%$; $\\%V_{\\ce{CH4}} \\approx 33,33\\%$.",
          "pts": 0.35
        },
        {
          "step": "b) Khí thoát ra là $0,1\\text{ mol }\\ce{CH4}$. Khi đốt: $\\ce{CH4 + 2O2 -> CO2 + 2H2O} \\Rightarrow n_{\\ce{CO2}} = 0,1\\text{ mol} \\Rightarrow V_{\\ce{CO2}} = 2,479\\text{ L}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b24_es04",
      "lessonId": "b24",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Đốt cháy hoàn toàn $4,2\\text{ g}$ một alkene X ($\\ce{C_nH_{2n}}$) thu được $7,437\\text{ L}$ khí $\\ce{CO2}$ (ở đkc $24,79\\text{ L/mol}$).<br/>a) Tính số mol $\\ce{H2O}$ thu được.<br/>b) Biết tỉ khối hơi của X so với khí hydrogen là $d_{X/\\ce{H2}} = 21$. Xác định công thức phân tử của X.",
      "rubric": [
        {
          "step": "a) Vì X là alkene nên khi cháy $n_{\\ce{H2O}} = n_{\\ce{CO2}} = \\frac{7,437}{24,79} = 0,3\\text{ mol}$.",
          "pts": 0.4
        },
        {
          "step": "b) $M_X = 21 \\cdot 2 = 42\\text{ g/mol}$.",
          "pts": 0.3
        },
        {
          "step": "Từ $M_X = 14n = 42 \\Rightarrow n = 3 \\Rightarrow$ CTPT của X là $\\ce{C3H6}$ (Propene).",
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
