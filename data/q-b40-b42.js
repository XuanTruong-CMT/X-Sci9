/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 6 (Gói 5.14): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 40, Bài 41, Bài 42)
 * Đường dẫn: data/q-b40-b42.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b40": [
    {
      "id": "b40_mc01",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Mã di truyền</strong> là mã bộ ba, tức là cứ bao nhiêu nucleotide liên tiếp trên mRNA tạo thành một bộ ba mã hóa (codon)?",
      "opts": [
        "2 nucleotide liên tiếp",
        "3 nucleotide liên tiếp",
        "6 nucleotide liên tiếp",
        "4 nucleotide liên tiếp"
      ],
      "ans": 1,
      "exp": "Với 4 loại nucleotide (A, U, G, C), mã bộ ba tạo ra $4^3 = 64$ bộ ba (codon), đủ mã hóa cho 20 loại amino acid."
    },
    {
      "id": "b40_mc02",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong bảng mã di truyền gồm $64$ bộ ba (codon), có bao nhiêu bộ ba thực sự <strong>mã hóa cho các amino acid</strong>?",
      "opts": [
        "Cả $64$ bộ ba",
        "$61$ bộ ba",
        "$3$ bộ ba",
        "$20$ bộ ba"
      ],
      "ans": 1,
      "exp": "Trong 64 codon có 61 codon mã hóa 20 loại amino acid và 3 codon kết thúc không mã hóa amino acid."
    },
    {
      "id": "b40_mc03",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Bộ ba (codon) nào trên mRNA đóng vai trò là <strong>mã mở đầu</strong> quá trình dịch mã (mã hóa amino acid Methionine)?",
      "opts": [
        "<code>UAG</code>",
        "<code>UGA</code>",
        "<code>AUG</code>",
        "<code>UAA</code>"
      ],
      "ans": 2,
      "exp": "Codon mở đầu là <code>AUG</code> (mã hóa Met); 3 codon kết thúc là <code>UAA, UAG, UGA</code>."
    },
    {
      "id": "b40_mc04",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm 3 bộ ba nào sau đây trên mRNA là <strong>3 codon kết thúc</strong> (làm dừng quá trình dịch mã)?",
      "opts": [
        "<code>UAA, UAG, UGA</code>",
        "<code>AAA, UUU, GGG</code>",
        "<code>AUG, UAA, UAG</code>",
        "<code>UGA, AUG, UGG</code>"
      ],
      "ans": 0,
      "exp": "3 codon kết thúc là <code>UAA, UAG, UGA</code> (không có tRNA nào khớp vào)."
    },
    {
      "id": "b40_mc05",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Quá trình <strong>dịch mã</strong> (tổng hợp chuỗi polypeptide) diễn ra tại bào quan nào trong tế bào chất?",
      "opts": [
        "Lục lạp",
        "Không bào",
        "Nhân tế bào",
        "Ribosome"
      ],
      "ans": 3,
      "exp": "Ribosome trượt dọc theo phân tử mRNA trong tế bào chất để tổng hợp chuỗi polypeptide.",
      "svg": "bio_translation_flow"
    },
    {
      "id": "b40_mc06",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong quá trình dịch mã, loại phân tử nào làm nhiệm vụ mang amino acid đến ribosome và khớp bộ ba đối mã (<strong>anticodon</strong>) bổ sung với codon trên mRNA?",
      "opts": [
        "rRNA",
        "DNA mạch kép",
        "tRNA",
        "Lipid màng"
      ],
      "ans": 2,
      "exp": "tRNA có một đầu gắn đặc hiệu amino acid và một thùy chứa anticodon khớp bổ sung với codon trên mRNA ($A-U, G-C$).",
      "svg": "bio_translation_flow"
    },
    {
      "id": "b40_mc07",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Sơ đồ nào biểu diễn đúng <strong>dòng thông tin di truyền</strong> từ gene đến tính trạng?",
      "opts": [
        "$\\text{Tính trạng} \\to \\text{Protein} \\to \\text{mRNA} \\to \\text{DNA}$",
        "$\\text{Gene (DNA)} \\to \\text{mRNA} \\to \\text{Protein} \\to \\text{Tính trạng}$",
        "$\\text{Protein} \\to \\text{mRNA} \\to \\text{Gene (DNA)} \\to \\text{Tính trạng}$",
        "$\\text{mRNA} \\to \\text{Gene (DNA)} \\to \\text{Tính trạng} \\to \\text{Protein}$"
      ],
      "ans": 1,
      "exp": "Thông tin trên DNA được phiên mã sang mRNA, dịch mã thành chuỗi polypeptide (protein), rồi protein biểu hiện thành tính trạng.",
      "svg": "bio_translation_flow"
    },
    {
      "id": "b40_mc08",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguyên tắc bổ sung được thực hiện giữa <strong>codon trên mRNA</strong> và <strong>anticodon trên tRNA</strong> trong quá trình dịch mã là:",
      "opts": [
        "$A - T;\\; T - A;\\; G - C;\\; C - G$",
        "$A - U;\\; U - A;\\; G - C;\\; C - G$",
        "$A - C;\\; G - U$",
        "$A - G;\\; U - C$"
      ],
      "ans": 1,
      "exp": "Cả mRNA và tRNA đều là phân tử RNA (chứa A, U, G, C) nên khớp bổ sung theo $A-U$ và $G-C$."
    },
    {
      "id": "b40_mc09",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "TH",
      "q": "Trên phân tử mRNA có một codon là <code>GCA</code>. Bộ ba đối mã (<strong>anticodon</strong>) tương ứng trên phân tử tRNA khớp vào codon này là:",
      "opts": [
        "<code>CGU</code>",
        "<code>GCA</code>",
        "<code>AUG</code>",
        "<code>CGT</code>"
      ],
      "ans": 0,
      "exp": "Theo NTBS giữa mRNA và tRNA ($G-C, C-G, A-U$): <code>GCA</code> khớp với anticodon <code>CGU</code>."
    },
    {
      "id": "b40_mc10",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi ribosome trượt dọc trên mRNA và gặp bộ ba <strong><code>UAG</code></strong> thì điều gì sẽ xảy ra?",
      "opts": [
        "Chuỗi polypeptide được nhân đôi thành 2 chuỗi",
        "Dịch mã dừng, giải phóng chuỗi polypeptide",
        "tRNA mang Methionine tiếp tục gắn vào",
        "mRNA lập tức biến đổi ngược thành DNA"
      ],
      "ans": 1,
      "exp": "<code>UAG</code> là một trong 3 codon kết thúc (không mã hóa amino acid) làm kết thúc quá trình dịch mã."
    },
    {
      "id": "b40_mc11",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "TH",
      "q": "Tính đa dạng và đặc thù của các loài sinh vật (cũng như sự khác nhau giữa các cá thể trong cùng một loài) có cơ sở phân tử trực tiếp bắt nguồn từ đâu?",
      "opts": [
        "Do tất cả các cá thể đều có trình tự DNA giống hệt nhau",
        "Do mỗi loài dùng một bảng mã di truyền hoàn toàn khác nhau",
        "Do các loài không có ribosome",
        "Khác trình tự nu trên gene dẫn đến khác cấu trúc protein"
      ],
      "ans": 3,
      "exp": "Sự sai khác trình tự nucleotide trên gene dẫn đến sai khác trình tự amino acid trong protein và tạo nên sự đa dạng kiểu hình."
    },
    {
      "id": "b40_mc12",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một tế bào, kiểu hình của sinh vật không chỉ do kiểu gene (DNA) quy định mà còn chịu ảnh hưởng của yếu tố nào?",
      "opts": [
        "Không bao giờ chịu ảnh hưởng của môi trường",
        "Chỉ phụ thuộc vào khối lượng của nước",
        "Chỉ phụ thuộc duy nhất vào số lượng ribosome",
        "Các yếu tố môi trường"
      ],
      "ans": 3,
      "exp": "Kiểu hình là kết quả của sự tương tác giữa kiểu gene và điều kiện môi trường (VD: hoa cẩm tú cầu đổi màu theo độ pH đất)."
    },
    {
      "id": "b40_mc13",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "TH",
      "q": "Trên một phân tử mRNA trưởng thành thường có nhiều ribosome cùng trượt nối tiếp nhau (gọi là polyribosome) nhằm mục đích sinh học gì?",
      "opts": [
        "Giảm tốc độ dịch mã xuống thấp nhất",
        "Tạo ra nhiều loại protein hoàn toàn khác nhau từ 1 mRNA",
        "Làm hỏng phân tử mRNA nhanh hơn",
        "Tăng hiệu suất tổng hợp protein"
      ],
      "ans": 3,
      "exp": "Nhiều ribosome cùng trượt trên 1 mRNA giúp tế bào sản xuất nhanh một lượng lớn cùng loại protein cần thiết."
    },
    {
      "id": "b40_mc14",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "VD",
      "q": "Một phân tử mRNA có tổng số $rN = 1200$ nucleotide (tính từ mã mở đầu đến hết mã kết thúc). Số lượng bộ ba (codon) trên mRNA và số amino acid mà môi trường cung cấp cho 1 lượt dịch mã lần lượt là:",
      "opts": [
        "$300$ bộ ba và $299$ amino acid",
        "$400$ bộ ba và $400$ amino acid",
        "$600$ bộ ba và $599$ amino acid",
        "$400$ bộ ba và $399$ amino acid"
      ],
      "ans": 3,
      "exp": "Tổng số codon $= \\frac{rN}{3} = \\frac{1200}{3} = 400$. Trừ đi 1 codon kết thúc không mã hóa aa $\\Rightarrow$ số aa môi trường cung cấp $= 400 - 1 = 399$ aa."
    },
    {
      "id": "b40_mc15",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "VD",
      "q": "Một đoạn gene dài $5100\\text{ \\AA}$ (vùng mã hóa liên tục) tiến hành phiên mã và dịch mã tổng hợp phân tử protein hoàn chỉnh (đã cắt bỏ amino acid mở đầu Methionine). Số amino acid trong phân tử protein hoàn chỉnh đó là:",
      "opts": [
        "$998$ amino acid",
        "$499$ amino acid",
        "$500$ amino acid",
        "$498$ amino acid"
      ],
      "ans": 3,
      "exp": "$rN = \\frac{5100}{3,4} = 1500$ nu $\\Rightarrow$ số bộ ba $= \\frac{1500}{3} = 500$. Trừ 1 mã kết thúc và 1 Met mở đầu bị cắt: $500 - 2 = 498$ aa."
    },
    {
      "id": "b40_mc16",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho đoạn mạch mRNA bắt đầu dịch mã có trình tự: <code>5'-AUG-GCU-UUU-GGA-UAA-3'</code>. Khi dịch mã hoàn tất đoạn mRNA này (tính cả amino acid mở đầu), chuỗi polypeptide thu được gồm bao nhiêu amino acid?",
      "opts": [
        "$5$ amino acid",
        "$15$ amino acid",
        "$3$ amino acid",
        "$4$ amino acid"
      ],
      "ans": 3,
      "exp": "Gồm 5 bộ ba: <code>AUG</code> (Met) – <code>GCU</code> (Ala) – <code>UUU</code> (Phe) – <code>GGA</code> (Gly) – <code>UAA</code> (Kết thúc, không mã hóa aa) $\\Rightarrow 4$ amino acid."
    },
    {
      "id": "b40_mc17",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong bảng mã di truyền, bộ ba <code>AUG</code> trên mRNA mang chức năng kép nào?",
      "opts": [
        "Không mã hóa cho amino acid nào",
        "Vừa là mã mở đầu vừa mã hóa Methionine",
        "Chỉ nằm trên phân tử DNA",
        "Là mã kết thúc dịch mã"
      ],
      "ans": 1,
      "exp": "<code>AUG</code> là codon mở đầu quá trình dịch mã, mã hóa amino acid Methionine."
    },
    {
      "id": "b40_mc18",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "NB",
      "q": "Đơn phân trực tiếp được các phân tử tRNA vận chuyển tới ribosome để lắp ghép tạo thành chuỗi polypeptide là gì?",
      "opts": [
        "Các nucleotide loại T",
        "Các amino acid",
        "Các phân tử tinh bột",
        "Các nguyên tử sắt"
      ],
      "ans": 1,
      "exp": "tRNA mang đặc hiệu từng loại amino acid đến ribosome khớp anticodon với codon trên mRNA."
    },
    {
      "id": "b40_mc19",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong quá trình dịch mã tổng hợp chuỗi polypeptide, liên kết hóa học nào nối các đơn phân amino acid liên tiếp lại với nhau tạo mạch dài?",
      "opts": [
        "Liên kết đôi C=C của alkene",
        "Liên kết peptide",
        "Liên kết hydrogen giữa A và T",
        "Liên kết ion giữa kim loại và phi kim"
      ],
      "ans": 1,
      "exp": "Các amino acid được nối nối tiếp nhau tại ribosome bằng liên kết peptide tạo chuỗi polypeptide."
    },
    {
      "id": "b40_mc20",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho một đoạn mRNA mã hóa gồm $300$ nucleotide (từ mã mở đầu đến hết mã kết thúc). Đoạn mRNA này gồm tất cả bao nhiêu bộ ba (codon)?",
      "opts": [
        "$900$ bộ ba",
        "$150$ bộ ba",
        "$300$ bộ ba",
        "$100$ bộ ba"
      ],
      "ans": 3,
      "exp": "Mỗi bộ ba gồm 3 nu liên tiếp $\\Rightarrow$ số bộ ba $= \\frac{300}{3} = 100$ bộ ba."
    },
    {
      "id": "b40_mc21",
      "lessonId": "b40",
      "type": "mc",
      "lvl": "VD",
      "q": "Một phân tử mRNA có $rN = 450$ nucleotide tiến hành dịch mã 1 lần tạo chuỗi polypeptide hoàn chỉnh (đã cắt bỏ amino acid mở đầu). Số amino acid trong phân tử protein hoàn chỉnh là bao nhiêu?",
      "opts": [
        "$149$ amino acid",
        "$298$ amino acid",
        "$150$ amino acid",
        "$148$ amino acid"
      ],
      "ans": 3,
      "exp": "Số bộ ba $= 450/3 = 150$. Trừ 1 mã kết thúc và 1 Met mở đầu $\\Rightarrow 150 - 2 = 148$ amino acid."
    },
    {
      "id": "b40_tf01",
      "lessonId": "b40",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ quá trình Dịch mã tại Ribosome và dòng thông tin từ Gene đến Tính trạng:",
      "stmts": [
        {
          "t": "Quá trình dịch mã diễn ra tại ribosome trong tế bào chất.",
          "a": true
        },
        {
          "t": "Cả 64 bộ ba mã di truyền đều mã hóa cho các amino acid.",
          "a": false
        },
        {
          "t": "Trong 64 bộ ba mã di truyền có 1 bộ ba mở đầu (<code>AUG</code>) và 3 bộ ba kết thúc (<code>UAA, UAG, UGA</code>).",
          "a": true
        },
        {
          "t": "Protein trực tiếp tham gia cấu trúc và xúc tác sinh hóa để biểu hiện thành các tính trạng của cơ thể.",
          "a": true
        }
      ],
      "exp": "Chỉ có 61 bộ ba mã hóa amino acid; 3 bộ ba kết thúc (<code>UAA, UAG, UGA</code>) không mã hóa amino acid.",
      "svg": "bio_translation_flow"
    },
    {
      "id": "b40_tf02",
      "lessonId": "b40",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét một gene có tổng số $N = 1800$ nucleotide tiến hành phiên mã 1 lần tạo mRNA và dịch mã 1 lần tạo chuỗi polypeptide:",
      "stmts": [
        {
          "t": "Phân tử mRNA tạo thành có $rN = 900$ nucleotide và gồm $300$ bộ ba (codon).",
          "a": true
        },
        {
          "t": "Số phân tử tRNA tham gia vận chuyển amino acid cho 1 lượt dịch mã là $300$ lượt.",
          "a": false
        },
        {
          "t": "Số amino acid môi trường nội bào cung cấp cho 1 lượt dịch mã là $299$ amino acid.",
          "a": true
        },
        {
          "t": "Số amino acid trong phân tử protein hoàn chỉnh (sau khi cắt bỏ Met mở đầu) là $298$ amino acid.",
          "a": true
        }
      ],
      "exp": "Bộ ba kết thúc không có tRNA khớp vào nên chỉ có $299$ lượt tRNA mang $299$ amino acid tham gia dịch mã."
    },
    {
      "id": "b40_tf03",
      "lessonId": "b40",
      "type": "tf",
      "lvl": "TH",
      "q": "Cho một đoạn mạch gốc của gene có trình tự: <code>-T-A-C-G-G-C-A-A-A-A-T-T-</code>:",
      "stmts": [
        {
          "t": "Đoạn mRNA phiên mã từ mạch gốc trên là: <code>-A-U-G-C-C-G-U-U-U-U-A-A-</code>.",
          "a": true
        },
        {
          "t": "Bộ ba đầu tiên trên mRNA là <code>AUG</code> đóng vai trò mã mở đầu.",
          "a": true
        },
        {
          "t": "Bộ ba cuối cùng trên mRNA là <code>UAA</code> đóng vai trò mã kết thúc.",
          "a": true
        },
        {
          "t": "Các anticodon tương ứng của tRNA khớp vào 3 bộ ba đầu tiên là <code>UAC</code>, <code>GGC</code> và <code>TTT</code>.",
          "a": false
        }
      ],
      "exp": "tRNA là phân tử RNA nên không có T; anticodon khớp với <code>UUU</code> phải là <code>AAA</code> (không phải <code>TTT</code>)."
    },
    {
      "id": "b40_tf04",
      "lessonId": "b40",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét mối quan hệ giữa kiểu gene, môi trường và kiểu hình trong thực tế:",
      "stmts": [
        {
          "t": "Các cá thể cùng loài có sự khác nhau về hình thái, tính trạng chủ yếu là do sự khác nhau về trình tự nucleotide trên các gene.",
          "a": true
        },
        {
          "t": "Bệnh di truyền xảy ra khi gene bị đột biến làm thay đổi cấu trúc protein khiến protein mất hoặc rối loạn chức năng.",
          "a": true
        },
        {
          "t": "Trong mọi trường hợp, hai sinh vật có kiểu gene giống hệt nhau nuôi ở hai môi trường khác nhau luôn có ngoại hình giống nhau $100\\%$.",
          "a": false
        },
        {
          "t": "Hoa cẩm tú cầu có cùng kiểu gene nhưng trồng ở đất chua (pH thấp) cho hoa màu xanh lam, trồng ở đất kiềm cho hoa màu hồng/đỏ.",
          "a": true
        }
      ],
      "exp": "Kiểu hình còn chịu tác động của môi trường (dinh dưỡng, ánh sáng, nhiệt độ, pH đất...)."
    },
    {
      "id": "b40_sa01",
      "lessonId": "b40",
      "type": "sa",
      "lvl": "NB",
      "q": "Với 4 loại nucleotide (A, U, G, C), mã di truyền bộ ba có tổng cộng bao nhiêu bộ ba (codon)?",
      "ans": "64",
      "exp": "$4^3 = 64$ bộ ba (codon).",
      "unit": "codon"
    },
    {
      "id": "b40_sa02",
      "lessonId": "b40",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong bảng mã di truyền có bao nhiêu bộ ba (codon) thực sự mã hóa cho các amino acid?",
      "ans": "61",
      "exp": "$64 - 3 = 61$ bộ ba mã hóa amino acid.",
      "unit": "codon"
    },
    {
      "id": "b40_sa03",
      "lessonId": "b40",
      "type": "sa",
      "lvl": "TH",
      "q": "Một phân tử mRNA có $rN = 600$ nucleotide. Tính số lượng amino acid môi trường cần cung cấp cho 1 lượt dịch mã (đã trừ bộ ba kết thúc).",
      "ans": "199",
      "exp": "Số bộ ba $= 600/3 = 200 \\Rightarrow$ số aa môi trường cung cấp $= 200 - 1 = 199$ aa.",
      "unit": "aa"
    },
    {
      "id": "b40_sa04",
      "lessonId": "b40",
      "type": "sa",
      "lvl": "TH",
      "q": "Một phân tử protein hoàn chỉnh (đã cắt bỏ amino acid mở đầu) có $248$ amino acid. Phân tử mRNA mã hóa nó có tổng cộng bao nhiêu nucleotide?",
      "ans": "750",
      "exp": "Tổng số bộ ba $= 248 + 2 = 250$ bộ ba $\\Rightarrow rN = 250 \\cdot 3 = 750$ nucleotide.",
      "unit": "nu"
    },
    {
      "id": "b40_sa05",
      "lessonId": "b40",
      "type": "sa",
      "lvl": "VD",
      "q": "Một gene dài $3060\\text{ \\AA}$ tiến hành phiên mã và dịch mã. Tính số lượng amino acid trong phân tử protein hoàn chỉnh (đã cắt bỏ Met mở đầu).",
      "ans": "298",
      "exp": "$rN = 3060/3,4 = 900$ nu $\\Rightarrow$ số bộ ba $= 300 \\Rightarrow$ số aa hoàn chỉnh $= 300 - 2 = 298$ aa.",
      "unit": "aa"
    },
    {
      "id": "b40_sa06",
      "lessonId": "b40",
      "type": "sa",
      "lvl": "VD",
      "q": "Trên một phân tử mRNA có $rN = 900$ nucleotide có $5$ ribosome cùng trượt qua 1 lần. Tổng số amino acid mà môi trường nội bào phải cung cấp cho cả 5 ribosome là bao nhiêu?",
      "ans": "1495",
      "exp": "Mỗi lượt dịch mã cần $\\frac{900}{3} - 1 = 299$ aa $\\Rightarrow 5$ ribosome cần $5 \\cdot 299 = 1495$ aa.",
      "unit": "aa"
    },
    {
      "id": "b40_es01",
      "lessonId": "b40",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu đặc điểm của mã di truyền (số codon, mã mở đầu, mã kết thúc) và mô tả ngắn gọn diễn biến của quá trình <strong>dịch mã</strong> tại ribosome.",
      "rubric": [
        {
          "step": "Mã di truyền là mã bộ ba gồm 64 codon: 61 codon mã hóa 20 loại amino acid, 1 codon mở đầu <code>AUG</code> (Met) và 3 codon kết thúc <code>UAA, UAG, UGA</code>.",
          "pts": 0.45
        },
        {
          "step": "Diễn biến dịch mã: Ribosome gắn vào mRNA tại mã mở đầu <code>AUG</code> và trượt từng bộ ba; tRNA mang amino acid tương ứng khớp anticodon bổ sung với codon trên mRNA, nối các amino acid bằng liên kết peptide; gặp mã kết thúc thì dừng lại, giải phóng chuỗi polypeptide.",
          "pts": 0.55
        }
      ]
    },
    {
      "id": "b40_es02",
      "lessonId": "b40",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết sơ đồ thể hiện mối quan hệ giữa <strong>Gene (DNA) $\\to$ mRNA $\\to$ Protein $\\to$ Tính trạng</strong> và giải thích vì sao một thay đổi nhỏ trong trình tự nucleotide của gene có thể làm thay đổi tính trạng của sinh vật.",
      "rubric": [
        {
          "step": "Viết đúng sơ đồ: $\\text{Gene (DNA)} \\xrightarrow{\\text{phiên mã}} \\text{mRNA} \\xrightarrow{\\text{dịch mã}} \\text{Protein} \\longrightarrow \\text{Tính trạng}$.",
          "pts": 0.4
        },
        {
          "step": "Giải thích: Đổi trình tự nu trên gene $\\to$ đổi trình tự codon trên mRNA $\\to$ có thể đổi trình tự amino acid trong protein $\\to$ đổi cấu trúc không gian và chức năng của protein $\\to$ làm biến đổi tính trạng biểu hiện ra kiểu hình.",
          "pts": 0.6
        }
      ]
    },
    {
      "id": "b40_es03",
      "lessonId": "b40",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Cho đoạn mạch gốc của một gene có trình tự: <code>3'-T-A-C-G-C-A-A-A-A-C-C-T-A-T-T-5'</code>.<br/>a) Viết trình tự phân tử mRNA được phiên mã từ đoạn mạch gốc trên.<br/>b) Viết trình tự các anticodon của tRNA khớp vào từng bộ ba mã hóa và cho biết chuỗi polypeptide tạo thành có mấy amino acid (tính cả mã mở đầu).",
      "rubric": [
        {
          "step": "a) Trình tự mRNA: <code>5'-A-U-G-C-G-U-U-U-U-G-G-A-U-A-A-3'</code>.",
          "pts": 0.4
        },
        {
          "step": "b) Có 5 bộ ba: <code>AUG</code>, <code>CGU</code>, <code>UUU</code>, <code>GGA</code>, <code>UAA</code> (kết thúc). Các anticodon tương ứng khớp vào 4 bộ ba mã hóa là: <code>UAC</code>, <code>GCA</code>, <code>AAA</code>, <code>CCU</code>.",
          "pts": 0.4
        },
        {
          "step": "Kết luận: Chuỗi polypeptide tạo thành có $4$ amino acid (bộ ba cuối <code>UAA</code> là mã kết thúc không mã hóa aa).",
          "pts": 0.2
        }
      ]
    },
    {
      "id": "b40_es04",
      "lessonId": "b40",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một phân tử protein hoàn chỉnh (đã cắt bỏ amino acid mở đầu) gồm $398$ amino acid.<br/>a) Tính tổng số nucleotide ($N$) và chiều dài ($L$ theo $\\text{\\AA}$) của đoạn gene (vùng mã hóa liên tục) quy định phân tử protein trên.<br/>b) Nếu có $4$ ribosome cùng trượt qua 1 lần trên phân tử mRNA do gene đó tạo ra thì tổng số amino acid môi trường nội bào cần cung cấp là bao nhiêu?",
      "rubric": [
        {
          "step": "a) Số bộ ba trên mRNA: $398 + 2 = 400$ bộ ba $\\Rightarrow rN = 400 \\cdot 3 = 1200$ nu $\\Rightarrow N = 2rN = 2400$ nu.",
          "pts": 0.4
        },
        {
          "step": "Chiều dài đoạn gene: $L = 1200 \\cdot 3,4 = 4080\\text{ \\AA}$.",
          "pts": 0.25
        },
        {
          "step": "b) Mỗi lượt dịch mã cần $400 - 1 = 399$ aa $\\Rightarrow 4$ ribosome cần $4 \\cdot 399 = 1596$ amino acid.",
          "pts": 0.35
        }
      ]
    }
  ],
  "b41": [
    {
      "id": "b41_mc01",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Đột biến gene</strong> được định nghĩa là gì?",
      "opts": [
        "Biến đổi cấu trúc gene ở một hay vài cặp nu",
        "Sự thay đổi số lượng nhiễm sắc thể trong tế bào",
        "Quá trình phiên mã bình thường tạo mRNA",
        "Sự thay đổi kiểu hình tạm thời do thiếu ánh sáng mà không đổi DNA"
      ],
      "ans": 0,
      "exp": "Đột biến gene là biến đổi xảy ra trong cấu trúc của gene (mất, thêm hoặc thay thế một hay một số cặp nucleotide).",
      "svg": "bio_gene_mutation"
    },
    {
      "id": "b41_mc02",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Đột biến gene chỉ liên quan đến <strong>một cặp nucleotide</strong> tại một vị trí xác định trên gene được gọi là gì?",
      "opts": [
        "Đột biến điểm",
        "Đột biến đa bội",
        "Đột biến lệch bội",
        "Biến dị tổ hợp"
      ],
      "ans": 0,
      "exp": "Đột biến điểm gồm 3 dạng cơ bản: mất 1 cặp nu, thêm 1 cặp nu và thay thế 1 cặp nu.",
      "svg": "bio_gene_mutation"
    },
    {
      "id": "b41_mc03",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Cá thể mang gene đột biến đã được <strong>biểu hiện ra kiểu hình</strong> được gọi là gì?",
      "opts": [
        "Thể đột biến",
        "Tế bào sơ khai",
        "Dòng thuần chủng",
        "Allele trội"
      ],
      "ans": 0,
      "exp": "Chú ý phân biệt: Cá thể mang gene đột biến lặn ở trạng thái dị hợp $Aa$ chưa biểu hiện ra kiểu hình thì chưa gọi là thể đột biến; chỉ khi biểu hiện ra kiểu hình mới gọi là thể đột biến."
    },
    {
      "id": "b41_mc04",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Ba dạng <strong>đột biến điểm</strong> phổ biến nhất ở cấp độ phân tử là:",
      "opts": [
        "Phân li, phân li độc lập và liên kết",
        "Mất đoạn NST, lặp đoạn NST và đảo đoạn NST",
        "Mất, thêm và thay thế 1 cặp nucleotide",
        "Tam bội, tứ bội và lệch bội"
      ],
      "ans": 2,
      "exp": "3 dạng đột biến điểm: mất 1 cặp nu, thêm 1 cặp nu và thay thế 1 cặp nu."
    },
    {
      "id": "b41_mc05",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Dạng đột biến điểm nào sau đây <strong>không làm thay đổi chiều dài</strong> (tổng số nucleotide $N$) của gene?",
      "opts": [
        "Mất 1 cặp nucleotide",
        "Mất 3 cặp nucleotide",
        "Thay thế 1 cặp nucleotide",
        "Thêm 1 cặp nucleotide"
      ],
      "ans": 2,
      "exp": "Thay thế 1 cặp nu giữ nguyên tổng số nu $N$ và chiều dài $L$ của gene."
    },
    {
      "id": "b41_mc06",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Tác nhân nào sau đây là <strong>tác nhân vật lí</strong> có thể gây phát sinh đột biến gene từ môi trường ngoài?",
      "opts": [
        "Thuốc trừ sâu, chất độc màu da cam (dioxin)",
        "Rối loạn sinh lí nội bào",
        "Tia cực tím (UV), tia X, tia phóng xạ",
        "Virus gây bệnh"
      ],
      "ans": 2,
      "exp": "Tia UV, tia X, tia phóng xạ là tác nhân vật lí; dioxin/thuốc trừ sâu là tác nhân hóa học; virus là tác nhân sinh học."
    },
    {
      "id": "b41_mc07",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Bệnh thiếu máu hồng cầu hình liềm</strong> ở người là ví dụ kinh điển của dạng đột biến điểm nào?",
      "opts": [
        "Thay thế 1 cặp nucleotide",
        "Thêm 2 cặp nucleotide ở đầu gene",
        "Mất 100 cặp nucleotide",
        "Thừa 1 nhiễm sắc thể số 21"
      ],
      "ans": 0,
      "exp": "Thay thế 1 cặp T–A bằng A–T đổi codon <code>GAG</code> (Glu) thành <code>GUG</code> (Val), làm biến dạng hồng cầu thành hình lưỡi liềm."
    },
    {
      "id": "b41_mc08",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Đa số đột biến gene phát sinh trong tự nhiên thường là gene lặn và có tính chất nào đối với bản thân sinh vật?",
      "opts": [
        "Thường có hại",
        "Luôn $100\\%$ có lợi cho mọi sinh vật",
        "Không bao giờ di truyền được cho đời sau",
        "Luôn làm tăng tuổi thọ sinh vật gấp đôi"
      ],
      "ans": 0,
      "exp": "Đột biến thường phá vỡ sự hài hòa sẵn có trong hệ gene nên đa số có hại, nhưng là nguồn nguyên liệu sơ cấp cực kì quan trọng cho tiến hóa và chọn giống."
    },
    {
      "id": "b41_mc09",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh mức độ ảnh hưởng đến chuỗi polypeptide của 3 dạng đột biến điểm xảy ra ở gần đầu vùng mã hóa của gene, dạng nào thường gây <strong>hậu quả nghiêm trọng hơn</strong>?",
      "opts": [
        "Thay thế 1 cặp nu luôn làm dịch khung đọc mã",
        "Thay thế 1 cặp nucleotide (chỉ ảnh hưởng tối đa 1 bộ ba)",
        "Cả ba dạng luôn ảnh hưởng nhẹ như nhau",
        "Mất 1 cặp nucleotide hoặc thêm 1 cặp nucleotide"
      ],
      "ans": 3,
      "exp": "Mất hoặc thêm 1 cặp nu làm lệch toàn bộ các bộ ba phía sau (đột biến dịch khung), biến đổi hàng loạt amino acid."
    },
    {
      "id": "b41_mc10",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi xảy ra đột biến <strong>thay thế 1 cặp A–T bằng 1 cặp G–C</strong> thì tổng số nucleotide ($N$) và tổng số liên kết hydrogen ($H$) của gene thay đổi như thế nào?",
      "opts": [
        "Cả $N$ và $H$ đều không đổi",
        "$N$ tăng thêm 2; $H$ tăng thêm 3",
        "$N$ không đổi; $H$ giảm đi $1$ liên kết",
        "$N$ không đổi; $H$ tăng thêm $1$ liên kết"
      ],
      "ans": 3,
      "exp": "A–T có 2 LK H, thay bằng G–C có 3 LK H $\\Rightarrow$ tổng số nu $N$ không đổi, còn $H$ tăng $3 - 2 = 1$ liên kết."
    },
    {
      "id": "b41_mc11",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi xảy ra đột biến <strong>mất 1 cặp G–C</strong> thì chiều dài $L$ và số liên kết hydrogen $H$ của gene thay đổi thế nào?",
      "opts": [
        "Chiều dài $L$ giảm $6,8\\text{ \\AA}$; $H$ giảm $2$ liên kết",
        "Chiều dài $L$ giảm $3,4\\text{ \\AA}$; số liên kết $H$ giảm $3$ liên kết",
        "Chiều dài $L$ tăng $3,4\\text{ \\AA}$; $H$ tăng $3$ liên kết",
        "Chiều dài $L$ không đổi; $H$ giảm $3$ liên kết"
      ],
      "ans": 1,
      "exp": "Mất 1 cặp nu làm giảm 1 bậc thang DNA ($3,4\\text{ \\AA}$) và mất 3 liên kết H của cặp G–C."
    },
    {
      "id": "b41_mc12",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "TH",
      "q": "Tại sao có trường hợp đột biến <strong>thay thế 1 cặp nucleotide</strong> xảy ra trong vùng mã hóa nhưng chuỗi polypeptide tạo ra lại <strong>không thay đổi</strong> trình tự amino acid?",
      "opts": [
        "Vì đột biến thay thế không bao giờ được phiên mã sang mRNA",
        "Vì ribosome bỏ qua các bộ ba bị đột biến",
        "Vì gene không quy định protein",
        "Do nhiều bộ ba cùng mã hóa một loại amino acid"
      ],
      "ans": 3,
      "exp": "VD: Đổi <code>GCU</code> thành <code>GCC</code> thì cả hai bộ ba đều cùng mã hóa amino acid Alanine nên protein không đổi."
    },
    {
      "id": "b41_mc13",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "TH",
      "q": "Vai trò tích cực quan trọng của đột biến gene trong <strong>chọn giống cây trồng</strong> (ví dụ giống lúa CM5, giống đậu tương đột biến DT84) là gì?",
      "opts": [
        "Tạo ra các allele mới quy định đặc tính quý",
        "Làm tất cả cây trồng ngừng sinh trưởng",
        "Loại bỏ hoàn toàn nước trong hạt lúa",
        "Thay thế hoàn toàn quá trình quang hợp"
      ],
      "ans": 0,
      "exp": "Gây đột biến nhân tạo giúp các nhà chọn giống tạo nguồn biến dị di truyền phong phú để chọn lọc giống mới năng suất, chất lượng cao."
    },
    {
      "id": "b41_mc14",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gene $A$ dài $4080\\text{ \\AA}$ có $A = 480$ và $G = 720$ nucleotide. Gene $A$ bị đột biến điểm thành allele $a$ có chiều dài vẫn bằng $4080\\text{ \\AA}$ nhưng số liên kết hydrogen giảm đi $1$ liên kết. Dạng đột biến đã xảy ra là:",
      "opts": [
        "Thay thế 1 cặp G–C bằng 1 cặp A–T",
        "Mất 1 cặp A–T",
        "Thêm 1 cặp G–C",
        "Thay thế 1 cặp A–T bằng 1 cặp G–C"
      ],
      "ans": 0,
      "exp": "Chiều dài không đổi $\\Rightarrow$ thay thế 1 cặp nu; $H$ giảm $1$ liên kết $\\Rightarrow$ thay 1 cặp G–C (3 LK H) bằng 1 cặp A–T (2 LK H)."
    },
    {
      "id": "b41_mc15",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gene $B$ có chiều dài $5100\\text{ \\AA}$ và $3900$ liên kết hydrogen. Sau đột biến điểm thành allele $b$, chiều dài giảm còn $5096,6\\text{ \\AA}$ và số liên kết hydrogen giảm còn $3898$. Dạng đột biến nào đã xảy ra?",
      "opts": [
        "Mất 1 cặp A–T",
        "Thay thế 1 cặp G–C bằng A–T",
        "Mất 1 cặp G–C",
        "Thêm 1 cặp A–T"
      ],
      "ans": 0,
      "exp": "Chiều dài giảm $5100 - 5096,6 = 3,4\\text{ \\AA}$ (mất 1 cặp nu); $H$ giảm $3900 - 3898 = 2$ liên kết $\\Rightarrow$ mất 1 cặp A–T."
    },
    {
      "id": "b41_mc16",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "VD",
      "q": "Một đoạn gene bình thường mã hóa chuỗi 5 amino acid. Nếu xảy ra đột biến <strong>thay thế 1 cặp nucleotide</strong> ở bộ ba thứ 3 làm biến đổi codon đó thành <code>UAA</code> thì hậu quả gì xảy ra với chuỗi polypeptide?",
      "opts": [
        "Chỉ thay đổi duy nhất 1 amino acid ở vị trí cuối cùng",
        "Chuỗi polypeptide dài gấp đôi bình thường",
        "Chuỗi polypeptide không bị ảnh hưởng gì",
        "Chuỗi polypeptide bị ngắn lại, thường mất chức năng"
      ],
      "ans": 3,
      "exp": "Tạo codon kết thúc sớm (<code>UAA</code>) gọi là đột biến vô nghĩa, làm chuỗi polypeptide bị cắt cụt và mất hoạt tính sinh học."
    },
    {
      "id": "b41_mc17",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Loại tác nhân nào sau đây thuộc nhóm <strong>tác nhân hóa học</strong> có thể gây phát sinh đột biến gene?",
      "opts": [
        "Thuốc trừ sâu độc hại, chất độc dioxin",
        "Virus gây bệnh",
        "Tia X và tia phóng xạ",
        "Tia cực tím (UV)"
      ],
      "ans": 0,
      "exp": "Hóa chất độc hại, thuốc bảo vệ thực vật, dioxin là tác nhân hóa học; tia UV/X là vật lí; virus là sinh học."
    },
    {
      "id": "b41_mc18",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi một gene bị đột biến <strong>mất 1 cặp A–T</strong> thì chiều dài của gene thay đổi như thế nào?",
      "opts": [
        "Tăng thêm $3,4\\text{ \\AA}$",
        "Giảm đi $3,4\\text{ \\AA}$",
        "Giảm đi $6,8\\text{ \\AA}$",
        "Không thay đổi"
      ],
      "ans": 1,
      "exp": "Mỗi cặp nu ứng với chiều dài $3,4\\text{ \\AA}$, nên mất 1 cặp nu làm chiều dài gene giảm $3,4\\text{ \\AA}$."
    },
    {
      "id": "b41_mc19",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi một gene bị đột biến <strong>thêm 1 cặp G–C</strong> thì tổng số nucleotide ($N$) và số liên kết hydrogen ($H$) của gene thay đổi thế nào?",
      "opts": [
        "$N$ giảm $2$ và $H$ giảm $3$",
        "$N$ tăng thêm $2$ nucleotide và $H$ tăng thêm $3$ liên kết",
        "$N$ tăng thêm $1$ nucleotide và $H$ tăng thêm $2$ liên kết",
        "$N$ không đổi và $H$ tăng thêm $1$ liên kết"
      ],
      "ans": 1,
      "exp": "Thêm 1 cặp G–C (gồm 2 nucleotide, nối bằng 3 LK H) làm $N$ tăng 2 và $H$ tăng 3."
    },
    {
      "id": "b41_mc20",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "TH",
      "q": "Dạng đột biến điểm nào sau đây làm <strong>thay đổi thành phần nucleotide nhưng giữ nguyên cả chiều dài lẫn số liên kết hydrogen</strong> của gene?",
      "opts": [
        "Thay thế 1 cặp A–T bằng 1 cặp T–A",
        "Thêm 1 cặp G–C",
        "Mất 1 cặp A–T",
        "Thay thế 1 cặp A–T bằng 1 cặp G–C"
      ],
      "ans": 0,
      "exp": "Đổi A–T thành T–A (hoặc G–C thành C–G) không đổi tổng số cặp nu và không đổi tổng số liên kết H."
    },
    {
      "id": "b41_mc21",
      "lessonId": "b41",
      "type": "mc",
      "lvl": "VD",
      "q": "Vì sao một đột biến gene xảy ra trong <strong>tế bào da</strong> của người trưởng thành (do phơi nắng tia UV quá mức) thường <strong>không di truyền</strong> cho thế hệ con cái?",
      "opts": [
        "Vì tia UV chỉ đổi màu da mà không tác động lên DNA",
        "Vì tế bào da ở người trưởng thành không chứa phân tử DNA",
        "Vì mọi đột biến gene đều tự sửa chữa hoàn toàn sau 24 giờ",
        "Vì đột biến tế bào sinh dưỡng không truyền qua giao tử"
      ],
      "ans": 3,
      "exp": "Chỉ đột biến phát sinh trong tế bào sinh dục (hoặc tế bào mầm tạo giao tử) mới truyền qua thụ tinh cho thế hệ con."
    },
    {
      "id": "b41_tf01",
      "lessonId": "b41",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình họa 3 dạng đột biến điểm (Mất, Thêm, Thay thế 1 cặp nucleotide):",
      "stmts": [
        {
          "t": "Đột biến mất hoặc thêm 1 cặp nu gây dịch khung đọc mã từ vị trí đột biến trở về sau.",
          "a": true
        },
        {
          "t": "Đột biến thay thế 1 cặp nu làm chiều dài gene thay đổi $3,4\\text{ \\AA}$.",
          "a": false
        },
        {
          "t": "Đột biến mất 1 cặp nu làm chiều dài gene giảm $3,4\\text{ \\AA}$.",
          "a": true
        },
        {
          "t": "Đột biến thêm 1 cặp nu làm chiều dài gene tăng $3,4\\text{ \\AA}$.",
          "a": true
        }
      ],
      "exp": "Đột biến thay thế 1 cặp nu KHÔNG làm thay đổi tổng số nu và chiều dài của gene.",
      "svg": "bio_gene_mutation"
    },
    {
      "id": "b41_tf02",
      "lessonId": "b41",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét ví dụ bệnh <strong>thiếu máu hồng cầu hình liềm</strong> ở người:",
      "stmts": [
        {
          "t": "Bệnh thiếu máu hồng cầu hình liềm là một ví dụ về đột biến số lượng nhiễm sắc thể.",
          "a": false
        },
        {
          "t": "Đột biến làm thay đổi 1 amino acid (Glutamic acid thành Valine), khiến hồng cầu biến dạng hình lưỡi liềm.",
          "a": true
        },
        {
          "t": "Hồng cầu hình liềm vận chuyển oxygen kém và dễ gây tắc nghẽn mạch máu nhỏ.",
          "a": true
        },
        {
          "t": "Nguyên nhân do đột biến thay thế 1 cặp T–A thành A–T trong gene quy định chuỗi $\\beta$-globin của hemoglobin.",
          "a": true
        }
      ],
      "exp": "Bệnh thiếu máu hồng cầu hình liềm là ví dụ kinh điển của ĐỘT BIẾN GENE (đột biến điểm thay thế 1 cặp nu)."
    },
    {
      "id": "b41_tf03",
      "lessonId": "b41",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét nguyên nhân và vai trò của đột biến gene:",
      "stmts": [
        {
          "t": "Mọi cá thể mang allele đột biến lặn đều ngay lập tức biểu hiện bệnh ra kiểu hình.",
          "a": false
        },
        {
          "t": "Đột biến gene có thể phát sinh tự phát do sai sót khi tái bản DNA hoặc do tác nhân môi trường (tia UV, tia X, hóa chất độc, virus).",
          "a": true
        },
        {
          "t": "Đột biến gene tạo ra các allele mới, cung cấp nguồn nguyên liệu sơ cấp cho quá trình tiến hóa và chọn giống.",
          "a": true
        },
        {
          "t": "Giá trị thích nghi (có lợi, có hại hay trung tính) của một đột biến gene phụ thuộc vào tổ hợp gene và điều kiện môi trường sống.",
          "a": true
        }
      ],
      "exp": "Allele đột biến lặn ở trạng thái dị hợp $Aa$ bị allele trội $A$ che lấp nên chưa biểu hiện thành thể đột biến."
    },
    {
      "id": "b41_tf04",
      "lessonId": "b41",
      "type": "tf",
      "lvl": "VD",
      "q": "Một gene $D$ có $A = 600$ và $G = 900$ bị đột biến điểm thành allele $d$ có $A = 601$ và $G = 899$:",
      "stmts": [
        {
          "t": "Tổng số nucleotide của gene trước và sau đột biến đều bằng $3000$ nucleotide.",
          "a": true
        },
        {
          "t": "Dạng đột biến đã xảy ra là thay thế 1 cặp G–C bằng 1 cặp A–T.",
          "a": true
        },
        {
          "t": "Chiều dài của allele $d$ ngắn hơn gene $D$ là $3,4\\text{ \\AA}$.",
          "a": false
        },
        {
          "t": "Số liên kết hydrogen của allele $d$ là $3899$ (giảm 1 liên kết so với gene $D$).",
          "a": true
        }
      ],
      "exp": "Tổng số nu không đổi ($N = 3000$) nên chiều dài của allele $d$ bằng chiều dài gene $D$ ($5100\\text{ \\AA}$)."
    },
    {
      "id": "b41_sa01",
      "lessonId": "b41",
      "type": "sa",
      "lvl": "NB",
      "q": "Có mấy dạng đột biến điểm cơ bản (mất 1 cặp nu, thêm 1 cặp nu, thay thế 1 cặp nu)?",
      "ans": "3",
      "exp": "Gồm 3 dạng đột biến điểm: mất, thêm và thay thế 1 cặp nucleotide.",
      "unit": "dạng"
    },
    {
      "id": "b41_sa02",
      "lessonId": "b41",
      "type": "sa",
      "lvl": "TH",
      "q": "Một gene dài $3400\\text{ \\AA}$ bị đột biến <strong>thêm 1 cặp nucleotide</strong>. Chiều dài mới của gene sau đột biến là bao nhiêu $\\text{\\AA}$?",
      "ans": "3403,4",
      "exp": "Thêm 1 cặp nu làm chiều dài tăng $3,4\\text{ \\AA} \\Rightarrow L' = 3400 + 3,4 = 3403,4\\text{ \\AA}$.",
      "unit": "Å"
    },
    {
      "id": "b41_sa03",
      "lessonId": "b41",
      "type": "sa",
      "lvl": "TH",
      "q": "Một gene có $2600$ liên kết hydrogen bị đột biến <strong>mất 1 cặp G–C</strong>. Số liên kết hydrogen còn lại của gene sau đột biến là bao nhiêu?",
      "ans": "2597",
      "exp": "Mất 1 cặp G–C làm giảm 3 liên kết H $\\Rightarrow H' = 2600 - 3 = 2597$.",
      "unit": "LK"
    },
    {
      "id": "b41_sa04",
      "lessonId": "b41",
      "type": "sa",
      "lvl": "TH",
      "q": "Một gene có $3100$ liên kết hydrogen bị đột biến <strong>thay thế 1 cặp A–T bằng 1 cặp G–C</strong>. Số liên kết hydrogen của gene sau đột biến là bao nhiêu?",
      "ans": "3101",
      "exp": "Thay A–T (2 LK H) bằng G–C (3 LK H) làm tăng 1 liên kết H $\\Rightarrow H' = 3101$.",
      "unit": "LK"
    },
    {
      "id": "b41_sa05",
      "lessonId": "b41",
      "type": "sa",
      "lvl": "VD",
      "q": "Một gene có $N = 2400$ nu bị đột biến mất 3 cặp nu liên tiếp (thuộc trọn 1 bộ ba trong vùng mã hóa). Chuỗi polypeptide tương ứng sau đột biến giảm đi bao nhiêu amino acid?",
      "ans": "1",
      "exp": "Mất đúng 3 cặp nu (1 bộ ba không làm dịch khung phía sau) làm chuỗi polypeptide mất đúng 1 amino acid.",
      "unit": "aa"
    },
    {
      "id": "b41_sa06",
      "lessonId": "b41",
      "type": "sa",
      "lvl": "VD",
      "q": "Gene $A$ có $A = 400,\\; G = 600$ bị đột biến thêm 1 cặp A–T thành allele $a$. Khi allele $a$ tái bản $2$ lần thì môi trường cần cung cấp bao nhiêu nucleotide loại A?",
      "ans": "1203",
      "exp": "Allele $a$ có $A_a = 401$. Sau 2 lần tái bản: $A_{mt} = 401 \\cdot (2^2 - 1) = 401 \\cdot 3 = 1203$ nu.",
      "unit": "nu"
    },
    {
      "id": "b41_es01",
      "lessonId": "b41",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phát biểu khái niệm đột biến gene, thể đột biến và phân biệt 3 dạng đột biến điểm về sự thay đổi chiều dài gene, số liên kết hydrogen và ảnh hưởng đến chuỗi polypeptide.",
      "rubric": [
        {
          "step": "Đột biến gene là biến đổi cấu trúc gene liên quan 1 hay một số cặp nu; thể đột biến là cá thể mang gene đột biến đã biểu hiện ra kiểu hình.",
          "pts": 0.35
        },
        {
          "step": "Mất / Thêm 1 cặp nu: chiều dài giảm / tăng $3,4\\text{ \\AA}$, $H$ giảm / tăng 2 hoặc 3 LK, gây dịch khung đọc mã làm thay đổi nhiều amino acid phía sau.",
          "pts": 0.35
        },
        {
          "step": "Thay thế 1 cặp nu: chiều dài không đổi, $H$ không đổi hoặc tăng/giảm 1 LK, thường chỉ ảnh hưởng tối đa 1 bộ ba (hoặc tạo mã kết thúc sớm).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b41_es02",
      "lessonId": "b41",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân tích ý nghĩa và tác hại của <strong>đột biến gene</strong> đối với sinh vật, tiến hóa và chọn giống (lấy ít nhất 1 ví dụ có hại và 1 ví dụ có lợi).",
      "rubric": [
        {
          "step": "Tác hại: Đa số đột biến gene là lặn và có hại cho bản thân sinh vật vì phá vỡ cân bằng hệ gene (VD: bệnh hồng cầu hình liềm, bạch tạng, máu khó đông).",
          "pts": 0.5
        },
        {
          "step": "Ý nghĩa tích cực: Tạo ra các allele mới làm tăng đa dạng di truyền, cung cấp nguyên liệu sơ cấp cho tiến hóa và chọn giống (VD: giống lúa đột biến CM5 chịu hạn/năng suất cao, cây trồng kháng sâu bệnh).",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b41_es03",
      "lessonId": "b41",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một gene $A$ dài $5100\\text{ \\AA}$ có $A = 600$ và $G = 900$. Gene $A$ bị đột biến điểm thành allele $a$ có chiều dài $5100\\text{ \\AA}$ và $3901$ liên kết hydrogen.<br/>a) Xác định dạng đột biến đã xảy ra.<br/>b) Tính số lượng từng loại nucleotide A, T, G, C của allele $a$.",
      "rubric": [
        {
          "step": "a) Tính $H_A = 2\\cdot 600 + 3\\cdot 900 = 3900$ liên kết.",
          "pts": 0.25
        },
        {
          "step": "So sánh $L_a = L_A = 5100\\text{ \\AA}$ (không đổi chiều dài) và $H_a - H_A = 3901 - 3900 = +1$ LK H $\\Rightarrow$ đột biến <strong>thay thế 1 cặp A–T bằng 1 cặp G–C</strong>.",
          "pts": 0.4
        },
        {
          "step": "b) Số lượng nu của allele $a$: $A = T = 600 - 1 = 599$ nu; $G = C = 900 + 1 = 901$ nu.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b41_es04",
      "lessonId": "b41",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Cho đoạn mạch gốc của gene bình thường: <code>3'-T-A-C-G-G-A-T-C-G-A-A-A-5'</code>.<br/>a) Viết trình tự mRNA tương ứng.<br/>b) So sánh sự thay đổi của mRNA trong hai trường hợp đột biến sau: (1) Thay thế cặp nu thứ 6 (A–T) bằng cặp (G–C); (2) Mất cặp nu thứ 4 (G–C). Từ đó rút ra nhận xét vì sao đột biến mất 1 cặp nu thường nguy hiểm hơn.",
      "rubric": [
        {
          "step": "a) mRNA bình thường: <code>5'-A-U-G-C-C-U-A-G-C-U-U-U-3'</code> (4 bộ ba: AUG–CCU–AGC–UUU).",
          "pts": 0.3
        },
        {
          "step": "b) TH1 (thay A ở vị trí 6 thành G): mRNA thành <code>AUG-CCC-AGC-UUU</code> (chỉ đổi bộ ba số 2 từ CCU sang CCC, các bộ ba sau giữ nguyên).",
          "pts": 0.35
        },
        {
          "step": "TH2 (mất G ở vị trí 4): mRNA thành <code>AUG-CUA-GCU-UU...</code> (dịch khung đọc làm thay đổi toàn bộ các bộ ba từ vị trí đột biến trở về sau nên hậu quả nghiêm trọng hơn nhiều).",
          "pts": 0.35
        }
      ]
    }
  ],
  "b42": [
    {
      "id": "b42_mc01",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở sinh vật nhân thực, <strong>nhiễm sắc thể (NST)</strong> nằm ở vị trí nào trong tế bào?",
      "opts": [
        "Bên ngoài màng sinh chất",
        "Bên trong nhân tế bào",
        "Nằm tự do ngoài môi trường nước",
        "Chỉ có trong không bào"
      ],
      "ans": 1,
      "exp": "NST là cấu trúc mang gene nằm trong nhân tế bào sinh vật nhân thực, dễ bắt màu thuốc nhuộm kiềm tính."
    },
    {
      "id": "b42_mc02",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Về mặt cấu tạo hóa học, mỗi nhiễm sắc thể ở sinh vật nhân thực được cấu tạo chủ yếu từ hai thành phần nào?",
      "opts": [
        "Tinh bột và chất béo",
        "Cellulose và nước",
        "Phân tử DNA và protein loại histone",
        "Chỉ gồm mRNA và lipid"
      ],
      "ans": 2,
      "exp": "Phân tử DNA xoắn quanh các khối cầu protein histone tạo thành chuỗi nucleosome rồi đóng xoắn thành NST.",
      "svg": "bio_chromosome"
    },
    {
      "id": "b42_mc03",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở kì giữa của quá trình phân bào (khi đóng xoắn cực đại, quan sát rõ nhất hình dạng), mỗi nhiễm sắc thể kép gồm:",
      "opts": [
        "4 phân tử RNA tách rời nhau",
        "3 chromatid xếp thành hình tròn",
        "2 chromatid chị em dính nhau tại tâm động",
        "Chỉ có 1 tâm động không có cánh NST"
      ],
      "ans": 2,
      "exp": "Mỗi NST kép ở kì giữa gồm 2 chromatid (nhiễm sắc tử chị em) dính nhau tại tâm động.",
      "svg": "bio_chromosome"
    },
    {
      "id": "b42_mc04",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Bộ nhiễm sắc thể lưỡng bội ($2n$)</strong> có đặc điểm nào sau đây?",
      "opts": [
        "Các NST tồn tại thành từng cặp tương đồng, có trong tế bào sinh dưỡng",
        "Chỉ chứa 1 NST của mỗi cặp tương đồng, có trong giao tử",
        "Chỉ có ở vi khuẩn nhân sơ",
        "Không mang gene quy định tính trạng"
      ],
      "ans": 0,
      "exp": "Tế bào sinh dưỡng (soma) chứa bộ NST lưỡng bội $2n$ gồm các cặp tương đồng; giao tử chứa bộ đơn bội $n$."
    },
    {
      "id": "b42_mc05",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Bộ nhiễm sắc thể đơn bội ($n$)</strong> tồn tại trong loại tế bào nào của cơ thể sinh vật lưỡng bội?",
      "opts": [
        "Trong giao tử",
        "Trong tế bào da và tế bào cơ",
        "Trong tế bào hợp tử",
        "Trong tế bào rễ và lá cây"
      ],
      "ans": 0,
      "exp": "Giao tử được tạo ra qua giảm phân nên chứa bộ NST đơn bội $n$."
    },
    {
      "id": "b42_mc06",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Bộ nhiễm sắc thể lưỡng bội ở <strong>người</strong> bình thường có số lượng là bao nhiêu?",
      "opts": [
        "$2n = 46$ (23 cặp NST)",
        "$2n = 48$ (24 cặp NST)",
        "$2n = 8$ (4 cặp NST)",
        "$2n = 24$ (12 cặp NST)"
      ],
      "ans": 0,
      "exp": "Người có $2n = 46$ NST (gồm 22 cặp NST thường + 1 cặp NST giới tính XX hoặc XY)."
    },
    {
      "id": "b42_mc07",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Bộ NST lưỡng bội của <strong>Ruồi giấm</strong> và <strong>Đậu Hà Lan</strong> lần lượt là:",
      "opts": [
        "Ruồi giấm $2n = 14$; Đậu Hà Lan $2n = 8$",
        "Ruồi giấm $2n = 46$; Đậu Hà Lan $2n = 24$",
        "Ruồi giấm $2n = 20$; Đậu Hà Lan $2n = 78$",
        "Ruồi giấm $2n = 8$; Đậu Hà Lan $2n = 14$"
      ],
      "ans": 3,
      "exp": "Mốc SGK hay thi: Ruồi giấm $2n = 8$, Đậu Hà Lan $2n = 14$, Ngô $2n = 20$, Cà chua & Lúa nước $2n = 24$, Người $2n = 46$, Gà/Chó $2n = 78$."
    },
    {
      "id": "b42_mc08",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tế bào sinh dưỡng của cơ thể người bình thường, có bao nhiêu cặp <strong>NST thường</strong> và bao nhiêu cặp <strong>NST giới tính</strong>?",
      "opts": [
        "44 cặp NST thường và 2 cặp NST giới tính",
        "22 cặp NST thường và 1 cặp NST giới tính",
        "23 cặp NST thường và 2 cặp NST giới tính",
        "1 cặp NST thường và 22 cặp NST giới tính"
      ],
      "ans": 1,
      "exp": "Người ($2n = 46 = 23$ cặp) gồm 22 cặp NST thường ($44A$) giống nhau ở hai giới và 1 cặp NST giới tính ($XX$ hoặc $XY$)."
    },
    {
      "id": "b42_mc09",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "TH",
      "q": "Cây cà chua và cây lúa nước đều có số lượng NST lưỡng bội bằng nhau ($2n = 24$). Nhận định nào sau đây là <strong>đúng</strong>?",
      "opts": [
        "Cà chua và lúa nước thực chất là cùng một loài",
        "Số lượng $2n = 24$ chứng tỏ chúng không có tính đặc trưng của bộ NST",
        "Chúng có chung một bộ NST hoàn toàn giống hệt nhau",
        "Chúng có bộ NST khác nhau vì khác nhau về hình dạng, kích thước và cấu trúc trên NST"
      ],
      "ans": 3,
      "exp": "Bẫy SGK kinh điển: Tính đặc trưng của bộ NST mỗi loài thể hiện ở cả 3 yếu tố: SỐ LƯỢNG, HÌNH DẠNG và CẤU TRÚC (gene)."
    },
    {
      "id": "b42_mc10",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "TH",
      "q": "Gà có $2n = 78$ NST trong khi Người chỉ có $2n = 46$ NST. Điều này chứng tỏ:",
      "opts": [
        "Con người có ít gene hơn gà",
        "Gà tiến hóa cao hơn con người",
        "Số lượng NST không phản ánh trình độ tiến hóa",
        "Bộ NST ở động vật luôn nhỏ hơn thực vật"
      ],
      "ans": 2,
      "exp": "Số lượng NST $2n$ là đặc trưng riêng của từng loài, không tỉ lệ thuận với mức độ tiến hóa."
    },
    {
      "id": "b42_mc11",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "TH",
      "q": "Cặp <strong>nhiễm sắc thể tương đồng</strong> là cặp NST có đặc điểm nào sau đây?",
      "opts": [
        "Gồm 2 NST giống hình thái (1 từ bố, 1 từ mẹ)",
        "Cả 2 chiếc đều có nguồn gốc duy nhất từ mẹ",
        "Chỉ tồn tại trong tinh trùng và trứng",
        "Gồm 2 NST khác hẳn nhau về kích thước ở mọi cặp"
      ],
      "ans": 0,
      "exp": "Mỗi cặp NST tương đồng gồm 1 chiếc từ bố và 1 chiếc từ mẹ, giống nhau về hình thái và vị trí gene."
    },
    {
      "id": "b42_mc12",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "TH",
      "q": "Tại sao trong nghiên cứu tế bào học, người ta thường quan sát và chụp ảnh bộ NST (lập nhiễm sắc thể đồ) ở <strong>kì giữa</strong> của quá trình phân bào?",
      "opts": [
        "Ở kì giữa NST đóng xoắn cực đại, rõ hình thái nhất",
        "Vì ở kì giữa số lượng NST tăng gấp 4 lần",
        "Vì ở kì giữa các NST duỗi xoắn hoàn toàn thành sợi mảnh",
        "Vì ở kì giữa màng nhân dày nhất"
      ],
      "ans": 0,
      "exp": "Đóng xoắn cực đại ở kì giữa giúp NST ngắn, dày, tách biệt rõ từng chiếc hình que, chữ V, chữ J, hình hạt."
    },
    {
      "id": "b42_mc13",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong cơ thể sinh vật lưỡng bội, sự sắp xếp các gene trên nhiễm sắc thể có đặc điểm gì?",
      "opts": [
        "Các gene di chuyển ngẫu nhiên sang các NST khác mỗi ngày",
        "Gene chỉ nằm ở tâm động của NST",
        "Mỗi NST mang nhiều gene xếp dọc tại vị trí xác định",
        "Mỗi NST chỉ mang duy nhất 1 gene"
      ],
      "ans": 2,
      "exp": "Trên một NST có hàng trăm đến hàng nghìn gene phân bố theo hàng dọc tại các vị trí xác định."
    },
    {
      "id": "b42_mc14",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở loài Ngô có bộ NST lưỡng bội $2n = 20$. Số lượng NST trong tế bào rễ ngô, trong hạt phấn (giao tử đực) và trong hợp tử ngô lần lượt là:",
      "opts": [
        "$10,\\; 10,\\; 20$",
        "$10,\\; 20,\\; 10$",
        "$20,\\; 20,\\; 40$",
        "$20,\\; 10,\\; 20$"
      ],
      "ans": 3,
      "exp": "Tế bào rễ (sinh dưỡng) có $2n = 20$; giao tử (hạt phấn) có $n = 10$; hợp tử khôi phục $2n = 20$."
    },
    {
      "id": "b42_mc15",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở ruồi giấm ($2n = 8$), tại <strong>kì giữa của nguyên phân</strong>, trong một tế bào sinh dưỡng có bao nhiêu NST kép và bao nhiêu chromatid?",
      "opts": [
        "$16$ NST kép và $32$ chromatid",
        "$8$ NST đơn và $8$ chromatid",
        "$8$ NST kép và $16$ chromatid",
        "$4$ NST kép và $8$ chromatid"
      ],
      "ans": 2,
      "exp": "Ở kì giữa nguyên phân, tế bào có $2n = 8$ NST kép; mỗi NST kép gồm 2 chromatid $\\Rightarrow 8 \\cdot 2 = 16$ chromatid."
    },
    {
      "id": "b42_mc16",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "VD",
      "q": "Một tế bào sinh dưỡng của người bình thường ($2n = 46$) đang ở kì giữa nguyên phân có bao nhiêu tâm động và bao nhiêu chromatid?",
      "opts": [
        "$46$ tâm động và $46$ chromatid",
        "$46$ tâm động và $92$ chromatid",
        "$92$ tâm động và $92$ chromatid",
        "$23$ tâm động và $46$ chromatid"
      ],
      "ans": 1,
      "exp": "Mỗi NST kép có 1 tâm động và 2 chromatid $\\Rightarrow 46$ NST kép có $46$ tâm động và $46 \\cdot 2 = 92$ chromatid."
    },
    {
      "id": "b42_mc17",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Bộ nhiễm sắc thể lưỡng bội của <strong>Lúa nước</strong> và <strong>Cà chua</strong> cùng có số lượng là bao nhiêu?",
      "opts": [
        "$2n = 24$",
        "$2n = 46$",
        "$2n = 14$",
        "$2n = 8$"
      ],
      "ans": 0,
      "exp": "Cà chua và Lúa nước đều có $2n = 24$, nhưng khác nhau về hình dạng, kích thước và cấu trúc gene."
    },
    {
      "id": "b42_mc18",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "NB",
      "q": "Bộ phận nào trên nhiễm sắc thể kép kì giữa là điểm gắn kết hai chromatid chị em và là nơi đính vào sợi tơ của thoi phân bào?",
      "opts": [
        "Ribosome",
        "Tâm động",
        "Màng nhân",
        "Lục lạp"
      ],
      "ans": 1,
      "exp": "Tâm động gắn kết 2 chromatid chị em và giúp NST trượt về 2 cực tế bào khi phân bào."
    },
    {
      "id": "b42_mc19",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một tế bào trứng (giao tử cái) bình thường của loài <strong>Ngô ($2n = 20$)</strong> có chứa bao nhiêu nhiễm sắc thể?",
      "opts": [
        "$20$ nhiễm sắc thể",
        "$10$ nhiễm sắc thể",
        "$40$ nhiễm sắc thể",
        "$5$ nhiễm sắc thể"
      ],
      "ans": 1,
      "exp": "Giao tử mang bộ NST đơn bội $n = 20/2 = 10$ NST."
    },
    {
      "id": "b42_mc20",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong tế bào sinh dưỡng của một loài sinh vật lưỡng bội, các cặp NST thường giống nhau ở hai giới được gọi là gì?",
      "opts": [
        "Thể cực",
        "Giao tử đơn bội",
        "Nhiễm sắc thể giới tính",
        "Nhiễm sắc thể thường"
      ],
      "ans": 3,
      "exp": "Tế bào sinh dưỡng gồm các cặp NST thường (giống nhau 2 giới) và cặp NST giới tính."
    },
    {
      "id": "b42_mc21",
      "lessonId": "b42",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong phòng thí nghiệm tế bào học, để quan sát rõ hình thái đặc trưng (hình hạt, hình que, chữ V) của bộ nhiễm sắc thể ở một loài cây trồng, cần chọn các tế bào đang ở vị trí mô và thời điểm nào?",
      "opts": [
        "Tế bào đỉnh sinh trưởng rễ đang ở kì giữa nguyên phân",
        "Tế bào gỗ đã hóa bần ở vỏ thân cây già ngừng phân chia",
        "Tế bào đang ở kì trung gian khi NST duỗi xoắn cực đại",
        "Tế bào lá già đã rụng xuống đất khô héo nhiều ngày"
      ],
      "ans": 0,
      "exp": "Đỉnh sinh trưởng rễ phân bào mạnh và kì giữa là lúc NST đóng xoắn cực đại, hiện rõ hình dạng nhất."
    },
    {
      "id": "b42_tf01",
      "lessonId": "b42",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình họa cấu trúc NST kép ở kì giữa và bộ NST đặc trưng của một số loài:",
      "stmts": [
        {
          "t": "Bộ NST lưỡng bội ở người là $2n = 46$ và bộ đơn bội trong tinh trùng/trứng là $n = 23$.",
          "a": true
        },
        {
          "t": "NST được cấu tạo từ phân tử DNA liên kết với protein histone.",
          "a": true
        },
        {
          "t": "Tế bào sinh dưỡng của mọi loài sinh vật đều chỉ chứa bộ NST đơn bội $n$.",
          "a": false
        },
        {
          "t": "Mỗi NST kép ở kì giữa gồm 2 chromatid chị em dính nhau tại tâm động.",
          "a": true
        }
      ],
      "exp": "Tế bào sinh dưỡng chứa bộ NST LƯỠNG BỘI ($2n$); chỉ giao tử mới chứa bộ đơn bội ($n$).",
      "svg": "bio_chromosome"
    },
    {
      "id": "b42_tf02",
      "lessonId": "b42",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét bảng số lượng bộ NST $2n$ của các loài: Ruồi giấm ($8$), Đậu Hà Lan ($14$), Ngô ($20$), Cà chua ($24$), Lúa nước ($24$), Người ($46$), Gà ($78$):",
      "stmts": [
        {
          "t": "Số lượng NST trong giao tử (tế bào trứng) của đậu Hà Lan là $7$ NST và của gà là $39$ NST.",
          "a": true
        },
        {
          "t": "Vì cà chua và lúa nước đều có $2n = 24$ nên bộ NST của chúng giống hệt nhau về cấu trúc gene.",
          "a": false
        },
        {
          "t": "Mỗi loài sinh vật có một bộ NST đặc trưng về số lượng, hình dạng và cấu trúc.",
          "a": true
        },
        {
          "t": "Gà có $2n = 78$ lớn hơn người ($2n = 46$) chứng tỏ số lượng NST không quyết định mức độ tiến hóa.",
          "a": true
        }
      ],
      "exp": "Cà chua và lúa nước cùng $2n = 24$ nhưng khác nhau hoàn toàn về hình dạng, kích thước và cấu trúc gene trên NST."
    },
    {
      "id": "b42_tf03",
      "lessonId": "b42",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh NST thường (autosome) và NST giới tính trong tế bào sinh dưỡng người bình thường ($2n = 46$):",
      "stmts": [
        {
          "t": "NST thường chỉ mang gene quy định tính trạng thường, còn NST giới tính mang gene quy định giới tính và một số tính trạng khác.",
          "a": true
        },
        {
          "t": "NST thường gồm 22 cặp giống nhau hoàn toàn về hình thái ở cả nam và nữ.",
          "a": true
        },
        {
          "t": "NST giới tính gồm 1 cặp khác nhau giữa hai giới: nữ là $XX$ (tương đồng), nam là $XY$ (không tương đồng hoàn toàn).",
          "a": true
        },
        {
          "t": "Trong tế bào da của nam giới không có cặp NST giới tính XY mà chỉ có trong tinh hoàn.",
          "a": false
        }
      ],
      "exp": "Mọi tế bào sinh dưỡng (da, cơ, gan...) của nam giới đều mang đầy đủ bộ NST $44A + XY$."
    },
    {
      "id": "b42_tf04",
      "lessonId": "b42",
      "type": "tf",
      "lvl": "VD",
      "q": "Một loài thực vật lưỡng bội có bộ NST $2n = 14$ (Đậu Hà Lan):",
      "stmts": [
        {
          "t": "Trong mỗi tế bào lá non có $7$ cặp NST tương đồng.",
          "a": true
        },
        {
          "t": "Khi thụ tinh tạo hợp tử, bộ NST của hợp tử tăng lên thành $4n = 28$ NST.",
          "a": false
        },
        {
          "t": "Trong mỗi tế bào noãn (giao tử cái) có $7$ NST đơn không tồn tại thành cặp tương đồng.",
          "a": true
        },
        {
          "t": "Khi tế bào rễ bước vào kì giữa của nguyên phân, có $14$ NST kép tương ứng $28$ chromatid.",
          "a": true
        }
      ],
      "exp": "Thụ tinh kết hợp giao tử đực ($n = 7$) và giao tử cái ($n = 7$) khôi phục lại đúng bộ lưỡng bội $2n = 14$."
    },
    {
      "id": "b42_sa01",
      "lessonId": "b42",
      "type": "sa",
      "lvl": "NB",
      "q": "Bộ NST đơn bội ($n$) trong một tế bào tinh trùng hoặc tế bào trứng bình thường của người có bao nhiêu nhiễm sắc thể?",
      "ans": "23",
      "exp": "Người có $2n = 46 \\Rightarrow$ giao tử có $n = 23$ NST.",
      "unit": "NST"
    },
    {
      "id": "b42_sa02",
      "lessonId": "b42",
      "type": "sa",
      "lvl": "NB",
      "q": "Bộ NST lưỡng bội ($2n$) của Ruồi giấm có bao nhiêu nhiễm sắc thể?",
      "ans": "8",
      "exp": "Ruồi giấm có $2n = 8$ NST (4 cặp).",
      "unit": "NST"
    },
    {
      "id": "b42_sa03",
      "lessonId": "b42",
      "type": "sa",
      "lvl": "TH",
      "q": "Ở loài Ngô ($2n = 20$), một tế bào sinh dưỡng đang ở kì giữa của nguyên phân chứa bao nhiêu chromatid?",
      "ans": "40",
      "exp": "$20$ NST kép $\\times 2 = 40$ chromatid.",
      "unit": "chromatid"
    },
    {
      "id": "b42_sa04",
      "lessonId": "b42",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong một tế bào sinh dưỡng của nữ giới bình thường ($2n = 46$), có bao nhiêu chiếc <strong>nhiễm sắc thể thường</strong>?",
      "ans": "44",
      "exp": "$22$ cặp NST thường $= 44$ chiếc NST thường (cộng thêm 2 NST giới tính XX).",
      "unit": "NST"
    },
    {
      "id": "b42_sa05",
      "lessonId": "b42",
      "type": "sa",
      "lvl": "VD",
      "q": "Ở loài Gà có $2n = 78$. Một tế bào trứng (giao tử cái) của gà chứa bao nhiêu nhiễm sắc thể?",
      "ans": "39",
      "exp": "$n = 78 / 2 = 39$ NST.",
      "unit": "NST"
    },
    {
      "id": "b42_sa06",
      "lessonId": "b42",
      "type": "sa",
      "lvl": "VD",
      "q": "Ở loài Đậu Hà Lan ($2n = 14$), có bao nhiêu <strong>cặp nhiễm sắc thể tương đồng</strong> trong mỗi tế bào thân cây?",
      "ans": "7",
      "exp": "$2n = 14 \\Rightarrow$ có $n = 7$ cặp NST tương đồng.",
      "unit": "cặp"
    },
    {
      "id": "b42_es01",
      "lessonId": "b42",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Mô tả cấu trúc hóa học và hình dạng đặc trưng của <strong>nhiễm sắc thể</strong> ở kì giữa quá trình phân bào. Giải thích vì sao kì giữa là thời điểm thích hợp nhất để quan sát NST dưới kính hiển vi.",
      "rubric": [
        {
          "step": "Cấu trúc hóa học: Mỗi NST cấu tạo từ 1 phân tử DNA liên kết với protein loại histone (tạo chuỗi nucleosome đóng xoắn nhiều bậc).",
          "pts": 0.35
        },
        {
          "step": "Hình dạng kì giữa: NST kép gồm 2 chromatid chị em dính nhau tại tâm động, có hình dạng đặc trưng (hình hạt, que, chữ V, chữ J).",
          "pts": 0.35
        },
        {
          "step": "Giải thích: Ở kì giữa, NST co xoắn cực đại nên ngắn, dày, tách biệt và hiện rõ hình thái nhất.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b42_es02",
      "lessonId": "b42",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt <strong>bộ NST lưỡng bội ($2n$)</strong> và <strong>bộ NST đơn bội ($n$)</strong> (về loại tế bào tồn tại, sự tồn tại cặp tương đồng và lấy ví dụ cụ thể ở Người và Đậu Hà Lan).",
      "rubric": [
        {
          "step": "Bộ NST lưỡng bội ($2n$): Có trong tế bào sinh dưỡng và tế bào sinh dục sơ khai; NST tồn tại thành từng cặp tương đồng (1 từ bố, 1 từ mẹ).",
          "pts": 0.4
        },
        {
          "step": "Bộ NST đơn bội ($n$): Có trong giao tử (trứng, tinh trùng); chỉ chứa 1 NST của mỗi cặp tương đồng (không thành cặp).",
          "pts": 0.4
        },
        {
          "step": "Ví dụ: Người ($2n = 46, n = 23$); Đậu Hà Lan ($2n = 14, n = 7$).",
          "pts": 0.2
        }
      ]
    },
    {
      "id": "b42_es03",
      "lessonId": "b42",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trình bày 3 tiêu chí thể hiện <strong>tính đặc trưng của bộ NST ở mỗi loài</strong>. Dùng ví dụ về Cà chua ($2n = 24$), Lúa nước ($2n = 24$) và Gà ($2n = 78$) so với Người ($2n = 46$) để làm rõ hai lưu ý quan trọng về bộ NST.",
      "rubric": [
        {
          "step": "3 tiêu chí đặc trưng: Đặc trưng về số lượng, hình dạng (kích thước) và cấu trúc (trình tự phân bố các gene trên NST).",
          "pts": 0.4
        },
        {
          "step": "Lưu ý 1 (Cà chua & Lúa nước cùng $2n = 24$): Các loài khác nhau có thể trùng số lượng NST nhưng vẫn khác biệt hoàn toàn về hình dạng và cấu trúc gene.",
          "pts": 0.3
        },
        {
          "step": "Lưu ý 2 (Gà $78$ vs Người $46$): Số lượng NST nhiều hay ít không phản ánh trình độ tiến hóa của loài.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b42_es04",
      "lessonId": "b42",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Xét 1 tế bào sinh dưỡng của loài Ngô ($2n = 20$) và 1 tế bào sinh dưỡng của Người ($2n = 46$).<br/>a) Xác định số NST, số cặp NST tương đồng và số NST trong giao tử của mỗi loài.<br/>b) Khi tế bào sinh dưỡng của mỗi loài bước vào kì giữa của nguyên phân thì số NST kép, số tâm động và số chromatid trong mỗi tế bào bằng bao nhiêu?",
      "rubric": [
        {
          "step": "a) Ngô: $20$ NST, $10$ cặp tương đồng, giao tử $n = 10$ NST. Người: $46$ NST, $23$ cặp tương đồng, giao tử $n = 23$ NST.",
          "pts": 0.45
        },
        {
          "step": "b) Kì giữa nguyên phân ở Ngô: $20$ NST kép, $20$ tâm động, $40$ chromatid.",
          "pts": 0.25
        },
        {
          "step": "Kì giữa nguyên phân ở Người: $46$ NST kép, $46$ tâm động, $92$ chromatid.",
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
