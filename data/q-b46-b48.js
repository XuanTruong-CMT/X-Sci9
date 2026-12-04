/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 7 (Gói 5.16): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 46, Bài 47, Bài 48)
 * Đường dẫn: data/q-b46-b48.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b46": [
    {
      "id": "b46_mc01",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "Bốn dạng cơ bản của <strong>đột biến cấu trúc nhiễm sắc thể</strong> là gì?",
      "opts": [
        "Thể ba, thể một, tam bội và tứ bội",
        "Mất 1 cặp nu, thêm 1 cặp nu, thay thế 1 cặp nu và dịch khung",
        "Mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn",
        "Nguyên phân, giảm phân, thụ tinh và liên kết"
      ],
      "ans": 2,
      "exp": "Đột biến cấu trúc NST gồm 4 dạng: mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn.",
      "svg": "bio_chrom_mutation"
    },
    {
      "id": "b46_mc02",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "Dạng đột biến cấu trúc NST nào làm <strong>giảm số lượng gene</strong> trên nhiễm sắc thể và thường gây hậu quả nghiêm trọng nhất (như hội chứng tiếng mèo kêu ở người do mất đoạn NST số 5)?",
      "opts": [
        "Chuyển đoạn tương hỗ",
        "Lặp đoạn NST",
        "Mất đoạn NST",
        "Đảo đoạn NST"
      ],
      "ans": 2,
      "exp": "Mất đoạn làm mất đi một nhóm gene nên thường gây chết hoặc giảm sức sống nghiêm trọng."
    },
    {
      "id": "b46_mc03",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "Cho một NST có trình tự các đoạn gene ban đầu là $A\\,B\\,C\\,D\\,E$. Sau đột biến, NST có trình tự $A\\,D\\,C\\,B\\,E$. Dạng đột biến cấu trúc NST nào đã xảy ra?",
      "opts": [
        "Đảo đoạn NST",
        "Chuyển đoạn NST",
        "Mất đoạn NST",
        "Lặp đoạn NST"
      ],
      "ans": 0,
      "exp": "Đoạn $B\\,C\\,D$ bị đứt ra, quay ngược $180^\\circ$ thành $D\\,C\\,B$ rồi nối lại $\\Rightarrow$ đảo đoạn.",
      "svg": "bio_chrom_mutation"
    },
    {
      "id": "b46_mc04",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Đột biến lệch bội (dị bội)</strong> là sự biến đổi số lượng NST xảy ra ở:",
      "opts": [
        "Cấu trúc của phân tử mRNA",
        "Tất cả các cặp NST theo bội số nguyên lần bộ đơn bội ($3n, 4n$)",
        "Trình tự một cặp nucleotide trên DNA",
        "Một hoặc một vài cặp NST tương đồng (VD: $2n+1,\\; 2n-1$)"
      ],
      "ans": 3,
      "exp": "Lệch bội chỉ thay đổi số lượng NST ở 1 hoặc vài cặp; còn đa bội tăng đều ở tất cả các cặp ($3n, 4n...$)."
    },
    {
      "id": "b46_mc05",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Hội chứng Down</strong> ở người là ví dụ điển hình của dạng đột biến số lượng NST nào?",
      "opts": [
        "Đột biến lệch bội thể ba",
        "Đột biến lặp đoạn NST số 5",
        "Đột biến lệch bội thể một ($2n - 1 = 45$ NST)",
        "Đột biến tam bội ($3n = 69$ NST)"
      ],
      "ans": 0,
      "exp": "Người mắc hội chứng Down có 3 chiếc NST ở cặp số 21 ($2n + 1 = 47$)."
    },
    {
      "id": "b46_mc06",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "Người mắc <strong>hội chứng Turner</strong> (nữ thấp bé, cổ ngắn, không có kinh nguyệt, vô sinh) có bộ NST bất thường như thế nào?",
      "opts": [
        "$2n - 1 = 45$ NST",
        "$2n + 1 = 47$ NST (3 NST số 21)",
        "$3n = 69$ NST",
        "$2n + 1 = 47$ NST (kí hiệu $44A + XXY$)"
      ],
      "ans": 0,
      "exp": "Hội chứng Turner là thể một nhiễm ở cặp NST giới tính ($XO$, tổng 45 NST)."
    },
    {
      "id": "b46_mc07",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Đột biến đa bội</strong> là sự tăng số lượng NST lên một số nguyên lần bộ đơn bội $n$ (lớn hơn $2n$, như $3n, 4n, 5n...$) ở tất cả các cặp NST. Đặc điểm hình thái nổi bật của thực vật đa bội là gì?",
      "opts": [
        "Cây còi cọc, lá nhỏ li ti và nhanh chết",
        "Không có thành tế bào cellulose",
        "Mất hoàn toàn khả năng quang hợp",
        "Tế bào to, cơ quan lớn, sinh trưởng mạnh"
      ],
      "ans": 3,
      "exp": "Thực vật đa bội có hàm lượng DNA tăng gấp bội nên quá trình tổng hợp chất hữu cơ mạnh, cơ quan sinh dưỡng to, năng suất cao."
    },
    {
      "id": "b46_mc08",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "Giống cây ăn quả nào sau đây là ứng dụng nổi tiếng của <strong>thể đa bội lẻ ($3n$ — không hạt)</strong> trong chọn giống nông nghiệp?",
      "opts": [
        "Đậu Hà Lan lưỡng bội ($2n$) hạt vàng",
        "Ngô lưỡng bội ($2n$)",
        "Lúa nước lưỡng bội ($2n$) nhiều hạt",
        "Dưa hấu $3n$ không hạt và chuối nhà $3n$"
      ],
      "ans": 3,
      "exp": "Cây tam bội ($3n$) giảm phân rối loạn không tạo được giao tử bình thường nên quả phát triển không có hạt (dưa hấu, nho, chuối không hạt)."
    },
    {
      "id": "b46_mc09",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong sản xuất bia, người ta sử dụng giống đại mạch mang dạng đột biến cấu trúc NST nào để làm tăng hoạt tính của enzyme amylase thủy phân tinh bột?",
      "opts": [
        "Đột biến đảo đoạn NST",
        "Đột biến mất đoạn NST",
        "Đột biến lệch bội thể một",
        "Đột biến lặp đoạn NST"
      ],
      "ans": 3,
      "exp": "Lặp đoạn làm tăng số bản sao của gene quy định enzyme amylase ở đại mạch nên tăng hoạt tính thủy phân tinh bột sản xuất bia."
    },
    {
      "id": "b46_mc10",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "TH",
      "q": "Cơ chế phát sinh <strong>hội chứng Down</strong> ($3$ NST số 21) trong quá trình sinh sản hữu tính là gì?",
      "opts": [
        "Cặp NST 21 không phân li khi giảm phân tạo 3 NST 21",
        "Cả 23 cặp NST đều không phân li trong giảm phân",
        "Do mất 1 cặp nucleotide trên NST số 21",
        "Do 2 tinh trùng bình thường cùng thụ tinh với 1 trứng"
      ],
      "ans": 0,
      "exp": "Giao tử đột biến $(n + 1 = 24)$ kết hợp giao tử bình thường $(n = 23)$ tạo hợp tử $(2n + 1 = 47)$ có 3 NST số 21."
    },
    {
      "id": "b46_mc11",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao <strong>dưa hấu tam bội ($3n$)</strong> lại không có hạt?",
      "opts": [
        "Vì quả dưa hấu tam bội chỉ chứa nước",
        "Vì dưa hấu tam bội không có hoa",
        "Bộ NST lẻ ($3n$) gây rối loạn giảm phân không tạo hạt",
        "Vì người trồng dùng dao cắt bỏ hết hạt từ khi hoa chưa nở"
      ],
      "ans": 2,
      "exp": "Số NST lẻ ($3n$) không thể bắt cặp đồng đều thành từng đôi khi giảm phân $\\Rightarrow$ bất thụ, quả phát triển không hạt."
    },
    {
      "id": "b46_mc12",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "TH",
      "q": "Dạng đột biến cấu trúc NST nào <strong>không làm thay đổi tổng số lượng gene</strong> trên NST nhưng làm thay đổi trật tự sắp xếp các gene?",
      "opts": [
        "Thể ba nhiễm ($2n + 1$)",
        "Mất đoạn NST",
        "Lặp đoạn NST",
        "Đảo đoạn NST"
      ],
      "ans": 3,
      "exp": "Đảo đoạn chỉ xoay ngược $180^\\circ$ một đoạn NST tại chỗ nên số lượng gene giữ nguyên, chỉ thay đổi trình tự phân bố."
    },
    {
      "id": "b46_mc13",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "TH",
      "q": "Bệnh <strong>ung thư bạch cầu tủy mạn tính</strong> ở người liên quan đến sự trao đổi đoạn giữa NST số 9 và NST số 22 (hai NST không tương đồng). Đây là dạng đột biến nào?",
      "opts": [
        "Đột biến đảo đoạn NST",
        "Đột biến đa bội",
        "Đột biến chuyển đoạn NST",
        "Đột biến lặp đoạn NST"
      ],
      "ans": 2,
      "exp": "Chuyển đoạn xảy ra giữa các NST không tương đồng (chuyển đoạn giữa NST 9 và 22 tạo NST Philadelphia gây bạch cầu tủy mạn)."
    },
    {
      "id": "b46_mc14",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở loài Cà chua có bộ NST lưỡng bội $2n = 24$. Số lượng NST trong tế bào sinh dưỡng của thể một ($2n - 1$), thể ba ($2n + 1$), thể tam bội ($3n$) và thể tứ bội ($4n$) lần lượt là:",
      "opts": [
        "$23,\\; 25,\\; 27,\\; 28$",
        "$22,\\; 26,\\; 36,\\; 48$",
        "$12,\\; 24,\\; 36,\\; 48$",
        "$23,\\; 25,\\; 36,\\; 48$"
      ],
      "ans": 3,
      "exp": "$n = 12 \\Rightarrow 2n - 1 = 23;\\; 2n + 1 = 25;\\; 3n = 36;\\; 4n = 48$."
    },
    {
      "id": "b46_mc15",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở loài Ngô ($2n = 20$), khi lai giữa cây tứ bội ($4n = 40$) với cây lưỡng bội ($2n = 20$), các giao tử bình thường kết hợp với nhau tạo ra hợp tử mang bộ NST nào?",
      "opts": [
        "Thể lưỡng bội ($2n = 20$ NST)",
        "Thể tứ bội ($4n = 40$ NST)",
        "Thể ba nhiễm ($2n + 1 = 21$ NST)",
        "Thể tam bội ($3n = 30$ NST)"
      ],
      "ans": 3,
      "exp": "Cây $4n$ cho giao tử $2n = 20$; cây $2n$ cho giao tử $n = 10 \\Rightarrow$ thụ tinh tạo hợp tử $3n = 30$ NST."
    },
    {
      "id": "b46_mc16",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở người, trong quá trình giảm phân ở người bố ($44A + XY$), cặp NST giới tính $XY$ không phân li ở Giảm phân I tạo ra giao tử mang cả $X$ và $Y$ ($22A + XY$). Nếu tinh trùng này thụ tinh với trứng bình thường ($22A + X$) sẽ tạo ra hợp tử phát triển thành người mắc hội chứng nào?",
      "opts": [
        "Hội chứng Turner ($44A + XO$, $45$ NST)",
        "Người nữ bình thường ($44A + XX$)",
        "Hội chứng Klinefelter",
        "Hội chứng Down ($3$ NST số 21)"
      ],
      "ans": 2,
      "exp": "$(22A + XY) + (22A + X) \\to (44A + XXY)$ là hội chứng Klinefelter (nam cao, tay chân dài, tinh hoàn nhỏ, vô sinh)."
    },
    {
      "id": "b46_mc17",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "Dạng đột biến cấu trúc NST nào xảy ra khi <strong>một đoạn NST được lặp lại một hay nhiều lần</strong> làm tăng số lượng bản sao của một số gene?",
      "opts": [
        "Đột biến mất đoạn NST",
        "Đột biến lặp đoạn NST",
        "Đột biến đảo đoạn NST",
        "Đột biến lệch bội"
      ],
      "ans": 1,
      "exp": "Lặp đoạn làm tăng số lượng gene trên NST (VD: lặp đoạn ở đại mạch tăng hoạt tính enzyme amylase)."
    },
    {
      "id": "b46_mc18",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "NB",
      "q": "Tế bào sinh dưỡng của người mắc <strong>hội chứng Klinefelter</strong> (nam cao, tay chân dài, tinh hoàn nhỏ, vô sinh) có bộ NST giới tính và tổng số NST là:",
      "opts": [
        "$44A + XXY$ ($47$ NST)",
        "$44A + XO$ ($45$ NST)",
        "$44A + XY$ ($46$ NST)",
        "$45A + XY$ ($47$ NST, 3 NST 21)"
      ],
      "ans": 0,
      "exp": "Hội chứng Klinefelter là lệch bội thể ba ở cặp NST giới tính ($XXY$, tổng $47$ NST)."
    },
    {
      "id": "b46_mc19",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong chọn giống cây ăn quả, những giống cây tam bội ($3n$) như dưa hấu không hạt, chuối nhà không hạt mang đặc điểm sinh học nổi bật nào?",
      "opts": [
        "Quả to, ngọt và bất thụ không có hạt do rối loạn giảm phân",
        "Quả rất nhỏ, chua và chứa gấp ba lần số hạt bình thường",
        "Có thể nhân giống dễ dàng bằng cách gieo hạt thu từ quả $3n$",
        "Chỉ có duy nhất một cặp nhiễm sắc thể bị thừa 1 chiếc"
      ],
      "ans": 0,
      "exp": "Thể tam bội ($3n$) có hàm lượng DNA tăng nên cơ quan sinh dưỡng to, nhưng bộ NST lẻ gây rối loạn giảm phân nên quả không hạt."
    },
    {
      "id": "b46_mc20",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "TH",
      "q": "Ở loài Ngô ($2n = 20$), tế bào sinh dưỡng của thể <strong>tam bội ($3n$)</strong> và thể <strong>ba nhiễm ($2n + 1$)</strong> chứa số lượng NST lần lượt là:",
      "opts": [
        "$60$ NST và $21$ NST",
        "$21$ NST và $30$ NST",
        "$30$ NST và $21$ NST",
        "$30$ NST và $40$ NST"
      ],
      "ans": 2,
      "exp": "$n = 10 \\Rightarrow 3n = 30$ NST; $2n + 1 = 20 + 1 = 21$ NST."
    },
    {
      "id": "b46_mc21",
      "lessonId": "b46",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong sản xuất nông nghiệp, giống dâu tằm <strong>tứ bội ($4n$)</strong> được người nông dân ưa chuộng nuôi tằm hơn giống lưỡng bội ($2n$) vì lí do nào?",
      "opts": [
        "Lá dâu tằm $4n$ to, dày, giàu dinh dưỡng cho tằm",
        "Cây dâu tằm $4n$ không có lá",
        "Cây dâu tằm $4n$ có kích thước siêu nhỏ",
        "Cây dâu tằm $4n$ không cần nước và ánh sáng"
      ],
      "ans": 0,
      "exp": "Thực vật đa bội chẵn ($4n$) có cơ quan sinh dưỡng (lá, thân, quả) to khỏe, sinh trưởng mạnh, năng suất cao."
    },
    {
      "id": "b46_tf01",
      "lessonId": "b46",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình họa phân biệt Đột biến cấu trúc và Đột biến số lượng NST:",
      "stmts": [
        {
          "t": "Đột biến số lượng NST gồm 2 dạng lớn: đột biến lệch bội và đột biến đa bội.",
          "a": true
        },
        {
          "t": "Mất đoạn NST làm giảm số lượng gene và thường gây hại nghiêm trọng cho sinh vật.",
          "a": true
        },
        {
          "t": "Thể đa bội là sự thay đổi số lượng NST chỉ xảy ra ở duy nhất 1 cặp NST tương đồng.",
          "a": false
        },
        {
          "t": "Đột biến cấu trúc NST gồm 4 dạng: mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn.",
          "a": true
        }
      ],
      "exp": "Thay đổi số lượng ở 1 hoặc vài cặp NST là LỆCH BỘI; còn ĐA BỘI là tăng đều ở TẤT CẢ các cặp NST ($3n, 4n...$).",
      "svg": "bio_chrom_mutation"
    },
    {
      "id": "b46_tf02",
      "lessonId": "b46",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét một số hội chứng di truyền do đột biến số lượng NST ở người ($2n = 46$):",
      "stmts": [
        {
          "t": "Hội chứng Down có $47$ NST (3 chiếc NST ở cặp số 21).",
          "a": true
        },
        {
          "t": "Hội chứng Klinefelter có $47$ NST (dư 1 NST giới tính, kí hiệu $XXY$).",
          "a": true
        },
        {
          "t": "Hội chứng Turner có $45$ NST (thiếu 1 NST giới tính, kí hiệu $XO$).",
          "a": true
        },
        {
          "t": "Cả 3 hội chứng trên đều thuộc nhóm đột biến đa bội ở người.",
          "a": false
        }
      ],
      "exp": "Cả Down ($2n+1$), Turner ($2n-1$) và Klinefelter ($2n+1$) đều thuộc nhóm đột biến LỆCH BỘI."
    },
    {
      "id": "b46_tf03",
      "lessonId": "b46",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét đặc điểm và ứng dụng của <strong>Đột biến đa bội</strong> trong nông nghiệp:",
      "stmts": [
        {
          "t": "Thể đa bội rất phổ biến ở thực vật nhưng rất hiếm gặp ở động vật bậc cao.",
          "a": true
        },
        {
          "t": "Dưa hấu tam bội ($3n$) được tạo ra bằng cách lai giữa dưa hấu tứ bội ($4n$) và dưa hấu lưỡng bội ($2n$).",
          "a": true
        },
        {
          "t": "Cây dưa hấu tam bội ($3n$) có thể tự trồng nhân giống dễ dàng bằng cách lấy hạt từ chính quả dưa $3n$ đó gieo xuống đất.",
          "a": false
        },
        {
          "t": "Dâu tằm tứ bội ($4n$) có lá to, dày, nhiều chất dinh dưỡng giúp nâng cao năng suất nuôi tằm.",
          "a": true
        }
      ],
      "exp": "Quả dưa hấu tam bội ($3n$) không có hạt (bất thụ), nên mỗi vụ phải tiếp tục lai tạo giữa bố mẹ $4n \\times 2n$."
    },
    {
      "id": "b46_tf04",
      "lessonId": "b46",
      "type": "tf",
      "lvl": "VD",
      "q": "Ở loài Đậu Hà Lan có bộ NST $2n = 14$ ($n = 7$):",
      "stmts": [
        {
          "t": "Thể tam bội ($3n$) có $21$ NST và thể tứ bội ($4n$) có $28$ NST.",
          "a": true
        },
        {
          "t": "Thể ba nhiễm ($2n + 1$) của đậu Hà Lan có $15$ NST trong mỗi tế bào sinh dưỡng.",
          "a": true
        },
        {
          "t": "Thể một nhiễm ($2n - 1$) của đậu Hà Lan có $13$ NST trong mỗi tế bào sinh dưỡng.",
          "a": true
        },
        {
          "t": "Một tế bào đậu Hà Lan có $16$ NST chắc chắn là thể đa bội.",
          "a": false
        }
      ],
      "exp": "$16$ không chia hết cho $n = 7$ nên đây là thể lệch bội ($2n + 2$ hoặc $2n + 1 + 1$), KHÔNG phải thể đa bội."
    },
    {
      "id": "b46_sa01",
      "lessonId": "b46",
      "type": "sa",
      "lvl": "NB",
      "q": "Đột biến cấu trúc NST gồm mấy dạng cơ bản (mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn)?",
      "ans": "4",
      "exp": "Gồm 4 dạng: mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn.",
      "unit": "dạng"
    },
    {
      "id": "b46_sa02",
      "lessonId": "b46",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong tế bào sinh dưỡng của người mắc <strong>hội chứng Down</strong> có tổng cộng bao nhiêu nhiễm sắc thể?",
      "ans": "47",
      "exp": "Người bình thường $2n = 46$; hội chứng Down ($2n + 1$) có $47$ NST (3 NST số 21).",
      "unit": "NST"
    },
    {
      "id": "b46_sa03",
      "lessonId": "b46",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong tế bào sinh dưỡng của người mắc <strong>hội chứng Turner ($XO$)</strong> có tổng cộng bao nhiêu nhiễm sắc thể?",
      "ans": "45",
      "exp": "Hội chứng Turner ($2n - 1$) có $45$ NST ($44A + XO$).",
      "unit": "NST"
    },
    {
      "id": "b46_sa04",
      "lessonId": "b46",
      "type": "sa",
      "lvl": "TH",
      "q": "Ở loài Lúa nước ($2n = 24$), tế bào sinh dưỡng của thể <strong>tứ bội ($4n$)</strong> chứa bao nhiêu nhiễm sắc thể?",
      "ans": "48",
      "exp": "$n = 12 \\Rightarrow 4n = 4 \\cdot 12 = 48$ NST.",
      "unit": "NST"
    },
    {
      "id": "b46_sa05",
      "lessonId": "b46",
      "type": "sa",
      "lvl": "VD",
      "q": "Ở loài Dưa hấu có $2n = 22$, tế bào sinh dưỡng của giống <strong>dưa hấu tam bội ($3n$) không hạt</strong> chứa bao nhiêu nhiễm sắc thể?",
      "ans": "33",
      "exp": "$n = 11 \\Rightarrow 3n = 3 \\cdot 11 = 33$ NST.",
      "unit": "NST"
    },
    {
      "id": "b46_sa06",
      "lessonId": "b46",
      "type": "sa",
      "lvl": "VD",
      "q": "Ở một loài thực vật có $2n = 16$. Một tế bào sinh dưỡng ở thể <strong>ba nhiễm ($2n + 1$)</strong> đang ở kì giữa của nguyên phân thì có bao nhiêu chromatid?",
      "ans": "34",
      "exp": "Thể ba nhiễm có $2n + 1 = 17$ NST kép $\\Rightarrow 17 \\cdot 2 = 34$ chromatid.",
      "unit": "chromatid"
    },
    {
      "id": "b46_es01",
      "lessonId": "b46",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu tên 4 dạng <strong>đột biến cấu trúc NST</strong>, lấy ví dụ minh họa sự biến đổi trên một NST gốc có trình tự $A\\,B\\,C\\,D\\,E$ và nêu ít nhất 2 ví dụ thực tế (tác hại hoặc ứng dụng).",
      "rubric": [
        {
          "step": "4 dạng minh họa trên gốc $A\\,B\\,C\\,D\\,E$: Mất đoạn ($A\\,B\\,D\\,E$); Lặp đoạn ($A\\,B\\,C\\,B\\,C\\,D\\,E$); Đảo đoạn ($A\\,D\\,C\\,B\\,E$); Chuyển đoạn (trao đổi đoạn với NST không tương đồng $M\\,N\\,P$).",
          "pts": 0.6
        },
        {
          "step": "2 ví dụ thực tế: Mất đoạn NST 5 gây hội chứng tiếng mèo kêu (hoặc chuyển đoạn 9–22 gây ung thư bạch cầu); Lặp đoạn ở đại mạch tăng hoạt tính amylase sản xuất bia.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b46_es02",
      "lessonId": "b46",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt <strong>đột biến lệch bội</strong> và <strong>đột biến đa bội</strong> về khái niệm, số lượng NST biến đổi và nêu ví dụ cụ thể cho từng loại.",
      "rubric": [
        {
          "step": "Đột biến lệch bội: Thay đổi số lượng NST ở 1 hoặc một vài cặp tương đồng ($2n+1, 2n-1...$). VD: Hội chứng Down ($47$ NST, 3 NST 21), Turner ($XO, 45$ NST).",
          "pts": 0.5
        },
        {
          "step": "Đột biến đa bội: Tăng số lượng NST lên bội số nguyên lần bộ đơn bội ($3n, 4n, 5n...$) ở tất cả các cặp NST. VD: Dưa hấu tam bội $3n$ không hạt, dâu tằm tứ bội $4n$.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b46_es03",
      "lessonId": "b46",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trình bày cơ chế phát sinh <strong>hội chứng Down</strong> ở người bằng sơ đồ lai đơn giản và giải thích vì sao phụ nữ không nên sinh con khi tuổi đã quá cao (trên 35 tuổi).",
      "rubric": [
        {
          "step": "Cơ chế (sơ đồ): $P$: Bố bình thường ($2n = 46$) $\\times$ Mẹ bình thường ($2n = 46$). Trong giảm phân (thường ở mẹ), cặp NST số 21 không phân li tạo trứng đột biến $(n + 1 = 24)$ chứa 2 NST số 21.",
          "pts": 0.4
        },
        {
          "step": "Thụ tinh với tinh trùng bình thường $(n = 23)$ tạo hợp tử $(2n + 1 = 47)$ có 3 NST số 21 $\\to$ Hội chứng Down.",
          "pts": 0.3
        },
        {
          "step": "Giải thích tuổi mẹ $> 35$: Tế bào trứng ở phụ nữ lớn tuổi đã trải qua thời gian dài lão hóa nên dễ xảy ra rối loạn không phân li cặp NST 21 khi giảm phân, làm tăng mạnh tỉ lệ sinh con mắc Down.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b46_es04",
      "lessonId": "b46",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Ở cây dưa hấu lưỡng bội ($2n = 22$), hãy giải thích quy trình tạo giống <strong>dưa hấu tam bội ($3n$) không hạt</strong> gồm 2 bước (tạo cây $4n$ rồi lai tạo $3n$) và giải thích vì sao quả dưa $3n$ vừa to, ngọt lại không có hạt.",
      "rubric": [
        {
          "step": "Bước 1: Xử lí hóa chất colchicine lên hạt nảy mầm/chồi cây lưỡng bội ($2n = 22$) để ngăn hình thành thoi phân bào, tạo cây tứ bội ($4n = 44$).",
          "pts": 0.35
        },
        {
          "step": "Bước 2: Cho lai cây tứ bội ($4n = 44$, giao tử $2n = 22$) với cây lưỡng bội ($2n = 22$, giao tử $n = 11$) $\\to$ tạo hạt/cây tam bội ($3n = 33$).",
          "pts": 0.35
        },
        {
          "step": "Giải thích: Cây $3n$ có hàm lượng DNA tăng nên quả to, ngọt; bộ NST lẻ ($3n$) không bắt cặp đồng đều khi giảm phân nên bất thụ, tạo quả không hạt.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b47": [
    {
      "id": "b47_mc01",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Bệnh di truyền nào sau đây ở người có nguyên nhân do <strong>đột biến gene lặn trên NST thường</strong> (biểu hiện da trắng, tóc trắng, mắt hồng, sợ ánh sáng)?",
      "opts": [
        "Tật hở khe môi – hàm",
        "Hội chứng Down",
        "Bệnh bạch tạng",
        "Hội chứng Turner"
      ],
      "ans": 2,
      "exp": "Bệnh bạch tạng do đột biến gene lặn trên NST thường làm cơ thể mất khả năng tổng hợp sắc tố melanin."
    },
    {
      "id": "b47_mc02",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Trường hợp nào sau đây được xếp vào nhóm <strong>tật di truyền</strong> (bất thường hình thái cơ quan xuất hiện ngay từ khi sinh ra) ở người?",
      "opts": [
        "Hở khe môi – hàm, dính ngón, thừa ngón",
        "Bệnh gãy xương do tai nạn giao thông",
        "Bệnh cảm cúm thông thường",
        "Bệnh ngộ độc thực phẩm"
      ],
      "ans": 0,
      "exp": "Sứt môi – hở hàm ếch, dính ngón, thừa ngón, bàn chân mất ngón là các tật di truyền hình thái bẩm sinh."
    },
    {
      "id": "b47_mc03",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Theo <strong>Luật Hôn nhân và Gia đình Việt Nam</strong> hiện hành, độ tuổi kết hôn hợp pháp của nam và nữ là:",
      "opts": [
        "Nam từ đủ 25 tuổi, nữ từ đủ 22 tuổi",
        "Cả nam và nữ đều từ đủ 16 tuổi trở lên",
        "Nam từ đủ 20 tuổi trở lên, nữ từ đủ 18 tuổi trở lên",
        "Nam từ đủ 18 tuổi trở lên, nữ từ đủ 16 tuổi trở lên"
      ],
      "ans": 2,
      "exp": "Luật HN&GĐ quy định nam từ đủ 20 tuổi, nữ từ đủ 18 tuổi để đảm bảo phát triển đầy đủ thể chất, tâm lí và chất lượng nòi giống."
    },
    {
      "id": "b47_mc04",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Luật Hôn nhân và Gia đình Việt Nam quy định <strong>cấm kết hôn</strong> giữa những người có họ trong phạm vi mấy đời?",
      "opts": [
        "Chỉ cấm trong 1 đời",
        "Trong phạm vi 10 đời",
        "Trong phạm vi 3 đời",
        "Không có quy định cấm kết hôn cận huyết"
      ],
      "ans": 2,
      "exp": "Cấm kết hôn giữa những người có dòng máu về trực hệ hoặc có họ trong phạm vi 3 đời để tránh suy thoái nòi giống."
    },
    {
      "id": "b47_mc05",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm bệnh/hội chứng di truyền nào sau đây ở người có nguyên nhân do <strong>đột biến số lượng NST</strong>?",
      "opts": [
        "Bệnh bạch tạng và Bệnh câm điếc bẩm sinh",
        "Bệnh cúm mùa và Sốt xuất huyết",
        "Bệnh thiếu máu hồng cầu hình liềm và Mù màu",
        "Hội chứng Down và Hội chứng Turner"
      ],
      "ans": 3,
      "exp": "Down (3 NST 21) và Turner ($XO$) là do đột biến lệch bội NST; bạch tạng, câm điếc, hồng cầu hình liềm là do đột biến gene.",
      "svg": "bio_chrom_mutation"
    },
    {
      "id": "b47_mc06",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Biện pháp y tế hiện đại nào giúp phát hiện sớm các bất thường nhiễm sắc thể (như hội chứng Down) ở thai nhi ngay trong thai kì?",
      "opts": [
        "Chỉ cần đo chiều cao của người mẹ",
        "Đợi sinh con ra rồi mới kiểm tra",
        "Sàng lọc trước sinh",
        "Uống thuốc kháng sinh liều cao"
      ],
      "ans": 2,
      "exp": "Tư vấn di truyền và sàng lọc trước sinh (NIPT, chọc ối, siêu âm) giúp phát hiện sớm dị tật NST."
    },
    {
      "id": "b47_mc07",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Cơ quan chuyên môn nào giúp các cặp đôi chuẩn bị kết hôn đánh giá nguy cơ sinh con mắc bệnh/tật di truyền dựa trên tiền sử bệnh gia đình (phả hệ) và xét nghiệm gene?",
      "opts": [
        "Trạm đăng kiểm xe cơ giới",
        "Cơ sở tư vấn di truyền và khám tiền hôn nhân",
        "Cửa hàng bán thuốc bảo vệ thực vật",
        "Trung tâm dự báo thời tiết"
      ],
      "ans": 1,
      "exp": "Khám sức khỏe tiền hôn nhân và tư vấn di truyền giúp phòng ngừa hiệu quả bệnh di truyền ở đời con."
    },
    {
      "id": "b47_mc08",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Biện pháp cộng đồng nào sau đây giúp <strong>hạn chế phát sinh mới</strong> các đột biến gây bệnh/tật di truyền ở người?",
      "opts": [
        "Xả rác thải hóa chất công nghiệp trực tiếp ra sông hồ",
        "Lạm dụng chụp tia X y tế không cần thiết cho phụ nữ mang thai",
        "Bảo vệ môi trường sạch, kiểm soát hóa chất và phóng xạ",
        "Khuyến khích kết hôn cận huyết trong họ hàng"
      ],
      "ans": 2,
      "exp": "Ngăn chặn tác nhân đột biến (phóng xạ, tia X, dioxin, hóa chất độc hại) là cách bảo vệ vốn gene loài người."
    },
    {
      "id": "b47_mc09",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "TH",
      "q": "Cơ sở di truyền học giải thích vì sao <strong>kết hôn cận huyết trong phạm vi 3 đời</strong> làm tăng vọt tỉ lệ sinh con mắc bệnh/tật di truyền bẩm sinh (lên tới 20–30%) là gì?",
      "opts": [
        "Kết hôn cận huyết làm mất toàn bộ NST giới tính của con",
        "Người cùng huyết thống dễ cùng mang allele lặn gây $aa$",
        "Kết hôn cận huyết làm tăng số lượng NST của con lên $3n$",
        "Kết hôn cận huyết trực tiếp tạo ra hàng nghìn đột biến gene mới ngay lập tức"
      ],
      "ans": 1,
      "exp": "Bẫy giải thích: Kết hôn gần KHÔNG tạo đột biến mới, mà làm tăng xác suất các allele lặn có hại sẵn có gặp nhau thành đồng hợp lặn $aa$!"
    },
    {
      "id": "b47_mc10",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "TH",
      "q": "Bệnh bạch tạng ở người do allele lặn $a$ trên NST thường quy định (allele trội $A$ quy định da bình thường). Một cặp vợ chồng đều có <strong>da bình thường</strong> nhưng sinh ra người con đầu lòng bị <strong>bệnh bạch tạng ($aa$)</strong>. Kiểu gene của cặp vợ chồng này chắc chắn là:",
      "opts": [
        "Cả bố và mẹ đều có kiểu gene dị hợp $Aa$",
        "Bố $AA$ và mẹ $Aa$",
        "Cả bố và mẹ đều đồng hợp trội $AA$",
        "Bố $AA$ và mẹ $aa$"
      ],
      "ans": 0,
      "exp": "Con bị bệnh có kiểu gene $aa$ phải nhận 1 allele $a$ từ bố và 1 allele $a$ từ mẹ; vì bố mẹ bình thường nên cả hai đều phải mang kiểu gene $Aa$."
    },
    {
      "id": "b47_mc11",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "TH",
      "q": "Ở cặp vợ chồng dị hợp $Aa \\times Aa$ (bệnh bạch tạng) nêu trên, nếu họ sinh thêm người con thứ hai thì xác suất để người con thứ hai <strong>bị bệnh bạch tạng</strong> là bao nhiêu?",
      "opts": [
        "$75\\%$ ($\\frac{3}{4}$)",
        "$0\\%$",
        "$50\\%$ ($\\frac{1}{2}$)",
        "$25\\%$ ($\\frac{1}{4}$)"
      ],
      "ans": 3,
      "exp": "$Aa \\times Aa \\to 1AA : 2Aa : 1aa \\Rightarrow$ xác suất sinh con bị bệnh ($aa$) là $\\frac{1}{4} = 25\\%$."
    },
    {
      "id": "b47_mc12",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong chiến tranh Việt Nam, chất độc màu da cam (chứa <strong>dioxin</strong>) mà quân đội Mĩ rải xuống đã để lại di chứng tật di truyền kéo dài qua nhiều thế hệ con cháu?",
      "opts": [
        "Vì dioxin chỉ gây dị ứng ngoài da tạm thời",
        "Dioxin gây đột biến tế bào sinh dục nên di truyền đời sau",
        "Vì dioxin làm tăng tỉ lệ sinh con trai",
        "Vì dioxin là một loại virus lây qua đường hô hấp"
      ],
      "ans": 1,
      "exp": "Dioxin gây tổn thương cấu trúc DNA và NST trong tế bào mầm sinh dục nên các đột biến truyền lại cho con cháu."
    },
    {
      "id": "b47_mc13",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "TH",
      "q": "Phụ nữ đang mang thai (đặc biệt trong 3 tháng đầu thai kì) cần tránh tiếp xúc với tia X, thuốc lá, rượu bia và các hóa chất độc hại vì lí do nào?",
      "opts": [
        "Vì các yếu tố đó chỉ làm mẹ tăng cân",
        "Để làm thay đổi giới tính của thai nhi",
        "Tránh phát sinh đột biến và rối loạn phân bào ở phôi",
        "Vì thai nhi không có quá trình nguyên phân"
      ],
      "ans": 2,
      "exp": "3 tháng đầu là giai đoạn phôi phân bào mạnh và biệt hóa các cơ quan trọng yếu nên cực kì nhạy cảm với tác nhân gây đột biến."
    },
    {
      "id": "b47_mc14",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "VD",
      "q": "Bệnh câm điếc bẩm sinh do allele lặn $a$ trên NST thường quy định. Một người chồng bị câm điếc bẩm sinh ($aa$) kết hôn với người vợ bình thường nhưng có bố của vợ bị câm điếc bẩm sinh. Xác suất để cặp vợ chồng này sinh con đầu lòng <strong>bị câm điếc bẩm sinh</strong> là:",
      "opts": [
        "$0\\%$",
        "$100\\%$",
        "$50\\%$",
        "$25\\%$"
      ],
      "ans": 2,
      "exp": "Vợ bình thường nhưng có bố bị bệnh ($aa$) nên vợ chắc chắn nhận 1 allele $a$ từ bố $\\Rightarrow$ vợ có kiểu gene $Aa$. Phép lai $aa \\times Aa \\to 50\\%\\; Aa$ (bình thường) : $50\\%\\; aa$ (bị bệnh)."
    },
    {
      "id": "b47_mc15",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "VD",
      "q": "Xác suất sinh con bị <strong>hội chứng Down</strong> tăng rất mạnh theo độ tuổi của người mẹ (ở tuổi 25 khoảng $1/1250$, ở tuổi 35 khoảng $1/350$, ở tuổi 45 lên tới khoảng $1/30$). So sánh nguy cơ sinh con mắc Down ở phụ nữ 45 tuổi so với phụ nữ 25 tuổi:",
      "opts": [
        "Chỉ cao hơn khoảng $1,5$ lần",
        "Thấp hơn một nửa",
        "Hoàn toàn bằng nhau",
        "Cao gấp hơn $40$ lần"
      ],
      "ans": 3,
      "exp": "Tỉ lệ $\\frac{1/30}{1/1250} = \\frac{1250}{30} \\approx 41,7$ lần (cao gấp hơn 40 lần)."
    },
    {
      "id": "b47_mc16",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "VD",
      "q": "Bệnh bạch tạng do allele lặn $a$ trên NST thường quy định. Một cặp vợ chồng bình thường có kiểu gene $Aa \\times Aa$. Xác suất để họ sinh được 1 người con <strong>trai bình thường</strong> (không bị bạch tạng) là bao nhiêu?",
      "opts": [
        "$25\\%$ ($\\frac{1}{4}$)",
        "$37,5\\%$ ($\\frac{3}{8}$)",
        "$12,5\\%$ ($\\frac{1}{8}$)",
        "$75\\%$ ($\\frac{3}{4}$)"
      ],
      "ans": 1,
      "exp": "Xác suất con bình thường ($A\\_$) $= \\frac{3}{4}$; xác suất sinh con trai $= \\frac{1}{2}$. Do hai sự kiện độc lập: $P = \\frac{3}{4} \\cdot \\frac{1}{2} = \\frac{3}{8} = 37,5\\%$."
    },
    {
      "id": "b47_mc17",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Đặc điểm biểu hiện bên ngoài dễ nhận thấy nhất của người mắc <strong>bệnh bạch tạng</strong> là gì?",
      "opts": [
        "Mắt xếch, cổ ngắn, trí tuệ chậm phát triển",
        "Da, tóc trắng nhợt, mắt hồng, sợ ánh sáng",
        "Khe hở ở môi trên",
        "Bàn tay thừa 1 ngón"
      ],
      "ans": 1,
      "exp": "Bệnh bạch tạng do đột biến gene lặn làm mất khả năng tổng hợp sắc tố melanin ở da, tóc và mắt."
    },
    {
      "id": "b47_mc18",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "NB",
      "q": "Kĩ thuật y học nào sử dụng <strong>mẫu máu của người mẹ mang thai</strong> để phân tích DNA tự do của thai nhi nhằm sàng lọc sớm hội chứng Down mà không xâm lấn thai nhi?",
      "opts": [
        "Xét nghiệm sàng lọc trước sinh không xâm lấn",
        "Xét nghiệm nhóm máu ABO",
        "Đo cân nặng người mẹ",
        "Chụp phim X-quang liều cao"
      ],
      "ans": 0,
      "exp": "NIPT phân tích cfDNA của thai nhi trong máu mẹ giúp phát hiện sớm lệch bội NST (như Down) rất an toàn và chính xác."
    },
    {
      "id": "b47_mc19",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "TH",
      "q": "Phương pháp <strong>nghiên cứu phả hệ</strong> (theo dõi sự di truyền một tính trạng qua nhiều thế hệ trong một dòng họ) giúp các bác sĩ tư vấn di truyền xác định điều gì?",
      "opts": [
        "Thay đổi trực tiếp màu mắt của thai nhi",
        "Xác định quy luật di truyền và dự đoán rủi ro đời con",
        "Chữa khỏi hoàn toàn bệnh cảm cúm",
        "Tạo ra giống cây trồng mới"
      ],
      "ans": 1,
      "exp": "Phả hệ là phương pháp kinh điển của Di truyền học người để xác định quy luật di truyền của bệnh/tật và tính rủi ro."
    },
    {
      "id": "b47_mc20",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "TH",
      "q": "Bệnh bạch tạng do allele lặn $a$ trên NST thường quy định. Nếu một người bố bị bạch tạng ($aa$) kết hôn với một người mẹ đồng hợp trội bình thường ($AA$) thì các con sinh ra có kiểu hình như thế nào?",
      "opts": [
        "$75\\%$ bình thường : $25\\%$ bạch tạng",
        "$100\\%$ con đều bị bạch tạng",
        "$50\\%$ bình thường : $50\\%$ bạch tạng",
        "$100\\%$ con đều bình thường"
      ],
      "ans": 3,
      "exp": "$aa \\times AA \\to 100\\%\\; Aa$ (biểu hiện kiểu hình bình thường nhưng mang 1 allele lặn $a$)."
    },
    {
      "id": "b47_mc21",
      "lessonId": "b47",
      "type": "mc",
      "lvl": "VD",
      "q": "Bệnh câm điếc bẩm sinh do allele lặn $a$ trên NST thường quy định. Một cặp vợ chồng bình thường đều mang kiểu gene dị hợp ($Aa \\times Aa$). Xác suất để họ sinh được 1 người con <strong>không bị bệnh</strong> là bao nhiêu?",
      "opts": [
        "$100\\%$",
        "$75\\%$ ($\\frac{3}{4}$)",
        "$50\\%$ ($\\frac{1}{2}$)",
        "$25\\%$ ($\\frac{1}{4}$)"
      ],
      "ans": 1,
      "exp": "$Aa \\times Aa \\to 1AA : 2Aa : 1aa \\Rightarrow$ tỉ lệ con bình thường ($AA, Aa$) chiếm $\\frac{3}{4} = 75\\%$."
    },
    {
      "id": "b47_tf01",
      "lessonId": "b47",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét sự phân biệt giữa Bệnh di truyền và Tật di truyền ở người:",
      "stmts": [
        {
          "t": "Bệnh bạch tạng có thể lây truyền từ người này sang người khác khi bắt tay hoặc dùng chung bát đũa.",
          "a": false
        },
        {
          "t": "Hội chứng Down (3 NST 21) và hội chứng Turner ($XO$) là các bệnh/hội chứng do đột biến số lượng NST.",
          "a": true
        },
        {
          "t": "Bệnh bạch tạng và câm điếc bẩm sinh là các bệnh di truyền do đột biến gene.",
          "a": true
        },
        {
          "t": "Tật hở khe môi – hàm (sứt môi), tật dính ngón hoặc thừa ngón là các tật di truyền bẩm sinh.",
          "a": true
        }
      ],
      "exp": "Bệnh di truyền chỉ truyền từ thế hệ trước sang thế hệ sau qua tế bào sinh dục, KHÔNG lây nhiễm qua tiếp xúc thông thường.",
      "svg": "bio_chrom_mutation"
    },
    {
      "id": "b47_tf02",
      "lessonId": "b47",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét cơ sở khoa học di truyền của Luật Hôn nhân và Gia đình Việt Nam:",
      "stmts": [
        {
          "t": "Quy định cấm kết hôn trong phạm vi 3 đời nhằm giảm nguy cơ các allele đột biến lặn có hại gặp nhau thành đồng hợp lặn gây bệnh.",
          "a": true
        },
        {
          "t": "Quy định nam từ đủ 20 tuổi, nữ từ đủ 18 tuổi mới được kết hôn giúp đảm bảo sự trưởng thành toàn diện và sinh con khỏe mạnh.",
          "a": true
        },
        {
          "t": "Quy định chế độ hôn nhân một vợ một chồng và nghiêm cấm lựa chọn giới tính thai nhi phù hợp với tỉ lệ nam : nữ tự nhiên $1:1$.",
          "a": true
        },
        {
          "t": "Kết hôn cận huyết trong phạm vi 3 đời hoàn toàn không làm thay đổi xác suất sinh con mắc bệnh di truyền.",
          "a": false
        }
      ],
      "exp": "Kết hôn cận huyết làm tăng tỉ lệ con sinh ra mắc bệnh di truyền, dị tật bẩm sinh lên rất cao (20–30%)."
    },
    {
      "id": "b47_tf03",
      "lessonId": "b47",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các biện pháp phòng ngừa và hạn chế bệnh, tật di truyền trong cộng đồng:",
      "stmts": [
        {
          "t": "Không sử dụng bừa bãi hóa chất bảo vệ thực vật, bảo vệ môi trường không bị ô nhiễm phóng xạ và hóa chất độc.",
          "a": true
        },
        {
          "t": "Sàng lọc trước sinh (siêu âm, NIPT, chọc ối) giúp phát hiện sớm các bất thường NST ở thai nhi.",
          "a": true
        },
        {
          "t": "Khám sức khỏe tiền hôn nhân và tư vấn di truyền giúp các cặp đôi biết trước nguy cơ di truyền cho con.",
          "a": true
        },
        {
          "t": "Nên khuyến khích phụ nữ sinh con sau 45 tuổi để giảm tối đa nguy cơ mắc hội chứng Down.",
          "a": false
        }
      ],
      "exp": "Phụ nữ sinh con sau 35–45 tuổi có nguy cơ sinh con mắc hội chứng Down tăng rất cao."
    },
    {
      "id": "b47_tf04",
      "lessonId": "b47",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét phả hệ một gia đình về bệnh bạch tạng (allele $A$: bình thường trội hoàn toàn so với $a$: bạch tạng): Ông nội và bà nội đều bình thường, sinh ra người bố bị bạch tạng ($aa$). Người bố kết hôn với người mẹ bình thường thuần chủng ($AA$):",
      "stmts": [
        {
          "t": "Các người con của cặp vợ chồng này không hề mang allele gây bệnh bạch tạng trong kiểu gene.",
          "a": false
        },
        {
          "t": "Cả ông nội và bà nội đều có kiểu gene dị hợp $Aa$.",
          "a": true
        },
        {
          "t": "Tất cả các người con của cặp vợ chồng ($aa \\times AA$) đều có kiểu gene $Aa$.",
          "a": true
        },
        {
          "t": "Tất cả các người con của cặp vợ chồng này đều biểu hiện kiểu hình da bình thường (không bị bạch tạng).",
          "a": true
        }
      ],
      "exp": "Tuy biểu hiện bình thường nhưng các con đều có kiểu gene dị hợp $Aa$ (mang 1 allele lặn $a$ nhận từ bố)."
    },
    {
      "id": "b47_sa01",
      "lessonId": "b47",
      "type": "sa",
      "lvl": "NB",
      "q": "Theo Luật Hôn nhân và Gia đình Việt Nam, nữ giới từ đủ bao nhiêu tuổi trở lên mới được phép kết hôn?",
      "ans": "18",
      "exp": "Nữ từ đủ 18 tuổi trở lên, nam từ đủ 20 tuổi trở lên.",
      "unit": "tuổi"
    },
    {
      "id": "b47_sa02",
      "lessonId": "b47",
      "type": "sa",
      "lvl": "NB",
      "q": "Theo Luật Hôn nhân và Gia đình Việt Nam, nam giới từ đủ bao nhiêu tuổi trở lên mới được phép kết hôn?",
      "ans": "20",
      "exp": "Nam từ đủ 20 tuổi trở lên.",
      "unit": "tuổi"
    },
    {
      "id": "b47_sa03",
      "lessonId": "b47",
      "type": "sa",
      "lvl": "NB",
      "q": "Luật Hôn nhân và Gia đình Việt Nam cấm kết hôn giữa những người có họ trong phạm vi mấy đời?",
      "ans": "3",
      "exp": "Cấm kết hôn cận huyết trong phạm vi 3 đời.",
      "unit": "đời"
    },
    {
      "id": "b47_sa04",
      "lessonId": "b47",
      "type": "sa",
      "lvl": "TH",
      "q": "Một cặp vợ chồng đều bình thường nhưng mang gene lặn gây bệnh bạch tạng ($Aa \\times Aa$). Xác suất sinh con bị bệnh bạch tạng ($aa$) là bao nhiêu phần trăm (%)?",
      "ans": "25",
      "exp": "$Aa \\times Aa \\to 25\\%\\; aa$ bị bệnh.",
      "unit": "%"
    },
    {
      "id": "b47_sa05",
      "lessonId": "b47",
      "type": "sa",
      "lvl": "VD",
      "q": "Một người bố bị bệnh bạch tạng ($aa$) kết hôn với người mẹ bình thường mang gene bệnh ($Aa$). Xác suất sinh con có kiểu hình <strong>bình thường</strong> của cặp vợ chồng này là bao nhiêu phần trăm (%)?",
      "ans": "50",
      "exp": "$aa \\times Aa \\to 50\\%\\; Aa$ (bình thường) : $50\\%\\; aa$ (bị bệnh).",
      "unit": "%"
    },
    {
      "id": "b47_sa06",
      "lessonId": "b47",
      "type": "sa",
      "lvl": "VD",
      "q": "Với cặp vợ chồng dị hợp $Aa \\times Aa$ (bệnh bạch tạng), xác suất để họ sinh được một người con <strong>gái bị bệnh bạch tạng</strong> là bao nhiêu phần trăm (%)?",
      "ans": "12,5",
      "exp": "$P = P(aa) \\cdot P(\\text{gái}) = \\frac{1}{4} \\cdot \\frac{1}{2} = \\frac{1}{8} = 12,5\\%$.",
      "unit": "%"
    },
    {
      "id": "b47_es01",
      "lessonId": "b47",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt <strong>bệnh di truyền</strong> và <strong>tật di truyền</strong> ở người; kể tên ít nhất 2 ví dụ cho mỗi loại và nêu nguyên nhân gây phát sinh chúng.",
      "rubric": [
        {
          "step": "Bệnh di truyền: Rối loạn chức năng sinh lí/chuyển hóa (VD: hội chứng Down, Turner do ĐB NST; bệnh bạch tạng, câm điếc bẩm sinh, hồng cầu hình liềm do ĐB gene).",
          "pts": 0.4
        },
        {
          "step": "Tật di truyền: Bất thường hình thái cơ quan xuất hiện ngay khi sinh (VD: hở khe môi – hàm, dính ngón, thừa ngón).",
          "pts": 0.35
        },
        {
          "step": "Nguyên nhân: Do đột biến gene hoặc đột biến NST phát sinh tự phát hoặc do tác nhân vật lí (phóng xạ, tia X), hóa học (dioxin, thuốc trừ sâu), sinh học (virus).",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b47_es02",
      "lessonId": "b47",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích cơ sở khoa học di truyền của 2 quy định quan trọng trong Luật Hôn nhân và Gia đình Việt Nam: (1) Cấm kết hôn trong phạm vi 3 đời; (2) Quy định độ tuổi kết hôn (nam $\\ge 20$, nữ $\\ge 18$) và cấm chọn giới tính thai nhi.",
      "rubric": [
        {
          "step": "(1) Cấm kết hôn trong phạm vi 3 đời: Người cùng huyết thống dễ cùng mang các allele đột biến lặn có hại giống nhau; kết hôn gần làm tăng vọt tỉ lệ đồng hợp lặn $aa$ gây bệnh/dị tật bẩm sinh, suy thoái nòi giống.",
          "pts": 0.5
        },
        {
          "step": "(2) Độ tuổi kết hôn giúp bố mẹ đủ trưởng thành về thể chất/tâm lí, giảm rủi ro thai sản; cấm chọn giới tính thai nhi bảo vệ cân bằng tỉ lệ nam : nữ tự nhiên $1:1$.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b47_es03",
      "lessonId": "b47",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Đề xuất 4 biện pháp cụ thể giúp hạn chế phát sinh và phòng ngừa bệnh, tật di truyền ở người (ở cả góc độ gia đình và cộng đồng).",
      "rubric": [
        {
          "step": "(1) Khám sức khỏe tiền hôn nhân và tư vấn di truyền y học (lập phả hệ, xét nghiệm gene) trước khi kết hôn và sinh con.",
          "pts": 0.25
        },
        {
          "step": "(2) Thực hiện sàng lọc trước sinh (siêu âm, NIPT, chọc ối) trong thai kì; phụ nữ nên sinh con ở độ tuổi phù hợp (tránh quá trẻ hoặc quá lớn tuổi $> 35$).",
          "pts": 0.25
        },
        {
          "step": "(3) Tuân thủ Luật Hôn nhân và Gia đình (không kết hôn cận huyết trong phạm vi 3 đời).",
          "pts": 0.25
        },
        {
          "step": "(4) Bảo vệ môi trường sống trong sạch, hạn chế tiếp xúc hóa chất độc hại, thuốc trừ sâu, tia phóng xạ; đấu tranh chống vũ khí hạt nhân/hóa học.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b47_es04",
      "lessonId": "b47",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Ở người, bệnh bạch tạng do allele lặn $a$ nằm trên NST thường quy định, allele trội $A$ quy định da bình thường. Một cặp vợ chồng (An và Bình) đều có da bình thường, nhưng em gái của An bị bạch tạng (bố mẹ An đều bình thường) và bố của Bình bị bạch tạng.<br/>a) Xác định kiểu gene của Bình và khả năng (xác suất) kiểu gene của An.<br/>b) Tính xác suất để cặp vợ chồng An – Bình sinh người con đầu lòng bị bệnh bạch tạng.",
      "rubric": [
        {
          "step": "a) Bố của Bình bị bạch tạng ($aa$), Bình bình thường nên Bình chắc chắn nhận $a$ từ bố $\\Rightarrow$ kiểu gene của Bình là $Aa$ ($100\\%$).",
          "pts": 0.35
        },
        {
          "step": "Em gái An bị bạch tạng ($aa$) mà bố mẹ An bình thường $\\Rightarrow$ bố mẹ An đều là $Aa \\times Aa$. Do An bình thường nên An có tỉ lệ kiểu gene là $\\frac{1}{3}AA : \\frac{2}{3}Aa$.",
          "pts": 0.35
        },
        {
          "step": "b) Để sinh con bị bạch tạng ($aa$), An phải có kiểu gene $Aa$ (xác suất $\\frac{2}{3}$) và phép lai $Aa \\times Aa$ cho con $aa$ (xác suất $\\frac{1}{4}$). Vậy xác suất cần tìm $= \\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{6} \\approx 16,67\\%$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b48": [
    {
      "id": "b48_mc01",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong nông nghiệp, giống <strong>Ngô Bt</strong> (ngô biến đổi gene) được tạo ra bằng cách chuyển gene từ vi khuẩn <em>Bacillus thuringiensis</em> vào cây ngô nhằm mang lại đặc tính quý nào?",
      "opts": [
        "Tạo hạt ngô màu xanh dương",
        "Giúp cây ngô sống hoàn toàn không cần nước",
        "Khả năng phát sáng vào ban đêm",
        "Kháng sâu đục thân, giảm phun thuốc trừ sâu"
      ],
      "ans": 3,
      "exp": "Ngô Bt tổng hợp protein diệt sâu đục thân đặc hiệu (an toàn với người) giúp giảm chi phí và ô nhiễm thuốc trừ sâu."
    },
    {
      "id": "b48_mc02",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "Giống <strong>Lúa vàng (Golden Rice)</strong> là thành tựu nổi tiếng của công nghệ di truyền trong nông nghiệp nhằm bổ sung dưỡng chất nào cho người dân các nước đang phát triển?",
      "opts": [
        "Vitamin D tổng hợp từ sắt",
        "Chất béo bão hòa động vật",
        "Kim loại nặng chì",
        "$\\beta$-carotene"
      ],
      "ans": 3,
      "exp": "Lúa vàng được chuyển gene tổng hợp $\\beta$-carotene ngay trong nội nhũ hạt gạo giúp khắc phục tình trạng thiếu vitamin A."
    },
    {
      "id": "b48_mc03",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong y học và dược phẩm, ứng dụng kinh điển của công nghệ DNA tái tổ hợp là chuyển gene người vào vi khuẩn <em>E. coli</em> để sản xuất lượng lớn hormone nào chữa bệnh tiểu đường?",
      "opts": [
        "Tinh bột ngô",
        "Hormone Insulin",
        "Chất diệp lục",
        "Kháng sinh Penicillin"
      ],
      "ans": 1,
      "exp": "Chuyển gene tổng hợp insulin của người vào vi khuẩn <em>E. coli</em> giúp sản xuất insulin tinh khiết, giá thành thấp với quy mô công nghiệp."
    },
    {
      "id": "b48_mc04",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "Kĩ thuật phân tích <strong>dấu vân tay DNA</strong> (kết hợp nhân bản PCR) được ứng dụng rộng rãi trong lĩnh vực pháp y nhằm mục đích nào sau đây?",
      "opts": [
        "Thay đổi màu mắt của người trưởng thành",
        "Chữa khỏi ngay lập tức bệnh gãy xương",
        "Xác định huyết thống, hài cốt và truy tìm thủ phạm",
        "Dự báo động đất và sóng thần"
      ],
      "ans": 2,
      "exp": "Tính đặc thù của trình tự DNA từng cá thể giúp giám định pháp y và huyết thống đạt độ chính xác cực cao.",
      "svg": "bio_dna_rep_trans"
    },
    {
      "id": "b48_mc05",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong xử lí ô nhiễm môi trường biển, các nhà khoa học đã ứng dụng công nghệ di truyền tạo ra chủng sinh vật nào để xử lí <strong>sự cố tràn dầu</strong>?",
      "opts": [
        "Giống lúa nước mọc dưới đáy đại dương",
        "Chủng vi khuẩn biến đổi gene phân hủy dầu tràn",
        "Giống cá voi ăn nhựa",
        "Vi khuẩn tổng hợp thêm dầu thô"
      ],
      "ans": 1,
      "exp": "Vi khuẩn biến đổi gene (như chi <em>Pseudomonas</em> cải biến) phân giải nhanh dầu tràn thành các chất ít độc hại hơn."
    },
    {
      "id": "b48_mc06",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Vaccine mRNA</strong> phòng chống dịch bệnh truyền nhiễm hoạt động theo nguyên lí hiện đại nào?",
      "opts": [
        "Thay đổi toàn bộ bộ NST của người tiêm",
        "Tiêm trực tiếp toàn bộ virus sống cực độc vào máu",
        "Chỉ cung cấp đường glucose cho cơ thể",
        "Đưa mRNA vào tế bào tạo kháng nguyên kích thích miễn dịch"
      ],
      "ans": 3,
      "exp": "Vaccine mRNA hướng dẫn tế bào tạo protein bề mặt vô hại của virus để huấn luyện hệ miễn dịch mà không gây bệnh."
    },
    {
      "id": "b48_mc07",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Liệu pháp gene</strong> trong y học hiện đại là phương pháp điều trị bệnh di truyền bằng cách nào?",
      "opts": [
        "Uống thật nhiều nước muối",
        "Chỉ dùng thuốc giảm đau tạm thời",
        "Thay thế hoặc sửa chữa trực tiếp gene gây bệnh",
        "Phẫu thuật cắt bỏ toàn bộ tế bào máu"
      ],
      "ans": 2,
      "exp": "Liệu pháp gene tác động trực tiếp vào nguyên nhân gốc rễ ở cấp độ phân tử DNA."
    },
    {
      "id": "b48_mc08",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Đạo đức sinh học</strong> trong ứng dụng công nghệ di truyền có vai trò quan trọng nào sau đây?",
      "opts": [
        "Cấm hoàn toàn mọi nghiên cứu khoa học về DNA và y học",
        "Cho phép chỉnh sửa tự do mọi đặc điểm phôi người không cần kiểm soát",
        "Chỉ áp dụng cho ngành xây dựng cầu đường",
        "Đánh giá lợi ích – rủi ro, đảm bảo an toàn và nhân đạo"
      ],
      "ans": 3,
      "exp": "Đạo đức sinh học giúp định hướng công nghệ di truyền phát triển an toàn, minh bạch và phục vụ lợi ích nhân loại."
    },
    {
      "id": "b48_mc09",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "TH",
      "q": "Cơ sở khoa học phân tử nào cho phép các nhà khoa học chuyển được một <strong>gene của người</strong> (như gene insulin) vào <strong>vi khuẩn <em>E. coli</em></strong> mà vi khuẩn vẫn tổng hợp được đúng chuỗi polypeptide insulin của người?",
      "opts": [
        "Vì mã di truyền có tính phổ biến",
        "Vì vi khuẩn <em>E. coli</em> có bộ NST $2n = 46$ giống hệt người",
        "Vì vi khuẩn tự động biến thành tế bào người",
        "Vì protein của người không cần ribosome tổng hợp"
      ],
      "ans": 0,
      "exp": "Tính phổ biến của mã di truyền giúp bộ máy phiên mã – dịch mã của vi khuẩn đọc đúng thông tin trên gene người."
    },
    {
      "id": "b48_mc10",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong sản xuất dược phẩm sinh học (như insulin), người ta lại ưu tiên chọn <strong>vi khuẩn <em>E. coli</em></strong> làm tế bào nhận gene tái tổ hợp thay vì dùng tế bào động vật lớn?",
      "opts": [
        "Vì vi khuẩn chỉ sống được trong chân không",
        "Vì vi khuẩn không có DNA",
        "Vi khuẩn sinh sản cực nhanh, dễ nuôi cấy giá rẻ",
        "Vì vi khuẩn có kích thước lớn hơn con bò"
      ],
      "ans": 2,
      "exp": "Tốc độ phân chia theo cấp số nhân $2^n$ của vi khuẩn cho phép thu hoạch lượng lớn protein tái tổ hợp trong thời gian rất ngắn."
    },
    {
      "id": "b48_mc11",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "TH",
      "q": "Bên cạnh những lợi ích to lớn, vấn đề rủi ro nào liên quan đến <strong>sinh vật biến đổi gene (GMO)</strong> luôn được các nhà đạo đức sinh học và môi trường giám sát chặt chẽ?",
      "opts": [
        "Thực phẩm GMO hoàn toàn không cần kiểm định an toàn",
        "Nguy cơ dị ứng và suy giảm đa dạng sinh học bản địa",
        "Nguy cơ thực phẩm GMO làm Trái Đất ngừng quay",
        "Nguy cơ cây GMO chuyển hóa thành kim loại sắt"
      ],
      "ans": 1,
      "exp": "Mọi sản phẩm GMO thương mại đều phải qua quy trình kiểm định nghiêm ngặt về an toàn sức khỏe và sinh thái."
    },
    {
      "id": "b48_mc12",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một vụ án hình sự, cơ quan điều tra chỉ thu được một sợi tóc có chân tóc (chứa lượng DNA rất nhỏ) tại hiện trường. Kĩ thuật nào phải được dùng <strong>trước tiên</strong> để có đủ lượng DNA cho việc phân tích so sánh dấu vân tay DNA?",
      "opts": [
        "Kĩ thuật nuôi cấy mô thực vật",
        "Kĩ thuật PCR",
        "Kĩ thuật nhiệt luyện",
        "Kĩ thuật chưng cất phân đoạn"
      ],
      "ans": 1,
      "exp": "PCR giúp nhân bản mẫu DNA vết siêu nhỏ lên hàng triệu lần để đủ lượng chạy điện di đối chiếu.",
      "svg": "bio_dna_rep_trans"
    },
    {
      "id": "b48_mc13",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "TH",
      "q": "Công nghệ chỉnh sửa gene chính xác được ví như <em>'chiếc kéo cắt phân tử'</em> (đạt giải Nobel Hóa học năm 2020) có tên gọi là gì?",
      "opts": [
        "Công nghệ điện phân cryolite",
        "Công nghệ lò cao",
        "Công nghệ CRISPR/Cas9",
        "Công nghệ Silbermann"
      ],
      "ans": 2,
      "exp": "Hệ thống CRISPR/Cas9 cho phép cắt và chỉnh sửa chính xác vị trí nucleotide mục tiêu trên phân tử DNA."
    },
    {
      "id": "b48_mc14",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "VD",
      "q": "Một tế bào vi khuẩn <em>E. coli</em> đã được chuyển gene tổng hợp insulin của người, trung bình cứ $20\\text{ phút}$ lại phân chia 1 lần trong môi trường nuôi cấy tối ưu. Từ $1$ tế bào ban đầu, sau $2\\text{ giờ}$ số lượng tế bào vi khuẩn mang gene insulin tăng lên thành bao nhiêu?",
      "opts": [
        "$12$ tế bào",
        "$128$ tế bào",
        "$32$ tế bào",
        "$64$ tế bào"
      ],
      "ans": 3,
      "exp": "Trong $2\\text{ giờ} = 120\\text{ phút}$, số lần phân chia là $120/20 = 6$ lần $\\Rightarrow$ số tế bào $= 2^6 = 64$ tế bào."
    },
    {
      "id": "b48_mc15",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong một xét nghiệm huyết thống bằng dấu vân tay DNA, mẫu băng điện di DNA của người con có 6 vạch đặc trưng, trong đó 3 vạch trùng khớp với người mẹ. Về mặt nguyên tắc di truyền, 3 vạch còn lại của người con bắt buộc phải trùng khớp với ai?",
      "opts": [
        "Phải trùng khớp với người mẹ",
        "Không cần trùng khớp với bất kì ai",
        "Trùng khớp với các vạch DNA của người cha sinh học",
        "Chỉ trùng khớp ngẫu nhiên 1 vạch với người cha"
      ],
      "ans": 2,
      "exp": "Con nhận một nửa bộ NST từ mẹ và một nửa từ bố, nên mọi vạch DNA không có ở mẹ bắt buộc phải có ở cha sinh học."
    },
    {
      "id": "b48_mc16",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "VD",
      "q": "Vì sao cộng đồng khoa học quốc tế và luật pháp hầu hết các quốc gia đều <strong>nghiêm cấm nhân bản vô tính con người</strong> và cấm chỉnh sửa gene phôi người nhằm mục đích tạo <em>'em bé thiết kế'</em> (chọn chiều cao, màu mắt, trí thông minh)?",
      "opts": [
        "Vì nhân bản vô tính làm giảm tốc độ ánh sáng",
        "Vì kĩ thuật di truyền chỉ áp dụng được cho cây đậu Hà Lan",
        "Vi phạm nhân phẩm, rủi ro di truyền và bất bình đẳng",
        "Vì con người không có phân tử DNA trong tế bào"
      ],
      "ans": 2,
      "exp": "Đạo đức sinh học chỉ cho phép ứng dụng công nghệ gene vào điều trị bệnh hiểm nghèo an toàn, nghiêm cấm thương mại hóa hay xâm phạm nhân phẩm con người."
    },
    {
      "id": "b48_mc17",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "Thành tựu tạo ra giống <strong>Ngô Bt</strong> kháng sâu đục thân và <strong>Lúa vàng (Golden Rice)</strong> giàu tiền chất vitamin A thuộc lĩnh vực ứng dụng nào của công nghệ di truyền?",
      "opts": [
        "Khí tượng thủy văn",
        "Pháp y hình sự",
        "Luyện kim công nghiệp",
        "Nông nghiệp"
      ],
      "ans": 3,
      "exp": "Ngô Bt và Lúa vàng là 2 thành tựu nông nghiệp tiêu biểu của công nghệ chuyển gene."
    },
    {
      "id": "b48_mc18",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong kĩ thuật chuyển gene sản xuất insulin người ở vi khuẩn <em>E. coli</em>, vòng DNA nhỏ nằm trong tế bào chất của vi khuẩn thường được dùng làm <strong>thể truyền (vector)</strong> là gì?",
      "opts": [
        "Lục lạp",
        "Thành tế bào",
        "Ribosome",
        "Plasmid"
      ],
      "ans": 3,
      "exp": "Plasmid (DNA mạch vòng nhỏ của vi khuẩn) có khả năng tự nhân đôi độc lập nên được dùng làm thể truyền gắn gene insulin."
    },
    {
      "id": "b48_mc19",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "TH",
      "q": "Việc bắt buộc <strong>ghi nhãn minh bạch</strong> đối với thực phẩm biến đổi gene (GMO) khi bán ra thị trường thể hiện nguyên tắc nào của đạo đức sinh học?",
      "opts": [
        "Chỉ để trang trí bao bì cho đẹp",
        "Tôn trọng quyền được biết và lựa chọn của người dùng",
        "Cấm bán hoàn toàn mọi nông sản",
        "Giảm giá trị dinh dưỡng của sản phẩm"
      ],
      "ans": 1,
      "exp": "Minh bạch thông tin giúp người tiêu dùng chủ động lựa chọn và bảo vệ những người có cơ địa dị ứng thực phẩm."
    },
    {
      "id": "b48_mc20",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao dấu vân tay DNA của hai người bình thường không cùng huyết thống lại hầu như <strong>không bao giờ trùng khớp</strong> nhau?",
      "opts": [
        "Vì mỗi người có số lượng NST khác nhau",
        "Trình tự DNA mỗi cá thể có tính đặc thù cao",
        "Vì DNA thay đổi liên tục sau mỗi bữa ăn",
        "Vì mỗi người dùng các loại nucleotide hoàn toàn khác nhau"
      ],
      "ans": 1,
      "exp": "Tính đa dạng và đặc thù của trình tự DNA giúp dấu vân tay DNA có độ tin cậy cực cao trong pháp y và xác định huyết thống."
    },
    {
      "id": "b48_mc21",
      "lessonId": "b48",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong máy PCR, bắt đầu từ $2$ phân tử DNA mục tiêu, sau $5$ chu kì nhân đôi liên tiếp sẽ thu được bao nhiêu bản sao DNA?",
      "opts": [
        "$32$ bản sao",
        "$10$ bản sao",
        "$128$ bản sao",
        "$64$ bản sao"
      ],
      "ans": 3,
      "exp": "Số bản sao $= 2 \\cdot 2^5 = 2 \\cdot 32 = 64$ bản sao."
    },
    {
      "id": "b48_tf01",
      "lessonId": "b48",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét 4 lĩnh vực ứng dụng tiêu biểu của Công nghệ di truyền trong đời sống hiện đại:",
      "stmts": [
        {
          "t": "Pháp y: Phân tích dấu vân tay DNA xác định huyết thống, nhận dạng hài cốt liệt sĩ, điều tra tội phạm.",
          "a": true
        },
        {
          "t": "Y học: Sản xuất hormone insulin, vaccine mRNA, liệu pháp gene chữa bệnh di truyền.",
          "a": true
        },
        {
          "t": "Nông nghiệp: Tạo giống ngô Bt kháng sâu đục thân, lúa vàng giàu tiền vitamin A, giống cây chịu hạn/mặn.",
          "a": true
        },
        {
          "t": "Môi trường: Công nghệ di truyền hoàn toàn không có ứng dụng nào trong xử lí ô nhiễm môi trường.",
          "a": false
        }
      ],
      "exp": "Công nghệ di truyền đã tạo ra các chủng vi khuẩn biến đổi gene phân hủy dầu tràn và xử lí chất thải độc hại rất hiệu quả."
    },
    {
      "id": "b48_tf02",
      "lessonId": "b48",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét quy trình sản xuất <strong>Insulin người</strong> bằng vi khuẩn <em>E. coli</em> tái tổ hợp:",
      "stmts": [
        {
          "t": "Insulin sản xuất từ vi khuẩn biến đổi gene không thể dùng cho bệnh nhân tiểu đường vì khác cấu trúc hoàn toàn với insulin người.",
          "a": false
        },
        {
          "t": "Các nhà khoa học tách gene quy định insulin ở người gắn vào plasmid của vi khuẩn tạo DNA tái tổ hợp rồi đưa vào <em>E. coli</em>.",
          "a": true
        },
        {
          "t": "Nhờ tính phổ biến của mã di truyền, vi khuẩn <em>E. coli</em> có thể dịch mã chính xác gene insulin của người.",
          "a": true
        },
        {
          "t": "Vi khuẩn <em>E. coli</em> sinh sản nhanh giúp sản xuất lượng lớn insulin người tinh khiết, ít gây dị ứng hơn insulin chiết từ tuyến tụy lợn/bò trước đây.",
          "a": true
        }
      ],
      "exp": "Insulin tái tổ hợp có trình tự amino acid giống hệt insulin tự nhiên của người nên an toàn và hiệu quả cao."
    },
    {
      "id": "b48_tf03",
      "lessonId": "b48",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các vấn đề về <strong>Đạo đức sinh học</strong> trong thời đại công nghệ gene:",
      "stmts": [
        {
          "t": "Cần minh bạch thông tin (ghi nhãn sản phẩm GMO) để tôn trọng quyền lựa chọn của người tiêu dùng.",
          "a": true
        },
        {
          "t": "Đạo đức sinh học cho phép tự do nhân bản vô tính người để lấy nội tạng thay thế.",
          "a": false
        },
        {
          "t": "Phải kiểm soát chặt chẽ sinh vật biến đổi gene để tránh làm ảnh hưởng xấu đến đa dạng sinh học tự nhiên.",
          "a": true
        },
        {
          "t": "Dữ liệu giải trình tự DNA cá nhân cần được bảo mật nghiêm ngặt, tránh phân biệt đối xử trong tuyển dụng hay bảo hiểm.",
          "a": true
        }
      ],
      "exp": "Nhân bản vô tính người bị nghiêm cấm tuyệt đối theo chuẩn mực đạo đức sinh học và luật pháp quốc tế."
    },
    {
      "id": "b48_tf04",
      "lessonId": "b48",
      "type": "tf",
      "lvl": "VD",
      "q": "Quan sát cơ sở phân tử của kĩ thuật PCR và công nghệ di truyền:",
      "stmts": [
        {
          "t": "Cừu Dolly (1996) là động vật có vú đầu tiên được tạo ra bằng kĩ thuật nhân bản vô tính từ tế bào sinh dưỡng.",
          "a": true
        },
        {
          "t": "Kĩ thuật PCR cho phép nhân bản nhanh một đoạn DNA mục tiêu từ mẫu vết cực nhỏ nhờ nguyên tắc bổ sung.",
          "a": true
        },
        {
          "t": "Nhờ phân tích DNA hài cốt, Việt Nam đã xác định được danh tính cho hàng nghìn liệt sĩ hy sinh trong chiến tranh.",
          "a": true
        },
        {
          "t": "Mọi cặp anh chị em ruột (không phải sinh đôi cùng trứng) đều có dấu vân tay DNA giống hệt nhau $100\\%$.",
          "a": false
        }
      ],
      "exp": "Chỉ cặp sinh đôi CÙNG TRỨNG mới có hệ gene (dấu vân tay DNA) giống nhau gần như 100%; anh chị em thường có tổ hợp gene khác nhau.",
      "svg": "bio_dna_rep_trans"
    },
    {
      "id": "b48_sa01",
      "lessonId": "b48",
      "type": "sa",
      "lvl": "NB",
      "q": "Giống <strong>Lúa vàng (Golden Rice)</strong> được tạo ra bằng công nghệ di truyền nhằm giàu tiền chất của loại vitamin nào? (Nhập 1 chữ cái: A, B, C hay D)",
      "ans": "A",
      "exp": "Lúa vàng giàu $\\beta$-carotene — tiền chất của vitamin A.",
      "unit": "Vitamin"
    },
    {
      "id": "b48_sa02",
      "lessonId": "b48",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong ống nghiệm PCR, từ $1$ phân tử DNA mục tiêu ban đầu, sau $6$ chu kì nhân đôi liên tiếp thu được bao nhiêu bản sao DNA?",
      "ans": "64",
      "exp": "Số bản sao $= 2^6 = 64$.",
      "unit": "bản sao"
    },
    {
      "id": "b48_sa03",
      "lessonId": "b48",
      "type": "sa",
      "lvl": "TH",
      "q": "Một tế bào vi khuẩn <em>E. coli</em> tái tổ hợp mang gene insulin cứ $30\\text{ phút}$ phân chia 1 lần. Từ $1$ tế bào ban đầu, sau $3\\text{ giờ}$ tạo thành bao nhiêu tế bào vi khuẩn?",
      "ans": "64",
      "exp": "$3\\text{ giờ} = 180\\text{ phút} \\Rightarrow$ số lần phân chia $= 180/30 = 6 \\Rightarrow 2^6 = 64$ tế bào.",
      "unit": "tế bào"
    },
    {
      "id": "b48_sa04",
      "lessonId": "b48",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong danh sách 4 ứng dụng: <em>(1) Ngô Bt kháng sâu, (2) Insulin từ E. coli, (3) Xác định huyết thống DNA, (4) Nung đá vôi tạo vôi sống</em> — có bao nhiêu ứng dụng thuộc <strong>công nghệ di truyền</strong>?",
      "ans": "3",
      "exp": "Các mục (1), (2), (3) là ứng dụng công nghệ di truyền; mục (4) là công nghiệp hóa chất vô cơ.",
      "unit": "ứng dụng"
    },
    {
      "id": "b48_sa05",
      "lessonId": "b48",
      "type": "sa",
      "lvl": "VD",
      "q": "Một trại thí nghiệm có $2$ tế bào vi khuẩn biến đổi gene phân hủy dầu tràn, mỗi tế bào cứ $20\\text{ phút}$ phân chia 1 lần. Sau $1\\text{ giờ}$ ($60\\text{ phút}$), tổng số tế bào vi khuẩn là bao nhiêu?",
      "ans": "16",
      "exp": "Sau 60 phút mỗi tế bào phân chia $3$ lần $\\Rightarrow 2 \\cdot 2^3 = 16$ tế bào.",
      "unit": "tế bào"
    },
    {
      "id": "b48_sa06",
      "lessonId": "b48",
      "type": "sa",
      "lvl": "VD",
      "q": "Một mẫu DNA giám định pháp y cần tối thiểu $1000$ bản sao để phân tích. Từ $1$ phân tử DNA ban đầu, máy PCR cần chạy tối thiểu bao nhiêu chu kì nhân đôi ($2^k \\ge 1000$)?",
      "ans": "10",
      "exp": "$2^9 = 512 < 1000$; $2^{10} = 1024 \\ge 1000 \\Rightarrow$ cần tối thiểu $10$ chu kì.",
      "unit": "chu kì"
    },
    {
      "id": "b48_es01",
      "lessonId": "b48",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Kể tên 4 lĩnh vực ứng dụng tiêu biểu của <strong>công nghệ di truyền</strong> vào đời sống và nêu ít nhất 1 thành tựu cụ thể cho mỗi lĩnh vực.",
      "rubric": [
        {
          "step": "Nông nghiệp: Ngô Bt kháng sâu đục thân, Lúa vàng (Golden Rice) giàu tiền vitamin A, cây chịu hạn/mặn.",
          "pts": 0.25
        },
        {
          "step": "Y học – Dược phẩm: Sản xuất hormone insulin chữa tiểu đường bằng <em>E. coli</em>, vaccine mRNA, liệu pháp gene (CRISPR/Cas9).",
          "pts": 0.25
        },
        {
          "step": "Pháp y – Huyết thống: Giám định dấu vân tay DNA xác định cha–con, nhận dạng hài cốt liệt sĩ, truy tìm thủ phạm.",
          "pts": 0.25
        },
        {
          "step": "Môi trường: Tạo chủng vi khuẩn biến đổi gene phân hủy dầu tràn trên biển, xử lí kim loại nặng và chất thải độc.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b48_es02",
      "lessonId": "b48",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày nguyên tắc sản xuất hormone <strong>Insulin người</strong> bằng vi khuẩn <em>E. coli</em> tái tổ hợp và giải thích 2 ưu điểm vượt trội của phương pháp này so với cách chiết xuất insulin từ động vật trước đây.",
      "rubric": [
        {
          "step": "Nguyên tắc: Chuyển gene tổng hợp insulin của người vào plasmid của vi khuẩn <em>E. coli</em> tạo DNA tái tổ hợp, nuôi cấy vi khuẩn nhân nhanh trong bể lên men rồi tách chiết insulin tinh khiết.",
          "pts": 0.5
        },
        {
          "step": "2 ưu điểm: (1) Sản lượng cực lớn, giá thành rẻ do vi khuẩn sinh sản rất nhanh; (2) Cấu trúc giống hệt insulin tự nhiên của người nên an toàn, ít gây phản ứng dị ứng miễn dịch.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b48_es03",
      "lessonId": "b48",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "<strong>Đạo đức sinh học</strong> là gì? Phân tích một ví dụ về mặt <em>lợi ích</em> và một ví dụ về <em>nguy cơ/rủi ro cần kiểm soát</em> của sinh vật biến đổi gene (GMO) hoặc công nghệ chỉnh sửa gene ở người.",
      "rubric": [
        {
          "step": "Khái niệm: Đạo đức sinh học là hệ thống quy chuẩn đạo đức đánh giá lợi ích – rủi ro nhằm kiểm soát nghiên cứu và ứng dụng công nghệ sinh học/di truyền vì mục đích an toàn, nhân đạo.",
          "pts": 0.4
        },
        {
          "step": "Mặt lợi ích: Tăng năng suất lương thực (ngô Bt giảm thuốc trừ sâu, lúa vàng chống mù lòa); chữa trị bệnh di truyền hiểm nghèo (liệu pháp gene).",
          "pts": 0.3
        },
        {
          "step": "Mặt rủi ro cần kiểm soát: Nguy cơ dị ứng thực phẩm GMO, ảnh hưởng đa dạng sinh học bản địa; nguy cơ lạm dụng chỉnh sửa phôi người/nhân bản vô tính vi phạm nhân phẩm và gây bất bình đẳng xã hội.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b48_es04",
      "lessonId": "b48",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Tại sao trong công tác quy tập và xác định danh tính <strong>hài cốt liệt sĩ</strong> tại Việt Nam, các nhà khoa học phải kết hợp cả kĩ thuật <strong>PCR</strong> và đối chiếu <strong>DNA với thân nhân</strong>? Trong trường hợp chỉ còn người thân theo dòng mẹ (mẹ, chị em gái ruột, cháu ngoại), mẫu DNA đặc biệt nào thường được ưu tiên phân tích?",
      "rubric": [
        {
          "step": "Cần kết hợp PCR: Hài cốt chôn cất nhiều thập kỉ nên mẫu DNA tách từ xương/răng còn lại rất ít và bị đứt gãy; kĩ thuật PCR giúp khuếch đại nhanh các đoạn DNA đặc hiệu lên hàng triệu bản sao để đủ phân tích.",
          "pts": 0.5
        },
        {
          "step": "Đối chiếu thân nhân & DNA ti thể: Con nhận DNA từ bố mẹ; đặc biệt <strong>DNA ti thể (mtDNA)</strong> chỉ di truyền hoàn toàn theo dòng mẹ (từ mẹ truyền cho tất cả các con) và có rất nhiều bản sao trong tế bào, nên rất hữu ích khi đối chiếu hài cốt với thân nhân họ ngoại.",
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
