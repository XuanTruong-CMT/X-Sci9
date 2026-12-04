/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 1 (Gói 5.4): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 10, Bài 11, Bài 12)
 * Đường dẫn: data/q-b10-b12.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b10": [
    {
      "id": "b10_mc01",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Về mặt cấu tạo quang học, <strong>kính lúp</strong> là dụng cụ nào sau đây?",
      "opts": [
        "Một lăng kính tam giác đều",
        "Một gương cầu lồi có bán kính nhỏ",
        "Một thấu kính hội tụ có tiêu cự ngắn",
        "Một thấu kính phân kì có tiêu cự ngắn"
      ],
      "ans": 2,
      "exp": "Kính lúp là thấu kính hội tụ có tiêu cự ngắn ($f < 25\\text{ cm}$) dùng để quan sát các vật nhỏ."
    },
    {
      "id": "b10_mc02",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tính <strong>số bội giác $G$</strong> của kính lúp (với tiêu cự $f$ tính bằng đơn vị <strong>cm</strong>) là gì?",
      "opts": [
        "$G = 25 \\cdot f$",
        "$G = \\frac{f}{25}$",
        "$G = \\frac{100}{f}$",
        "$G = \\frac{25}{f}$"
      ],
      "ans": 3,
      "exp": "Số bội giác của kính lúp tính theo công thức $G = \\frac{25}{f\\text{ (cm)}}$."
    },
    {
      "id": "b10_mc03",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi dùng kính lúp để quan sát một chi tiết nhỏ, ta phải đặt vật cần quan sát ở vị trí nào so với kính lúp?",
      "opts": [
        "Ngoài khoảng $2f$ ($d > 2f$)",
        "Trong khoảng $f < d < 2f$",
        "Trong khoảng tiêu cự của kính",
        "Đúng tại vị trí $d = 2f$"
      ],
      "ans": 2,
      "exp": "Đặt vật trong khoảng tiêu cự ($d < f$) để kính lúp tạo ra ảnh ảo, cùng chiều và lớn hơn vật.",
      "svg": "phy_lens_conv_virt"
    },
    {
      "id": "b10_mc04",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Ảnh của vật nhỏ mà mắt ta nhìn thấy khi sử dụng kính lúp đúng cách có tính chất gì?",
      "opts": [
        "Ảnh ảo, cùng chiều và nhỏ hơn vật",
        "Ảnh ảo, cùng chiều và lớn hơn vật",
        "Ảnh thật, cùng chiều và lớn hơn vật",
        "Ảnh thật, ngược chiều và lớn hơn vật"
      ],
      "ans": 1,
      "exp": "Kính lúp hoạt động ở chế độ $d < f$ nên luôn tạo ảnh ảo, cùng chiều, lớn hơn vật."
    },
    {
      "id": "b10_mc05",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Kính lúp nào sau đây có khả năng phóng đại (số bội giác $G$) <strong>lớn nhất</strong>?",
      "opts": [
        "Kính lúp có tiêu cự $f = 12,5\\text{ cm}$",
        "Kính lúp có tiêu cự $f = 20\\text{ cm}$",
        "Kính lúp có tiêu cự $f = 5\\text{ cm}$",
        "Kính lúp có tiêu cự $f = 10\\text{ cm}$"
      ],
      "ans": 2,
      "exp": "Từ $G = \\frac{25}{f}$, tiêu cự $f$ càng nhỏ thì số bội giác $G$ càng lớn ($f = 5\\text{ cm} \\Rightarrow G = 5\\times$)."
    },
    {
      "id": "b10_mc06",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Trên vành một kính lúp có ghi kí hiệu <strong>$2,5\\times$</strong>. Con số này cho biết điều gì?",
      "opts": [
        "Tiêu cự của kính lúp là $2,5\\text{ cm}$",
        "Khoảng cách đặt vật phải lớn hơn $2,5\\text{ cm}$",
        "Đường kính mặt kính là $2,5\\text{ cm}$",
        "Số bội giác của kính lúp là $G = 2,5$"
      ],
      "ans": 3,
      "exp": "Kí hiệu $2,5\\times$ trên vành kính cho biết số bội giác $G = 2,5$ (từ đó suy ra $f = 25/2,5 = 10\\text{ cm}$)."
    },
    {
      "id": "b10_mc07",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong bài tập dựng ảnh vật sáng $AB$ qua thấu kính theo tỉ lệ xích, cặp tam giác đồng dạng cơ bản nhất liên hệ chiều cao ảnh $A'B'$ với khoảng cách $d, d'$ là cặp nào?",
      "opts": [
        "$\\Delta OBF \\sim \\Delta OB'F'$",
        "$\\Delta FAB \\sim \\Delta F'A'B'$",
        "$\\Delta OAF \\sim \\Delta OA'F'$",
        "$\\Delta OAB \\sim \\Delta OA'B'$"
      ],
      "ans": 3,
      "exp": "Do tia $BO$ truyền thẳng qua $O$ nên $\\Delta OAB \\sim \\Delta OA'B' \\Rightarrow \\frac{A'B'}{AB} = \\frac{OA'}{OA} = \\frac{d'}{d}$."
    },
    {
      "id": "b10_mc08",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Kính lúp <strong>không phù hợp</strong> để quan sát đối tượng nào sau đây?",
      "opts": [
        "Chữ in nhỏ trên tem thư hoặc bản đồ",
        "Gân lá và bộ phận hoa nhỏ",
        "Các chi tiết bánh răng trong đồng hồ đeo tay",
        "Vi khuẩn có kích thước vài micrômét"
      ],
      "ans": 3,
      "exp": "Kính lúp chỉ phóng đại vài lần đến vài chục lần nên không quan sát được vi khuẩn (cần kính hiển vi)."
    },
    {
      "id": "b10_mc09",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "TH",
      "q": "Một kính lúp có tiêu cự $f = 5\\text{ cm}$. Số bội giác $G$ của kính lúp này bằng bao nhiêu?",
      "opts": [
        "$12,5\\times$",
        "$2,5\\times$",
        "$0,2\\times$",
        "$5\\times$"
      ],
      "ans": 3,
      "exp": "$G = \\frac{25}{f} = \\frac{25}{5} = 5$ (ghi $5\\times$)."
    },
    {
      "id": "b10_mc10",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "TH",
      "q": "Trên vành một kính lúp có ghi $4\\times$. Tiêu cự $f$ của kính lúp này là bao nhiêu?",
      "opts": [
        "$12,5\\text{ cm}$",
        "$100\\text{ cm}$",
        "$4\\text{ cm}$",
        "$6,25\\text{ cm}$"
      ],
      "ans": 3,
      "exp": "$f = \\frac{25}{G} = \\frac{25}{4} = 6,25\\text{ cm}$."
    },
    {
      "id": "b10_mc11",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "TH",
      "q": "Dùng một kính lúp có ghi $2,5\\times$ để quan sát một vật nhỏ. Muốn nhìn thấy ảnh ảo lớn hơn vật thì phải đặt vật cách kính trong khoảng nào?",
      "opts": [
        "Nhỏ hơn $10\\text{ cm}$",
        "Từ $10\\text{ cm}$ đến $20\\text{ cm}$",
        "Lớn hơn $20\\text{ cm}$",
        "Đúng bằng $25\\text{ cm}$"
      ],
      "ans": 0,
      "exp": "Tiêu cự kính lúp $f = \\frac{25}{2,5} = 10\\text{ cm}$. Để tạo ảnh ảo phóng đại phải đặt vật trong khoảng $d < f = 10\\text{ cm}$."
    },
    {
      "id": "b10_mc12",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "TH",
      "q": "Một người dùng kính lúp có tiêu cự $f = 10\\text{ cm}$ nhưng lại đưa kính ra cách trang sách $15\\text{ cm}$ ($d > f$). Hiện tượng gì xảy ra?",
      "opts": [
        "Kính tạo ảnh ảo lớn hơn vật rất rõ nét",
        "Không có tia sáng nào đi qua kính",
        "Tạo ảnh thật ngược chiều, nhìn gần bị nhòe ngược",
        "Kính tạo ảnh ảo nhỏ hơn vật"
      ],
      "ans": 2,
      "exp": "Khi $d > f$, TKHT chuyển sang tạo ảnh thật ngược chiều nên không còn tác dụng soi gần của kính lúp."
    },
    {
      "id": "b10_mc13",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi dựng ảnh qua TKHT trên giấy có tỉ lệ xích: $1\\text{ cm}$ trên giấy ứng với $5\\text{ cm}$ thực tế. Nếu tiêu cự thực là $f = 15\\text{ cm}$ và vật cách kính $d = 25\\text{ cm}$ thì trên hình vẽ cần vẽ $OF$ và $OA$ dài lần lượt là:",
      "opts": [
        "$OF = 15\\text{ cm}$ và $OA = 25\\text{ cm}$",
        "$OF = 5\\text{ cm}$ và $OA = 3\\text{ cm}$",
        "$OF = 3\\text{ cm}$ và $OA = 5\\text{ cm}$",
        "$OF = 7,5\\text{ cm}$ và $OA = 12,5\\text{ cm}$"
      ],
      "ans": 2,
      "exp": "Chia các kích thước thực tế cho 5: $OF = 15/5 = 3\\text{ cm}$, $OA = 25/5 = 5\\text{ cm}$."
    },
    {
      "id": "b10_mc14",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "VD",
      "q": "Dùng kính lúp có ghi $2,5\\times$ để quan sát một con kiến dài $2\\text{ mm}$ đặt cách kính $d = 6\\text{ cm}$. Ảnh ảo của con kiến cách kính bao nhiêu và dài bao nhiêu?",
      "opts": [
        "$d' = 15\\text{ cm}$ và $h' = 5\\text{ mm}$",
        "$d' = 12\\text{ cm}$ và $h' = 4\\text{ mm}$",
        "$d' = 10\\text{ cm}$ và $h' = 3\\text{ mm}$",
        "$d' = 20\\text{ cm}$ và $h' = 6\\text{ mm}$"
      ],
      "ans": 0,
      "exp": "$f = 25/2,5 = 10\\text{ cm}$. Ảnh ảo TKHT: $\\frac{1}{d'} = \\frac{1}{d} - \\frac{1}{f} = \\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15} \\Rightarrow d' = 15\\text{ cm}$; $h' = h\\cdot\\frac{d'}{d} = 2\\cdot\\frac{15}{6} = 5\\text{ mm}$."
    },
    {
      "id": "b10_mc15",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "VD",
      "q": "Dùng kính lúp có tiêu cự $f = 12\\text{ cm}$ soi một vật nhỏ sao cho thu được ảnh ảo cao gấp $3$ lần vật. Phải đặt vật cách kính bao nhiêu cm?",
      "opts": [
        "$9\\text{ cm}$",
        "$8\\text{ cm}$",
        "$4\\text{ cm}$",
        "$6\\text{ cm}$"
      ],
      "ans": 1,
      "exp": "Ảnh ảo cao gấp 3 lần vật $\\Rightarrow d' = 3d$. Thay vào $\\frac{1}{f} = \\frac{1}{d} - \\frac{1}{d'} \\Rightarrow \\frac{1}{12} = \\frac{1}{d} - \\frac{1}{3d} = \\frac{2}{3d} \\Rightarrow d = 8\\text{ cm}$."
    },
    {
      "id": "b10_mc16",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "VD",
      "q": "Một vật sáng $AB$ đặt trước TKHT tiêu cự $f = 12\\text{ cm}$ cho ảnh thật $A'B'$ cao bằng $\\frac{1}{2}$ vật. Khoảng cách từ vật đến thấu kính ($d$) bằng bao nhiêu?",
      "opts": [
        "$36\\text{ cm}$",
        "$24\\text{ cm}$",
        "$18\\text{ cm}$",
        "$30\\text{ cm}$"
      ],
      "ans": 0,
      "exp": "Ảnh thật cao bằng nửa vật $\\Rightarrow d' = \\frac{d}{2}$. Thay vào $\\frac{1}{12} = \\frac{1}{d} + \\frac{2}{d} = \\frac{3}{d} \\Rightarrow d = 36\\text{ cm}$."
    },
    {
      "id": "b10_mc17",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Số $25$ xuất hiện trong công thức tính số bội giác của kính lúp $G = \\frac{25}{f\\text{ (cm)}}$ ứng với đại lượng quang học nào của mắt thường?",
      "opts": [
        "Đường kính mặt kính lúp ($25\\text{ cm}$)",
        "Khoảng cực cận chuẩn của mắt người bình thường",
        "Độ dày của thấu kính ($25\\text{ mm}$)",
        "Chiều cao tiêu chuẩn của vật ($25\\text{ cm}$)"
      ],
      "ans": 1,
      "exp": "Số $25\\text{ cm}$ là khoảng nhìn rõ ngắn nhất (điểm cực cận chuẩn) của mắt người bình thường."
    },
    {
      "id": "b10_mc18",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi sử dụng kính lúp cầm tay để đọc dòng chữ nhỏ trên trang sách, thao tác nào giúp mắt nhìn thấy dòng chữ rõ nét và không bị mỏi?",
      "opts": [
        "Đặt sách trong khoảng tiêu cự rồi chỉnh rõ nét",
        "Chiếu đèn laser thẳng qua kính lúp xuống trang sách",
        "Đặt trang sách cách kính lúp lớn hơn hai lần tiêu cự",
        "Đặt kính sát mắt rồi để sách cách xa hai mét"
      ],
      "ans": 0,
      "exp": "Đặt vật trong khoảng $d < f$ để thu ảnh ảo cùng chiều lớn hơn vật nằm trong giới hạn nhìn rõ của mắt."
    },
    {
      "id": "b10_mc19",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "TH",
      "q": "Một kính lúp có tiêu cự $f = 8\\text{ cm}$. Muốn nhìn thấy ảnh ảo phóng đại của một con tem nhỏ thì khoảng cách đặt tem trước kính phải thỏa mãn điều kiện nào?",
      "opts": [
        "$d = 16\\text{ cm}$",
        "$8\\text{ cm} < d < 16\\text{ cm}$",
        "$d > 25\\text{ cm}$",
        "$d < 8\\text{ cm}$"
      ],
      "ans": 3,
      "exp": "Kính lúp chỉ tạo ảnh ảo, cùng chiều, lớn hơn vật khi đặt vật trong khoảng tiêu cự ($d < f = 8\\text{ cm}$)."
    },
    {
      "id": "b10_mc20",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh 2 kính lúp: Kính A ghi $3\\times$ và Kính B ghi $5\\times$. Nhận xét nào sau đây đúng?",
      "opts": [
        "Tiêu cự của Kính A lớn hơn tiêu cự của Kính B",
        "Hai kính có cùng tiêu cự",
        "Kính A phóng đại mạnh hơn Kính B",
        "Tiêu cự của Kính B lớn hơn tiêu cự của Kính A"
      ],
      "ans": 0,
      "exp": "$f_A = 25/3 \\approx 8,33\\text{ cm} > f_B = 25/5 = 5\\text{ cm}$."
    },
    {
      "id": "b10_mc21",
      "lessonId": "b10",
      "type": "mc",
      "lvl": "VD",
      "q": "Dùng một kính lúp có số bội giác $G = 2,5\\times$ để quan sát một vật nhỏ đặt cách kính $d = 5\\text{ cm}$. Ảnh ảo thu được lớn gấp mấy lần vật?",
      "opts": [
        "Gấp $5$ lần",
        "Gấp $2,5$ lần",
        "Gấp $2$ lần",
        "Bằng vật"
      ],
      "ans": 2,
      "exp": "$f = 25/2,5 = 10\\text{ cm}$. $\\frac{1}{d'} = \\frac{1}{5} - \\frac{1}{10} = \\frac{1}{10} \\Rightarrow d' = 10\\text{ cm} \\Rightarrow \\frac{h'}{h} = \\frac{10}{5} = 2$ lần."
    },
    {
      "id": "b10_tf01",
      "lessonId": "b10",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình dựng ảnh của một vật nhỏ đặt trong khoảng tiêu cự của kính lúp:",
      "stmts": [
        {
          "t": "Khi dịch vật lại gần tiêu điểm $F$ (vẫn giữ $d < f$), ảnh ảo càng lớn hơn và càng lùi ra xa kính.",
          "a": true
        },
        {
          "t": "Ảnh $A'B'$ thu được là ảnh ảo, cùng chiều và lớn hơn vật $AB$.",
          "a": true
        },
        {
          "t": "Khoảng cách từ ảnh ảo $A'B'$ đến kính lúp luôn nhỏ hơn khoảng cách từ vật $AB$ đến kính lúp ($d' < d$).",
          "a": false
        },
        {
          "t": "Kính lúp có bản chất là một thấu kính hội tụ tiêu cự ngắn ($f < 25\\text{ cm}$).",
          "a": true
        }
      ],
      "exp": "Ảnh ảo của TKHT luôn lớn hơn vật nên $\\frac{d'}{d} = \\frac{h'}{h} > 1 \\Rightarrow d' > d$.",
      "svg": "phy_lens_conv_virt"
    },
    {
      "id": "b10_tf02",
      "lessonId": "b10",
      "type": "tf",
      "lvl": "TH",
      "q": "Một người thợ sửa đồng hồ có 2 chiếc kính lúp: Kính 1 ghi $5\\times$, Kính 2 có tiêu cự $f_2 = 12,5\\text{ cm}$:",
      "stmts": [
        {
          "t": "Để soi rõ chi tiết nhỏ bằng Kính 1, người thợ phải đặt chi tiết cách Kính 1 đúng $10\\text{ cm}$.",
          "a": false
        },
        {
          "t": "Tiêu cự của Kính 1 là $f_1 = 5\\text{ cm}$.",
          "a": true
        },
        {
          "t": "Số bội giác của Kính 2 là $G_2 = 2\\times$.",
          "a": true
        },
        {
          "t": "Kính 1 có khả năng phóng đại lớn hơn Kính 2.",
          "a": true
        }
      ],
      "exp": "Kính 1 có $f_1 = 5\\text{ cm}$, nếu đặt vật cách kính $10\\text{ cm} = 2f_1$ sẽ tạo ảnh thật ngược chiều, không dùng như kính lúp được."
    },
    {
      "id": "b10_tf03",
      "lessonId": "b10",
      "type": "tf",
      "lvl": "TH",
      "q": "Khi giải bài tập thấu kính hội tụ cho ảnh thật ($d > f$) bằng phương pháp hình học (tam giác đồng dạng):",
      "stmts": [
        {
          "t": "Cặp tam giác vuông $\\Delta F'OI \\sim \\Delta F'A'B'$ (với $OI = AB$) cho tỉ thức $\\frac{A'B'}{AB} = \\frac{OA' - OF'}{OF'}$.",
          "a": true
        },
        {
          "t": "Tỉ số $\\frac{A'B'}{AB}$ luôn nhỏ hơn 1 với mọi vị trí $d > f$.",
          "a": false
        },
        {
          "t": "Cặp tam giác vuông $\\Delta OAB \\sim \\Delta OA'B'$ luôn cho tỉ thức $\\frac{A'B'}{AB} = \\frac{OA'}{OA}$.",
          "a": true
        },
        {
          "t": "Từ hai tỉ thức trên suy ra hệ thức $\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'}$.",
          "a": true
        }
      ],
      "exp": "Khi $f < d < 2f$, ảnh thật lớn hơn vật nên $\\frac{A'B'}{AB} > 1$.",
      "svg": "phy_lens_conv_real"
    },
    {
      "id": "b10_tf04",
      "lessonId": "b10",
      "type": "tf",
      "lvl": "VD",
      "q": "Đặt một vật sáng nhỏ $AB$ cao $1\\text{ cm}$ cách kính lúp tiêu cự $f = 10\\text{ cm}$ một khoảng $d = 8\\text{ cm}$:",
      "stmts": [
        {
          "t": "Số bội giác của kính lúp này là $2,5\\times$.",
          "a": true
        },
        {
          "t": "Chiều cao của ảnh ảo là $h' = 5\\text{ cm}$.",
          "a": true
        },
        {
          "t": "Ảnh thu được là ảnh ảo nằm cách kính $d' = 40\\text{ cm}$.",
          "a": true
        },
        {
          "t": "Khoảng cách giữa vật $AB$ và ảnh ảo $A'B'$ là $48\\text{ cm}$.",
          "a": false
        }
      ],
      "exp": "Do ảnh ảo và vật nằm CÙNG PHÍA với thấu kính nên khoảng cách vật – ảnh là $d' - d = 40 - 8 = 32\\text{ cm}$ (không phải $40 + 8$)."
    },
    {
      "id": "b10_sa01",
      "lessonId": "b10",
      "type": "sa",
      "lvl": "NB",
      "q": "Một kính lúp có tiêu cự $f = 10\\text{ cm}$. Tính số bội giác $G$ của kính lúp này.",
      "ans": "2,5",
      "exp": "$G = \\frac{25}{10} = 2,5$.",
      "unit": "lần"
    },
    {
      "id": "b10_sa02",
      "lessonId": "b10",
      "type": "sa",
      "lvl": "NB",
      "q": "Trên vành kính lúp ghi $5\\times$. Tính tiêu cự $f$ của kính lúp này (theo cm).",
      "ans": "5",
      "exp": "$f = \\frac{25}{5} = 5\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b10_sa03",
      "lessonId": "b10",
      "type": "sa",
      "lvl": "TH",
      "q": "Một kính lúp có tiêu cự $f = 12,5\\text{ cm}$. Tính số bội giác $G$ của kính lúp này.",
      "ans": "2",
      "exp": "$G = \\frac{25}{12,5} = 2$.",
      "unit": "lần"
    },
    {
      "id": "b10_sa04",
      "lessonId": "b10",
      "type": "sa",
      "lvl": "TH",
      "q": "Dùng kính lúp có tiêu cự $f = 12\\text{ cm}$ soi vật nhỏ đặt cách kính $d = 9\\text{ cm}$. Tính khoảng cách từ ảnh ảo đến kính (theo cm).",
      "ans": "36",
      "exp": "$\\frac{1}{d'} = \\frac{1}{9} - \\frac{1}{12} = \\frac{1}{36} \\Rightarrow d' = 36\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b10_sa05",
      "lessonId": "b10",
      "type": "sa",
      "lvl": "VD",
      "q": "Ở câu trên ($f = 12\\text{ cm}, d = 9\\text{ cm}, d' = 36\\text{ cm}$), ảnh ảo lớn gấp bao nhiêu lần vật?",
      "ans": "4",
      "exp": "$\\frac{h'}{h} = \\frac{d'}{d} = \\frac{36}{9} = 4$ lần.",
      "unit": "lần"
    },
    {
      "id": "b10_sa06",
      "lessonId": "b10",
      "type": "sa",
      "lvl": "VD",
      "q": "Dùng kính lúp tiêu cự $f = 10\\text{ cm}$ để thu được ảnh ảo lớn gấp $5$ lần vật. Phải đặt vật cách kính bao nhiêu cm?",
      "ans": "8",
      "exp": "$d' = 5d \\Rightarrow \\frac{1}{10} = \\frac{1}{d} - \\frac{1}{5d} = \\frac{4}{5d} \\Rightarrow d = 8\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b10_es01",
      "lessonId": "b10",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu cấu tạo, công dụng, công thức tính số bội giác của kính lúp và giải thích vì sao phải đặt vật trong khoảng tiêu cự khi dùng kính lúp.",
      "rubric": [
        {
          "step": "Cấu tạo & công dụng: TKHT có tiêu cự ngắn ($f < 25\\text{ cm}$), dùng quan sát các vật nhỏ.",
          "pts": 0.3
        },
        {
          "step": "Công thức số bội giác: $G = \\frac{25}{f\\text{ (cm)}}$ (tiêu cự càng nhỏ, $G$ càng lớn).",
          "pts": 0.35
        },
        {
          "step": "Đặt vật trong khoảng $d < f$ để kính tạo ra ảnh ảo, cùng chiều và lớn hơn vật giúp mắt nhìn rõ chi tiết.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b10_es02",
      "lessonId": "b10",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Dùng kính lúp có ghi $2,5\\times$ để quan sát một vật nhỏ cao $h = 3\\text{ mm}$ đặt vuông góc trục chính cách kính $d = 6\\text{ cm}$.<br/>a) Tính tiêu cự của kính lúp.<br/>b) Dùng tam giác đồng dạng tính khoảng cách từ ảnh đến kính ($d'$) và chiều cao ảnh ($h'$).",
      "rubric": [
        {
          "step": "a) Tiêu cự kính lúp: $f = \\frac{25}{2,5} = 10\\text{ cm}$.",
          "pts": 0.25
        },
        {
          "step": "b) Xét $\\Delta OAB \\sim \\Delta OA'B'$ và $\\Delta F'OI \\sim \\Delta F'A'B'$ suy ra $\\frac{1}{f} = \\frac{1}{d} - \\frac{1}{d'} \\Rightarrow \\frac{1}{d'} = \\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15} \\Rightarrow d' = 15\\text{ cm}$.",
          "pts": 0.45
        },
        {
          "step": "Chiều cao ảnh: $h' = h \\cdot \\frac{d'}{d} = 3 \\cdot \\frac{15}{6} = 7,5\\text{ mm}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b10_es03",
      "lessonId": "b10",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một vật sáng $AB$ cao $2\\text{ cm}$ đặt vuông góc trục chính trước một thấu kính hội tụ tiêu cự $f = 12\\text{ cm}$, cách kính $d = 18\\text{ cm}$.<br/>a) Nêu tính chất của ảnh và tính $d', h'$.<br/>b) Nếu giữ nguyên vật, dịch thấu kính lại gần vật thêm $10\\text{ cm}$ (tức $d_2 = 8\\text{ cm}$) thì ảnh mới có tính chất gì và cách kính bao nhiêu?",
      "rubric": [
        {
          "step": "a) Vì $f < d < 2f$ nên ảnh thật, ngược chiều, lớn hơn vật. $\\frac{1}{d'} = \\frac{1}{12} - \\frac{1}{18} = \\frac{1}{36} \\Rightarrow d' = 36\\text{ cm}$, $h' = 2 \\cdot \\frac{36}{18} = 4\\text{ cm}$.",
          "pts": 0.5
        },
        {
          "step": "b) Khi $d_2 = 8\\text{ cm} < f$: ảnh ảo, cùng chiều, lớn hơn vật. $\\frac{1}{d_2'} = \\frac{1}{8} - \\frac{1}{12} = \\frac{1}{24} \\Rightarrow d_2' = 24\\text{ cm}$.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b10_es04",
      "lessonId": "b10",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Đặt vật sáng $AB$ trước một thấu kính hội tụ có tiêu cự $f = 12\\text{ cm}$. Tìm <strong>hai vị trí</strong> đặt vật ($d_1$ và $d_2$) sao cho ảnh thu được đều có chiều cao <strong>lớn gấp 3 lần vật</strong>.",
      "rubric": [
        {
          "step": "Trường hợp 1 (Ảnh thật cao gấp 3 lần vật): $d_1' = 3d_1 \\Rightarrow \\frac{1}{12} = \\frac{1}{d_1} + \\frac{1}{3d_1} = \\frac{4}{3d_1} \\Rightarrow d_1 = 16\\text{ cm}$.",
          "pts": 0.5
        },
        {
          "step": "Trường hợp 2 (Ảnh ảo cao gấp 3 lần vật): $d_2' = 3d_2 \\Rightarrow \\frac{1}{12} = \\frac{1}{d_2} - \\frac{1}{3d_2} = \\frac{2}{3d_2} \\Rightarrow d_2 = 8\\text{ cm}$.",
          "pts": 0.5
        }
      ]
    }
  ],
  "b11": [
    {
      "id": "b11_mc01",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Biểu thức đúng của <strong>Định luật Ohm</strong> đối với một đoạn mạch chỉ có điện trở $R$ là gì?",
      "opts": [
        "$I = U \\cdot R$",
        "$I = \\frac{U}{R}$",
        "$I = \\frac{R}{U}$",
        "$U = \\frac{I}{R}$"
      ],
      "ans": 1,
      "exp": "Định luật Ohm: cường độ dòng điện tỉ lệ thuận với hiệu điện thế và tỉ lệ nghịch với điện trở: $I = \\frac{U}{R}$."
    },
    {
      "id": "b11_mc02",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hệ đơn vị SI, đơn vị đo <strong>điện trở</strong> là gì?",
      "opts": [
        "Ampe (A)",
        "Ôm ($\\Omega$)",
        "Vôn (V)",
        "Oát (W)"
      ],
      "ans": 1,
      "exp": "Đơn vị của điện trở là Ôm ($\\Omega$), với $1\\ \\Omega = 1\\text{ V/A}$; $1\\text{ k}\\Omega = 10^3\\ \\Omega$; $1\\text{ M}\\Omega = 10^6\\ \\Omega$."
    },
    {
      "id": "b11_mc03",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Đồ thị biểu diễn sự phụ thuộc của cường độ dòng điện $I$ vào hiệu điện thế $U$ đặt vào hai đầu một dây dẫn (ở nhiệt độ không đổi) có dạng là đường gì?",
      "opts": [
        "Một đường tròn tâm $O$",
        "Một đường thẳng song song với trục $U$",
        "Một đường thẳng đi qua gốc tọa độ $O$",
        "Một đường cong parabol"
      ],
      "ans": 2,
      "exp": "Vì $I$ tỉ lệ thuận với $U$ ($I = \\frac{1}{R}U$) nên đồ thị $I(U)$ là đường thẳng đi qua gốc tọa độ $O$.",
      "svg": "phy_ohm_graph"
    },
    {
      "id": "b11_mc04",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tính điện trở $R$ của một dây dẫn đồng chất hình trụ chiều dài $l$, tiết diện $S$ và điện trở suất $\\rho$ là gì?",
      "opts": [
        "$R = \\rho\\frac{S}{l}$",
        "$R = \\frac{l}{\\rho S}$",
        "$R = \\rho \\cdot l \\cdot S$",
        "$R = \\rho\\frac{l}{S}$"
      ],
      "ans": 3,
      "exp": "Điện trở dây dẫn tỉ lệ thuận với chiều dài $l$, tỉ lệ nghịch với tiết diện $S$ và phụ thuộc bản chất vật liệu $\\rho$: $R = \\rho\\frac{l}{S}$."
    },
    {
      "id": "b11_mc05",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Đơn vị chuẩn SI của <strong>điện trở suất $\\rho$</strong> là gì?",
      "opts": [
        "$\\Omega\\cdot\\text{m}$",
        "$\\Omega\\cdot\\text{m}^2$",
        "$\\text{V}\\cdot\\text{m}$",
        "$\\Omega/\\text{m}$"
      ],
      "ans": 0,
      "exp": "Từ $\\rho = \\frac{R \\cdot S}{l}$, đơn vị của điện trở suất là $\\frac{\\Omega \\cdot \\text{m}^2}{\\text{m}} = \\Omega\\cdot\\text{m}$."
    },
    {
      "id": "b11_mc06",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Giá trị quy đổi đúng của tiết diện $1\\text{ mm}^2$ sang đơn vị $\\text{m}^2$ là bao nhiêu?",
      "opts": [
        "$10^{-2}\\text{ m}^2$",
        "$10^{-6}\\text{ m}^2$",
        "$10^{-3}\\text{ m}^2$",
        "$10^{-4}\\text{ m}^2$"
      ],
      "ans": 1,
      "exp": "$1\\text{ mm} = 10^{-3}\\text{ m} \\Rightarrow 1\\text{ mm}^2 = (10^{-3}\\text{ m})^2 = 10^{-6}\\text{ m}^2$."
    },
    {
      "id": "b11_mc07",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong các kim loại phổ biến sau đây, kim loại nào dẫn điện tốt nhất (có điện trở suất $\\rho$ nhỏ nhất ở $20^\\circ\\text{C}$)?",
      "opts": [
        "Nhôm (Al)",
        "Sắt (Fe)",
        "Đồng (Cu)",
        "Bạc (Ag)"
      ],
      "ans": 3,
      "exp": "Bạc có $\\rho = 1,6\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$ nhỏ nhất, tiếp đến là Đồng ($1,7\\cdot 10^{-8}$) và Nhôm ($2,8\\cdot 10^{-8}$)."
    },
    {
      "id": "b11_mc08",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Biến trở</strong> mắc trong mạch điện dùng để làm gì?",
      "opts": [
        "Ngắt mạch tự động khi sét đánh",
        "Điều chỉnh cường độ dòng điện trong mạch",
        "Tạo ra hiệu điện thế xoay chiều",
        "Đo cường độ dòng điện chạy qua mạch"
      ],
      "ans": 1,
      "exp": "Biến trở cho phép thay đổi chiều dài phần dây dẫn có dòng điện chạy qua để điều chỉnh $R$, từ đó điều chỉnh $I$."
    },
    {
      "id": "b11_mc09",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "TH",
      "q": "Đặt hiệu điện thế $U = 12\\text{ V}$ vào hai đầu một điện trở $R = 24\\ \\Omega$. Cường độ dòng điện chạy qua điện trở bằng bao nhiêu?",
      "opts": [
        "$0,5\\text{ A}$",
        "$1,2\\text{ A}$",
        "$2\\text{ A}$",
        "$288\\text{ A}$"
      ],
      "ans": 0,
      "exp": "$I = \\frac{U}{R} = \\frac{12}{24} = 0,5\\text{ A}$."
    },
    {
      "id": "b11_mc10",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi hiệu điện thế đặt vào hai đầu một dây dẫn tăng từ $6\\text{ V}$ lên $18\\text{ V}$ (giữ nguyên nhiệt độ) thì cường độ dòng điện chạy qua dây dẫn thay đổi thế nào?",
      "opts": [
        "Tăng thêm $12\\text{ A}$",
        "Tăng gấp 3 lần",
        "Giảm đi 3 lần",
        "Không thay đổi"
      ],
      "ans": 1,
      "exp": "Vì $I$ tỉ lệ thuận với $U$, khi $U$ tăng $18/6 = 3$ lần thì $I$ cũng tăng gấp 3 lần."
    },
    {
      "id": "b11_mc11",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu tăng hiệu điện thế đặt vào hai đầu một điện trở xác định lên gấp 2 lần thì giá trị <strong>điện trở $R$</strong> của nó thay đổi thế nào?",
      "opts": [
        "Không thay đổi",
        "Tăng gấp 4 lần",
        "Giảm đi 2 lần",
        "Tăng gấp 2 lần"
      ],
      "ans": 0,
      "exp": "Bẫy bản chất: Điện trở $R$ chỉ phụ thuộc vào vật liệu, chiều dài, tiết diện (và nhiệt độ), KHÔNG phụ thuộc vào $U$ và $I$."
    },
    {
      "id": "b11_mc12",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "TH",
      "q": "Hai dây dẫn bằng đồng có cùng tiết diện; dây 1 dài $10\\text{ m}$, dây 2 dài $30\\text{ m}$. So sánh điện trở hai dây:",
      "opts": [
        "$R_1 = 3R_2$",
        "$R_2 = 9R_1$",
        "$R_1 = R_2$",
        "$R_2 = 3R_1$"
      ],
      "ans": 3,
      "exp": "Cùng vật liệu ($\\rho$) và tiết diện ($S$), điện trở tỉ lệ thuận với chiều dài $l$ nên $\\frac{R_2}{R_1} = \\frac{l_2}{l_1} = 3$."
    },
    {
      "id": "b11_mc13",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "TH",
      "q": "Hai dây dẫn cùng chất liệu và cùng chiều dài; dây 1 có tiết diện $S_1 = 1\\text{ mm}^2$, dây 2 có tiết diện $S_2 = 2\\text{ mm}^2$. So sánh điện trở hai dây:",
      "opts": [
        "$R_1 = 2R_2$",
        "$R_2 = 2R_1$",
        "$R_1 = R_2$",
        "$R_1 = 4R_2$"
      ],
      "ans": 0,
      "exp": "Điện trở tỉ lệ nghịch với tiết diện $S$: $\\frac{R_1}{R_2} = \\frac{S_2}{S_1} = 2 \\Rightarrow R_1 = 2R_2$."
    },
    {
      "id": "b11_mc14",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "VD",
      "q": "Một dây dẫn bằng đồng ($\\rho = 1,7\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$) dài $l = 100\\text{ m}$, có tiết diện $S = 0,5\\text{ mm}^2$. Điện trở của dây dẫn này bằng bao nhiêu?",
      "opts": [
        "$0,34\\ \\Omega$",
        "$0,85\\ \\Omega$",
        "$3,4\\cdot 10^{-6}\\ \\Omega$",
        "$3,4\\ \\Omega$"
      ],
      "ans": 3,
      "exp": "Đổi $S = 0,5\\text{ mm}^2 = 0,5\\cdot 10^{-6}\\text{ m}^2$. $R = 1,7\\cdot 10^{-8} \\cdot \\frac{100}{0,5\\cdot 10^{-6}} = 3,4\\ \\Omega$."
    },
    {
      "id": "b11_mc15",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "VD",
      "q": "Một sợi dây nicrôm ($\\rho = 1,1\\cdot 10^{-6}\\ \\Omega\\cdot\\text{m}$) có tiết diện $S = 0,2\\text{ mm}^2$ dùng làm dây nung có điện trở $R = 22\\ \\Omega$. Chiều dài $l$ của sợi dây là bao nhiêu?",
      "opts": [
        "$40\\text{ m}$",
        "$0,4\\text{ m}$",
        "$4\\text{ m}$",
        "$2\\text{ m}$"
      ],
      "ans": 2,
      "exp": "$S = 0,2\\cdot 10^{-6}\\text{ m}^2$. $l = \\frac{R \\cdot S}{\\rho} = \\frac{22 \\cdot 0,2\\cdot 10^{-6}}{1,1\\cdot 10^{-6}} = 4\\text{ m}$."
    },
    {
      "id": "b11_mc16",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "VD",
      "q": "Một dây dẫn kim loại đồng chất có điện trở $R = 16\\ \\Omega$. Nếu gập đôi dây dẫn này lại thành một dây mới dài bằng một nửa và tiết diện tăng gấp đôi thì điện trở của dây mới bằng bao nhiêu?",
      "opts": [
        "$32\\ \\Omega$",
        "$8\\ \\Omega$",
        "$4\\ \\Omega$",
        "$2\\ \\Omega$"
      ],
      "ans": 2,
      "exp": "Chiều dài giảm 2 lần ($l' = l/2$) và tiết diện tăng 2 lần ($S' = 2S$) $\\Rightarrow R' = \\rho\\frac{l/2}{2S} = \\frac{R}{4} = \\frac{16}{4} = 4\\ \\Omega$."
    },
    {
      "id": "b11_mc17",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong mạch điện thí nghiệm kiểm chứng Định luật Ohm, vôn kế và ampe kế lần lượt được mắc như thế nào với điện trở cần đo?",
      "opts": [
        "Cả hai đều mắc song song",
        "Cả hai đều mắc nối tiếp",
        "Vôn kế mắc song song, Ampe kế mắc nối tiếp",
        "Vôn kế mắc nối tiếp, Ampe kế mắc song song"
      ],
      "ans": 2,
      "exp": "Ampe kế luôn mắc nối tiếp để đo dòng qua vật dẫn; vôn kế luôn mắc song song hai đầu vật dẫn."
    },
    {
      "id": "b11_mc18",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "NB",
      "q": "Vật liệu nào sau đây có <strong>điện trở suất rất lớn</strong> nên thường được dùng làm dây đốt nóng trong bàn là, bếp điện?",
      "opts": [
        "Đồng (Cu)",
        "Hợp kim Nicrôm",
        "Bạc (Ag)",
        "Nhôm (Al)"
      ],
      "ans": 1,
      "exp": "Nicrôm có điện trở suất lớn hơn đồng khoảng 65 lần và chịu nhiệt tốt nên làm dây đốt nóng rất hiệu quả."
    },
    {
      "id": "b11_mc19",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "TH",
      "q": "Một dây dẫn khi đặt hiệu điện thế $U = 9\\text{ V}$ thì có dòng điện $I = 0,45\\text{ A}$ chạy qua. Điện trở của dây dẫn này bằng bao nhiêu?",
      "opts": [
        "$0,05\\ \\Omega$",
        "$20\\ \\Omega$",
        "$45\\ \\Omega$",
        "$4,05\\ \\Omega$"
      ],
      "ans": 1,
      "exp": "$R = \\frac{U}{I} = \\frac{9}{0,45} = 20\\ \\Omega$."
    },
    {
      "id": "b11_mc20",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu cắt bỏ một nửa chiều dài của một sợi dây dẫn đồng chất (giữ nguyên tiết diện) thì điện trở của nửa sợi dây còn lại thay đổi thế nào?",
      "opts": [
        "Giảm đi 4 lần",
        "Không thay đổi",
        "Giảm đi một nửa",
        "Tăng gấp đôi"
      ],
      "ans": 2,
      "exp": "Vì $R = \\rho l/S$ tỉ lệ thuận với chiều dài $l$, khi $l$ giảm 2 lần thì $R$ giảm 2 lần."
    },
    {
      "id": "b11_mc21",
      "lessonId": "b11",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong thực tế, khi kéo dây điện dẫn nguồn từ cột điện vào nhà có chiều dài khá lớn, thợ điện phải chọn dây lõi đồng có tiết diện lớn hơn thay vì dây quá mảnh vì lí do nào?",
      "opts": [
        "Ngăn dòng điện xoay chiều đổi chiều trong dây dẫn",
        "Giảm điện trở dây, hạn chế sụt áp và tỏa nhiệt",
        "Tăng hiệu điện thế nguồn từ $220\\text{ V}$ lên $440\\text{ V}$",
        "Tăng điện trở suất của đồng lên mức lớn nhất"
      ],
      "ans": 1,
      "exp": "Theo $R = \\rho\\frac{l}{S}$, dây dài có $l$ lớn nên cần tăng tiết diện $S$ để giữ điện trở $R$ nhỏ, tránh nóng chảy và hao phí điện."
    },
    {
      "id": "b11_tf01",
      "lessonId": "b11",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát đồ thị biểu diễn sự phụ thuộc $I(U)$ của hai điện trở $R_1$ và $R_2$ trong hình vẽ:",
      "stmts": [
        {
          "t": "Cả hai đường biểu diễn đều là đường thẳng đi qua gốc tọa độ $O$.",
          "a": true
        },
        {
          "t": "Đường đồ thị càng nằm gần trục $U$ (độ dốc càng nhỏ) thì điện trở càng nhỏ.",
          "a": false
        },
        {
          "t": "Công thức tính điện trở dây dẫn là $R = \\rho\\frac{l}{S}$ với $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$.",
          "a": true
        },
        {
          "t": "Tại cùng một hiệu điện thế $U$, cường độ dòng điện qua $R_1$ lớn hơn qua $R_2$ nên $R_1 < R_2$.",
          "a": true
        }
      ],
      "exp": "Đường đồ thị gần trục $U$ có $I$ nhỏ ứng với cùng $U$ nên điện trở $R = U/I$ CÀNG LỚN.",
      "svg": "phy_ohm_graph"
    },
    {
      "id": "b11_tf02",
      "lessonId": "b11",
      "type": "tf",
      "lvl": "TH",
      "q": "Đặt hiệu điện thế thay đổi vào hai đầu một điện trở $R$: khi $U_1 = 6\\text{ V}$ đo được $I_1 = 0,3\\text{ A}$:",
      "stmts": [
        {
          "t": "Muốn cường độ dòng điện qua $R$ bằng $0,5\\text{ A}$ thì cần đặt hiệu điện thế $10\\text{ V}$.",
          "a": true
        },
        {
          "t": "Khi tăng hiệu điện thế lên $U_2 = 15\\text{ V}$ thì cường độ dòng điện là $I_2 = 0,75\\text{ A}$.",
          "a": true
        },
        {
          "t": "Khi $U_2 = 15\\text{ V}$, điện trở $R$ cũng tăng lên thành $50\\ \\Omega$.",
          "a": false
        },
        {
          "t": "Giá trị điện trở là $R = 20\\ \\Omega$.",
          "a": true
        }
      ],
      "exp": "$R = 6/0,3 = 20\\ \\Omega$ không đổi khi thay đổi $U$; $I_2 = 15/20 = 0,75\\text{ A}$; $U_3 = 0,5\\cdot 20 = 10\\text{ V}$."
    },
    {
      "id": "b11_tf03",
      "lessonId": "b11",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh hai loại vật liệu làm dây dẫn điện phổ biến là Đồng ($\\rho_{\\text{Cu}} = 1,7\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$) và Nhôm ($\\rho_{\\text{Al}} = 2,8\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$):",
      "stmts": [
        {
          "t": "Bạc dẫn điện tốt hơn đồng nhưng không dùng làm dây điện đại trà vì giá thành quá đắt.",
          "a": true
        },
        {
          "t": "Đường dây tải điện cao áp thường dùng lõi nhôm vì nhôm nhẹ hơn và rẻ hơn đồng.",
          "a": true
        },
        {
          "t": "Cùng chiều dài và tiết diện, dây đồng có điện trở nhỏ hơn dây nhôm (dẫn điện tốt hơn).",
          "a": true
        },
        {
          "t": "Dây đốt nóng trong ấm siêu tốc, bàn là nên dùng đồng vì điện trở suất của đồng rất nhỏ.",
          "a": false
        }
      ],
      "exp": "Dây đốt nóng cần điện trở lớn nên dùng hợp kim điện trở suất cao như nicrôm, constantan (không dùng đồng)."
    },
    {
      "id": "b11_tf04",
      "lessonId": "b11",
      "type": "tf",
      "lvl": "VD",
      "q": "Một cuộn dây nhôm ($\\rho = 2,8\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$) dài $l = 200\\text{ m}$, tiết diện $S = 1,4\\text{ mm}^2$ được mắc vào hiệu điện thế $U = 8\\text{ V}$:",
      "stmts": [
        {
          "t": "Nếu cắt bỏ một nửa chiều dài cuộn dây và vẫn mắc vào $8\\text{ V}$ thì dòng điện giảm còn $1\\text{ A}$.",
          "a": false
        },
        {
          "t": "Tiết diện của dây đổi sang mét vuông là $1,4\\cdot 10^{-6}\\text{ m}^2$.",
          "a": true
        },
        {
          "t": "Điện trở của cuộn dây nhôm bằng $4\\ \\Omega$.",
          "a": true
        },
        {
          "t": "Cường độ dòng điện chạy qua cuộn dây bằng $2\\text{ A}$.",
          "a": true
        }
      ],
      "exp": "$R = 2,8\\cdot 10^{-8} \\cdot \\frac{200}{1,4\\cdot 10^{-6}} = 4\\ \\Omega \\Rightarrow I = 8/4 = 2\\text{ A}$. Cắt nửa chiều dài thì $R$ giảm còn $2\\ \\Omega \\Rightarrow I$ tăng lên $4\\text{ A}$."
    },
    {
      "id": "b11_sa01",
      "lessonId": "b11",
      "type": "sa",
      "lvl": "NB",
      "q": "Đặt hiệu điện thế $U = 9\\text{ V}$ vào hai đầu điện trở $R = 15\\ \\Omega$. Tính cường độ dòng điện chạy qua điện trở (theo A).",
      "ans": "0,6",
      "exp": "$I = \\frac{U}{R} = \\frac{9}{15} = 0,6\\text{ A}$.",
      "unit": "A"
    },
    {
      "id": "b11_sa02",
      "lessonId": "b11",
      "type": "sa",
      "lvl": "NB",
      "q": "Khi có dòng điện $I = 0,25\\text{ A}$ chạy qua một điện trở $R = 40\\ \\Omega$, hiệu điện thế giữa hai đầu điện trở bằng bao nhiêu Vôn?",
      "ans": "10",
      "exp": "$U = I \\cdot R = 0,25 \\cdot 40 = 10\\text{ V}$.",
      "unit": "V"
    },
    {
      "id": "b11_sa03",
      "lessonId": "b11",
      "type": "sa",
      "lvl": "TH",
      "q": "Một dây đồng ($\\rho = 1,7\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$) dài $l = 50\\text{ m}$, tiết diện $S = 1\\text{ mm}^2$. Tính điện trở của dây (theo $\\Omega$).",
      "ans": "0,85",
      "exp": "$R = 1,7\\cdot 10^{-8} \\cdot \\frac{50}{1\\cdot 10^{-6}} = 0,85\\ \\Omega$.",
      "unit": "Ω"
    },
    {
      "id": "b11_sa04",
      "lessonId": "b11",
      "type": "sa",
      "lvl": "TH",
      "q": "Một điện trở $R$ khi mắc vào $U_1 = 12\\text{ V}$ có dòng $I_1 = 0,4\\text{ A}$. Muốn dòng điện qua nó tăng lên $I_2 = 1\\text{ A}$ thì phải đặt hiệu điện thế $U_2$ bằng bao nhiêu Vôn?",
      "ans": "30",
      "exp": "$R = 12/0,4 = 30\\ \\Omega \\Rightarrow U_2 = 1 \\cdot 30 = 30\\text{ V}$.",
      "unit": "V"
    },
    {
      "id": "b11_sa05",
      "lessonId": "b11",
      "type": "sa",
      "lvl": "VD",
      "q": "Một sợi dây constantan ($\\rho = 0,5\\cdot 10^{-6}\\ \\Omega\\cdot\\text{m}$) dài $l = 12\\text{ m}$ có điện trở $R = 30\\ \\Omega$. Tính tiết diện $S$ của dây theo đơn vị $\\text{mm}^2$.",
      "ans": "0,2",
      "exp": "$S = \\frac{\\rho l}{R} = \\frac{0,5\\cdot 10^{-6} \\cdot 12}{30} = 0,2\\cdot 10^{-6}\\text{ m}^2 = 0,2\\text{ mm}^2$.",
      "unit": "mm²"
    },
    {
      "id": "b11_sa06",
      "lessonId": "b11",
      "type": "sa",
      "lvl": "VD",
      "q": "Một điện trở 4 vòng màu có các vạch lần lượt là: <strong>Đỏ – Tím – Cam – Nhũ vàng</strong> (Đỏ=2, Tím=7, Cam=$\\times 10^3$). Giá trị danh định của điện trở này bằng bao nhiêu $\\text{k}\\Omega$?",
      "ans": "27",
      "exp": "$R = 27 \\times 10^3\\ \\Omega = 27\\text{ k}\\Omega$.",
      "unit": "kΩ"
    },
    {
      "id": "b11_es01",
      "lessonId": "b11",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phát biểu Định luật Ohm, viết công thức tính điện trở dây dẫn theo kích thước & vật liệu và nêu ý nghĩa vật lí của điện trở suất $\\rho$.",
      "rubric": [
        {
          "step": "Định luật Ohm: Cường độ dòng điện qua dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của dây: $I = \\frac{U}{R}$.",
          "pts": 0.35
        },
        {
          "step": "Công thức điện trở dây dẫn: $R = \\rho\\frac{l}{S}$ ($l$: m, $S$: $\\text{m}^2$, $\\rho$: $\\Omega\\cdot\\text{m}$).",
          "pts": 0.35
        },
        {
          "step": "Ý nghĩa $\\rho$: Đặc trưng cho khả năng cản trở dòng điện của vật liệu (trị số bằng điện trở dây dài $1\\text{ m}$, tiết diện $1\\text{ m}^2$); $\\rho$ càng nhỏ vật liệu dẫn điện càng tốt.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b11_es02",
      "lessonId": "b11",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Một cuộn dây dẫn bằng đồng ($\\rho = 1,7\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$) dài $l = 200\\text{ m}$ có tiết diện $S = 0,85\\text{ mm}^2$.<br/>a) Tính điện trở của cuộn dây.<br/>b) Mắc cuộn dây vào nguồn điện có hiệu điện thế $U = 12\\text{ V}$, tính cường độ dòng điện chạy qua cuộn dây.",
      "rubric": [
        {
          "step": "Đổi $S = 0,85\\text{ mm}^2 = 0,85\\cdot 10^{-6}\\text{ m}^2$.",
          "pts": 0.2
        },
        {
          "step": "a) Điện trở cuộn dây: $R = 1,7\\cdot 10^{-8} \\cdot \\frac{200}{0,85\\cdot 10^{-6}} = 4\\ \\Omega$.",
          "pts": 0.45
        },
        {
          "step": "b) Cường độ dòng điện: $I = \\frac{U}{R} = \\frac{12}{4} = 3\\text{ A}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b11_es03",
      "lessonId": "b11",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một biến trở con chạy được quấn bằng dây hợp kim nicrôm ($\\rho = 1,1\\cdot 10^{-6}\\ \\Omega\\cdot\\text{m}$) có điện trở lớn nhất $R_{\\max} = 44\\ \\Omega$. Biết đường kính tiết diện tròn của sợi dây là $d = 0,4\\text{ mm}$ (lấy $\\pi \\approx 3,14$). Tính chiều dài tổng cộng của sợi dây nicrôm dùng để quấn biến trở (làm tròn 2 chữ số thập phân).",
      "rubric": [
        {
          "step": "Tính tiết diện tròn dây: $r = 0,2\\text{ mm} = 2\\cdot 10^{-4}\\text{ m} \\Rightarrow S = \\pi r^2 = 3,14 \\cdot (2\\cdot 10^{-4})^2 = 1,256\\cdot 10^{-7}\\text{ m}^2$.",
          "pts": 0.45
        },
        {
          "step": "Chiều dài sợi dây: $l = \\frac{R_{\\max} \\cdot S}{\\rho} = \\frac{44 \\cdot 1,256\\cdot 10^{-7}}{1,1\\cdot 10^{-6}} = 40 \\cdot 0,1256 = 5,024\\text{ m} \\approx 5,02\\text{ m}$.",
          "pts": 0.55
        }
      ]
    },
    {
      "id": "b11_es04",
      "lessonId": "b11",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Hai dây dẫn bằng đồng có cùng khối lượng (nên cùng thể tích $V = l \\cdot S$). Dây 1 có tiết diện $S_1 = 2\\text{ mm}^2$ và điện trở $R_1 = 3\\ \\Omega$. Dây 2 có tiết diện $S_2 = 1\\text{ mm}^2$. Tính điện trở $R_2$ của dây 2.",
      "rubric": [
        {
          "step": "Vì hai dây cùng thể tích nên $l_1 S_1 = l_2 S_2 \\Rightarrow \\frac{l_2}{l_1} = \\frac{S_1}{S_2} = \\frac{2}{1} = 2$ (dây 2 dài gấp đôi dây 1).",
          "pts": 0.4
        },
        {
          "step": "Lập tỉ số điện trở: $\\frac{R_2}{R_1} = \\frac{l_2}{l_1} \\cdot \\frac{S_1}{S_2} = 2 \\cdot 2 = 4$.",
          "pts": 0.35
        },
        {
          "step": "Suy ra $R_2 = 4R_1 = 4 \\cdot 3 = 12\\ \\Omega$.",
          "pts": 0.25
        }
      ]
    }
  ],
  "b12": [
    {
      "id": "b12_mc01",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong đoạn mạch gồm hai điện trở $R_1$ và $R_2$ mắc <strong>nối tiếp</strong>, hệ thức nào sau đây về cường độ dòng điện là đúng?",
      "opts": [
        "$I = I_1 = I_2$",
        "$I = I_1 - I_2$",
        "$I = I_1 + I_2$",
        "$\\frac{1}{I} = \\frac{1}{I_1} + \\frac{1}{I_2}$"
      ],
      "ans": 0,
      "exp": "Trong đoạn mạch nối tiếp, cường độ dòng điện có giá trị như nhau tại mọi điểm: $I = I_1 = I_2$.",
      "svg": "phy_circuit_series"
    },
    {
      "id": "b12_mc02",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tính điện trở tương đương $R_{tđ}$ của đoạn mạch gồm hai điện trở $R_1, R_2$ mắc <strong>nối tiếp</strong> là gì?",
      "opts": [
        "$R_{tđ} = R_1 - R_2$",
        "$R_{tđ} = R_1 + R_2$",
        "$\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2}$",
        "$R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2}$"
      ],
      "ans": 1,
      "exp": "Mạch nối tiếp có $R_{tđ} = R_1 + R_2$ (lớn hơn từng điện trở thành phần)."
    },
    {
      "id": "b12_mc03",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong đoạn mạch gồm hai điện trở $R_1$ và $R_2$ mắc <strong>song song</strong>, hệ thức nào sau đây về hiệu điện thế là đúng?",
      "opts": [
        "$U = U_1 + U_2$",
        "$U = U_1 = U_2$",
        "$U = U_1 - U_2$",
        "$U = \\frac{U_1 U_2}{U_1 + U_2}$"
      ],
      "ans": 1,
      "exp": "Trong đoạn mạch song song, hiệu điện thế giữa hai đầu mỗi nhánh đều bằng nhau và bằng hiệu điện thế mạch chính: $U = U_1 = U_2$.",
      "svg": "phy_circuit_parallel"
    },
    {
      "id": "b12_mc04",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong đoạn mạch gồm hai điện trở $R_1$ và $R_2$ mắc <strong>song song</strong>, hệ thức đúng về cường độ dòng điện là gì?",
      "opts": [
        "$I = I_1 + I_2$",
        "$I = I_1 \\cdot I_2$",
        "$I = I_1 = I_2$",
        "$I = |I_1 - I_2|$"
      ],
      "ans": 0,
      "exp": "Cường độ dòng điện mạch chính bằng tổng cường độ dòng điện các mạch rẽ: $I = I_1 + I_2$."
    },
    {
      "id": "b12_mc05",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức đúng để tính điện trở tương đương $R_{tđ}$ của hai điện trở $R_1$ và $R_2$ mắc <strong>song song</strong> là gì?",
      "opts": [
        "$\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2}$",
        "$R_{tđ} = R_1 + R_2$",
        "$R_{tđ} = \\frac{R_1 + R_2}{R_1 R_2}$",
        "$R_{tđ} = \\frac{1}{R_1} + \\frac{1}{R_2}$"
      ],
      "ans": 0,
      "exp": "Với mạch song song: $\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\iff R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2}$."
    },
    {
      "id": "b12_mc06",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Các thiết bị điện trong gia đình (đèn, quạt, tivi, tủ lạnh) thường được mắc vào mạng điện $220\\text{ V}$ theo kiểu nào?",
      "opts": [
        "Mắc nối tiếp theo từng tầng",
        "Mắc nối tiếp tất cả với nhau",
        "Mắc song song với nhau",
        "Mắc tùy ý không cần quy tắc"
      ],
      "ans": 2,
      "exp": "Mắc song song để mọi thiết bị cùng nhận đúng hiệu điện thế $220\\text{ V}$ và hoạt động độc lập (tắt/hỏng 1 thiết bị không ảnh hưởng thiết bị khác)."
    },
    {
      "id": "b12_mc07",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Cầu chì, aptomat và công tắc điều khiển đèn trong gia đình luôn được mắc như thế nào với bóng đèn?",
      "opts": [
        "Mắc bên ngoài công tơ điện",
        "Mắc nối tiếp với bóng đèn",
        "Mắc song song với bóng đèn",
        "Không nối với dây dẫn của đèn"
      ],
      "ans": 1,
      "exp": "Mắc nối tiếp để khi ngắt công tắc hoặc đứt cầu chì thì mạch hở, dòng điện qua đèn ngừng hẳn."
    },
    {
      "id": "b12_mc08",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi mắc thêm một điện trở mới <strong>song song</strong> vào đoạn mạch sẵn có thì điện trở tương đương của toàn mạch thay đổi như thế nào?",
      "opts": [
        "Tăng lên",
        "Bằng tổng các điện trở",
        "Không thay đổi",
        "Giảm đi"
      ],
      "ans": 3,
      "exp": "Mắc song song làm tăng tiết diện dẫn điện tương đương nên $R_{tđ}$ luôn giảm và nhỏ hơn điện trở nhỏ nhất trong mạch."
    },
    {
      "id": "b12_mc09",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho hai điện trở $R_1 = 6\\ \\Omega$ và $R_2 = 12\\ \\Omega$ mắc <strong>nối tiếp</strong>. Điện trở tương đương của đoạn mạch bằng bao nhiêu?",
      "opts": [
        "$18\\ \\Omega$",
        "$6\\ \\Omega$",
        "$72\\ \\Omega$",
        "$4\\ \\Omega$"
      ],
      "ans": 0,
      "exp": "$R_{tđ} = R_1 + R_2 = 6 + 12 = 18\\ \\Omega$."
    },
    {
      "id": "b12_mc10",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho hai điện trở $R_1 = 6\\ \\Omega$ và $R_2 = 12\\ \\Omega$ mắc <strong>song song</strong>. Điện trở tương đương của đoạn mạch bằng bao nhiêu?",
      "opts": [
        "$0,25\\ \\Omega$",
        "$18\\ \\Omega$",
        "$9\\ \\Omega$",
        "$4\\ \\Omega$"
      ],
      "ans": 3,
      "exp": "$R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{6 \\cdot 12}{6 + 12} = \\frac{72}{18} = 4\\ \\Omega$."
    },
    {
      "id": "b12_mc11",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "TH",
      "q": "Mắc nối tiếp $R_1 = 10\\ \\Omega$ và $R_2 = 20\\ \\Omega$ vào nguồn $U = 15\\text{ V}$. Hiệu điện thế $U_1$ giữa hai đầu điện trở $R_1$ bằng bao nhiêu?",
      "opts": [
        "$10\\text{ V}$",
        "$15\\text{ V}$",
        "$5\\text{ V}$",
        "$7,5\\text{ V}$"
      ],
      "ans": 2,
      "exp": "$R_{tđ} = 30\\ \\Omega \\Rightarrow I = \\frac{15}{30} = 0,5\\text{ A} \\Rightarrow U_1 = I \\cdot R_1 = 0,5 \\cdot 10 = 5\\text{ V}$."
    },
    {
      "id": "b12_mc12",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "TH",
      "q": "Mắc song song $R_1 = 10\\ \\Omega$ và $R_2 = 15\\ \\Omega$ vào nguồn $U = 12\\text{ V}$. Cường độ dòng điện chạy trong mạch chính bằng bao nhiêu?",
      "opts": [
        "$0,48\\text{ A}$",
        "$2\\text{ A}$",
        "$1,2\\text{ A}$",
        "$0,8\\text{ A}$"
      ],
      "ans": 1,
      "exp": "$I_1 = 12/10 = 1,2\\text{ A}$; $I_2 = 12/15 = 0,8\\text{ A} \\Rightarrow I = I_1 + I_2 = 2\\text{ A}$."
    },
    {
      "id": "b12_mc13",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "TH",
      "q": "Có 3 điện trở giống hệt nhau, mỗi chiếc $R = 15\\ \\Omega$, mắc <strong>song song</strong> với nhau. Điện trở tương đương của đoạn mạch bằng bao nhiêu?",
      "opts": [
        "$7,5\\ \\Omega$",
        "$45\\ \\Omega$",
        "$5\\ \\Omega$",
        "$3\\ \\Omega$"
      ],
      "ans": 2,
      "exp": "Với $n$ điện trở giống nhau mắc song song: $R_{tđ} = \\frac{R}{n} = \\frac{15}{3} = 5\\ \\Omega$."
    },
    {
      "id": "b12_mc14",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho đoạn mạch hỗn hợp gồm $R_1 = 4\\ \\Omega$ mắc nối tiếp với cụm ($R_2 = 6\\ \\Omega$ song song $R_3 = 12\\ \\Omega$). Điện trở tương đương của cả đoạn mạch bằng bao nhiêu?",
      "opts": [
        "$10\\ \\Omega$",
        "$8\\ \\Omega$",
        "$6\\ \\Omega$",
        "$22\\ \\Omega$"
      ],
      "ans": 1,
      "exp": "$R_{23} = \\frac{6 \\cdot 12}{6 + 12} = 4\\ \\Omega \\Rightarrow R_{tđ} = R_1 + R_{23} = 4 + 4 = 8\\ \\Omega$."
    },
    {
      "id": "b12_mc15",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "VD",
      "q": "Một đoạn mạch gồm $R_1 = 8\\ \\Omega$ mắc nối tiếp với điện trở $R_2$ chưa biết vào hiệu điện thế $U = 24\\text{ V}$. Biết cường độ dòng điện qua mạch là $I = 1,2\\text{ A}$. Giá trị $R_2$ bằng bao nhiêu?",
      "opts": [
        "$12\\ \\Omega$",
        "$10\\ \\Omega$",
        "$28\\ \\Omega$",
        "$20\\ \\Omega$"
      ],
      "ans": 0,
      "exp": "$R_{tđ} = \\frac{U}{I} = \\frac{24}{1,2} = 20\\ \\Omega \\Rightarrow R_2 = R_{tđ} - R_1 = 20 - 8 = 12\\ \\Omega$."
    },
    {
      "id": "b12_mc16",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "VD",
      "q": "Hai bóng đèn giống nhau có ghi $6\\text{ V}$ được mắc <strong>nối tiếp</strong> vào nguồn $12\\text{ V}$ thì cả hai sáng bình thường. Nếu 1 bóng đèn bị đứt dây tóc thì bóng đèn còn lại sẽ như thế nào?",
      "opts": [
        "Sáng mạnh hơn gấp đôi",
        "Tắt hẳn vì mạch bị hở",
        "Sáng yếu đi một nửa",
        "Vẫn sáng bình thường"
      ],
      "ans": 1,
      "exp": "Trong mạch nối tiếp, khi một bóng đèn bị đứt dây tóc thì dòng điện trong cả mạch bị ngắt nên bóng còn lại tắt hẳn."
    },
    {
      "id": "b12_mc17",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong đoạn mạch gồm hai điện trở $R_1$ và $R_2$ mắc <strong>nối tiếp</strong>, tỉ số hiệu điện thế $\\frac{U_1}{U_2}$ giữa hai đầu mỗi điện trở thỏa mãn hệ thức nào?",
      "opts": [
        "$\\frac{U_1}{U_2} = \\frac{R_2}{R_1}$",
        "$\\frac{U_1}{U_2} = \\frac{R_1}{R_2}$",
        "$U_1 \\cdot U_2 = R_1 \\cdot R_2$",
        "$U_1 = U_2$ với mọi $R_1, R_2$"
      ],
      "ans": 1,
      "exp": "Do $I_1 = I_2 = I$ nên $U_1 = IR_1, U_2 = IR_2 \\Rightarrow \\frac{U_1}{U_2} = \\frac{R_1}{R_2}$."
    },
    {
      "id": "b12_mc18",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong đoạn mạch gồm hai điện trở $R_1$ và $R_2$ mắc <strong>song song</strong>, tỉ số cường độ dòng điện $\\frac{I_1}{I_2}$ chạy qua hai nhánh thỏa mãn hệ thức nào?",
      "opts": [
        "$I_1 = I_2$ với mọi $R_1, R_2$",
        "$\\frac{I_1}{I_2} = \\frac{R_1}{R_2}$",
        "$I_1 + I_2 = R_1 + R_2$",
        "$\\frac{I_1}{I_2} = \\frac{R_2}{R_1}$"
      ],
      "ans": 3,
      "exp": "Do $U_1 = U_2 = U$ nên $I_1 R_1 = I_2 R_2 \\Rightarrow \\frac{I_1}{I_2} = \\frac{R_2}{R_1}$."
    },
    {
      "id": "b12_mc19",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "TH",
      "q": "Trên một dây đèn trang trí cây thông Noel gồm nhiều bóng nhỏ mắc nối tiếp, nếu một bóng bị cháy đứt dây tóc thì hiện tượng nào xảy ra?",
      "opts": [
        "Điện trở tương đương của dây đèn giảm về bằng không",
        "Các bóng còn lại sáng mạnh hơn gấp đôi bình thường",
        "Toàn bộ các bóng còn lại trên dây đều tắt hẳn",
        "Chỉ riêng bóng bị cháy tắt, các bóng khác vẫn sáng"
      ],
      "ans": 2,
      "exp": "Mạch nối tiếp chỉ có một đường dẫn dòng điện duy nhất nên một bóng đứt sẽ làm hở cả mạch."
    },
    {
      "id": "b12_mc20",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong gia đình, khi bật đồng thời thêm nhiều thiết bị điện (quạt, tivi, nồi cơm) vào mạng điện song song $220\\text{ V}$, đại lượng nào sau đây của mạch chính sẽ <strong>giảm đi</strong>?",
      "opts": [
        "Số đếm hiển thị tăng thêm trên công tơ điện",
        "Tổng công suất điện tiêu thụ của cả gia đình",
        "Điện trở tương đương của toàn mạch điện gia đình",
        "Cường độ dòng điện tổng chạy qua dây dẫn chính"
      ],
      "ans": 2,
      "exp": "Mắc song song thêm nhánh làm điện trở tương đương $R_{tđ}$ giảm, dẫn đến cường độ dòng điện tổng và tổng công suất đều tăng."
    },
    {
      "id": "b12_mc21",
      "lessonId": "b12",
      "type": "mc",
      "lvl": "VD",
      "q": "Mắc song song hai điện trở $R_1 = 10\\ \\Omega$ và $R_2$ chưa biết vào hiệu điện thế $U = 12\\text{ V}$, đo được cường độ dòng điện mạch chính là $I = 1,8\\text{ A}$. Giá trị của $R_2$ bằng bao nhiêu?",
      "opts": [
        "$10\\ \\Omega$",
        "$6\\ \\Omega$",
        "$20\\ \\Omega$",
        "$15\\ \\Omega$"
      ],
      "ans": 2,
      "exp": "$I_1 = 12/10 = 1,2\\text{ A} \\Rightarrow I_2 = 1,8 - 1,2 = 0,6\\text{ A} \\Rightarrow R_2 = 12/0,6 = 20\\ \\Omega$."
    },
    {
      "id": "b12_tf01",
      "lessonId": "b12",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ đoạn mạch nối tiếp gồm $R_1 = 10\\ \\Omega$ và $R_2 = 20\\ \\Omega$ mắc vào nguồn $U = 18\\text{ V}$:",
      "stmts": [
        {
          "t": "Hiệu điện thế hai đầu $R_1$ lớn hơn hiệu điện thế hai đầu $R_2$.",
          "a": false
        },
        {
          "t": "Điện trở tương đương của đoạn mạch là $30\\ \\Omega$.",
          "a": true
        },
        {
          "t": "Số chỉ của Ampe kế trong mạch chính là $0,6\\text{ A}$.",
          "a": true
        },
        {
          "t": "Số chỉ vôn kế $V_1$ là $6\\text{ V}$ và vôn kế $V_2$ là $12\\text{ V}$.",
          "a": true
        }
      ],
      "exp": "Trong mạch nối tiếp, $U$ tỉ lệ thuận với $R$ ($U_1 = 6\\text{ V} < U_2 = 12\\text{ V}$).",
      "svg": "phy_circuit_series"
    },
    {
      "id": "b12_tf02",
      "lessonId": "b12",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát sơ đồ đoạn mạch song song gồm $R_1 = 12\\ \\Omega$ và $R_2 = 24\\ \\Omega$ mắc vào nguồn $U = 12\\text{ V}$:",
      "stmts": [
        {
          "t": "Điện trở nào có giá trị lớn hơn thì dòng điện chạy qua nhánh đó lớn hơn.",
          "a": false
        },
        {
          "t": "Cường độ dòng điện qua $R_1$ là $1\\text{ A}$, qua $R_2$ là $0,5\\text{ A}$ và mạch chính là $1,5\\text{ A}$.",
          "a": true
        },
        {
          "t": "Điện trở tương đương của đoạn mạch bằng $8\\ \\Omega$.",
          "a": true
        },
        {
          "t": "Hiệu điện thế đặt vào hai đầu $R_1$ và $R_2$ đều bằng $12\\text{ V}$.",
          "a": true
        }
      ],
      "exp": "Trong mạch song song ($U$ như nhau), cường độ dòng điện tỉ lệ NGHỊCH với điện trở ($I_1 = 1\\text{ A} > I_2 = 0,5\\text{ A}$).",
      "svg": "phy_circuit_parallel"
    },
    {
      "id": "b12_tf03",
      "lessonId": "b12",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét mạch điện gia đình $220\\text{ V}$ có 1 bóng đèn, 1 quạt bàn và 1 tivi đang hoạt động song song:",
      "stmts": [
        {
          "t": "Nếu cắm quá nhiều thiết bị công suất lớn vào cùng một ổ cắm nhỏ thì dòng mạch chính giảm đi nên rất an toàn.",
          "a": false
        },
        {
          "t": "Khi bật thêm nhiều thiết bị song song, cường độ dòng điện chạy qua dây dẫn tổng (mạch chính) tăng lên.",
          "a": true
        },
        {
          "t": "Khi bật thêm tivi, tổng điện trở tương đương của mạch điện trong nhà giảm xuống.",
          "a": true
        },
        {
          "t": "Khi tắt quạt bàn, bóng đèn và tivi vẫn hoạt động bình thường.",
          "a": true
        }
      ],
      "exp": "Cắm quá nhiều thiết bị song song làm $I$ mạch chính tăng vọt gây quá tải, nóng chảy dây dẫn và cháy nổ."
    },
    {
      "id": "b12_tf04",
      "lessonId": "b12",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho mạch hỗn hợp: $R_1 = 5\\ \\Omega$ nối tiếp với cụm ($R_2 = 10\\ \\Omega \\parallel R_3 = 15\\ \\Omega$), đặt vào hiệu điện thế $U = 22\\text{ V}$:",
      "stmts": [
        {
          "t": "Điện trở tương đương của cả đoạn mạch bằng $11\\ \\Omega$.",
          "a": true
        },
        {
          "t": "Hiệu điện thế giữa hai đầu điện trở $R_2$ bằng $10\\text{ V}$.",
          "a": false
        },
        {
          "t": "Điện trở tương đương của cụm song song $R_{23}$ bằng $6\\ \\Omega$.",
          "a": true
        },
        {
          "t": "Cường độ dòng điện chạy qua $R_1$ bằng $2\\text{ A}$.",
          "a": true
        }
      ],
      "exp": "$R_{23} = 150/25 = 6\\ \\Omega \\Rightarrow R_{tđ} = 11\\ \\Omega \\Rightarrow I = I_1 = 22/11 = 2\\text{ A}$. $U_1 = 2\\cdot 5 = 10\\text{ V} \\Rightarrow U_2 = U_{23} = 22 - 10 = 12\\text{ V}$."
    },
    {
      "id": "b12_sa01",
      "lessonId": "b12",
      "type": "sa",
      "lvl": "NB",
      "q": "Mắc nối tiếp 3 điện trở $R_1 = 4\\ \\Omega$, $R_2 = 6\\ \\Omega$, $R_3 = 10\\ \\Omega$. Tính điện trở tương đương (theo $\\Omega$).",
      "ans": "20",
      "exp": "$R_{tđ} = 4 + 6 + 10 = 20\\ \\Omega$.",
      "unit": "Ω"
    },
    {
      "id": "b12_sa02",
      "lessonId": "b12",
      "type": "sa",
      "lvl": "NB",
      "q": "Mắc song song hai điện trở $R_1 = 10\\ \\Omega$ và $R_2 = 10\\ \\Omega$. Tính điện trở tương đương (theo $\\Omega$).",
      "ans": "5",
      "exp": "$R_{tđ} = \\frac{10}{2} = 5\\ \\Omega$.",
      "unit": "Ω"
    },
    {
      "id": "b12_sa03",
      "lessonId": "b12",
      "type": "sa",
      "lvl": "TH",
      "q": "Mắc song song $R_1 = 15\\ \\Omega$ và $R_2 = 30\\ \\Omega$. Tính điện trở tương đương (theo $\\Omega$).",
      "ans": "10",
      "exp": "$R_{tđ} = \\frac{15 \\cdot 30}{15 + 30} = \\frac{450}{45} = 10\\ \\Omega$.",
      "unit": "Ω"
    },
    {
      "id": "b12_sa04",
      "lessonId": "b12",
      "type": "sa",
      "lvl": "TH",
      "q": "Mắc nối tiếp $R_1 = 8\\ \\Omega$ và $R_2 = 12\\ \\Omega$ vào nguồn $U = 10\\text{ V}$. Tính cường độ dòng điện qua mạch (theo A).",
      "ans": "0,5",
      "exp": "$R_{tđ} = 20\\ \\Omega \\Rightarrow I = \\frac{10}{20} = 0,5\\text{ A}$.",
      "unit": "A"
    },
    {
      "id": "b12_sa05",
      "lessonId": "b12",
      "type": "sa",
      "lvl": "VD",
      "q": "Mắc song song $R_1 = 20\\ \\Omega$ và $R_2 = 30\\ \\Omega$ vào nguồn $U = 12\\text{ V}$. Tính cường độ dòng điện mạch chính (theo A).",
      "ans": "1",
      "exp": "$R_{tđ} = \\frac{20 \\cdot 30}{50} = 12\\ \\Omega \\Rightarrow I = \\frac{12}{12} = 1\\text{ A}$.",
      "unit": "A"
    },
    {
      "id": "b12_sa06",
      "lessonId": "b12",
      "type": "sa",
      "lvl": "VD",
      "q": "Cần mắc song song thêm một điện trở $R_2$ bằng bao nhiêu $\\Omega$ với $R_1 = 12\\ \\Omega$ để điện trở tương đương cả đoạn mạch giảm xuống còn $4\\ \\Omega$?",
      "ans": "6",
      "exp": "$\\frac{1}{R_2} = \\frac{1}{4} - \\frac{1}{12} = \\frac{2}{12} = \\frac{1}{6} \\Rightarrow R_2 = 6\\ \\Omega$.",
      "unit": "Ω"
    },
    {
      "id": "b12_es01",
      "lessonId": "b12",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Lập bảng (hoặc gạch đầu dòng) so sánh 3 hệ thức về $I, U, R_{tđ}$ giữa đoạn mạch 2 điện trở mắc <strong>nối tiếp</strong> và mắc <strong>song song</strong>. Giải thích vì sao mạng điện trong nhà lại mắc song song các đồ dùng điện.",
      "rubric": [
        {
          "step": "Mạch nối tiếp: $I = I_1 = I_2$; $U = U_1 + U_2$; $R_{tđ} = R_1 + R_2$.",
          "pts": 0.35
        },
        {
          "step": "Mạch song song: $U = U_1 = U_2$; $I = I_1 + I_2$; $\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2}$.",
          "pts": 0.35
        },
        {
          "step": "Mạng điện gia đình mắc song song để mọi thiết bị đều nhận đúng $220\\text{ V}$ định mức và hoạt động độc lập với nhau.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b12_es02",
      "lessonId": "b12",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Cho hai điện trở $R_1 = 15\\ \\Omega$ và $R_2 = 30\\ \\Omega$ mắc <strong>song song</strong> vào hiệu điện thế $U = 18\\text{ V}$.<br/>a) Tính điện trở tương đương của đoạn mạch.<br/>b) Tính cường độ dòng điện chạy qua mỗi điện trở và cường độ dòng điện mạch chính.",
      "rubric": [
        {
          "step": "a) Điện trở tương đương: $R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{15 \\cdot 30}{45} = 10\\ \\Omega$.",
          "pts": 0.4
        },
        {
          "step": "b) Do mắc song song nên $U_1 = U_2 = 18\\text{ V} \\Rightarrow I_1 = \\frac{18}{15} = 1,2\\text{ A}$; $I_2 = \\frac{18}{30} = 0,6\\text{ A}$.",
          "pts": 0.4
        },
        {
          "step": "Cường độ mạch chính: $I = I_1 + I_2 = 1,8\\text{ A}$ (kiểm tra: $18/10 = 1,8\\text{ A}$).",
          "pts": 0.2
        }
      ]
    },
    {
      "id": "b12_es03",
      "lessonId": "b12",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Cho mạch điện gồm $R_1 = 6\\ \\Omega$ mắc nối tiếp với cụm ($R_2 = 12\\ \\Omega$ song song $R_3 = 24\\ \\Omega$). Đặt vào hai đầu đoạn mạch hiệu điện thế $U = 28\\text{ V}$.<br/>a) Tính điện trở tương đương của toàn mạch.<br/>b) Tính cường độ dòng điện qua từng điện trở $R_1, R_2, R_3$.",
      "rubric": [
        {
          "step": "a) $R_{23} = \\frac{12 \\cdot 24}{12 + 24} = 8\\ \\Omega \\Rightarrow R_{tđ} = R_1 + R_{23} = 6 + 8 = 14\\ \\Omega$.",
          "pts": 0.35
        },
        {
          "step": "b) $I = I_1 = \\frac{U}{R_{tđ}} = \\frac{28}{14} = 2\\text{ A}$.",
          "pts": 0.25
        },
        {
          "step": "Hiệu điện thế cụm song song: $U_{23} = I \\cdot R_{23} = 2 \\cdot 8 = 16\\text{ V} \\Rightarrow I_2 = \\frac{16}{12} \\approx 1,33\\text{ A}$; $I_3 = \\frac{16}{24} \\approx 0,67\\text{ A}$.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b12_es04",
      "lessonId": "b12",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Có hai điện trở $R_1$ và $R_2$. Khi mắc chúng <strong>nối tiếp</strong> vào nguồn $U = 12\\text{ V}$ thì cường độ dòng điện trong mạch chính là $I_{nt} = 0,4\\text{ A}$. Khi mắc chúng <strong>song song</strong> vào cùng nguồn $12\\text{ V}$ đó thì cường độ dòng điện mạch chính là $I_{ss} = 1,8\\text{ A}$. Tìm giá trị của $R_1$ và $R_2$.",
      "rubric": [
        {
          "step": "Khi mắc nối tiếp: $R_{nt} = R_1 + R_2 = \\frac{12}{0,4} = 30\\ \\Omega$ (1).",
          "pts": 0.3
        },
        {
          "step": "Khi mắc song song: $R_{ss} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{12}{1,8} = \\frac{20}{3}\\ \\Omega \\Rightarrow R_1 R_2 = 30 \\cdot \\frac{20}{3} = 200$ (2).",
          "pts": 0.35
        },
        {
          "step": "Từ (1) và (2), $R_1, R_2$ là nghiệm phương trình $x^2 - 30x + 200 = 0 \\Rightarrow (x - 10)(x - 20) = 0$. Vậy $R_1 = 10\\ \\Omega, R_2 = 20\\ \\Omega$ (hoặc ngược lại).",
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
