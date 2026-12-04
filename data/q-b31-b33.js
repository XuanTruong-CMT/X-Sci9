/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 5 (Gói 5.11): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 31, Bài 32, Bài 33)
 * Đường dẫn: data/q-b31-b33.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b31": [
    {
      "id": "b31_mc01",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Thành phần nguyên tố hóa học bắt buộc luôn có mặt trong mọi phân tử <strong>protein</strong> là:",
      "opts": [
        "Chỉ gồm C và H",
        "C, H, O, N",
        "Chỉ gồm C, H và O",
        "Chỉ gồm C, O và Cl"
      ],
      "ans": 1,
      "exp": "Khác với lipid và carbohydrate (chỉ có C, H, O), protein luôn có nguyên tố Nitrogen (N)."
    },
    {
      "id": "b31_mc02",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Phân tử protein được cấu tạo từ rất nhiều đơn phân nào sau đây liên kết với nhau bằng liên kết peptide?",
      "opts": [
        "Các phân tử ethylene",
        "Các phân tử glycerol",
        "Các phân tử glucose",
        "Các amino acid"
      ],
      "ans": 3,
      "exp": "Protein là polymer thiên nhiên cấu tạo từ các đơn phân amino acid nối với nhau tạo chuỗi polypeptide."
    },
    {
      "id": "b31_mc03",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi <strong>thủy phân hoàn toàn protein</strong> bằng dung dịch acid, base đun nóng hoặc nhờ xúc tác enzyme, sản phẩm thu được là gì?",
      "opts": [
        "Hỗn hợp các amino acid",
        "Ethylic alcohol và $\\ce{CO2}$",
        "Muối của acid béo và glycerol",
        "Chỉ thu được glucose"
      ],
      "ans": 0,
      "exp": "$\\text{Protein} + \\ce{H2O} \\xrightarrow{\\text{acid/base/enzyme, } t^\\circ} \\text{Hỗn hợp amino acid}$."
    },
    {
      "id": "b31_mc04",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Hiện tượng lòng trắng trứng (albumin) chuyển từ trạng thái lỏng trong suốt sang khối rắn màu trắng đục khi luộc trứng gọi là hiện tượng gì?",
      "opts": [
        "Sự đông tụ protein",
        "Phản ứng xà phòng hóa",
        "Phản ứng lên men",
        "Phản ứng tráng bạc"
      ],
      "ans": 0,
      "exp": "Dưới tác dụng của nhiệt độ cao, acid, base hoặc muối kim loại nặng, protein bị đông tụ thành khối rắn."
    },
    {
      "id": "b31_mc05",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đốt cháy một mẫu <strong>protein</strong> (như sợi tơ tằm, sợi len lông cừu hoặc sợi tóc) trên ngọn lửa, dấu hiệu đặc trưng nhất giúp nhận biết là gì?",
      "opts": [
        "Có mùi khét đặc trưng giống mùi tóc cháy/sừng cháy",
        "Tạo ngọn lửa xanh mờ và không có mùi",
        "Không cháy và làm mất màu nước bromine",
        "Có mùi thơm dịu giống hoa quả chín"
      ],
      "ans": 0,
      "exp": "Protein khi bị phân hủy bởi nhiệt (đốt cháy) luôn tỏa ra khí có mùi khét đặc trưng như tóc cháy.",
      "svg": "chem_protein_polymer"
    },
    {
      "id": "b31_mc06",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm thực phẩm nào sau đây giàu <strong>protein (chất đạm)</strong> nhất trong khẩu phần ăn hằng ngày?",
      "opts": [
        "Dầu ăn, mỡ lợn và bơ thực vật",
        "Gạo trắng, khoai lang và sắn",
        "Đường mía, mật ong và kẹo ngọt",
        "Thịt, cá, trứng, sữa, tôm cua và đậu nành"
      ],
      "ans": 3,
      "exp": "Thịt, cá, trứng, sữa cung cấp đạm động vật; đậu nành và các loại đậu hạt cung cấp đạm thực vật giàu protein."
    },
    {
      "id": "b31_mc07",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong cơ thể sống, chất nào sau đây có bản chất là <strong>protein</strong>?",
      "opts": [
        "Chất béo tích tụ dưới da",
        "Enzyme, kháng thể và hemoglobin",
        "Cellulose ở thành tế bào thực vật",
        "Tinh bột dự trữ trong củ khoai"
      ],
      "ans": 1,
      "exp": "Protein đóng vai trò cấu trúc (cơ, da, tóc), xúc tác (enzyme), bảo vệ (kháng thể) và vận chuyển (hemoglobin)."
    },
    {
      "id": "b31_mc08",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi vắt nước cốt chanh (chứa citric acid) vào cốc sữa tươi, ta thấy sữa bị vón cục. Hiện tượng này là do:",
      "opts": [
        "Acid làm đông tụ protein (casein) có trong sữa",
        "Sữa biến thành chất béo rắn",
        "Chanh phản ứng với nước tạo kết tủa",
        "Acid làm đường sữa kết tinh"
      ],
      "ans": 0,
      "exp": "Protein bị đông tụ khi gặp môi trường acid, base hoặc đun nóng."
    },
    {
      "id": "b31_mc09",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "TH",
      "q": "Để phân biệt nhanh một mảnh vải dệt bằng <strong>tơ tằm tự nhiên</strong> (protein) và một mảnh vải dệt bằng <strong>tơ nylon</strong> (tơ tổng hợp), phương pháp đơn giản nhất là:",
      "opts": [
        "Nhỏ dung dịch iodine lên cả hai mảnh vải",
        "Đốt thử: tơ tằm mùi tóc khét, tơ nylon vón cục cứng",
        "Đo chiều dài của hai mảnh vải",
        "Ngâm cả hai vào nước lạnh xem vải nào tan"
      ],
      "ans": 1,
      "exp": "Đốt cháy là cách thực nghiệm nhanh nhất phân biệt sợi protein (tơ tằm, len) với tơ tổng hợp (nylon, polyester).",
      "svg": "chem_protein_polymer"
    },
    {
      "id": "b31_mc10",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi nấu canh cua đồng, nước lọc cua ban đầu lỏng đục nhưng khi đun sôi thì thịt cua nổi lên thành từng mảng xốp (gạch/riêu cua). Giải thích nào sau đây đúng?",
      "opts": [
        "Do muối ăn kết tủa khi đun nóng",
        "Do tinh bột trong cua trương phồng lên",
        "Do protein trong nước cua bị đông tụ bởi nhiệt",
        "Do vỏ cua tan ra trong nước sôi"
      ],
      "ans": 2,
      "exp": "Protein trong thịt cua đông tụ khi đun nóng tạo các mảng riêu cua."
    },
    {
      "id": "b31_mc11",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong cấp cứu sơ bộ khi một người vô tình nuốt phải muối kim loại nặng độc hại (như $\\ce{Pb^{2+}, Hg^{2+}, Cu^{2+}}$), người ta thường cho uống ngay <strong>lòng trắng trứng sống hoặc sữa tươi</strong> nhằm mục đích gì?",
      "opts": [
        "Protein đông tụ giữ ion kim loại nặng, giảm thấm vào máu",
        "Protein làm tăng tốc độ hấp thụ kim loại nặng",
        "Sữa tươi làm bay hơi kim loại nặng",
        "Protein trung hòa hoàn toàn acid dạ dày thành nước"
      ],
      "ans": 0,
      "exp": "Ion kim loại nặng làm đông tụ protein thành phức không tan, giúp giữ lại độc tố trong dạ dày để kịp thời rửa ruột."
    },
    {
      "id": "b31_mc12",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao khi bảo quản thịt, cá tươi sống trong thời tiết nóng ẩm, nếu không để tủ lạnh thì thịt cá nhanh bị ươn thối và có mùi khó chịu?",
      "opts": [
        "Do protein trong thịt tự chuyển hóa thành tinh bột",
        "Do thịt cá hấp thụ khí $\\ce{CO2}$ trong không khí",
        "Do vi khuẩn phân hủy protein thành các chất bay hơi có mùi hôi",
        "Do protein bay hơi hoàn toàn ở $30^\\circ\\text{C}$"
      ],
      "ans": 2,
      "exp": "Vi sinh vật tiết enzyme phân giải protein sinh ra các hợp chất chứa N và S có mùi ôi thối."
    },
    {
      "id": "b31_mc13",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi giặt quần áo làm bằng <strong>lụa tơ tằm</strong> hoặc <strong>len lông cừu</strong>, vì sao không nên dùng nước quá nóng hoặc xà phòng có tính kiềm quá mạnh?",
      "opts": [
        "Vì tơ tằm tan hoàn toàn trong nước ấm $40^\\circ\\text{C}$",
        "Vì kiềm làm tơ tằm nặng gấp đôi",
        "Vì nước nóng làm tơ tằm chuyển thành nhựa PE",
        "Bản chất protein dễ bị thủy phân làm xơ hỏng vải"
      ],
      "ans": 3,
      "exp": "Liên kết peptide trong protein kém bền trong môi trường kiềm mạnh hoặc acid mạnh đun nóng."
    },
    {
      "id": "b31_mc14",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "VD",
      "q": "Một đoạn chuỗi polypeptide được tạo thành từ 100 phân tử glycine ($\\ce{H2N-CH2-COOH}$, $M = 75$) liên kết với nhau (cứ 2 amino acid nối với nhau tạo 1 liên kết peptide và tách ra 1 phân tử $\\ce{H2O}$). Số phân tử nước tách ra và khối lượng phân tử của đoạn mạch đó lần lượt là:",
      "opts": [
        "$99$ phân tử $\\ce{H2O}$ và $7500\\text{ amu}$",
        "$99$ phân tử $\\ce{H2O}$ và $5718\\text{ amu}$",
        "$100$ phân tử $\\ce{H2O}$ và $7500\\text{ amu}$",
        "$50$ phân tử $\\ce{H2O}$ và $6600\\text{ amu}$"
      ],
      "ans": 1,
      "exp": "100 amino acid nối thành mạch hở tạo $99$ liên kết peptide (tách $99\\ce{H2O}$): $M = 100 \\cdot 75 - 99 \\cdot 18 = 7500 - 1782 = 5718\\text{ amu}$."
    },
    {
      "id": "b31_mc15",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "VD",
      "q": "Một phân tử hemoglobin (protein vận chuyển oxygen trong máu người) có khối lượng phân tử khoảng $68\\,000\\text{ amu}$ và chứa $4$ nguyên tử sắt (Fe = 56). Phần trăm khối lượng của nguyên tố sắt trong hemoglobin xấp xỉ bằng bao nhiêu?",
      "opts": [
        "$0,33\\%$",
        "$3,30\\%$",
        "$1,65\\%$",
        "$0,08\\%$"
      ],
      "ans": 0,
      "exp": "$m_{\\ce{Fe}} = 4 \\cdot 56 = 224\\text{ amu} \\Rightarrow \\%\\ce{Fe} = \\frac{224}{68\\,000} \\cdot 100\\% \\approx 0,329\\% \\approx 0,33\\%$."
    },
    {
      "id": "b31_mc16",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "VD",
      "q": "Một người trưởng thành nặng $60\\text{ kg}$ cần nạp trung bình $1,0\\text{ g}$ protein cho mỗi kilôgam cân nặng mỗi ngày. Nếu $100\\text{ g}$ thịt ức gà nạc chứa $24\\text{ g}$ protein thì ăn $150\\text{ g}$ ức gà sẽ đáp ứng được bao nhiêu phần trăm nhu cầu protein cả ngày của người đó?",
      "opts": [
        "$40\\%$",
        "$60\\%$",
        "$24\\%$",
        "$75\\%$"
      ],
      "ans": 1,
      "exp": "Nhu cầu ngày $= 60\\text{ g}$. Lượng protein từ $150\\text{ g}$ ức gà $= 1,5 \\cdot 24 = 36\\text{ g} \\Rightarrow \\frac{36}{60} \\cdot 100\\% = 60\\%$."
    },
    {
      "id": "b31_mc17",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Khác với chất béo và carbohydrate (chỉ gồm C, H, O), trong mọi phân tử <strong>protein</strong> luôn có thêm nguyên tố hóa học đặc trưng nào?",
      "opts": [
        "Chlorine (Cl)",
        "Natri (Na)",
        "Nitrogen (N)",
        "Silicon (Si)"
      ],
      "ans": 2,
      "exp": "Protein luôn chứa ít nhất 4 nguyên tố C, H, O, N (có thể có thêm S, P, Fe...)."
    },
    {
      "id": "b31_mc18",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong bữa ăn hằng ngày, nhóm thực phẩm thực vật nào sau đây là nguồn cung cấp <strong>protein (chất đạm)</strong> dồi dào nhất?",
      "opts": [
        "Dầu ăn tinh luyện",
        "Đậu nành, đậu phụ và các loại đậu hạt",
        "Nước lọc và muối ăn",
        "Đường cát trắng và mật ong"
      ],
      "ans": 1,
      "exp": "Đậu nành và các loại đậu hạt rất giàu protein thực vật."
    },
    {
      "id": "b31_mc19",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "TH",
      "q": "Hiện tượng làm đậu phụ bằng cách cho nước chua (acid) vào sữa đậu nành đang nóng dựa trên tính chất nào của protein?",
      "opts": [
        "Phản ứng lên men rượu",
        "Phản ứng cộng bromine",
        "Sự đông tụ protein do acid và nhiệt độ",
        "Phản ứng tráng bạc"
      ],
      "ans": 2,
      "exp": "Protein đậu nành đông tụ thành óc đậu khi gặp nhiệt và acid/muối."
    },
    {
      "id": "b31_mc20",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi nhỏ một ít dung dịch $\\ce{CuSO4}$ (hoặc giấm ăn) vào ống nghiệm chứa dung dịch lòng trắng trứng loãng rồi lắc đều, hiện tượng quan sát được là:",
      "opts": [
        "Không có hiện tượng gì",
        "Lòng trắng trứng bốc cháy ngay lập tức",
        "Có khí $\\ce{H2}$ thoát ra mãnh liệt",
        "Lòng trắng trứng bị đông tụ tạo kết tủa đục"
      ],
      "ans": 3,
      "exp": "Acid và muối kim loại nặng đều làm đông tụ protein."
    },
    {
      "id": "b31_mc21",
      "lessonId": "b31",
      "type": "mc",
      "lvl": "VD",
      "q": "Khi đốt cháy thử 2 sợi vải: Sợi (1) cháy có mùi khét như tóc cháy, tro đen dễ bóp vụn; Sợi (2) cháy chảy vón cục cứng màu đen, không có mùi tóc cháy. Kết luận nào đúng?",
      "opts": [
        "Sợi (1) là tơ tằm/len; Sợi (2) là tơ tổng hợp",
        "Sợi (1) là tơ nylon; Sợi (2) là tơ tằm",
        "Cả hai sợi đều là protein",
        "Cả hai sợi đều là sợi bông cellulose"
      ],
      "ans": 0,
      "exp": "Mùi khét tóc cháy là dấu hiệu nhận biết đặc trưng nhất của sợi có bản chất protein (tơ tằm, len lông cừu)."
    },
    {
      "id": "b31_tf01",
      "lessonId": "b31",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét cấu tạo và tính chất hóa học của <strong>Protein</strong>:",
      "stmts": [
        {
          "t": "Protein luôn chứa 4 nguyên tố cơ bản C, H, O, N (có thể thêm S, P, Fe...).",
          "a": true
        },
        {
          "t": "Đơn phân cấu tạo nên phân tử protein là các amino acid.",
          "a": true
        },
        {
          "t": "Khi đốt cháy protein không tạo ra mùi gì đặc biệt và cho tro màu trắng tan hết trong nước.",
          "a": false
        },
        {
          "t": "Protein bị đông tụ khi đun nóng hoặc khi tác dụng với acid, base, muối kim loại nặng.",
          "a": true
        }
      ],
      "exp": "Khi đốt cháy protein luôn có mùi khét đặc trưng giống mùi tóc cháy/sừng cháy.",
      "svg": "chem_protein_polymer"
    },
    {
      "id": "b31_tf02",
      "lessonId": "b31",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét 4 hiện tượng thực tế trong đời sống gắn liền với tính chất của protein:",
      "stmts": [
        {
          "t": "Sữa chua đông đặc lại do vi khuẩn lactic lên men tạo acid lactic làm đông tụ protein trong sữa.",
          "a": true
        },
        {
          "t": "Nước mắm truyền thống được tạo ra nhờ quá trình ủ chượp cá biển (enzyme thủy phân protein cá thành hỗn hợp amino acid có vị ngọt đạm).",
          "a": true
        },
        {
          "t": "Lòng trắng trứng khi luộc chín bị đông tụ là do tinh bột trong trứng hút nước.",
          "a": false
        },
        {
          "t": "Làm đậu phụ (tào phớ) bằng cách cho nước chua (acid) hoặc thạch cao vào sữa đậu nành nóng là ứng dụng sự đông tụ protein.",
          "a": true
        }
      ],
      "exp": "Lòng trắng trứng chứa chủ yếu nước và protein (albumin), đông tụ do biến tính protein bởi nhiệt."
    },
    {
      "id": "b31_tf03",
      "lessonId": "b31",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh 3 nhóm đại phân tử dinh dưỡng chính: Tinh bột (Carbohydrate), Chất béo (Lipid) và Protein:",
      "stmts": [
        {
          "t": "Trong 3 nhóm trên, chỉ có protein luôn chứa nguyên tố Nitrogen (N).",
          "a": true
        },
        {
          "t": "Cả ba đều là hợp chất hữu cơ cung cấp năng lượng và vật chất cho cơ thể sống.",
          "a": true
        },
        {
          "t": "Khi thủy phân hoàn toàn bằng enzyme tiêu hóa: tinh bột tạo glucose, chất béo tạo acid béo + glycerol, protein tạo các amino acid.",
          "a": true
        },
        {
          "t": "Cả ba chất đều cho màu xanh tím đặc trưng khi nhỏ dung dịch iodine ($\\ce{I2}$).",
          "a": false
        }
      ],
      "exp": "Chỉ tinh bột mới tạo màu xanh tím với dung dịch $\\ce{I2}$."
    },
    {
      "id": "b31_tf04",
      "lessonId": "b31",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét thí nghiệm phân biệt 3 mẫu chất lỏng/dung dịch không màu mất nhãn: <em>Hồ tinh bột, Dung dịch glucose, Lòng trắng trứng pha loãng</em>:",
      "stmts": [
        {
          "t": "Ống nghiệm còn lại là dung dịch glucose (kiểm chứng bằng phản ứng tráng bạc với $\\ce{AgNO3/NH3}$).",
          "a": true
        },
        {
          "t": "Không thể phân biệt lòng trắng trứng và hồ tinh bột bằng cách đun nóng.",
          "a": false
        },
        {
          "t": "Đun sôi nhẹ 3 ống nghiệm: ống nghiệm xuất hiện kết tủa đông tụ màu trắng đục là lòng trắng trứng (protein).",
          "a": true
        },
        {
          "t": "Nhỏ dung dịch iodine ($\\ce{I2}$) vào 2 ống còn lại: ống chuyển màu xanh tím là hồ tinh bột.",
          "a": true
        }
      ],
      "exp": "Đun nóng làm lòng trắng trứng đông tụ thành mảng trắng đục rõ rệt, còn hồ tinh bột không đông tụ."
    },
    {
      "id": "b31_sa01",
      "lessonId": "b31",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong phân tử protein luôn có tối thiểu mấy nguyên tố hóa học cơ bản (C, H, O, N)?",
      "ans": "4",
      "exp": "4 nguyên tố cơ bản luôn có mặt trong protein là C, H, O và N.",
      "unit": "nguyên tố"
    },
    {
      "id": "b31_sa02",
      "lessonId": "b31",
      "type": "sa",
      "lvl": "TH",
      "q": "Một phân tử protein có $100$ đơn phân amino acid liên kết thành 1 chuỗi mạch hở thì có bao nhiêu liên kết peptide?",
      "ans": "99",
      "exp": "Chuỗi mạch hở gồm $n$ amino acid có $(n - 1) = 99$ liên kết peptide.",
      "unit": "liên kết"
    },
    {
      "id": "b31_sa03",
      "lessonId": "b31",
      "type": "sa",
      "lvl": "TH",
      "q": "Khối lượng mol phân tử của amino acid đơn giản nhất là glycine ($\\ce{H2N-CH2-COOH}$, C = 12, H = 1, O = 16, N = 14) bằng bao nhiêu g/mol?",
      "ans": "75",
      "exp": "$M = 14 + 2 + 12 + 2 + 12 + 32 + 1 = 75\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b31_sa04",
      "lessonId": "b31",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong danh sách 5 chất: <em>lòng trắng trứng, tơ tằm, sợi bông, tóc người, tơ nylon</em> — có bao nhiêu chất có bản chất là <strong>protein</strong>?",
      "ans": "3",
      "exp": "Lòng trắng trứng, tơ tằm và tóc người (3 chất) là protein; sợi bông là cellulose, tơ nylon là polymer tổng hợp.",
      "unit": "chất"
    },
    {
      "id": "b31_sa05",
      "lessonId": "b31",
      "type": "sa",
      "lvl": "VD",
      "q": "Nếu $100\\text{ g}$ đậu phụ chứa $10\\text{ g}$ protein và $1\\text{ quả trứng gà}$ chứa $6\\text{ g}$ protein, thì bữa ăn gồm $150\\text{ g}$ đậu phụ và $2\\text{ quả trứng gà}$ cung cấp tổng cộng bao nhiêu gam protein?",
      "ans": "27",
      "exp": "$1,5 \\cdot 10 + 2 \\cdot 6 = 15 + 12 = 27\\text{ g}$ protein.",
      "unit": "g"
    },
    {
      "id": "b31_sa06",
      "lessonId": "b31",
      "type": "sa",
      "lvl": "VD",
      "q": "Thủy phân hoàn toàn $1\\text{ mol}$ một đoạn mạch chứa $50$ mắt xích glycine cần dùng tối thiểu bao nhiêu gam nước ($M = 18$)?",
      "ans": "882",
      "exp": "Đoạn mạch 50 mắt xích có $49$ liên kết peptide $\\Rightarrow$ cần $49\\text{ mol }\\ce{H2O} \\Rightarrow m_{\\ce{H2O}} = 49 \\cdot 18 = 882\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b31_es01",
      "lessonId": "b31",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu thành phần nguyên tố, đặc điểm cấu tạo phân tử và 3 tính chất hóa học đặc trưng của <strong>Protein</strong>.",
      "rubric": [
        {
          "step": "Thành phần & cấu tạo: Chứa C, H, O, N (có thể thêm S, P, Fe...); polymer thiên nhiên cấu tạo từ nhiều đơn phân amino acid nối bằng liên kết peptide.",
          "pts": 0.4
        },
        {
          "step": "3 tính chất: (1) Phản ứng thủy phân (acid/base/enzyme, $t^\\circ$) tạo hỗn hợp amino acid; (2) Sự đông tụ dưới tác dụng nhiệt, acid, base, muối kim loại nặng; (3) Đốt cháy có mùi khét đặc trưng (mùi tóc cháy).",
          "pts": 0.6
        }
      ]
    },
    {
      "id": "b31_es02",
      "lessonId": "b31",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích 3 hiện tượng quen thuộc sau trong đời sống bằng kiến thức về Protein:<br/>a) Nấu canh cua thấy thịt cua nổi thành mảng.<br/>b) Làm nước mắm cá có vị ngọt đậm đà.<br/>c) Phân biệt lụa tơ tằm thật với lụa nylon nhân tạo.",
      "rubric": [
        {
          "step": "a) Khi đun nóng, protein hòa tan trong nước lọc cua bị đông tụ bởi nhiệt tạo mảng riêu cua nổi lên.",
          "pts": 0.35
        },
        {
          "step": "b) Quá trình ủ cá nhờ enzyme thủy phân protein thịt cá thành hỗn hợp các amino acid (như glutamic acid) tạo vị ngọt đạm tự nhiên.",
          "pts": 0.35
        },
        {
          "step": "c) Đốt thử sợi vải: tơ tằm (protein) cháy có mùi khét như tóc cháy, tro đen dễ vỡ vụn; tơ nylon vón cục nhựa cứng, không có mùi tóc cháy.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b31_es03",
      "lessonId": "b31",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trình bày phương pháp hóa học để phân biệt 3 ống nghiệm không nhãn đựng riêng biệt 3 dung dịch: <strong>Hồ tinh bột, Dung dịch glucose và Dung dịch lòng trắng trứng</strong>.",
      "rubric": [
        {
          "step": "Bước 1: Đun nóng nhẹ cả 3 ống nghiệm (hoặc nhỏ vài giọt acid mạnh) — ống xuất hiện kết tủa đông tụ màu trắng đục là <strong>lòng trắng trứng</strong> (protein).",
          "pts": 0.35
        },
        {
          "step": "Bước 2: Nhỏ dung dịch iodine ($\\ce{I2}$) vào 2 ống còn lại — ống chuyển màu xanh tím là <strong>hồ tinh bột</strong>.",
          "pts": 0.35
        },
        {
          "step": "Bước 3: Ống còn lại là <strong>glucose</strong> (có thể kiểm chứng bằng phản ứng tráng bạc với $\\ce{AgNO3/NH3}$ đun nóng tạo lớp bạc sáng).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b31_es04",
      "lessonId": "b31",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Giải thích vai trò sinh học quan trọng của protein đối với học sinh đang tuổi dậy thì. Nếu một học sinh ăn chay trường hoàn toàn không ăn thịt cá trứng sữa thì cần bổ sung protein từ những nguồn thực phẩm thực vật nào để không bị thiếu hụt amino acid thiết yếu?",
      "rubric": [
        {
          "step": "Vai trò: Protein xây dựng tế bào mới, phát triển cơ bắp, chiều cao, tổng hợp hormone tăng trưởng, enzyme tiêu hóa và kháng thể miễn dịch.",
          "pts": 0.5
        },
        {
          "step": "Nguồn đạm thực vật thay thế: Đậu nành và chế phẩm (đậu phụ, sữa đậu nành), các loại đậu hạt (đậu xanh, đậu đen, đậu lăng), hạt dinh dưỡng (óc chó, hạnh nhân, vừng, lạc), nấm và ngũ cốc nguyên cám kết hợp đa dạng để đủ các amino acid thiết yếu.",
          "pts": 0.5
        }
      ]
    }
  ],
  "b32": [
    {
      "id": "b32_mc01",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Polymer</strong> là những hợp chất có đặc điểm cấu tạo phân tử nào sau đây?",
      "opts": [
        "Chỉ tồn tại ở trạng thái khí",
        "Phân tử rất lớn gồm nhiều mắt xích lặp lại",
        "Khối lượng phân tử nhỏ dưới $100\\text{ amu}$",
        "Chỉ gồm 2 nguyên tử liên kết với nhau"
      ],
      "ans": 1,
      "exp": "Polymer là đại phân tử được tạo nên từ rất nhiều mắt xích (hệ số polymer hóa $n$ rất lớn)."
    },
    {
      "id": "b32_mc02",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm chất nào sau đây chỉ gồm toàn các <strong>polymer thiên nhiên</strong>?",
      "opts": [
        "Tinh bột, cellulose, tơ tằm, cao su thiên nhiên",
        "Cellulose, nhựa PVC, tơ tằm, polystyren",
        "Tinh bột, nhựa PE, sợi bông, nhựa PP",
        "Nhựa PE, nhựa PVC, tơ nylon, cao su buna"
      ],
      "ans": 0,
      "exp": "Tinh bột, cellulose, protein (tơ tằm, len), cao su thiên nhiên có sẵn trong tự nhiên."
    },
    {
      "id": "b32_mc03",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm chất nào sau đây chỉ gồm toàn các <strong>polymer tổng hợp</strong> do con người điều chế?",
      "opts": [
        "Glucose, saccharose, nhựa PE, tơ nylon",
        "Tơ tằm, len lông cừu, nhựa PP, PVC",
        "Polyethylene (PE), Polypropylene (PP), Poly (PVC), tơ nylon",
        "Tinh bột, cellulose, nhựa PE, cao su thiên nhiên"
      ],
      "ans": 2,
      "exp": "PE, PP, PVC, tơ nylon đều là polymer tổng hợp bằng phản ứng hóa học trong công nghiệp."
    },
    {
      "id": "b32_mc04",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Polymer <strong>Polyethylene (PE)</strong> có công thức cấu tạo là $\\ce{(-CH2-CH2-)_n}$ được tổng hợp trực tiếp bằng phản ứng trùng hợp monomer nào?",
      "opts": [
        "Ethane ($\\ce{C2H6}$)",
        "Propylene ($\\ce{CH2=CH-CH3}$)",
        "Ethylene ($\\ce{CH2=CH2}$)",
        "Methane ($\\ce{CH4}$)"
      ],
      "ans": 2,
      "exp": "$\\ce{nCH2=CH2 ->[t^\\circ, p, xt] (-CH2-CH2-)_n}$."
    },
    {
      "id": "b32_mc05",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Loại vật liệu polymer nào có đặc tính nổi bật là <strong>tính đàn hồi cao</strong> (kéo giãn rồi trở lại hình dạng ban đầu), không thấm nước và cách điện tốt?",
      "opts": [
        "Chất dẻo giòn",
        "Cao su",
        "Thủy tinh",
        "Đồ gốm sứ"
      ],
      "ans": 1,
      "exp": "Cao su (thiên nhiên và tổng hợp) nổi bật về tính đàn hồi, dùng làm lốp xe, đệm, găng tay, dây thun."
    },
    {
      "id": "b32_mc06",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Vật liệu composite</strong> được tạo thành bằng cách tổ hợp hai thành phần cơ bản nào?",
      "opts": [
        "Hỗn hợp cát trắng và nước lạnh",
        "Vật liệu nền và vật liệu cốt",
        "Hai loại khí trộn lẫn với nhau",
        "Chỉ gồm duy nhất một loại nhựa PE tinh khiết"
      ],
      "ans": 1,
      "exp": "Composite = vật liệu nền + vật liệu cốt $\\Rightarrow$ cho vật liệu siêu nhẹ, siêu bền, chịu nhiệt/chịu lực vượt trội."
    },
    {
      "id": "b32_mc07",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Loại nhựa nhiệt dẻo phổ biến nào có công thức $\\ce{(-CH2-CHCl-)_n}$ được dùng rộng rãi để chế tạo <strong>ống dẫn nước, vỏ bọc dây điện</strong>?",
      "opts": [
        "PE — Polyethylene",
        "Tinh bột",
        "PVC — Poly",
        "PP — Polypropylene"
      ],
      "ans": 2,
      "exp": "PVC cứng, bền, cách điện tốt nên rất phổ biến làm ống nước và vỏ bọc cách điện dây cáp."
    },
    {
      "id": "b32_mc08",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong nguyên tắc <strong>5R</strong> nhằm giảm thiểu ô nhiễm rác thải nhựa, chữ <strong>Refuse</strong> có nghĩa là gì?",
      "opts": [
        "Mua thêm nhiều túi nylon mới mỗi ngày",
        "Từ chối dùng sản phẩm nhựa dùng một lần",
        "Đốt bỏ toàn bộ rác thải nhựa ngoài trời",
        "Chôn lấp rác thải nhựa xuống bờ biển"
      ],
      "ans": 1,
      "exp": "Nguyên tắc 5R: Renew (Làm mới) – Refuse (Từ chối) – Reduce (Tiết giảm) – Reuse (Tái sử dụng) – Recycle (Tái chế).",
      "svg": "chem_protein_polymer"
    },
    {
      "id": "b32_mc09",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "TH",
      "q": "Monomer dùng để trùng hợp tạo ra nhựa <strong>Polypropylene (PP)</strong> $\\ce{(-CH2-CH(CH3)-)_n}$ (dùng làm hộp đựng thực phẩm chịu nhiệt, ống hút, dây thừng) là chất nào?",
      "opts": [
        "Methane ($\\ce{CH4}$)",
        "Ethylene ($\\ce{CH2=CH2}$)",
        "Propane ($\\ce{CH3-CH2-CH3}$)",
        "Propene / Propylene ($\\ce{CH2=CH-CH3}$)"
      ],
      "ans": 3,
      "exp": "Trùng hợp propene ($\\ce{CH2=CH-CH3}$) bẻ nối đôi tạo mạch $\\ce{(-CH2-CH(CH3)-)_n}$."
    },
    {
      "id": "b32_mc10",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao rác thải nhựa tổng hợp (túi nylon PE, chai PET, ống nhựa PVC) lại gây ra vấn nạn <strong>'ô nhiễm trắng'</strong> nghiêm trọng trên toàn cầu?",
      "opts": [
        "Vì chúng tự phát nổ dưới ánh nắng Mặt Trời",
        "Vì vi khuẩn phân hủy chúng chỉ trong 24 giờ",
        "Rất khó phân hủy và vỡ thành vi nhựa vào chuỗi thức ăn",
        "Vì chúng tan rất nhanh trong nước mưa gây axit hóa đất"
      ],
      "ans": 2,
      "exp": "Độ bền hóa học quá cao khiến nhựa tồn lưu hàng trăm năm trong đất và đại dương, tạo hạt vi nhựa đe dọa sinh vật và sức khỏe người."
    },
    {
      "id": "b32_mc11",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao tuyệt đối <strong>không nên đốt rác thải nhựa PVC</strong> (ống nhựa, áo mưa, vỏ dây điện) lộ thiên tại khu dân cư?",
      "opts": [
        "Vì đốt PVC tạo ra phân bón cho cây",
        "Vì đốt PVC chỉ sinh ra khí oxygen",
        "Đốt PVC sinh khí độc HCl và dioxin gây ô nhiễm nặng",
        "Vì nhựa PVC không cháy được ở mọi nhiệt độ"
      ],
      "ans": 2,
      "exp": "PVC chứa nguyên tố Chlorine (Cl), khi đốt ở nhiệt độ không kiểm soát phát thải khí acid HCl ăn mòn và dioxin cực độc."
    },
    {
      "id": "b32_mc12",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "TH",
      "q": "Vật liệu <strong>composite cốt sợi carbon</strong> ngày càng được ưu tiên thay thế kim loại trong chế tạo thân máy bay, xe đua và khung vợt cầu lông cao cấp là nhờ ưu điểm nào?",
      "opts": [
        "Giá thành rẻ hơn đất sét",
        "Nhẹ nhưng độ bền cơ học và chống ăn mòn rất cao",
        "Dễ bị gỉ sét trong không khí ẩm",
        "Nặng gấp 5 lần thép"
      ],
      "ans": 1,
      "exp": "Composite sợi carbon kết hợp độ dẻo dai của nền nhựa và độ bền siêu nhẹ của cốt sợi carbon."
    },
    {
      "id": "b32_mc13",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "TH",
      "q": "Hành động nào sau đây thể hiện đúng cả hai chữ <strong>Reduce (Tiết giảm)</strong> và <strong>Reuse (Tái sử dụng)</strong> trong nguyên tắc 5R?",
      "opts": [
        "Mang bình nước cá nhân và túi vải dùng nhiều lần",
        "Vứt chai nhựa chung với rác thức ăn thừa",
        "Đốt túi nylon sau vườn nhà",
        "Dùng 3 lớp túi nylon để bọc một hộp cơm rồi bỏ đi ngay"
      ],
      "ans": 0,
      "exp": "Dùng túi vải và bình nước cá nhân giúp trực tiếp tiết giảm và tái sử dụng, cắt giảm mạnh lượng nhựa thải ra môi trường.",
      "svg": "chem_protein_polymer"
    },
    {
      "id": "b32_mc14",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "VD",
      "q": "Một phân tử polymer polypropylene (PP) có khối lượng phân tử bằng $42\\,000\\text{ amu}$ (mắt xích $\\ce{-CH2-CH(CH3)-}$ có $M = 42$). Hệ số trùng hợp $n$ của phân tử PP này là:",
      "opts": [
        "$420$",
        "$1000$",
        "$500$",
        "$1500$"
      ],
      "ans": 1,
      "exp": "$n = \\frac{42\\,000}{42} = 1000$ mắt xích."
    },
    {
      "id": "b32_mc15",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "VD",
      "q": "Trùng hợp $5,6\\text{ tấn}$ khí ethylene ($\\ce{C2H4}$) với hiệu suất phản ứng đạt $85\\%$. Khối lượng nhựa PE thu được là bao nhiêu tấn?",
      "opts": [
        "$4,20\\text{ tấn}$",
        "$5,60\\text{ tấn}$",
        "$6,59\\text{ tấn}$",
        "$4,76\\text{ tấn}$"
      ],
      "ans": 3,
      "exp": "Phản ứng trùng hợp bảo toàn khối lượng ($100\\%$ khối lượng ethylene chuyển thành PE): $m_{\\text{PE}} = 5,6 \\cdot 85\\% = 4,76\\text{ tấn}$."
    },
    {
      "id": "b32_mc16",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "VD",
      "q": "Một phân tử nhựa PVC $\\ce{(-CH2-CHCl-)_n}$ có hệ số trùng hợp $n = 800$ (C = 12, H = 1, Cl = 35,5). Khối lượng phân tử của đoạn mạch PVC đó bằng bao nhiêu amu?",
      "opts": [
        "$62\\,500\\text{ amu}$",
        "$33\\,600\\text{ amu}$",
        "$50\\,000\\text{ amu}$",
        "$22\\,400\\text{ amu}$"
      ],
      "ans": 2,
      "exp": "Khối lượng 1 mắt xích $\\ce{C2H3Cl} = 24 + 3 + 35,5 = 62,5 \\Rightarrow M = 800 \\cdot 62,5 = 50\\,000\\text{ amu}$."
    },
    {
      "id": "b32_mc17",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong 5 chữ R của nguyên tắc <strong>5R</strong> giảm thiểu rác thải nhựa, chữ <strong>Reuse</strong> có nghĩa là gì?",
      "opts": [
        "Đốt cháy rác nhựa thành tro",
        "Mua thêm nhiều túi nylon hơn",
        "Vứt bỏ ngay sau một lần dùng",
        "Tái sử dụng đồ vật nhiều lần trước khi bỏ đi"
      ],
      "ans": 3,
      "exp": "5R gồm: Renew (Làm mới), Refuse (Từ chối), Reduce (Tiết giảm), Reuse (Tái sử dụng), Recycle (Tái chế)."
    },
    {
      "id": "b32_mc18",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "NB",
      "q": "Vật liệu nào sau đây là <strong>polymer thiên nhiên</strong>?",
      "opts": [
        "Nhựa PVC",
        "Nhựa PP",
        "Cao su thiên nhiên và sợi bông",
        "Nhựa PE"
      ],
      "ans": 2,
      "exp": "Cao su thiên nhiên, sợi bông, tinh bột, tơ tằm là polymer có sẵn trong tự nhiên."
    },
    {
      "id": "b32_mc19",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhựa nào sau đây có khả năng chịu nhiệt tốt hơn nhựa PE, không độc nên rất hay được dùng sản xuất <strong>hộp đựng thực phẩm, nắp chai và bình sữa</strong>?",
      "opts": [
        "Polypropylene (PP)",
        "Nhựa đường",
        "Cao su lưu hóa",
        "Poly(vinyl chloride) (PVC)"
      ],
      "ans": 0,
      "exp": "Nhựa PP ($\\ce{(-CH2-CH(CH3)-)_n}$) bền nhiệt tốt hơn PE và an toàn cho bao bì thực phẩm."
    },
    {
      "id": "b32_mc20",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "TH",
      "q": "Hành động nào sau đây góp phần trực tiếp thực hiện chữ <strong>Recycle (Tái chế)</strong> trong trường học?",
      "opts": [
        "Đốt túi nylon trong góc sân trường",
        "Vứt lẫn chai nhựa vào thùng rác thực phẩm ướt",
        "Chôn hộp xốp xuống bồn cây",
        "Rửa sơ, phân loại chai nhựa, giấy vào thùng tái chế"
      ],
      "ans": 3,
      "exp": "Phân loại rác sạch tại nguồn là điều kiện tiên quyết để quy trình tái chế đạt hiệu quả cao."
    },
    {
      "id": "b32_mc21",
      "lessonId": "b32",
      "type": "mc",
      "lvl": "VD",
      "q": "Khi đi siêu thị mua hộp nhựa đựng đồ ăn nóng dùng trong lò vi sóng, loại vật liệu nào sau đây được khuyến cáo an toàn và chịu nhiệt tốt nhất trong các loại nhựa thông dụng?",
      "opts": [
        "Nhựa PVC chứa nhiều chlorine dễ giải phóng chất độc",
        "Nhựa PP chịu nhiệt tốt và an toàn thực phẩm",
        "Màng túi nylon mỏng dùng một lần không ghi nhãn",
        "Ống nhựa dẫn nước thải công nghiệp tái chế"
      ],
      "ans": 1,
      "exp": "Nhựa PP (số 5) chịu nhiệt tốt (~100–130°C) và an toàn cho hộp đựng thực phẩm hơn PVC hay túi PE mỏng."
    },
    {
      "id": "b32_tf01",
      "lessonId": "b32",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét phân loại và ví dụ của các loại vật liệu Polymer thông dụng:",
      "stmts": [
        {
          "t": "Cao su có tính đàn hồi cao, không thấm nước, cách điện tốt.",
          "a": true
        },
        {
          "t": "Tinh bột và cellulose thuộc nhóm polymer tổng hợp nhân tạo.",
          "a": false
        },
        {
          "t": "Tơ là vật liệu polymer dạng sợi dài, mảnh và bền (gồm tơ thiên nhiên như bông, tơ tằm và tơ tổng hợp như nylon).",
          "a": true
        },
        {
          "t": "Chất dẻo tiêu biểu gồm PE, PP, PVC có tính dẻo, dễ tạo hình khi đun nóng.",
          "a": true
        }
      ],
      "exp": "Tinh bột và cellulose là các polymer THIÊN NHIÊN có sẵn trong thực vật."
    },
    {
      "id": "b32_tf02",
      "lessonId": "b32",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát nguyên tắc <strong>5R</strong> giảm thiểu rác thải nhựa trong hình họa:",
      "stmts": [
        {
          "t": "Phân loại rác thải nhựa sạch (chai PET, hộp PP) tại nguồn giúp tăng hiệu quả tái chế (Recycle).",
          "a": true
        },
        {
          "t": "5R là viết tắt của: Renew – Refuse – Reduce – Reuse – Recycle.",
          "a": true
        },
        {
          "t": "Mọi loại rác thải nhựa khi vứt xuống biển đều tự tan hoàn toàn trong nước mặn sau 1 tháng.",
          "a": false
        },
        {
          "t": "Nhựa sinh học phân hủy hoàn toàn từ tinh bột ngô/bã mía giúp giảm áp lực rác thải nhựa dùng một lần.",
          "a": true
        }
      ],
      "exp": "Nhựa tổng hợp không tan trong nước biển, tồn tại hàng trăm năm và vỡ thành vi nhựa đầu độc hệ sinh thái biển.",
      "svg": "chem_protein_polymer"
    },
    {
      "id": "b32_tf03",
      "lessonId": "b32",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét cấu tạo và ứng dụng của 3 loại nhựa thông dụng PE, PP và PVC:",
      "stmts": [
        {
          "t": "PE điều chế từ ethylene ($\\ce{C2H4}$), dùng làm túi đựng, màng bọc thực phẩm, bao bì.",
          "a": true
        },
        {
          "t": "PVC chứa nguyên tố Chlorine trong mắt xích ($\\ce{C2H3Cl}$), dùng làm ống nước, vỏ bọc dây điện.",
          "a": true
        },
        {
          "t": "PP điều chế từ propylene ($\\ce{C3H6}$), chịu nhiệt tốt hơn PE nên dùng làm hộp thực phẩm, nắp chai, ống hút.",
          "a": true
        },
        {
          "t": "Cả PE, PP và PVC đều tan rất tốt trong nước nóng.",
          "a": false
        }
      ],
      "exp": "Cả PE, PP và PVC đều không tan trong nước và hầu hết dung môi thông thường."
    },
    {
      "id": "b32_tf04",
      "lessonId": "b32",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét vật liệu <strong>Composite</strong> trong công nghiệp hiện đại:",
      "stmts": [
        {
          "t": "Composite được tạo nên bằng cách kết hợp vật liệu nền (polymer) và vật liệu cốt (sợi thủy tinh, sợi carbon...).",
          "a": true
        },
        {
          "t": "Composite được ứng dụng làm vỏ tàu thuyền, cánh tuabin điện gió, thân máy bay và vật liệu xây dựng nhẹ.",
          "a": true
        },
        {
          "t": "Tính chất cơ học của composite vượt trội hơn hẳn từng vật liệu thành phần đứng riêng lẻ.",
          "a": true
        },
        {
          "t": "Vật liệu composite chỉ là một tên gọi khác của kim loại sắt nguyên chất.",
          "a": false
        }
      ],
      "exp": "Composite là vật liệu tổ hợp nhiều pha (nền + cốt), không phải đơn chất kim loại."
    },
    {
      "id": "b32_sa01",
      "lessonId": "b32",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol của một mắt xích $\\ce{-CH2-CH2-}$ trong nhựa PE bằng bao nhiêu g/mol?",
      "ans": "28",
      "exp": "$M_{\\text{mắt xích}} = 12\\cdot 2 + 1\\cdot 4 = 28\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b32_sa02",
      "lessonId": "b32",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol của một mắt xích $\\ce{-CH2-CH(CH3)-}$ trong nhựa PP bằng bao nhiêu g/mol?",
      "ans": "42",
      "exp": "$M_{\\text{mắt xích}} = 12\\cdot 3 + 1\\cdot 6 = 42\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b32_sa03",
      "lessonId": "b32",
      "type": "sa",
      "lvl": "TH",
      "q": "Một phân tử nhựa PE có khối lượng phân tử $56\\,000\\text{ amu}$. Hệ số trùng hợp $n$ của phân tử PE này bằng bao nhiêu?",
      "ans": "2000",
      "exp": "$n = \\frac{56\\,000}{28} = 2000$.",
      "unit": "mắt xích"
    },
    {
      "id": "b32_sa04",
      "lessonId": "b32",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong danh sách 5 polymer: <em>tinh bột, nhựa PE, tơ tằm, nhựa PVC, cao su thiên nhiên</em> — có bao nhiêu <strong>polymer thiên nhiên</strong>?",
      "ans": "3",
      "exp": "Tinh bột, tơ tằm và cao su thiên nhiên (3 chất) là polymer thiên nhiên; PE và PVC là polymer tổng hợp.",
      "unit": "chất"
    },
    {
      "id": "b32_sa05",
      "lessonId": "b32",
      "type": "sa",
      "lvl": "VD",
      "q": "Để sản xuất $4,2\\text{ tấn}$ nhựa PP từ khí propylene ($\\ce{C3H6}$) với hiệu suất phản ứng trùng hợp đạt $80\\%$, cần dùng bao nhiêu tấn khí propylene?",
      "ans": "5,25",
      "exp": "$m_{\\text{propylene}} = \\frac{4,2}{0,8} = 5,25\\text{ tấn}$.",
      "unit": "tấn"
    },
    {
      "id": "b32_sa06",
      "lessonId": "b32",
      "type": "sa",
      "lvl": "VD",
      "q": "Tính phần trăm khối lượng của nguyên tố Chlorine (Cl = 35,5) trong nhựa PVC $\\ce{(-CH2-CHCl-)_n}$ (làm tròn 1 chữ số thập phân).",
      "ans": "56,8",
      "exp": "$M_{\\text{mắt xích}} = 62,5 \\Rightarrow \\%\\ce{Cl} = \\frac{35,5}{62,5} \\cdot 100\\% = 56,8\\%$.",
      "unit": "%"
    },
    {
      "id": "b32_es01",
      "lessonId": "b32",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu khái niệm polymer, phân loại polymer theo nguồn gốc (lấy 2 ví dụ mỗi loại) và viết phương trình phản ứng trùng hợp tổng hợp PE và PP.",
      "rubric": [
        {
          "step": "Khái niệm: Hợp chất có khối lượng phân tử rất lớn gồm nhiều mắt xích (monomer) liên kết lặp đi lặp lại.",
          "pts": 0.3
        },
        {
          "step": "Phân loại: Polymer thiên nhiên (tinh bột, cellulose, tơ tằm, cao su thiên nhiên) và Polymer tổng hợp (PE, PP, PVC, tơ nylon).",
          "pts": 0.35
        },
        {
          "step": "PTHH: $\\ce{nCH2=CH2 ->[t^\\circ, p, xt] (-CH2-CH2-)_n}$ và $\\ce{nCH2=CH-CH3 ->[t^\\circ, p, xt] (-CH2-CH(CH3)-)_n}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b32_es02",
      "lessonId": "b32",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt 4 loại vật liệu polymer thông dụng (Chất dẻo, Tơ, Cao su, Composite) về đặc tính nổi bật nhất và nêu 1 ứng dụng tiêu biểu cho từng loại.",
      "rubric": [
        {
          "step": "Chất dẻo: có tính dẻo, dễ tạo hình (VD: PE làm túi/màng bọc, PVC làm ống nước).",
          "pts": 0.25
        },
        {
          "step": "Tơ: dạng sợi mảnh, mềm, bền (VD: bông, tơ tằm, nylon dệt vải may mặc).",
          "pts": 0.25
        },
        {
          "step": "Cao su: tính đàn hồi cao, cách điện, không thấm nước (VD: lốp xe, găng tay).",
          "pts": 0.25
        },
        {
          "step": "Composite: tổ hợp nền polymer + cốt sợi (carbon, thủy tinh), siêu nhẹ siêu bền (VD: vỏ máy bay, tàu thuyền, cánh điện gió).",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b32_es03",
      "lessonId": "b32",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trình bày ý nghĩa của <strong>5 chữ R (Renew – Refuse – Reduce – Reuse – Recycle)</strong> trong giảm thiểu ô nhiễm rác thải nhựa và đề xuất 3 việc làm cụ thể mà học sinh lớp 9 có thể thực hiện ngay tại trường học.",
      "rubric": [
        {
          "step": "Giải thích đúng 5R: Renew (làm mới/thay bằng vật liệu thân thiện), Refuse (từ chối nhựa dùng 1 lần), Reduce (tiết giảm), Reuse (tái sử dụng), Recycle (phân loại tái chế).",
          "pts": 0.5
        },
        {
          "step": "Nêu 3 việc làm cụ thể: (1) Mang bình nước cá nhân thay chai nhựa; (2) Hạn chế mua đồ ăn đựng hộp xốp/ống hút nhựa dùng 1 lần; (3) Phân loại vỏ chai nhựa sạch vào thùng rác tái chế của trường.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b32_es04",
      "lessonId": "b32",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Từ $247,9\\text{ m}^3$ khí ethylene ($\\ce{C2H4}$, đo ở đkc $24,79\\text{ L/mol}$), người ta tiến hành trùng hợp thu được nhựa PE với hiệu suất $90\\%$.<br/>a) Tính khối lượng nhựa PE thu được (theo kg).<br/>b) Nếu mỗi túi nylon nặng trung bình $5\\text{ g}$ thì lượng nhựa PE trên sản xuất được bao nhiêu chiếc túi?",
      "rubric": [
        {
          "step": "a) Đổi $247,9\\text{ m}^3 = 247\\,900\\text{ L} \\Rightarrow n_{\\ce{C2H4}} = \\frac{247\\,900}{24,79} = 10\\,000\\text{ mol} = 10\\text{ kmol}$.",
          "pts": 0.35
        },
        {
          "step": "Khối lượng ethylene $= 10\\,000 \\cdot 28 = 280\\,000\\text{ g} = 280\\text{ kg} \\Rightarrow m_{\\text{PE}} = 280 \\cdot 90\\% = 252\\text{ kg}$.",
          "pts": 0.35
        },
        {
          "step": "b) Số chiếc túi sản xuất được: $\\frac{252\\,000\\text{ g}}{5\\text{ g/túi}} = 50\\,400$ chiếc túi.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b33": [
    {
      "id": "b33_mc01",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguyên tố hóa học nào chiếm <strong>tỉ lệ khối lượng lớn nhất</strong> trong lớp vỏ Trái Đất (~$46,1\\%$)?",
      "opts": [
        "Oxygen (O)",
        "Silicon (Si)",
        "Aluminium (Al)",
        "Iron (Fe)"
      ],
      "ans": 0,
      "exp": "Thứ tự 4 nguyên tố phổ biến nhất vỏ Trái Đất: O (46,1%) > Si (28,2%) > Al (8,23%) > Fe (5,63%).",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b33_mc02",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Kim loại</strong> nào chiếm tỉ lệ khối lượng lớn nhất trong lớp vỏ Trái Đất (~$8,23\\%$)?",
      "opts": [
        "Aluminium",
        "Gold (Au — Vàng)",
        "Iron (Fe — Sắt)",
        "Copper (Cu — Đồng)"
      ],
      "ans": 0,
      "exp": "Bẫy hay gặp: Nguyên tố nhiều nhất là Oxygen (phi kim), còn KIM LOẠI nhiều nhất vỏ Trái Đất là Nhôm (Al = 8,23%), đứng thứ hai mới là Sắt (Fe = 5,63%).",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b33_mc03",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguyên tố hóa học đứng <strong>thứ hai</strong> về hàm lượng khối lượng trong vỏ Trái Đất (~$28,2\\%$), là thành phần chủ yếu của cát và đất sét là:",
      "opts": [
        "Carbon (C)",
        "Calcium (Ca)",
        "Nitrogen (N)",
        "Silicon (Si)"
      ],
      "ans": 3,
      "exp": "Silicon chiếm 28,2% khối lượng vỏ Trái Đất (chủ yếu ở dạng $\\ce{SiO2}$ và các khoáng vật silicate)."
    },
    {
      "id": "b33_mc04",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong lớp vỏ Trái Đất, phần lớn các nguyên tố hóa học tồn tại chủ yếu ở dạng hợp chất nào?",
      "opts": [
        "Hoàn toàn ở dạng khí hòa tan",
        "Chủ yếu ở dạng acid mạnh",
        "Hoàn toàn ở dạng đơn chất kim loại tự do",
        "Các oxide và muối"
      ],
      "ans": 3,
      "exp": "Các nguyên tố trong vỏ Trái Đất chủ yếu tồn tại ở dạng oxide ($\\ce{SiO2, Al2O3, Fe2O3}$) và muối (silicate, $\\ce{CaCO3, NaCl}$)."
    },
    {
      "id": "b33_mc05",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Thành phần hóa học chính của <strong>cát trắng (thạch anh)</strong> là hợp chất oxide nào?",
      "opts": [
        "Iron(III) oxide ($\\ce{Fe2O3}$)",
        "Silicon dioxide ($\\ce{SiO2}$)",
        "Calcium oxide ($\\ce{CaO}$)",
        "Aluminium oxide ($\\ce{Al2O3}$)"
      ],
      "ans": 1,
      "exp": "Cát thạch anh có thành phần chính là $\\ce{SiO2}$."
    },
    {
      "id": "b33_mc06",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Quặng <strong>bauxite</strong> — nguồn tài nguyên khoáng sản quan trọng có trữ lượng rất lớn ở vùng Tây Nguyên Việt Nam — chứa thành phần chính là chất nào?",
      "opts": [
        "Aluminium oxide ($\\ce{Al2O3}$)",
        "Sodium chloride ($\\ce{NaCl}$)",
        "Iron(III) oxide ($\\ce{Fe2O3}$)",
        "Calcium carbonate ($\\ce{CaCO3}$)"
      ],
      "ans": 0,
      "exp": "Quặng bauxite giàu $\\ce{Al2O3}$, là nguyên liệu chính để sản xuất nhôm."
    },
    {
      "id": "b33_mc07",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong lớp vỏ Trái Đất, hai nguyên tố <strong>Oxygen và Silicon</strong> cộng lại chiếm gần bao nhiêu phần trăm khối lượng?",
      "opts": [
        "Khoảng $15\\%$",
        "Dưới $10\\%$",
        "Gần $75\\%$",
        "Khoảng $30\\%$"
      ],
      "ans": 2,
      "exp": "O (46,1%) và Si (28,2%) chiếm tới 74,3% (gần 3/4) tổng khối lượng vỏ Trái Đất."
    },
    {
      "id": "b33_mc08",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Tài nguyên khoáng sản trong vỏ Trái Đất thuộc loại tài nguyên nào?",
      "opts": [
        "Chỉ là chất thải công nghiệp",
        "Tài nguyên tái tạo nhanh sau mỗi mùa mưa",
        "Tài nguyên vô tận, tự sinh ra mỗi ngày",
        "Tài nguyên hữu hạn, không tái tạo nhanh được"
      ],
      "ans": 3,
      "exp": "Khoáng sản hình thành qua hàng triệu năm địa chất nên là tài nguyên hữu hạn, cần khai thác tiết kiệm và hợp lí."
    },
    {
      "id": "b33_mc09",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "TH",
      "q": "Lợi ích lớn nhất về mặt <strong>năng lượng</strong> của việc thu gom và <strong>tái chế phế liệu nhôm</strong> (lon nước ngọt, khung nhôm cũ) so với sản xuất nhôm mới từ quặng bauxite là gì?",
      "opts": [
        "Tiết kiệm khoảng $95\\%$ điện năng và giảm $\\ce{CO2}$",
        "Không tiết kiệm được năng lượng nào mà còn tốn điện hơn",
        "Chỉ giúp giảm 1% điện năng",
        "Làm tăng lượng rác thải chôn lấp"
      ],
      "ans": 0,
      "exp": "Điện phân nóng chảy $\\ce{Al2O3}$ tiêu tốn điện năng khổng lồ, còn nấu chảy tái chế phế liệu nhôm chỉ cần nhiệt độ ~$660^\\circ\\text{C}$, tiết kiệm ~95% năng lượng."
    },
    {
      "id": "b33_mc10",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "TH",
      "q": "Việc khai thác khoáng sản (quặng sắt, than đá, đá vôi, cát sỏi) quá mức và không có quy hoạch sẽ gây ra hệ lụy môi trường trực tiếp nào?",
      "opts": [
        "Cạn kiệt khoáng sản, sạt lở, ô nhiễm bụi và nước",
        "Làm tăng đa dạng sinh học rừng nguyên sinh",
        "Giúp ngăn chặn hoàn toàn lũ lụt",
        "Làm tăng độ phì nhiêu của đất nông nghiệp"
      ],
      "ans": 0,
      "exp": "Khai thác bừa bãi tàn phá cảnh quan, gây sạt lở, ô nhiễm nước thải mỏ và cạn kiệt nguồn tài nguyên cho thế hệ tương lai."
    },
    {
      "id": "b33_mc11",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "TH",
      "q": "Hợp chất nào sau đây thuộc nhóm <strong>muối</strong> phổ biến trong tự nhiên (có nhiều trong nước biển hoặc núi đá)?",
      "opts": [
        "$\\ce{NaCl}$ (muối ăn) và $\\ce{CaCO3}$",
        "$\\ce{O2}$ và $\\ce{N2}$",
        "$\\ce{SiO2}$ và $\\ce{Fe2O3}$",
        "$\\ce{Al2O3}$ và $\\ce{Fe3O4}$"
      ],
      "ans": 0,
      "exp": "$\\ce{NaCl}$ là muối halide (trong nước biển, mỏ muối), $\\ce{CaCO3}$ là muối carbonate (trong núi đá vôi); $\\ce{SiO2, Fe2O3, Al2O3}$ là oxide."
    },
    {
      "id": "b33_mc12",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong đời sống, <strong>sắt (Fe)</strong> được sử dụng làm vật liệu kết cấu phổ biến sớm hơn và nhiều hơn nhôm dù nhôm (8,23%) có hàm lượng trong vỏ Trái Đất cao hơn sắt (5,63%)?",
      "opts": [
        "Vì nhôm không dẫn nhiệt",
        "Vì nhôm không tồn tại trong vỏ Trái Đất",
        "Sắt dễ tách bằng nhiệt luyện, nhôm cần điện phân nóng chảy",
        "Vì sắt nhẹ hơn nhôm và rẻ hơn cát"
      ],
      "ans": 2,
      "exp": "Tách sắt bằng lò nhiệt luyện đã có từ thời cổ đại; tách nhôm bằng điện phân nóng chảy chỉ phát triển từ cuối thế kỉ XIX."
    },
    {
      "id": "b33_mc13",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhóm vật liệu nào sau đây có thể thu gom, phân loại và <strong>tái chế nhiều lần</strong> rất hiệu quả để bảo vệ tài nguyên vỏ Trái Đất?",
      "opts": [
        "Xăng dầu đã đốt cháy trong động cơ",
        "Than đá đã đốt thành tro bụi",
        "Kim loại, thủy tinh và giấy",
        "Khí gas đã cháy thành $\\ce{CO2}$"
      ],
      "ans": 2,
      "exp": "Kim loại, thủy tinh và giấy là những vật liệu có giá trị tái chế tuần hoàn rất cao."
    },
    {
      "id": "b33_mc14",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong $1000\\text{ tấn}$ đất đá trung bình của lớp vỏ Trái Đất (lấy hàm lượng chuẩn SGK: O = $46,1\\%$, Si = $28,2\\%$, Al = $8,23\\%$, Fe = $5,63\\%$), khối lượng nguyên tố <strong>Nhôm (Al)</strong> lớn hơn khối lượng nguyên tố <strong>Sắt (Fe)</strong> bao nhiêu tấn?",
      "opts": [
        "$2,6\\text{ tấn}$",
        "$82,3\\text{ tấn}$",
        "$26\\text{ tấn}$",
        "$56,3\\text{ tấn}$"
      ],
      "ans": 2,
      "exp": "$m_{\\ce{Al}} = 82,3\\text{ tấn}$; $m_{\\ce{Fe}} = 56,3\\text{ tấn} \\Rightarrow \\Delta m = 82,3 - 56,3 = 26\\text{ tấn}$."
    },
    {
      "id": "b33_mc15",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "VD",
      "q": "Giả sử sản xuất $1\\text{ tấn}$ nhôm mới từ quặng bauxite cần $15\\,000\\text{ kWh}$ điện năng, còn tái chế $1\\text{ tấn}$ nhôm phế liệu tiết kiệm được $95\\%$ điện năng. Lượng điện năng cần để tái chế $1\\text{ tấn}$ nhôm phế liệu chỉ khoảng:",
      "opts": [
        "$14\\,250\\text{ kWh}$",
        "$1500\\text{ kWh}$",
        "$750\\text{ kWh}$",
        "$3000\\text{ kWh}$"
      ],
      "ans": 2,
      "exp": "Chỉ cần $5\\%$ điện năng ban đầu: $15\\,000 \\cdot 5\\% = 750\\text{ kWh}$."
    },
    {
      "id": "b33_mc16",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "VD",
      "q": "Một mỏ quặng chứa $60\\%$ $\\ce{Al2O3}$ ($M = 102$). Để có đủ nguyên liệu sản xuất $54\\text{ tấn}$ nhôm nguyên chất (Al = 27, hiệu suất điện phân $100\\%$), cần khai thác tối thiểu bao nhiêu tấn quặng bauxite đó?",
      "opts": [
        "$204\\text{ tấn}$",
        "$61,2\\text{ tấn}$",
        "$170\\text{ tấn}$",
        "$102\\text{ tấn}$"
      ],
      "ans": 2,
      "exp": "$54\\text{ tấn Al}$ cần $102\\text{ tấn }\\ce{Al2O3} \\Rightarrow m_{\\text{quặng}} = \\frac{102}{0,6} = 170\\text{ tấn}$."
    },
    {
      "id": "b33_mc17",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Bốn nguyên tố chiếm tỉ lệ khối lượng lớn nhất trong lớp vỏ Trái Đất xếp theo thứ tự <strong>giảm dần</strong> là:",
      "opts": [
        "Fe > Al > Si > O",
        "Al > Fe > O > Si",
        "O > Si > Al > Fe",
        "Si > O > Fe > Al"
      ],
      "ans": 2,
      "exp": "Thứ tự chuẩn SGK: O (46,1%) > Si (28,2%) > Al (8,23%) > Fe (5,63%)."
    },
    {
      "id": "b33_mc18",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại đứng <strong>thứ hai</strong> về hàm lượng khối lượng trong lớp vỏ Trái Đất (~$5,63\\%$, chỉ sau Nhôm) là kim loại nào?",
      "opts": [
        "Đồng (Cu)",
        "Vàng (Au)",
        "Bạc (Ag)",
        "Sắt (Fe)"
      ],
      "ans": 3,
      "exp": "Al (8,23%) là kim loại nhiều nhất, tiếp theo là Fe (5,63%)."
    },
    {
      "id": "b33_mc19",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "TH",
      "q": "Quặng <strong>hematite</strong> (giàu $\\ce{Fe2O3}$) và cát trắng thạch anh (giàu $\\ce{SiO2}$) đều chứa các nguyên tố tồn tại dưới dạng hợp chất vô cơ nào?",
      "opts": [
        "Oxide",
        "Base tan",
        "Hợp chất hữu cơ",
        "Acid"
      ],
      "ans": 0,
      "exp": "$\\ce{Fe2O3}$ và $\\ce{SiO2}$ đều thuộc nhóm hợp chất oxide phổ biến trong vỏ Trái Đất."
    },
    {
      "id": "b33_mc20",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "TH",
      "q": "Giải pháp quan trọng nào cần thực hiện sau khi kết thúc khai thác một mỏ khoáng sản lộ thiên để bảo vệ môi trường?",
      "opts": [
        "Xả thẳng nước thải chứa bùn quặng ra sông",
        "San lấp an toàn và trồng phủ xanh lại cây",
        "Bỏ hoang hố sâu không rào chắn",
        "Đốt rác thải nhựa lấp đầy khu mỏ"
      ],
      "ans": 1,
      "exp": "Hoàn nguyên môi trường giúp phục hồi thảm thực vật, chống xói mòn sạt lở và giữ gìn nguồn nước."
    },
    {
      "id": "b33_mc21",
      "lessonId": "b33",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong $500\\text{ tấn}$ đất đá vỏ Trái Đất trung bình (chứa $46,1\\%$ O và $28,2\\%$ Si theo khối lượng), tổng khối lượng của hai nguyên tố Oxygen và Silicon bằng bao nhiêu tấn?",
      "opts": [
        "$441,0\\text{ tấn}$",
        "$141,0\\text{ tấn}$",
        "$371,5\\text{ tấn}$",
        "$230,5\\text{ tấn}$"
      ],
      "ans": 2,
      "exp": "Tổng % (O + Si) $= 46,1\\% + 28,2\\% = 74,3\\% \\Rightarrow m = 500 \\cdot 74,3\\% = 371,5\\text{ tấn}$."
    },
    {
      "id": "b33_tf01",
      "lessonId": "b33",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát biểu đồ hàm lượng phần trăm khối lượng các nguyên tố trong lớp vỏ Trái Đất:",
      "stmts": [
        {
          "t": "Silicon là nguyên tố đứng thứ hai ($28,2\\%$).",
          "a": true
        },
        {
          "t": "Sắt (Fe) là kim loại chiếm tỉ lệ khối lượng cao nhất trong lớp vỏ Trái Đất.",
          "a": false
        },
        {
          "t": "Bốn nguyên tố O, Si, Al, Fe cộng lại chiếm gần $88,2\\%$ khối lượng vỏ Trái Đất.",
          "a": true
        },
        {
          "t": "Oxygen là nguyên tố chiếm tỉ lệ khối lượng cao nhất ($46,1\\%$).",
          "a": true
        }
      ],
      "exp": "Kim loại chiếm tỉ lệ khối lượng cao nhất trong vỏ Trái Đất là Nhôm (Al = 8,23%), cao hơn Sắt (Fe = 5,63%).",
      "svg": "chem_crust_carbon"
    },
    {
      "id": "b33_tf02",
      "lessonId": "b33",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét dạng tồn tại của các nguyên tố hóa học trong lớp vỏ Trái Đất:",
      "stmts": [
        {
          "t": "Kim loại Natri (Na) và Kali (K) tồn tại chủ yếu ở dạng đơn chất tự do trên mặt đất.",
          "a": false
        },
        {
          "t": "Quặng hematite giàu $\\ce{Fe2O3}$ và quặng bauxite giàu $\\ce{Al2O3}$.",
          "a": true
        },
        {
          "t": "Cát thạch anh có thành phần chính là oxide $\\ce{SiO2}$.",
          "a": true
        },
        {
          "t": "Đá vôi có thành phần chính là muối carbonate $\\ce{CaCO3}$.",
          "a": true
        }
      ],
      "exp": "Na và K hoạt động cực mạnh nên trong tự nhiên chỉ tồn tại ở dạng hợp chất (như muối $\\ce{NaCl, KCl}$)."
    },
    {
      "id": "b33_tf03",
      "lessonId": "b33",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét vai trò của việc khai thác hợp lí và tái chế tài nguyên khoáng sản:",
      "stmts": [
        {
          "t": "Tái chế giúp tiết kiệm năng lượng sản xuất và giảm lượng rác thải đổ ra bãi rác.",
          "a": true
        },
        {
          "t": "Sau khi khai thác mỏ lộ thiên xong, cần thực hiện hoàn nguyên môi trường (san lấp, trồng lại cây xanh).",
          "a": true
        },
        {
          "t": "Khoáng sản trong lòng đất có thể tự tái sinh nhanh nên cần khai thác xuất khẩu thô càng nhanh càng tốt.",
          "a": false
        },
        {
          "t": "Tái chế kim loại, thủy tinh, giấy giúp giảm tốc độ cạn kiệt mỏ khoáng sản.",
          "a": true
        }
      ],
      "exp": "Khoáng sản không tái tạo được trong thời gian ngắn; cần chế biến sâu và sử dụng tiết kiệm, bền vững."
    },
    {
      "id": "b33_tf04",
      "lessonId": "b33",
      "type": "tf",
      "lvl": "VD",
      "q": "Một trường học tổ chức chương trình <em>'Thu gom vỏ lon nhôm và giấy vụn tái chế'</em> thu được $20\\text{ kg}$ vỏ lon nhôm sạch:",
      "stmts": [
        {
          "t": "Phân loại riêng vỏ lon nhôm, chai nhựa và giấy vụn ngay từ lớp học giúp nâng cao tỉ lệ tái chế thành công.",
          "a": true
        },
        {
          "t": "Việc tái chế $20\\text{ kg}$ nhôm này tiết kiệm được khoảng $95\\%$ năng lượng so với sản xuất $20\\text{ kg}$ nhôm từ quặng bauxite.",
          "a": true
        },
        {
          "t": "Nhôm có thể tái chế lặp lại nhiều lần mà hầu như không bị suy giảm chất lượng vật liệu.",
          "a": true
        },
        {
          "t": "Vỏ lon nhôm sau khi nấu chảy tái chế sẽ biến thành hợp chất phi kim không dẫn điện.",
          "a": false
        }
      ],
      "exp": "Nhôm tái chế vẫn giữ nguyên bản chất kim loại nhôm dẫn điện, dẫn nhiệt tốt."
    },
    {
      "id": "b33_sa01",
      "lessonId": "b33",
      "type": "sa",
      "lvl": "NB",
      "q": "Hàm lượng phần trăm khối lượng của nguyên tố <strong>Oxygen (O)</strong> trong vỏ Trái Đất theo SGK KHTN 9 là bao nhiêu %?",
      "ans": "46,1",
      "exp": "Oxygen chiếm 46,1% khối lượng vỏ Trái Đất.",
      "unit": "%"
    },
    {
      "id": "b33_sa02",
      "lessonId": "b33",
      "type": "sa",
      "lvl": "NB",
      "q": "Hàm lượng phần trăm khối lượng của nguyên tố <strong>Silicon (Si)</strong> trong vỏ Trái Đất theo SGK KHTN 9 là bao nhiêu %?",
      "ans": "28,2",
      "exp": "Silicon chiếm 28,2% khối lượng vỏ Trái Đất.",
      "unit": "%"
    },
    {
      "id": "b33_sa03",
      "lessonId": "b33",
      "type": "sa",
      "lvl": "TH",
      "q": "Tổng phần trăm khối lượng của hai nguyên tố phổ biến nhất vỏ Trái Đất (Oxygen và Silicon) bằng bao nhiêu %?",
      "ans": "74,3",
      "exp": "$46,1\\% + 28,2\\% = 74,3\\%$.",
      "unit": "%"
    },
    {
      "id": "b33_sa04",
      "lessonId": "b33",
      "type": "sa",
      "lvl": "TH",
      "q": "Tổng phần trăm khối lượng của hai kim loại phổ biến nhất vỏ Trái Đất (Al = $8,23\\%$ và Fe = $5,63\\%$) bằng bao nhiêu %?",
      "ans": "13,86",
      "exp": "$8,23\\% + 5,63\\% = 13,86\\%$.",
      "unit": "%"
    },
    {
      "id": "b33_sa05",
      "lessonId": "b33",
      "type": "sa",
      "lvl": "VD",
      "q": "Một tấn quặng chứa $51\\%$ $\\ce{Al2O3}$ ($M = 102$). Tính khối lượng nguyên tố Nhôm (Al = 27) tối đa có trong 1 tấn quặng đó (theo kg).",
      "ans": "270",
      "exp": "$m_{\\ce{Al2O3}} = 510\\text{ kg} \\Rightarrow m_{\\ce{Al}} = 510 \\cdot \\frac{54}{102} = 270\\text{ kg}$.",
      "unit": "kg"
    },
    {
      "id": "b33_sa06",
      "lessonId": "b33",
      "type": "sa",
      "lvl": "VD",
      "q": "Tính phần trăm khối lượng của nguyên tố Silicon (Si = 28, O = 16) trong cát thạch anh nguyên chất ($\\ce{SiO2}$, làm tròn 1 chữ số thập phân).",
      "ans": "46,7",
      "exp": "$M_{\\ce{SiO2}} = 60 \\Rightarrow \\%\\ce{Si} = \\frac{28}{60} \\cdot 100\\% \\approx 46,7\\%$.",
      "unit": "%",
      "tol": 0.1
    },
    {
      "id": "b33_es01",
      "lessonId": "b33",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu tên và tỉ lệ phần trăm khối lượng của 4 nguyên tố phổ biến nhất trong lớp vỏ Trái Đất. Kể tên 2 dạng hợp chất chính mà chúng tồn tại trong tự nhiên kèm ví dụ.",
      "rubric": [
        {
          "step": "4 nguyên tố phổ biến nhất: Oxygen ($46,1\\%$), Silicon ($28,2\\%$), Aluminium ($8,23\\%$), Iron ($5,63\\%$).",
          "pts": 0.5
        },
        {
          "step": "2 dạng hợp chất chính: Oxide (VD: $\\ce{SiO2}$ trong cát, $\\ce{Al2O3}$ trong bauxite, $\\ce{Fe2O3}$ trong hematite) và Muối (VD: $\\ce{CaCO3}$ trong đá vôi, $\\ce{NaCl}$ trong nước biển, muối silicate trong đất sét).",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b33_es02",
      "lessonId": "b33",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày 3 lợi ích to lớn của việc <strong>tái chế vật liệu</strong> (nhôm, thép, thủy tinh, giấy) đối với tài nguyên, năng lượng và môi trường.",
      "rubric": [
        {
          "step": "Lợi ích tài nguyên: Giảm khai thác mỏ khoáng sản hữu hạn, tiết kiệm tài nguyên thiên nhiên cho thế hệ sau.",
          "pts": 0.35
        },
        {
          "step": "Lợi ích năng lượng: Tiết kiệm rất lớn điện năng và nhiên liệu so với luyện từ quặng thô (VD: tái chế nhôm tiết kiệm ~95% điện năng).",
          "pts": 0.35
        },
        {
          "step": "Lợi ích môi trường: Giảm diện tích bãi chôn lấp rác, giảm phát thải khí nhà kính $\\ce{CO2}$ và giảm ô nhiễm đất/nước do khai thác mỏ.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b33_es03",
      "lessonId": "b33",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Nêu các tác động tiêu cực đến môi trường nếu khai thác khoáng sản (như khai thác cát sông, khai thác đá vôi, khai thác quặng) thiếu kiểm soát và đề xuất 2 giải pháp khai thác bền vững.",
      "rubric": [
        {
          "step": "Tác động tiêu cực: Sạt lở bờ sông/đồi núi, ô nhiễm bụi mịn và nguồn nước thải mỏ, phá hủy rừng và cảnh quan, cạn kiệt nhanh tài nguyên.",
          "pts": 0.5
        },
        {
          "step": "2 giải pháp: (1) Khai thác đúng quy hoạch, áp dụng công nghệ chế biến sâu hiện đại giảm thất thoát và xử lí chất thải mỏ đạt chuẩn; (2) Hoàn nguyên môi trường (trồng lại cây xanh sau khai thác) kết hợp đẩy mạnh kinh tế tuần hoàn tái chế.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b33_es04",
      "lessonId": "b33",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một nhà máy luyện thép sử dụng $100\\text{ tấn}$ thép phế liệu tái chế thay vì luyện $100\\text{ tấn}$ thép mới từ quặng hematite ($\\ce{Fe2O3}$). Biết luyện $1\\text{ tấn}$ thép từ quặng cần trung bình $1,6\\text{ tấn}$ quặng sắt và phát thải $1,8\\text{ tấn }\\ce{CO2}$, trong khi tái chế $1\\text{ tấn}$ thép phế liệu chỉ phát thải $0,4\\text{ tấn }\\ce{CO2}$. Tính lượng quặng sắt tiết kiệm được và lượng khí $\\ce{CO2}$ giảm phát thải ra khí quyển.",
      "rubric": [
        {
          "step": "Lượng quặng sắt tiết kiệm được: $100 \\cdot 1,6 = 160\\text{ tấn}$ quặng sắt.",
          "pts": 0.45
        },
        {
          "step": "Lượng khí $\\ce{CO2}$ giảm phát thải trên mỗi tấn thép: $1,8 - 0,4 = 1,4\\text{ tấn }\\ce{CO2}/\\text{tấn thép}$.",
          "pts": 0.25
        },
        {
          "step": "Tổng lượng $\\ce{CO2}$ cắt giảm được: $100 \\cdot 1,4 = 140\\text{ tấn }\\ce{CO2}$.",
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
