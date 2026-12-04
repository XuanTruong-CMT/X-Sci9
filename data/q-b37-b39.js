/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 6 (Gói 5.13): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 37, Bài 38, Bài 39)
 * Đường dẫn: data/q-b37-b39.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b37": [
    {
      "id": "b37_mc01",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Theo <strong>Quy luật phân li</strong> của Mendel, trong quá trình phát sinh giao tử của cơ thể dị hợp $Aa$, mỗi giao tử sẽ nhận được:",
      "opts": [
        "Cả 2 allele $A$ và $a$ cùng lúc",
        "Không nhận allele nào",
        "Chỉ nhận allele trội $A$, không nhận allele lặn $a$",
        "Chỉ 1 trong 2 allele của cặp"
      ],
      "ans": 3,
      "exp": "Mỗi nhân tố di truyền (allele) trong cặp phân li đồng đều về mỗi giao tử: $50\\%\\; A$ và $50\\%\\; a$.",
      "svg": "bio_mendel_mono"
    },
    {
      "id": "b37_mc02",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi lai hai dòng đậu Hà Lan thuần chủng hoa tím ($AA$) với hoa trắng ($aa$), thế hệ $F_1$ thu được $100\\%$ hoa tím ($Aa$). Cho $F_1$ tự thụ phấn, tỉ lệ kiểu hình ở $F_2$ là:",
      "opts": [
        "$1\\text{ hoa tím} : 1\\text{ hoa trắng}$",
        "$9 : 3 : 3 : 1$",
        "$3\\text{ hoa tím} : 1\\text{ hoa trắng}$",
        "$100\\%\\text{ hoa tím}$"
      ],
      "ans": 2,
      "exp": "$Aa \\times Aa \\to F_2$: $1AA : 2Aa : 1aa$ (tỉ lệ kiểu hình $3\\text{ trội} : 1\\text{ lặn}$).",
      "svg": "bio_mendel_mono"
    },
    {
      "id": "b37_mc03",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Phép lai phân tích</strong> là phép lai giữa cá thể mang tính trạng trội cần xác định kiểu gene với cá thể mang tính trạng nào?",
      "opts": [
        "Cá thể khác loài",
        "Cá thể mang tính trạng trội bất kì",
        "Cá thể dị hợp $Aa$",
        "Cá thể mang tính trạng lặn"
      ],
      "ans": 3,
      "exp": "Lai phân tích ($A\\_ \\times aa$) dùng để kiểm tra kiểu gene của cá thể trội là thuần chủng ($AA$) hay dị hợp ($Aa$)."
    },
    {
      "id": "b37_mc04",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong thí nghiệm lai 2 cặp tính trạng của Mendel ($P_{tc}$: Vàng, trơn $AABB \\times$ Xanh, nhăn $aabb$), tỉ lệ kiểu hình ở thế hệ $F_2$ là:",
      "opts": [
        "$1 : 2 : 1$",
        "$3\\text{ Vàng, trơn} : 1\\text{ Xanh, nhăn}$",
        "$9 : 3 : 3 : 1$",
        "$1 : 1 : 1 : 1$"
      ],
      "ans": 2,
      "exp": "$AaBb \\times AaBb$ phân li độc lập cho 16 tổ hợp với 4 kiểu hình tỉ lệ $9:3:3:1$.",
      "svg": "bio_mendel_dihybrid"
    },
    {
      "id": "b37_mc05",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Điều kiện tế bào học bắt buộc để hai cặp allele ($A, a$ và $B, b$) <strong>phân li độc lập</strong> với nhau trong giảm phân là gì?",
      "opts": [
        "Hai cặp allele phải giống hệt nhau",
        "Hai cặp allele cùng nằm trên 1 nhiễm sắc thể",
        "Cơ thể phải là thể đồng hợp lặn",
        "Nằm trên 2 cặp NST tương đồng khác nhau"
      ],
      "ans": 3,
      "exp": "Phân li độc lập xảy ra khi mỗi cặp gene nằm trên một cặp NST tương đồng khác nhau."
    },
    {
      "id": "b37_mc06",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong thí nghiệm lai hai cặp tính trạng ở đậu Hà Lan ($P_{tc}$: Hạt vàng, trơn $\\times$ Hạt xanh, nhăn), hai kiểu hình nào ở $F_2$ được gọi là <strong>biến dị tổ hợp</strong>?",
      "opts": [
        "Chỉ có hạt xanh, vỏ nhăn",
        "Chỉ có hạt vàng, vỏ trơn",
        "Hạt vàng, vỏ trơn và Hạt xanh, vỏ nhăn",
        "Hạt vàng, vỏ nhăn và Hạt xanh, vỏ trơn"
      ],
      "ans": 3,
      "exp": "Biến dị tổ hợp là những kiểu hình mới (vàng–nhăn, xanh–trơn) xuất hiện do sự tổ hợp lại các allele của bố mẹ."
    },
    {
      "id": "b37_mc07",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong phép lai một cặp tính trạng $Aa \\times Aa$ (trội hoàn toàn), tỉ lệ <strong>kiểu gene</strong> thu được ở đời con là:",
      "opts": [
        "$3AA : 1aa$",
        "$100\\%\\; Aa$",
        "$1AA : 2Aa : 1aa$",
        "$1AA : 1Aa$"
      ],
      "ans": 2,
      "exp": "Tổ hợp $(1A : 1a) \\times (1A : 1a) = 1AA : 2Aa : 1aa$."
    },
    {
      "id": "b37_mc08",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Cơ thể có kiểu gene $AaBb$ (các cặp gene phân li độc lập) khi giảm phân bình thường tạo ra mấy loại giao tử?",
      "opts": [
        "8 loại giao tử",
        "4 loại giao tử với tỉ lệ bằng nhau",
        "1 loại giao tử duy nhất",
        "2 loại giao tử ($AB, ab$)"
      ],
      "ans": 1,
      "exp": "Số loại giao tử $= 2^n = 2^2 = 4$ loại ($AB, Ab, aB, ab$), mỗi loại chiếm $25\\%$."
    },
    {
      "id": "b37_mc09",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi thực hiện phép lai phân tích một cây đậu hạt vàng ($A\\_$) với cây hạt xanh ($aa$), thu được đời con gồm $51$ cây hạt vàng và $49$ cây hạt xanh. Kết luận nào sau đây đúng?",
      "opts": [
        "Cây hạt vàng đem lai có kiểu gene dị hợp $Aa$",
        "Cây hạt vàng đem lai có kiểu gene đồng hợp $AA$ (thuần chủng)",
        "Phép lai không tuân theo quy luật Mendel",
        "Tính trạng hạt xanh trội hơn hạt vàng"
      ],
      "ans": 0,
      "exp": "Đời con phân tính tỉ lệ xấp xỉ $1 : 1$ chứng tỏ cây hạt vàng đem lai cho 2 loại giao tử $A, a \\Rightarrow$ kiểu gene $Aa$."
    },
    {
      "id": "b37_mc10",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "TH",
      "q": "Cơ thể có kiểu gene $AABb$ (2 cặp gene phân li độc lập) khi giảm phân tạo ra những loại giao tử nào và tỉ lệ ra sao?",
      "opts": [
        "$100\\%\\; AB$",
        "$25\\%\\; AB : 25\\%\\; Ab : 25\\%\\; aB : 25\\%\\; ab$",
        "$50\\%\\; AA : 50\\%\\; Bb$",
        "$50\\%\\; AB : 50\\%\\; Ab$ (2 loại giao tử)"
      ],
      "ans": 3,
      "exp": "Cặp $AA$ chỉ cho 1 loại giao tử $A$; cặp $Bb$ cho 2 loại $B, b \\Rightarrow 1 \\times 2 = 2$ loại giao tử là $AB$ và $Ab$."
    },
    {
      "id": "b37_mc11",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "TH",
      "q": "Phép lai nào sau đây (các gene phân li độc lập, trội hoàn toàn) cho đời con có tỉ lệ kiểu hình $1 : 1 : 1 : 1$?",
      "opts": [
        "$AAbb \\times aaBB$",
        "$AABB \\times aabb$",
        "$AaBb \\times aabb$",
        "$AaBb \\times AaBb$"
      ],
      "ans": 2,
      "exp": "$AaBb \\times aabb = (Aa \\times aa)(Bb \\times bb) = (1:1)(1:1) = 1:1:1:1$."
    },
    {
      "id": "b37_mc12",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "TH",
      "q": "Bản chất của <strong>biến dị tổ hợp</strong> được giải thích theo quy luật phân li độc lập là gì?",
      "opts": [
        "Chỉ xảy ra trong sinh sản vô tính",
        "Chỉ tổ hợp lại các allele sẵn có qua giảm phân, thụ tinh",
        "Luôn tạo ra các gene đột biến hoàn toàn mới",
        "Làm mất vĩnh viễn các allele lặn ở thế hệ $F_2$"
      ],
      "ans": 1,
      "exp": "Sự phân li độc lập của các cặp allele khi tạo giao tử và tổ hợp ngẫu nhiên khi thụ tinh tạo vô số tổ hợp kiểu gene/kiểu hình mới."
    },
    {
      "id": "b37_mc13",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong thí nghiệm $F_1 \\times F_1$ ($AaBb \\times AaBb$) của Mendel, $F_2$ có bao nhiêu kiểu gene và bao nhiêu kiểu hình?",
      "opts": [
        "16 kiểu gene và 9 kiểu hình",
        "9 kiểu gene và 4 kiểu hình",
        "9 kiểu gene và 2 kiểu hình",
        "4 kiểu gene và 4 kiểu hình"
      ],
      "ans": 1,
      "exp": "Mỗi cặp $Aa \\times Aa$ cho 3 kiểu gene, 2 kiểu hình $\\Rightarrow 2$ cặp độc lập cho $3 \\times 3 = 9$ kiểu gene và $2 \\times 2 = 4$ kiểu hình.",
      "svg": "bio_mendel_dihybrid"
    },
    {
      "id": "b37_mc14",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho phép lai $P$: $AaBb \\times Aabb$ (các gene phân li độc lập, trội hoàn toàn). Tỉ lệ kiểu hình ở đời con là bao nhiêu?",
      "opts": [
        "$3 : 1$",
        "$1 : 1 : 1 : 1$",
        "$3 : 3 : 1 : 1$",
        "$9 : 3 : 3 : 1$"
      ],
      "ans": 2,
      "exp": "Tách từng cặp: $(Aa \\times Aa) \\to 3A\\_ : 1aa$; $(Bb \\times bb) \\to 1Bb : 1bb$. Nhân lại: $(3:1)(1:1) = 3:3:1:1$."
    },
    {
      "id": "b37_mc15",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong phép lai $AaBb \\times AaBb$ (phân li độc lập, trội hoàn toàn), tỉ lệ cá thể ở $F_2$ mang <strong>kiểu gene đồng hợp lặn ($aabb$)</strong> và tỉ lệ cá thể mang <strong>kiểu hình trội về cả 2 tính trạng ($A\\_B\\_$)</strong> lần lượt là:",
      "opts": [
        "$\\frac{1}{16}$ và $\\frac{9}{16}$",
        "$\\frac{3}{16}$ và $\\frac{9}{16}$",
        "$\\frac{1}{4}$ và $\\frac{3}{4}$",
        "$\\frac{1}{16}$ và $\\frac{3}{16}$"
      ],
      "ans": 0,
      "exp": "$P(aabb) = \\frac{1}{4} \\cdot \\frac{1}{4} = \\frac{1}{16}$; $P(A\\_B\\_) = \\frac{3}{4} \\cdot \\frac{3}{4} = \\frac{9}{16}$."
    },
    {
      "id": "b37_mc16",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở cà chua, quả đỏ ($A$) trội hoàn toàn so với quả vàng ($a$); thân cao ($B$) trội hoàn toàn so với thân thấp ($b$); 2 cặp gene phân li độc lập. Lai hai cây cà chua thu được đời con gồm $301$ cây đỏ–cao, $102$ cây đỏ–thấp, $298$ cây vàng–cao và $99$ cây vàng–thấp. Kiểu gene của cặp bố mẹ là:",
      "opts": [
        "$AaBb \\times Aabb$",
        "$AaBb \\times aaBb$",
        "$AABb \\times aaBb$",
        "$AaBb \\times AaBb$"
      ],
      "ans": 1,
      "exp": "Xét riêng từng cặp: Đỏ : Vàng $\\approx 403 : 397 \\approx 1:1 \\Rightarrow Aa \\times aa$; Cao : Thấp $\\approx 599 : 201 \\approx 3:1 \\Rightarrow Bb \\times Bb$. Ghép lại: $AaBb \\times aaBb$."
    },
    {
      "id": "b37_mc17",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi lai phân tích một cá thể mang tính trạng trội ($A\\_ \\times aa$) mà thu được đời con đồng tính ($100\\%$ kiểu hình trội) thì kiểu gene của cá thể đem lai là:",
      "opts": [
        "Đồng hợp lặn $aa$",
        "Không thể xác định",
        "Đồng hợp trội $AA$",
        "Dị hợp $Aa$"
      ],
      "ans": 2,
      "exp": "$AA \\times aa \\to 100\\%\\; Aa$ (đồng tính trội)."
    },
    {
      "id": "b37_mc18",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "NB",
      "q": "Theo quy luật phân li độc lập, cơ thể có kiểu gene đồng hợp $AABB$ khi giảm phân bình thường tạo ra mấy loại giao tử?",
      "opts": [
        "$2$ loại giao tử $A$ và $B$",
        "$4$ loại giao tử $AB, Ab, aB, ab$",
        "$16$ loại giao tử",
        "$1$ loại giao tử duy nhất là $AB$"
      ],
      "ans": 3,
      "exp": "Cơ thể thuần chủng $AABB$ có 0 cặp dị hợp nên chỉ tạo $2^0 = 1$ loại giao tử là $AB$."
    },
    {
      "id": "b37_mc19",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong phép lai $Aa \\times aa$ (trội hoàn toàn), tỉ lệ kiểu gene và tỉ lệ kiểu hình ở đời con lần lượt là:",
      "opts": [
        "KG: $3Aa : 1aa$; KH: $3:1$",
        "KG: $100\\%\\; Aa$; KH: $100\\%$ trội",
        "KG: $1AA : 2Aa : 1aa$; KH: $3:1$",
        "KG: $1Aa : 1aa$; KH: $1\\text{ trội} : 1\\text{ lặn}$"
      ],
      "ans": 3,
      "exp": "Giao tử $(1A:1a) \\times (1a) \\to 1Aa : 1aa$ (tỉ lệ KH $1\\text{ trội} : 1\\text{ lặn}$)."
    },
    {
      "id": "b37_mc20",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "TH",
      "q": "Phép lai nào sau đây (2 cặp gene phân li độc lập, trội hoàn toàn) cho đời con có đúng $4$ tổ hợp giao tử?",
      "opts": [
        "$AaBb \\times Aabb$",
        "$AABb \\times aaBb$",
        "$AABB \\times aabb$",
        "$AaBb \\times AaBb$"
      ],
      "ans": 1,
      "exp": "$AABb$ cho 2 loại giao tử ($AB, Ab$) và $aaBb$ cho 2 loại ($aB, ab$) $\\Rightarrow 2 \\times 2 = 4$ tổ hợp."
    },
    {
      "id": "b37_mc21",
      "lessonId": "b37",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho phép lai $AaBb \\times Aabb$ (phân li độc lập, trội hoàn toàn). Xác suất xuất hiện cá thể mang kiểu hình <strong>lặn về cả hai tính trạng ($aabb$)</strong> ở đời con bằng bao nhiêu?",
      "opts": [
        "$\\frac{1}{8}$ ($12,5\\%$)",
        "$\\frac{1}{4}$ ($25\\%$)",
        "$\\frac{3}{8}$ ($37,5\\%$)",
        "$\\frac{1}{16}$ ($6,25\\%$)"
      ],
      "ans": 0,
      "exp": "Tách từng cặp: $P(aa) = \\frac{1}{4}$, $P(bb) = \\frac{1}{2} \\Rightarrow P(aabb) = \\frac{1}{4} \\cdot \\frac{1}{2} = \\frac{1}{8} = 12,5\\%$."
    },
    {
      "id": "b37_tf01",
      "lessonId": "b37",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ phép lai 1 cặp tính trạng của Mendel ($P_{tc}$: Hoa tím $AA \\times$ Hoa trắng $aa$):",
      "stmts": [
        {
          "t": "Khi $F_1$ tự thụ phấn, $F_2$ có tỉ lệ kiểu gene $1AA : 2Aa : 1aa$ và tỉ lệ kiểu hình $3\\text{ hoa tím} : 1\\text{ hoa trắng}$.",
          "a": true
        },
        {
          "t": "Allele lặn $a$ đã bị biến mất hoàn toàn ở thế hệ $F_1$ nên không thể xuất hiện lại ở $F_2$.",
          "a": false
        },
        {
          "t": "Thế hệ $F_1$ đồng nhất $100\\%$ kiểu gene $Aa$ và biểu hiện kiểu hình hoa tím.",
          "a": true
        },
        {
          "t": "Trong số các cây hoa tím ở $F_2$, tỉ lệ cây thuần chủng ($AA$) chiếm $\\frac{1}{3}$ và dị hợp ($Aa$) chiếm $\\frac{2}{3}$.",
          "a": true
        }
      ],
      "exp": "Ở $F_1$ ($Aa$), allele $a$ vẫn tồn tại nguyên vẹn (không bị hòa trộn hay mất đi) và biểu hiện lại ở $F_2$ ($aa$).",
      "svg": "bio_mendel_mono"
    },
    {
      "id": "b37_tf02",
      "lessonId": "b37",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát bảng lưới Punnett 16 tổ hợp của phép lai $AaBb \\times AaBb$ (phân li độc lập, trội hoàn toàn):",
      "stmts": [
        {
          "t": "Tỉ lệ cá thể có kiểu gene giống hệt $F_1$ ($AaBb$) ở thế hệ $F_2$ chiếm $\\frac{9}{16}$.",
          "a": false
        },
        {
          "t": "Mỗi bên $F_1$ ($AaBb$) tạo ra 4 loại giao tử với tỉ lệ bằng nhau ($\\frac{1}{4}$ mỗi loại).",
          "a": true
        },
        {
          "t": "Tỉ lệ kiểu hình $9:3:3:1$ thực chất là tích của hai tỉ lệ $(3:1) \\times (3:1)$.",
          "a": true
        },
        {
          "t": "Trong 16 tổ hợp ở $F_2$, có đúng 4 tổ hợp là dòng thuần chủng về cả 2 cặp gene ($AABB, AAbb, aaBB, aabb$).",
          "a": true
        }
      ],
      "exp": "Kiểu gene $AaBb$ chỉ chiếm $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{4}{16} = \\frac{1}{4}$ (còn $\\frac{9}{16}$ là tỉ lệ kiểu hình trội $A\\_B\\_$).",
      "svg": "bio_mendel_dihybrid"
    },
    {
      "id": "b37_tf03",
      "lessonId": "b37",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét phép lai phân tích ở sinh vật (trội hoàn toàn):",
      "stmts": [
        {
          "t": "Mục đích của lai phân tích là xác định kiểu gene của cá thể mang tính trạng trội.",
          "a": true
        },
        {
          "t": "Nếu kết quả lai phân tích đồng tính ($100\\%$ trội) thì cá thể đem lai là đồng hợp trội thuần chủng.",
          "a": true
        },
        {
          "t": "Khi lai phân tích cá thể mang kiểu hình lặn ($aa$), ta sẽ thu được đời con $100\\%$ kiểu hình trội.",
          "a": false
        },
        {
          "t": "Nếu kết quả lai phân tích phân tính theo tỉ lệ $1:1$ thì cá thể đem lai là thể dị hợp.",
          "a": true
        }
      ],
      "exp": "Cá thể mang kiểu hình lặn đã chắc chắn có kiểu gene đồng hợp lặn $aa$, khi lai với $aa$ chỉ cho $100\\%$ kiểu hình lặn $aa$."
    },
    {
      "id": "b37_tf04",
      "lessonId": "b37",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho phép lai $P$: $AaBb \\times aaBb$ (các cặp gene phân li độc lập, trội hoàn toàn):",
      "stmts": [
        {
          "t": "Cơ thể $AaBb$ cho 4 loại giao tử, cơ thể $aaBb$ cho 2 loại giao tử nên có $8$ tổ hợp giao tử.",
          "a": true
        },
        {
          "t": "Số loại kiểu gene ở đời con là $2 \\times 3 = 6$ kiểu gene.",
          "a": true
        },
        {
          "t": "Tỉ lệ cá thể mang kiểu hình trội về cả hai tính trạng ($A\\_B\\_$) ở đời con là $\\frac{9}{16}$.",
          "a": false
        },
        {
          "t": "Tỉ lệ cá thể mang hai tính trạng lặn ($aabb$) ở đời con là $\\frac{1}{8}$ ($12,5\\%$).",
          "a": true
        }
      ],
      "exp": "$P(A\\_B\\_) = P(Aa) \\cdot P(B\\_) = \\frac{1}{2} \\cdot \\frac{3}{4} = \\frac{3}{8} = 37,5\\%$."
    },
    {
      "id": "b37_sa01",
      "lessonId": "b37",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong phép lai $AaBb \\times AaBb$ (phân li độc lập), tổng số tổ hợp giao tử trong bảng lưới Punnett là bao nhiêu?",
      "ans": "16",
      "exp": "$4 \\times 4 = 16$ tổ hợp giao tử.",
      "unit": "tổ hợp"
    },
    {
      "id": "b37_sa02",
      "lessonId": "b37",
      "type": "sa",
      "lvl": "NB",
      "q": "Cơ thể có kiểu gene $AaBbDd$ (3 cặp gene dị hợp phân li độc lập) khi giảm phân tạo ra tối đa bao nhiêu loại giao tử?",
      "ans": "8",
      "exp": "Số loại giao tử $= 2^3 = 8$ loại.",
      "unit": "loại"
    },
    {
      "id": "b37_sa03",
      "lessonId": "b37",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong phép lai $Aa \\times Aa$ (trội hoàn toàn), tỉ lệ phần trăm (%) cá thể mang kiểu hình <strong>lặn</strong> ở đời con bằng bao nhiêu?",
      "ans": "25",
      "exp": "$1AA : 2Aa : 1aa \\Rightarrow aa$ chiếm $\\frac{1}{4} = 25\\%$.",
      "unit": "%"
    },
    {
      "id": "b37_sa04",
      "lessonId": "b37",
      "type": "sa",
      "lvl": "TH",
      "q": "Cơ thể có kiểu gene $AABbDd$ (phân li độc lập) khi giảm phân tạo ra bao nhiêu loại giao tử?",
      "ans": "4",
      "exp": "Có 2 cặp gene dị hợp ($Bb, Dd$) $\\Rightarrow 2^2 = 4$ loại giao tử.",
      "unit": "loại"
    },
    {
      "id": "b37_sa05",
      "lessonId": "b37",
      "type": "sa",
      "lvl": "VD",
      "q": "Cho phép lai $AaBb \\times AaBb$ (phân li độc lập, trội hoàn toàn) thu được $320$ cây con ở $F_2$. Theo lí thuyết, có khoảng bao nhiêu cây mang kiểu hình <strong>trội về cả 2 tính trạng</strong> ($A\\_B\\_$)?",
      "ans": "180",
      "exp": "$320 \\times \\frac{9}{16} = 180$ cây.",
      "unit": "cây"
    },
    {
      "id": "b37_sa06",
      "lessonId": "b37",
      "type": "sa",
      "lvl": "VD",
      "q": "Ở phép lai $AaBb \\times aabb$ (phân li độc lập), tỉ lệ cá thể có kiểu gene dị hợp về cả 2 cặp gene ($AaBb$) chiếm bao nhiêu phần trăm (%)?",
      "ans": "25",
      "exp": "$P(AaBb) = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4} = 25\\%$.",
      "unit": "%"
    },
    {
      "id": "b37_es01",
      "lessonId": "b37",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phát biểu nội dung <strong>Quy luật phân li</strong> và <strong>Quy luật phân li độc lập</strong> của Mendel. Nêu ý nghĩa của quy luật phân li độc lập đối với chọn giống và tiến hóa.",
      "rubric": [
        {
          "step": "Quy luật phân li: Mỗi tính trạng do 1 cặp allele quy định; khi phát sinh giao tử, mỗi allele trong cặp phân li đồng đều về mỗi giao tử ($50\\% : 50\\%$).",
          "pts": 0.35
        },
        {
          "step": "Quy luật phân li độc lập: Các cặp allele quy định các cặp tính trạng khác nhau phân li độc lập trong quá trình hình thành giao tử.",
          "pts": 0.35
        },
        {
          "step": "Ý nghĩa: Tạo ra nguồn biến dị tổ hợp vô cùng phong phú, là nguyên liệu quan trọng cho chọn giống và tiến hóa.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b37_es02",
      "lessonId": "b37",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Ở đậu Hà Lan, hạt vàng ($A$) trội hoàn toàn so với hạt xanh ($a$). Viết sơ đồ lai từ $P_{tc}$ (Hạt vàng $\\times$ Hạt xanh) đến $F_2$, xác định tỉ lệ kiểu gene và tỉ lệ kiểu hình ở $F_1, F_2$.",
      "rubric": [
        {
          "step": "$P_{tc}$: $AA$ (Hạt vàng) $\\times$ $aa$ (Hạt xanh) $\\to G_P$: $A$ và $a \\to F_1$: $100\\%\\; Aa$ (Hạt vàng).",
          "pts": 0.4
        },
        {
          "step": "$F_1 \\times F_1$: $Aa \\times Aa \\to G_{F1}$: $(1A : 1a) \\times (1A : 1a)$.",
          "pts": 0.3
        },
        {
          "step": "$F_2$: Tỉ lệ KG $1AA : 2Aa : 1aa$; Tỉ lệ KH $3\\text{ hạt vàng} : 1\\text{ hạt xanh}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b37_es03",
      "lessonId": "b37",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Ở lúa, thân cao ($A$) trội hoàn toàn so với thân thấp ($a$); hạt dài ($B$) trội hoàn toàn so với hạt tròn ($b$); 2 cặp gene phân li độc lập. Lập sơ đồ lai giữa cây lúa dị hợp 2 cặp gene ($AaBb$) với cây thân thấp, hạt tròn ($aabb$). Xác định tỉ lệ kiểu gene và kiểu hình đời con.",
      "rubric": [
        {
          "step": "$P$: $AaBb$ (Cao, dài) $\\times$ $aabb$ (Thấp, tròn).",
          "pts": 0.2
        },
        {
          "step": "$G_P$: $AaBb \\to \\frac{1}{4}AB : \\frac{1}{4}Ab : \\frac{1}{4}aB : \\frac{1}{4}ab$; $aabb \\to 100\\%\\; ab$.",
          "pts": 0.4
        },
        {
          "step": "$F_a$: KG $1AaBb : 1Aabb : 1aaBb : 1aabb$; KH $1\\text{ cao, dài} : 1\\text{ cao, tròn} : 1\\text{ thấp, dài} : 1\\text{ thấp, tròn}$.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b37_es04",
      "lessonId": "b37",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Ở cà chua, màu quả ($A$: đỏ trội hoàn toàn so với $a$: vàng) và dạng quả ($B$: tròn trội hoàn toàn so với $b$: bầu dục) di truyền phân li độc lập. Lai hai cây cà chua $P$ chưa biết kiểu gene thu được $F_1$ có $600$ cây gồm: $225$ đỏ–tròn, $75$ đỏ–bầu dục, $225$ vàng–tròn và $75$ vàng–bầu dục. Xác định kiểu gene, kiểu hình của $P$ và viết sơ đồ lai kiểm chứng.",
      "rubric": [
        {
          "step": "Xét riêng màu quả: Đỏ : Vàng $= (225+75) : (225+75) = 300 : 300 = 1 : 1 \\Rightarrow P$: $Aa \\times aa$.",
          "pts": 0.35
        },
        {
          "step": "Xét riêng dạng quả: Tròn : Bầu dục $= (225+225) : (75+75) = 450 : 150 = 3 : 1 \\Rightarrow P$: $Bb \\times Bb$.",
          "pts": 0.35
        },
        {
          "step": "Ghép 2 cặp: $P$ có kiểu gene $AaBb$ (Đỏ, tròn) $\\times$ $aaBb$ (Vàng, tròn) và viết sơ đồ lai kiểm chứng đúng tỉ lệ $3:1:3:1$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b38": [
    {
      "id": "b38_mc01",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "Hai loại <strong>nucleic acid</strong> có trong tế bào sinh vật là gì?",
      "opts": [
        "Glucose và Saccharose",
        "Protein và Lipid",
        "Tinh bột và Cellulose",
        "DNA và RNA"
      ],
      "ans": 3,
      "exp": "Nucleic acid gồm 2 loại là DNA và RNA, cấu tạo theo nguyên tắc đa phân từ các đơn phân nucleotide."
    },
    {
      "id": "b38_mc02",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "4 loại đơn phân <strong>nucleotide</strong> cấu tạo nên phân tử <strong>DNA</strong> là:",
      "opts": [
        "A, T, G, C",
        "C, H, O, N",
        "A, U, G, C",
        "A, T, U, G"
      ],
      "ans": 0,
      "exp": "DNA gồm 4 loại nucleotide: Adenine (A), Thymine (T), Guanine (G), Cytosine (C).",
      "svg": "bio_dna_structure"
    },
    {
      "id": "b38_mc03",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "4 loại đơn phân cấu tạo nên phân tử <strong>RNA</strong> là:",
      "opts": [
        "Amino acid",
        "T, U, G, C",
        "A, U, G, C",
        "A, T, G, C"
      ],
      "ans": 2,
      "exp": "RNA có Uracil (U) thay cho Thymine (T) của DNA.",
      "svg": "bio_rna_types"
    },
    {
      "id": "b38_mc04",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "Theo mô hình cấu trúc không gian xoắn kép của <strong>Watson và Crick (1953)</strong>, mỗi chu kì xoắn của phân tử DNA có kích thước và số cặp nucleotide chuẩn là:",
      "opts": [
        "Cao $10\\text{ \\AA}$, gồm $20$ cặp nucleotide",
        "Cao $3,4\\text{ \\AA}$, gồm $100$ cặp nucleotide",
        "Cao $34\\text{ \\AA}$, $10$ cặp nu, đường kính $20\\text{ \\AA}$",
        "Cao $20\\text{ \\AA}$, gồm $34$ cặp nucleotide"
      ],
      "ans": 2,
      "exp": "Mỗi chu kì xoắn DNA dài $34\\text{ \\AA}$ gồm 10 cặp nu (20 nu), đường kính vòng xoắn $20\\text{ \\AA}$.",
      "svg": "bio_dna_structure"
    },
    {
      "id": "b38_mc05",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "Theo <strong>Nguyên tắc bổ sung (NTBS)</strong> giữa hai mạch của phân tử DNA, các loại nucleotide liên kết với nhau như thế nào?",
      "opts": [
        "A liên kết T bằng 2 liên kết hydrogen; G liên kết C bằng 3 liên kết hydrogen",
        "A liên kết U bằng 2 liên kết hydrogen; G liên kết C bằng 3 liên kết hydrogen",
        "A liên kết C bằng 3 liên kết hydrogen; G liên kết T bằng 2 liên kết hydrogen",
        "A liên kết G bằng 2 liên kết hydrogen; T liên kết C bằng 3 liên kết hydrogen"
      ],
      "ans": 0,
      "exp": "Trong DNA xoắn kép: $A = T$ (2 LK H) và $G \\equiv C$ (3 LK H)."
    },
    {
      "id": "b38_mc06",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Gene</strong> được định nghĩa là gì?",
      "opts": [
        "Một đoạn DNA mã hóa một sản phẩm xác định",
        "Toàn bộ tế bào chất của sinh vật",
        "Một loại lipid cấu tạo màng nhân",
        "Một phân tử protein hoàn chỉnh"
      ],
      "ans": 0,
      "exp": "Gene là một đoạn của phân tử DNA mang thông tin di truyền mã hóa sản phẩm xác định (chuỗi polypeptide hoặc RNA)."
    },
    {
      "id": "b38_mc07",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "Loại RNA nào làm nhiệm vụ <strong>truyền đạt thông tin di truyền từ nhân ra tế bào chất</strong> (làm khuôn trực tiếp cho quá trình tổng hợp protein)?",
      "opts": [
        "tRNA (RNA vận chuyển)",
        "DNA mạch đơn",
        "mRNA (RNA thông tin)",
        "rRNA (RNA ribosome)"
      ],
      "ans": 2,
      "exp": "mRNA truyền tin làm khuôn dịch mã; tRNA vận chuyển amino acid; rRNA cấu tạo ribosome.",
      "svg": "bio_rna_types"
    },
    {
      "id": "b38_mc08",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "Loại RNA nào kết hợp với protein để cấu tạo nên bào quan <strong>ribosome</strong> (nơi tổng hợp chuỗi polypeptide)?",
      "opts": [
        "rRNA (RNA ribosome)",
        "tRNA (RNA vận chuyển)",
        "mRNA (RNA thông tin)",
        "DNA ti thể"
      ],
      "ans": 0,
      "exp": "rRNA chiếm tỉ lệ lớn nhất trong tế bào và cùng protein tạo nên ribosome."
    },
    {
      "id": "b38_mc09",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong thực tế, phân tích <strong>DNA</strong> lại có độ chính xác cực cao trong xác định quan hệ huyết thống (cha – con) và truy tìm dấu vết pháp y?",
      "opts": [
        "Vì phân tử DNA chỉ dài đúng 10 nucleotide",
        "Vì DNA chỉ có mặt ở tế bào máu, không có ở tế bào khác",
        "Vì DNA của mọi người trên Trái Đất đều giống hệt nhau 100%",
        "Vì DNA có tính đa dạng và đặc thù rất cao ở mỗi loài và mỗi cá thể"
      ],
      "ans": 3,
      "exp": "Trình tự sắp xếp các nucleotide trong DNA là đặc trưng riêng của từng cá thể và được truyền từ bố mẹ sang con."
    },
    {
      "id": "b38_mc10",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho một đoạn mạch đơn của phân tử DNA có trình tự nucleotide là: <code>-A-T-G-C-T-A-</code>. Trình tự của đoạn mạch bổ sung tương ứng trên DNA đó là:",
      "opts": [
        "<code>-U-A-C-G-A-U-</code>",
        "<code>-G-C-A-T-C-G-</code>",
        "<code>-A-T-G-C-T-A-</code>",
        "<code>-T-A-C-G-A-T-</code>"
      ],
      "ans": 3,
      "exp": "Theo NTBS của DNA ($A-T, G-C$): A→T, T→A, G→C, C→G, T→A, A→T $\\Rightarrow$ <code>-T-A-C-G-A-T-</code>."
    },
    {
      "id": "b38_mc11",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một phân tử DNA mạch kép bình thường, hệ thức nào sau đây luôn <strong>đúng</strong> theo nguyên tắc bổ sung?",
      "opts": [
        "$A + T = G + C$",
        "$A + U = G + C$",
        "$A = G$ và $T = C$",
        "$A + G = T + C = \\frac{N}{2}$"
      ],
      "ans": 3,
      "exp": "Do $A = T$ và $G = C$ nên $A + G = T + C = \\frac{N}{2}$ (tức $\\%A + \\%G = 50\\%$)."
    },
    {
      "id": "b38_mc12",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "TH",
      "q": "Hai phân tử DNA có cùng tổng số nucleotide $N = 2400$. DNA thứ nhất có $30\\%$ loại G, DNA thứ hai có $20\\%$ loại G. So sánh độ bền nhiệt của hai phân tử DNA này:",
      "opts": [
        "DNA thứ hai bền nhiệt hơn DNA thứ nhất",
        "DNA thứ nhất bền nhiệt hơn DNA thứ hai vì có số cặp G–C nhiều hơn",
        "Độ bền nhiệt không liên quan đến cặp G–C",
        "Hai phân tử DNA có số liên kết hydrogen bằng nhau"
      ],
      "ans": 1,
      "exp": "Cặp G–C có 3 liên kết hydrogen (bền hơn cặp A–T chỉ có 2 LK H) nên tỉ lệ G–C càng cao thì tổng $H$ càng lớn, DNA càng bền nhiệt."
    },
    {
      "id": "b38_mc13",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "TH",
      "q": "Điểm khác biệt cơ bản về cấu trúc không gian giữa <strong>DNA</strong> và <strong>RNA</strong> là gì?",
      "opts": [
        "DNA có 2 mạch xoắn kép, RNA chỉ có 1 mạch đơn",
        "DNA có 1 mạch đơn, RNA có 2 mạch xoắn kép",
        "Cả DNA và RNA đều có 3 mạch xoắn vào nhau",
        "RNA luôn dài hơn và nặng hơn DNA rất nhiều"
      ],
      "ans": 0,
      "exp": "DNA mạch kép (A, T, G, C); RNA mạch đơn (A, U, G, C), khối lượng và kích thước thường nhỏ hơn DNA."
    },
    {
      "id": "b38_mc14",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "VD",
      "q": "Một đoạn phân tử DNA có tổng số $N = 2400$ nucleotide. Chiều dài $L$ (theo $\\text{\\AA}$) và số chu kì xoắn $C$ của đoạn DNA đó lần lượt là:",
      "opts": [
        "$L = 4080\\text{ \\AA}$ và $C = 120$ chu kì",
        "$L = 8160\\text{ \\AA}$ và $C = 240$ chu kì",
        "$L = 4080\\text{ \\AA}$ và $C = 240$ chu kì",
        "$L = 2040\\text{ \\AA}$ và $C = 120$ chu kì"
      ],
      "ans": 0,
      "exp": "$L = \\frac{N}{2} \\cdot 3,4 = 1200 \\cdot 3,4 = 4080\\text{ \\AA}$; $C = \\frac{N}{20} = \\frac{2400}{20} = 120$ chu kì xoắn."
    },
    {
      "id": "b38_mc15",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gene có tổng số $N = 3000$ nucleotide, trong đó số nucleotide loại A chiếm $20\\%$. Số nucleotide từng loại của gene là:",
      "opts": [
        "$A = T = 750$; $G = C = 750$",
        "$A = T = 600$; $G = C = 2400$",
        "$A = T = 900$; $G = C = 600$",
        "$A = T = 600$; $G = C = 900$"
      ],
      "ans": 3,
      "exp": "$A = T = 3000 \\cdot 20\\% = 600$; $G = C = \\frac{3000}{2} - 600 = 900$."
    },
    {
      "id": "b38_mc16",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "VD",
      "q": "Một đoạn DNA có chiều dài $L = 5100\\text{ \\AA}$ và có $A = 600$ nucleotide. Tổng số liên kết hydrogen ($H$) của đoạn DNA này bằng bao nhiêu?",
      "opts": [
        "$3600$ liên kết",
        "$4200$ liên kết",
        "$3900$ liên kết",
        "$3000$ liên kết"
      ],
      "ans": 2,
      "exp": "$N = \\frac{2L}{3,4} = \\frac{10200}{3,4} = 3000 \\Rightarrow G = \\frac{3000}{2} - 600 = 900 \\Rightarrow H = 2A + 3G = 2\\cdot 600 + 3\\cdot 900 = 3900$."
    },
    {
      "id": "b38_mc17",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "Loại nucleotide nào chỉ có trong phân tử <strong>DNA</strong> mà <strong>không có</strong> trong phân tử RNA?",
      "opts": [
        "Cytosine (C)",
        "Adenine (A)",
        "Guanine (G)",
        "Thymine (T)"
      ],
      "ans": 3,
      "exp": "DNA có T (A, T, G, C), còn RNA dùng U thay cho T (A, U, G, C)."
    },
    {
      "id": "b38_mc18",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "NB",
      "q": "Đường kính của vòng xoắn kép phân tử DNA (theo mô hình Watson – Crick) bằng bao nhiêu?",
      "opts": [
        "$20\\text{ \\AA}$",
        "$3,4\\text{ \\AA}$",
        "$10\\text{ \\AA}$",
        "$34\\text{ \\AA}$"
      ],
      "ans": 0,
      "exp": "DNA có đường kính $20\\text{ \\AA}$, mỗi chu kì xoắn cao $34\\text{ \\AA}$ gồm 10 cặp nu (mỗi cặp cách nhau $3,4\\text{ \\AA}$)."
    },
    {
      "id": "b38_mc19",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "TH",
      "q": "Một đoạn phân tử DNA có tỉ lệ nucleotide loại $A = 30\\%$. Tỉ lệ phần trăm của nucleotide loại $G$ trong đoạn DNA đó bằng bao nhiêu?",
      "opts": [
        "$20\\%$",
        "$70\\%$",
        "$30\\%$",
        "$40\\%$"
      ],
      "ans": 0,
      "exp": "Trong DNA mạch kép luôn có $\\%A + \\%G = 50\\% \\Rightarrow \\%G = 50\\% - 30\\% = 20\\%$."
    },
    {
      "id": "b38_mc20",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi phân tích mẫu tế bào thực vật, một nhà sinh học phát hiện đại phân tử X có cấu trúc mạch đơn, chứa 4 loại đơn phân A, U, G, C và không chứa T. Phân tử X thuộc nhóm nào?",
      "opts": [
        "Phân tử tinh bột",
        "Phân tử RNA",
        "Phân tử DNA mạch kép",
        "Phân tử chất béo"
      ],
      "ans": 1,
      "exp": "RNA có cấu trúc 1 mạch đơn và chứa đơn phân Uracil (U) thay cho Thymine (T) của DNA."
    },
    {
      "id": "b38_mc21",
      "lessonId": "b38",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gene có tổng số $120$ chu kì xoắn ($C = 120$). Tổng số nucleotide ($N$) và chiều dài ($L$) của gene này lần lượt là:",
      "opts": [
        "$N = 600$ nu và $L = 1020\\text{ \\AA}$",
        "$N = 2400$ nu và $L = 4080\\text{ \\AA}$",
        "$N = 1200$ nu và $L = 2040\\text{ \\AA}$",
        "$N = 2400$ nu và $L = 8160\\text{ \\AA}$"
      ],
      "ans": 1,
      "exp": "$N = 20C = 20 \\cdot 120 = 2400$ nu; $L = 34C = 34 \\cdot 120 = 4080\\text{ \\AA}$."
    },
    {
      "id": "b38_tf01",
      "lessonId": "b38",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát mô hình cấu trúc xoắn kép của phân tử DNA:",
      "stmts": [
        {
          "t": "Chức năng của DNA là lưu giữ, bảo quản và truyền đạt thông tin di truyền.",
          "a": true
        },
        {
          "t": "DNA cấu tạo gồm 2 mạch polynucleotide xoắn đều quanh một trục theo chiều xoắn phải.",
          "a": true
        },
        {
          "t": "Mỗi chu kì xoắn của DNA dài $34\\text{ \\AA}$ và gồm $10$ cặp nucleotide.",
          "a": true
        },
        {
          "t": "Trên hai mạch, A liên kết với T bằng 3 liên kết hydrogen và G liên kết với C bằng 2 liên kết hydrogen.",
          "a": false
        }
      ],
      "exp": "Bẫy số liên kết H: A–T có 2 liên kết hydrogen; G–C có 3 liên kết hydrogen.",
      "svg": "bio_dna_structure"
    },
    {
      "id": "b38_tf02",
      "lessonId": "b38",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát hình minh họa 3 loại RNA trong tế bào (mRNA, tRNA, rRNA):",
      "stmts": [
        {
          "t": "Trong mọi phân tử RNA mạch đơn luôn bắt buộc phải có $A = U$ và $G = C$.",
          "a": false
        },
        {
          "t": "tRNA có chức năng vận chuyển đặc hiệu các amino acid tới ribosome.",
          "a": true
        },
        {
          "t": "mRNA có dạng mạch thẳng, làm khuôn trực tiếp cho quá trình dịch mã tổng hợp chuỗi polypeptide.",
          "a": true
        },
        {
          "t": "Cả 3 loại RNA đều có cấu trúc 1 mạch polynucleotide và gồm 4 loại đơn phân A, U, G, C.",
          "a": true
        }
      ],
      "exp": "Vì RNA có cấu trúc 1 mạch đơn nên không bắt buộc $A = U$ hay $G = C$.",
      "svg": "bio_rna_types"
    },
    {
      "id": "b38_tf03",
      "lessonId": "b38",
      "type": "tf",
      "lvl": "TH",
      "q": "Một đoạn gene có chiều dài $L = 3400\\text{ \\AA}$ và có hiệu số $\\%G - \\%A = 10\\%$:",
      "stmts": [
        {
          "t": "Phần trăm từng loại nucleotide là $\\%G = \\%C = 30\\%$ và $\\%A = \\%T = 20\\%$.",
          "a": true
        },
        {
          "t": "Số nucleotide loại A của đoạn gene là $600$ nucleotide.",
          "a": false
        },
        {
          "t": "Tổng số nucleotide của đoạn gene là $N = 2000$ nucleotide.",
          "a": true
        },
        {
          "t": "Đoạn gene có số chu kì xoắn là $C = 100$ chu kì.",
          "a": true
        }
      ],
      "exp": "Giải hệ $\\%G + \\%A = 50\\%$ và $\\%G - \\%A = 10\\% \\Rightarrow \\%G = 30\\%$ ($600$ nu), $\\%A = 20\\%$ ($400$ nu, không phải $600$)."
    },
    {
      "id": "b38_tf04",
      "lessonId": "b38",
      "type": "tf",
      "lvl": "VD",
      "q": "Một phân tử DNA có tổng $N = 1800$ nucleotide, trong đó $G = 540$ nucleotide (khối lượng trung bình 1 nu $= 300\\text{ amu}$):",
      "stmts": [
        {
          "t": "Tổng số liên kết hydrogen của đoạn DNA là $2340$ liên kết.",
          "a": true
        },
        {
          "t": "Khối lượng phân tử của đoạn DNA là $270\\,000\\text{ amu}$.",
          "a": false
        },
        {
          "t": "Chiều dài của đoạn DNA này là $3060\\text{ \\AA}$.",
          "a": true
        },
        {
          "t": "Số nucleotide loại A và T của DNA này đều bằng $360$ nucleotide.",
          "a": true
        }
      ],
      "exp": "Khối lượng phân tử DNA $= N \\cdot 300 = 1800 \\cdot 300 = 540\\,000\\text{ amu}$ (không phải $270\\,000$)."
    },
    {
      "id": "b38_sa01",
      "lessonId": "b38",
      "type": "sa",
      "lvl": "NB",
      "q": "Mỗi chu kì xoắn của phân tử DNA có tổng cộng bao nhiêu nucleotide (tính cả 2 mạch)?",
      "ans": "20",
      "exp": "Mỗi chu kì xoắn gồm 10 cặp nucleotide = $20$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b38_sa02",
      "lessonId": "b38",
      "type": "sa",
      "lvl": "TH",
      "q": "Một đoạn DNA có $N = 1200$ nucleotide. Tính chiều dài $L$ của đoạn DNA đó (theo $\\text{\\AA}$).",
      "ans": "2040",
      "exp": "$L = \\frac{1200}{2} \\cdot 3,4 = 2040\\text{ \\AA}$.",
      "unit": "Å"
    },
    {
      "id": "b38_sa03",
      "lessonId": "b38",
      "type": "sa",
      "lvl": "TH",
      "q": "Một đoạn DNA có chiều dài $L = 4080\\text{ \\AA}$. Tính tổng số nucleotide $N$ của đoạn DNA đó.",
      "ans": "2400",
      "exp": "$N = \\frac{2L}{3,4} = \\frac{8160}{3,4} = 2400$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b38_sa04",
      "lessonId": "b38",
      "type": "sa",
      "lvl": "TH",
      "q": "Một đoạn DNA có $N = 2000$ nucleotide, trong đó loại A có $400$ nucleotide. Tính số nucleotide loại G của đoạn DNA đó.",
      "ans": "600",
      "exp": "$G = \\frac{N}{2} - A = 1000 - 400 = 600$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b38_sa05",
      "lessonId": "b38",
      "type": "sa",
      "lvl": "VD",
      "q": "Tính tổng số liên kết hydrogen ($H$) của đoạn DNA ở câu trên ($A = 400$, $G = 600$).",
      "ans": "2600",
      "exp": "$H = 2A + 3G = 2\\cdot 400 + 3\\cdot 600 = 800 + 1800 = 2600$ liên kết.",
      "unit": "LK"
    },
    {
      "id": "b38_sa06",
      "lessonId": "b38",
      "type": "sa",
      "lvl": "VD",
      "q": "Một gene có $N = 3000$ nucleotide và có $H = 3600$ liên kết hydrogen. Tính số nucleotide loại G của gene đó.",
      "ans": "600",
      "exp": "Từ $H = 2A + 3G = (2A + 2G) + G = N + G \\Rightarrow G = H - N = 3600 - 3000 = 600$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b38_es01",
      "lessonId": "b38",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày cấu trúc hóa học, mô hình không gian xoắn kép của phân tử <strong>DNA</strong> (kèm các thông số kích thước chuẩn) và nêu chức năng của DNA.",
      "rubric": [
        {
          "step": "Cấu tạo hóa học: Đại phân tử đa phân gồm 4 loại đơn phân A, T, G, C (chứa C, H, O, N, P).",
          "pts": 0.3
        },
        {
          "step": "Cấu trúc không gian: 2 mạch xoắn kép đều quanh trục (xoắn phải); mỗi chu kì xoắn dài $34\\text{ \\AA}$ gồm 10 cặp nu (20 nu), đường kính $20\\text{ \\AA}$; NTBS: A=T (2 LK H), G≡C (3 LK H).",
          "pts": 0.45
        },
        {
          "step": "Chức năng: Lưu giữ, bảo quản và truyền đạt thông tin di truyền qua các thế hệ.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b38_es02",
      "lessonId": "b38",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "So sánh điểm khác nhau cơ bản về cấu trúc giữa <strong>DNA</strong> và <strong>RNA</strong>; nêu rõ chức năng của 3 loại RNA (mRNA, tRNA, rRNA).",
      "rubric": [
        {
          "step": "Khác nhau cấu trúc: DNA gồm 2 mạch xoắn kép (đơn phân A, T, G, C), kích thước rất lớn; RNA gồm 1 mạch đơn (đơn phân A, U, G, C), kích thước nhỏ hơn.",
          "pts": 0.4
        },
        {
          "step": "Chức năng 3 loại RNA: mRNA (truyền tin di truyền, làm khuôn dịch mã); tRNA (vận chuyển đặc hiệu amino acid); rRNA (kết hợp protein cấu tạo ribosome).",
          "pts": 0.6
        }
      ]
    },
    {
      "id": "b38_es03",
      "lessonId": "b38",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một đoạn phân tử DNA có tổng số $N = 2400$ nucleotide, trong đó số nucleotide loại G chiếm $30\\%$ tổng số nucleotide.<br/>a) Tính số lượng từng loại nucleotide A, T, G, C.<br/>b) Tính chiều dài $L$ (theo $\\text{\\AA}$), số chu kì xoắn $C$ và tổng số liên kết hydrogen $H$ của đoạn DNA đó.",
      "rubric": [
        {
          "step": "a) $G = C = 2400 \\cdot 30\\% = 720$ nu; $A = T = \\frac{2400}{2} - 720 = 480$ nu.",
          "pts": 0.4
        },
        {
          "step": "b) Chiều dài: $L = \\frac{2400}{2} \\cdot 3,4 = 4080\\text{ \\AA}$; Số chu kì xoắn: $C = \\frac{2400}{20} = 120$ chu kì.",
          "pts": 0.3
        },
        {
          "step": "Tổng số liên kết hydrogen: $H = 2A + 3G = 2\\cdot 480 + 3\\cdot 720 = 960 + 2160 = 3120$ liên kết.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b38_es04",
      "lessonId": "b38",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một gene có chiều dài $L = 5100\\text{ \\AA}$ và tổng số liên kết hydrogen là $H = 3900$.<br/>a) Tính tổng số nucleotide $N$ và số lượng từng loại nucleotide A, T, G, C của gene.<br/>b) Biết trên mạch 1 của gene có $A_1 = 250$ và $G_1 = 400$. Xác định số lượng từng loại nucleotide trên mạch 1 và mạch 2 của gene.",
      "rubric": [
        {
          "step": "a) $N = \\frac{2 \\cdot 5100}{3,4} = 3000$ nu. Từ $H = N + G \\Rightarrow G = C = 3900 - 3000 = 900$ nu; $A = T = 1500 - 900 = 600$ nu.",
          "pts": 0.5
        },
        {
          "step": "b) Áp dụng NTBS ($A = A_1 + A_2,\\; A_2 = T_1$): $T_1 = A_2 = 600 - 250 = 350$ nu; $A_1 = T_2 = 250$ nu.",
          "pts": 0.25
        },
        {
          "step": "$C_1 = G_2 = 900 - 400 = 500$ nu; $G_1 = C_2 = 400$ nu.",
          "pts": 0.25
        }
      ]
    }
  ],
  "b39": [
    {
      "id": "b39_mc01",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Quá trình <strong>tái bản (nhân đôi) DNA</strong> ở tế bào sinh vật nhân thực diễn ra chủ yếu ở đâu và vào thời điểm nào?",
      "opts": [
        "Ở ngoài màng tế bào sau khi phân chia xong",
        "Trong nhân tế bào, trước khi tế bào bước vào phân chia",
        "Tại ribosome trong tế bào chất",
        "Chỉ diễn ra khi tế bào đã chết"
      ],
      "ans": 1,
      "exp": "Tái bản DNA diễn ra trong nhân tế bào ở kì trung gian trước khi tế bào phân bào."
    },
    {
      "id": "b39_mc02",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Quá trình tái bản DNA diễn ra theo <strong>hai nguyên tắc</strong> cơ bản nào?",
      "opts": [
        "Nguyên tắc bổ sung và nguyên tắc bán bảo toàn",
        "Chỉ theo nguyên tắc bảo toàn hoàn toàn",
        "Nguyên tắc ngẫu nhiên không cần mạch khuôn",
        "Nguyên tắc bổ sung A–U, G–C"
      ],
      "ans": 0,
      "exp": "Mỗi DNA con tổng hợp theo NTBS ($A-T, G-C$) và gồm 1 mạch cũ của mẹ + 1 mạch mới tổng hợp (bán bảo toàn).",
      "svg": "bio_dna_rep_trans"
    },
    {
      "id": "b39_mc03",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Kết quả của <strong>1 lần tái bản</strong> từ 1 phân tử DNA mẹ là tạo ra:",
      "opts": [
        "2 phân tử DNA con giống nhau và giống mẹ",
        "2 phân tử RNA mạch đơn",
        "4 phân tử DNA con khác hẳn DNA mẹ",
        "1 phân tử DNA và 1 chuỗi polypeptide"
      ],
      "ans": 0,
      "exp": "Từ 1 DNA mẹ tạo ra 2 DNA con hoàn toàn giống nhau và giống DNA mẹ."
    },
    {
      "id": "b39_mc04",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Phiên mã</strong> là quá trình sinh học nào sau đây?",
      "opts": [
        "Tổng hợp phân tử RNA dựa trên mạch khuôn của gene",
        "Phân giải protein thành amino acid",
        "Tổng hợp chuỗi polypeptide tại ribosome",
        "Nhân đôi phân tử DNA tạo 2 DNA con"
      ],
      "ans": 0,
      "exp": "Phiên mã là quá trình tổng hợp các loại RNA (mRNA, tRNA, rRNA) từ 1 mạch gốc của gene nhờ enzyme RNA polymerase.",
      "svg": "bio_dna_rep_trans"
    },
    {
      "id": "b39_mc05",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong quá trình <strong>phiên mã</strong>, enzyme nào đóng vai trò chính vừa tháo xoắn cục bộ DNA vừa lắp ghép các nucleotide tự do tạo mạch RNA?",
      "opts": [
        "RNA polymerase",
        "Lipase",
        "Protease",
        "Amylase"
      ],
      "ans": 0,
      "exp": "Enzyme RNA polymerase xúc tác trượt dọc mạch gốc của gene để tổng hợp mạch RNA theo NTBS."
    },
    {
      "id": "b39_mc06",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguyên tắc bổ sung giữa <strong>mạch gốc DNA</strong> và <strong>mạch RNA</strong> trong quá trình phiên mã là:",
      "opts": [
        "$A_{\\text{gốc}} \\to C;\\; G_{\\text{gốc}} \\to U$",
        "$A_{\\text{gốc}} \\to G;\\; T_{\\text{gốc}} \\to C$",
        "$A_{\\text{gốc}} \\to U;\\; T_{\\text{gốc}} \\to A;\\; G_{\\text{gốc}} \\to C;\\; C_{\\text{gốc}} \\to G$",
        "$A_{\\text{gốc}} \\to T;\\; T_{\\text{gốc}} \\to A;\\; G_{\\text{gốc}} \\to C;\\; C_{\\text{gốc}} \\to G$"
      ],
      "ans": 2,
      "exp": "Bẫy phiên mã: Khi gặp A trên mạch khuôn DNA, môi trường cung cấp Uracil (U) — không phải T."
    },
    {
      "id": "b39_mc07",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Kĩ thuật phòng thí nghiệm dùng để nhân bản nhanh hàng triệu bản sao của một đoạn DNA đặc hiệu trong ống nghiệm (ứng dụng xét nghiệm y học, pháp y) có tên viết tắt là gì?",
      "opts": [
        "Kĩ thuật chưng cất phân đoạn",
        "Kĩ thuật điện phân nóng chảy",
        "Kĩ thuật PCR",
        "Kĩ thuật tráng bạc"
      ],
      "ans": 2,
      "exp": "PCR là phản ứng chuỗi polymerase mô phỏng tái bản DNA trong ống nghiệm để khuếch đại nhanh số lượng bản sao DNA."
    },
    {
      "id": "b39_mc08",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Điểm khác biệt cơ bản về <strong>số mạch làm khuôn</strong> giữa tái bản DNA và phiên mã là:",
      "opts": [
        "Tái bản chỉ dùng 1 mạch; phiên mã dùng cả 2 mạch",
        "Cả hai quá trình đều chỉ dùng 1 mạch",
        "Cả hai quá trình đều không cần mạch khuôn",
        "Tái bản dùng 2 mạch; phiên mã chỉ dùng 1 mạch gốc"
      ],
      "ans": 3,
      "exp": "Tái bản tạo 2 DNA mạch kép nên dùng cả 2 mạch khuôn; phiên mã tạo RNA mạch đơn nên chỉ dùng 1 mạch gốc."
    },
    {
      "id": "b39_mc09",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho một đoạn mạch gốc của gene có trình tự nucleotide là: <code>-T-A-C-G-G-A-T-C-A-</code>. Trình tự của phân tử <strong>mRNA</strong> được phiên mã từ đoạn mạch gốc này là:",
      "opts": [
        "<code>-A-U-G-C-C-U-A-G-U-</code>",
        "<code>-U-A-C-G-G-A-U-C-A-</code>",
        "<code>-A-U-G-G-G-U-A-G-U-</code>",
        "<code>-A-T-G-C-C-T-A-G-T-</code>"
      ],
      "ans": 0,
      "exp": "Áp dụng NTBS phiên mã ($T\\to A, A\\to U, C\\to G, G\\to C$): T→A, A→U, C→G, G→C, G→C, A→U, T→A, C→G, A→U."
    },
    {
      "id": "b39_mc10",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "TH",
      "q": "Ý nghĩa sinh học quan trọng nhất của quá trình <strong>tái bản DNA</strong> là gì?",
      "opts": [
        "Truyền đạt chính xác, ổn định TTDT qua các thế hệ",
        "Giảm số lượng DNA trong tế bào đi một nửa",
        "Làm thay đổi hoàn toàn cấu trúc gene qua mỗi lần phân bào",
        "Chuyển hóa DNA thành chất béo dự trữ"
      ],
      "ans": 0,
      "exp": "Nhờ NTBS và bán bảo toàn, DNA con giữ nguyên vẹn thông tin di truyền từ DNA mẹ."
    },
    {
      "id": "b39_mc11",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "TH",
      "q": "Từ $1$ phân tử DNA mẹ tiến hành tái bản liên tiếp <strong>$3$ lần</strong> thì tạo ra bao nhiêu phân tử DNA con, và trong số đó có bao nhiêu phân tử DNA con chứa 1 mạch cũ của DNA mẹ ban đầu?",
      "opts": [
        "$8$ phân tử DNA con và không có phân tử nào chứa mạch cũ",
        "$8$ phân tử DNA con, trong đó có $2$ phân tử chứa mạch cũ của mẹ",
        "$8$ phân tử DNA con và cả $8$ phân tử đều chứa mạch cũ",
        "$6$ phân tử DNA con, trong đó có $2$ phân tử chứa mạch cũ"
      ],
      "ans": 1,
      "exp": "Sau $k = 3$ lần tái bản tạo $2^3 = 8$ DNA con; 2 mạch cũ ban đầu luôn phân bố vào đúng 2 DNA con."
    },
    {
      "id": "b39_mc12",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "TH",
      "q": "Một phân tử mRNA có chiều dài $4080\\text{ \\AA}$ được phiên mã từ một gene. Tổng số nucleotide của phân tử mRNA đó ($rN$) và của gene ($N$) lần lượt là:",
      "opts": [
        "$rN = 600$ và $N = 1200$",
        "$rN = 2400$ và $N = 2400$",
        "$rN = 1200$ và $N = 2400$",
        "$rN = 2400$ và $N = 4800$"
      ],
      "ans": 2,
      "exp": "mRNA có 1 mạch đơn nên $rN = \\frac{L}{3,4} = \\frac{4080}{3,4} = 1200$ nu; gene có 2 mạch nên $N = 2rN = 2400$ nu."
    },
    {
      "id": "b39_mc13",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong quá trình tái bản DNA, giai đoạn đầu tiên diễn ra là gì?",
      "opts": [
        "Ribosome trượt dọc theo phân tử DNA",
        "Phân tử DNA bị cắt vụn thành các phân tử đường",
        "Enzyme cắt liên kết H làm DNA tháo xoắn tách 2 mạch",
        "Các amino acid nối với nhau tạo chuỗi polypeptide"
      ],
      "ans": 2,
      "exp": "3 giai đoạn tái bản: (1) Tháo xoắn tách 2 mạch $\\to$ (2) Tổng hợp mạch mới theo NTBS $\\to$ (3) Tạo 2 DNA con.",
      "svg": "bio_dna_rep_trans"
    },
    {
      "id": "b39_mc14",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "VD",
      "q": "Một đoạn DNA có tổng số $N = 2000$ nucleotide tái bản liên tiếp $3$ lần. Tổng số nucleotide tự do môi trường nội bào cần cung cấp là bao nhiêu?",
      "opts": [
        "$16\\,000$ nucleotide",
        "$14\\,000$ nucleotide",
        "$8\\,000$ nucleotide",
        "$6\\,000$ nucleotide"
      ],
      "ans": 1,
      "exp": "$N_{mt} = N \\cdot (2^k - 1) = 2000 \\cdot (2^3 - 1) = 2000 \\cdot 7 = 14\\,000$ nucleotide."
    },
    {
      "id": "b39_mc15",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gene có $A = 600$ và $G = 900$ nucleotide tiến hành tái bản liên tiếp $2$ lần. Số nucleotide loại A và loại G môi trường cần cung cấp lần lượt là:",
      "opts": [
        "$A_{mt} = 600$ và $G_{mt} = 900$",
        "$A_{mt} = 1800$ và $G_{mt} = 2700$",
        "$A_{mt} = 2400$ và $G_{mt} = 3600$",
        "$A_{mt} = 1200$ và $G_{mt} = 1800$"
      ],
      "ans": 1,
      "exp": "$A_{mt} = A(2^2 - 1) = 600 \\cdot 3 = 1800$; $G_{mt} = G(2^2 - 1) = 900 \\cdot 3 = 2700$."
    },
    {
      "id": "b39_mc16",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gene có tổng số $N = 2400$ nucleotide tiến hành <strong>phiên mã $4$ lần</strong>. Tổng số nucleotide tự do (ribonucleotide) môi trường nội bào cung cấp cho quá trình phiên mã này là:",
      "opts": [
        "$9600$ nucleotide",
        "$1200$ nucleotide",
        "$4800$ nucleotide",
        "$2400$ nucleotide"
      ],
      "ans": 2,
      "exp": "Mỗi phân tử mRNA có $rN = N/2 = 1200$ nu. Phiên mã 4 lần tạo 4 mRNA $\\Rightarrow rN_{mt} = 4 \\cdot 1200 = 4800$ nu."
    },
    {
      "id": "b39_mc17",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong quá trình <strong>phiên mã</strong>, phân tử nào sau đây được tổng hợp trực tiếp từ mạch gốc của gene?",
      "opts": [
        "Chuỗi polypeptide",
        "Phân tử RNA",
        "Chất béo dự trữ",
        "Phân tử DNA mạch kép mới"
      ],
      "ans": 1,
      "exp": "Phiên mã là quá trình tổng hợp phân tử RNA mạch đơn từ 1 mạch gốc của gene."
    },
    {
      "id": "b39_mc18",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "NB",
      "q": "Sau khi hoàn thành quá trình <strong>phiên mã</strong>, phân tử mRNA ở tế bào nhân thực di chuyển đi đâu để thực hiện dịch mã?",
      "opts": [
        "Rời khỏi nhân tế bào đi ra tế bào chất",
        "Thoát ra hẳn bên ngoài màng tế bào",
        "Ở lại mãi trong tâm động NST",
        "Phân hủy ngay thành đường glucose"
      ],
      "ans": 0,
      "exp": "mRNA được tổng hợp trong nhân rồi đi qua lỗ màng nhân ra tế bào chất gắn vào ribosome để dịch mã."
    },
    {
      "id": "b39_mc19",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "TH",
      "q": "Điểm giống nhau cơ bản giữa quá trình <strong>tái bản DNA</strong> và quá trình <strong>phiên mã tạo RNA</strong> ở sinh vật nhân thực là gì?",
      "opts": [
        "Đều tạo ra sản phẩm cuối cùng là hai phân tử DNA mạch kép",
        "Đều sử dụng cả hai mạch của DNA làm mạch khuôn tổng hợp",
        "Diễn ra trong nhân và tuân theo nguyên tắc bổ sung",
        "Đều sử dụng đơn phân Thymine (T) để lắp ghép mạch mới"
      ],
      "ans": 2,
      "exp": "Cả tái bản DNA và phiên mã ở sinh vật nhân thực đều diễn ra trong nhân dựa trên khuôn DNA và tuân theo nguyên tắc bổ sung."
    },
    {
      "id": "b39_mc20",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "TH",
      "q": "Một phân tử DNA mẹ tiến hành tái bản liên tiếp $5$ lần. Tổng số phân tử DNA con tạo thành là bao nhiêu?",
      "opts": [
        "$25$ phân tử",
        "$10$ phân tử",
        "$32$ phân tử",
        "$64$ phân tử"
      ],
      "ans": 2,
      "exp": "Số phân tử DNA con $= 2^k = 2^5 = 32$ phân tử."
    },
    {
      "id": "b39_mc21",
      "lessonId": "b39",
      "type": "mc",
      "lvl": "VD",
      "q": "Vì sao sau quá trình tái bản DNA, hai phân tử DNA con tạo thành luôn có trình tự nucleotide giống hệt nhau và giống hệt phân tử DNA mẹ ban đầu?",
      "opts": [
        "Nhờ phân tử DNA mẹ tự đứt đôi thành hai đoạn ngắn bằng nhau",
        "Nhờ tuân theo nguyên tắc bổ sung và bán bảo toàn",
        "Nhờ enzyme RNA polymerase chỉ sao chép một mạch duy nhất",
        "Nhờ ribosome trực tiếp lắp ghép các amino acid lên mạch cũ"
      ],
      "ans": 1,
      "exp": "Nguyên tắc bổ sung (A–T, G–C) và bán bảo toàn đảm bảo thông tin di truyền được sao chép chính xác sang cả 2 DNA con."
    },
    {
      "id": "b39_tf01",
      "lessonId": "b39",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình minh họa quá trình Tái bản DNA theo chạc chữ Y và quá trình Phiên mã:",
      "stmts": [
        {
          "t": "Trong phiên mã, mạch RNA mới tổng hợp rời khỏi mạch gốc DNA sau khi hoàn thành, còn 2 mạch DNA đóng xoắn trở lại.",
          "a": true
        },
        {
          "t": "Mỗi phân tử DNA con tạo thành có 1 mạch từ DNA mẹ và 1 mạch mới tổng hợp (nguyên tắc bán bảo toàn).",
          "a": true
        },
        {
          "t": "Trong quá trình phiên mã, loại nucleotide Thymine (T) của môi trường sẽ lắp bổ sung với Adenine (A) trên mạch gốc DNA.",
          "a": false
        },
        {
          "t": "Trong tái bản DNA, cả 2 mạch đơn của DNA mẹ đều đóng vai trò làm mạch khuôn.",
          "a": true
        }
      ],
      "exp": "Trong phiên mã tạo RNA, loại Uracil (U) — KHÔNG phải Thymine (T) — lắp bổ sung với A trên mạch gốc DNA.",
      "svg": "bio_dna_rep_trans"
    },
    {
      "id": "b39_tf02",
      "lessonId": "b39",
      "type": "tf",
      "lvl": "TH",
      "q": "Một phân tử DNA có $N = 1800$ nucleotide (trong đó $A = 360$) tiến hành tái bản liên tiếp $3$ lần:",
      "stmts": [
        {
          "t": "Sau 3 lần tái bản tạo ra tất cả $8$ phân tử DNA con hoàn toàn giống nhau.",
          "a": true
        },
        {
          "t": "Trong $8$ phân tử DNA con có $6$ phân tử được cấu tạo hoàn toàn từ các nucleotide mới của môi trường.",
          "a": true
        },
        {
          "t": "Số nucleotide loại A môi trường cung cấp là $2880$ nucleotide.",
          "a": false
        },
        {
          "t": "Tổng số nucleotide tự do môi trường cung cấp là $12\\,600$ nucleotide.",
          "a": true
        }
      ],
      "exp": "$A_{mt} = A(2^3 - 1) = 360 \\cdot 7 = 2520$ (không phải $360 \\cdot 8 = 2880$)."
    },
    {
      "id": "b39_tf03",
      "lessonId": "b39",
      "type": "tf",
      "lvl": "TH",
      "q": "Cho đoạn mạch gốc của một gene có số lượng từng loại nucleotide là: $A_1 = 200,\\; T_1 = 300,\\; G_1 = 400,\\; C_1 = 100$. Gene tiến hành phiên mã tạo 1 phân tử mRNA:",
      "stmts": [
        {
          "t": "Phân tử mRNA tạo thành có tổng số $1000$ nucleotide.",
          "a": true
        },
        {
          "t": "Chiều dài của phân tử mRNA bằng chiều dài của đoạn gene ($3400\\text{ \\AA}$).",
          "a": true
        },
        {
          "t": "Trên mRNA này có $rA = 200$ và $rU = 300$.",
          "a": false
        },
        {
          "t": "Số lượng từng loại nucleotide trên mRNA là: $rU = 200,\\; rA = 300,\\; rC = 400,\\; rG = 100$.",
          "a": true
        }
      ],
      "exp": "Theo NTBS phiên mã: $rU = A_1 = 200$ và $rA = T_1 = 300$ (ngược lại với phát biểu sai trong đề)."
    },
    {
      "id": "b39_tf04",
      "lessonId": "b39",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét ứng dụng thực tiễn của kĩ thuật <strong>PCR (nhân bản DNA trong ống nghiệm)</strong>:",
      "stmts": [
        {
          "t": "Kĩ thuật PCR được ứng dụng rộng rãi trong chẩn đoán nhanh bệnh truyền nhiễm (virus, vi khuẩn), xét nghiệm huyết thống và khoa học hình sự.",
          "a": true
        },
        {
          "t": "Kĩ thuật PCR chỉ dùng để nhân bản phân tử lipid, không dùng cho DNA.",
          "a": false
        },
        {
          "t": "Từ 1 đoạn DNA ban đầu, sau $10$ chu kì PCR tạo ra $2^{10} = 1024$ bản sao DNA.",
          "a": true
        },
        {
          "t": "PCR sử dụng nguyên tắc tái bản DNA với enzyme chịu nhiệt đặc biệt.",
          "a": true
        }
      ],
      "exp": "PCR (Polymerase Chain Reaction) là kĩ thuật đặc hiệu để khuếch đại (nhân bản) các đoạn DNA mục tiêu."
    },
    {
      "id": "b39_sa01",
      "lessonId": "b39",
      "type": "sa",
      "lvl": "NB",
      "q": "Từ $1$ phân tử DNA mẹ, sau $4$ lần tái bản liên tiếp sẽ tạo ra bao nhiêu phân tử DNA con?",
      "ans": "16",
      "exp": "Số phân tử DNA con $= 2^4 = 16$.",
      "unit": "phân tử"
    },
    {
      "id": "b39_sa02",
      "lessonId": "b39",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong số $16$ phân tử DNA con ở câu trên, có bao nhiêu phân tử DNA con được tạo thành <strong>hoàn toàn từ nguyên liệu mới</strong> của môi trường?",
      "ans": "14",
      "exp": "Có 2 phân tử chứa 1 mạch cũ của mẹ $\\Rightarrow$ số phân tử hoàn toàn mới $= 16 - 2 = 14$.",
      "unit": "phân tử"
    },
    {
      "id": "b39_sa03",
      "lessonId": "b39",
      "type": "sa",
      "lvl": "TH",
      "q": "Một phân tử DNA có $N = 1500$ nucleotide tiến hành tái bản $2$ lần. Tính tổng số nucleotide môi trường cung cấp.",
      "ans": "4500",
      "exp": "$N_{mt} = 1500 \\cdot (2^2 - 1) = 1500 \\cdot 3 = 4500$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b39_sa04",
      "lessonId": "b39",
      "type": "sa",
      "lvl": "TH",
      "q": "Một gene dài $5100\\text{ \\AA}$ tiến hành phiên mã tạo 1 phân tử mRNA. Phân tử mRNA này có bao nhiêu nucleotide?",
      "ans": "1500",
      "exp": "$rN = \\frac{L}{3,4} = \\frac{5100}{3,4} = 1500$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b39_sa05",
      "lessonId": "b39",
      "type": "sa",
      "lvl": "VD",
      "q": "Một gene có $A = 400$ và $G = 600$ nucleotide tái bản liên tiếp $3$ lần. Tính số nucleotide loại G môi trường cung cấp.",
      "ans": "4200",
      "exp": "$G_{mt} = 600 \\cdot (2^3 - 1) = 600 \\cdot 7 = 4200$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b39_sa06",
      "lessonId": "b39",
      "type": "sa",
      "lvl": "VD",
      "q": "Một gene có $N = 1800$ nucleotide tiến hành phiên mã $5$ lần. Tính tổng số ribonucleotide môi trường nội bào đã cung cấp.",
      "ans": "4500",
      "exp": "$rN = 1800/2 = 900 \\Rightarrow rN_{mt} = 5 \\cdot 900 = 4500$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b39_es01",
      "lessonId": "b39",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày 3 giai đoạn chính của quá trình <strong>tái bản DNA</strong>. Giải thích thế nào là <em>nguyên tắc bổ sung</em> và <em>nguyên tắc bán bảo toàn</em> trong tái bản DNA.",
      "rubric": [
        {
          "step": "3 giai đoạn: (1) Tháo xoắn, phá vỡ liên kết H tách 2 mạch đơn (chạc chữ Y); (2) Lắp ghép các nu tự do vào 2 mạch khuôn tạo mạch mới; (3) Hình thành 2 phân tử DNA con đóng xoắn giống hệt nhau và giống mẹ.",
          "pts": 0.5
        },
        {
          "step": "NTBS: A liên kết T, G liên kết C giữa mạch khuôn và mạch mới.",
          "pts": 0.25
        },
        {
          "step": "Nguyên tắc bán bảo toàn: Mỗi DNA con giữ lại 1 mạch cũ của DNA mẹ và tổng hợp 1 mạch mới.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b39_es02",
      "lessonId": "b39",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "So sánh điểm giống và khác nhau giữa quá trình <strong>Tái bản DNA</strong> và quá trình <strong>Phiên mã tạo RNA</strong> (về mạch khuôn, nguyên tắc bổ sung và sản phẩm tạo thành).",
      "rubric": [
        {
          "step": "Giống nhau: Đều diễn ra trong nhân tế bào (sinh vật nhân thực), đều sử dụng DNA làm khuôn và diễn ra theo nguyên tắc bổ sung.",
          "pts": 0.3
        },
        {
          "step": "Khác về mạch khuôn & NTBS: Tái bản dùng cả 2 mạch DNA làm khuôn ($A-T, G-C$); phiên mã chỉ dùng 1 mạch gốc của gene làm khuôn ($A_{\\text{gốc}} \\to U, T_{\\text{gốc}} \\to A, G-C$).",
          "pts": 0.4
        },
        {
          "step": "Khác về sản phẩm: Tái bản tạo 2 DNA con mạch kép giống mẹ; phiên mã tạo 1 phân tử RNA mạch đơn.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b39_es03",
      "lessonId": "b39",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Cho một đoạn mạch gốc của gene có trình tự nucleotide: <code>-A-T-G-C-C-A-T-A-G-G-C-T-</code>.<br/>a) Viết trình tự của đoạn mạch bổ sung tương ứng trên DNA.<br/>b) Viết trình tự của phân tử mRNA được phiên mã từ đoạn mạch gốc trên và đếm số lượng từng loại nucleotide của đoạn mRNA này.",
      "rubric": [
        {
          "step": "a) Mạch bổ sung DNA: <code>-T-A-C-G-G-T-A-T-C-C-G-A-</code>.",
          "pts": 0.4
        },
        {
          "step": "b) Mạch mRNA: <code>-U-A-C-G-G-U-A-U-C-C-G-A-</code>.",
          "pts": 0.4
        },
        {
          "step": "Đếm số lượng trên mRNA: $rA = 3,\\; rU = 3,\\; rG = 3,\\; rC = 3$ (tổng 12 nu).",
          "pts": 0.2
        }
      ]
    },
    {
      "id": "b39_es04",
      "lessonId": "b39",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một gene có chiều dài $L = 4080\\text{ \\AA}$, trong đó số nucleotide loại A chiếm $20\\%$. Gene tiến hành tái bản liên tiếp $3$ lần.<br/>a) Tính số lượng từng loại nucleotide của gene.<br/>b) Tính số lượng từng loại nucleotide tự do môi trường nội bào cần cung cấp cho cả 3 lần tái bản.",
      "rubric": [
        {
          "step": "a) $N = \\frac{2 \\cdot 4080}{3,4} = 2400$ nu. $A = T = 2400 \\cdot 20\\% = 480$ nu; $G = C = 1200 - 480 = 720$ nu.",
          "pts": 0.5
        },
        {
          "step": "b) Số lần tái bản $k = 3 \\Rightarrow (2^3 - 1) = 7$. $A_{mt} = T_{mt} = 480 \\cdot 7 = 3360$ nu; $G_{mt} = C_{mt} = 720 \\cdot 7 = 5040$ nu.",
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
