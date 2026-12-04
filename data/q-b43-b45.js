/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 7 (Gói 5.15): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 43, Bài 44, Bài 45)
 * Đường dẫn: data/q-b43-b45.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b43": [
    {
      "id": "b43_mc01",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Quá trình <strong>nguyên phân</strong> (phân bào nguyên nhiễm) xảy ra ở loại tế bào nào sau đây?",
      "opts": [
        "Tế bào sinh dưỡng (soma) và tế bào sinh dục sơ khai",
        "Chỉ xảy ra ở vi khuẩn nhân sơ",
        "Chỉ xảy ra ở tinh trùng và tế bào trứng",
        "Chỉ xảy ra ở tế bào sinh dục chín tạo giao tử"
      ],
      "ans": 0,
      "exp": "Nguyên phân xảy ra ở tế bào sinh dưỡng và tế bào sinh dục sơ khai giúp cơ thể lớn lên và tạo mô mới."
    },
    {
      "id": "b43_mc02",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Kết quả của quá trình <strong>nguyên phân</strong> từ 1 tế bào mẹ có bộ NST lưỡng bội ($2n$) là tạo ra:",
      "opts": [
        "4 tế bào con có bộ NST đơn bội $n$",
        "4 tế bào con có bộ NST $4n$",
        "2 tế bào con có bộ NST đơn bội $n$",
        "2 tế bào con có bộ NST $2n$ giống hệt mẹ"
      ],
      "ans": 3,
      "exp": "Nguyên phân gồm 1 lần nhân đôi NST và 1 lần phân bào tạo 2 tế bào con ($2n$) giống hệt mẹ.",
      "svg": "bio_mitosis_meiosis"
    },
    {
      "id": "b43_mc03",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong quá trình <strong>giảm phân</strong> (phân bào giảm nhiễm) của 1 tế bào sinh dục chín ($2n$), NST nhân đôi mấy lần và tế bào phân chia liên tiếp mấy lần?",
      "opts": [
        "NST nhân đôi 2 lần, tế bào phân chia 1 lần",
        "NST không nhân đôi, tế bào phân chia 2 lần",
        "NST nhân đôi 1 lần, tế bào phân chia liên tiếp 2 lần",
        "NST nhân đôi 2 lần, tế bào phân chia 2 lần"
      ],
      "ans": 2,
      "exp": "Bẫy hay gặp: Trong giảm phân, NST chỉ nhân đôi DUY NHẤT 1 lần ở kì trung gian trước GP I, còn tế bào phân chia 2 lần liên tiếp (GP I và GP II).",
      "svg": "bio_mitosis_meiosis"
    },
    {
      "id": "b43_mc04",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Kết quả của quá trình <strong>giảm phân</strong> từ 1 tế bào sinh dục chín ($2n$) là tạo ra:",
      "opts": [
        "2 tế bào con có bộ NST lưỡng bội ($2n$)",
        "4 tế bào con ($n$) khác nhau về tổ hợp NST",
        "4 tế bào con có bộ NST lưỡng bội ($2n$)",
        "2 tế bào con có bộ NST đơn bội ($n$)"
      ],
      "ans": 1,
      "exp": "Giảm phân giảm số lượng NST đi một nửa ($2n \\to n$), tạo 4 tế bào con đơn bội."
    },
    {
      "id": "b43_mc05",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở động vật, từ <strong>1 tế bào sinh tinh ($2n$)</strong> giảm phân bình thường tạo ra bao nhiêu tinh trùng ($n$)?",
      "opts": [
        "1 tinh trùng ($n$) và 3 thể cực",
        "4 tinh trùng ($n$)",
        "8 tinh trùng ($n$)",
        "2 tinh trùng ($n$)"
      ],
      "ans": 1,
      "exp": "1 tế bào sinh tinh ($2n$) giảm phân tạo 4 tinh trùng ($n$) đều có khả năng thụ tinh."
    },
    {
      "id": "b43_mc06",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở động vật, từ <strong>1 tế bào sinh trứng ($2n$)</strong> giảm phân bình thường tạo ra bao nhiêu tế bào trứng có khả năng thụ tinh?",
      "opts": [
        "4 thể cực không có trứng",
        "1 tế bào trứng ($n$) và 3 thể cực",
        "2 tế bào trứng ($n$) và 2 thể cực",
        "4 tế bào trứng ($n$) giống nhau"
      ],
      "ans": 1,
      "exp": "1 tế bào sinh trứng ($2n$) giảm phân tạo 1 tế bào trứng ($n$) kích thước lớn giàu chất dinh dưỡng và 3 thể cực nhỏ tiêu biến."
    },
    {
      "id": "b43_mc07",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Thứ tự đúng của 4 kì phân chia nhân trong quá trình <strong>nguyên phân</strong> là:",
      "opts": [
        "Kì giữa $\\to$ Kì đầu $\\to$ Kì sau $\\to$ Kì cuối",
        "Kì đầu $\\to$ Kì sau $\\to$ Kì giữa $\\to$ Kì cuối",
        "Kì đầu $\\to$ Kì giữa $\\to$ Kì sau $\\to$ Kì cuối",
        "Kì cuối $\\to$ Kì sau $\\to$ Kì giữa $\\to$ Kì đầu"
      ],
      "ans": 2,
      "exp": "Trình tự chuẩn: Kì đầu (co xoắn) $\\to$ Kì giữa (xếp 1 hàng mặt phẳng xích đạo) $\\to$ Kì sau (tách chromatid) $\\to$ Kì cuối (tạo 2 nhân mới)."
    },
    {
      "id": "b43_mc08",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Ứng dụng thực tiễn nào sau đây trong nông nghiệp dựa trực tiếp vào cơ sở sinh học của quá trình <strong>nguyên phân</strong>?",
      "opts": [
        "Gây đột biến đa bội $3n$ bằng colchicine",
        "Ủ phân chuồng tạo khí biogas",
        "Lai tạo hai giống cây khác nhau để tạo biến dị tổ hợp",
        "Nuôi cấy mô, giâm cành nhân nhanh giống sạch bệnh"
      ],
      "ans": 3,
      "exp": "Nguyên phân tạo các tế bào con có kiểu gene giống hệt mẹ nên là cơ sở của sinh sản vô tính và nuôi cấy mô."
    },
    {
      "id": "b43_mc09",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "TH",
      "q": "Sự khác nhau nổi bật nhất về cách xếp hàng của các NST kép trên mặt phẳng xích đạo ở <strong>Kì giữa nguyên phân</strong> so với <strong>Kì giữa giảm phân I</strong> là gì?",
      "opts": [
        "Cả hai đều xếp ngẫu nhiên không thành hàng",
        "Kì giữa nguyên phân xếp thành 2 hàng; Kì giữa giảm phân I xếp thành 1 hàng",
        "Cả hai đều xếp thành 1 hàng duy nhất",
        "Kì giữa nguyên phân xếp thành 1 hàng; Kì giữa giảm phân I xếp thành 2 hàng"
      ],
      "ans": 3,
      "exp": "Xếp thành 2 hàng tương đồng ở Kì giữa GP I là tiền đề để các cặp NST tương đồng phân li độc lập giảm bộ NST từ $2n \\to n$."
    },
    {
      "id": "b43_mc10",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "TH",
      "q": "Sự phối hợp giữa 3 quá trình <strong>Nguyên phân, Giảm phân và Thụ tinh</strong> ở các loài sinh sản hữu tính có ý nghĩa sinh học to lớn nào?",
      "opts": [
        "Ổn định bộ NST $2n$ loài và tạo biến dị tổ hợp",
        "Làm bộ NST của loài tăng gấp đôi sau mỗi thế hệ",
        "Chỉ giúp cơ thể sinh vật sinh sản vô tính",
        "Loại bỏ hoàn toàn mọi biến dị tổ hợp"
      ],
      "ans": 0,
      "exp": "Giảm phân ($2n \\to n$) + Thụ tinh ($n + n \\to 2n$) khôi phục $2n$; phân li độc lập và tổ hợp ngẫu nhiên tạo biến dị tổ hợp."
    },
    {
      "id": "b43_mc11",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi một tế bào sinh dưỡng ($2n$) ở <strong>kì sau của nguyên phân</strong> (các chromatid đã tách nhau tại tâm động và di chuyển về 2 cực tế bào), số lượng NST đơn hiện có trong tế bào đó là:",
      "opts": [
        "$n$ NST đơn",
        "$2n$ NST đơn",
        "$2n$ NST kép",
        "$4n$ NST đơn"
      ],
      "ans": 3,
      "exp": "Ở kì sau nguyên phân, $2n$ NST kép tách thành $4n$ NST đơn chia đều về 2 cực (mỗi cực nhận $2n$ NST đơn)."
    },
    {
      "id": "b43_mc12",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong công nghệ <strong>nuôi cấy mô thực vật</strong> (nhân giống hoa lan, chuối cấy mô, khoai tây sạch bệnh), từ một mẩu mô đỉnh sinh trưởng ban đầu có thể tạo ra hàng nghìn cây con giống hệt nhau về kiểu gene nhờ cơ chế nào?",
      "opts": [
        "Quá trình giảm phân tạo hàng nghìn giao tử khác nhau",
        "Quá trình nguyên phân liên tiếp giữ nguyên bộ NST $2n$ của tế bào gốc",
        "Quá trình thụ tinh chéo giữa nhiều loài",
        "Quá trình đột biến số lượng NST liên tục"
      ],
      "ans": 1,
      "exp": "Tế bào đỉnh sinh trưởng nguyên phân liên tiếp tạo mô sẹo rồi biệt hóa thành cây con đồng nhất kiểu gene."
    },
    {
      "id": "b43_mc13",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "TH",
      "q": "Điều gì sẽ xảy ra với bộ NST của các loài sinh sản hữu tính nếu quá trình tạo giao tử <strong>chỉ diễn ra nguyên phân mà không có giảm phân</strong>?",
      "opts": [
        "Không ảnh hưởng gì đến sự phát triển của hợp tử",
        "Bộ NST vẫn giữ nguyên $2n$ mãi mãi",
        "Bộ NST tăng gấp đôi mỗi thế hệ, phá vỡ loài",
        "Bộ NST giảm dần còn $n/2$"
      ],
      "ans": 2,
      "exp": "Không có giảm phân giảm bộ NST xuống $n$ thì thụ tinh sẽ làm số NST nhân đôi liên tục qua từng thế hệ."
    },
    {
      "id": "b43_mc14",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "VD",
      "q": "Một tế bào sinh dưỡng của Ruồi giấm ($2n = 8$) thực hiện nguyên phân liên tiếp $4$ lần. Số tế bào con tạo thành và tổng số NST có trong tất cả các tế bào con đó lần lượt là:",
      "opts": [
        "$32$ tế bào con và $256$ NST",
        "$8$ tế bào con và $64$ NST",
        "$16$ tế bào con và $64$ NST",
        "$16$ tế bào con và $128$ NST"
      ],
      "ans": 3,
      "exp": "Số tế bào con $= 2^4 = 16$ tế bào; mỗi tế bào có $2n = 8$ NST $\\Rightarrow$ tổng NST $= 16 \\cdot 8 = 128$ NST."
    },
    {
      "id": "b43_mc15",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở một cơ thể động vật có $10$ tế bào sinh tinh ($2n = 24$) và $10$ tế bào sinh trứng ($2n = 24$) cùng tiến hành giảm phân bình thường. Tổng số tinh trùng và tổng số tế bào trứng tạo thành lần lượt là:",
      "opts": [
        "$40$ tinh trùng và $10$ tế bào trứng",
        "$40$ tinh trùng và $40$ tế bào trứng",
        "$20$ tinh trùng và $10$ tế bào trứng",
        "$10$ tinh trùng và $10$ tế bào trứng"
      ],
      "ans": 0,
      "exp": "$10$ TB sinh tinh $\\to 10 \\cdot 4 = 40$ tinh trùng; $10$ TB sinh trứng $\\to 10 \\cdot 1 = 10$ trứng (và $30$ thể cực tiêu biến)."
    },
    {
      "id": "b43_mc16",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "VD",
      "q": "Một tế bào sinh dưỡng của Đậu Hà Lan ($2n = 14$) nguyên phân liên tiếp $3$ lần. Tổng số NST đơn mới tương đương mà môi trường nội bào đã cung cấp cho quá trình nguyên phân này là:",
      "opts": [
        "$42$ NST",
        "$112$ NST",
        "$98$ NST",
        "$56$ NST"
      ],
      "ans": 2,
      "exp": "Công thức tính NST môi trường cung cấp: $2n \\cdot (2^k - 1) = 14 \\cdot (2^3 - 1) = 14 \\cdot 7 = 98$ NST."
    },
    {
      "id": "b43_mc17",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Quá trình <strong>giảm phân</strong> xảy ra ở loại tế bào nào trong cơ thể sinh vật sinh sản hữu tính?",
      "opts": [
        "Tế bào sinh dục chín",
        "Hồng cầu không nhân",
        "Tế bào rễ cây đang mọc dài",
        "Tế bào da và tế bào cơ"
      ],
      "ans": 0,
      "exp": "Giảm phân chỉ diễn ra ở tế bào sinh dục chín để tạo giao tử có bộ NST đơn bội $n$."
    },
    {
      "id": "b43_mc18",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong nguyên phân, ở kì nào các nhiễm sắc thể kép xếp thành <strong>1 hàng</strong> trên mặt phẳng xích đạo của thoi phân bào?",
      "opts": [
        "Kì cuối",
        "Kì đầu",
        "Kì sau",
        "Kì giữa"
      ],
      "ans": 3,
      "exp": "Kì giữa nguyên phân: NST kép đóng xoắn cực đại và xếp thành 1 hàng trên mặt phẳng xích đạo."
    },
    {
      "id": "b43_mc19",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "TH",
      "q": "Một tế bào sinh dưỡng ($2n = 14$) thực hiện nguyên phân liên tiếp $5$ lần sẽ tạo ra bao nhiêu tế bào con?",
      "opts": [
        "$10$ tế bào con",
        "$64$ tế bào con",
        "$32$ tế bào con",
        "$16$ tế bào con"
      ],
      "ans": 2,
      "exp": "Số tế bào con $= 2^5 = 32$ tế bào."
    },
    {
      "id": "b43_mc20",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong thực tiễn nhân giống lan đột biến hoặc chuối cấy mô, các nhà khoa học lấy mô phân sinh đỉnh sinh trưởng nuôi trong môi trường dinh dưỡng vô trùng để tạo hàng nghìn cây giống đồng nhất. Quy trình này ứng dụng trực tiếp quá trình nào?",
      "opts": [
        "Nguyên phân giữ nguyên bộ NST $2n$ qua nhiều thế hệ",
        "Gây đột biến lệch bội liên tiếp trên tế bào mô",
        "Giảm phân tạo giao tử đơn bội đa dạng kiểu gene",
        "Thụ tinh chéo giữa hai loài thực vật khác nhau"
      ],
      "ans": 0,
      "exp": "Nguyên phân tạo ra các tế bào con có bộ NST $2n$ và kiểu gene giống hệt cây mẹ ban đầu."
    },
    {
      "id": "b43_mc21",
      "lessonId": "b43",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở loài cà chua ($2n = 24$), vì sao cây con mọc từ hạt sau thụ phấn chéo lại có thể xuất hiện những biến dị khác bố mẹ, còn cây con trồng bằng phương pháp giâm cành lại giữ nguyên đặc tính cây mẹ?",
      "opts": [
        "Quá trình giảm phân không bao giờ xảy ra ở loài cà chua",
        "Giâm cành luôn làm xảy ra đột biến mất đoạn nhiễm sắc thể",
        "Hạt qua giảm phân – thụ tinh, còn giâm cành chỉ qua nguyên phân",
        "Hạt cà chua có bộ NST $4n$, còn cành giâm chỉ có bộ đơn bội $n$"
      ],
      "ans": 2,
      "exp": "Giảm phân phân li độc lập và thụ tinh ngẫu nhiên tạo biến dị tổ hợp, trong khi giâm cành dựa trên nguyên phân giữ nguyên kiểu gene."
    },
    {
      "id": "b43_tf01",
      "lessonId": "b43",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình đối chiếu kết quả của Nguyên phân và Giảm phân:",
      "stmts": [
        {
          "t": "Trong giảm phân, NST nhân đôi 2 lần tương ứng với 2 lần phân bào.",
          "a": false
        },
        {
          "t": "Từ 1 tế bào mẹ ($2n$), giảm phân tạo 4 tế bào con đơn bội ($n$).",
          "a": true
        },
        {
          "t": "Nguyên phân giúp cơ thể đa bào lớn lên và thay thế tế bào già, tổn thương.",
          "a": true
        },
        {
          "t": "Từ 1 tế bào mẹ ($2n$), nguyên phân tạo 2 tế bào con ($2n$) giống hệt mẹ.",
          "a": true
        }
      ],
      "exp": "Trong giảm phân, NST chỉ nhân đôi ĐÚNG 1 LẦN trước Giảm phân I.",
      "svg": "bio_mitosis_meiosis"
    },
    {
      "id": "b43_tf02",
      "lessonId": "b43",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét 1 tế bào sinh dưỡng của loài Ngô ($2n = 20$) đang trải qua quá trình nguyên phân:",
      "stmts": [
        {
          "t": "Nếu tế bào này nguyên phân liên tiếp $3$ lần sẽ tạo ra $6$ tế bào con.",
          "a": false
        },
        {
          "t": "Kết thúc nguyên phân, mỗi tế bào con chứa $20$ NST đơn giống tế bào mẹ.",
          "a": true
        },
        {
          "t": "Ở kì sau nguyên phân, tế bào có $40$ NST đơn đang phân li về 2 cực tế bào.",
          "a": true
        },
        {
          "t": "Ở kì giữa nguyên phân, tế bào có $20$ NST kép xếp thành 1 hàng trên mặt phẳng xích đạo.",
          "a": true
        }
      ],
      "exp": "Số tế bào con sau $k$ lần nguyên phân là $2^k = 2^3 = 8$ tế bào (không phải $2 \\cdot 3 = 6$)."
    },
    {
      "id": "b43_tf03",
      "lessonId": "b43",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét quá trình giảm phân tạo giao tử ở Người ($2n = 46$):",
      "stmts": [
        {
          "t": "Mỗi tế bào sinh tinh ($2n = 46$) giảm phân bình thường tạo ra 4 tinh trùng, mỗi tinh trùng chứa $n = 23$ NST.",
          "a": true
        },
        {
          "t": "Tất cả các tinh trùng sinh ra từ một người bố đều có tổ hợp NST giống hệt nhau $100\\%$.",
          "a": false
        },
        {
          "t": "Mỗi tế bào sinh trứng ($2n = 46$) giảm phân bình thường tạo ra 1 tế bào trứng ($n = 23$) và 3 thể cực tiêu biến.",
          "a": true
        },
        {
          "t": "Sự phân li độc lập của 23 cặp NST trong giảm phân có thể tạo ra tới $2^{23}$ (hơn 8,3 triệu) loại giao tử khác nhau.",
          "a": true
        }
      ],
      "exp": "Do sự phân li độc lập và trao đổi chéo trong giảm phân, các tinh trùng có tổ hợp NST cực kì đa dạng."
    },
    {
      "id": "b43_tf04",
      "lessonId": "b43",
      "type": "tf",
      "lvl": "VD",
      "q": "Có $5$ tế bào sinh dưỡng của cà chua ($2n = 24$) cùng thực hiện nguyên phân liên tiếp $3$ lần:",
      "stmts": [
        {
          "t": "Tổng số tế bào con tạo thành sau 3 lần nguyên phân là $40$ tế bào.",
          "a": true
        },
        {
          "t": "Mỗi tế bào con tạo thành đều mang bộ NST $2n = 24$.",
          "a": true
        },
        {
          "t": "Tổng số NST môi trường nội bào đã cung cấp là $960$ NST.",
          "a": false
        },
        {
          "t": "Tổng số NST có trong toàn bộ $40$ tế bào con là $960$ NST.",
          "a": true
        }
      ],
      "exp": "Số NST môi trường cung cấp $= 5 \\cdot 24 \\cdot (2^3 - 1) = 120 \\cdot 7 = 840$ NST (trừ đi $120$ NST có sẵn trong 5 tế bào mẹ)."
    },
    {
      "id": "b43_sa01",
      "lessonId": "b43",
      "type": "sa",
      "lvl": "NB",
      "q": "Một tế bào sinh dưỡng ($2n = 46$) nguyên phân liên tiếp $3$ lần tạo ra bao nhiêu tế bào con?",
      "ans": "8",
      "exp": "Số tế bào con $= 2^3 = 8$ tế bào.",
      "unit": "tế bào"
    },
    {
      "id": "b43_sa02",
      "lessonId": "b43",
      "type": "sa",
      "lvl": "NB",
      "q": "Một tế bào sinh tinh ($2n = 14$) giảm phân bình thường tạo ra bao nhiêu tinh trùng?",
      "ans": "4",
      "exp": "1 tế bào sinh tinh tạo $4$ tinh trùng.",
      "unit": "tinh trùng"
    },
    {
      "id": "b43_sa03",
      "lessonId": "b43",
      "type": "sa",
      "lvl": "TH",
      "q": "Có $12$ tế bào sinh trứng ở động vật cùng giảm phân bình thường thì tạo ra bao nhiêu tế bào trứng có khả năng thụ tinh?",
      "ans": "12",
      "exp": "Mỗi tế bào sinh trứng tạo $1$ trứng $\\Rightarrow 12$ tế bào sinh trứng tạo $12$ trứng.",
      "unit": "trứng"
    },
    {
      "id": "b43_sa04",
      "lessonId": "b43",
      "type": "sa",
      "lvl": "TH",
      "q": "Có $25$ tế bào sinh tinh cùng giảm phân bình thường thì tạo ra bao nhiêu tinh trùng?",
      "ans": "100",
      "exp": "$25 \\times 4 = 100$ tinh trùng.",
      "unit": "tinh trùng"
    },
    {
      "id": "b43_sa05",
      "lessonId": "b43",
      "type": "sa",
      "lvl": "VD",
      "q": "Ở loài Ruồi giấm ($2n = 8$), $3$ tế bào sinh dưỡng nguyên phân liên tiếp $4$ lần tạo ra tổng cộng bao nhiêu tế bào con?",
      "ans": "48",
      "exp": "$3 \\times 2^4 = 3 \\times 16 = 48$ tế bào con.",
      "unit": "tế bào"
    },
    {
      "id": "b43_sa06",
      "lessonId": "b43",
      "type": "sa",
      "lvl": "VD",
      "q": "Để tạo thành $8$ hợp tử ở một loài động vật (hiệu suất thụ tinh của tinh trùng đạt $25\\%$, tức cứ 4 tinh trùng mới có 1 tinh trùng thụ tinh thành công), cần tối thiểu bao nhiêu tế bào sinh tinh giảm phân?",
      "ans": "8",
      "exp": "Để có $8$ tinh trùng thụ tinh thành công với hiệu suất $25\\%$, cần $\\frac{8}{0,25} = 32$ tinh trùng $\\Rightarrow$ cần $\\frac{32}{4} = 8$ tế bào sinh tinh.",
      "unit": "tế bào"
    },
    {
      "id": "b43_es01",
      "lessonId": "b43",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Lập bảng (hoặc trình bày rõ) so sánh <strong>Nguyên phân</strong> và <strong>Giảm phân</strong> theo 4 tiêu chí: (1) Loại tế bào xảy ra; (2) Số lần nhân đôi NST và số lần phân bào; (3) Kết quả (số tế bào con và bộ NST); (4) Ý nghĩa sinh học.",
      "rubric": [
        {
          "step": "(1) Loại tế bào: Nguyên phân ở TB sinh dưỡng/sinh dục sơ khai; Giảm phân ở TB sinh dục chín.",
          "pts": 0.25
        },
        {
          "step": "(2) Nhân đôi & phân bào: Nguyên phân nhân đôi 1 lần, phân bào 1 lần; Giảm phân nhân đôi 1 lần, phân bào 2 lần liên tiếp.",
          "pts": 0.25
        },
        {
          "step": "(3) Kết quả: Nguyên phân tạo 2 TB con ($2n$) giống mẹ; Giảm phân tạo 4 TB con ($n$) khác nhau về tổ hợp NST.",
          "pts": 0.25
        },
        {
          "step": "(4) Ý nghĩa: Nguyên phân giúp cơ thể lớn lên, ổn định $2n$ qua thế hệ TB (cơ sở nuôi cấy mô); Giảm phân tạo giao tử $n$ và biến dị tổ hợp.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b43_es02",
      "lessonId": "b43",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích mối liên hệ giữa 3 quá trình <strong>Nguyên phân, Giảm phân và Thụ tinh</strong> trong việc duy trì ổn định bộ NST đặc trưng của loài sinh sản hữu tính qua các thế hệ.",
      "rubric": [
        {
          "step": "Giảm phân tạo giao tử có bộ NST giảm đi một nửa ($2n \\to n$).",
          "pts": 0.35
        },
        {
          "step": "Thụ tinh kết hợp giao tử đực ($n$) và giao tử cái ($n$) khôi phục lại bộ NST lưỡng bội ($2n$) trong hợp tử.",
          "pts": 0.35
        },
        {
          "step": "Nguyên phân giúp hợp tử ($2n$) phân chia nhiều lần phát triển thành cơ thể trưởng thành mang bộ NST $2n$ ổn định.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b43_es03",
      "lessonId": "b43",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một tế bào sinh dưỡng của Lúa nước ($2n = 24$) thực hiện nguyên phân liên tiếp $5$ lần.<br/>a) Tính số tế bào con được tạo thành.<br/>b) Tính tổng số NST có trong tất cả các tế bào con và số NST môi trường nội bào đã cung cấp cho quá trình trên.",
      "rubric": [
        {
          "step": "a) Số tế bào con tạo thành: $2^5 = 32$ tế bào con.",
          "pts": 0.3
        },
        {
          "step": "b) Tổng số NST trong các tế bào con: $32 \\cdot 24 = 768$ NST.",
          "pts": 0.35
        },
        {
          "step": "Số NST môi trường nội bào cung cấp: $24 \\cdot (2^5 - 1) = 24 \\cdot 31 = 744$ NST.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b43_es04",
      "lessonId": "b43",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Ở một loài động vật ($2n = 20$), có $10$ tế bào sinh trứng và $20$ tế bào sinh tinh cùng giảm phân bình thường. Giả sử hiệu suất thụ tinh của trứng đạt $50\\%$.<br/>a) Tính số giao tử đực và số giao tử cái được tạo ra.<br/>b) Tính số hợp tử hình thành và hiệu suất thụ tinh của tinh trùng.",
      "rubric": [
        {
          "step": "a) Số tinh trùng $= 20 \\cdot 4 = 80$ tinh trùng; số tế bào trứng $= 10 \\cdot 1 = 10$ trứng.",
          "pts": 0.35
        },
        {
          "step": "b) Số hợp tử tạo thành (bằng số trứng thụ tinh thành công): $10 \\cdot 50\\% = 5$ hợp tử.",
          "pts": 0.35
        },
        {
          "step": "Hiệu suất thụ tinh của tinh trùng (5 tinh trùng thụ tinh thành công trên tổng 80 tinh trùng): $\\frac{5}{80} \\cdot 100\\% = 6,25\\%$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b44": [
    {
      "id": "b44_mc01",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Nhiễm sắc thể giới tính</strong> là loại NST có vai trò chính nào sau đây?",
      "opts": [
        "Không chứa phân tử DNA",
        "Mang gene quy định giới tính",
        "Giống hệt nhau hoàn toàn ở giới đực và giới cái của mọi loài",
        "Chỉ tồn tại ở thực vật không có hoa"
      ],
      "ans": 1,
      "exp": "NST giới tính khác nhau giữa hai giới, mang các gene quy định giới tính và một số tính trạng khác."
    },
    {
      "id": "b44_mc02",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Kí hiệu bộ nhiễm sắc thể trong tế bào sinh dưỡng của <strong>Nam giới</strong> và <strong>Nữ giới</strong> bình thường ($2n = 46$) lần lượt là:",
      "opts": [
        "Nam: $44A + XX$; Nữ: $44A + XY$",
        "Nam: $22A + XY$; Nữ: $22A + XX$",
        "Nam: $46A + XY$; Nữ: $46A + XX$",
        "Nam: $44A + XY$; Nữ: $44A + XX$"
      ],
      "ans": 3,
      "exp": "Người có 44 NST thường ($44A$) và 1 cặp NST giới tính: Nam là $44A + XY$, Nữ là $44A + XX$.",
      "svg": "bio_sex_linkage"
    },
    {
      "id": "b44_mc03",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi giảm phân bình thường, tế bào sinh tinh của người bố ($44A + XY$) tạo ra mấy loại tinh trùng xét về NST giới tính?",
      "opts": [
        "4 loại tinh trùng hoàn toàn khác nhau về NST giới tính",
        "Chỉ 1 loại tinh trùng duy nhất $(22A + Y)$",
        "Chỉ 1 loại tinh trùng duy nhất $(22A + X)$",
        "2 loại tinh trùng: $50\\%\\;(22A+X)$ và $50\\%\\;(22A+Y)$"
      ],
      "ans": 3,
      "exp": "Người bố ($XY$) là giới dị giao tử, tạo 2 loại tinh trùng mang $X$ và mang $Y$ tỉ lệ $1 : 1$."
    },
    {
      "id": "b44_mc04",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi giảm phân bình thường, tế bào sinh trứng của người mẹ ($44A + XX$) tạo ra loại tế bào trứng nào?",
      "opts": [
        "Chỉ 1 loại trứng mang NST $Y$",
        "2 loại trứng $(22A + X)$ và $(22A + Y)$",
        "Không mang NST giới tính",
        "Chỉ 1 loại trứng duy nhất mang NST $X$ là $(22A + X)$"
      ],
      "ans": 3,
      "exp": "Người mẹ ($XX$) là giới đồng giao tử, chỉ tạo 1 loại trứng $(22A + X)$."
    },
    {
      "id": "b44_mc05",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong cơ chế xác định giới tính ở người, khi một tinh trùng mang NST giới tính <strong>$Y$</strong> thụ tinh với trứng mang NST giới tính <strong>$X$</strong> sẽ tạo thành hợp tử phát triển thành:",
      "opts": [
        "Con gái ($44A + XX$)",
        "Cặp sinh đôi khác trứng",
        "Hợp tử không có giới tính",
        "Con trai ($44A + XY$)"
      ],
      "ans": 3,
      "exp": "$(22A + Y) + (22A + X) \\to (44A + XY)$ phát triển thành con trai.",
      "svg": "bio_sex_linkage"
    },
    {
      "id": "b44_mc06",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm sinh vật nào sau đây có kiểu cặp NST giới tính <strong>Đực $XX$ – Cái $XY$ (hoặc $ZW$)</strong> ngược lại với ở người?",
      "opts": [
        "Người, trâu, bò và ruồi giấm",
        "Chỉ có ở vi khuẩn",
        "Chim, ếch nhái, bò sát và bướm",
        "Châu chấu và bọ xít"
      ],
      "ans": 2,
      "exp": "Đực $XY$ – Cái $XX$: người, thú, ruồi giấm; Đực $XX$ – Cái $XY$: chim, ếch nhái, bò sát, bướm; Đực $XO$ – Cái $XX$: châu chấu."
    },
    {
      "id": "b44_mc07",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở loài <strong>châu chấu</strong>, cặp NST giới tính ở con cái và con đực lần lượt là:",
      "opts": [
        "Cái $XX$ – Đực $XY$",
        "Cái $XX$ – Đực $XO$",
        "Cái $XO$ – Đực $XX$",
        "Cái $XY$ – Đực $XX$"
      ],
      "ans": 1,
      "exp": "Châu chấu thuộc kiểu giới tính $XX$ (cái) – $XO$ (đực), nên số NST ở châu chấu đực ít hơn châu chấu cái 1 chiếc."
    },
    {
      "id": "b44_mc08",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Trên quy mô dân số lớn, tỉ lệ trẻ sơ sinh <strong>nam : nữ</strong> ở người luôn xấp xỉ bằng bao nhiêu?",
      "opts": [
        "$2 : 1$",
        "$9 : 3$",
        "$1: 1$",
        "$3 : 1$"
      ],
      "ans": 2,
      "exp": "Do 2 loại tinh trùng $X$ và $Y$ tạo ra tỉ lệ $1:1$ và xác suất thụ tinh ngang nhau nên tỉ lệ nam : nữ xấp xỉ $1 : 1$."
    },
    {
      "id": "b44_mc09",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "TH",
      "q": "Dựa vào cơ chế xác định giới tính ở người, nhận định nào sau đây là <strong>đúng về mặt khoa học</strong>?",
      "opts": [
        "Trứng của người mẹ quyết định hoàn toàn việc sinh con trai hay con gái",
        "Sinh con trai hay con gái hoàn toàn không tuân theo quy luật xác suất",
        "Thức ăn hằng ngày quyết định trực tiếp cặp NST giới tính của thai nhi",
        "Tinh trùng của người bố quyết định giới tính của người con"
      ],
      "ans": 3,
      "exp": "Người mẹ chỉ cho duy nhất trứng mang $X$; người bố cho tinh trùng mang $X$ (sinh gái) hoặc $Y$ (sinh trai) với xác suất $50\\%$ mỗi lần sinh."
    },
    {
      "id": "b44_mc10",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "TH",
      "q": "Một cặp vợ chồng đã sinh liên tiếp 2 người con gái. Nếu họ sinh thêm người con thứ 3 thì xác suất để người con thứ 3 là <strong>con trai</strong> bằng bao nhiêu phần trăm?",
      "opts": [
        "$100\\%$",
        "$50\\%$",
        "$75\\%$",
        "$25\\%$"
      ],
      "ans": 1,
      "exp": "Bẫy xác suất: Mỗi lần thụ tinh là một biến cố độc lập hoàn toàn với các lần sinh trước đó, nên xác suất sinh con trai luôn là $50\\%$."
    },
    {
      "id": "b44_mc11",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "TH",
      "q": "Ở loài <strong>rùa biển xanh</strong>, yếu tố môi trường nào quyết định mạnh mẽ đến giới tính của rùa con nở ra từ trứng?",
      "opts": [
        "Ánh sáng Mặt Trăng vào ban đêm",
        "Tốc độ gió ngoài khơi",
        "Nhiệt độ ấp trứng trong ổ cát",
        "Độ mặn của nước biển"
      ],
      "ans": 2,
      "exp": "Nhiệt độ môi trường ấp trứng quyết định sự phân hóa giới tính ở nhiều loài bò sát như rùa biển, cá sấu."
    },
    {
      "id": "b44_mc12",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong nuôi trồng thủy sản, người ta trộn một lượng rất nhỏ hormone <strong>methyltestosterone</strong> vào thức ăn cho <strong>cá rô phi bột</strong> mới nở nhằm mục đích gì?",
      "opts": [
        "Chuyển hóa toàn bộ cá đực thành cá cái",
        "Diệt sạch vi sinh vật trong ao",
        "Làm cá ngừng sinh trưởng để làm cá cảnh",
        "Chuyển hóa cá cái thành cá đực"
      ],
      "ans": 3,
      "exp": "Hormone sinh dục đực tác động ở giai đoạn sớm làm cá rô phi phân hóa thành kiểu hình đực giúp nuôi thương phẩm đạt năng suất cao."
    },
    {
      "id": "b44_mc13",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao pháp luật Việt Nam <strong>nghiêm cấm</strong> hành vi siêu âm chọn lọc giới tính thai nhi?",
      "opts": [
        "Vì không thể xác định được giới tính bằng di truyền",
        "Tránh mất cân bằng giới tính khi sinh",
        "Vì siêu âm làm hỏng NST của thai nhi",
        "Vì tỉ lệ tự nhiên vốn là 90% nam và 10% nữ"
      ],
      "ans": 1,
      "exp": "Lựa chọn giới tính thai nhi phá vỡ tỉ lệ cân bằng tự nhiên $1:1$, dẫn đến mất cân bằng dân số và bất ổn xã hội."
    },
    {
      "id": "b44_mc14",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "VD",
      "q": "Xác suất để một cặp vợ chồng sinh <strong>2 người con</strong> mà cả 2 người con đều là <strong>con trai</strong> bằng bao nhiêu?",
      "opts": [
        "$75\\%$ ($\\frac{3}{4}$)",
        "$25\\%$ ($\\frac{1}{4}$)",
        "$12,5\\%$ ($\\frac{1}{8}$)",
        "$50\\%$ ($\\frac{1}{2}$)"
      ],
      "ans": 1,
      "exp": "Mỗi lần sinh con trai có xác suất $\\frac{1}{2} \\Rightarrow$ cả 2 lần đều con trai: $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4} = 25\\%$."
    },
    {
      "id": "b44_mc15",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "VD",
      "q": "Xác suất để một cặp vợ chồng sinh <strong>2 người con</strong> có <strong>1 trai và 1 gái</strong> (không kể thứ tự sinh) bằng bao nhiêu?",
      "opts": [
        "$50\\%$ ($\\frac{1}{2}$)",
        "$75\\%$ ($\\frac{3}{4}$)",
        "$25\\%$ ($\\frac{1}{4}$)",
        "$100\\%$"
      ],
      "ans": 0,
      "exp": "Có 2 trường hợp thỏa mãn: (Trai trước – Gái sau: $\\frac{1}{4}$) hoặc (Gái trước – Trai sau: $\\frac{1}{4}$) $\\Rightarrow$ tổng $= \\frac{1}{2} = 50\\%$."
    },
    {
      "id": "b44_mc16",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở loài châu chấu có kiểu giới tính Cái $XX$ ($2n = 24$) – Đực $XO$. Số lượng NST có trong tế bào sinh dưỡng của châu chấu đực và trong mỗi tinh trùng của châu chấu đực lần lượt là:",
      "opts": [
        "$24$ NST; tinh trùng đều có $12$ NST",
        "$23$ NST; tinh trùng có 2 loại là $12$ NST và $11$ NST",
        "$22$ NST; tinh trùng đều có $11$ NST",
        "$25$ NST; tinh trùng có $13$ NST"
      ],
      "ans": 1,
      "exp": "Châu chấu cái là $22A + XX = 24$; châu chấu đực là $22A + XO = 23$ $\\Rightarrow$ giảm phân tạo 2 loại tinh trùng $(11A + X = 12)$ và $(11A + O = 11)$."
    },
    {
      "id": "b44_mc17",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở loài chim, ếch nhái và bướm, giới nào mang cặp NST giới tính dị giao tử ($XY$ hoặc $ZW$)?",
      "opts": [
        "Giới đực",
        "Giới cái",
        "Cả hai giới đều là $XX$",
        "Không có NST giới tính"
      ],
      "ans": 1,
      "exp": "Ở chim, bò sát, ếch nhái, bướm: đực là $XX$ ($ZZ$), cái là $XY$ ($ZW$)."
    },
    {
      "id": "b44_mc18",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "NB",
      "q": "Kí hiệu bộ nhiễm sắc thể trong một <strong>tế bào trứng</strong> bình thường của người mẹ là gì?",
      "opts": [
        "$22A + X$",
        "$44A + XX$",
        "$22A + Y$",
        "$44A + XY$"
      ],
      "ans": 0,
      "exp": "Mẹ ($44A + XX$) giảm phân chỉ tạo 1 loại trứng đơn bội là $22A + X$ ($23$ NST)."
    },
    {
      "id": "b44_mc19",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "TH",
      "q": "Ở người, khi một tinh trùng mang $(22A + X)$ thụ tinh với một trứng bình thường $(22A + X)$ sẽ tạo ra hợp tử có bộ NST và giới tính nào?",
      "opts": [
        "$44A + XO$ — Con gái",
        "$44A + XX$ — Con gái",
        "$22A + XX$ — Con gái",
        "$44A + XY$ — Con trai"
      ],
      "ans": 1,
      "exp": "$(22A + X) + (22A + X) \\to 44A + XX$ phát triển thành con gái."
    },
    {
      "id": "b44_mc20",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong thực tế nuôi trồng thủy sản, việc điều khiển giới tính tạo đàn <strong>cá rô phi đơn tính đực</strong> mang lại lợi ích kinh tế nào?",
      "opts": [
        "Cá rô phi đực không cần oxygen hòa tan",
        "Cá rô phi đực không cần ăn thức ăn",
        "Cá rô phi đực sống được trên cạn",
        "Cá rô phi đực lớn nhanh, đồng đều, năng suất cao"
      ],
      "ans": 3,
      "exp": "Cá rô phi cái sinh sản quá sớm và dày làm chậm lớn; nuôi đàn cá đơn tính đực giúp tăng năng suất thương phẩm rõ rệt."
    },
    {
      "id": "b44_mc21",
      "lessonId": "b44",
      "type": "mc",
      "lvl": "VD",
      "q": "Có $50$ tế bào sinh tinh của người bố ($44A + XY$) giảm phân bình thường. Theo lí thuyết, tạo thành bao nhiêu tinh trùng mang nhiễm sắc thể giới tính <strong>$X$</strong>?",
      "opts": [
        "$200$ tinh trùng mang $X$",
        "$50$ tinh trùng mang $X$",
        "$100$ tinh trùng mang $X$",
        "$25$ tinh trùng mang $X$"
      ],
      "ans": 2,
      "exp": "Tổng số tinh trùng $= 50 \\cdot 4 = 200$, trong đó $50\\%$ mang $X$ và $50\\%$ mang $Y \\Rightarrow 100$ tinh trùng mang $X$."
    },
    {
      "id": "b44_tf01",
      "lessonId": "b44",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ cơ chế xác định giới tính ở người ($44A + XY \\times 44A + XX$):",
      "stmts": [
        {
          "t": "Bố ($44A + XY$) tạo ra 2 loại tinh trùng $(22A + X)$ và $(22A + Y)$ với tỉ lệ $1 : 1$.",
          "a": true
        },
        {
          "t": "Mọi loài động vật trên Trái Đất đều có giới đực là $XY$ và giới cái là $XX$ giống ở người.",
          "a": false
        },
        {
          "t": "Sự thụ tinh ngẫu nhiên tạo $50\\%$ hợp tử $XX$ (con gái) và $50\\%$ hợp tử $XY$ (con trai).",
          "a": true
        },
        {
          "t": "Mẹ ($44A + XX$) chỉ tạo ra 1 loại trứng mang $(22A + X)$.",
          "a": true
        }
      ],
      "exp": "Ở chim, bò sát, bướm thì giới đực là $XX$ và giới cái là $XY$ ($ZW$); ở châu chấu giới đực là $XO$.",
      "svg": "bio_sex_linkage"
    },
    {
      "id": "b44_tf02",
      "lessonId": "b44",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các yếu tố ảnh hưởng đến sự phân hóa giới tính ở sinh vật:",
      "stmts": [
        {
          "t": "Ở đa số loài động vật có vú, giới tính được xác định chủ yếu ngay tại thời điểm thụ tinh bởi cặp NST giới tính.",
          "a": true
        },
        {
          "t": "Ở rùa biển xanh, hiện tượng ấm lên toàn cầu làm cát bãi biển nóng lên trên $30,3^\\circ\\text{C}$ có nguy cơ khiến rùa con nở ra chủ yếu là con cái, gây mất cân bằng giới tính quần thể rùa.",
          "a": true
        },
        {
          "t": "Môi trường và hormone hoàn toàn không bao giờ ảnh hưởng đến tỉ lệ giới tính của bất kì loài sinh vật nào.",
          "a": false
        },
        {
          "t": "Sử dụng hormone sinh dục sớm có thể điều khiển giới tính ở một số loài cá (như cá rô phi đơn tính đực).",
          "a": true
        }
      ],
      "exp": "Nhiệt độ ấp trứng ở bò sát và hormone ở cá có thể tác động mạnh đến sự phân hóa giới tính."
    },
    {
      "id": "b44_tf03",
      "lessonId": "b44",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh tế bào sinh dưỡng của nam giới ($44A + XY$) và nữ giới ($44A + XX$) bình thường:",
      "stmts": [
        {
          "t": "Chỉ tế bào sinh dục mới có cặp NST giới tính, còn tế bào máu và tế bào gan không có.",
          "a": false
        },
        {
          "t": "Trong tinh trùng của nam giới có thể chứa NST $X$ hoặc NST $Y$, nhưng không bao giờ chứa cả $X$ và $Y$ cùng lúc nếu giảm phân bình thường.",
          "a": true
        },
        {
          "t": "Cả nam và nữ đều có tổng số NST là $2n = 46$ và có $22$ cặp NST thường giống nhau.",
          "a": true
        },
        {
          "t": "Ở nữ giới, cặp NST giới tính $XX$ là cặp tương đồng; ở nam giới, cặp $XY$ có kích thước khác nhau (chiếc $Y$ nhỏ hơn chiếc $X$).",
          "a": true
        }
      ],
      "exp": "Mọi tế bào có nhân (tế bào sinh dưỡng) trong cơ thể người đều mang đủ 46 NST gồm cả cặp NST giới tính."
    },
    {
      "id": "b44_tf04",
      "lessonId": "b44",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét quan niệm xã hội và khoa học di truyền về việc sinh con trai hay con gái:",
      "stmts": [
        {
          "t": "Quan niệm đổ lỗi cho người phụ nữ khi chỉ sinh con gái là hoàn toàn phản khoa học vì tinh trùng của người bố mới quyết định giới tính con.",
          "a": true
        },
        {
          "t": "Tỉ lệ nam : nữ $1 : 1$ chỉ thể hiện rõ khi thống kê trên quy mô mẫu lớn (dân số), còn trong từng gia đình nhỏ có thể toàn con trai hoặc toàn con gái.",
          "a": true
        },
        {
          "t": "Nếu một gia đình có 3 con trai thì chắc chắn $100\\%$ người con thứ 4 sẽ là con gái.",
          "a": false
        },
        {
          "t": "Xác suất sinh con trai ở mỗi lần mang thai tự nhiên luôn là $50\\%$, không phụ thuộc vào giới tính các con trước.",
          "a": true
        }
      ],
      "exp": "Mỗi lần sinh là biến cố độc lập, xác suất sinh con gái ở lần thứ 4 vẫn là $50\\%$."
    },
    {
      "id": "b44_sa01",
      "lessonId": "b44",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong một tế bào tinh trùng bình thường của người có bao nhiêu chiếc <strong>nhiễm sắc thể giới tính</strong>?",
      "ans": "1",
      "exp": "Tinh trùng chứa $22$ NST thường và đúng $1$ NST giới tính (X hoặc Y).",
      "unit": "NST"
    },
    {
      "id": "b44_sa02",
      "lessonId": "b44",
      "type": "sa",
      "lvl": "NB",
      "q": "Người bố có bộ NST $44A + XY$ giảm phân bình thường tạo ra mấy loại tinh trùng (xét theo NST giới tính)?",
      "ans": "2",
      "exp": "Tạo 2 loại tinh trùng: $(22A + X)$ và $(22A + Y)$.",
      "unit": "loại"
    },
    {
      "id": "b44_sa03",
      "lessonId": "b44",
      "type": "sa",
      "lvl": "TH",
      "q": "Tỉ lệ phần trăm (%) xác suất để một cặp vợ chồng sinh được <strong>con trai</strong> trong một lần sinh tự nhiên là bao nhiêu?",
      "ans": "50",
      "exp": "Xác suất sinh con trai ($XY$) luôn bằng $\\frac{1}{2} = 50\\%$.",
      "unit": "%"
    },
    {
      "id": "b44_sa04",
      "lessonId": "b44",
      "type": "sa",
      "lvl": "TH",
      "q": "Ở ruồi giấm ($2n = 8$, đực $XY$, cái $XX$), trong một tế bào sinh dưỡng của ruồi đực có bao nhiêu chiếc <strong>NST thường</strong>?",
      "ans": "6",
      "exp": "Ruồi giấm có 3 cặp NST thường ($6A$) và 1 cặp NST giới tính ($XY$) $\\Rightarrow 6$ NST thường.",
      "unit": "NST"
    },
    {
      "id": "b44_sa05",
      "lessonId": "b44",
      "type": "sa",
      "lvl": "VD",
      "q": "Xác suất để một cặp vợ chồng sinh $3$ người con mà cả $3$ người con đều là <strong>con gái</strong> bằng bao nhiêu phần trăm (%)?",
      "ans": "12,5",
      "exp": "$P = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8} = 12,5\\%$.",
      "unit": "%"
    },
    {
      "id": "b44_sa06",
      "lessonId": "b44",
      "type": "sa",
      "lvl": "VD",
      "q": "Có $100$ tế bào sinh tinh của người bố ($44A + XY$) giảm phân bình thường. Theo lí thuyết, tạo ra bao nhiêu tinh trùng mang nhiễm sắc thể giới tính <strong>$Y$</strong>?",
      "ans": "200",
      "exp": "Tổng số tinh trùng $= 100 \\cdot 4 = 400$ tinh trùng, trong đó $50\\%$ mang $Y \\Rightarrow 200$ tinh trùng mang $Y$.",
      "unit": "tinh trùng"
    },
    {
      "id": "b44_es01",
      "lessonId": "b44",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết sơ đồ cơ chế xác định giới tính ở người (từ $P \\to G \\to F_1$) và giải thích vì sao tỉ lệ nam : nữ trên quy mô dân số luôn xấp xỉ $1 : 1$.",
      "rubric": [
        {
          "step": "Sơ đồ: $P$: Bố ($44A + XY$) $\\times$ Mẹ ($44A + XX$) $\\to G$: Bố cho $1(22A+X) : 1(22A+Y)$; Mẹ cho $100\\%(22A+X)$.",
          "pts": 0.45
        },
        {
          "step": "$F_1$: $1(44A + XX)$ (Con gái) : $1(44A + XY)$ (Con trai).",
          "pts": 0.25
        },
        {
          "step": "Giải thích: Do bố tạo 2 loại tinh trùng $X, Y$ tỉ lệ ngang nhau và xác suất thụ tinh với trứng $X$ là như nhau nên tỉ lệ nam : nữ xấp xỉ $1:1$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b44_es02",
      "lessonId": "b44",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt 3 kiểu cặp NST giới tính phổ biến trong sinh giới ($XX/XY$ đực dị giao, $XX/XY$ cái dị giao, $XX/XO$) và nêu 1 ví dụ loài cho mỗi kiểu.",
      "rubric": [
        {
          "step": "Kiểu 1 (Đực $XY$ – Cái $XX$): Người, động vật có vú, ruồi giấm.",
          "pts": 0.35
        },
        {
          "step": "Kiểu 2 (Đực $XX$ – Cái $XY$ hoặc $ZW$): Chim, ếch nhái, bò sát, bướm.",
          "pts": 0.35
        },
        {
          "step": "Kiểu 3 (Đực $XO$ – Cái $XX$): Châu chấu, bọ xít.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b44_es03",
      "lessonId": "b44",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Nêu 2 ví dụ chứng tỏ các yếu tố môi trường và hormone có thể ảnh hưởng đến sự phân hóa giới tính ở động vật, và giải thích ý nghĩa thực tiễn của việc điều khiển giới tính trong chăn nuôi – thủy sản.",
      "rubric": [
        {
          "step": "Ví dụ 1 (Hormone): Dùng methyltestosterone sớm cho cá rô phi bột để tạo đàn cá rô phi đơn tính đực.",
          "pts": 0.35
        },
        {
          "step": "Ví dụ 2 (Nhiệt độ): Trứng rùa biển xanh ấp $> 30,3^\\circ\\text{C}$ nở toàn con cái, $< 27,7^\\circ\\text{C}$ nở toàn con đực.",
          "pts": 0.35
        },
        {
          "step": "Ý nghĩa thực tiễn: Tăng năng suất vật nuôi theo nhu cầu kinh tế (VD: nuôi gà mái lấy trứng, bò cái lấy sữa, cá rô phi đực lớn nhanh hơn).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b44_es04",
      "lessonId": "b44",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Vận dụng kiến thức về cơ chế xác định giới tính, hãy giải thích vì sao:<br/>a) Không được đổ lỗi cho người vợ nếu gia đình chỉ sinh con gái.<br/>b) Nhà nước nghiêm cấm hành vi lựa chọn giới tính thai nhi dưới mọi hình thức.",
      "rubric": [
        {
          "step": "a) Mẹ ($XX$) chỉ tạo duy nhất trứng $X$; tinh trùng $X$ hay $Y$ từ bố mới quyết định giới tính con với xác suất $50\\% : 50\\%$ ngẫu nhiên, hoàn toàn không do người mẹ.",
          "pts": 0.5
        },
        {
          "step": "b) Lựa chọn giới tính thai nhi gây mất cân bằng tỉ lệ nam : nữ khi sinh (thừa nam, thiếu nữ nghiêm trọng), kéo theo bất ổn xã hội, gia tăng tệ nạn và ảnh hưởng phát triển dân số bền vững.",
          "pts": 0.5
        }
      ]
    }
  ],
  "b45": [
    {
      "id": "b45_mc01",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Di truyền liên kết</strong> là hiện tượng sinh học nào sau đây?",
      "opts": [
        "Các gene đột biến tự tách rời khỏi NST",
        "Các cặp tính trạng phân li độc lập hoàn toàn ở $F_2$",
        "Nhóm tính trạng di truyền cùng nhau trên cùng 1 NST",
        "Chỉ có tính trạng của mẹ truyền cho con"
      ],
      "ans": 2,
      "exp": "Các gene nằm trên cùng một NST luôn phân li cùng nhau trong giảm phân nên các tính trạng chúng quy định di truyền cùng nhau.",
      "svg": "bio_sex_linkage"
    },
    {
      "id": "b45_mc02",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhà khoa học nào đã phát hiện ra quy luật <strong>Di truyền liên kết</strong> vào năm 1910 thông qua thí nghiệm trên ruồi giấm?",
      "opts": [
        "Thomas Hunt Morgan",
        "Gregor Mendel",
        "James Watson",
        "Charles Darwin"
      ],
      "ans": 0,
      "exp": "Thomas Morgan (1910) phát hiện hiện tượng di truyền liên kết trên ruồi giấm (<em>Drosophila melanogaster</em>)."
    },
    {
      "id": "b45_mc03",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Đối tượng thí nghiệm nổi tiếng được Thomas Morgan sử dụng để nghiên cứu Di truyền liên kết là loài sinh vật nào?",
      "opts": [
        "Cá rô phi",
        "Cây hoa phấn",
        "Đậu Hà Lan ($2n = 14$)",
        "Ruồi giấm ($2n = 8$)"
      ],
      "ans": 3,
      "exp": "Ruồi giấm dễ nuôi, đẻ nhiều, vòng đời ngắn (10–14 ngày), bộ NST ít ($2n = 8$) dễ quan sát và có nhiều biến dị."
    },
    {
      "id": "b45_mc04",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong thí nghiệm của Morgan trên ruồi giấm ($B$: thân xám, $b$: thân đen; $V$: cánh dài, $v$: cánh cụt), khi đem <strong>lai phân tích ruồi đực $F_1$</strong> ($\\frac{BV}{bv} \\times \\frac{bv}{bv}$), kết quả thu được tỉ lệ kiểu hình nào?",
      "opts": [
        "$9 : 3 : 3 : 1$",
        "$1 : 1 : 1 : 1$ (4 kiểu hình bằng nhau)",
        "$3\\text{ thân xám, cánh dài} : 1\\text{ thân đen, cánh cụt}$",
        "$1\\text{ thân xám, cánh dài} : 1\\text{ thân đen, cánh cụt}$"
      ],
      "ans": 3,
      "exp": "Vì hai gene $B$ và $V$ liên kết hoàn toàn trên 1 NST nên ruồi đực $F_1$ chỉ tạo 2 loại giao tử $\\underline{BV}$ và $\\underline{bv} \\Rightarrow$ lai phân tích ra tỉ lệ $1 : 1$.",
      "svg": "bio_sex_linkage"
    },
    {
      "id": "b45_mc05",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Cơ thể ruồi đực $F_1$ có kiểu gene liên kết hoàn toàn $\\frac{BV}{bv}$ khi giảm phân tạo ra những loại giao tử nào?",
      "opts": [
        "1 loại giao tử duy nhất $\\underline{BV}$",
        "2 loại giao tử: $\\underline{Bv}$ và $\\underline{bV}$",
        "2 loại giao tử: $50\\%\\; \\underline{BV}$ và $50\\%\\; \\underline{bv}$",
        "4 loại giao tử: $BV, Bv, bV, bv$"
      ],
      "ans": 2,
      "exp": "Do $B, V$ cùng nằm trên 1 NST và $b, v$ cùng nằm trên NST tương đồng còn lại nên khi phân li chỉ tạo 2 loại giao tử $\\underline{BV}$ và $\\underline{bv}$."
    },
    {
      "id": "b45_mc06",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Cơ sở tế bào học của hiện tượng <strong>di truyền liên kết</strong> là gì?",
      "opts": [
        "Mỗi NST chỉ mang duy nhất 1 gene",
        "Các gene nằm ở ngoài tế bào chất",
        "Số gene rất lớn nên nhiều gene cùng nằm trên 1 NST",
        "Các NST không phân li trong giảm phân"
      ],
      "ans": 2,
      "exp": "Số lượng gene (hàng chục nghìn) lớn hơn rất nhiều số NST (vài chục) nên mỗi NST mang một nhóm gene liên kết."
    },
    {
      "id": "b45_mc07",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Tập hợp tất cả các gene cùng nằm trên một nhiễm sắc thể và có xu hướng di truyền cùng nhau được gọi là gì?",
      "opts": [
        "Một nhóm gene liên kết",
        "Một thể đột biến",
        "Một cặp allele tương phản",
        "Một bộ ba mã di truyền"
      ],
      "ans": 0,
      "exp": "Số nhóm gene liên kết ở mỗi loài thường bằng số NST trong bộ đơn bội ($n$) của loài đó."
    },
    {
      "id": "b45_mc08",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Ý nghĩa quan trọng nhất của hiện tượng <strong>di truyền liên kết hoàn toàn</strong> trong chọn giống cây trồng và vật nuôi là gì?",
      "opts": [
        "Thay thế hoàn toàn quá trình quang hợp",
        "Làm giảm số lượng NST của giống cây trồng",
        "Tạo ra thật nhiều biến dị tổ hợp mới lạ",
        "Duy trì ổn định nhóm tính trạng quý đi kèm nhau"
      ],
      "ans": 3,
      "exp": "Di truyền liên kết hạn chế xuất hiện biến dị tổ hợp, giúp các nhà chọn giống giữ ổn định tổ hợp các tính trạng tốt đi liền nhau."
    },
    {
      "id": "b45_mc09",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong phép lai phân tích ruồi đực $F_1$ ($\\text{♂}$ Xám, dài $\\times \\text{♀}$ Đen, cụt), Morgan lại bác bỏ giả thuyết 2 cặp gene phân li độc lập?",
      "opts": [
        "Vì đời con $F_a$ thu được $100\\%$ thân đen, cánh cụt",
        "Thực tế chỉ ra 2 kiểu hình tỉ lệ $1:1$, khác $1:1:1:1$",
        "Vì kết quả thu được tỉ lệ $9:3:3:1$",
        "Vì ruồi giấm không có quá trình giảm phân"
      ],
      "ans": 1,
      "exp": "Tỉ lệ $1:1$ chứng tỏ ruồi đực $F_1$ chỉ tạo ra 2 loại giao tử thay vì 4 loại giao tử như phân li độc lập."
    },
    {
      "id": "b45_mc10",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "TH",
      "q": "Ở loài Ruồi giấm có bộ NST lưỡng bội $2n = 8$. Số <strong>nhóm gene liên kết</strong> của loài ruồi giấm bằng bao nhiêu?",
      "opts": [
        "$2$ nhóm gene liên kết",
        "$4$ nhóm gene liên kết",
        "$16$ nhóm gene liên kết",
        "$8$ nhóm gene liên kết"
      ],
      "ans": 1,
      "exp": "Số nhóm gene liên kết của mỗi loài bằng bộ NST đơn bội $n$: ở ruồi giấm $2n = 8 \\Rightarrow n = 4$ nhóm."
    },
    {
      "id": "b45_mc11",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "TH",
      "q": "Xét phép lai giữa hai cá thể có kiểu gene liên kết hoàn toàn $\\frac{AB}{ab} \\times \\frac{AB}{ab}$ (trội hoàn toàn). Tỉ lệ kiểu gene và tỉ lệ kiểu hình ở đời con lần lượt là:",
      "opts": [
        "KG $1:2:1$; KH $3\\text{ trội–trội} : 1\\text{ lặn–lặn}$",
        "KG: $1\\frac{AB}{ab} : 1\\frac{ab}{ab}$; KH: $1 : 1$",
        "KG: $9$ kiểu gene; KH: $9 : 3 : 3 : 1$",
        "KG: $100\\%\\; \\frac{AB}{ab}$; KH: $100\\%$ trội"
      ],
      "ans": 0,
      "exp": "Mỗi bên tạo $1\\underline{AB} : 1\\underline{ab} \\Rightarrow$ đời con $1\\frac{AB}{AB} : 2\\frac{AB}{ab} : 1\\frac{ab}{ab}$ (tỉ lệ KH $3 : 1$)."
    },
    {
      "id": "b45_mc12",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh hiện tượng <strong>Phân li độc lập</strong> (Mendel) và <strong>Di truyền liên kết hoàn toàn</strong> (Morgan) khi lai hai cơ thể dị hợp 2 cặp gene ($F_1 \\times F_1$):",
      "opts": [
        "Di truyền liên kết tạo nhiều biến dị tổ hợp hơn phân li độc lập",
        "Phân li độc lập nhiều biến dị, liên kết hạn chế biến dị",
        "Cả hai đều có 2 cặp gene nằm trên 2 cặp NST khác nhau",
        "Cả hai đều luôn cho 16 tổ hợp giao tử"
      ],
      "ans": 1,
      "exp": "Di truyền liên kết hoàn toàn giữ nguyên các nhóm gene trên 1 NST nên hạn chế biến dị tổ hợp."
    },
    {
      "id": "b45_mc13",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "TH",
      "q": "Phép lai nào sau đây (liên kết hoàn toàn, trội hoàn toàn) cho đời con có tỉ lệ kiểu hình <strong>$1\\text{ trội–lặn} : 2\\text{ trội–trội} : 1\\text{ lặn–trội}$</strong> ($1:2:1$)?",
      "opts": [
        "$\\frac{AB}{ab} \\times \\frac{AB}{ab}$",
        "$\\frac{Ab}{aB} \\times \\frac{Ab}{aB}$",
        "$\\frac{AB}{AB} \\times \\frac{ab}{ab}$",
        "$\\frac{AB}{ab} \\times \\frac{ab}{ab}$"
      ],
      "ans": 1,
      "exp": "$\\frac{Ab}{aB} \\times \\frac{Ab}{aB} \\to 1\\frac{Ab}{Ab}$ (trội–lặn) : $2\\frac{Ab}{aB}$ (trội–trội) : $1\\frac{aB}{aB}$ (lặn–trội)."
    },
    {
      "id": "b45_mc14",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho phép lai liên kết hoàn toàn $\\frac{AB}{ab} \\times \\frac{Ab}{aB}$ (trội hoàn toàn). Tỉ lệ kiểu hình ở đời con là:",
      "opts": [
        "$1 : 1 : 1 : 1$",
        "$100\\%$ trội–trội",
        "$3\\text{ trội–trội} : 1\\text{ lặn–lặn}$",
        "$2\\text{ trội–trội} : 1\\text{ trội–lặn} : 1\\text{ lặn–trội}$"
      ],
      "ans": 3,
      "exp": "Giao tử: $(\\underline{AB}, \\underline{ab}) \\times (\\underline{Ab}, \\underline{aB}) \\to \\frac{AB}{Ab}$ (trội–trội), $\\frac{AB}{aB}$ (trội–trội), $\\frac{Ab}{ab}$ (trội–lặn), $\\frac{aB}{ab}$ (lặn–trội) $\\Rightarrow 2:1:1$."
    },
    {
      "id": "b45_mc15",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở một loài thực vật, hạt vàng ($A$) trội hoàn toàn so với hạt xanh ($a$); vỏ trơn ($B$) trội hoàn toàn so với vỏ nhăn ($b$). Khi lai phân tích cây dị hợp 2 cặp gene ($F_1$) với cây xanh, nhăn ($aabb$) thu được $50\\%$ vàng, nhăn : $50\\%$ xanh, trơn. Kiểu gene của cây $F_1$ là:",
      "opts": [
        "$\\frac{Ab}{aB}$ (di truyền liên kết hoàn toàn)",
        "$\\frac{AB}{ab}$ (di truyền liên kết hoàn toàn)",
        "$\\frac{Ab}{Ab}$",
        "$AaBb$ (phân li độc lập)"
      ],
      "ans": 0,
      "exp": "Đời con chỉ có 2 kiểu hình tỉ lệ $1:1$ là vàng–nhăn ($\\frac{Ab}{ab}$) và xanh–trơn ($\\frac{aB}{ab}$) $\\Rightarrow$ $F_1$ tạo 2 giao tử $\\underline{Ab}, \\underline{aB} \\Rightarrow$ kiểu gene $\\frac{Ab}{aB}$."
    },
    {
      "id": "b45_mc16",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "VD",
      "q": "Ở Đậu Hà Lan có $2n = 14$ và Người có $2n = 46$. Số nhóm gene liên kết của Đậu Hà Lan và Người lần lượt là:",
      "opts": [
        "$7$ và $23$",
        "$14$ và $23$",
        "$7$ và $46$",
        "$14$ và $46$"
      ],
      "ans": 0,
      "exp": "Số nhóm gene liên kết $= n$: Đậu Hà Lan có $n = 7$ nhóm; Người có $n = 23$ nhóm."
    },
    {
      "id": "b45_mc17",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Cơ sở để xác định số <strong>nhóm gene liên kết</strong> của một loài sinh vật lưỡng bội là dựa vào đại lượng nào?",
      "opts": [
        "Số lượng nhiễm sắc thể trong bộ đơn bội",
        "Tổng số nucleotide của 1 gene",
        "Số lượng ribosome trong tế bào",
        "Số lượng NST trong bộ lưỡng bội ($2n$)"
      ],
      "ans": 0,
      "exp": "Mỗi NST mang 1 nhóm gene liên kết nên số nhóm gene liên kết của loài bằng $n$."
    },
    {
      "id": "b45_mc18",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong thí nghiệm của Thomas Morgan trên ruồi giấm, kiểu gene viết theo kí hiệu di truyền liên kết của ruồi cái thân đen, cánh cụt là gì?",
      "opts": [
        "$\\frac{BV}{bv}$",
        "$\\frac{BV}{BV}$",
        "$bbvv$ (chỉ dùng cho phân li độc lập)",
        "$\\frac{bv}{bv}$"
      ],
      "ans": 3,
      "exp": "Trong di truyền liên kết, các gene cùng nằm trên 1 NST được viết chung trên gạch phân số: $\\frac{bv}{bv}$."
    },
    {
      "id": "b45_mc19",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong chọn giống cây trồng, việc phát hiện nhiều tính trạng quý (như thân cứng, chống đổ ngã và kháng bệnh đạo ôn ở lúa) cùng nằm trên một nhiễm sắc thể giúp ích gì cho nhà chọn giống?",
      "opts": [
        "Giữ ổn định nhóm tính trạng quý luôn di truyền cùng nhau",
        "Giúp cây lúa sinh sản mà không cần quá trình giảm phân",
        "Biến toàn bộ các tính trạng lặn thành tính trạng trội",
        "Làm tăng gấp đôi số lượng nhiễm sắc thể của cây lúa"
      ],
      "ans": 0,
      "exp": "Di truyền liên kết đảm bảo sự di truyền bền vững của các nhóm tính trạng tốt đi liền nhau qua các thế hệ."
    },
    {
      "id": "b45_mc20",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi tiến hành phép lai giữa hai cơ thể dị hợp hai cặp gene ($F_1 \\times F_1$, trội hoàn toàn), dấu hiệu tỉ lệ kiểu hình ở $F_2$ nào giúp nhận biết ngay hai cặp gene đang <strong>di truyền liên kết hoàn toàn</strong> thay vì phân li độc lập?",
      "opts": [
        "$F_2$ cho đủ 4 kiểu hình tỉ lệ $9:3:3:1$ nhiều biến dị",
        "$F_2$ đồng tính $100\\%$ mang toàn bộ kiểu hình lặn",
        "$F_2$ chỉ cho tỉ lệ kiểu hình $3:1$ hoặc $1:2:1$",
        "$F_2$ cho 16 tổ hợp giao tử với 9 loại kiểu gene khác nhau"
      ],
      "ans": 2,
      "exp": "Liên kết hoàn toàn làm cơ thể dị hợp 2 cặp chỉ cho 2 loại giao tử nên $F_2$ thu gọn còn $3:1$ hoặc $1:2:1$ (thay vì $9:3:3:1$)."
    },
    {
      "id": "b45_mc21",
      "lessonId": "b45",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong phép lai liên kết hoàn toàn $\\frac{BV}{bv} \\times \\frac{BV}{bv}$ (trội hoàn toàn), tỉ lệ cá thể ở đời con có kiểu gene <strong>dị hợp $\\frac{BV}{bv}$</strong> chiếm bao nhiêu phần trăm?",
      "opts": [
        "$75\\%$",
        "$50\\%$",
        "$100\\%$",
        "$25\\%$"
      ],
      "ans": 1,
      "exp": "Đời con: $1\\frac{BV}{BV} : 2\\frac{BV}{bv} : 1\\frac{bv}{bv} \\Rightarrow \\frac{BV}{bv}$ chiếm $\\frac{2}{4} = 50\\%$."
    },
    {
      "id": "b45_tf01",
      "lessonId": "b45",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình họa thí nghiệm của Thomas Morgan trên ruồi giấm (1910):",
      "stmts": [
        {
          "t": "Ruồi đực $F_1$ tạo ra 4 loại giao tử với tỉ lệ bằng nhau giống quy luật phân li độc lập.",
          "a": false
        },
        {
          "t": "Thí nghiệm của Morgan đã bổ sung cho quy luật Mendel và chứng minh gene nằm trên nhiễm sắc thể.",
          "a": true
        },
        {
          "t": "Khi lai phân tích ruồi đực $F_1$ ($\\frac{BV}{bv} \\times \\frac{bv}{bv}$) thu được 2 kiểu hình tỉ lệ $1\\text{ Xám, dài} : 1\\text{ Đen, cụt}$.",
          "a": true
        },
        {
          "t": "Hai cặp gene quy định màu thân ($B/b$) và chiều dài cánh ($V/v$) cùng nằm trên 1 cặp NST tương đồng.",
          "a": true
        }
      ],
      "exp": "Ruồi đực $F_1$ ($\\frac{BV}{bv}$) liên kết hoàn toàn chỉ tạo ra 2 loại giao tử $\\underline{BV}$ và $\\underline{bv}$.",
      "svg": "bio_sex_linkage"
    },
    {
      "id": "b45_tf02",
      "lessonId": "b45",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh kết quả của 2 phép lai phân tích (trội hoàn toàn): Phép lai 1 ($AaBb \\times aabb$, phân li độc lập) và Phép lai 2 ($\\frac{AB}{ab} \\times \\frac{ab}{ab}$, liên kết hoàn toàn):",
      "stmts": [
        {
          "t": "Dựa vào tỉ lệ kiểu hình ở phép lai phân tích, ta dễ dàng nhận biết 2 cặp gene phân li độc lập hay liên kết hoàn toàn.",
          "a": true
        },
        {
          "t": "Phép lai 1 tạo ra 4 kiểu hình với tỉ lệ $1 : 1 : 1 : 1$.",
          "a": true
        },
        {
          "t": "Phép lai 2 chỉ tạo ra 2 kiểu hình với tỉ lệ $1 : 1$.",
          "a": true
        },
        {
          "t": "Phép lai 2 làm xuất hiện 2 kiểu hình biến dị tổ hợp mới so với bố mẹ thuần chủng ban đầu.",
          "a": false
        }
      ],
      "exp": "Phép lai 2 ($\\frac{AB}{ab} \\times \\frac{ab}{ab}$) chỉ tái hiện 2 kiểu hình giống $P_{tc}$, KHÔNG tạo biến dị tổ hợp mới."
    },
    {
      "id": "b45_tf03",
      "lessonId": "b45",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét một loài cây trồng có $2n = 20$ (Ngô), giả sử trên cặp NST số 1 mang 2 cặp gene liên kết hoàn toàn ($A$: hạt vàng, $a$: hạt trắng; $B$: hạt dẻo, $b$: hạt cứng):",
      "stmts": [
        {
          "t": "Số nhóm gene liên kết của loài Ngô là $10$ nhóm.",
          "a": true
        },
        {
          "t": "Cơ thể có kiểu gene $\\frac{AB}{ab}$ khi tự thụ phấn cho đời con gồm 3 kiểu gene với tỉ lệ $1 : 2 : 1$.",
          "a": true
        },
        {
          "t": "Khi lai $\\frac{AB}{ab} \\times \\frac{AB}{ab}$, chắc chắn thu được cây hạt vàng, cứng chiếm $\\frac{3}{16}$.",
          "a": false
        },
        {
          "t": "Cơ thể có kiểu gene $\\frac{AB}{ab}$ khi tự thụ phấn cho tỉ lệ kiểu hình $3\\text{ vàng, dẻo} : 1\\text{ trắng, cứng}$.",
          "a": true
        }
      ],
      "exp": "Do liên kết hoàn toàn $\\frac{AB}{ab}$, không tạo giao tử $\\underline{Ab}$ nên không xuất hiện kiểu hình vàng–cứng ($0\\%$)."
    },
    {
      "id": "b45_tf04",
      "lessonId": "b45",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho phép lai $\\frac{Ab}{aB} \\times \\frac{ab}{ab}$ (di truyền liên kết hoàn toàn, trội hoàn toàn):",
      "stmts": [
        {
          "t": "Đời con có $50\\%$ cá thể mang kiểu hình trội về cả 2 tính trạng.",
          "a": false
        },
        {
          "t": "Đời con có 2 loại kiểu gene là $\\frac{Ab}{ab}$ và $\\frac{aB}{ab}$ tỉ lệ $1 : 1$.",
          "a": true
        },
        {
          "t": "Tỉ lệ cá thể mang kiểu hình lặn cả 2 tính trạng ($\\frac{ab}{ab}$) ở đời con bằng $0\\%$.",
          "a": true
        },
        {
          "t": "Cơ thể $\\frac{Ab}{aB}$ tạo ra 2 loại giao tử là $\\underline{Ab}$ và $\\underline{aB}$ với tỉ lệ $50\\% : 50\\%$.",
          "a": true
        }
      ],
      "exp": "Đời con gồm $50\\%$ trội–lặn ($\\frac{Ab}{ab}$) và $50\\%$ lặn–trội ($\\frac{aB}{ab}$), không có cá thể nào trội cả 2 tính trạng."
    },
    {
      "id": "b45_sa01",
      "lessonId": "b45",
      "type": "sa",
      "lvl": "NB",
      "q": "Ở loài Ruồi giấm ($2n = 8$), có tất cả bao nhiêu nhóm gene liên kết?",
      "ans": "4",
      "exp": "Số nhóm gene liên kết $= n = 4$.",
      "unit": "nhóm"
    },
    {
      "id": "b45_sa02",
      "lessonId": "b45",
      "type": "sa",
      "lvl": "NB",
      "q": "Cơ thể có kiểu gene $\\frac{BV}{bv}$ (di truyền liên kết hoàn toàn) giảm phân tạo ra bao nhiêu loại giao tử?",
      "ans": "2",
      "exp": "Tạo 2 loại giao tử: $\\underline{BV}$ và $\\underline{bv}$.",
      "unit": "loại"
    },
    {
      "id": "b45_sa03",
      "lessonId": "b45",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong phép lai liên kết hoàn toàn $\\frac{BV}{bv} \\times \\frac{BV}{bv}$ (trội hoàn toàn), tỉ lệ phần trăm (%) cá thể mang kiểu hình <strong>thân đen, cánh cụt</strong> ($\\frac{bv}{bv}$) ở đời con là bao nhiêu?",
      "ans": "25",
      "exp": "$1\\frac{BV}{BV} : 2\\frac{BV}{bv} : 1\\frac{bv}{bv} \\Rightarrow \\frac{bv}{bv}$ chiếm $\\frac{1}{4} = 25\\%$.",
      "unit": "%"
    },
    {
      "id": "b45_sa04",
      "lessonId": "b45",
      "type": "sa",
      "lvl": "TH",
      "q": "Ở loài Cà chua ($2n = 24$), có tất cả bao nhiêu nhóm gene liên kết?",
      "ans": "12",
      "exp": "Số nhóm gene liên kết $= n = 24/2 = 12$.",
      "unit": "nhóm"
    },
    {
      "id": "b45_sa05",
      "lessonId": "b45",
      "type": "sa",
      "lvl": "VD",
      "q": "Trong phép lai phân tích của Morgan ($\\frac{BV}{bv} \\times \\frac{bv}{bv}$, liên kết hoàn toàn), nếu thu được $400$ con ruồi giấm con thì theo lí thuyết có khoảng bao nhiêu con có kiểu hình <strong>thân xám, cánh dài</strong>?",
      "ans": "200",
      "exp": "Tỉ lệ $1:1 \\Rightarrow 400 \\cdot 50\\% = 200$ con.",
      "unit": "con"
    },
    {
      "id": "b45_sa06",
      "lessonId": "b45",
      "type": "sa",
      "lvl": "VD",
      "q": "Cho phép lai liên kết hoàn toàn $\\frac{AB}{ab} \\times \\frac{Ab}{ab}$ (trội hoàn toàn). Tỉ lệ phần trăm (%) cá thể đời con mang kiểu hình <strong>lặn về cả 2 tính trạng</strong> ($\\frac{ab}{ab}$) bằng bao nhiêu?",
      "ans": "25",
      "exp": "Giao tử: $(\\frac{1}{2}\\underline{AB}, \\frac{1}{2}\\underline{ab}) \\times (\\frac{1}{2}\\underline{Ab}, \\frac{1}{2}\\underline{ab}) \\Rightarrow P(\\frac{ab}{ab}) = \\frac{1}{2} \\cdot \\frac{1}{2} = 25\\%$.",
      "unit": "%"
    },
    {
      "id": "b45_es01",
      "lessonId": "b45",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày khái niệm <strong>di truyền liên kết</strong>, thí nghiệm phát hiện di truyền liên kết của Thomas Morgan trên ruồi giấm (viết sơ đồ lai phân tích ruồi đực $F_1$) và nêu ý nghĩa của di truyền liên kết trong chọn giống.",
      "rubric": [
        {
          "step": "Khái niệm: Hiện tượng một nhóm tính trạng di truyền cùng nhau do các gene quy định chúng cùng nằm trên 1 NST và cùng phân li về giao tử.",
          "pts": 0.3
        },
        {
          "step": "Sơ đồ lai phân tích ruồi đực $F_1$: $P_a$: $\\text{♂ }\\frac{BV}{bv}$ (Xám, dài) $\\times \\text{♀ }\\frac{bv}{bv}$ (Đen, cụt) $\\to G$: $(\\underline{BV}, \\underline{bv}) \\times \\underline{bv} \\to F_a$: $1\\frac{BV}{bv}$ (Xám, dài) : $1\\frac{bv}{bv}$ (Đen, cụt).",
          "pts": 0.45
        },
        {
          "step": "Ý nghĩa chọn giống: Đảm bảo sự di truyền bền vững của các nhóm tính trạng tốt luôn đi cùng nhau.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b45_es02",
      "lessonId": "b45",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Lập bảng so sánh <strong>Quy luật phân li độc lập (Mendel)</strong> và <strong>Di truyền liên kết hoàn toàn (Morgan)</strong> dựa trên 4 tiêu chí: vị trí gene, số loại giao tử của cơ thể dị hợp 2 cặp, tỉ lệ lai phân tích và tỉ lệ $F_2$ khi cho $F_1$ tự thụ/giao phối.",
      "rubric": [
        {
          "step": "Vị trí gene: Phân li độc lập nằm trên 2 cặp NST khác nhau; Liên kết cùng nằm trên 1 cặp NST tương đồng.",
          "pts": 0.25
        },
        {
          "step": "Số loại giao tử cơ thể dị hợp 2 cặp: Phân li độc lập 4 loại; Liên kết hoàn toàn 2 loại.",
          "pts": 0.25
        },
        {
          "step": "Tỉ lệ lai phân tích: Phân li độc lập $1:1:1:1$; Liên kết hoàn toàn $1:1$.",
          "pts": 0.25
        },
        {
          "step": "Tỉ lệ $F_2$ ($F_1 \\times F_1$): Phân li độc lập $9:3:3:1$ (nhiều biến dị tổ hợp); Liên kết hoàn toàn $3:1$ hoặc $1:2:1$ (hạn chế biến dị tổ hợp).",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b45_es03",
      "lessonId": "b45",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Ở một giống lúa, gene $A$ (thân cao) trội hoàn toàn so với $a$ (thân thấp); gene $B$ (hạt tròn) trội hoàn toàn so với $b$ (hạt dài). Biết 2 cặp gene liên kết hoàn toàn trên 1 cặp NST. Viết sơ đồ lai cho phép lai $\\frac{AB}{ab} \\times \\frac{Ab}{aB}$, xác định tỉ lệ kiểu gene và tỉ lệ kiểu hình ở đời con.",
      "rubric": [
        {
          "step": "Xác định giao tử: $\\frac{AB}{ab} \\to \\frac{1}{2}\\underline{AB} : \\frac{1}{2}\\underline{ab}$; $\\frac{Ab}{aB} \\to \\frac{1}{2}\\underline{Ab} : \\frac{1}{2}\\underline{aB}$.",
          "pts": 0.35
        },
        {
          "step": "Lập tổ hợp đời con (KG): $1\\frac{AB}{Ab} : 1\\frac{AB}{aB} : 1\\frac{Ab}{ab} : 1\\frac{aB}{ab}$.",
          "pts": 0.35
        },
        {
          "step": "Tỉ lệ kiểu hình: $2\\text{ cao, tròn} : 1\\text{ cao, dài} : 1\\text{ thấp, tròn}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b45_es04",
      "lessonId": "b45",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Ở cà chua, thân cao ($A$) trội hoàn toàn so với thân thấp ($a$); quả tròn ($B$) trội hoàn toàn so với quả bầu dục ($b$). Cho lai hai cây cà chua thuần chủng $P$: Thân cao, quả tròn $\\times$ Thân thấp, quả bầu dục thu được $F_1$ $100\\%$ thân cao, quả tròn. Cho $F_1$ tự thụ phấn thu được $F_2$ gồm $302$ cây thân cao, quả tròn và $98$ cây thân thấp, quả bầu dục.<br/>a) Biện luận quy luật di truyền chi phối 2 cặp tính trạng trên.<br/>b) Viết sơ đồ lai từ $P$ đến $F_2$.",
      "rubric": [
        {
          "step": "a) Xét tỉ lệ $F_2$: $302 : 98 \\approx 3\\text{ cao, tròn} : 1\\text{ thấp, bầu dục}$ (không xuất hiện biến dị tổ hợp cao–bầu dục hay thấp–tròn, không phải $9:3:3:1$).",
          "pts": 0.35
        },
        {
          "step": "Kết luận: Hai cặp gene quy định chiều cao thân và hình dạng quả nằm trên cùng 1 cặp NST tương đồng và di truyền <strong>liên kết hoàn toàn</strong>.",
          "pts": 0.25
        },
        {
          "step": "b) Viết sơ đồ lai đúng: $P_{tc}$: $\\frac{AB}{AB} \\times \\frac{ab}{ab} \\to F_1$: $\\frac{AB}{ab} \\to F_2$: $1\\frac{AB}{AB} : 2\\frac{AB}{ab} : 1\\frac{ab}{ab}$ ($3\\text{ cao, tròn} : 1\\text{ thấp, bầu dục}$).",
          "pts": 0.4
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
