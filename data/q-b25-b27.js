/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 4 (Gói 5.9): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 25, Bài 26, Bài 27)
 * Đường dẫn: data/q-b25-b27.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b25": [
    {
      "id": "b25_mc01",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhiên liệu được phân loại theo trạng thái thành 3 nhóm chính nào sau đây?",
      "opts": [
        "Nhiên liệu nhẹ, trung bình và nặng",
        "Nhiên liệu hữu cơ, vô cơ và kim loại",
        "Nhiên liệu tự nhiên, nhân tạo và thủy điện",
        "Nhiên liệu rắn, nhiên liệu lỏng và nhiên liệu khí"
      ],
      "ans": 3,
      "exp": "Nhiên liệu gồm 3 trạng thái: rắn (than, củi), lỏng (xăng, dầu, cồn), khí (gas, khí thiên nhiên, biogas)."
    },
    {
      "id": "b25_mc02",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tự nhiên, một <strong>mỏ dầu</strong> thường gồm 3 lớp xếp theo thứ tự từ trên xuống dưới là:",
      "opts": [
        "Lớp khí mỏ dầu $\\to$ Lớp nước mặn $\\to$ Lớp dầu lỏng",
        "Lớp dầu lỏng $\\to$ Lớp khí mỏ dầu $\\to$ Lớp nước mặn",
        "Lớp khí mỏ dầu $\\to$ Lớp dầu lỏng $\\to$ Lớp nước mặn",
        "Lớp nước mặn $\\to$ Lớp dầu lỏng $\\to$ Lớp khí mỏ dầu"
      ],
      "ans": 2,
      "exp": "Do khối lượng riêng tăng dần (khí < dầu lỏng < nước mặn) nên mỏ dầu xếp 3 lớp từ trên xuống: khí mỏ dầu $\\to$ dầu lỏng $\\to$ nước mặn."
    },
    {
      "id": "b25_mc03",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Thành phần chính của <strong>khí thiên nhiên</strong> và <strong>khí mỏ dầu</strong> (khí đồng hành) là chất nào?",
      "opts": [
        "Hydrogen ($\\ce{H2}$)",
        "Methane ($\\ce{CH4}$)",
        "Carbon dioxide ($\\ce{CO2}$)",
        "Ethylene ($\\ce{C2H4}$)"
      ],
      "ans": 1,
      "exp": "Khí thiên nhiên chứa tới 90–95% $\\ce{CH4}$, khí mỏ dầu chứa khoảng 75% $\\ce{CH4}$."
    },
    {
      "id": "b25_mc04",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Phương pháp chính dùng để tách dầu thô thành các sản phẩm như khí đốt, xăng, dầu hỏa, dầu diesel, nhựa đường là gì?",
      "opts": [
        "Điện phân nóng chảy dầu thô",
        "Hòa tan dầu thô vào nước lạnh",
        "Chưng cất phân đoạn dầu mỏ",
        "Lọc dầu thô qua giấy lọc thường"
      ],
      "ans": 2,
      "exp": "Chưng cất phân đoạn tách các nhóm hydrocarbon dựa trên sự chênh lệch nhiệt độ sôi.",
      "svg": "chem_oil_distillation"
    },
    {
      "id": "b25_mc05",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tháp chưng cất phân đoạn dầu mỏ, sản phẩm nào thu được ở <strong>tầng trên cùng</strong> (nhiệt độ sôi thấp nhất)?",
      "opts": [
        "Dầu mazut",
        "Khí đốt hóa lỏng",
        "Dầu diesel",
        "Nhựa đường"
      ],
      "ans": 1,
      "exp": "Khí đốt ($< 40^\\circ\\text{C}$) bay hơi lên đỉnh tháp trước tiên; nhựa đường ($> 350^\\circ\\text{C}$) ở đáy tháp.",
      "svg": "chem_oil_distillation"
    },
    {
      "id": "b25_mc06",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Sản phẩm nặng nhất còn lại ở <strong>đáy tháp chưng cất</strong> dầu mỏ ($t^\\circ > 350^\\circ\\text{C}$) dùng để rải mặt đường giao thông là gì?",
      "opts": [
        "Xăng sinh học",
        "Khí gas",
        "Dầu hỏa",
        "Nhựa đường"
      ],
      "ans": 3,
      "exp": "Cặn nặng nhất ở đáy tháp chưng cất là nhựa đường."
    },
    {
      "id": "b25_mc07",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Để <strong>tăng lượng xăng</strong> thu được từ chế biến dầu mỏ và đồng thời tạo ra các alkene (như ethylene), công nghiệp lọc dầu sử dụng quá trình hóa học nào?",
      "opts": [
        "Quá trình đông đặc dầu thô",
        "Quá trình cracking",
        "Quá trình lọc qua than hoạt tính",
        "Quá trình pha thêm nước vào dầu"
      ],
      "ans": 1,
      "exp": "Cracking bẻ gãy các phân tử hydrocarbon mạch dài (dầu nặng) thành các phân tử mạch ngắn hơn (xăng và alkene)."
    },
    {
      "id": "b25_mc08",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong sinh hoạt gia đình, tuyệt đối <strong>không được đốt than củi/than tổ ong sưởi ấm trong phòng kín</strong> vì cháy thiếu oxygen sẽ sinh ra khí độc không màu, không mùi nào dễ gây tử vong?",
      "opts": [
        "Khí carbon monoxide ($\\ce{CO}$)",
        "Hơi nước ($\\ce{H2O}$)",
        "Khí nitrogen ($\\ce{N2}$)",
        "Khí oxygen ($\\ce{O2}$)"
      ],
      "ans": 0,
      "exp": "Đốt than trong phòng kín thiếu $\\ce{O2}$ sinh khí độc $\\ce{CO}$ gắn chặt với hemoglobin trong máu gây ngạt thở."
    },
    {
      "id": "b25_mc09",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "TH",
      "q": "Bản chất của quá trình <strong>chưng cất phân đoạn dầu mỏ</strong> và quá trình <strong>cracking dầu mỏ</strong> khác nhau như thế nào?",
      "opts": [
        "Cả hai đều là quá trình vật lí",
        "Chưng cất là quá trình hóa học; cracking là quá trình vật lí",
        "Cả hai đều là quá trình hóa học",
        "Chưng cất là quá trình vật lí; cracking là quá trình hóa học"
      ],
      "ans": 3,
      "exp": "Chưng cất không làm biến đổi cấu tạo chất (vật lí); cracking bẻ gãy liên kết tạo phân tử mới (hóa học)."
    },
    {
      "id": "b25_mc10",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao khi làm than tổ ong người ta phải tạo nhiều <strong>lỗ nhỏ xuyên suốt viên than</strong>, hoặc khi nhóm bếp củi người ta thường chẻ nhỏ củi và quạt gió?",
      "opts": [
        "Tăng diện tích tiếp xúc không khí giúp cháy hiệu quả",
        "Để ngăn không cho lửa bén vào than",
        "Để giảm khối lượng viên than cho dễ vận chuyển",
        "Để giảm nhiệt độ ngọn lửa"
      ],
      "ans": 0,
      "exp": "Tăng diện tích tiếp xúc và cung cấp đủ $\\ce{O2}$ là 2 nguyên tắc vàng giúp nhiên liệu cháy hoàn toàn, tỏa nhiều nhiệt và ít khói."
    },
    {
      "id": "b25_mc11",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi phát hiện mùi khí gas rò rỉ nồng nặc trong phòng bếp, hành động nào sau đây là <strong>nguy hiểm nhất (tuyệt đối cấm)</strong>?",
      "opts": [
        "Ra khỏi phòng và gọi thợ kĩ thuật gas kiểm tra",
        "Bật công tắc đèn điện hoặc bật lửa để soi tìm chỗ hở",
        "Mở rộng cửa sổ, cửa chính cho gió lùa thoáng khí",
        "Khóa ngay van bình gas"
      ],
      "ans": 1,
      "exp": "Tia lửa điện phát ra khi bật/tắt công tắc đèn hoặc quạt có thể kích nổ hỗn hợp khí gas – không khí."
    },
    {
      "id": "b25_mc12",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi xảy ra <strong>đám cháy xăng dầu</strong>, vì sao tuyệt đối <strong>không được dùng nước</strong> để dập lửa mà phải dùng cát khô, chăn dày ướt hoặc bình chữa cháy bọt/khí $\\ce{CO2}$?",
      "opts": [
        "Vì nước làm tăng lượng oxygen cung cấp cho xăng",
        "Vì nước phản ứng nổ với xăng dầu",
        "Vì xăng dầu nặng hơn nước và hòa tan hết trong nước",
        "Xăng dầu nhẹ hơn và không tan trong nước nên cháy lan"
      ],
      "ans": 3,
      "exp": "Xăng dầu có khối lượng riêng nhỏ hơn nước và không tan trong nước; dội nước làm xăng nổi loang ra kéo theo ngọn lửa lan rộng."
    },
    {
      "id": "b25_mc13",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong các nguồn nhiên liệu sau, nguồn nào là <strong>nhiên liệu sinh học (tái tạo)</strong> thân thiện với môi trường hơn nhiên liệu hóa thạch?",
      "opts": [
        "Khí biogas và xăng sinh học E5",
        "Dầu diesel từ dầu thô",
        "Khí đồng hành mỏ dầu",
        "Than đá khai thác hầm lò"
      ],
      "ans": 0,
      "exp": "Biogas và cồn sinh học (pha xăng E5) được sản xuất từ chất thải hữu cơ/nông sản có khả năng tái tạo."
    },
    {
      "id": "b25_mc14",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "VD",
      "q": "Một bình gas gia đình chứa $12\\text{ kg}$ khí hóa lỏng (giả sử gồm $50\\%$ propane $\\ce{C3H8}$ và $50\\%$ butane $\\ce{C4H10}$ về khối lượng). Biết nhiệt lượng tỏa ra khi đốt $1\\text{ kg}$ propane là $50\\text{ MJ}$ và $1\\text{ kg}$ butane là $49\\text{ MJ}$. Tổng nhiệt lượng tỏa ra khi đốt hết bình gas là:",
      "opts": [
        "$297\\text{ MJ}$",
        "$588\\text{ MJ}$",
        "$600\\text{ MJ}$",
        "$594\\text{ MJ}$"
      ],
      "ans": 3,
      "exp": "Có $6\\text{ kg }\\ce{C3H8}$ và $6\\text{ kg }\\ce{C4H10} \\Rightarrow Q = 6 \\cdot 50 + 6 \\cdot 49 = 300 + 294 = 594\\text{ MJ}$."
    },
    {
      "id": "b25_mc15",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "VD",
      "q": "Khi khoan giếng khai thác dầu mỏ ở giai đoạn đầu, dầu lỏng thường tự phun mạnh lên mặt đất mà chưa cần bơm hút. Nguyên nhân là do:",
      "opts": [
        "Áp suất lớp khí mỏ dầu nén phía trên đẩy lên",
        "Từ trường Trái Đất đẩy dầu lên",
        "Lớp nước mặn hút dầu lên trên",
        "Dầu mỏ có nhiệt độ sôi bằng $0^\\circ\\text{C}$"
      ],
      "ans": 0,
      "exp": "Khi mũi khoan chạm tới lớp dầu, áp suất cao của lớp khí mỏ dầu bị nén chặt phía trên đẩy dầu tự phun lên; khi áp suất giảm mới phải bơm nước/khí xuống để đẩy dầu."
    },
    {
      "id": "b25_mc16",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "VD",
      "q": "Một bếp gas đun sôi ấm nước cần nhiệt lượng có ích là $600\\text{ kJ}$, hiệu suất sử dụng nhiệt của bếp đạt $60\\%$. Biết năng suất tỏa nhiệt của gas là $50\\text{ kJ/g}$. Khối lượng gas cần đốt để đun sôi ấm nước là bao nhiêu gam?",
      "opts": [
        "$12\\text{ g}$",
        "$20\\text{ g}$",
        "$7,2\\text{ g}$",
        "$30\\text{ g}$"
      ],
      "ans": 1,
      "exp": "Nhiệt lượng toàn phần cần tỏa ra: $Q = \\frac{600}{0,6} = 1000\\text{ kJ} \\Rightarrow m_{\\text{gas}} = \\frac{1000}{50} = 20\\text{ g}$."
    },
    {
      "id": "b25_mc17",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tháp chưng cất phân đoạn dầu mỏ, dầu thô được đun nóng trước khi đưa vào tháp nhằm mục đích gì?",
      "opts": [
        "Làm đóng băng nhựa đường ở đỉnh tháp",
        "Chuyển dầu thô thành nước ngọt",
        "Làm bay hơi để tách theo nhiệt độ ngưng tụ khác nhau",
        "Đốt cháy hoàn toàn dầu thô thành $\\ce{CO2}$"
      ],
      "ans": 2,
      "exp": "Đun nóng dầu thô (~$400^\\circ\\text{C}$) để hơi bay lên và ngưng tụ tách riêng theo từng khoảng nhiệt độ sôi."
    },
    {
      "id": "b25_mc18",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong số các phân đoạn thu được từ chưng cất dầu mỏ: <em>xăng, dầu hỏa, dầu diesel, nhựa đường</em> — sản phẩm nào có <strong>nhiệt độ sôi thấp nhất</strong> (thu ở tầng cao nhất)?",
      "opts": [
        "Nhựa đường",
        "Dầu hỏa",
        "Dầu diesel",
        "Xăng"
      ],
      "ans": 3,
      "exp": "Thứ tự nhiệt độ sôi tăng dần từ trên xuống: LPG < Xăng < Dầu hỏa < Dầu diesel < Mazut & Nhựa đường."
    },
    {
      "id": "b25_mc19",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đun nấu bằng bếp gas gia đình, nếu thấy ngọn lửa có màu <strong>vàng đỏ</strong> và làm đen đáy nồi thì nguyên nhân và cách chỉnh đúng là gì?",
      "opts": [
        "Thiếu không khí → mở rộng cửa gió cho lửa xanh",
        "Do gas không cháy được",
        "Do dư quá nhiều oxygen → cần bịt kín cửa gió",
        "Do nồi nấu làm bằng inox"
      ],
      "ans": 0,
      "exp": "Lửa vàng có muội đen là dấu hiệu cháy thiếu $\\ce{O2}$ gây lãng phí gas; chỉnh cửa gió giúp cung cấp đủ không khí cho ngọn lửa xanh tỏa nhiệt tốt nhất."
    },
    {
      "id": "b25_mc20",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "TH",
      "q": "Tại sao trong công nghiệp nhiệt điện, than đá thường được <strong>nghiền nhỏ thành bột mịn</strong> rồi phun cùng luồng không khí nóng vào lò đốt?",
      "opts": [
        "Để than tan hết vào nước làm mát",
        "Để ngăn không cho than tiếp xúc với oxygen",
        "Tăng diện tích tiếp xúc với oxygen giúp cháy kiệt hơn",
        "Để giảm khối lượng than đá xuống một nửa"
      ],
      "ans": 2,
      "exp": "Tăng diện tích tiếp xúc là nguyên tắc cốt lõi giúp nhiên liệu rắn cháy hoàn toàn và đạt hiệu suất cao."
    },
    {
      "id": "b25_mc21",
      "lessonId": "b25",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $1\\text{ kg}$ củi khô tỏa ra nhiệt lượng $12\\text{ MJ}$, còn đốt $1\\text{ kg}$ gas LPG tỏa ra $48\\text{ MJ}$. Để thu được cùng một nhiệt lượng toàn phần bằng đốt $2\\text{ kg}$ gas LPG, cần đốt bao nhiêu kg củi khô?",
      "opts": [
        "$2\\text{ kg}$ củi khô",
        "$6\\text{ kg}$ củi khô",
        "$8\\text{ kg}$ củi khô",
        "$4\\text{ kg}$ củi khô"
      ],
      "ans": 2,
      "exp": "$Q = 2 \\cdot 48 = 96\\text{ MJ} \\Rightarrow m_{\\text{củi}} = \\frac{96}{12} = 8\\text{ kg}$."
    },
    {
      "id": "b25_tf01",
      "lessonId": "b25",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ tháp chưng cất phân đoạn dầu mỏ trong công nghiệp lọc dầu:",
      "stmts": [
        {
          "t": "Dầu diesel có nhiệt độ sôi thấp hơn xăng nên thu được phía trên tầng xăng.",
          "a": false
        },
        {
          "t": "Nhựa đường là phân đoạn nặng nhất, không bay hơi và thu ở đáy tháp.",
          "a": true
        },
        {
          "t": "Dầu thô được đun nóng tới khoảng $400^\\circ\\text{C}$ rồi đưa vào tháp chưng cất.",
          "a": true
        },
        {
          "t": "Các phân đoạn nhẹ có nhiệt độ sôi thấp (như khí đốt, xăng) được tách ra ở các tầng trên cao của tháp.",
          "a": true
        }
      ],
      "exp": "Xăng sôi ở ~$70^\\circ\\text{C}$, còn dầu diesel sôi ở ~$260^\\circ\\text{C}$ nên xăng thu ở tầng cao hơn dầu diesel.",
      "svg": "chem_oil_distillation"
    },
    {
      "id": "b25_tf02",
      "lessonId": "b25",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét 3 nguyên tắc sử dụng nhiên liệu hiệu quả trong đời sống và sản xuất:",
      "stmts": [
        {
          "t": "Điều chỉnh lượng nhiên liệu vừa đủ để duy trì nhiệt độ thích hợp, tránh bật lửa quá to làm thất thoát nhiệt ra ngoài đáy nồi.",
          "a": true
        },
        {
          "t": "Đóng kín toàn bộ cửa gió khi đốt than để giữ nhiệt bên trong giúp than cháy hoàn toàn không sinh khí độc.",
          "a": false
        },
        {
          "t": "Tăng diện tích tiếp xúc giữa nhiên liệu với không khí (chẻ nhỏ củi, phun sương dầu mazut, tạo lỗ than tổ ong).",
          "a": true
        },
        {
          "t": "Cung cấp đủ không khí hoặc oxygen cho quá trình cháy (VD: điều chỉnh cửa gió bếp gas cho ngọn lửa xanh).",
          "a": true
        }
      ],
      "exp": "Thiếu không khí làm than cháy không hoàn toàn, sinh nhiều khí độc $\\ce{CO}$ và muội than gây lãng phí nhiên liệu."
    },
    {
      "id": "b25_tf03",
      "lessonId": "b25",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các quy tắc phòng cháy chữa cháy đối với xăng dầu và khí gas:",
      "stmts": [
        {
          "t": "Có thể sử dụng bình gas mini dùng 1 lần để sang chiết gas tái sử dụng nhiều lần cho tiết kiệm.",
          "a": false
        },
        {
          "t": "Có thể dùng cát khô, chăn dày thấm nước phủ kín hoặc bình chữa cháy $\\ce{CO2}$/bột để cách li đám cháy xăng dầu với oxygen.",
          "a": true
        },
        {
          "t": "Tuyệt đối không dùng nước để dập tắt đám cháy xăng, dầu vì xăng dầu nhẹ hơn nước sẽ nổi và cháy lan.",
          "a": true
        },
        {
          "t": "Nên đặt bình gas ở vị trí thông thoáng, đứng thẳng, cách xa bếp đun và ổ cắm điện.",
          "a": true
        }
      ],
      "exp": "Sang chiết bình gas mini cực kì nguy hiểm, vỏ bình mỏng dễ rò rỉ và phát nổ."
    },
    {
      "id": "b25_tf04",
      "lessonId": "b25",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét tác động của việc đốt nhiên liệu hóa thạch và giải pháp thay thế bền vững:",
      "stmts": [
        {
          "t": "Dầu mỏ là nguồn tài nguyên vô tận, khai thác bao nhiêu cũng tự tái sinh ngay trong lòng đất.",
          "a": false
        },
        {
          "t": "Pha chế xăng sinh học E5 ($5\\%$ ethanol) giúp giảm một phần tiêu thụ xăng khoáng và giảm phát thải khí độc.",
          "a": true
        },
        {
          "t": "Khí thiên nhiên (chủ yếu $\\ce{CH4}$) khi cháy sạch hơn và ít sinh bụi mịn, $\\ce{SO2}$ hơn so với than đá.",
          "a": true
        },
        {
          "t": "Sử dụng hầm ủ biogas ở trang trại chăn nuôi vừa xử lí chất thải giảm ô nhiễm vừa thu được khí $\\ce{CH4}$ đun nấu.",
          "a": true
        }
      ],
      "exp": "Dầu mỏ là nhiên liệu hóa thạch không tái tạo, trữ lượng có hạn."
    },
    {
      "id": "b25_sa01",
      "lessonId": "b25",
      "type": "sa",
      "lvl": "NB",
      "q": "Một mỏ dầu tự nhiên điển hình gồm mấy lớp (khí mỏ dầu, dầu lỏng, nước mặn)?",
      "ans": "3",
      "exp": "Gồm 3 lớp xếp từ trên xuống: khí mỏ dầu, dầu lỏng và nước mặn.",
      "unit": "lớp"
    },
    {
      "id": "b25_sa02",
      "lessonId": "b25",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho 4 loại nhiên liệu: <em>than đá, củi khô, xăng, khí biogas</em>. Có bao nhiêu nhiên liệu ở trạng thái <strong>rắn</strong>?",
      "ans": "2",
      "exp": "Than đá và củi khô (2 loại) ở trạng thái rắn; xăng là lỏng, biogas là khí.",
      "unit": "loại"
    },
    {
      "id": "b25_sa03",
      "lessonId": "b25",
      "type": "sa",
      "lvl": "TH",
      "q": "Một bình gas dân dụng chứa $12\\text{ kg}$ khí hóa lỏng. Nếu mỗi ngày gia đình dùng hết trung bình $0,3\\text{ kg}$ gas thì bình gas đó dùng được bao nhiêu ngày?",
      "ans": "40",
      "exp": "$12 / 0,3 = 40$ ngày.",
      "unit": "ngày"
    },
    {
      "id": "b25_sa04",
      "lessonId": "b25",
      "type": "sa",
      "lvl": "TH",
      "q": "Để đun sôi một nồi nước cần nhiệt lượng có ích $420\\text{ kJ}$. Nếu hiệu suất bếp gas là $70\\%$ thì nhiệt lượng toàn phần bếp gas phải tỏa ra là bao nhiêu kJ?",
      "ans": "600",
      "exp": "$Q_{\\text{tp}} = \\frac{420}{0,7} = 600\\text{ kJ}$.",
      "unit": "kJ"
    },
    {
      "id": "b25_sa05",
      "lessonId": "b25",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $1\\text{ mol}$ khí $\\ce{CH4}$ tỏa ra nhiệt lượng $890\\text{ kJ}$. Khi đốt cháy hoàn toàn $4,958\\text{ L}$ khí $\\ce{CH4}$ (ở đkc $24,79\\text{ L/mol}$) thì tỏa ra bao nhiêu kJ nhiệt?",
      "ans": "178",
      "exp": "$n_{\\ce{CH4}} = 4,958/24,79 = 0,2\\text{ mol} \\Rightarrow Q = 0,2 \\cdot 890 = 178\\text{ kJ}$.",
      "unit": "kJ"
    },
    {
      "id": "b25_sa06",
      "lessonId": "b25",
      "type": "sa",
      "lvl": "VD",
      "q": "Một bếp củi cũ hiệu suất $20\\%$ cần đốt $1,5\\text{ kg}$ củi (năng suất tỏa nhiệt $12\\text{ MJ/kg}$) để nấu một bữa ăn. Nếu chuyển sang bếp gas hiệu suất $60\\%$ (năng suất tỏa nhiệt $45\\text{ MJ/kg}$) để thu cùng nhiệt lượng có ích thì chỉ cần bao nhiêu gam gas?",
      "ans": "133,3",
      "exp": "$Q_{\\text{ci}} = 1,5 \\cdot 12 \\cdot 0,2 = 3,6\\text{ MJ}$. $Q_{\\text{gas}} = 3,6 / 0,6 = 6\\text{ MJ} \\Rightarrow m_{\\text{gas}} = 6 / 45 = 0,1333\\text{ kg} = 133,3\\text{ g}$.",
      "unit": "g",
      "tol": 0.5
    },
    {
      "id": "b25_es01",
      "lessonId": "b25",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Mô tả cấu tạo 3 lớp của mỏ dầu trong tự nhiên và trình bày nguyên tắc của phương pháp <strong>chưng cất phân đoạn dầu mỏ</strong> (kể tên ít nhất 4 sản phẩm chính thu được).",
      "rubric": [
        {
          "step": "Cấu tạo 3 lớp từ trên xuống: lớp khí mỏ dầu $\\to$ lớp dầu lỏng $\\to$ lớp nước mặn.",
          "pts": 0.35
        },
        {
          "step": "Nguyên tắc chưng cất phân đoạn: dựa vào sự khác nhau về nhiệt độ sôi của các phân đoạn hydrocarbon trong dầu thô (quá trình vật lí).",
          "pts": 0.35
        },
        {
          "step": "Kể tên 4+ sản phẩm: khí đốt (LPG), xăng, dầu hỏa, dầu diesel, dầu nhờn/mazut, nhựa đường.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b25_es02",
      "lessonId": "b25",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu 3 biện pháp cơ bản giúp sử dụng nhiên liệu hiệu quả (cháy hoàn toàn, tiết kiệm) và lấy ví dụ thực tiễn minh họa cho từng biện pháp.",
      "rubric": [
        {
          "step": "(1) Cung cấp đủ không khí/oxygen cho sự cháy (VD: quạt gió lò than, chỉnh cửa gió bếp gas cho lửa xanh).",
          "pts": 0.35
        },
        {
          "step": "(2) Tăng diện tích tiếp xúc giữa nhiên liệu và không khí (VD: chẻ nhỏ củi, tạo lỗ than tổ ong, phun sương dầu).",
          "pts": 0.35
        },
        {
          "step": "(3) Điều chỉnh lượng nhiên liệu vừa đủ, tận dụng nhiệt hợp lí (VD: không vặn lửa quá to tràn khỏi đáy nồi, đậy vung khi đun).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b25_es03",
      "lessonId": "b25",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Giải thích 2 tình huống an toàn thực tế sau:<br/>a) Vì sao không được dùng nước để dập đám cháy xăng dầu?<br/>b) Vì sao tuyệt đối không đốt than sưởi ấm trong phòng kín vào mùa đông?",
      "rubric": [
        {
          "step": "a) Xăng dầu nhẹ hơn nước và không tan trong nước nên khi dội nước, xăng dầu nổi lên trên mặt nước và chảy loang rộng làm đám cháy bùng phát nguy hiểm hơn (phải dùng cát, chăn ướt hoặc bình $\\ce{CO2}$).",
          "pts": 0.5
        },
        {
          "step": "b) Trong phòng kín thiếu oxygen, than cháy không hoàn toàn sinh ra khí độc $\\ce{CO}$ (không màu, không mùi) làm mất khả năng vận chuyển oxygen của hồng cầu, gây ngạt thở và tử vong.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b25_es04",
      "lessonId": "b25",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một gia đình dùng bếp gas (hiệu suất $60\\%$) để đun sôi $3\\text{ lít}$ nước từ $25^\\circ\\text{C}$ lên $100^\\circ\\text{C}$. Biết nhiệt lượng cần để $1\\text{ kg}$ nước tăng thêm $1^\\circ\\text{C}$ là $4,2\\text{ kJ}$, khối lượng riêng của nước là $1\\text{ kg/L}$ và năng suất tỏa nhiệt của gas là $45\\text{ kJ/g}$. Tính khối lượng khí gas đã tiêu thụ (theo gam).",
      "rubric": [
        {
          "step": "Nhiệt lượng có ích cần cung cấp cho $3\\text{ kg}$ nước: $Q_{\\text{ci}} = 3 \\cdot 4,2 \\cdot (100 - 25) = 945\\text{ kJ}$.",
          "pts": 0.35
        },
        {
          "step": "Nhiệt lượng toàn phần bếp gas phải tỏa ra: $Q_{\\text{tp}} = \\frac{Q_{\\text{ci}}}{H} = \\frac{945}{0,6} = 1575\\text{ kJ}$.",
          "pts": 0.35
        },
        {
          "step": "Khối lượng gas cần đốt: $m_{\\text{gas}} = \\frac{1575}{45} = 35\\text{ g}$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b26": [
    {
      "id": "b26_mc01",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức cấu tạo thu gọn của <strong>ethylic alcohol</strong> (ethanol) là gì?",
      "opts": [
        "$\\ce{CH3-CH2-OH}$",
        "$\\ce{CH3-O-CH3}$",
        "$\\ce{CH3-COOH}$",
        "$\\ce{CH2=CH2}$"
      ],
      "ans": 0,
      "exp": "Ethylic alcohol có CTPT $\\ce{C2H6O}$ và CTCT $\\ce{CH3-CH2-OH}$ (chứa nhóm chức –OH).",
      "svg": "chem_alcohol_acid"
    },
    {
      "id": "b26_mc02",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm nguyên tử nào trong phân tử ethylic alcohol gây nên tính chất hóa học đặc trưng (như phản ứng với kim loại Na giải phóng $\\ce{H2}$)?",
      "opts": [
        "Liên kết đôi C=C",
        "Nhóm methyl ($\\ce{-CH3}$)",
        "Nhóm hydroxyl (–OH)",
        "Nhóm carboxyl (–COOH)"
      ],
      "ans": 2,
      "exp": "Nguyên tử H trong nhóm –OH linh động hơn các H gắn với C nên có thể bị Na thay thế giải phóng $\\ce{H2}$."
    },
    {
      "id": "b26_mc03",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Tính chất vật lí nào sau đây là <strong>đúng</strong> khi nói về ethylic alcohol nguyên chất?",
      "opts": [
        "Lỏng không màu, sôi $78,3^\\circ\\text{C}$, tan vô hạn trong nước",
        "Chất rắn màu trắng, có vị ngọt như đường",
        "Chất khí không màu, không tan trong nước",
        "Chất lỏng nặng hơn nước, tách thành 2 lớp khi đổ vào nước"
      ],
      "ans": 0,
      "exp": "Ethylic alcohol lỏng, sôi ở $78,3^\\circ\\text{C}$, $D \\approx 0,789\\text{ g/mL} < 1$, tan vô hạn trong nước."
    },
    {
      "id": "b26_mc04",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Độ cồn</strong> (độ rượu) được định nghĩa chính xác là gì?",
      "opts": [
        "Số gam ethylic alcohol nguyên chất có trong $100\\text{ g}$ dung dịch",
        "Nhiệt độ sôi của dung dịch rượu",
        "Số gam ethylic alcohol có trong $100\\text{ mL}$ nước",
        "Số mL $\\ce{C2H5OH}$ trong $100\\text{ mL}$ dung dịch"
      ],
      "ans": 3,
      "exp": "Độ cồn tính theo THỂ TÍCH: $\\text{Độ cồn} = \\frac{V_{\\ce{C2H5OH}}}{V_{\\text{dd}}} \\times 100$ ở $20^\\circ\\text{C}$.",
      "svg": "chem_alcohol_acid"
    },
    {
      "id": "b26_mc05",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi cho một mẩu kim loại <strong>Natri (Na)</strong> vào ống nghiệm chứa ethylic alcohol khan (nguyên chất), hiện tượng quan sát được là gì?",
      "opts": [
        "Dung dịch chuyển sang màu xanh tím",
        "Không có hiện tượng gì xảy ra",
        "Mẩu Na tan dần và sủi bọt khí $\\ce{H2}$",
        "Xuất hiện kết tủa màu xanh lam"
      ],
      "ans": 2,
      "exp": "PTHH: $\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^}$."
    },
    {
      "id": "b26_mc06",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đốt cháy hoàn toàn ethylic alcohol trong không khí, ngọn lửa có màu xanh mờ, tỏa nhiều nhiệt và tạo ra sản phẩm nào?",
      "opts": [
        "$\\ce{CO2}$ và $\\ce{H2O}$",
        "$\\ce{CO}$ và $\\ce{H2}$",
        "$\\ce{C2H4}$ và $\\ce{H2O}$",
        "$\\ce{CH3COOH}$ và $\\ce{H2O}$"
      ],
      "ans": 0,
      "exp": "PTHH: $\\ce{C2H5OH + 3O2 ->[t^\\circ] 2CO2 + 3H2O}$."
    },
    {
      "id": "b26_mc07",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Hai phương pháp chính để điều chế ethylic alcohol là gì?",
      "opts": [
        "Đốt cháy methane và nung đá vôi",
        "Lên men tinh bột/glucose và cộng nước vào ethylene",
        "Điện phân nóng chảy và nhiệt luyện",
        "Xà phòng hóa chất béo và trùng hợp"
      ],
      "ans": 1,
      "exp": "Sản xuất truyền thống bằng lên men tinh bột/glucose; sản xuất công nghiệp bằng cộng $\\ce{H2O}$ vào $\\ce{C2H4}$."
    },
    {
      "id": "b26_mc08",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Xăng sinh học <strong>E5</strong> đang được sử dụng rộng rãi tại Việt Nam có thành phần thể tích như thế nào?",
      "opts": [
        "$5\\%$ thể tích ethanol và $95\\%$ xăng khoáng",
        "$95\\%$ ethanol và $5\\%$ xăng khoáng",
        "$50\\%$ ethanol và $50\\%$ xăng khoáng",
        "$5\\%$ nước và $95\\%$ xăng khoáng"
      ],
      "ans": 0,
      "exp": "Kí hiệu E5 nghĩa là chứa 5% thể tích ethanol sinh học pha trộn với 95% xăng khoáng."
    },
    {
      "id": "b26_mc09",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "TH",
      "q": "Trên nhãn một chai cồn y tế sát khuẩn có ghi <strong>$70^\\circ$</strong>. Ý nghĩa của con số này là:",
      "opts": [
        "Trong $100\\text{ g}$ dung dịch có chứa $70\\text{ g}$ ethylic alcohol",
        "Nhiệt độ sôi của dung dịch cồn là $70^\\circ\\text{C}$",
        "Trong $100\\text{ mL}$ dung dịch có $70\\text{ mL}$ cồn nguyên chất",
        "Trong $100\\text{ mL}$ nước hòa tan thêm $70\\text{ mL}$ ethylic alcohol"
      ],
      "ans": 2,
      "exp": "Cồn $70^\\circ$ nghĩa là $100\\text{ mL}$ dung dịch chứa $70\\text{ mL }\\ce{C2H5OH}$ nguyên chất và khoảng $30\\text{ mL}$ nước."
    },
    {
      "id": "b26_mc10",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong $500\\text{ mL}$ dung dịch rượu $40^\\circ$ có chứa bao nhiêu mL ethylic alcohol nguyên chất?",
      "opts": [
        "$40\\text{ mL}$",
        "$200\\text{ mL}$",
        "$125\\text{ mL}$",
        "$250\\text{ mL}$"
      ],
      "ans": 1,
      "exp": "$V_{\\ce{C2H5OH}} = \\frac{500 \\times 40}{100} = 200\\text{ mL}$."
    },
    {
      "id": "b26_mc11",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "TH",
      "q": "Để pha chế được $500\\text{ mL}$ dung dịch ethylic alcohol $20^\\circ$ từ ethylic alcohol nguyên chất ($100^\\circ$) và nước cất, cần lấy bao nhiêu mL ethylic alcohol nguyên chất?",
      "opts": [
        "$100\\text{ mL}$",
        "$200\\text{ mL}$",
        "$250\\text{ mL}$",
        "$20\\text{ mL}$"
      ],
      "ans": 0,
      "exp": "$V_{\\ce{C2H5OH}} = \\frac{500 \\times 20}{100} = 100\\text{ mL}$."
    },
    {
      "id": "b26_mc12",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "TH",
      "q": "Chất nào sau đây có cùng công thức phân tử $\\ce{C2H6O}$ với ethylic alcohol nhưng <strong>không tác dụng với Natri (Na)</strong>?",
      "opts": [
        "Nước ($\\ce{H2O}$)",
        "Acetic acid ($\\ce{CH3COOH}$)",
        "Dimethyl ether ($\\ce{CH3-O-CH3}$)",
        "Glycerol ($\\ce{C3H5(OH)3}$)"
      ],
      "ans": 2,
      "exp": "$\\ce{CH3-O-CH3}$ không có nhóm –OH (không có H liên kết trực tiếp với O) nên không phản ứng với Na."
    },
    {
      "id": "b26_mc13",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "TH",
      "q": "Tác hại nghiêm trọng nào sau đây <strong>không phải</strong> do lạm dụng rượu bia gây ra?",
      "opts": [
        "Tăng nguy cơ bệnh tim mạch và rối loạn tâm thần",
        "Gây tổn thương gan (xơ gan, ung thư gan) và viêm loét dạ dày",
        "Ức chế hệ thần kinh trung ương, gây mất kiểm soát hành vi và tai nạn giao thông",
        "Tăng cường thị lực và cải thiện tốc độ phản xạ khi lái xe"
      ],
      "ans": 3,
      "exp": "Rượu bia làm suy giảm nghiêm trọng thị lực, khả năng phán đoán và tốc độ phản xạ; pháp luật nghiêm cấm tuyệt đối lái xe khi có nồng độ cồn."
    },
    {
      "id": "b26_mc14",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $9,2\\text{ g}$ ethylic alcohol nguyên chất ($M = 46$) tác dụng hoàn toàn với kim loại Natri dư. Thể tích khí $\\ce{H2}$ thu được ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$2,479\\text{ L}$",
        "$7,437\\text{ L}$",
        "$4,958\\text{ L}$",
        "$1,240\\text{ L}$"
      ],
      "ans": 0,
      "exp": "$n_{\\ce{C2H5OH}} = 9,2/46 = 0,2\\text{ mol}$. $\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^} \\Rightarrow n_{\\ce{H2}} = 0,1\\text{ mol} \\Rightarrow V = 2,479\\text{ L}$."
    },
    {
      "id": "b26_mc15",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong $250\\text{ mL}$ dung dịch rượu $40^\\circ$ có chứa bao nhiêu gam ethylic alcohol nguyên chất? (Biết khối lượng riêng của ethylic alcohol nguyên chất là $D = 0,8\\text{ g/mL}$)",
      "opts": [
        "$100\\text{ g}$",
        "$40\\text{ g}$",
        "$80\\text{ g}$",
        "$125\\text{ g}$"
      ],
      "ans": 2,
      "exp": "$V_{\\ce{C2H5OH}} = 250 \\cdot 40\\% = 100\\text{ mL} \\Rightarrow m_{\\ce{C2H5OH}} = V \\cdot D = 100 \\cdot 0,8 = 80\\text{ g}$."
    },
    {
      "id": "b26_mc16",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "VD",
      "q": "Lên men hoàn toàn $36\\text{ g}$ glucose ($\\ce{C6H12O6}, M = 180$) với hiệu suất đạt $75\\%$. Khối lượng ethylic alcohol ($M = 46$) thu được là bao nhiêu?",
      "opts": [
        "$18,4\\text{ g}$",
        "$9,2\\text{ g}$",
        "$27,6\\text{ g}$",
        "$13,8\\text{ g}$"
      ],
      "ans": 3,
      "exp": "$n_{\\text{glu}} = 36/180 = 0,2\\text{ mol}$. $\\ce{C6H12O6 -> 2C2H5OH + 2CO2} \\Rightarrow n_{\\ce{C2H5OH}} = 0,4 \\cdot 0,75 = 0,3\\text{ mol} \\Rightarrow m = 0,3 \\cdot 46 = 13,8\\text{ g}$."
    },
    {
      "id": "b26_mc17",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức phân tử của <strong>ethylic alcohol</strong> là gì?",
      "opts": [
        "$\\ce{C2H4O2}$",
        "$\\ce{CH4O}$",
        "$\\ce{C2H6O}$",
        "$\\ce{C2H4}$"
      ],
      "ans": 2,
      "exp": "Ethylic alcohol có CTPT $\\ce{C2H6O}$ và CTCT $\\ce{CH3-CH2-OH}$."
    },
    {
      "id": "b26_mc18",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đốt cháy ethylic alcohol trong đĩa sứ nhỏ, ngọn lửa cháy có màu gì?",
      "opts": [
        "Ethylic alcohol không cháy được",
        "Màu xanh mờ, không khói và tỏa nhiều nhiệt",
        "Màu đen đặc rất nhiều muội",
        "Màu tím đậm"
      ],
      "ans": 1,
      "exp": "Ethylic alcohol cháy sạch với ngọn lửa xanh mờ tỏa nhiều nhiệt (dùng làm cồn khô, đèn cồn, pha xăng E5)."
    },
    {
      "id": "b26_mc19",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong phản ứng giữa ethylic alcohol nguyên chất và kim loại Natri ($\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^}$), nguyên tử H nào trong phân tử $\\ce{CH3-CH2-OH}$ đã bị Na thay thế?",
      "opts": [
        "Cả 6 nguyên tử H trong phân tử",
        "2 nguyên tử H trong nhóm $\\ce{-CH2-}$",
        "Chỉ 1 nguyên tử H thuộc nhóm –OH",
        "3 nguyên tử H trong nhóm $\\ce{-CH3}$"
      ],
      "ans": 2,
      "exp": "Chỉ nguyên tử H liên kết trực tiếp với nguyên tử O trong nhóm –OH mới linh động và phản ứng với Na."
    },
    {
      "id": "b26_mc20",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi nhỏ một giọt dung dịch cồn sát khuẩn $70^\\circ$ lên mu bàn tay, ta thấy mát lạnh và cồn khô rất nhanh là do tính chất vật lí nào của ethylic alcohol?",
      "opts": [
        "Ethylic alcohol không tan trong nước",
        "Ethylic alcohol có nhiệt độ đông đặc ở $25^\\circ\\text{C}$",
        "Ethylic alcohol dễ bay hơi và khi bay hơi thu nhiệt từ da tay",
        "Ethylic alcohol nặng hơn nước"
      ],
      "ans": 2,
      "exp": "Nhiệt độ sôi thấp ($78,3^\\circ\\text{C}$) nên cồn bay hơi nhanh, thu nhiệt làm mát bề mặt da."
    },
    {
      "id": "b26_mc21",
      "lessonId": "b26",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $0,1\\text{ mol}$ ethylic alcohol ($\\ce{C2H5OH}$). Thể tích khí $\\ce{CO2}$ thu được ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$4,958\\text{ L}$",
        "$2,479\\text{ L}$",
        "$9,916\\text{ L}$",
        "$7,437\\text{ L}$"
      ],
      "ans": 0,
      "exp": "$\\ce{C2H5OH + 3O2 -> 2CO2 + 3H2O} \\Rightarrow n_{\\ce{CO2}} = 0,2\\text{ mol} \\Rightarrow V = 0,2 \\cdot 24,79 = 4,958\\text{ L}$."
    },
    {
      "id": "b26_tf01",
      "lessonId": "b26",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét cấu tạo, tính chất vật lí và độ cồn của Ethylic alcohol ($\\ce{C2H5OH}$):",
      "stmts": [
        {
          "t": "Phân tử ethylic alcohol có nhóm –OH gây nên tính chất hóa học đặc trưng.",
          "a": true
        },
        {
          "t": "Độ cồn là số gam ethylic alcohol nguyên chất có trong $100\\text{ g}$ dung dịch.",
          "a": false
        },
        {
          "t": "Ethylic alcohol tan vô hạn trong nước và hòa tan tốt iodine (tạo cồn iốt sát trùng).",
          "a": true
        },
        {
          "t": "Ethylic alcohol sôi ở $78,3^\\circ\\text{C}$, thấp hơn nhiệt độ sôi của nước ($100^\\circ\\text{C}$).",
          "a": true
        }
      ],
      "exp": "Độ cồn tính theo THỂ TÍCH (số mL cồn nguyên chất trong $100\\text{ mL}$ dung dịch ở $20^\\circ\\text{C}$).",
      "svg": "chem_alcohol_acid"
    },
    {
      "id": "b26_tf02",
      "lessonId": "b26",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét hai phương pháp điều chế và phản ứng hóa học của Ethylic alcohol:",
      "stmts": [
        {
          "t": "Ethylic alcohol làm giấy quỳ tím chuyển sang màu đỏ giống như dung dịch acid.",
          "a": false
        },
        {
          "t": "Lên men $1\\text{ mol}$ glucose tạo ra tối đa $2\\text{ mol }\\ce{C2H5OH}$ và $2\\text{ mol }\\ce{CO2}$.",
          "a": true
        },
        {
          "t": "Cộng nước vào ethylene ($\\ce{C2H4 + H2O ->[t^\\circ, H^+] C2H5OH}$) là phương pháp điều chế công nghiệp.",
          "a": true
        },
        {
          "t": "Khi đốt cháy $1\\text{ mol }\\ce{C2H5OH}$ cần $3\\text{ mol }\\ce{O2}$ và tạo ra $2\\text{ mol }\\ce{CO2}$, $3\\text{ mol }\\ce{H2O}$.",
          "a": true
        }
      ],
      "exp": "Ethylic alcohol là chất trung tính, KHÔNG làm đổi màu giấy quỳ tím."
    },
    {
      "id": "b26_tf03",
      "lessonId": "b26",
      "type": "tf",
      "lvl": "TH",
      "q": "Cho mẩu Natri dư vào cốc chứa dung dịch <strong>cồn $90^\\circ$</strong> (gồm $90\\%$ thể tích $\\ce{C2H5OH}$ và $10\\%$ thể tích $\\ce{H2O}$):",
      "stmts": [
        {
          "t": "Cả ethylic alcohol và nước trong dung dịch đều phản ứng với Na giải phóng khí $\\ce{H2}$.",
          "a": true
        },
        {
          "t": "Chỉ có ethylic alcohol phản ứng với Na, còn nước hoàn toàn không phản ứng.",
          "a": false
        },
        {
          "t": "Khí thoát ra trong phản ứng là khí hydrogen ($\\ce{H2}$) không màu, nhẹ hơn không khí.",
          "a": true
        },
        {
          "t": "Nếu chỉ dùng Na thì không phân biệt được cồn khan và nước cất (cả hai đều sủi bọt khí).",
          "a": true
        }
      ],
      "exp": "Nước phản ứng với Na thậm chí còn mạnh hơn ethylic alcohol: $\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$."
    },
    {
      "id": "b26_tf04",
      "lessonId": "b26",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét tác hại của rượu bia và ứng dụng có ích của ethylic alcohol:",
      "stmts": [
        {
          "t": "Xăng sinh học E5 chứa $5\\%$ thể tích ethanol góp phần giảm tiêu thụ xăng khoáng và bảo vệ môi trường.",
          "a": true
        },
        {
          "t": "Người dưới 18 tuổi tuyệt đối không được uống rượu bia vì gây ảnh hưởng nặng đến sự phát triển não bộ và sức khỏe.",
          "a": true
        },
        {
          "t": "Uống một ít rượu bia trước khi lái xe máy giúp tỉnh táo hơn và hoàn toàn được pháp luật cho phép.",
          "a": false
        },
        {
          "t": "Cồn y tế $70^\\circ$ có tác dụng sát khuẩn bề mặt da và dụng cụ y tế rất hiệu quả.",
          "a": true
        }
      ],
      "exp": "Luật Phòng chống tác hại của rượu bia Việt Nam nghiêm cấm tuyệt đối điều khiển phương tiện giao thông khi trong máu hoặc hơi thở có nồng độ cồn."
    },
    {
      "id": "b26_sa01",
      "lessonId": "b26",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của ethylic alcohol ($\\ce{C2H5OH}$, C = 12, H = 1, O = 16) bằng bao nhiêu g/mol?",
      "ans": "46",
      "exp": "$M = 12\\cdot 2 + 1\\cdot 6 + 16 = 46\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b26_sa02",
      "lessonId": "b26",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong $200\\text{ mL}$ dung dịch rượu $35^\\circ$ có chứa bao nhiêu mL ethylic alcohol nguyên chất?",
      "ans": "70",
      "exp": "$V_{\\ce{C2H5OH}} = 200 \\cdot 35\\% = 70\\text{ mL}$.",
      "unit": "mL"
    },
    {
      "id": "b26_sa03",
      "lessonId": "b26",
      "type": "sa",
      "lvl": "TH",
      "q": "Hòa tan $45\\text{ mL}$ ethylic alcohol nguyên chất vào nước cất để thu được đúng $150\\text{ mL}$ dung dịch (ở $20^\\circ\\text{C}$). Tính độ cồn của dung dịch thu được.",
      "ans": "30",
      "exp": "$\\text{Độ cồn} = \\frac{45}{150} \\times 100 = 30^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b26_sa04",
      "lessonId": "b26",
      "type": "sa",
      "lvl": "TH",
      "q": "Đốt cháy hoàn toàn $4,6\\text{ g}$ ethylic alcohol ($M = 46$) thu được bao nhiêu gam nước ($M = 18$)?",
      "ans": "5,4",
      "exp": "$n_{\\ce{C2H5OH}} = 0,1\\text{ mol} \\Rightarrow n_{\\ce{H2O}} = 0,3\\text{ mol} \\Rightarrow m_{\\ce{H2O}} = 0,3 \\cdot 18 = 5,4\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b26_sa05",
      "lessonId": "b26",
      "type": "sa",
      "lvl": "VD",
      "q": "Cho $23\\text{ g}$ ethylic alcohol nguyên chất ($M = 46$) tác dụng hoàn toàn với Na dư. Tính thể tích khí $\\ce{H2}$ thu được ở đkc ($24,79\\text{ L/mol}$, làm tròn 2 chữ số thập phân, đơn vị L).",
      "ans": "6,2",
      "exp": "$n_{\\ce{C2H5OH}} = 0,5\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0,25\\text{ mol} \\Rightarrow V = 0,25 \\cdot 24,79 = 6,1975 \\approx 6,20\\text{ L}$.",
      "unit": "L",
      "tol": 0.03
    },
    {
      "id": "b26_sa06",
      "lessonId": "b26",
      "type": "sa",
      "lvl": "VD",
      "q": "Pha thêm nước vào $100\\text{ mL}$ cồn $90^\\circ$ để thu được dung dịch cồn y tế $70^\\circ$ (bỏ qua sự co thể tích). Thể tích dung dịch cồn $70^\\circ$ thu được xấp xỉ bao nhiêu mL (làm tròn 1 chữ số thập phân)?",
      "ans": "128,6",
      "exp": "$V_{\\text{cồn nc}} = 90\\text{ mL} \\Rightarrow V_{\\text{dd mới}} = \\frac{90 \\cdot 100}{70} \\approx 128,6\\text{ mL}$.",
      "unit": "mL",
      "tol": 0.2
    },
    {
      "id": "b26_es01",
      "lessonId": "b26",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết công thức cấu tạo của ethylic alcohol, giải thích khái niệm <strong>độ cồn</strong> và viết PTHH minh họa 2 phản ứng đặc trưng (cháy và tác dụng với Na) cùng 2 phương pháp điều chế ethylic alcohol.",
      "rubric": [
        {
          "step": "CTCT $\\ce{CH3-CH2-OH}$; Độ cồn = số mL $\\ce{C2H5OH}$ nguyên chất trong $100\\text{ mL}$ dung dịch ở $20^\\circ\\text{C}$.",
          "pts": 0.3
        },
        {
          "step": "2 phản ứng: $\\ce{C2H5OH + 3O2 ->[t^\\circ] 2CO2 + 3H2O}$; $\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^}$.",
          "pts": 0.35
        },
        {
          "step": "2 điều chế: $\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$ và $\\ce{C2H4 + H2O ->[t^\\circ, H^+] C2H5OH}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b26_es02",
      "lessonId": "b26",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Cần lấy bao nhiêu mL ethylic alcohol nguyên chất ($100^\\circ$) và bao nhiêu mL nước cất để pha chế $400\\text{ mL}$ dung dịch cồn $75^\\circ$ (bỏ qua sự thay đổi thể tích khi trộn)? Tính khối lượng ethylic alcohol có trong $400\\text{ mL}$ dung dịch đó (biết $D_{\\ce{C2H5OH}} = 0,8\\text{ g/mL}$).",
      "rubric": [
        {
          "step": "Thể tích cồn nguyên chất: $V_{\\text{cồn}} = \\frac{400 \\cdot 75}{100} = 300\\text{ mL}$.",
          "pts": 0.35
        },
        {
          "step": "Thể tích nước cất cần thêm: $V_{\\text{nước}} = 400 - 300 = 100\\text{ mL}$.",
          "pts": 0.3
        },
        {
          "step": "Khối lượng ethylic alcohol: $m = V \\cdot D = 300 \\cdot 0,8 = 240\\text{ g}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b26_es03",
      "lessonId": "b26",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Đốt cháy hoàn toàn $11,5\\text{ g}$ ethylic alcohol ($M = 46$).<br/>a) Tính thể tích khí $\\ce{O2}$ (đkc $24,79\\text{ L/mol}$) cần dùng.<br/>b) Dẫn toàn bộ khí $\\ce{CO2}$ tạo thành vào dung dịch nước vôi trong $\\ce{Ca(OH)2}$ dư, tính khối lượng kết tủa trắng thu được.",
      "rubric": [
        {
          "step": "a) $n_{\\ce{C2H5OH}} = 11,5/46 = 0,25\\text{ mol}$. PTHH: $\\ce{C2H5OH + 3O2 ->[t^\\circ] 2CO2 + 3H2O}$.",
          "pts": 0.3
        },
        {
          "step": "$n_{\\ce{O2}} = 3 \\cdot 0,25 = 0,75\\text{ mol} \\Rightarrow V_{\\ce{O2}} = 0,75 \\cdot 24,79 = 18,5925\\text{ L}$.",
          "pts": 0.35
        },
        {
          "step": "b) $n_{\\ce{CO2}} = 2 \\cdot 0,25 = 0,5\\text{ mol} = n_{\\ce{CaCO3}} \\Rightarrow m_{\\ce{CaCO3}} = 0,5 \\cdot 100 = 50\\text{ g}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b26_es04",
      "lessonId": "b26",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Từ $1\\text{ tấn}$ tinh bột ngô (chứa $81\\%$ tinh bột nguyên chất, còn lại tạp chất không lên men), người ta tiến hành thủy phân rồi lên men tạo ethylic alcohol với hiệu suất cả quá trình đạt $80\\%$. Tính thể tích dung dịch rượu $46^\\circ$ thu được (theo lít, biết $D_{\\ce{C2H5OH}} = 0,8\\text{ g/mL}$).",
      "rubric": [
        {
          "step": "Khối lượng tinh bột nguyên chất: $m_{\\text{tb}} = 1000 \\cdot 81\\% = 810\\text{ kg}$. Sơ đồ: $\\ce{(C6H10O5)_n -> nC6H12O6 -> 2nC2H5OH}$.",
          "pts": 0.3
        },
        {
          "step": "Khối lượng $\\ce{C2H5OH}$ thu được ($H = 80\\%$): $m_{\\ce{C2H5OH}} = 810 \\cdot \\frac{92}{162} \\cdot 0,8 = 368\\text{ kg}$.",
          "pts": 0.35
        },
        {
          "step": "Thể tích cồn nguyên chất: $V_{\\text{nc}} = \\frac{368}{0,8} = 460\\text{ L} \\Rightarrow V_{\\text{rượu }46^\\circ} = \\frac{460 \\cdot 100}{46} = 1000\\text{ L}$.",
          "pts": 0.35
        }
      ]
    }
  ],
  "b27": [
    {
      "id": "b27_mc01",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức cấu tạo thu gọn của <strong>acetic acid</strong> là gì?",
      "opts": [
        "$\\ce{CH3-COOC2H5}$",
        "$\\ce{CH3-COOH}$",
        "$\\ce{H-COOH}$",
        "$\\ce{CH3-CH2-OH}$"
      ],
      "ans": 1,
      "exp": "Acetic acid có CTPT $\\ce{C2H4O2}$ và CTCT $\\ce{CH3-COOH}$ (chứa nhóm chức carboxyl –COOH).",
      "svg": "chem_alcohol_acid"
    },
    {
      "id": "b27_mc02",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm chức nào trong phân tử acetic acid quyết định <strong>tính acid</strong> đặc trưng của nó?",
      "opts": [
        "Liên kết đơn C–C",
        "Nhóm hydroxyl (–OH) gắn với gốc hydrocarbon",
        "Nhóm carboxyl (–COOH)",
        "Nhóm methyl ($\\ce{-CH3}$)"
      ],
      "ans": 2,
      "exp": "Nhóm –COOH dễ phân li giải phóng ion $\\ce{H+}$ trong nước gây nên tính acid yếu của acetic acid."
    },
    {
      "id": "b27_mc03",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Giấm ăn</strong> dùng phổ biến trong nhà bếp là dung dịch acetic acid loãng có nồng độ khoảng bao nhiêu phần trăm?",
      "opts": [
        "Từ $40\\%$ đến $50\\%$",
        "Từ $70\\%$ đến $90\\%$",
        "Từ $2\\%$ đến $5\\%$",
        "$100\\%$ nguyên chất"
      ],
      "ans": 2,
      "exp": "Giấm ăn là dung dịch chứa 2% – 5% acetic acid trong nước."
    },
    {
      "id": "b27_mc04",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi nhỏ dung dịch acetic acid lên mẩu giấy quỳ tím, giấy quỳ tím chuyển sang màu gì?",
      "opts": [
        "Màu xanh lam",
        "Màu hồng đậm",
        "Màu đỏ",
        "Không đổi màu"
      ],
      "ans": 2,
      "exp": "Acetic acid mang đầy đủ tính chất của một acid nên làm quỳ tím hóa đỏ."
    },
    {
      "id": "b27_mc05",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Dung dịch acetic acid tác dụng được với <strong>tất cả</strong> các chất trong dãy nào sau đây?",
      "opts": [
        "$\\ce{Ag, Na2SO4, NaOH, CaCO3}$",
        "$\\ce{Mg, CuO, NaOH, CaCO3}$",
        "$\\ce{Cu, CuO, NaOH, NaCl}$",
        "$\\ce{Au, Cu, NaCl, HCl}$"
      ],
      "ans": 1,
      "exp": "Acetic acid tác dụng với kim loại trước H (Mg, Zn, Fe), oxide base (CuO), base (NaOH) và muối carbonate ($\\ce{CaCO3}$); không tác dụng Cu, Ag, Au, NaCl."
    },
    {
      "id": "b27_mc06",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Phản ứng đun nóng giữa acetic acid ($\\ce{CH3COOH}$) và ethylic alcohol ($\\ce{C2H5OH}$) có xúc tác $\\ce{H2SO4}$ đặc gọi là phản ứng gì?",
      "opts": [
        "Phản ứng xà phòng hóa",
        "Phản ứng ester hóa",
        "Phản ứng tráng bạc",
        "Phản ứng trùng hợp"
      ],
      "ans": 1,
      "exp": "$\\ce{CH3COOH + C2H5OH <=>[H2SO4 đặc, t^\\circ] CH3COOC2H5 + H2O}$ là phản ứng ester hóa (thuận nghịch).",
      "svg": "chem_esterification"
    },
    {
      "id": "b27_mc07",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Sản phẩm hữu cơ tạo thành trong phản ứng ester hóa giữa $\\ce{CH3COOH}$ và $\\ce{C2H5OH}$ có tên gọi và công thức là:",
      "opts": [
        "Ethyl chloride ($\\ce{C2H5Cl}$)",
        "Sodium acetate ($\\ce{CH3COONa}$)",
        "Methyl acetate ($\\ce{CH3COOCH3}$)",
        "Ethyl acetate ($\\ce{CH3COOC2H5}$)"
      ],
      "ans": 3,
      "exp": "Ethyl acetate ($\\ce{CH3COOC2H5}$) là chất lỏng không màu, mùi thơm nhẹ, ít tan trong nước và nổi trên mặt nước."
    },
    {
      "id": "b27_mc08",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong dân gian và công nghiệp thực phẩm, giấm ăn được điều chế bằng phương pháp <strong>lên men giấm</strong> từ dung dịch nào?",
      "opts": [
        "Dung dịch ethylic alcohol loãng",
        "Dung dịch đường glucose trong bình kín không có không khí",
        "Khí methane đốt cháy trong oxygen",
        "Dung dịch muối ăn bão hòa"
      ],
      "ans": 0,
      "exp": "PTHH lên men giấm: $\\ce{C2H5OH + O2 ->[\\text{men giấm}] CH3COOH + H2O}$."
    },
    {
      "id": "b27_mc09",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong thí nghiệm điều chế ethyl acetate, chất <strong>$\\ce{H2SO4}$ đặc</strong> có hai vai trò quan trọng nào?",
      "opts": [
        "Chỉ làm chất tạo màu cho sản phẩm",
        "Vừa làm xúc tác vừa hút nước tăng hiệu suất",
        "Vừa làm dung môi hòa tan ester vừa làm lạnh ống nghiệm",
        "Chỉ để trung hòa acetic acid dư"
      ],
      "ans": 1,
      "exp": "$\\ce{H2SO4}$ đặc đóng vai trò chất xúc tác và hút nước (chuyển dịch cân bằng thuận nghịch theo chiều tạo ester).",
      "svg": "chem_esterification"
    },
    {
      "id": "b27_mc10",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "TH",
      "q": "Sau khi đun cách thủy hỗn hợp phản ứng ester hóa, người ta đổ sản phẩm vào ống nghiệm chứa <strong>dung dịch NaCl bão hòa</strong> nhằm mục đích chính gì?",
      "opts": [
        "Giảm độ tan của ester, giúp lớp ester nổi tách rõ",
        "Để khử hoàn toàn mùi thơm của ester",
        "Để làm đông cứng ethyl acetate thành chất rắn",
        "Để NaCl phản ứng tạo thêm ester mới"
      ],
      "ans": 0,
      "exp": "Dung dịch NaCl bão hòa giúp tách lớp ester (nhẹ hơn, không tan) nổi rõ rệt trên bề mặt."
    },
    {
      "id": "b27_mc11",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao có thể dùng <strong>giấm ăn</strong> để tẩy sạch lớp cặn trắng bám lâu ngày dưới đáy ấm đun nước?",
      "opts": [
        "Vì giấm ăn biến $\\ce{CaCO3}$ thành đá cứng hơn",
        "Vì giấm ăn hòa tan lớp kim loại nhôm của ấm",
        "Vì giấm ăn làm cặn vôi nóng chảy ở $25^\\circ\\text{C}$",
        "Acetic acid hòa tan cặn $\\ce{CaCO3}$ thành muối tan"
      ],
      "ans": 3,
      "exp": "$\\ce{2CH3COOH + CaCO3 -> (CH3COO)2Ca (tan) + CO2 ^ + H2O}$."
    },
    {
      "id": "b27_mc12",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "TH",
      "q": "Để phân biệt 2 lọ dung dịch mất nhãn đựng <strong>ethylic alcohol ($\\ce{C2H5OH}$)</strong> và <strong>acetic acid ($\\ce{CH3COOH}$)</strong>, thuốc thử nào sau đây <strong>không dùng được</strong>?",
      "opts": [
        "Bột đồng(II) oxide ($\\ce{CuO}$) đun nhẹ",
        "Giấy quỳ tím",
        "Kim loại Natri (Na)",
        "Đá vôi ($\\ce{CaCO3}$)"
      ],
      "ans": 2,
      "exp": "Bẫy nhận biết: Cả $\\ce{C2H5OH}$ và $\\ce{CH3COOH}$ đều tác dụng với Na giải phóng khí $\\ce{H2}$ nên không phân biệt được bằng Na; nên dùng quỳ tím hoặc $\\ce{CaCO3}$."
    },
    {
      "id": "b27_mc13",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao rượu vang nhẹ (nồng độ cồn thấp) nếu mở nắp để lâu ngày ngoài không khí thường bị <strong>chua</strong>?",
      "opts": [
        "Ethylic alcohol bị oxi hóa bởi men giấm tạo acetic acid",
        "Do rượu phản ứng với khí nitrogen trong không khí",
        "Do khí $\\ce{CO2}$ hòa tan vào rượu tạo thành đường",
        "Do rượu bay hơi hết chỉ còn lại muối ăn"
      ],
      "ans": 0,
      "exp": "$\\ce{C2H5OH + O2 ->[\\text{men giấm}] CH3COOH + H2O}$ tạo vị chua của giấm."
    },
    {
      "id": "b27_mc14",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "VD",
      "q": "Trung hòa vừa đủ $100\\text{ mL}$ dung dịch acetic acid $1\\text{ M}$ cần dùng bao nhiêu mL dung dịch NaOH $0,5\\text{ M}$?",
      "opts": [
        "$200\\text{ mL}$",
        "$100\\text{ mL}$",
        "$400\\text{ mL}$",
        "$50\\text{ mL}$"
      ],
      "ans": 0,
      "exp": "$n_{\\ce{CH3COOH}} = 0,1\\text{ mol}$. $\\ce{CH3COOH + NaOH -> CH3COONa + H2O} \\Rightarrow n_{\\ce{NaOH}} = 0,1\\text{ mol} \\Rightarrow V_{\\ce{NaOH}} = \\frac{0,1}{0,5} = 0,2\\text{ L} = 200\\text{ mL}$."
    },
    {
      "id": "b27_mc15",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $12\\text{ g}$ acetic acid ($M = 60$) tác dụng với $11,5\\text{ g}$ ethylic alcohol ($M = 46$) có $\\ce{H2SO4}$ đặc làm xúc tác, đun nóng, hiệu suất phản ứng ester hóa đạt $60\\%$. Khối lượng ethyl acetate ($M = 88$) thu được là bao nhiêu?",
      "opts": [
        "$17,60\\text{ g}$",
        "$13,20\\text{ g}$",
        "$8,80\\text{ g}$",
        "$10,56\\text{ g}$"
      ],
      "ans": 3,
      "exp": "$n_{\\text{acid}} = 12/60 = 0,2\\text{ mol}$; $n_{\\text{alcohol}} = 11,5/46 = 0,25\\text{ mol}$ (dư) $\\Rightarrow$ tính theo acid: $m_{\\text{ester}} = 0,2 \\cdot 88 \\cdot 0,6 = 10,56\\text{ g}$."
    },
    {
      "id": "b27_mc16",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho bột $\\ce{CaCO3}$ dư vào $200\\text{ g}$ dung dịch giấm ăn chứa $3\\%$ acetic acid ($M = 60$). Thể tích khí $\\ce{CO2}$ thu được ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$0,6198\\text{ L}$",
        "$2,4790\\text{ L}$",
        "$4,9580\\text{ L}$",
        "$1,2395\\text{ L}$"
      ],
      "ans": 3,
      "exp": "$m_{\\ce{CH3COOH}} = 200 \\cdot 3\\% = 6\\text{ g} \\Rightarrow n_{\\text{acid}} = 0,1\\text{ mol}$. $\\ce{2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2 ^ + H2O} \\Rightarrow n_{\\ce{CO2}} = 0,05\\text{ mol} \\Rightarrow V = 0,05 \\cdot 24,79 = 1,2395\\text{ L}$."
    },
    {
      "id": "b27_mc17",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Tính chất vật lí nào sau đây là <strong>đúng</strong> với acetic acid ($\\ce{CH3COOH}$) ở điều kiện thường?",
      "opts": [
        "Chất khí có mùi thơm hoa quả",
        "Lỏng không màu, vị chua, tan vô hạn trong nước",
        "Chất rắn màu trắng, không tan trong nước",
        "Chất lỏng màu xanh lam, nhẹ hơn dầu ăn"
      ],
      "ans": 1,
      "exp": "Acetic acid lỏng không màu, vị chua (thành phần chính của giấm ăn), tan vô hạn trong nước."
    },
    {
      "id": "b27_mc18",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi cho dung dịch acetic acid tác dụng với dung dịch base <strong>NaOH</strong>, sản phẩm muối tạo thành có công thức là gì?",
      "opts": [
        "$\\ce{Na2CO3}$",
        "$\\ce{C2H5ONa}$",
        "$\\ce{CH3COONa}$",
        "$\\ce{CH3COOC2H5}$"
      ],
      "ans": 2,
      "exp": "PTHH trung hòa: $\\ce{CH3COOH + NaOH -> CH3COONa + H2O}$."
    },
    {
      "id": "b27_mc19",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhỏ dung dịch acetic acid vào ống nghiệm chứa bột <strong>đồng(II) oxide (CuO)</strong> màu đen rồi đun nhẹ, hiện tượng quan sát được là:",
      "opts": [
        "Có bọt khí $\\ce{H2}$ thoát ra mạnh",
        "Xuất hiện lớp bạc sáng bóng",
        "Bột CuO đen tan dần, dd chuyển màu xanh lam",
        "Bột CuO không tan và không đổi màu"
      ],
      "ans": 2,
      "exp": "PTHH: $\\ce{2CH3COOH + CuO -> (CH3COO)2Cu + H2O}$ (dung dịch muối đồng(II) màu xanh lam)."
    },
    {
      "id": "b27_mc20",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi làm món nộm hoặc nước chấm, người ta thường dùng giấm ăn (dung dịch $\\ce{CH3COOH}\\; 2\\text{–}5\\%$). Giấm ăn có thể tác dụng với vỏ trứng gà (chứa nhiều $\\ce{CaCO3}$) làm thoát ra khí nào?",
      "opts": [
        "Khí carbon dioxide ($\\ce{CO2}$)",
        "Khí chlorine ($\\ce{Cl2}$)",
        "Khí hydrogen ($\\ce{H2}$)",
        "Khí oxygen ($\\ce{O2}$)"
      ],
      "ans": 0,
      "exp": "$\\ce{2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2 ^ + H2O}$."
    },
    {
      "id": "b27_mc21",
      "lessonId": "b27",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $6\\text{ g}$ acetic acid ($M = 60$) tác dụng hoàn toàn với bột $\\ce{CaCO3}$ dư. Thể tích khí $\\ce{CO2}$ thu được ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$4,9580\\text{ L}$",
        "$1,2395\\text{ L}$",
        "$0,6198\\text{ L}$",
        "$2,4790\\text{ L}$"
      ],
      "ans": 1,
      "exp": "$n_{\\text{acid}} = 6/60 = 0,1\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 0,05\\text{ mol} \\Rightarrow V = 0,05 \\cdot 24,79 = 1,2395\\text{ L}$."
    },
    {
      "id": "b27_tf01",
      "lessonId": "b27",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét tính chất hóa học của dung dịch <strong>Acetic acid ($\\ce{CH3COOH}$)</strong>:",
      "stmts": [
        {
          "t": "Tác dụng với kim loại đồng (Cu) ở nhiệt độ thường giải phóng khí $\\ce{H2}$.",
          "a": false
        },
        {
          "t": "Làm giấy quỳ tím chuyển sang màu đỏ.",
          "a": true
        },
        {
          "t": "Tác dụng với kẽm (Zn) giải phóng khí $\\ce{H2}$ và tạo muối zinc acetate $\\ce{(CH3COO)2Zn}$.",
          "a": true
        },
        {
          "t": "Tác dụng với đá vôi ($\\ce{CaCO3}$) sủi bọt khí $\\ce{CO2}$.",
          "a": true
        }
      ],
      "exp": "Đồng (Cu) đứng sau H trong dãy hoạt động hóa học nên không phản ứng với dung dịch acetic acid."
    },
    {
      "id": "b27_tf02",
      "lessonId": "b27",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát sơ đồ thí nghiệm điều chế Ethyl acetate ($\\ce{CH3COOC2H5}$) trong phòng thí nghiệm:",
      "stmts": [
        {
          "t": "Phản ứng ester hóa là phản ứng thuận nghịch (biểu diễn bằng mũi tên 2 chiều $\\rightleftharpoons$).",
          "a": true
        },
        {
          "t": "Khi đổ vào dung dịch NaCl bão hòa, lớp ethyl acetate chìm xuống dưới đáy ống nghiệm.",
          "a": false
        },
        {
          "t": "Sản phẩm ethyl acetate là chất lỏng không màu, có mùi thơm nhẹ dễ chịu.",
          "a": true
        },
        {
          "t": "Đun cách thủy hỗn hợp ở $60\\text{–}70^\\circ\\text{C}$ giúp kiểm soát nhiệt độ đều và hạn chế cồn bay hơi quá mạnh.",
          "a": true
        }
      ],
      "exp": "Ethyl acetate nhẹ hơn nước và không tan nên NỔI LÊN PHÍA TRÊN lớp dung dịch NaCl bão hòa.",
      "svg": "chem_esterification"
    },
    {
      "id": "b27_tf03",
      "lessonId": "b27",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh nhóm chức và tính chất giữa Ethylic alcohol ($\\ce{C2H5OH}$) và Acetic acid ($\\ce{CH3COOH}$):",
      "stmts": [
        {
          "t": "Cả hai chất đều tác dụng được với kim loại Na giải phóng khí $\\ce{H2}$.",
          "a": true
        },
        {
          "t": "Chỉ acetic acid tác dụng được với dung dịch NaOH và muối $\\ce{Na2CO3}$, còn ethylic alcohol thì không.",
          "a": true
        },
        {
          "t": "Cả hai chất đều làm giấy quỳ tím chuyển sang màu đỏ.",
          "a": false
        },
        {
          "t": "Cả hai chất đều là chất lỏng không màu, tan vô hạn trong nước ở điều kiện thường.",
          "a": true
        }
      ],
      "exp": "Chỉ acetic acid làm đỏ quỳ tím; ethylic alcohol không làm đổi màu quỳ tím.",
      "svg": "chem_alcohol_acid"
    },
    {
      "id": "b27_tf04",
      "lessonId": "b27",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho $150\\text{ mL}$ dung dịch $\\ce{CH3COOH}\\; 2\\text{ M}$ tác dụng hoàn toàn với bột Mg dư (Mg = 24, đkc $24,79\\text{ L/mol}$):",
      "stmts": [
        {
          "t": "Phương trình phản ứng là $\\ce{2CH3COOH + Mg -> (CH3COO)2Mg + H2 ^}$.",
          "a": true
        },
        {
          "t": "Số mol $\\ce{CH3COOH}$ tham gia phản ứng là $0,3\\text{ mol}$.",
          "a": true
        },
        {
          "t": "Thể tích khí $\\ce{H2}$ thu được ở đkc là $3,7185\\text{ L}$ ($0,15\\text{ mol}$).",
          "a": true
        },
        {
          "t": "Khối lượng kim loại Mg đã bị hòa tan là $7,2\\text{ g}$.",
          "a": false
        }
      ],
      "exp": "$n_{\\ce{Mg}} = \\frac{1}{2}n_{\\text{acid}} = 0,15\\text{ mol} \\Rightarrow m_{\\ce{Mg}} = 0,15 \\cdot 24 = 3,6\\text{ g}$ (không phải $7,2\\text{ g}$)."
    },
    {
      "id": "b27_sa01",
      "lessonId": "b27",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của acetic acid ($\\ce{CH3COOH}$, C = 12, H = 1, O = 16) bằng bao nhiêu g/mol?",
      "ans": "60",
      "exp": "$M = 12\\cdot 2 + 1\\cdot 4 + 16\\cdot 2 = 60\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b27_sa02",
      "lessonId": "b27",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của ester ethyl acetate ($\\ce{CH3COOC2H5}$) bằng bao nhiêu g/mol?",
      "ans": "88",
      "exp": "$M = 12\\cdot 4 + 1\\cdot 8 + 16\\cdot 2 = 88\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b27_sa03",
      "lessonId": "b27",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho $6\\text{ g}$ acetic acid ($M = 60$) tác dụng vừa đủ với dung dịch NaOH. Tính khối lượng muối sodium acetate ($\\ce{CH3COONa}, M = 82$) thu được (theo gam).",
      "ans": "8,2",
      "exp": "$n_{\\text{acid}} = 0,1\\text{ mol} = n_{\\ce{CH3COONa}} \\Rightarrow m = 0,1 \\cdot 82 = 8,2\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b27_sa04",
      "lessonId": "b27",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho $12\\text{ g}$ acetic acid ($M = 60$) tác dụng hoàn toàn với bột Zn dư. Tính thể tích khí $\\ce{H2}$ thu được ở đkc ($24,79\\text{ L/mol}$, làm tròn 2 chữ số thập phân, đơn vị L).",
      "ans": "2,48",
      "exp": "$n_{\\text{acid}} = 0,2\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0,1\\text{ mol} \\Rightarrow V = 2,479 \\approx 2,48\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b27_sa05",
      "lessonId": "b27",
      "type": "sa",
      "lvl": "VD",
      "q": "Cho $100\\text{ g}$ dung dịch giấm ăn tác dụng vừa đủ với $2,5\\text{ g}$ $\\ce{CaCO3}$ ($M = 100$). Tính nồng độ phần trăm ($C\\%$) của acetic acid trong loại giấm ăn đó.",
      "ans": "3",
      "exp": "$n_{\\ce{CaCO3}} = 0,025\\text{ mol} \\Rightarrow n_{\\text{acid}} = 0,05\\text{ mol} \\Rightarrow m_{\\text{acid}} = 0,05 \\cdot 60 = 3\\text{ g} \\Rightarrow C\\% = 3\\%$.",
      "unit": "%"
    },
    {
      "id": "b27_sa06",
      "lessonId": "b27",
      "type": "sa",
      "lvl": "VD",
      "q": "Đun nóng $6\\text{ g}$ $\\ce{CH3COOH}$ với lượng dư $\\ce{C2H5OH}$ (xúc tác $\\ce{H2SO4}$ đặc) thu được $5,28\\text{ g}$ ethyl acetate ($M = 88$). Tính hiệu suất phản ứng ester hóa (theo %).",
      "ans": "60",
      "exp": "$n_{\\text{acid}} = 0,1\\text{ mol}$; $n_{\\text{ester}} = 5,28/88 = 0,06\\text{ mol} \\Rightarrow H = \\frac{0,06}{0,1} \\cdot 100\\% = 60\\%$.",
      "unit": "%"
    },
    {
      "id": "b27_es01",
      "lessonId": "b27",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết phương trình hóa học của acetic acid ($\\ce{CH3COOH}$) lần lượt tác dụng với: (1) Zn; (2) CuO; (3) NaOH; (4) $\\ce{CaCO3}$.",
      "rubric": [
        {
          "step": "(1) $\\ce{2CH3COOH + Zn -> (CH3COO)2Zn + H2 ^}$.",
          "pts": 0.25
        },
        {
          "step": "(2) $\\ce{2CH3COOH + CuO -> (CH3COO)2Cu + H2O}$.",
          "pts": 0.25
        },
        {
          "step": "(3) $\\ce{CH3COOH + NaOH -> CH3COONa + H2O}$.",
          "pts": 0.25
        },
        {
          "step": "(4) $\\ce{2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2 ^ + H2O}$.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b27_es02",
      "lessonId": "b27",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết phương trình phản ứng ester hóa điều chế ethyl acetate và phương trình lên men giấm từ ethylic alcohol. Nêu vai trò của $\\ce{H2SO4}$ đặc và dung dịch NaCl bão hòa trong thí nghiệm ester hóa.",
      "rubric": [
        {
          "step": "Ester hóa: $\\ce{CH3COOH + C2H5OH <=>[H2SO4 đặc, t^\\circ] CH3COOC2H5 + H2O}$.",
          "pts": 0.35
        },
        {
          "step": "Lên men giấm: $\\ce{C2H5OH + O2 ->[\\text{men giấm}] CH3COOH + H2O}$.",
          "pts": 0.3
        },
        {
          "step": "$\\ce{H2SO4}$ đặc vừa làm xúc tác vừa hút nước tăng hiệu suất; dd NaCl bão hòa giúp lớp ester nổi tách rõ ràng hơn.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b27_es03",
      "lessonId": "b27",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trình bày cách nhận biết 3 lọ chất lỏng không màu mất nhãn: <strong>nước cất, ethylic alcohol ($\\ce{C2H5OH}$) và acetic acid ($\\ce{CH3COOH}$)</strong>. Viết PTHH minh họa (nếu có).",
      "rubric": [
        {
          "step": "Bước 1: Dùng giấy quỳ tím thử từng mẫu — mẫu làm quỳ tím hóa đỏ là <strong>acetic acid</strong>; hai mẫu không đổi màu là nước cất và ethylic alcohol.",
          "pts": 0.45
        },
        {
          "step": "Bước 2: Lấy một ít hai mẫu còn lại đốt trên bát sứ (hoặc nhận biết bằng độ sôi/mùi đặc trưng): mẫu bắt lửa cháy với ngọn lửa xanh mờ là <strong>ethylic alcohol</strong> ($\\ce{C2H5OH + 3O2 ->[t^\\circ] 2CO2 + 3H2O}$); mẫu không cháy là <strong>nước cất</strong>.",
          "pts": 0.55
        }
      ]
    },
    {
      "id": "b27_es04",
      "lessonId": "b27",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Cho $25,2\\text{ g}$ hỗn hợp X gồm ethylic alcohol ($M = 46$) và acetic acid ($M = 60$) tác dụng vừa đủ với $200\\text{ mL}$ dung dịch NaOH $1\\text{ M}$.<br/>a) Tính khối lượng mỗi chất có trong hỗn hợp X.<br/>b) Nếu đun nóng toàn bộ hỗn hợp X trên với $\\ce{H2SO4}$ đặc làm xúc tác (hiệu suất phản ứng ester hóa đạt $70\\%$), tính khối lượng ethyl acetate ($M = 88$) thu được.",
      "rubric": [
        {
          "step": "a) Chỉ $\\ce{CH3COOH}$ phản ứng với NaOH: $n_{\\ce{CH3COOH}} = n_{\\ce{NaOH}} = 0,2\\text{ mol} \\Rightarrow m_{\\ce{CH3COOH}} = 0,2 \\cdot 60 = 12\\text{ g}$.",
          "pts": 0.35
        },
        {
          "step": "Khối lượng ethylic alcohol: $m_{\\ce{C2H5OH}} = 25,2 - 12 = 13,2\\text{ g}$ ($n_{\\ce{C2H5OH}} = 13,2/46 \\approx 0,287\\text{ mol} > 0,2\\text{ mol}$).",
          "pts": 0.3
        },
        {
          "step": "b) Tính hiệu suất ester hóa theo chất ít hơn ($\\ce{CH3COOH}$, $0,2\\text{ mol}$): $m_{\\text{ester}} = 0,2 \\cdot 88 \\cdot 70\\% = 12,32\\text{ g}$.",
          "pts": 0.35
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
