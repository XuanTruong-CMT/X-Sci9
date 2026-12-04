/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 2 (Gói 5.5): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 13, Bài 14, Bài 15)
 * Đường dẫn: data/q-b13-b15.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b13": [
    {
      "id": "b13_mc01",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Biểu thức đúng để tính <strong>năng lượng điện tiêu thụ</strong> ($W$) trên một đoạn mạch có hiệu điện thế $U$, cường độ dòng điện $I$ chạy qua trong thời gian $t$ là gì?",
      "opts": [
        "$W = U \\cdot I \\cdot t$",
        "$W = \\frac{U \\cdot I}{t}$",
        "$W = U \\cdot I$",
        "$W = \\frac{U}{I} \\cdot t$"
      ],
      "ans": 0,
      "exp": "Năng lượng của dòng điện (điện năng tiêu thụ) tính bằng công thức $W = U \\cdot I \\cdot t$ (J)."
    },
    {
      "id": "b13_mc02",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tính <strong>công suất điện</strong> ($\\mathcal{P}$) của một đoạn mạch có hiệu điện thế $U$ và cường độ dòng điện $I$ là gì?",
      "opts": [
        "$\\mathcal{P} = U \\cdot I \\cdot t$",
        "$\\mathcal{P} = \\frac{I}{U}$",
        "$\\mathcal{P} = \\frac{U}{I}$",
        "$\\mathcal{P} = U \\cdot I$"
      ],
      "ans": 3,
      "exp": "Công suất điện là năng lượng dòng điện tiêu thụ trong 1 giây: $\\mathcal{P} = \\frac{W}{t} = U \\cdot I$ (W)."
    },
    {
      "id": "b13_mc03",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hệ đơn vị SI, đơn vị của năng lượng điện ($W$) và công suất điện ($\\mathcal{P}$) lần lượt là:",
      "opts": [
        "Jun (J) và Oát (W)",
        "Vôn (V) và Ampe (A)",
        "Ôm ($\\Omega$) và Oát (W)",
        "Oát (W) và Jun (J)"
      ],
      "ans": 0,
      "exp": "Năng lượng điện đo bằng Jun (J); công suất điện đo bằng Oát (W)."
    },
    {
      "id": "b13_mc04",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Trên công tơ điện gia đình, <strong>1 số điện ($1\\text{ kWh}$)</strong> tương ứng với bao nhiêu Jun?",
      "opts": [
        "$3600\\text{ J}$",
        "$3,6 \\cdot 10^3\\text{ J}$",
        "$3,6 \\cdot 10^6\\text{ J}$",
        "$1000\\text{ J}$"
      ],
      "ans": 2,
      "exp": "$1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3\\,600\\,000\\text{ J} = 3,6 \\cdot 10^6\\text{ J}$."
    },
    {
      "id": "b13_mc05",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Dụng cụ dùng để đo trực tiếp <strong>điện năng tiêu thụ</strong> (tính bằng kWh) của các hộ gia đình là thiết bị nào?",
      "opts": [
        "Vôn kế",
        "Ampe kế",
        "Công tơ điện",
        "Biến trở"
      ],
      "ans": 2,
      "exp": "Công tơ điện đo tổng năng lượng điện tiêu thụ theo đơn vị kWh (mỗi 1 kWh gọi là 1 số điện)."
    },
    {
      "id": "b13_mc06",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Trên một bóng đèn có ghi <strong>$220\\text{ V} - 60\\text{ W}$</strong>. Các số ghi này cho biết điều gì?",
      "opts": [
        "Hiệu điện thế định mức $220\\text{ V}$, công suất $60\\text{ W}$",
        "Cường độ dòng điện định mức của đèn là $60\\text{ A}$",
        "Đèn luôn tiêu thụ đúng $60\\text{ J}$ mỗi giờ",
        "Điện trở của đèn bằng $220\\ \\Omega$"
      ],
      "ans": 0,
      "exp": "Khi mắc đèn vào đúng hiệu điện thế định mức $220\\text{ V}$ thì đèn sáng bình thường và tiêu thụ công suất $60\\text{ W}$."
    },
    {
      "id": "b13_mc07",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Đối với đoạn mạch chỉ có điện trở thuần $R$, công thức nào sau đây <strong>không đúng</strong> khi tính công suất điện?",
      "opts": [
        "$\\mathcal{P} = I^2 R$",
        "$\\mathcal{P} = \\frac{U^2}{R}$",
        "$\\mathcal{P} = U \\cdot I$",
        "$\\mathcal{P} = \\frac{R}{U^2}$"
      ],
      "ans": 3,
      "exp": "Thay $I = U/R$ hoặc $U = IR$ vào $\\mathcal{P} = UI$ ta có $\\mathcal{P} = I^2 R = \\frac{U^2}{R}$; công thức $\\frac{R}{U^2}$ là sai."
    },
    {
      "id": "b13_mc08",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi hoạt động bình thường, ở thiết bị nào sau đây năng lượng điện chủ yếu chuyển hóa thành <strong>nhiệt năng</strong>?",
      "opts": [
        "Đèn LED chiếu sáng",
        "Ấm đun nước siêu tốc",
        "Quạt điện",
        "Máy bơm nước"
      ],
      "ans": 1,
      "exp": "Ấm siêu tốc, bàn là, bếp điện chuyển hóa hầu hết điện năng thành nhiệt năng."
    },
    {
      "id": "b13_mc09",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "TH",
      "q": "Một bóng đèn mắc vào hiệu điện thế $U = 12\\text{ V}$, cường độ dòng điện chạy qua đèn là $I = 0,5\\text{ A}$. Công suất điện của bóng đèn bằng bao nhiêu?",
      "opts": [
        "$12,5\\text{ W}$",
        "$3\\text{ W}$",
        "$24\\text{ W}$",
        "$6\\text{ W}$"
      ],
      "ans": 3,
      "exp": "$\\mathcal{P} = U \\cdot I = 12 \\cdot 0,5 = 6\\text{ W}$."
    },
    {
      "id": "b13_mc10",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "TH",
      "q": "Một bếp điện có công suất $1000\\text{ W}$ hoạt động liên tục trong $30\\text{ phút}$. Năng lượng điện mà bếp tiêu thụ bằng bao nhiêu?",
      "opts": [
        "$1,8 \\cdot 10^6\\text{ J}$",
        "$3,6 \\cdot 10^6\\text{ J}$",
        "$30\\,000\\text{ J}$",
        "$180\\,000\\text{ J}$"
      ],
      "ans": 0,
      "exp": "Đổi $t = 30\\text{ phút} = 1800\\text{ s} = 0,5\\text{ h}$. $W = 1000 \\cdot 1800 = 1,8\\cdot 10^6\\text{ J} = 0,5\\text{ kWh}$."
    },
    {
      "id": "b13_mc11",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "TH",
      "q": "Một bóng đèn sợi đốt ghi $220\\text{ V} - 110\\text{ W}$. Khi đèn sáng bình thường, cường độ dòng điện chạy qua đèn và điện trở của đèn lần lượt là:",
      "opts": [
        "$I = 2\\text{ A}$ và $R = 110\\ \\Omega$",
        "$I = 0,5\\text{ A}$ và $R = 220\\ \\Omega$",
        "$I = 0,5\\text{ A}$ và $R = 440\\ \\Omega$",
        "$I = 1\\text{ A}$ và $R = 220\\ \\Omega$"
      ],
      "ans": 2,
      "exp": "$I_{đm} = \\frac{\\mathcal{P}}{U} = \\frac{110}{220} = 0,5\\text{ A}$; $R = \\frac{U}{I} = \\frac{220}{0,5} = 440\\ \\Omega$."
    },
    {
      "id": "b13_mc12",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu mắc một bóng đèn ghi $220\\text{ V} - 100\\text{ W}$ vào nguồn điện có hiệu điện thế $U = 110\\text{ V}$ (coi điện trở đèn không đổi) thì công suất thực tế của đèn bằng bao nhiêu?",
      "opts": [
        "$25\\text{ W}$",
        "$50\\text{ W}$",
        "$400\\text{ W}$",
        "$100\\text{ W}$"
      ],
      "ans": 0,
      "exp": "Vì $\\mathcal{P} = \\frac{U^2}{R}$ tỉ lệ với $U^2$, khi $U$ giảm 2 lần thì $\\mathcal{P}$ giảm $2^2 = 4$ lần: $\\mathcal{P}' = 100/4 = 25\\text{ W}$."
    },
    {
      "id": "b13_mc13",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một gia đình, các thiết bị mắc song song vào mạng $220\\text{ V}$ gồm: 2 đèn LED (mỗi đèn $20\\text{ W}$) và 1 quạt điện ($60\\text{ W}$). Khi bật đồng thời cả 3 thiết bị, tổng công suất tiêu thụ là bao nhiêu?",
      "opts": [
        "$100\\text{ W}$",
        "$40\\text{ W}$",
        "$80\\text{ W}$",
        "$120\\text{ W}$"
      ],
      "ans": 0,
      "exp": "Mạch song song cùng $220\\text{ V}$: $\\mathcal{P}_{\\text{tổng}} = 2 \\cdot 20 + 60 = 100\\text{ W}$.",
      "svg": "phy_circuit_parallel"
    },
    {
      "id": "b13_mc14",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "VD",
      "q": "Một hộ gia đình sử dụng 1 tủ lạnh công suất trung bình $150\\text{ W}$ chạy $20\\text{ giờ/ngày}$ và 1 nồi cơm điện $800\\text{ W}$ nấu $1,5\\text{ giờ/ngày}$. Trong 30 ngày, tổng số điện năng tiêu thụ của hai thiết bị này là bao nhiêu kWh?",
      "opts": [
        "$150\\text{ kWh}$",
        "$90\\text{ kWh}$",
        "$4,2\\text{ kWh}$",
        "$126\\text{ kWh}$"
      ],
      "ans": 3,
      "exp": "Mỗi ngày: $W_1 = 0,15\\cdot 20 + 0,8\\cdot 1,5 = 3 + 1,2 = 4,2\\text{ kWh}$. Trong 30 ngày: $4,2 \\cdot 30 = 126\\text{ kWh}$."
    },
    {
      "id": "b13_mc15",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "VD",
      "q": "Mắc nối tiếp hai điện trở $R_1 = 10\\ \\Omega$ và $R_2 = 20\\ \\Omega$ vào hiệu điện thế không đổi $U = 15\\text{ V}$. Công suất tiêu thụ trên điện trở $R_2$ bằng bao nhiêu?",
      "opts": [
        "$11,25\\text{ W}$",
        "$2,5\\text{ W}$",
        "$5\\text{ W}$",
        "$7,5\\text{ W}$"
      ],
      "ans": 2,
      "exp": "$R_{tđ} = 30\\ \\Omega \\Rightarrow I = 15/30 = 0,5\\text{ A} \\Rightarrow \\mathcal{P}_2 = I^2 R_2 = 0,5^2 \\cdot 20 = 5\\text{ W}$."
    },
    {
      "id": "b13_mc16",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "VD",
      "q": "Một ấm điện ghi $220\\text{ V} - 1100\\text{ W}$ dùng đúng hiệu điện thế $220\\text{ V}$ để đun sôi $2\\text{ lít}$ nước từ $20^\\circ\\text{C}$ (biết nhiệt lượng cần thiết là $672\\text{ kJ}$, hiệu suất ấm đạt $80\\%$). Thời gian đun sôi nước là bao nhiêu?",
      "opts": [
        "$763,6\\text{ s}$",
        "$488,7\\text{ s}$",
        "$960\\text{ s}$",
        "$610,9\\text{ s}$"
      ],
      "ans": 0,
      "exp": "Điện năng toàn phần cần cung cấp: $W = \\frac{Q_{ci}}{H} = \\frac{672\\,000}{0,8} = 840\\,000\\text{ J} \\Rightarrow t = \\frac{840\\,000}{1100} \\approx 763,6\\text{ s}$."
    },
    {
      "id": "b13_mc17",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong gia đình, số đếm trên <strong>công tơ điện</strong> tăng thêm $1$ đơn vị tương ứng với việc gia đình đã sử dụng lượng điện năng bằng bao nhiêu?",
      "opts": [
        "$1\\text{ J}$",
        "$1000\\text{ J}$",
        "$1\\text{ W}$",
        "$1\\text{ kWh}$"
      ],
      "ans": 3,
      "exp": "Mỗi số đếm của công tơ điện tương ứng với $1\\text{ kWh} = 3,6\\cdot 10^6\\text{ J}$."
    },
    {
      "id": "b13_mc18",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "NB",
      "q": "Một ấm điện có công suất $1500\\text{ W}$ đổi ra đơn vị kilôoát (kW) bằng bao nhiêu?",
      "opts": [
        "$15\\text{ kW}$",
        "$0,15\\text{ kW}$",
        "$1,5\\text{ kW}$",
        "$150\\text{ kW}$"
      ],
      "ans": 2,
      "exp": "$1500\\text{ W} = \\frac{1500}{1000}\\text{ kW} = 1,5\\text{ kW}$."
    },
    {
      "id": "b13_mc19",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "TH",
      "q": "Hai bóng đèn sợi đốt $Đ_1$ ($220\\text{ V} - 40\\text{ W}$) và $Đ_2$ ($220\\text{ V} - 100\\text{ W}$) cùng được mắc song song vào lưới điện $220\\text{ V}$. So sánh điện trở của hai bóng đèn khi sáng bình thường:",
      "opts": [
        "Hai bóng đèn có điện trở hoàn toàn bằng nhau",
        "Điện trở đèn $Đ_2$ lớn hơn điện trở đèn $Đ_1$",
        "Điện trở đèn $Đ_1$ lớn hơn điện trở đèn $Đ_2$",
        "Điện trở đèn $Đ_2$ lớn gấp $2,5$ lần đèn $Đ_1$"
      ],
      "ans": 2,
      "exp": "Từ $R = \\frac{U^2}{\\mathcal{P}}$, cùng $U = 220\\text{ V}$ thì bóng có công suất nhỏ hơn ($40\\text{ W}$) có điện trở lớn hơn ($1210\\ \\Omega > 484\\ \\Omega$)."
    },
    {
      "id": "b13_mc20",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "TH",
      "q": "Một dây dẫn có điện trở $R = 20\\ \\Omega$ được mắc vào hiệu điện thế $U = 10\\text{ V}$. Công suất điện tiêu thụ trên dây dẫn bằng bao nhiêu?",
      "opts": [
        "$50\\text{ W}$",
        "$2\\text{ W}$",
        "$5\\text{ W}$",
        "$200\\text{ W}$"
      ],
      "ans": 2,
      "exp": "$\\mathcal{P} = \\frac{U^2}{R} = \\frac{10^2}{20} = 5\\text{ W}$."
    },
    {
      "id": "b13_mc21",
      "lessonId": "b13",
      "type": "mc",
      "lvl": "VD",
      "q": "Một máy bơm nước công suất $750\\text{ W}$ hoạt động trung bình $2\\text{ giờ}$ mỗi ngày. Trong $30\\text{ ngày}$, tiền điện phải trả riêng cho máy bơm (với giá $2500\\text{ đ/kWh}$) là bao nhiêu?",
      "opts": [
        "$56\\,250\\text{ đồng}$",
        "$75\\,000\\text{ đồng}$",
        "$112\\,500\\text{ đồng}$",
        "$225\\,000\\text{ đồng}$"
      ],
      "ans": 2,
      "exp": "$W = 0,75 \\cdot 2 \\cdot 30 = 45\\text{ kWh} \\Rightarrow$ Tiền điện $= 45 \\cdot 2500 = 112\\,500\\text{ đồng}$."
    },
    {
      "id": "b13_tf01",
      "lessonId": "b13",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét một bàn là điện có ghi $220\\text{ V} - 1100\\text{ W}$ khi mắc đúng vào lưới điện $220\\text{ V}$:",
      "stmts": [
        {
          "t": "Điện trở của dây đốt nóng trong bàn là bằng $44\\ \\Omega$.",
          "a": true
        },
        {
          "t": "Nếu mắc bàn là này vào hiệu điện thế $250\\text{ V}$ thì bàn là hoạt động bền hơn bình thường.",
          "a": false
        },
        {
          "t": "Cường độ dòng điện định mức chạy qua bàn là là $5\\text{ A}$.",
          "a": true
        },
        {
          "t": "Nếu sử dụng liên tục trong $2\\text{ giờ}$, bàn là tiêu thụ $2,2\\text{ kWh}$ điện năng.",
          "a": true
        }
      ],
      "exp": "$I = 1100/220 = 5\\text{ A}$, $R = 220/5 = 44\\ \\Omega$, $W = 1,1\\cdot 2 = 2,2\\text{ kWh}$. Mắc quá $U_{đm}$ dễ gây cháy hỏng thiết bị."
    },
    {
      "id": "b13_tf02",
      "lessonId": "b13",
      "type": "tf",
      "lvl": "TH",
      "q": "Cho hai điện trở $R_1 = 20\\ \\Omega$ và $R_2 = 30\\ \\Omega$ mắc <strong>song song</strong> vào hiệu điện thế $U = 12\\text{ V}$:",
      "stmts": [
        {
          "t": "Tổng công suất tiêu thụ của cả đoạn mạch bằng $12\\text{ W}$.",
          "a": true
        },
        {
          "t": "Công suất tiêu thụ của điện trở $R_2$ là $4,8\\text{ W}$.",
          "a": true
        },
        {
          "t": "Trong mạch song song, điện trở nào có giá trị lớn hơn thì tiêu thụ công suất lớn hơn.",
          "a": false
        },
        {
          "t": "Công suất tiêu thụ của điện trở $R_1$ là $7,2\\text{ W}$.",
          "a": true
        }
      ],
      "exp": "Mạch song song cùng $U$: $\\mathcal{P} = U^2/R$ tỉ lệ NGHỊCH với $R$ ($\\mathcal{P}_1 = 144/20 = 7,2\\text{ W} > \\mathcal{P}_2 = 144/30 = 4,8\\text{ W}$).",
      "svg": "phy_circuit_parallel"
    },
    {
      "id": "b13_tf03",
      "lessonId": "b13",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét công tơ điện của một gia đình: đầu tháng chỉ $1250\\text{ kWh}$, cuối tháng chỉ $1450\\text{ kWh}$ (giá điện trung bình giả sử $2500\\text{ đ/kWh}$):",
      "stmts": [
        {
          "t": "1 số điện trên công tơ tương ứng với công suất tiêu thụ $1\\text{ W}$ trong 1 giờ.",
          "a": false
        },
        {
          "t": "Lượng điện năng này quy đổi sang Jun bằng $7,2 \\cdot 10^8\\text{ J}$.",
          "a": true
        },
        {
          "t": "Số tiền điện gia đình phải trả trong tháng là $500\\,000\\text{ đồng}$.",
          "a": true
        },
        {
          "t": "Lượng điện năng gia đình đã tiêu thụ trong tháng là $200\\text{ kWh}$ (200 số điện).",
          "a": true
        }
      ],
      "exp": "1 số điện là $1\\text{ kWh} = 1000\\text{ W}$ trong 1 giờ ($3,6\\cdot 10^6\\text{ J}$)."
    },
    {
      "id": "b13_tf04",
      "lessonId": "b13",
      "type": "tf",
      "lvl": "VD",
      "q": "So sánh việc dùng 1 bóng đèn sợi đốt $60\\text{ W}$ và 1 bóng đèn LED $9\\text{ W}$ có cùng độ sáng, thắp sáng $5\\text{ giờ}$ mỗi ngày trong $30\\text{ ngày}$:",
      "stmts": [
        {
          "t": "Điện năng tiêu thụ của đèn LED trong 30 ngày là $1,35\\text{ kWh}$.",
          "a": true
        },
        {
          "t": "Thay đèn sợi đốt bằng đèn LED giúp tiết kiệm được $7,65\\text{ kWh}$ mỗi tháng cho riêng 1 bóng đèn.",
          "a": true
        },
        {
          "t": "Điện năng tiêu thụ của đèn sợi đốt trong 30 ngày là $9\\text{ kWh}$.",
          "a": true
        },
        {
          "t": "Đèn sợi đốt tiết kiệm điện hơn vì chuyển hóa nhiều điện năng thành nhiệt năng.",
          "a": false
        }
      ],
      "exp": "Đèn sợi đốt hao phí phần lớn điện năng thành nhiệt; đèn LED chuyển hóa hiệu quả thành quang năng nên tiết kiệm hơn nhiều."
    },
    {
      "id": "b13_sa01",
      "lessonId": "b13",
      "type": "sa",
      "lvl": "NB",
      "q": "Quy đổi $0,5\\text{ kWh}$ sang đơn vị Jun theo dạng $a \\cdot 10^6\\text{ J}$. Nhập giá trị của $a$.",
      "ans": "1,8",
      "exp": "$0,5 \\times 3,6\\cdot 10^6 = 1,8\\cdot 10^6\\text{ J}$.",
      "unit": "×10⁶ J"
    },
    {
      "id": "b13_sa02",
      "lessonId": "b13",
      "type": "sa",
      "lvl": "NB",
      "q": "Một quạt điện hoạt động ở hiệu điện thế $220\\text{ V}$ với cường độ dòng điện $0,3\\text{ A}$. Tính công suất tiêu thụ của quạt (theo W).",
      "ans": "66",
      "exp": "$\\mathcal{P} = U \\cdot I = 220 \\cdot 0,3 = 66\\text{ W}$.",
      "unit": "W"
    },
    {
      "id": "b13_sa03",
      "lessonId": "b13",
      "type": "sa",
      "lvl": "TH",
      "q": "Một bóng đèn ghi $12\\text{ V} - 6\\text{ W}$. Tính điện trở của bóng đèn khi sáng bình thường (theo $\\Omega$).",
      "ans": "24",
      "exp": "$R = \\frac{U^2}{\\mathcal{P}} = \\frac{12^2}{6} = 24\\ \\Omega$.",
      "unit": "Ω"
    },
    {
      "id": "b13_sa04",
      "lessonId": "b13",
      "type": "sa",
      "lvl": "TH",
      "q": "Một máy lạnh có công suất $1,2\\text{ kW}$ chạy liên tục trong $4\\text{ giờ}$. Tính số điện (kWh) máy lạnh đã tiêu thụ.",
      "ans": "4,8",
      "exp": "$W = \\mathcal{P} \\cdot t = 1,2 \\cdot 4 = 4,8\\text{ kWh}$.",
      "unit": "kWh"
    },
    {
      "id": "b13_sa05",
      "lessonId": "b13",
      "type": "sa",
      "lvl": "VD",
      "q": "Một dòng điện $I = 2\\text{ A}$ chạy qua điện trở $R = 15\\ \\Omega$ trong thời gian $5\\text{ phút}$. Tính năng lượng điện tiêu thụ trên điện trở theo đơn vị kJ.",
      "ans": "18",
      "exp": "$W = I^2 R t = 2^2 \\cdot 15 \\cdot (5 \\cdot 60) = 60 \\cdot 300 = 18\\,000\\text{ J} = 18\\text{ kJ}$.",
      "unit": "kJ"
    },
    {
      "id": "b13_sa06",
      "lessonId": "b13",
      "type": "sa",
      "lvl": "VD",
      "q": "Một bếp điện tiêu thụ $2,5\\text{ kWh}$ mỗi ngày. Tính tiền điện phải trả riêng cho bếp trong $30\\text{ ngày}$ theo đơn vị nghìn đồng (biết giá điện là $2400\\text{ đ/kWh}$).",
      "ans": "180",
      "exp": "Tổng số điện: $2,5 \\cdot 30 = 75\\text{ kWh}$. Tiền điện: $75 \\cdot 2,4 = 180$ nghìn đồng ($180\\,000\\text{ đ}$).",
      "unit": "nghìn đồng"
    },
    {
      "id": "b13_es01",
      "lessonId": "b13",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu ý nghĩa các con số ghi trên một nồi cơm điện: <strong>$220\\text{ V} - 880\\text{ W}$</strong>. Tính cường độ dòng điện định mức và điện trở của nồi cơm điện khi hoạt động bình thường.",
      "rubric": [
        {
          "step": "Ý nghĩa: Hiệu điện thế định mức $220\\text{ V}$; khi mắc đúng vào $220\\text{ V}$ nồi hoạt động bình thường với công suất $880\\text{ W}$.",
          "pts": 0.35
        },
        {
          "step": "Cường độ dòng điện định mức: $I_{đm} = \\frac{\\mathcal{P}_{đm}}{U_{đm}} = \\frac{880}{220} = 4\\text{ A}$.",
          "pts": 0.35
        },
        {
          "step": "Điện trở nồi cơm: $R = \\frac{U_{đm}}{I_{đm}} = \\frac{220}{4} = 55\\ \\Omega$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b13_es02",
      "lessonId": "b13",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Một gia đình dùng 4 bóng đèn LED loại $15\\text{ W}$ thắp sáng $5\\text{ giờ/ngày}$ và 1 máy giặt $500\\text{ W}$ chạy $1\\text{ giờ/ngày}$. Tính tổng điện năng tiêu thụ trong $30\\text{ ngày}$ (ra kWh và Jun) và tiền điện phải trả với giá $2500\\text{ đồng/kWh}$.",
      "rubric": [
        {
          "step": "Công suất 4 đèn: $4 \\cdot 15 = 60\\text{ W} = 0,06\\text{ kW}$. Điện năng 1 ngày: $0,06\\cdot 5 + 0,5\\cdot 1 = 0,8\\text{ kWh}$.",
          "pts": 0.35
        },
        {
          "step": "Trong 30 ngày: $W = 0,8 \\cdot 30 = 24\\text{ kWh} = 24 \\cdot 3,6\\cdot 10^6 = 8,64\\cdot 10^7\\text{ J}$.",
          "pts": 0.35
        },
        {
          "step": "Tiền điện phải trả: $24 \\cdot 2500 = 60\\,000\\text{ đồng}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b13_es03",
      "lessonId": "b13",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Cho hai bóng đèn $Đ_1$ ($6\\text{ V} - 3\\text{ W}$) và $Đ_2$ ($6\\text{ V} - 6\\text{ W}$).<br/>a) Tính điện trở $R_1, R_2$ và dòng điện định mức $I_1, I_2$ của mỗi đèn.<br/>b) Có thể mắc nối tiếp hai đèn này vào nguồn $U = 12\\text{ V}$ để cả hai cùng sáng bình thường không? Giải thích.",
      "rubric": [
        {
          "step": "a) $R_1 = 6^2/3 = 12\\ \\Omega,\\; I_{1đm} = 3/6 = 0,5\\text{ A}$; $R_2 = 6^2/6 = 6\\ \\Omega,\\; I_{2đm} = 6/6 = 1\\text{ A}$.",
          "pts": 0.45
        },
        {
          "step": "b) Không thể sáng bình thường cùng lúc vì mắc nối tiếp thì dòng qua hai đèn bằng nhau ($I = \\frac{12}{12+6} = \\frac{2}{3} \\approx 0,67\\text{ A}$).",
          "pts": 0.3
        },
        {
          "step": "So sánh: $I = 0,67\\text{ A} > I_{1đm} = 0,5\\text{ A}$ nên đèn $Đ_1$ sáng quá mức dễ cháy, còn $I < I_{2đm} = 1\\text{ A}$ nên $Đ_2$ sáng yếu.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b13_es04",
      "lessonId": "b13",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một dây điện trở $R$ mắc vào nguồn hiệu điện thế không đổi $U$. Nếu cắt dây thành 2 phần bằng nhau rồi mắc song song hai phần đó vào cùng nguồn $U$ thì công suất tiêu thụ của đoạn mạch tăng lên gấp mấy lần so với ban đầu? Chứng minh.",
      "rubric": [
        {
          "step": "Ban đầu công suất tiêu thụ là $\\mathcal{P}_1 = \\frac{U^2}{R}$.",
          "pts": 0.25
        },
        {
          "step": "Cắt đôi dây, mỗi đoạn có điện trở $R_0 = \\frac{R}{2}$. Mắc song song hai đoạn này cho điện trở tương đương $R' = \\frac{R_0}{2} = \\frac{R}{4}$.",
          "pts": 0.4
        },
        {
          "step": "Công suất mới: $\\mathcal{P}_2 = \\frac{U^2}{R'} = \\frac{U^2}{R/4} = 4\\frac{U^2}{R} = 4\\mathcal{P}_1$ (tăng gấp 4 lần).",
          "pts": 0.35
        }
      ]
    }
  ],
  "b14": [
    {
      "id": "b14_mc01",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Điều kiện tổng quát để xuất hiện <strong>dòng điện cảm ứng</strong> trong một cuộn dây dẫn kín là gì?",
      "opts": [
        "Cuộn dây dẫn bị cắt hở một đầu và đặt gần nam châm",
        "Đặt một nam châm cực mạnh đứng yên trong lòng cuộn dây",
        "Số đường sức từ xuyên qua cuộn dây luôn không đổi và rất lớn",
        "Số đường sức từ xuyên qua tiết diện $S$ của cuộn dây dẫn kín biến thiên"
      ],
      "ans": 3,
      "exp": "Dòng điện cảm ứng chỉ xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín tăng hoặc giảm (biến thiên).",
      "svg": "phy_em_induction"
    },
    {
      "id": "b14_mc02",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Dòng điện có cường độ và <strong>chiều luân phiên thay đổi</strong> theo thời gian được gọi là gì?",
      "opts": [
        "Dòng điện tĩnh",
        "Dòng điện không đổi",
        "Dòng điện xoay chiều",
        "Dòng điện một chiều (DC)"
      ],
      "ans": 2,
      "exp": "Dòng điện xoay chiều (kí hiệu $\\sim$ hoặc AC) có chiều và cường độ luân phiên thay đổi theo thời gian.",
      "svg": "phy_ac_energy"
    },
    {
      "id": "b14_mc03",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong lưới điện sinh hoạt ở Việt Nam có tần số <strong>$50\\text{ Hz}$</strong>, dòng điện xoay chiều đổi chiều bao nhiêu lần trong 1 giây?",
      "opts": [
        "$200\\text{ lần/giây}$",
        "$25\\text{ lần/giây}$",
        "$100\\text{ lần/giây}$",
        "$50\\text{ lần/giây}$"
      ],
      "ans": 2,
      "exp": "Mỗi chu kì dòng xoay chiều đổi chiều 2 lần $\\Rightarrow$ tần số $50\\text{ Hz}$ (50 chu kì/s) đổi chiều $50 \\times 2 = 100$ lần/giây."
    },
    {
      "id": "b14_mc04",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Hai bộ phận chính bắt buộc phải có trong mọi <strong>máy phát điện xoay chiều</strong> là gì?",
      "opts": [
        "Nam châm và cuộn dây dẫn",
        "Pin và bóng đèn sợi đốt",
        "Tụ điện và cầu chì",
        "Bản bán trụ và đèn laser"
      ],
      "ans": 0,
      "exp": "Máy phát điện xoay chiều gồm hai bộ phận chính là phần cảm (nam châm) và phần ứng (cuộn dây dẫn), một phần đứng yên (stato) và một phần quay (rôto)."
    },
    {
      "id": "b14_mc05",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguồn điện nào sau đây tạo ra <strong>dòng điện một chiều (DC)</strong> chứ không phải dòng điện xoay chiều?",
      "opts": [
        "Máy phát điện trong nhà máy thủy điện",
        "Ổ cắm điện lưới gia đình $220\\text{ V}$",
        "Đinamo xe đạp",
        "Pin tiểu và bình ắc quy"
      ],
      "ans": 3,
      "exp": "Pin và ắc quy tạo dòng một chiều không đổi chiều; đinamo xe đạp và máy phát điện lưới tạo dòng xoay chiều."
    },
    {
      "id": "b14_mc06",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong thí nghiệm cảm ứng điện từ (Faraday), khi đưa cực Bắc (N) của nam châm thẳng <strong>lại gần</strong> cuộn dây dẫn kín nối với điện kế, ta quan sát thấy hiện tượng gì?",
      "opts": [
        "Kim điện kế quay tròn liên tục không dừng",
        "Kim điện kế lệch rồi trở về 0 khi dừng lại",
        "Kim điện kế đứng yên tại vạch số 0 suốt quá trình",
        "Cuộn dây bốc khói và tan chảy"
      ],
      "ans": 1,
      "exp": "Khi nam châm chuyển động lại gần, số đường sức từ tăng lên → xuất hiện dòng cảm ứng làm kim lệch; khi dừng lại số đường sức không đổi → kim về 0.",
      "svg": "phy_em_induction"
    },
    {
      "id": "b14_mc07",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Có mấy cách cơ bản để tạo ra dòng điện xoay chiều trong cuộn dây dẫn kín từ một nam châm?",
      "opts": [
        "Chỉ có 1 cách duy nhất là đặt nam châm đứng yên trong cuộn dây",
        "Không thể tạo dòng xoay chiều bằng nam châm vĩnh cửu",
        "2 cách: quay nam châm hoặc quay cuộn dây kín",
        "Chỉ có 1 cách là đun nóng cuộn dây"
      ],
      "ans": 2,
      "exp": "Hai cách tạo dòng xoay chiều: (1) quay nam châm trước cuộn dây kín; (2) quay cuộn dây kín trong từ trường nam châm."
    },
    {
      "id": "b14_mc08",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Hiện tượng cảm ứng điện từ được nhà bác học nào phát hiện lần đầu tiên vào năm 1831?",
      "opts": [
        "Georg Simon Ohm",
        "Michael Faraday",
        "Isaac Newton",
        "Gregor Mendel"
      ],
      "ans": 1,
      "exp": "Michael Faraday phát hiện hiện tượng cảm ứng điện từ năm 1831, đặt nền móng cho ngành công nghiệp điện lực."
    },
    {
      "id": "b14_mc09",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong thí nghiệm với nam châm và cuộn dây kín, trường hợp nào sau đây <strong>không</strong> xuất hiện dòng điện cảm ứng?",
      "opts": [
        "Nam châm và cuộn dây chuyển động cùng tốc độ, hướng",
        "Đưa nam châm lại gần cuộn dây đứng yên",
        "Kéo cuộn dây ra xa nam châm đứng yên",
        "Quay nam châm trước đầu cuộn dây đứng yên"
      ],
      "ans": 0,
      "exp": "Khi cả hai chuyển động cùng tốc độ và cùng hướng thì vị trí tương đối không đổi → số đường sức từ qua cuộn dây không biến thiên → không có dòng cảm ứng."
    },
    {
      "id": "b14_mc10",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đưa cực Bắc (N) của nam châm lại gần cuộn dây kín thì kim điện kế lệch sang <strong>phải</strong>. Nếu ta kéo cực Bắc (N) đó <strong>ra xa</strong> cuộn dây thì kim điện kế sẽ lệch như thế nào?",
      "opts": [
        "Lệch sang trái",
        "Lệch sang phải mạnh gấp đôi",
        "Đứng yên tại vạch số 0",
        "Tiếp tục lệch sang phải"
      ],
      "ans": 0,
      "exp": "Khi số đường sức từ đang tăng chuyển sang giảm thì chiều dòng điện cảm ứng đảo ngược nên kim điện kế lệch sang phía ngược lại."
    },
    {
      "id": "b14_mc11",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong mạch thí nghiệm dùng <strong>cuộn dây nối với 2 đèn LED mắc song song ngược cực</strong>, khi quay liên tục nam châm trước cuộn dây ta thấy cả hai đèn LED luân phiên nhấp nháy?",
      "opts": [
        "Dòng cảm ứng là dòng xoay chiều đổi chiều liên tục",
        "Vì nam châm làm hỏng một bóng đèn",
        "Vì dòng điện cảm ứng chỉ có một chiều duy nhất",
        "Vì hai đèn LED mắc nối tiếp nhau"
      ],
      "ans": 0,
      "exp": "Dòng cảm ứng đổi chiều liên tục: nửa chu kì chiều này làm LED 1 sáng, nửa chu kì chiều ngược lại làm LED 2 sáng."
    },
    {
      "id": "b14_mc12",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đóng hoặc ngắt công tắc của một <strong>nam châm điện</strong> đặt cố định trước một cuộn dây dẫn kín, trong cuộn dây kín có xuất hiện dòng điện cảm ứng không?",
      "opts": [
        "Chỉ xuất hiện khi ngắt công tắc, không xuất hiện khi đóng",
        "Có xuất hiện trong khoảng thời gian ngắn lúc đóng hoặc ngắt công tắc",
        "Không bao giờ xuất hiện vì nam châm điện đứng yên",
        "Xuất hiện liên tục mãi mãi sau khi đã đóng công tắc ổn định"
      ],
      "ans": 1,
      "exp": "Lúc đóng/ngắt công tắc, dòng điện trong nam châm điện tăng/giảm đột ngột làm từ trường và số đường sức từ qua cuộn dây kín biến thiên → có dòng cảm ứng tức thời."
    },
    {
      "id": "b14_mc13",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "TH",
      "q": "Ưu điểm lớn nhất khiến lưới điện quốc gia sử dụng <strong>dòng điện xoay chiều</strong> thay vì dòng một chiều là gì?",
      "opts": [
        "Chỉ cần dùng 1 sợi dây dẫn duy nhất",
        "Dễ tăng hạ áp bằng máy biến áp giảm hao phí truyền tải",
        "Có thể lưu trữ trực tiếp trong pin tiểu",
        "Không bao giờ gây giật điện cho con người"
      ],
      "ans": 1,
      "exp": "Dòng xoay chiều dễ biến đổi điện áp lên hàng trăm kV bằng máy biến áp, giúp giảm mạnh công suất hao phí trên đường dây truyền tải."
    },
    {
      "id": "b14_mc14",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "VD",
      "q": "Một máy phát điện xoay chiều ở Bắc Mỹ tạo ra dòng điện có tần số $60\\text{ Hz}$. Trong thời gian $1\\text{ phút}$, dòng điện này đổi chiều bao nhiêu lần?",
      "opts": [
        "$120\\text{ lần}$",
        "$60\\text{ lần}$",
        "$7200\\text{ lần}$",
        "$3600\\text{ lần}$"
      ],
      "ans": 2,
      "exp": "Mỗi giây đổi chiều $60 \\times 2 = 120$ lần. Trong $1\\text{ phút} = 60\\text{ s}$ đổi chiều $120 \\times 60 = 7200$ lần."
    },
    {
      "id": "b14_mc15",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong một đinamo xe đạp, khi người đi xe đạp đạp nhanh hơn (tốc độ quay của núm đinamo tăng lên) thì độ sáng của bóng đèn xe đạp thay đổi như thế nào và vì sao?",
      "opts": [
        "Đèn tắt hẳn vì mất từ trường",
        "Độ sáng đèn hoàn toàn không thay đổi",
        "Đèn sáng hơn vì đường sức từ biến thiên nhanh hơn",
        "Đèn tối dần đi vì nam châm quay quá nhanh"
      ],
      "ans": 2,
      "exp": "Nam châm quay càng nhanh thì số đường sức từ xuyên qua cuộn dây biến thiên càng nhanh → dòng cảm ứng có cường độ lớn hơn nên đèn sáng hơn."
    },
    {
      "id": "b14_mc16",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "VD",
      "q": "Một khung dây dẫn kín quay đều trong từ trường của một nam châm với tốc độ $1500\\text{ vòng/phút}$. Biết mỗi vòng quay dòng điện đổi chiều 2 lần. Tần số của dòng điện xoay chiều tạo ra là bao nhiêu?",
      "opts": [
        "$50\\text{ Hz}$",
        "$25\\text{ Hz}$",
        "$1500\\text{ Hz}$",
        "$750\\text{ Hz}$"
      ],
      "ans": 1,
      "exp": "Số vòng quay trong 1 giây là $\\frac{1500}{60} = 25\\text{ vòng/s}$. Mỗi vòng tương ứng 1 chu kì (đổi chiều 2 lần) nên tần số $f = 25\\text{ Hz}$."
    },
    {
      "id": "b14_mc17",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Kí hiệu tiêu chuẩn trên các dụng cụ đo hoặc thiết bị dùng <strong>dòng điện xoay chiều</strong> là gì?",
      "opts": [
        "Kí hiệu dấu cộng (+) và trừ (−)",
        "Chữ Ohm ($\\Omega$)",
        "Dấu ngã ($\\sim$) hoặc chữ AC",
        "Dấu bằng ($=$) hoặc chữ DC"
      ],
      "ans": 2,
      "exp": "Dòng xoay chiều kí hiệu là AC hoặc $\\sim$; dòng một chiều kí hiệu là DC hoặc $=$."
    },
    {
      "id": "b14_mc18",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong máy phát điện xoay chiều, bộ phận đứng yên và bộ phận quay lần lượt được gọi là gì?",
      "opts": [
        "Stato (đứng yên) và Rôto (quay)",
        "Rôto (đứng yên) và Stato (quay)",
        "Cực dương và Cực âm",
        "Lõi sắt và Cầu chì"
      ],
      "ans": 0,
      "exp": "Stato là phần đứng yên, Rôto là phần quay của máy phát điện."
    },
    {
      "id": "b14_mc19",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "TH",
      "q": "Thao tác nào sau đây làm xuất hiện <strong>dòng điện cảm ứng</strong> trong một cuộn dây dẫn kín đặt gần một thanh nam châm?",
      "opts": [
        "Quay thanh nam châm liên tục trước đầu cuộn dây",
        "Đặt thanh nam châm đứng yên sát đầu cuộn dây",
        "Cắt hở một đoạn dây của cuộn dây rồi kéo nam châm ra xa",
        "Nối hai đầu cuộn dây với một thanh gỗ khô và giữ yên nam châm"
      ],
      "ans": 0,
      "exp": "Quay nam châm làm số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín luân phiên tăng giảm → xuất hiện dòng cảm ứng."
    },
    {
      "id": "b14_mc20",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đưa cực Nam (S) của nam châm lại gần cuộn dây kín thấy kim điện kế lệch sang trái. Nếu giữ nguyên tốc độ nhưng đổi đầu đưa <strong>cực Bắc (N)</strong> lại gần cuộn dây thì kim điện kế sẽ lệch thế nào?",
      "opts": [
        "Đứng yên tại vạch số 0",
        "Quay tròn liên tục",
        "Lệch sang phải",
        "Vẫn lệch sang trái"
      ],
      "ans": 2,
      "exp": "Đổi cực nam châm làm đảo chiều đường sức từ xuyên qua cuộn dây nên chiều dòng điện cảm ứng đảo ngược."
    },
    {
      "id": "b14_mc21",
      "lessonId": "b14",
      "type": "mc",
      "lvl": "VD",
      "q": "Một dòng điện xoay chiều có tần số $50\\text{ Hz}$ chạy qua bóng đèn trong thời gian $10\\text{ giây}$. Trong khoảng thời gian đó, dòng điện đã đổi chiều tất cả bao nhiêu lần?",
      "opts": [
        "$500\\text{ lần}$",
        "$1000\\text{ lần}$",
        "$250\\text{ lần}$",
        "$100\\text{ lần}$"
      ],
      "ans": 1,
      "exp": "Mỗi giây đổi chiều $50 \\times 2 = 100$ lần $\\Rightarrow$ trong $10\\text{ s}$ đổi chiều $100 \\times 10 = 1000$ lần."
    },
    {
      "id": "b14_tf01",
      "lessonId": "b14",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát thí nghiệm cảm ứng điện từ gồm nam châm thẳng, cuộn dây dẫn kín và điện kế:",
      "stmts": [
        {
          "t": "Nếu giữ nam châm đứng yên và dịch chuyển cuộn dây lại gần nam châm thì không xuất hiện dòng điện cảm ứng.",
          "a": false
        },
        {
          "t": "Khi kéo nam châm ra xa cuộn dây, chiều dòng điện cảm ứng ngược với lúc đưa lại gần.",
          "a": true
        },
        {
          "t": "Khi đưa nam châm lại gần cuộn dây, số đường sức từ xuyên qua cuộn dây tăng lên nên xuất hiện dòng điện cảm ứng.",
          "a": true
        },
        {
          "t": "Khi giữ nam châm đứng yên bên trong lòng cuộn dây, kim điện kế chỉ đúng vạch số 0.",
          "a": true
        }
      ],
      "exp": "Dịch chuyển cuộn dây lại gần nam châm cũng làm số đường sức từ xuyên qua cuộn dây tăng lên nên VẪN có dòng cảm ứng.",
      "svg": "phy_em_induction"
    },
    {
      "id": "b14_tf02",
      "lessonId": "b14",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét đồ thị dòng điện xoay chiều lưới điện dân dụng Việt Nam ($220\\text{ V} - 50\\text{ Hz}$):",
      "stmts": [
        {
          "t": "Cường độ và chiều của dòng điện thay đổi tuần hoàn theo thời gian.",
          "a": true
        },
        {
          "t": "Trong 1 giây dòng điện đổi chiều đúng 50 lần.",
          "a": false
        },
        {
          "t": "Trong 1 giây dòng điện thực hiện 50 chu kì và đổi chiều đúng 100 lần.",
          "a": true
        },
        {
          "t": "Dòng điện xoay chiều được tạo ra trong các nhà máy thủy điện, nhiệt điện, điện gió.",
          "a": true
        }
      ],
      "exp": "Mỗi chu kì dòng xoay chiều đổi chiều 2 lần nên tần số $50\\text{ Hz}$ đổi chiều $100$ lần/giây.",
      "svg": "phy_ac_energy"
    },
    {
      "id": "b14_tf03",
      "lessonId": "b14",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét thí nghiệm quay một khung dây dẫn kín trong từ trường đều của nam châm chữ U:",
      "stmts": [
        {
          "t": "Nếu cho khung dây tịnh tiến song song với các đường sức từ trong từ trường đều thì vẫn tạo ra dòng xoay chiều mạnh.",
          "a": false
        },
        {
          "t": "Trong khung dây xuất hiện dòng điện xoay chiều.",
          "a": true
        },
        {
          "t": "Quay khung dây càng nhanh thì tần số và cường độ cực đại của dòng xoay chiều càng tăng.",
          "a": true
        },
        {
          "t": "Khi mặt phẳng khung dây quay, số đường sức từ xuyên qua tiết diện khung dây luân phiên tăng rồi giảm.",
          "a": true
        }
      ],
      "exp": "Tịnh tiến khung dây trong từ trường đều không làm thay đổi số đường sức từ xuyên qua khung → không có dòng cảm ứng."
    },
    {
      "id": "b14_tf04",
      "lessonId": "b14",
      "type": "tf",
      "lvl": "VD",
      "q": "So sánh dòng điện một chiều (DC) từ pin/ắc quy và dòng điện xoay chiều (AC) từ lưới điện gia đình:",
      "stmts": [
        {
          "t": "Dòng một chiều có chiều không đổi, đi từ cực dương sang cực âm ở mạch ngoài.",
          "a": true
        },
        {
          "t": "Pin dự phòng điện thoại cung cấp trực tiếp dòng điện xoay chiều $50\\text{ Hz}$.",
          "a": false
        },
        {
          "t": "Các mạch điện tử tinh vi trong điện thoại, máy tính dùng nguồn điện một chiều (nên cục sạc phải chuyển AC thành DC).",
          "a": true
        },
        {
          "t": "Dòng xoay chiều có chiều luân phiên đảo ngược, không có cực dương/âm cố định.",
          "a": true
        }
      ],
      "exp": "Pin và pin dự phòng cung cấp dòng điện một chiều (DC)."
    },
    {
      "id": "b14_sa01",
      "lessonId": "b14",
      "type": "sa",
      "lvl": "NB",
      "q": "Tần số tiêu chuẩn của mạng điện xoay chiều sinh hoạt ở Việt Nam là bao nhiêu Héc (Hz)?",
      "ans": "50",
      "exp": "Mạng điện xoay chiều Việt Nam có điện áp hiệu dụng $220\\text{ V}$ và tần số $50\\text{ Hz}$.",
      "unit": "Hz"
    },
    {
      "id": "b14_sa02",
      "lessonId": "b14",
      "type": "sa",
      "lvl": "NB",
      "q": "Dòng điện xoay chiều có tần số $50\\text{ Hz}$ đổi chiều bao nhiêu lần trong 1 giây?",
      "ans": "100",
      "exp": "Mỗi chu kì đổi chiều 2 lần: $50 \\times 2 = 100$ lần/giây.",
      "unit": "lần"
    },
    {
      "id": "b14_sa03",
      "lessonId": "b14",
      "type": "sa",
      "lvl": "TH",
      "q": "Dòng điện xoay chiều $50\\text{ Hz}$ đổi chiều bao nhiêu lần trong khoảng thời gian $5\\text{ giây}$?",
      "ans": "500",
      "exp": "$100 \\times 5 = 500$ lần.",
      "unit": "lần"
    },
    {
      "id": "b14_sa04",
      "lessonId": "b14",
      "type": "sa",
      "lvl": "TH",
      "q": "Một dòng điện xoay chiều đổi chiều $120\\text{ lần}$ trong mỗi giây. Tính tần số của dòng điện này (theo Hz).",
      "ans": "60",
      "exp": "$f = \\frac{120}{2} = 60\\text{ Hz}$.",
      "unit": "Hz"
    },
    {
      "id": "b14_sa05",
      "lessonId": "b14",
      "type": "sa",
      "lvl": "VD",
      "q": "Một máy phát điện xoay chiều có rôto quay với tốc độ $3000\\text{ vòng/phút}$ (1 vòng tạo 1 chu kì). Tính tần số dòng điện phát ra (theo Hz).",
      "ans": "50",
      "exp": "$f = \\frac{3000}{60} = 50\\text{ Hz}$.",
      "unit": "Hz"
    },
    {
      "id": "b14_sa06",
      "lessonId": "b14",
      "type": "sa",
      "lvl": "VD",
      "q": "Nếu đặt một nam châm thẳng cực mạnh đứng yên cố định trong lòng một cuộn dây gồm $1000\\text{ vòng}$ nối kín với điện kế thì cường độ dòng điện cảm ứng bằng bao nhiêu Ampe?",
      "ans": "0",
      "exp": "Nam châm đứng yên nên số đường sức từ không biến thiên $\\Rightarrow I_{\\text{cảm ứng}} = 0\\text{ A}$.",
      "unit": "A"
    },
    {
      "id": "b14_es01",
      "lessonId": "b14",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phát biểu điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín và nêu 2 cách làm xuất hiện dòng điện cảm ứng bằng một nam châm thẳng và một cuộn dây dẫn kín.",
      "rubric": [
        {
          "step": "Điều kiện: Số đường sức từ xuyên qua tiết diện $S$ của cuộn dây dẫn kín biến thiên (tăng hoặc giảm).",
          "pts": 0.5
        },
        {
          "step": "Nêu 2 cách: (1) Đưa nam châm lại gần hoặc kéo ra xa cuộn dây đứng yên; (2) Giữ nam châm đứng yên và dịch chuyển cuộn dây lại gần hoặc ra xa nam châm (hoặc quay nam châm trước cuộn dây).",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b14_es02",
      "lessonId": "b14",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày nguyên tắc tạo ra dòng điện xoay chiều (nêu đủ 2 cách) và giải thích vì sao dòng điện lưới $50\\text{ Hz}$ lại đổi chiều $100\\text{ lần}$ trong một giây.",
      "rubric": [
        {
          "step": "Nêu 2 cách: (1) Quay nam châm trước cuộn dây dẫn kín đứng yên; (2) Quay cuộn dây dẫn kín trong từ trường của nam châm đứng yên.",
          "pts": 0.5
        },
        {
          "step": "Giải thích: Số đường sức từ xuyên qua cuộn dây luân phiên tăng rồi giảm trong mỗi chu kì làm dòng điện đổi chiều 2 lần/chu kì $\\Rightarrow 50\\text{ Hz}$ đổi chiều $50 \\times 2 = 100$ lần/giây.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b14_es03",
      "lessonId": "b14",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trong thí nghiệm dùng cuộn dây nối với 2 đèn LED (đỏ và xanh) mắc song song ngược chiều nhau, hãy mô tả hiện tượng xảy ra ở 2 đèn LED trong 3 thao tác sau và giải thích:<br/>a) Đưa cực Bắc nam châm nhanh lại gần cuộn dây.<br/>b) Giữ nam châm đứng yên trong lòng cuộn dây.<br/>c) Kéo nhanh nam châm ra xa cuộn dây.",
      "rubric": [
        {
          "step": "a) Khi đưa lại gần, số đường sức từ tăng sinh dòng cảm ứng theo 1 chiều làm 1 đèn LED (VD: đèn đỏ) lóe sáng.",
          "pts": 0.35
        },
        {
          "step": "b) Khi giữ đứng yên, số đường sức từ không đổi $\\to$ không có dòng cảm ứng $\\to$ cả 2 đèn đều tắt.",
          "pts": 0.3
        },
        {
          "step": "c) Khi kéo ra xa, số đường sức từ giảm sinh dòng cảm ứng ngược chiều làm đèn LED còn lại (đèn xanh) lóe sáng.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b14_es04",
      "lessonId": "b14",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một máy phát điện xoay chiều mini ở phòng thí nghiệm phát ra dòng điện có tần số $f = 20\\text{ Hz}$.<br/>a) Trong $1\\text{ phút}$, dòng điện này đổi chiều bao nhiêu lần?<br/>b) Nếu người thực hành quay tay quay nhanh gấp đôi để tần số tăng lên $40\\text{ Hz}$ thì độ sáng của bóng đèn sợi đốt nối với máy phát thay đổi như thế nào? Giải thích.",
      "rubric": [
        {
          "step": "a) Trong 1 giây đổi chiều $20 \\times 2 = 40$ lần $\\Rightarrow$ trong $60\\text{ s}$ đổi chiều $40 \\times 60 = 2400$ lần.",
          "pts": 0.5
        },
        {
          "step": "b) Đèn sáng mạnh hơn vì tốc độ quay tăng gấp đôi làm tốc độ biến thiên số đường sức từ qua cuộn dây tăng lên, tạo ra hiệu điện thế và cường độ dòng cảm ứng lớn hơn.",
          "pts": 0.5
        }
      ]
    }
  ],
  "b15": [
    {
      "id": "b15_mc01",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Dòng điện xoay chiều có <strong>4 tác dụng chính</strong> nào sau đây được học trong chương trình KHTN 9?",
      "opts": [
        "Chỉ có tác dụng nhiệt và tác dụng phát sáng",
        "Tác dụng nhiệt, tác dụng phát sáng, tác dụng từ và tác dụng sinh lí",
        "Chỉ có tác dụng từ và tác dụng sinh lí",
        "Tác dụng nhiệt, tác dụng mạ điện, tác dụng quang hợp và tác dụng cơ"
      ],
      "ans": 1,
      "exp": "4 tác dụng của dòng điện xoay chiều: Nhiệt, Phát sáng, Từ và Sinh lí."
    },
    {
      "id": "b15_mc02",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Thiết bị gia dụng nào sau đây hoạt động chủ yếu dựa trên <strong>tác dụng nhiệt</strong> của dòng điện xoay chiều?",
      "opts": [
        "Bàn là điện, ấm siêu tốc, máy sấy tóc",
        "Quạt máy, máy bơm nước",
        "Máy chụp cộng hưởng từ (MRI)",
        "Đèn LED âm trần"
      ],
      "ans": 0,
      "exp": "Bàn là, ấm siêu tốc, nồi cơm điện, máy sấy tóc ứng dụng tác dụng làm nóng vật dẫn (tác dụng nhiệt) của dòng điện."
    },
    {
      "id": "b15_mc03",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Thiết bị nào sau đây hoạt động chủ yếu dựa trên <strong>tác dụng từ</strong> của dòng điện xoay chiều?",
      "opts": [
        "Bóng đèn sợi đốt",
        "Bếp điện từ không dùng cuộn dây",
        "Động cơ quạt điện, chuông điện, loa điện",
        "Nồi cơm điện"
      ],
      "ans": 2,
      "exp": "Quạt điện, máy bơm, máy giặt, loa điện, máy MRI đều hoạt động dựa trên lực từ sinh ra bởi dòng điện (tác dụng từ)."
    },
    {
      "id": "b15_mc04",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Thiết bị nào sau đây hoạt động chủ yếu dựa trên <strong>tác dụng phát sáng</strong> của dòng điện xoay chiều?",
      "opts": [
        "Máy khử rung tim",
        "Đèn huỳnh quang, đèn sợi đốt, đèn LED",
        "Nam châm điện cần cẩu",
        "Bàn là điện"
      ],
      "ans": 1,
      "exp": "Các loại bóng đèn chiếu sáng (sợi đốt, huỳnh quang, compact, LED) ứng dụng tác dụng phát sáng."
    },
    {
      "id": "b15_mc05",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi dòng điện xoay chiều đi qua cơ thể người gây co giật cơ, thậm chí ngừng tim nếu dòng lớn là biểu hiện của tác dụng nào?",
      "opts": [
        "Tác dụng từ",
        "Tác dụng phát sáng",
        "Tác dụng hóa học",
        "Tác dụng sinh lí"
      ],
      "ans": 3,
      "exp": "Dòng điện kích thích thần kinh và làm co cơ ở sinh vật gọi là tác dụng sinh lí."
    },
    {
      "id": "b15_mc06",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Ứng dụng y học nào sau đây khai thác <strong>tác dụng sinh lí</strong> (được kiểm soát chặt chẽ) của dòng điện để cứu sống bệnh nhân?",
      "opts": [
        "Đèn chiếu sáng phòng mổ",
        "Quạt thông gió bệnh viện",
        "Máy khử rung tim và máy vật lí trị liệu",
        "Ấm đun nước sôi tiệt trùng"
      ],
      "ans": 2,
      "exp": "Máy khử rung tim (sốc điện tim) và máy điện châm/vật lí trị liệu ứng dụng tác dụng sinh lí của dòng điện."
    },
    {
      "id": "b15_mc07",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Máy chụp cộng hưởng từ (<strong>MRI</strong>) trong bệnh viện sử dụng từ trường rất mạnh tạo ra từ cuộn dây mang dòng điện là ứng dụng của tác dụng nào?",
      "opts": [
        "Tác dụng sinh lí",
        "Tác dụng nhiệt",
        "Tác dụng từ",
        "Tác dụng phát sáng"
      ],
      "ans": 2,
      "exp": "Máy MRI tạo từ trường cực mạnh nhờ nam châm điện siêu dẫn (tác dụng từ)."
    },
    {
      "id": "b15_mc08",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Biện pháp nào sau đây là <strong>đúng quy tắc an toàn điện</strong> khi sử dụng thiết bị điện xoay chiều $220\\text{ V}$ trong gia đình?",
      "opts": [
        "Sửa ổ cắm điện khi tay còn đang ướt và đi chân trần trên nền gạch ẩm",
        "Dùng dây đồng to thay cho dây chì trong cầu chì khi bị đứt",
        "Ngắt aptomat (cầu dao) trước khi sửa chữa điện và không chạm tay ướt vào ổ cắm",
        "Rút phích cắm bằng cách giật mạnh vào phần dây dẫn"
      ],
      "ans": 2,
      "exp": "Luôn ngắt nguồn điện trước khi sửa chữa, giữ tay khô ráo và đi dép cách điện khi thao tác với điện."
    },
    {
      "id": "b15_mc09",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong công nghiệp, người ta <strong>không dùng dòng điện xoay chiều</strong> để mạ điện (mạ vàng, mạ bạc, tinh luyện đồng)?",
      "opts": [
        "Vì dòng xoay chiều không chạy qua được dung dịch muối",
        "Vì dòng xoay chiều có hiệu điện thế quá nhỏ",
        "Chiều dòng xoay chiều đảo liên tục nên kim loại hòa tan lại",
        "Vì dòng xoay chiều không có tác dụng nhiệt"
      ],
      "ans": 2,
      "exp": "Mạ điện và điện phân dung dịch bắt buộc phải dùng dòng điện một chiều (DC) để cực âm và cực dương cố định."
    },
    {
      "id": "b15_mc10",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi cho dòng điện xoay chiều chạy qua một cuộn dây có lõi sắt non đặt gần một kim nam châm, ta thấy kim nam châm bị rung lắc liên tục. Hiện tượng này chứng tỏ điều gì?",
      "opts": [
        "Có tác dụng từ và từ trường đổi chiều liên tục",
        "Kim nam châm bị nóng chảy do tác dụng nhiệt",
        "Dòng điện xoay chiều không có tác dụng từ",
        "Cuộn dây không dẫn điện"
      ],
      "ans": 0,
      "exp": "Vì dòng xoay chiều đổi chiều liên tục 100 lần/giây nên cực từ của cuộn dây đảo liên tục làm lực từ đổi chiều (hút – đẩy liên tiếp)."
    },
    {
      "id": "b15_mc11",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một chiếc <strong>máy sấy tóc</strong> đang hoạt động, dòng điện xoay chiều đã thể hiện đồng thời những tác dụng nào?",
      "opts": [
        "Tác dụng sinh lí và tác dụng hóa học",
        "Chỉ có tác dụng phát sáng",
        "Tác dụng nhiệt và tác dụng từ",
        "Chỉ có tác dụng nhiệt"
      ],
      "ans": 2,
      "exp": "Máy sấy tóc gồm dây điện trở tỏa nhiệt (tác dụng nhiệt) kết hợp mô-tơ quạt thổi gió (tác dụng từ)."
    },
    {
      "id": "b15_mc12",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong bóng đèn sợi đốt, tác dụng nào xảy ra trước để dẫn đến tác dụng phát sáng của dây tóc vonfram?",
      "opts": [
        "Tác dụng từ kéo giãn dây tóc",
        "Tác dụng nhiệt làm dây tóc nóng sáng trắng",
        "Tác dụng sinh lí",
        "Tác dụng hóa học đốt cháy vonfram"
      ],
      "ans": 1,
      "exp": "Dòng điện làm dây tóc vonfram nóng lên rất cao (~2500°C, tác dụng nhiệt) khiến nó phát sáng trắng rực rỡ."
    },
    {
      "id": "b15_mc13",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao vỏ kim loại của máy giặt, bình nóng lạnh, tủ lạnh trong gia đình cần được <strong>nối đất (dây tiếp địa)</strong>?",
      "opts": [
        "Dẫn dòng điện rò xuống đất, tránh gây điện giật",
        "Để giúp máy giặt quay nhanh gấp đôi",
        "Để giảm số điện hiển thị trên công tơ",
        "Để làm tăng nhiệt độ của nước trong máy giặt"
      ],
      "ans": 0,
      "exp": "Nối đất vỏ kim loại giúp triệt tiêu điện áp rò, bảo vệ người sử dụng khỏi tác dụng sinh lí nguy hiểm của dòng điện xoay chiều."
    },
    {
      "id": "b15_mc14",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong thực tế, khi gặp người bị điện giật do chạm vào dây điện xoay chiều $220\\text{ V}$ bị hở, thao tác cấp cứu <strong>đầu tiên</strong> và an toàn nhất là gì?",
      "opts": [
        "Lao vào dùng tay trần kéo mạnh nạn nhân ra khỏi dây điện",
        "Tạt ngay một xô nước lạnh lên người nạn nhân để hạ nhiệt",
        "Ngắt nguồn điện hoặc dùng vật cách điện khô tách dây",
        "Đứng chờ cho đến khi cầu chì tự đứt"
      ],
      "ans": 2,
      "exp": "Tuyệt đối không chạm tay trần hoặc dùng vật ẩm ướt vì cơ thể người cứu sẽ trở thành vật dẫn điện bị giật theo."
    },
    {
      "id": "b15_mc15",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "VD",
      "q": "Khi nối hai đầu một bóng đèn LED vào nguồn điện xoay chiều $50\\text{ Hz}$ (qua điện trở hạn dòng phù hợp), mắt thường thấy đèn sáng liên tục nhưng thực chất đèn nhấp nháy bao nhiêu lần trong 1 giây?",
      "opts": [
        "$25\\text{ lần/giây}$",
        "$0\\text{ lần}$ (không bao giờ sáng)",
        "$100\\text{ lần/giây}$",
        "$50\\text{ lần/giây}$"
      ],
      "ans": 3,
      "exp": "LED chỉ dẫn điện theo 1 chiều nên trong 1 chu kì chỉ sáng 1 nửa chu kì $\\Rightarrow$ với $50\\text{ Hz}$ đèn chớp $50$ lần/giây (mắt người có hiện tượng lưu ảnh nên thấy sáng liên tục)."
    },
    {
      "id": "b15_mc16",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "VD",
      "q": "Xét một chiếc <strong>máy giặt cửa ngang có chế độ giặt nước nóng</strong>. Khi hoạt động ở chế độ này, các tác dụng của dòng điện xoay chiều xuất hiện trong máy gồm:",
      "opts": [
        "Chỉ có tác dụng từ",
        "Tác dụng từ, tác dụng nhiệt và tác dụng phát sáng",
        "Chỉ có tác dụng hóa học",
        "Chỉ có tác dụng nhiệt và sinh lí"
      ],
      "ans": 1,
      "exp": "Máy giặt nước nóng tích hợp đồng thời động cơ quay (tác dụng từ), thanh gia nhiệt (tác dụng nhiệt) và đèn báo/màn hình (tác dụng phát sáng)."
    },
    {
      "id": "b15_mc17",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Tại sao các thiết bị điện tử như điện thoại, máy tính xách tay khi cắm vào ổ điện xoay chiều $220\\text{ V}$ đều phải đi qua một cục sạc (adapter)?",
      "opts": [
        "Hạ điện áp và đổi dòng xoay chiều sang một chiều",
        "Biến dòng điện một chiều thành dòng điện xoay chiều",
        "Tăng hiệu điện thế từ $220\\text{ V}$ lên $1000\\text{ V}$",
        "Tăng tần số dòng điện từ $50\\text{ Hz}$ lên $5000\\text{ Hz}$"
      ],
      "ans": 0,
      "exp": "Pin và linh kiện điện tử dùng điện áp thấp một chiều (5V–20V DC), nên adapter hạ áp và đổi AC thành DC."
    },
    {
      "id": "b15_mc18",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi dòng điện chạy qua cuộn dây của chuông điện hoặc loa điện, tác dụng nào của dòng điện xoay chiều đóng vai trò quyết định?",
      "opts": [
        "Tác dụng phát sáng",
        "Tác dụng hóa học",
        "Tác dụng từ",
        "Tác dụng sinh lí"
      ],
      "ans": 2,
      "exp": "Chuông điện, loa điện, động cơ quạt đều hoạt động nhờ lực từ (tác dụng từ)."
    },
    {
      "id": "b15_mc19",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một chiếc <strong>bếp hồng ngoại</strong> đang đun nấu (mặt bếp phát ra ánh sáng đỏ rực và tỏa nhiệt rất mạnh), dòng điện xoay chiều đã thể hiện rõ nhất hai tác dụng nào?",
      "opts": [
        "Chỉ có tác dụng từ",
        "Tác dụng hóa học và tác dụng sinh lí",
        "Tác dụng nhiệt và tác dụng phát sáng",
        "Tác dụng từ và tác dụng sinh lí"
      ],
      "ans": 2,
      "exp": "Dây điện trở/bóng halogen trong bếp hồng ngoại nóng rực tỏa nhiệt (tác dụng nhiệt) kèm phát sáng đỏ (tác dụng phát sáng)."
    },
    {
      "id": "b15_mc20",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao khi nhà bị ngập nước lụt, việc đầu tiên và quan trọng nhất về an toàn điện là phải <strong>ngắt ngay cầu dao / aptomat tổng</strong>?",
      "opts": [
        "Để công tơ điện quay ngược lại",
        "Để làm mát dây dẫn điện",
        "Để nước rút nhanh hơn",
        "Nước lũ dẫn điện dễ gây rò điện, giật và chập cháy"
      ],
      "ans": 3,
      "exp": "Nước tự nhiên chứa nhiều muối khoáng nên dẫn điện tốt, dễ dẫn dòng $220\\text{ V}$ qua cơ thể người gây tử vong."
    },
    {
      "id": "b15_mc21",
      "lessonId": "b15",
      "type": "mc",
      "lvl": "VD",
      "q": "Một ổ cắm điện nối dài ghi thông số tối đa <strong>$220\\text{ V} - 10\\text{ A}$</strong>. Có thể cắm đồng thời cặp thiết bị nào sau đây vào ổ cắm này mà <strong>không gây quá tải</strong>?",
      "opts": [
        "1 bếp từ $2000\\text{ W}$ và 1 ấm siêu tốc $1500\\text{ W}$",
        "1 lò nướng $1800\\text{ W}$ và 1 bàn là $1200\\text{ W}$",
        "2 bình nóng lạnh, mỗi bình $2000\\text{ W}$",
        "1 nồi cơm điện $800\\text{ W}$ và 1 ấm siêu tốc $1200\\text{ W}$"
      ],
      "ans": 3,
      "exp": "Công suất chịu tải tối đa của ổ cắm: $\\mathcal{P}_{\\max} = 220 \\cdot 10 = 2200\\text{ W}$. Chỉ cặp $800 + 1200 = 2000\\text{ W} < 2200\\text{ W}$ là an toàn."
    },
    {
      "id": "b15_tf01",
      "lessonId": "b15",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét 4 tác dụng của dòng điện xoay chiều trong đời sống và kĩ thuật:",
      "stmts": [
        {
          "t": "Động cơ quạt máy, máy bơm nước ứng dụng tác dụng từ.",
          "a": true
        },
        {
          "t": "Dòng điện xoay chiều không gây ra tác dụng sinh lí nên chạm vào ổ điện $220\\text{ V}$ là an toàn.",
          "a": false
        },
        {
          "t": "Ấm siêu tốc, bếp điện, bàn là ứng dụng tác dụng nhiệt.",
          "a": true
        },
        {
          "t": "Đèn huỳnh quang, đèn sợi đốt, đèn LED ứng dụng tác dụng phát sáng.",
          "a": true
        }
      ],
      "exp": "Dòng điện xoay chiều $220\\text{ V}$ gây tác dụng sinh lí cực kì nguy hiểm, có thể gây co giật, bỏng điện và ngừng tim.",
      "svg": "phy_ac_energy"
    },
    {
      "id": "b15_tf02",
      "lessonId": "b15",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh tác dụng của dòng điện một chiều (DC) và dòng điện xoay chiều (AC):",
      "stmts": [
        {
          "t": "Dùng dòng điện xoay chiều thắp sáng bóng đèn sợi đốt cho hiệu quả phát sáng tương đương dòng một chiều cùng giá trị hiệu dụng.",
          "a": true
        },
        {
          "t": "Cả dòng một chiều và dòng xoay chiều đều có tác dụng nhiệt, phát sáng, từ và sinh lí.",
          "a": true
        },
        {
          "t": "Lực từ do dòng xoay chiều tạo ra trong cuộn dây đổi chiều liên tục theo tần số dòng điện.",
          "a": true
        },
        {
          "t": "Dòng điện xoay chiều dùng rất tốt để mạ bạc lên đồ trang sức.",
          "a": false
        }
      ],
      "exp": "Mạ điện bắt buộc dùng dòng điện một chiều (DC) vì cực âm/dương phải cố định."
    },
    {
      "id": "b15_tf03",
      "lessonId": "b15",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các thiết bị y tế hiện đại trong bệnh viện:",
      "stmts": [
        {
          "t": "Đèn chiếu vàng da cho trẻ sơ sinh hoặc đèn phòng mổ ứng dụng tác dụng phát sáng.",
          "a": true
        },
        {
          "t": "Máy khử rung tim cấp cứu sử dụng xung điện kiểm soát để phục hồi nhịp tim bình thường (tác dụng sinh lí).",
          "a": true
        },
        {
          "t": "Mọi tác dụng sinh lí của dòng điện đều có hại, không có bất kì ứng dụng y học nào.",
          "a": false
        },
        {
          "t": "Máy chụp cộng hưởng từ (MRI) tạo từ trường mạnh nhờ dòng điện chạy trong cuộn dây siêu dẫn (tác dụng từ).",
          "a": true
        }
      ],
      "exp": "Tác dụng sinh lí có hại khi bị điện giật, nhưng lại rất hữu ích trong y học khi được kiểm soát chặt chẽ (khử rung tim, điện châm, kích thích cơ)."
    },
    {
      "id": "b15_tf04",
      "lessonId": "b15",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét các tình huống đảm bảo an toàn điện trong gia đình:",
      "stmts": [
        {
          "t": "Không vừa cắm sạc điện thoại trực tiếp vào ổ điện $220\\text{ V}$ vừa sử dụng khi tay ướt hoặc dây sạc bị hở vỏ.",
          "a": true
        },
        {
          "t": "Dây chảy cầu chì phải chọn đúng định mức, không được thay bằng sợi dây đồng dày.",
          "a": true
        },
        {
          "t": "Sử dụng aptomat chống giật (ELCB/RCBO) giúp tự động ngắt điện rất nhanh khi phát hiện dòng rò qua người.",
          "a": true
        },
        {
          "t": "Có thể cắm đồng thời 1 bếp từ $2000\\text{ W}$, 1 ấm siêu tốc $1800\\text{ W}$ và 1 lò vi sóng $1200\\text{ W}$ vào một ổ cắm nối dài công suất tối đa $2200\\text{ W}$.",
          "a": false
        }
      ],
      "exp": "Tổng công suất $5000\\text{ W} \\gg 2200\\text{ W}$ sẽ gây quá tải, tỏa nhiệt cực lớn làm chảy nhựa và cháy nổ ổ cắm."
    },
    {
      "id": "b15_sa01",
      "lessonId": "b15",
      "type": "sa",
      "lvl": "NB",
      "q": "Theo SGK KHTN 9 KNTT, dòng điện xoay chiều có mấy tác dụng chính (Nhiệt, Phát sáng, Từ, Sinh lí)?",
      "ans": "4",
      "exp": "Gồm 4 tác dụng: Nhiệt, Phát sáng, Từ và Sinh lí.",
      "unit": "tác dụng"
    },
    {
      "id": "b15_sa02",
      "lessonId": "b15",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong danh sách 5 thiết bị sau: <em>bàn là, quạt điện, ấm siêu tốc, máy sấy tóc, lò sưởi điện</em> — có bao nhiêu thiết bị khai thác <strong>tác dụng nhiệt</strong> của dòng điện xoay chiều?",
      "ans": "4",
      "exp": "Bàn là, ấm siêu tốc, máy sấy tóc và lò sưởi điện (4 thiết bị) đều khai thác tác dụng nhiệt; riêng quạt điện chủ yếu dùng tác dụng từ.",
      "unit": "thiết bị"
    },
    {
      "id": "b15_sa03",
      "lessonId": "b15",
      "type": "sa",
      "lvl": "TH",
      "q": "Khi đặt một cuộn dây có dòng xoay chiều $50\\text{ Hz}$ gần một kim nam châm, chiều của lực từ tác dụng lên kim nam châm đổi chiều bao nhiêu lần trong 1 giây?",
      "ans": "100",
      "exp": "Dòng điện $50\\text{ Hz}$ đổi chiều $100$ lần/giây nên từ trường và lực từ cũng đổi chiều $100$ lần/giây.",
      "unit": "lần"
    },
    {
      "id": "b15_sa04",
      "lessonId": "b15",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong danh sách 4 thiết bị: <em>quạt máy, máy bơm nước, loa điện, bếp hồng ngoại</em> — có bao nhiêu thiết bị hoạt động chủ yếu nhờ <strong>tác dụng từ</strong>?",
      "ans": "3",
      "exp": "Quạt máy, máy bơm nước và loa điện (3 thiết bị) dùng tác dụng từ; bếp hồng ngoại dùng tác dụng nhiệt.",
      "unit": "thiết bị"
    },
    {
      "id": "b15_sa05",
      "lessonId": "b15",
      "type": "sa",
      "lvl": "VD",
      "q": "Một ổ cắm điện gia đình chịu tải tối đa $2200\\text{ W}$ ở điện áp $220\\text{ V}$. Cường độ dòng điện tối đa cho phép qua ổ cắm này là bao nhiêu Ampe?",
      "ans": "10",
      "exp": "$I_{\\max} = \\frac{\\mathcal{P}_{\\max}}{U} = \\frac{2200}{220} = 10\\text{ A}$.",
      "unit": "A"
    },
    {
      "id": "b15_sa06",
      "lessonId": "b15",
      "type": "sa",
      "lvl": "VD",
      "q": "Một hộ gia đình muốn lắp aptomat tổng cho 1 bình nóng lạnh $2200\\text{ W}$ và 2 bóng đèn $20\\text{ W}$ dùng lưới $220\\text{ V}$. Tổng cường độ dòng điện khi bật cả 3 thiết bị xấp xỉ bao nhiêu Ampe (làm tròn 1 chữ số thập phân)?",
      "ans": "10,2",
      "exp": "$\\mathcal{P}_{\\text{tổng}} = 2240\\text{ W} \\Rightarrow I = \\frac{2240}{220} \\approx 10,18 \\approx 10,2\\text{ A}$.",
      "unit": "A",
      "tol": 0.1
    },
    {
      "id": "b15_es01",
      "lessonId": "b15",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Kể tên 4 tác dụng của dòng điện xoay chiều và lấy 02 ví dụ ứng dụng thực tiễn cho mỗi tác dụng.",
      "rubric": [
        {
          "step": "Tác dụng nhiệt: bàn là điện, ấm siêu tốc (hoặc bếp điện, máy sấy tóc).",
          "pts": 0.25
        },
        {
          "step": "Tác dụng phát sáng: đèn sợi đốt, đèn huỳnh quang (hoặc đèn LED).",
          "pts": 0.25
        },
        {
          "step": "Tác dụng từ: quạt điện, máy bơm nước (hoặc chuông điện, loa điện, máy MRI).",
          "pts": 0.25
        },
        {
          "step": "Tác dụng sinh lí: máy khử rung tim cấp cứu, máy điện châm / vật lí trị liệu.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b15_es02",
      "lessonId": "b15",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích vì sao có thể dùng dòng điện xoay chiều để thắp sáng bóng đèn sợi đốt hoặc đun nóng ấm nước giống như dòng một chiều, nhưng lại <strong>không thể</strong> dùng dòng điện xoay chiều để mạ điện hoặc nạp trực tiếp cho bình ắc quy.",
      "rubric": [
        {
          "step": "Tác dụng nhiệt và phát sáng của dây tóc không phụ thuộc vào chiều dòng điện nên dòng xoay chiều hoạt động tương đương dòng một chiều.",
          "pts": 0.5
        },
        {
          "step": "Mạ điện và nạp ắc quy đòi hỏi dòng điện đi theo 1 chiều cố định (cực âm/dương không đổi); dòng xoay chiều đảo chiều liên tục 100 lần/giây nên không thực hiện được quá trình điện phân tích tụ 1 chiều.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b15_es03",
      "lessonId": "b15",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Phân tích các tác dụng của dòng điện xoay chiều xảy ra bên trong một chiếc <strong>điều hòa nhiệt độ</strong> hoặc <strong>máy sấy tóc</strong> khi đang hoạt động, và giải thích vì sao cần lắp aptomat riêng cho điều hòa.",
      "rubric": [
        {
          "step": "Trong máy sấy tóc/điều hòa: có tác dụng từ (động cơ quạt, máy nén), tác dụng nhiệt (dây mayso sấy nóng) và tác dụng phát sáng (đèn LED báo hiệu).",
          "pts": 0.5
        },
        {
          "step": "Cần lắp aptomat riêng vì thiết bị có công suất lớn (dòng điện lớn), aptomat giúp tự động ngắt mạch khi quá tải hoặc chập điện để phòng cháy nổ và đảm bảo an toàn sinh lí.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b15_es04",
      "lessonId": "b15",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Trình bày 4 quy tắc an toàn điện quan trọng nhất trong gia đình và nêu quy trình 3 bước xử lí đúng khi phát hiện người thân bị điện giật.",
      "rubric": [
        {
          "step": "4 quy tắc an toàn: (1) Ngắt cầu dao/aptomat trước khi sửa điện; (2) Không chạm tay ướt vào thiết bị/ổ cắm; (3) Nối đất vỏ kim loại máy giặt/bình nóng lạnh và lắp aptomat chống giật; (4) Không cắm quá tải nhiều thiết bị công suất lớn vào 1 ổ cắm.",
          "pts": 0.5
        },
        {
          "step": "Quy trình 3 bước cấp cứu: (1) Ngắt ngay nguồn điện hoặc dùng vật cách điện khô gạt dây điện ra; (2) Đưa nạn nhân tới nơi thoáng khí, kiểm tra hô hấp/tim mạch và sơ cứu (ép tim, hô hấp nhân tạo nếu ngừng thở); (3) Gọi cấp cứu 115 đưa tới cơ sở y tế.",
          "pts": 0.5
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
