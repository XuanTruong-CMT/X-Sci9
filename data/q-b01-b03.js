/**
 * X-Sci 9 Pro — Nhóm 5, Chặng 5.1: Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 1, Bài 2, Bài 3)
 * Đường dẫn: data/q-b01-b03.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 * Tự động lazy-load khi người dùng mở Drawer Bài tập hoặc Phòng thi của Chương I.
 */
(function () {
  const PACK = {
  "b01": [
    {
      "id": "b01_mc01",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Dụng cụ nào sau đây thuộc nhóm dụng cụ thí nghiệm <strong>quang học</strong> trong môn KHTN 9?",
      "opts": [
        "Điện kế và cuộn dây 2 LED",
        "Phễu chiết và bát sứ",
        "Bản bán trụ thủy tinh và đèn laser",
        "Tiêu bản cố định nhiễm sắc thể"
      ],
      "ans": 2,
      "exp": "Bản bán trụ thủy tinh, đèn laser, lăng kính, thấu kính là các dụng cụ quang học."
    },
    {
      "id": "b01_mc02",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Đặc điểm nhận dạng nổi bật của <strong>điện kế</strong> dùng trong thí nghiệm cảm ứng điện từ là gì?",
      "opts": [
        "Vạch số 0 nằm ở ngoài cùng bên trái",
        "Chỉ đo được cường độ dòng điện một chiều lớn",
        "Không có kim chỉ thị",
        "Vạch số 0 nằm ở chính giữa thang đo"
      ],
      "ans": 3,
      "exp": "Điện kế có vạch số 0 ở chính giữa để dễ nhận biết kim lệch sang trái hay phải khi dòng điện đổi chiều.",
      "svg": "phy_em_induction"
    },
    {
      "id": "b01_mc03",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong phòng thí nghiệm Hóa học, <strong>phễu chiết</strong> được dùng chủ yếu để làm gì?",
      "opts": [
        "Đun nóng trực tiếp dung dịch trên đèn cồn",
        "Đo nhiệt độ sôi của dung dịch",
        "Cân chính xác khối lượng hóa chất rắn",
        "Tách hai chất lỏng không trộn lẫn vào nhau"
      ],
      "ans": 3,
      "exp": "Phễu chiết có khóa vặn ở đáy giúp tách riêng hai lớp chất lỏng không tan vào nhau (ví dụ dầu ăn và nước)."
    },
    {
      "id": "b01_mc04",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Mục đích chính của việc đặt <strong>lưới tản nhiệt</strong> dưới đáy cốc thủy tinh khi đun trên đèn cồn là gì?",
      "opts": [
        "Giảm nhiệt độ sôi của nước",
        "Tăng tốc độ cháy của đèn cồn",
        "Phân bố nhiệt đều, tránh nứt vỡ cốc thủy tinh",
        "Ngăn hóa chất bốc hơi ra ngoài"
      ],
      "ans": 2,
      "exp": "Lưới tản nhiệt giúp ngọn lửa không tập trung cục bộ tại một điểm, tránh sốc nhiệt gây nứt vỡ dụng cụ thủy tinh."
    },
    {
      "id": "b01_mc05",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi quan sát tiêu bản nhiễm sắc thể bằng kính hiển vi quang học ở <strong>vật kính 100×</strong>, cần nhỏ thêm loại chất lỏng nào lên tiêu bản?",
      "opts": [
        "Acid hydrochloric loãng",
        "Dung dịch iodine",
        "Dung dịch nước muối bão hòa",
        "Dầu soi kính hiển vi"
      ],
      "ans": 3,
      "exp": "Vật kính 100× là vật kính dầu, cần nhỏ dầu soi kính để tăng độ tụ sáng và độ sắc nét của hình ảnh."
    },
    {
      "id": "b01_mc06",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Cấu trúc chuẩn của một <strong>bài báo cáo khoa học</strong> trong chương trình KHTN 9 gồm bao nhiêu mục chính?",
      "opts": [
        "10 mục",
        "4 mục",
        "8 mục",
        "6 mục"
      ],
      "ans": 2,
      "exp": "Báo cáo khoa học gồm 8 mục: Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo."
    },
    {
      "id": "b01_mc07",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong bài báo cáo khoa học, phần nào trình bày ngắn gọn mục tiêu, cách làm và kết quả chính của toàn bộ nghiên cứu ngay sau Tiêu đề?",
      "opts": [
        "Phương pháp",
        "Tài liệu tham khảo",
        "Thảo luận",
        "Tóm tắt"
      ],
      "ans": 3,
      "exp": "Phần Tóm tắt đứng ngay sau Tiêu đề, khái quát nhanh toàn bộ nội dung cốt lõi của báo cáo."
    },
    {
      "id": "b01_mc08",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Báo cáo treo tường (poster khoa học) khi thuyết trình thường được thiết kế trên khổ giấy tiêu chuẩn nào?",
      "opts": [
        "Khổ giấy nhớ 7×7 cm",
        "Chỉ dùng giấy kẻ ô li nhỏ",
        "Khổ A0 hoặc A1",
        "Khổ A5 hoặc A6"
      ],
      "ans": 2,
      "exp": "Báo cáo treo tường thường in trên khổ lớn A0 hoặc A1 để người nghe quan sát rõ sơ đồ, biểu đồ từ xa."
    },
    {
      "id": "b01_mc09",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao kim loại kiềm như <strong>Natri (Na) và Kali (K)</strong> phải được bảo quản bằng cách ngâm chìm trong dầu hỏa?",
      "opts": [
        "Vì chúng dễ bị phân hủy khi gặp ánh sáng",
        "Vì chúng dễ bay hơi ở nhiệt độ phòng",
        "Phản ứng rất mạnh với hơi nước và oxygen",
        "Vì dầu hỏa giúp tăng độ cứng của kim loại"
      ],
      "ans": 2,
      "exp": "Na, K hoạt động hóa học rất mạnh, ngâm trong dầu hỏa giúp cách li hoàn toàn với không khí và hơi ẩm."
    },
    {
      "id": "b01_mc10",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "TH",
      "q": "Dung dịch $\\ce{AgNO3}$ thường được đựng trong <strong>lọ thủy tinh tối màu</strong> (màu nâu) nhằm mục đích gì?",
      "opts": [
        "Giúp dễ phân biệt với dung dịch acid",
        "Giữ nhiệt độ dung dịch luôn cao",
        "Ngăn dung dịch phản ứng với thủy tinh",
        "Hạn chế sự phân hủy hóa chất dưới tác dụng của ánh sáng"
      ],
      "ans": 3,
      "exp": "Một số hóa chất như $\\ce{AgNO3}$, nước $\\ce{Br2}$ dễ bị phân hủy khi chiếu sáng nên cần đựng trong lọ tối màu."
    },
    {
      "id": "b01_mc11",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong cuộn dây có gắn <strong>2 đèn LED mắc song song ngược chiều</strong>, khi đưa nam châm lại gần rồi kéo ra xa cuộn dây sẽ thấy hiện tượng gì?",
      "opts": [
        "Chỉ có đúng 1 đèn sáng trong cả hai lần",
        "Cả hai đèn LED luôn sáng cùng một lúc",
        "Cả hai đèn đều không bao giờ sáng",
        "Hai đèn LED lần lượt luân phiên phát sáng"
      ],
      "ans": 3,
      "exp": "Mỗi đèn LED chỉ cho dòng điện đi qua theo một chiều; khi chiều dòng cảm ứng đảo ngược thì đèn kia sẽ sáng."
    },
    {
      "id": "b01_mc12",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi thiết kế bài trình chiếu (slide) thuyết trình một vấn đề khoa học, nguyên tắc trình bày nào sau đây là hợp lí nhất?",
      "opts": [
        "Dùng nhiều màu chữ sặc sỡ tương phản thấp trên nền tối",
        "Ít chữ, chọn lọc ý chính, tăng cường hình ảnh, bảng biểu và sơ đồ",
        "Không cần nêu nguồn tài liệu tham khảo",
        "Chép nguyên văn toàn bộ báo cáo chữ nhỏ lên slide"
      ],
      "ans": 1,
      "exp": "Slide thuyết trình cần súc tích, cỡ chữ dễ đọc, tận dụng hình họa và biểu đồ để hỗ trợ lời nói."
    },
    {
      "id": "b01_mc13",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "TH",
      "q": "Hành động nào sau đây là <strong>đúng quy tắc an toàn</strong> khi làm việc với hóa chất trong phòng thí nghiệm?",
      "opts": [
        "Đổ hóa chất thừa sau thí nghiệm trở lại vào lọ gốc để tiết kiệm",
        "Ngửi sát miệng lọ hóa chất để nhận biết mùi",
        "Đọc kĩ nhãn và dùng thìa sạch riêng từng chất",
        "Dùng tay trực tiếp cầm viên kẽm hoặc mẩu natri để cân cho nhanh"
      ],
      "ans": 2,
      "exp": "Tuyệt đối không dùng tay trần lấy hóa chất, không ngửi trực tiếp sát miệng lọ và không đổ hóa chất thừa ngược lại lọ gốc gây nhiễm bẩn."
    },
    {
      "id": "b01_mc14",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "VD",
      "q": "Để pha loãng dung dịch $\\ce{H2SO4}$ đặc an toàn trong phòng thí nghiệm, cần thực hiện thao tác nào sau đây?",
      "opts": [
        "Đun sôi nước rồi đổ thẳng vào acid đặc",
        "Rót nhanh nước lạnh vào bình đựng acid đặc",
        "Trộn nhanh cả hai cùng lúc trong bình kín",
        "Rót từ từ acid đặc vào nước theo đũa thủy tinh và khuấy nhẹ"
      ],
      "ans": 3,
      "exp": "Acid đặc nặng hơn nước và tỏa nhiệt rất mạnh khi hòa tan; rót từ từ acid vào nước giúp tản nhiệt đều, tránh bắn acid gây bỏng."
    },
    {
      "id": "b01_mc15",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "VD",
      "q": "Một nhóm học sinh muốn tách lớp <em>ethyl acetate</em> nổi trên dung dịch nước muối bão hòa sau thí nghiệm ester hóa. Bộ dụng cụ nào phù hợp nhất?",
      "opts": [
        "Bát sứ và chày nghiền",
        "Cốc chia độ và nhiệt kế",
        "Phễu chiết và giá đỡ có vòng sắt",
        "Lưới tản nhiệt và đèn cồn"
      ],
      "ans": 2,
      "exp": "Ethyl acetate không tan và nhẹ hơn nước muối nên tách thành 2 lớp rõ rệt; dùng phễu chiết mở khóa xả lớp nước dưới để tách riêng."
    },
    {
      "id": "b01_mc16",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong thí nghiệm đo góc khúc xạ bằng đèn laser và bản bán trụ thủy tinh, quy tắc an toàn bắt buộc nào cần tuân thủ nghiêm ngặt nhất?",
      "opts": [
        "Không chiếu trực tiếp tia laser vào mắt người",
        "Phải tắt hết quạt gió trong phòng thí nghiệm",
        "Phải ngâm bản bán trụ trong nước đá trước khi chiếu",
        "Phải đeo găng tay cao su cách điện 500V"
      ],
      "ans": 0,
      "exp": "Tia laser có năng lượng tập trung cao, chiếu thẳng vào mắt có thể gây tổn thương võng mạc vĩnh viễn."
    },
    {
      "id": "b01_mc17",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong phòng thí nghiệm Vật lí 9, dụng cụ nào dùng để đo đồng thời cường độ dòng điện, hiệu điện thế và điện trở?",
      "opts": [
        "Phễu chiết",
        "Bản bán trụ thủy tinh",
        "Đồng hồ đo điện đa năng",
        "Lưới tản nhiệt"
      ],
      "ans": 2,
      "exp": "Đồng hồ đo điện đa năng tích hợp các thang đo U (V), I (A) và R (Ω)."
    },
    {
      "id": "b01_mc18",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "NB",
      "q": "Dụng cụ nào sau đây dùng để lấy một lượng nhỏ chất lỏng theo từng giọt chính xác khi làm thí nghiệm Hóa học?",
      "opts": [
        "Ống hút nhỏ giọt",
        "Thìa xúc hóa chất rắn",
        "Bát sứ nung",
        "Kẹp gắp gỗ"
      ],
      "ans": 0,
      "exp": "Ống hút nhỏ giọt giúp lấy hóa chất lỏng an toàn và định lượng chính xác từng giọt."
    },
    {
      "id": "b01_mc19",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong cấu trúc 8 mục của một bài báo cáo khoa học chuẩn KHTN 9, mục <strong>Kết quả</strong> đứng ngay trước mục nào sau đây?",
      "opts": [
        "Phương pháp",
        "Tiêu đề",
        "Thảo luận",
        "Giới thiệu"
      ],
      "ans": 2,
      "exp": "Thứ tự 8 mục: Tiêu đề → Tóm tắt → Giới thiệu → Phương pháp → Kết quả → Thảo luận → Kết luận → Tài liệu tham khảo."
    },
    {
      "id": "b01_mc20",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi muốn ngửi mùi một chất khí phát sinh trong ống nghiệm hóa học, thao tác nào đảm bảo an toàn đúng quy chuẩn?",
      "opts": [
        "Đổ hóa chất ra tay rồi đưa lên ngửi",
        "Đưa mũi sát ngay miệng ống nghiệm hít thật sâu",
        "Đậy kín ống nghiệm rồi lắc mạnh gần mắt",
        "Dùng tay phẩy nhẹ khí từ miệng ống về phía mũi"
      ],
      "ans": 3,
      "exp": "Phẩy nhẹ khí giúp nhận biết mùi mà không hít phải lượng lớn khí độc gây tổn thương đường hô hấp."
    },
    {
      "id": "b01_mc21",
      "lessonId": "b01",
      "type": "mc",
      "lvl": "VD",
      "q": "Khi thực hành quan sát tế bào ở vật kính $40\\times$ với thị kính $10\\times$, sau đó xoay sang vật kính dầu $100\\times$ (giữ nguyên thị kính $10\\times$), độ phóng đại tổng cộng đã tăng thêm bao nhiêu lần?",
      "opts": [
        "Không thay đổi",
        "Tăng thêm $100$ lần",
        "Tăng thêm $60$ lần",
        "Tăng thêm $600$ lần"
      ],
      "ans": 3,
      "exp": "Độ phóng đại ban đầu $10\\times 40 = 400\\times$; sau khi đổi $10\\times 100 = 1000\\times \\Rightarrow$ tăng thêm $600$ lần."
    },
    {
      "id": "b01_tf01",
      "lessonId": "b01",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét các nhận định sau về nhóm dụng cụ thí nghiệm môn KHTN 9:",
      "stmts": [
        {
          "t": "Tiêu bản cố định nhiễm sắc thể dùng để quan sát cấu trúc NST dưới kính hiển vi.",
          "a": true
        },
        {
          "t": "Bát sứ thường dùng để đun nóng, cô cạn dung dịch hoặc nung chất rắn ở nhiệt độ cao.",
          "a": true
        },
        {
          "t": "Giá quang học đồng trục giúp đặt đèn, vật, thấu kính và màn chắn thẳng hàng nhau.",
          "a": true
        },
        {
          "t": "Đồng hồ đo điện đa năng chỉ đo được duy nhất điện trở, không đo được hiệu điện thế.",
          "a": false
        }
      ],
      "exp": "Đồng hồ đo điện đa năng có thể đo hiệu điện thế (V), cường độ dòng điện (A) và điện trở (Ω)."
    },
    {
      "id": "b01_tf02",
      "lessonId": "b01",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét các quy tắc bảo quản và sử dụng hóa chất an toàn trong phòng thực hành:",
      "stmts": [
        {
          "t": "Hóa chất sau khi lấy ra còn dư không được đổ ngược trở lại lọ đựng hóa chất ban đầu.",
          "a": true
        },
        {
          "t": "Có thể đổ trực tiếp nước vào cốc chứa dung dịch $\\ce{H2SO4}$ đặc để pha loãng nhanh.",
          "a": false
        },
        {
          "t": "Kim loại Na và K cần được ngâm ngập trong dầu hỏa trong lọ đậy kín.",
          "a": true
        },
        {
          "t": "Không nếm thử bất kì hóa chất nào và chỉ ngửi mùi bằng cách dùng tay phẩy nhẹ khí về phía mũi.",
          "a": true
        }
      ],
      "exp": "Đổ nước vào acid đặc gây sôi cục bộ bắn acid cực kì nguy hiểm; phải rót từ từ acid vào nước."
    },
    {
      "id": "b01_tf03",
      "lessonId": "b01",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét cấu trúc và yêu cầu của một bài báo cáo khoa học chuẩn KHTN 9:",
      "stmts": [
        {
          "t": "Mục 'Thảo luận' phân tích nguyên nhân sai số, giải thích kết quả và so sánh với giả thuyết.",
          "a": true
        },
        {
          "t": "Có thể bỏ qua hoàn toàn mục 'Tài liệu tham khảo' dù có trích dẫn số liệu từ SGK và website.",
          "a": false
        },
        {
          "t": "Mục 'Phương pháp' mô tả thiết bị, hóa chất và các bước tiến hành thí nghiệm.",
          "a": true
        },
        {
          "t": "Mục 'Kết quả' trình bày số liệu đo đạc, bảng biểu, đồ thị thu được từ thực nghiệm.",
          "a": true
        }
      ],
      "exp": "Mọi báo cáo khoa học trung thực đều bắt buộc trích dẫn đầy đủ Tài liệu tham khảo."
    },
    {
      "id": "b01_tf04",
      "lessonId": "b01",
      "type": "tf",
      "lvl": "VD",
      "q": "Một học sinh chuẩn bị thuyết trình đề tài <em>'Ảnh hưởng của tiết diện dây đến điện trở'</em> bằng bài trình chiếu PowerPoint:",
      "stmts": [
        {
          "t": "Nên đưa trực tiếp bảng số liệu đo và đồ thị biểu diễn vào slide thay vì chỉ viết đoạn văn dài.",
          "a": true
        },
        {
          "t": "Cần dự kiến trước các câu hỏi phản biện về sai số dụng cụ đo để trả lời phần thảo luận.",
          "a": true
        },
        {
          "t": "Nên đọc liên tục từng chữ trên màn hình và không cần giao tiếp mắt với người nghe.",
          "a": false
        },
        {
          "t": "Nên trình bày tiêu đề rõ ràng, có tên nhóm thực hiện và mục tiêu nghiên cứu ở trang đầu.",
          "a": true
        }
      ],
      "exp": "Khi thuyết trình cần nói tự nhiên, tương tác với người nghe, chỉ dùng slide làm điểm tựa trực quan."
    },
    {
      "id": "b01_sa01",
      "lessonId": "b01",
      "type": "sa",
      "lvl": "NB",
      "q": "Một bài báo cáo khoa học chuẩn theo SGK KHTN 9 KNTT gồm bao nhiêu mục chính? (Nhập số nguyên)",
      "ans": "8",
      "exp": "Gồm 8 mục: Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo.",
      "unit": "mục"
    },
    {
      "id": "b01_sa02",
      "lessonId": "b01",
      "type": "sa",
      "lvl": "NB",
      "q": "Vật kính có độ phóng đại bao nhiêu lần trên kính hiển vi quang học yêu cầu phải sử dụng dầu soi kính? (Nhập số nguyên)",
      "ans": "100",
      "exp": "Vật kính 100× là vật kính dầu soi kính.",
      "unit": "lần"
    },
    {
      "id": "b01_sa03",
      "lessonId": "b01",
      "type": "sa",
      "lvl": "NB",
      "q": "Vạch số mấy nằm ở vị trí chính giữa trên mặt thang đo của điện kế dùng phát hiện dòng điện cảm ứng?",
      "ans": "0",
      "exp": "Điện kế có vạch số 0 ở chính giữa để quan sát kim lệch sang hai bên khi dòng điện đổi chiều."
    },
    {
      "id": "b01_sa04",
      "lessonId": "b01",
      "type": "sa",
      "lvl": "TH",
      "q": "Khi quan sát tiêu bản bằng thị kính $10\\times$ và vật kính $40\\times$, độ phóng đại tổng cộng của kính hiển vi là bao nhiêu lần?",
      "ans": "400",
      "exp": "Độ phóng đại tổng cộng = $10 \\times 40 = 400$ lần.",
      "unit": "lần"
    },
    {
      "id": "b01_sa05",
      "lessonId": "b01",
      "type": "sa",
      "lvl": "TH",
      "q": "Cuộn dây phát hiện chiều dòng điện cảm ứng thường gắn tối thiểu mấy đèn LED mắc song song ngược chiều nhau?",
      "ans": "2",
      "exp": "Gắn 2 đèn LED mắc song song ngược cực để phân biệt 2 chiều ngược nhau của dòng điện cảm ứng.",
      "unit": "đèn"
    },
    {
      "id": "b01_sa06",
      "lessonId": "b01",
      "type": "sa",
      "lvl": "VD",
      "q": "Nếu một bộ nguồn thí nghiệm quang học ghi điện áp ra an toàn $12\\text{ V}$, gấp bao nhiêu lần một viên pin tiểu $1,5\\text{ V}$?",
      "ans": "8",
      "exp": "$12 / 1,5 = 8$ lần.",
      "unit": "lần"
    },
    {
      "id": "b01_es01",
      "lessonId": "b01",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Liệt kê đúng thứ tự 8 mục của một bài báo cáo khoa học và nêu ngắn gọn nhiệm vụ của mục <em>Phương pháp</em> và mục <em>Thảo luận</em>.",
      "rubric": [
        {
          "step": "Liệt kê đủ và đúng thứ tự 8 mục: (1) Tiêu đề, (2) Tóm tắt, (3) Giới thiệu, (4) Phương pháp, (5) Kết quả, (6) Thảo luận, (7) Kết luận, (8) Tài liệu tham khảo.",
          "pts": 0.5
        },
        {
          "step": "Nêu đúng vai trò mục Phương pháp: trình bày dụng cụ, hóa chất, đối tượng và quy trình tiến hành thí nghiệm.",
          "pts": 0.25
        },
        {
          "step": "Nêu đúng vai trò mục Thảo luận: giải thích số liệu, so sánh giả thuyết và đánh giá nguyên nhân sai số.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b01_es02",
      "lessonId": "b01",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu công dụng của 4 dụng cụ thí nghiệm sau trong KHTN 9: (a) Lưới tản nhiệt, (b) Phễu chiết, (c) Điện kế, (d) Giá quang học đồng trục.",
      "rubric": [
        {
          "step": "(a) Lưới tản nhiệt: phân bố đều nhiệt khi đun cốc/bình thủy tinh, chống nứt vỡ.",
          "pts": 0.25
        },
        {
          "step": "(b) Phễu chiết: tách hai chất lỏng không tan vào nhau tạo thành 2 lớp.",
          "pts": 0.25
        },
        {
          "step": "(c) Điện kế: phát hiện dòng điện nhỏ và xác định chiều dòng điện cảm ứng nhờ vạch 0 ở giữa.",
          "pts": 0.25
        },
        {
          "step": "(d) Giá quang học đồng trục: cố định nguồn sáng, thấu kính, màn hứng thẳng hàng để đo tiêu cự chính xác.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b01_es03",
      "lessonId": "b01",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Giải thích 3 quy tắc an toàn quan trọng sau: (1) Bảo quản Na trong dầu hỏa; (2) Đựng $\\ce{AgNO3}$ trong lọ tối màu; (3) Không đổ nước vào $\\ce{H2SO4}$ đặc.",
      "rubric": [
        {
          "step": "(1) Na phản ứng mãnh liệt với hơi ẩm và $\\ce{O2}$ không khí; dầu hỏa ngăn cách Na khỏi không khí và nước.",
          "pts": 0.3
        },
        {
          "step": "(2) $\\ce{AgNO3}$ dễ bị phân hủy bởi ánh sáng (hóa đen); lọ thủy tinh tối màu chắn ánh sáng bảo vệ hóa chất.",
          "pts": 0.3
        },
        {
          "step": "(3) $\\ce{H2SO4}$ đặc tan trong nước tỏa nhiệt cực lớn; đổ nước vào acid làm nước sôi đột ngột bắn acid gây bỏng nặng (phải rót từ từ acid vào nước).",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b01_es04",
      "lessonId": "b01",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Nhóm em thực hiện đề tài <em>'Đo tiêu cự thấu kính hội tụ bằng phương pháp Silbermann'</em>. Hãy phác thảo khung nội dung cho một báo cáo treo tường (Poster A1) gồm 4 khu vực chính để thuyết trình hiệu quả trong 5 phút.",
      "rubric": [
        {
          "step": "Khu vực 1 (Đầu trang): Tiêu đề nổi bật, tên nhóm, mục tiêu thí nghiệm và tóm tắt ngắn gọn.",
          "pts": 0.25
        },
        {
          "step": "Khu vực 2 (Trái): Sơ đồ bố trí giá quang học đồng trục ($d = d' = 2f$) và các bước thao tác chính.",
          "pts": 0.25
        },
        {
          "step": "Khu vực 3 (Giữa/Phải): Bảng số liệu đo 3 lần ($d, d', f = (d+d')/4$) và tính giá trị trung bình.",
          "pts": 0.25
        },
        {
          "step": "Khu vực 4 (Cuối): Thảo luận nguồn sai số, kết luận ngắn gọn và tài liệu tham khảo.",
          "pts": 0.25
        }
      ]
    }
  ],
  "b02": [
    {
      "id": "b02_mc01",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Động năng của một vật là năng lượng mà vật có được do yếu tố nào sau đây?",
      "opts": [
        "Do vật ở một độ cao so với mặt đất",
        "Do vật đang chuyển động",
        "Do nhiệt độ của vật cao",
        "Do vật bị biến dạng đàn hồi"
      ],
      "ans": 1,
      "exp": "Năng lượng vật có được do chuyển động gọi là động năng."
    },
    {
      "id": "b02_mc02",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Biểu thức đúng để tính <strong>động năng</strong> của một vật khối lượng $m$ chuyển động với tốc độ $v$ là gì?",
      "opts": [
        "$W_đ = 2mv^2$",
        "$W_đ = \\frac{1}{2}mv$",
        "$W_đ = mv^2$",
        "$W_đ = \\frac{1}{2}mv^2$"
      ],
      "ans": 3,
      "exp": "Công thức chuẩn SGK: $W_đ = \\frac{1}{2}mv^2$ (J)."
    },
    {
      "id": "b02_mc03",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hệ đơn vị đo lường quốc tế SI, đơn vị của động năng và thế năng là gì?",
      "opts": [
        "Niutơn (N)",
        "Mét trên giây (m/s)",
        "Jun (J)",
        "Oát (W)"
      ],
      "ans": 2,
      "exp": "Mọi dạng năng lượng (động năng, thế năng, cơ năng) đều có đơn vị SI là Jun (J)."
    },
    {
      "id": "b02_mc04",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Biểu thức tính <strong>thế năng trọng trường</strong> của một vật có trọng lượng $P$ ở độ cao $h$ so với gốc thế năng là gì?",
      "opts": [
        "$W_t = \\frac{1}{2}Ph^2$",
        "$W_t = m \\cdot h$",
        "$W_t = P \\cdot h$",
        "$W_t = \\frac{P}{h}$"
      ],
      "ans": 2,
      "exp": "Thế năng trọng trường tính bằng công thức $W_t = Ph$ (với $P = 10m$ tính theo N, $h$ theo m)."
    },
    {
      "id": "b02_mc05",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Một hòn đá nằm yên trên mặt đất (chọn mặt đất làm gốc thế năng). Nhận xét nào sau đây là đúng?",
      "opts": [
        "Động năng lớn hơn 0, thế năng bằng 0",
        "Động năng bằng 0 và thế năng trọng trường bằng 0",
        "Cả động năng và thế năng đều lớn hơn 0",
        "Động năng bằng 0, thế năng lớn hơn 0"
      ],
      "ans": 1,
      "exp": "Vật đứng yên ($v = 0$) nên $W_đ = 0$; ở ngay gốc thế năng ($h = 0$) nên $W_t = 0$."
    },
    {
      "id": "b02_mc06",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Động năng của một vật phụ thuộc vào những đại lượng nào sau đây?",
      "opts": [
        "Trọng lượng và thể tích của vật",
        "Khối lượng và tốc độ của vật",
        "Khối lượng và độ cao của vật",
        "Hình dạng và màu sắc của vật"
      ],
      "ans": 1,
      "exp": "Từ $W_đ = \\frac{1}{2}mv^2$, động năng phụ thuộc khối lượng $m$ và tốc độ $v$."
    },
    {
      "id": "b02_mc07",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Trường hợp nào sau đây vật có <strong>thế năng trọng trường</strong> so với mặt đất?",
      "opts": [
        "Chiếc ô tô đang đỗ dưới lòng đường",
        "Chiếc thuyền đang trôi trên mặt hồ (chọn gốc là mặt hồ)",
        "Quả táo đang treo trên cành cây cao",
        "Hòn bi đang lăn trên sàn nhà tầng trệt"
      ],
      "ans": 2,
      "exp": "Quả táo ở trên cành cây có độ cao $h > 0$ so với mặt đất nên có thế năng trọng trường."
    },
    {
      "id": "b02_mc08",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Giá trị thế năng trọng trường của cùng một vật có phụ thuộc vào vị trí chọn làm gốc thế năng không?",
      "opts": [
        "Chỉ phụ thuộc vào màu sắc vật",
        "Không bao giờ phụ thuộc gốc thế năng",
        "Có phụ thuộc vào vị trí chọn làm gốc thế năng",
        "Luôn có giá trị bằng 100 J"
      ],
      "ans": 2,
      "exp": "Thế năng trọng trường mang tính tương đối: thay đổi mốc tính độ cao $h$ sẽ làm thay đổi giá trị $W_t$."
    },
    {
      "id": "b02_mc09",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu giữ nguyên khối lượng của một ô tô nhưng tăng tốc độ chuyển động của nó lên <strong>gấp 2 lần</strong> thì động năng của ô tô thay đổi như thế nào?",
      "opts": [
        "Tăng gấp 4 lần",
        "Không thay đổi",
        "Tăng gấp 2 lần",
        "Giảm đi 2 lần"
      ],
      "ans": 0,
      "exp": "Vì $W_đ = \\frac{1}{2}mv^2$ tỉ lệ thuận với $v^2$, khi $v$ tăng $2$ lần thì $W_đ$ tăng $2^2 = 4$ lần."
    },
    {
      "id": "b02_mc10",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "TH",
      "q": "Một vật khối lượng $m = 4\\text{ kg}$ chuyển động với tốc độ $v = 5\\text{ m/s}$. Động năng của vật bằng bao nhiêu?",
      "opts": [
        "$100\\text{ J}$",
        "$50\\text{ J}$",
        "$20\\text{ J}$",
        "$10\\text{ J}$"
      ],
      "ans": 1,
      "exp": "$W_đ = \\frac{1}{2}mv^2 = \\frac{1}{2} \\cdot 4 \\cdot 5^2 = 50\\text{ J}$."
    },
    {
      "id": "b02_mc11",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "TH",
      "q": "Một quả dừa khối lượng $m = 1,5\\text{ kg}$ ở trên cây cao $h = 6\\text{ m}$ so với mặt đất (lấy $P = 10m$). Thế năng trọng trường của quả dừa so với mặt đất là bao nhiêu?",
      "opts": [
        "$180\\text{ J}$",
        "$9\\text{ J}$",
        "$45\\text{ J}$",
        "$90\\text{ J}$"
      ],
      "ans": 3,
      "exp": "$P = 10m = 15\\text{ N} \\Rightarrow W_t = Ph = 15 \\cdot 6 = 90\\text{ J}$."
    },
    {
      "id": "b02_mc12",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "TH",
      "q": "Hai ô tô chuyển động cùng tốc độ trên đường cao tốc, trong đó xe tải có khối lượng gấp 3 lần xe con. So sánh động năng của hai xe:",
      "opts": [
        "Động năng xe tải gấp 3 lần động năng xe con",
        "Động năng xe tải gấp 9 lần động năng xe con",
        "Động năng hai xe bằng nhau",
        "Động năng xe con lớn hơn xe tải"
      ],
      "ans": 0,
      "exp": "Cùng tốc độ $v$, động năng tỉ lệ thuận với khối lượng $m$ nên $W_{đ,\\text{tải}} = 3W_{đ,\\text{con}}$."
    },
    {
      "id": "b02_mc13",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong nhà máy thủy điện, người ta xây đập dâng nước thật cao và đặt tuabin phát điện ở vị trí càng thấp so với mặt hồ chứa càng tốt?",
      "opts": [
        "Tăng độ cao $h$ giúp thế năng nước lớn nhất",
        "Để giảm tốc độ dòng nước chảy vào tuabin",
        "Để giảm trọng lượng của nước chảy xuống",
        "Để nước không bị bốc hơi"
      ],
      "ans": 0,
      "exp": "Độ chênh lệch độ cao $h$ càng lớn thì $W_t = Ph$ càng lớn, khi chảy xuống tạo dòng nước có động năng rất mạnh làm quay tuabin."
    },
    {
      "id": "b02_mc14",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "VD",
      "q": "Một xe máy có tổng khối lượng (gồm người và xe) là $150\\text{ kg}$ đang chạy với tốc độ $36\\text{ km/h}$. Động năng của xe máy bằng bao nhiêu?",
      "opts": [
        "$7500\\text{ J}$",
        "$97200\\text{ J}$",
        "$1500\\text{ J}$",
        "$3750\\text{ J}$"
      ],
      "ans": 0,
      "exp": "Đổi $v = 36\\text{ km/h} = \\frac{36}{3,6} = 10\\text{ m/s}$. $W_đ = \\frac{1}{2} \\cdot 150 \\cdot 10^2 = 7500\\text{ J}$."
    },
    {
      "id": "b02_mc15",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "VD",
      "q": "Một vật có khối lượng $m = 500\\text{ g}$ chuyển động với động năng $W_đ = 16\\text{ J}$. Tốc độ chuyển động của vật là bao nhiêu?",
      "opts": [
        "$3,2\\text{ m/s}$",
        "$4\\text{ m/s}$",
        "$8\\text{ m/s}$",
        "$64\\text{ m/s}$"
      ],
      "ans": 2,
      "exp": "Đổi $m = 500\\text{ g} = 0,5\\text{ kg}$. Từ $\\frac{1}{2}mv^2 = 16 \\Rightarrow v = \\sqrt{\\frac{2 \\cdot 16}{0,5}} = \\sqrt{64} = 8\\text{ m/s}$."
    },
    {
      "id": "b02_mc16",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "VD",
      "q": "Một chậu hoa khối lượng $2\\text{ kg}$ đặt trên ban công tầng 3 ở độ cao $9\\text{ m}$ so với sân. Chọn <strong>sàn tầng 2</strong> (cao $3\\text{ m}$ so với sân) làm gốc thế năng. Thế năng trọng trường của chậu hoa khi đó bằng bao nhiêu?",
      "opts": [
        "$240\\text{ J}$",
        "$120\\text{ J}$",
        "$180\\text{ J}$",
        "$60\\text{ J}$"
      ],
      "ans": 1,
      "exp": "Độ cao so với gốc (sàn tầng 2) là $h = 9 - 3 = 6\\text{ m}$. $W_t = 10m \\cdot h = 20 \\cdot 6 = 120\\text{ J}$."
    },
    {
      "id": "b02_mc17",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Đơn vị nào sau đây tương đương với đơn vị <strong>Jun (J)</strong> của động năng và thế năng?",
      "opts": [
        "$\\text{W}\\cdot\\text{m}$",
        "$\\text{kg}\\cdot\\text{m/s}$",
        "$\\text{N}\\cdot\\text{m}$",
        "$\\text{N/m}$"
      ],
      "ans": 2,
      "exp": "Từ $W_t = P\\cdot h$, đơn vị của năng lượng là $\\text{N}\\cdot\\text{m} = \\text{J}$."
    },
    {
      "id": "b02_mc18",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi một chiếc ô tô đang giảm tốc độ để dừng lại trước đèn đỏ trên đường bằng, động năng của ô tô thay đổi như thế nào?",
      "opts": [
        "Không thay đổi",
        "Giảm dần về $0\\text{ J}$",
        "Tăng gấp đôi",
        "Chuyển hóa thành thế năng trọng trường"
      ],
      "ans": 1,
      "exp": "Trên đường bằng $h = 0$, tốc độ $v$ giảm về $0$ nên động năng $W_đ = \\frac{1}{2}mv^2$ giảm dần về $0$."
    },
    {
      "id": "b02_mc19",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu khối lượng của một vật tăng gấp $2$ lần và tốc độ chuyển động của vật giảm đi $2$ lần thì động năng của vật thay đổi thế nào?",
      "opts": [
        "Không đổi",
        "Giảm đi $4$ lần",
        "Giảm đi $2$ lần",
        "Tăng gấp $2$ lần"
      ],
      "ans": 2,
      "exp": "$W_đ' = \\frac{1}{2}(2m)(v/2)^2 = \\frac{2}{4}\\cdot\\frac{1}{2}mv^2 = \\frac{1}{2}W_đ$ (giảm đi 2 lần)."
    },
    {
      "id": "b02_mc20",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "TH",
      "q": "Một con lắc đồng hồ đang chuyển động đi lên từ vị trí thấp nhất về vị trí biên. Nhận xét nào đúng về sự thay đổi động năng và thế năng?",
      "opts": [
        "Động năng giảm, thế năng trọng trường tăng",
        "Cả động năng và thế năng trọng trường đều tăng",
        "Động năng tăng, thế năng trọng trường giảm",
        "Cả động năng và thế năng trọng trường đều giảm"
      ],
      "ans": 0,
      "exp": "Khi vật đi lên, tốc độ giảm nên động năng giảm, còn độ cao tăng nên thế năng trọng trường tăng."
    },
    {
      "id": "b02_mc21",
      "lessonId": "b02",
      "type": "mc",
      "lvl": "VD",
      "q": "Tại sao khi cùng chạy tốc độ $60\\text{ km/h}$ trên đường cao tốc, xe tải chở hàng nặng phải giữ khoảng cách phanh lớn hơn nhiều so với xe con?",
      "opts": [
        "Vì xe tải có khối lượng lớn nên động năng lớn hơn nhiều",
        "Vì xe tải có bánh xe lớn nên lực ma sát mặt đường bằng không",
        "Vì xe tải luôn có thế năng trọng trường lớn hơn xe con",
        "Vì trọng lực tác dụng lên xe tải nhỏ hơn lên xe con"
      ],
      "ans": 0,
      "exp": "Cùng tốc độ $v$, xe tải có khối lượng $m$ lớn gấp nhiều lần nên động năng $W_đ = \\frac{1}{2}mv^2$ rất lớn, cần quãng đường phanh dài hơn."
    },
    {
      "id": "b02_tf01",
      "lessonId": "b02",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét một vật khối lượng $m = 2\\text{ kg}$ chuyển động thẳng đều trên mặt đường nằm ngang với tốc độ $v = 6\\text{ m/s}$ (chọn mặt đường làm gốc thế năng):",
      "stmts": [
        {
          "t": "Thế năng trọng trường của vật so với mặt đường bằng $0\\text{ J}$.",
          "a": true
        },
        {
          "t": "Nếu đặt thêm vật nặng $2\\text{ kg}$ lên trên và giữ nguyên tốc độ $6\\text{ m/s}$ thì động năng tăng gấp đôi thành $72\\text{ J}$.",
          "a": true
        },
        {
          "t": "Động năng của vật bằng $36\\text{ J}$.",
          "a": true
        },
        {
          "t": "Nếu vật giảm tốc độ còn $3\\text{ m/s}$ thì động năng giảm đi 2 lần.",
          "a": false
        }
      ],
      "exp": "$W_đ = \\frac{1}{2}\\cdot 2\\cdot 6^2 = 36\\text{ J}$. Khi $v$ giảm 2 lần thì $W_đ$ giảm $2^2 = 4$ lần (còn $9\\text{ J}$)."
    },
    {
      "id": "b02_tf02",
      "lessonId": "b02",
      "type": "tf",
      "lvl": "TH",
      "q": "Một chiếc máy bay khối lượng $40\\text{ tấn}$ đang bay ngang ở độ cao $10\\text{ km}$ với tốc độ $720\\text{ km/h}$ (chọn mặt đất làm gốc thế năng, $P = 10m$):",
      "stmts": [
        {
          "t": "Động năng của máy bay bằng $800\\text{ MJ}$ ($8\\cdot 10^8\\text{ J}$).",
          "a": true
        },
        {
          "t": "Tốc độ của máy bay quy đổi sang đơn vị SI là $200\\text{ m/s}$.",
          "a": true
        },
        {
          "t": "Nếu máy bay hạ độ cao xuống còn $5\\text{ km}$ và giữ nguyên tốc độ thì động năng giảm một nửa.",
          "a": false
        },
        {
          "t": "Thế năng trọng trường của máy bay so với mặt đất bằng $4\\cdot 10^9\\text{ J}$ ($4000\\text{ MJ}$).",
          "a": true
        }
      ],
      "exp": "$v = 720/3,6 = 200\\text{ m/s}$, $m = 4\\cdot 10^4\\text{ kg} \\Rightarrow W_đ = 0,5\\cdot 4\\cdot 10^4\\cdot 200^2 = 8\\cdot 10^8\\text{ J}$; $W_t = 4\\cdot 10^5\\cdot 10^4 = 4\\cdot 10^9\\text{ J}$. Hạ độ cao chỉ làm giảm thế năng, không đổi động năng nếu $v$ giữ nguyên."
    },
    {
      "id": "b02_tf03",
      "lessonId": "b02",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát hình ảnh con lắc đơn đang dao động từ biên A qua vị trí thấp nhất O tới biên B (chọn mốc thế năng tại O):",
      "stmts": [
        {
          "t": "Tại vị trí O, tốc độ của vật lớn nhất nên động năng đạt giá trị cực đại.",
          "a": true
        },
        {
          "t": "Tại vị trí biên A và B, vật tạm dừng lại nên động năng bằng 0.",
          "a": true
        },
        {
          "t": "Thế năng trọng trường tại A nhỏ hơn thế năng trọng trường tại O.",
          "a": false
        },
        {
          "t": "Tại vị trí thấp nhất O, độ cao $h = 0$ nên thế năng trọng trường bằng 0.",
          "a": true
        }
      ],
      "exp": "Tại A vật ở độ cao lớn nhất $h_{\\max}$ nên $W_t$ đạt cực đại, còn tại O thì $W_t = 0$.",
      "svg": "phy_energy_conv"
    },
    {
      "id": "b02_tf04",
      "lessonId": "b02",
      "type": "tf",
      "lvl": "VD",
      "q": "Trong an toàn giao thông đường bộ, xét mối liên hệ giữa tốc độ xe và động năng:",
      "stmts": [
        {
          "t": "Động năng của xe tỉ lệ thuận với bình phương tốc độ chạy xe.",
          "a": true
        },
        {
          "t": "Xe chở quá tải (tăng khối lượng $m$) sẽ làm giảm động năng giúp xe dễ phanh hơn.",
          "a": false
        },
        {
          "t": "Giảm tốc độ khi qua khu dân cư hoặc đường trơn trượt giúp giảm mạnh động năng và rút ngắn quãng đường phanh.",
          "a": true
        },
        {
          "t": "Khi xe chạy $80\\text{ km/h}$ thay vì $40\\text{ km/h}$, động năng tăng gấp 4 lần nên lực hãm phanh cần thực hiện công lớn gấp 4 lần để dừng xe.",
          "a": true
        }
      ],
      "exp": "Tăng khối lượng $m$ làm tăng động năng tỉ lệ thuận, khiến xe khó phanh và nguy hiểm hơn."
    },
    {
      "id": "b02_sa01",
      "lessonId": "b02",
      "type": "sa",
      "lvl": "NB",
      "q": "Một vật khối lượng $m = 6\\text{ kg}$ chuyển động với tốc độ $v = 4\\text{ m/s}$. Tính động năng của vật (theo Jun).",
      "ans": "48",
      "exp": "$W_đ = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 6\\cdot 4^2 = 48\\text{ J}$.",
      "unit": "J"
    },
    {
      "id": "b02_sa02",
      "lessonId": "b02",
      "type": "sa",
      "lvl": "NB",
      "q": "Một vật có trọng lượng $P = 35\\text{ N}$ ở độ cao $h = 4\\text{ m}$ so với mặt đất. Tính thế năng trọng trường của vật so với mặt đất (theo Jun).",
      "ans": "140",
      "exp": "$W_t = P\\cdot h = 35\\cdot 4 = 140\\text{ J}$.",
      "unit": "J"
    },
    {
      "id": "b02_sa03",
      "lessonId": "b02",
      "type": "sa",
      "lvl": "TH",
      "q": "Một ô tô khối lượng $1,2\\text{ tấn}$ chạy với tốc độ $54\\text{ km/h}$. Tính động năng của ô tô theo đơn vị kJ.",
      "ans": "135",
      "exp": "Đổi $m = 1200\\text{ kg}$, $v = 54/3,6 = 15\\text{ m/s}$. $W_đ = 0,5\\cdot 1200\\cdot 15^2 = 135000\\text{ J} = 135\\text{ kJ}$.",
      "unit": "kJ"
    },
    {
      "id": "b02_sa04",
      "lessonId": "b02",
      "type": "sa",
      "lvl": "TH",
      "q": "Một quả bóng khối lượng $200\\text{ g}$ đang bay với tốc độ $10\\text{ m/s}$ ở độ cao $5\\text{ m}$ so với mặt đất. Tỉ số giữa động năng và thế năng trọng trường của quả bóng (so với mặt đất) bằng bao nhiêu?",
      "ans": "1",
      "exp": "$m = 0,2\\text{ kg}$. $W_đ = 0,5\\cdot 0,2\\cdot 10^2 = 10\\text{ J}$; $W_t = 10\\cdot 0,2\\cdot 5 = 10\\text{ J} \\Rightarrow W_đ / W_t = 1$."
    },
    {
      "id": "b02_sa05",
      "lessonId": "b02",
      "type": "sa",
      "lvl": "VD",
      "q": "Một vật chuyển động có động năng $W_đ = 80\\text{ J}$. Nếu giữ nguyên khối lượng nhưng tăng tốc độ lên gấp $2,5$ lần thì động năng mới của vật là bao nhiêu Jun?",
      "ans": "500",
      "exp": "Động năng tỉ lệ với $v^2$: $W_đ' = 80 \\cdot (2,5)^2 = 80 \\cdot 6,25 = 500\\text{ J}$.",
      "unit": "J"
    },
    {
      "id": "b02_sa06",
      "lessonId": "b02",
      "type": "sa",
      "lvl": "VD",
      "q": "Một thùng hàng khối lượng $25\\text{ kg}$ được cần cẩu nâng lên độ cao $h$ so với mặt đất thì có thế năng trọng trường bằng $3\\text{ kJ}$. Tính độ cao $h$ (theo mét).",
      "ans": "12",
      "exp": "$W_t = 3000\\text{ J}$, $P = 10m = 250\\text{ N} \\Rightarrow h = \\frac{3000}{250} = 12\\text{ m}$.",
      "unit": "m"
    },
    {
      "id": "b02_es01",
      "lessonId": "b02",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết biểu thức, nêu tên gọi và đơn vị chuẩn SI của từng đại lượng trong công thức tính Động năng và Thế năng trọng trường.",
      "rubric": [
        {
          "step": "Động năng: $W_đ = \\frac{1}{2}mv^2$ (J), với $m$ là khối lượng (kg), $v$ là tốc độ (m/s).",
          "pts": 0.5
        },
        {
          "step": "Thế năng trọng trường: $W_t = Ph$ (J), với $P = 10m$ là trọng lượng (N), $h$ là độ cao so với mốc thế năng (m).",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b02_es02",
      "lessonId": "b02",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Một vận động viên đạp xe (tổng khối lượng người và xe là $65\\text{ kg}$) đang chạy với tốc độ $18\\text{ km/h}$ trên một cây cầu cao $4\\text{ m}$ so với mặt sông. Tính động năng và thế năng trọng trường của người và xe so với mặt sông.",
      "rubric": [
        {
          "step": "Đổi tốc độ $v = 18\\text{ km/h} = 5\\text{ m/s}$.",
          "pts": 0.25
        },
        {
          "step": "Tính động năng: $W_đ = \\frac{1}{2}mv^2 = 0,5 \\cdot 65 \\cdot 5^2 = 812,5\\text{ J}$.",
          "pts": 0.35
        },
        {
          "step": "Tính thế năng trọng trường: $W_t = 10mh = 10 \\cdot 65 \\cdot 4 = 2600\\text{ J}$.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b02_es03",
      "lessonId": "b02",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Giải thích vì sao trên đường cao tốc thường có biển giới hạn tốc độ tối đa riêng cho xe tải nặng thấp hơn so với xe ô tô con.",
      "rubric": [
        {
          "step": "Nêu công thức động năng $W_đ = \\frac{1}{2}mv^2$, chỉ ra động năng phụ thuộc cả khối lượng $m$ và bình phương tốc độ $v^2$.",
          "pts": 0.4
        },
        {
          "step": "Xe tải có khối lượng $m$ rất lớn nên ở cùng tốc độ sẽ có động năng lớn gấp nhiều lần xe con.",
          "pts": 0.3
        },
        {
          "step": "Hạn chế tốc độ giúp giảm mạnh động năng của xe tải, đảm bảo quãng đường phanh an toàn và giảm mức độ thiệt hại nếu xảy ra va chạm.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b02_es04",
      "lessonId": "b02",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Hai vật A ($m_1 = 2\\text{ kg}$) và B ($m_2 = 8\\text{ kg}$) chuyển động có <strong>động năng bằng nhau</strong>. So sánh tốc độ $v_1$ của vật A và $v_2$ của vật B.",
      "rubric": [
        {
          "step": "Lập phương trình động năng bằng nhau: $\\frac{1}{2}m_1 v_1^2 = \\frac{1}{2}m_2 v_2^2$.",
          "pts": 0.3
        },
        {
          "step": "Rút tỉ số: $\\frac{v_1^2}{v_2^2} = \\frac{m_2}{m_1} = \\frac{8}{2} = 4$.",
          "pts": 0.4
        },
        {
          "step": "Suy ra $v_1 = 2v_2$ (tốc độ vật A lớn gấp 2 lần tốc độ vật B).",
          "pts": 0.3
        }
      ]
    }
  ],
  "b03": [
    {
      "id": "b03_mc01",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Cơ năng</strong> của một vật được định nghĩa là gì?",
      "opts": [
        "Tích giữa động năng và thế năng của vật",
        "Chỉ bao gồm động năng của vật",
        "Tổng động năng và thế năng của vật",
        "Hiệu giữa động năng và thế năng của vật"
      ],
      "ans": 2,
      "exp": "Cơ năng bằng tổng động năng và thế năng: $W_C = W_đ + W_t$."
    },
    {
      "id": "b03_mc02",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Biểu thức tính cơ năng trọng trường của một vật khối lượng $m$, trọng lượng $P$ đang chuyển động với tốc độ $v$ ở độ cao $h$ là gì?",
      "opts": [
        "$W_C = \\frac{1}{2}mv + Ph$",
        "$W_C = \\frac{1}{2}mv^2 - Ph$",
        "$W_C = \\frac{1}{2}mv^2 + Ph$",
        "$W_C = mv^2 + Ph$"
      ],
      "ans": 2,
      "exp": "$W_C = W_đ + W_t = \\frac{1}{2}mv^2 + Ph$ (J)."
    },
    {
      "id": "b03_mc03",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi một quả bóng được ném thẳng đứng lên cao (bỏ qua sức cản không khí), quá trình chuyển hóa năng lượng nào diễn ra?",
      "opts": [
        "Thế năng chuyển hóa dần thành động năng",
        "Nhiệt năng chuyển hóa thành động năng",
        "Động năng chuyển hóa dần thành thế năng",
        "Không có sự chuyển hóa năng lượng nào"
      ],
      "ans": 2,
      "exp": "Vật đi lên cao thì tốc độ $v$ giảm ($W_đ$ giảm) và độ cao $h$ tăng ($W_t$ tăng) $\\Rightarrow W_đ \\to W_t$."
    },
    {
      "id": "b03_mc04",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi một viên bi rơi từ trên cao xuống mặt đất (bỏ qua sức cản không khí), dạng năng lượng nào giảm và dạng nào tăng?",
      "opts": [
        "Động năng giảm, thế năng tăng",
        "Cả động năng và thế năng đều tăng",
        "Cả động năng và thế năng đều giảm",
        "Thế năng giảm, động năng tăng"
      ],
      "ans": 3,
      "exp": "Vật rơi xuống thì độ cao $h$ giảm ($W_t$ giảm), tốc độ $v$ tăng ($W_đ$ tăng) $\\Rightarrow W_t \\to W_đ$."
    },
    {
      "id": "b03_mc05",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong điều kiện <strong>bỏ qua mọi lực cản và ma sát</strong>, cơ năng của một vật rơi tự do thay đổi như thế nào?",
      "opts": [
        "Không đổi (được bảo toàn)",
        "Giảm dần về 0 khi chạm đất",
        "Tăng liên tục trong suốt quá trình rơi",
        "Tăng rồi giảm"
      ],
      "ans": 0,
      "exp": "Khi bỏ qua lực cản và ma sát, cơ năng được bảo toàn: $W_C = W_đ + W_t = \\text{const}$."
    },
    {
      "id": "b03_mc06",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi có lực ma sát hoặc sức cản không khí tác dụng lên con lắc đang dao động, một phần cơ năng đã chuyển hóa thành dạng năng lượng nào?",
      "opts": [
        "Quang năng",
        "Năng lượng hạt nhân",
        "Hóa năng",
        "Nhiệt năng"
      ],
      "ans": 3,
      "exp": "Ma sát và lực cản không khí làm một phần cơ năng chuyển hóa thành nhiệt năng làm ấm vật và không khí."
    },
    {
      "id": "b03_mc07",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong nhà máy thủy điện, chuỗi chuyển hóa năng lượng chính từ hồ chứa nước đến máy phát điện là gì?",
      "opts": [
        "Động năng $\\to$ Quang năng $\\to$ Điện năng",
        "Hóa năng $\\to$ Thế năng $\\to$ Điện năng",
        "Nhiệt năng $\\to$ Thế năng $\\to$ Điện năng",
        "Thế năng của nước $\\to$ Động năng của nước $\\to$ Điện năng"
      ],
      "ans": 3,
      "exp": "Nước trên cao có thế năng lớn chảy xuống ống dẫn chuyển thành động năng quay tuabin phát ra điện năng."
    },
    {
      "id": "b03_mc08",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Một quả bóng rơi chạm đất rồi nảy lên nhưng độ cao cực đại ở các lần nảy sau giảm dần. Nguyên nhân là do đâu?",
      "opts": [
        "Trọng lực tác dụng lên quả bóng tăng dần",
        "Một phần cơ năng chuyển thành nhiệt năng và âm thanh",
        "Thế năng không thể chuyển hóa thành động năng",
        "Khối lượng quả bóng giảm dần sau mỗi lần chạm đất"
      ],
      "ans": 1,
      "exp": "Do lực cản không khí và va chạm không hoàn toàn đàn hồi, cơ năng hao hụt dần sang nhiệt năng và âm thanh."
    },
    {
      "id": "b03_mc09",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "TH",
      "q": "Một vật có động năng $W_đ = 35\\text{ J}$ và thế năng trọng trường $W_t = 65\\text{ J}$. Cơ năng của vật bằng bao nhiêu?",
      "opts": [
        "$100\\text{ J}$",
        "$2275\\text{ J}$",
        "$30\\text{ J}$",
        "$50\\text{ J}$"
      ],
      "ans": 0,
      "exp": "$W_C = W_đ + W_t = 35 + 65 = 100\\text{ J}$."
    },
    {
      "id": "b03_mc10",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "TH",
      "q": "Một con lắc đơn dao động từ vị trí biên A đến vị trí cân bằng O rồi lên biên B (bỏ qua lực cản). Tại vị trí nào con lắc có <strong>động năng lớn nhất</strong>?",
      "opts": [
        "Tại vị trí thấp nhất O",
        "Tại vị trí biên A",
        "Tại vị trí biên B",
        "Tại trung điểm cung AO"
      ],
      "ans": 0,
      "exp": "Tại vị trí thấp nhất O, thế năng bằng 0 nên toàn bộ cơ năng chuyển thành động năng cực đại.",
      "svg": "phy_energy_conv"
    },
    {
      "id": "b03_mc11",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "TH",
      "q": "Một vật được thả rơi từ độ cao $h$ (bỏ qua sức cản không khí). Khi vật rơi được đúng <strong>một nửa độ cao</strong> ($h/2$) thì mối quan hệ giữa động năng và thế năng của vật là gì?",
      "opts": [
        "$W_đ = 2W_t$",
        "$W_đ = W_t$",
        "$W_đ = 4W_t$",
        "$W_t = 2W_đ$"
      ],
      "ans": 1,
      "exp": "Tại độ cao $h/2$, thế năng còn lại bằng một nửa cơ năng ban đầu $\\Rightarrow$ nửa còn lại đã chuyển thành động năng nên $W_đ = W_t$."
    },
    {
      "id": "b03_mc12",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong thiết kế đường ray <strong>tàu lượn siêu tốc</strong> (không dùng động cơ đẩy dọc đường sau khi lên đỉnh), đỉnh dốc đầu tiên luôn phải là đỉnh cao nhất?",
      "opts": [
        "Vì lý do thẩm mĩ không liên quan đến năng lượng",
        "Để hành khách dễ quan sát toàn bộ công viên",
        "Để giảm tốc độ của tàu xuống mức thấp nhất",
        "Tích trữ thế năng cực đại để vượt các đỉnh sau"
      ],
      "ans": 3,
      "exp": "Cơ năng ban đầu tại đỉnh 1 phải lớn hơn thế năng tại các đỉnh sau cộng với phần cơ năng hao phí thành nhiệt do ma sát."
    },
    {
      "id": "b03_mc13",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "TH",
      "q": "Một con chim khối lượng $m = 0,4\\text{ kg}$ đang bay ở độ cao $15\\text{ m}$ với tốc độ $10\\text{ m/s}$. Cơ năng của con chim so với mặt đất bằng bao nhiêu?",
      "opts": [
        "$60\\text{ J}$",
        "$20\\text{ J}$",
        "$100\\text{ J}$",
        "$80\\text{ J}$"
      ],
      "ans": 3,
      "exp": "$W_đ = 0,5\\cdot 0,4\\cdot 10^2 = 20\\text{ J}$; $W_t = 10\\cdot 0,4\\cdot 15 = 60\\text{ J} \\Rightarrow W_C = 20 + 60 = 80\\text{ J}$."
    },
    {
      "id": "b03_mc14",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "VD",
      "q": "Thả rơi tự do một hòn sỏi từ độ cao $h = 20\\text{ m}$ so với mặt đất (bỏ qua sức cản không khí, lấy $P = 10m$). Tốc độ của hòn sỏi ngay trước khi chạm đất là bao nhiêu?",
      "opts": [
        "$10\\text{ m/s}$",
        "$20\\text{ m/s}$",
        "$14,1\\text{ m/s}$",
        "$40\\text{ m/s}$"
      ],
      "ans": 1,
      "exp": "Bảo toàn cơ năng: $\\frac{1}{2}mv^2 = 10mh \\Rightarrow v = \\sqrt{20h} = \\sqrt{20 \\cdot 20} = 20\\text{ m/s}$."
    },
    {
      "id": "b03_mc15",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "VD",
      "q": "Ném một quả bóng thẳng đứng từ mặt đất lên cao với tốc độ ban đầu $v_0 = 10\\text{ m/s}$ (bỏ qua lực cản, lấy $P = 10m$). Độ cao cực đại mà quả bóng đạt tới là bao nhiêu?",
      "opts": [
        "$20\\text{ m}$",
        "$5\\text{ m}$",
        "$10\\text{ m}$",
        "$2,5\\text{ m}$"
      ],
      "ans": 1,
      "exp": "Tại đỉnh cao nhất $v = 0$: $10mh_{\\max} = \\frac{1}{2}mv_0^2 \\Rightarrow h_{\\max} = \\frac{v_0^2}{20} = \\frac{100}{20} = 5\\text{ m}$."
    },
    {
      "id": "b03_mc16",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "VD",
      "q": "Một vật nặng $m = 2\\text{ kg}$ trượt không vận tốc đầu từ đỉnh dốc cao $h = 5\\text{ m}$ xuống chân dốc thì đạt tốc độ $v = 8\\text{ m/s}$. Phần cơ năng đã chuyển hóa thành nhiệt năng do ma sát bằng bao nhiêu?",
      "opts": [
        "$64\\text{ J}$",
        "$36\\text{ J}$",
        "$16\\text{ J}$",
        "$100\\text{ J}$"
      ],
      "ans": 1,
      "exp": "$W_{C1} = 10\\cdot 2\\cdot 5 = 100\\text{ J}$; $W_{C2} = 0,5\\cdot 2\\cdot 8^2 = 64\\text{ J}$. Phần chuyển thành nhiệt: $Q = 100 - 64 = 36\\text{ J}$."
    },
    {
      "id": "b03_mc17",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi một vận động viên trượt ván lao từ đỉnh máng dốc xuống đáy máng, dạng năng lượng nào đang chuyển hóa chủ yếu sang dạng nào?",
      "opts": [
        "Điện năng chuyển hóa thành quang năng",
        "Động năng chuyển hóa thành thế năng",
        "Thế năng trọng trường chuyển hóa thành động năng",
        "Hóa năng chuyển hóa thành nhiệt năng"
      ],
      "ans": 2,
      "exp": "Đi xuống dốc làm độ cao $h$ giảm ($W_t$ giảm) và tốc độ $v$ tăng ($W_đ$ tăng)."
    },
    {
      "id": "b03_mc18",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong dao động của con lắc đơn (bỏ qua mọi lực cản), tại hai vị trí biên cao nhất A và B, đại lượng nào đạt giá trị <strong>lớn nhất</strong>?",
      "opts": [
        "Thế năng trọng trường $W_t$",
        "Lực ma sát",
        "Động năng $W_đ$",
        "Tốc độ $v$"
      ],
      "ans": 0,
      "exp": "Tại hai vị trí biên, vật ở độ cao cực đại nên $W_t$ lớn nhất, còn $v = 0 \\Rightarrow W_đ = 0$."
    },
    {
      "id": "b03_mc19",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "TH",
      "q": "Một vận động viên nhảy cầu bật lên khỏi ván nhún rồi rơi xuống mặt nước. Nếu bỏ qua sức cản không khí, cơ năng của vận động viên ở đỉnh cao nhất có đặc điểm nào?",
      "opts": [
        "Bằng không vì vận động viên tạm dừng lại ở đỉnh",
        "Bằng thế năng cực đại và bằng cơ năng lúc rời ván",
        "Nhỏ hơn một nửa so với cơ năng lúc chạm mặt nước",
        "Chỉ gồm động năng cực đại còn thế năng bằng không"
      ],
      "ans": 1,
      "exp": "Khi bỏ qua lực cản, cơ năng bảo toàn; tại đỉnh cao nhất $v = 0$ nên toàn bộ cơ năng là thế năng trọng trường cực đại."
    },
    {
      "id": "b03_mc20",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "TH",
      "q": "Một con lắc đang dao động trong không khí cuối cùng sẽ dừng hẳn lại tại vị trí cân bằng thấp nhất vì lí do nào?",
      "opts": [
        "Cơ năng chuyển dần thành nhiệt năng do lực cản",
        "Khối lượng quả nặng giảm về $0$",
        "Trọng lực biến mất sau vài chu kì",
        "Cơ năng tự tiêu biến không chuyển sang dạng nào"
      ],
      "ans": 0,
      "exp": "Năng lượng không tự mất đi mà chuyển dần từ cơ năng sang nhiệt năng do ma sát và lực cản không khí."
    },
    {
      "id": "b03_mc21",
      "lessonId": "b03",
      "type": "mc",
      "lvl": "VD",
      "q": "Thả rơi tự do một vật khối lượng $0,5\\text{ kg}$ từ độ cao $15\\text{ m}$ (bỏ qua sức cản không khí, $P = 10m$). Khi vật rơi xuống đến độ cao $5\\text{ m}$ so với mặt đất thì động năng của vật bằng bao nhiêu?",
      "opts": [
        "$25\\text{ J}$",
        "$50\\text{ J}$",
        "$75\\text{ J}$",
        "$100\\text{ J}$"
      ],
      "ans": 1,
      "exp": "$W_C = 10\\cdot 0,5\\cdot 15 = 75\\text{ J}$; tại $h=5\\text{ m}$ có $W_t = 25\\text{ J} \\Rightarrow W_đ = 75 - 25 = 50\\text{ J}$."
    },
    {
      "id": "b03_tf01",
      "lessonId": "b03",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát chuyển động của con lắc đơn từ biên A (độ cao $h_{\\max}$) qua O (mốc thế năng) tới biên B trong điều kiện <strong>bỏ qua ma sát và lực cản</strong>:",
      "stmts": [
        {
          "t": "Cơ năng của con lắc có giá trị không đổi tại mọi điểm trên quỹ đạo.",
          "a": true
        },
        {
          "t": "Khi đi từ A về O, thế năng chuyển hóa hoàn toàn dần sang động năng.",
          "a": true
        },
        {
          "t": "Độ cao cực đại tại B luôn thấp hơn độ cao cực đại tại A dù bỏ qua mọi lực cản.",
          "a": false
        },
        {
          "t": "Khi đi từ O lên B, tốc độ giảm dần nên động năng chuyển hóa thành thế năng.",
          "a": true
        }
      ],
      "exp": "Khi bỏ qua mọi lực cản và ma sát, cơ năng bảo toàn nên con lắc lên tới độ cao tại B đúng bằng tại A.",
      "svg": "phy_energy_conv"
    },
    {
      "id": "b03_tf02",
      "lessonId": "b03",
      "type": "tf",
      "lvl": "TH",
      "q": "Một vật khối lượng $m = 1\\text{ kg}$ được thả rơi tự do không vận tốc đầu từ độ cao $h = 45\\text{ m}$ so với mặt đất (bỏ qua sức cản không khí, lấy $P = 10m$):",
      "stmts": [
        {
          "t": "Ngay trước khi chạm đất, tốc độ của vật đạt $30\\text{ m/s}$.",
          "a": true
        },
        {
          "t": "Cơ năng ban đầu của vật bằng $450\\text{ J}$.",
          "a": true
        },
        {
          "t": "Tại độ cao $20\\text{ m}$, thế năng của vật là $200\\text{ J}$ và động năng là $250\\text{ J}$.",
          "a": true
        },
        {
          "t": "Nếu thay vật bằng hòn đá nặng $5\\text{ kg}$ thả cùng độ cao $45\\text{ m}$ (bỏ qua sức cản) thì tốc độ chạm đất sẽ lớn gấp 5 lần.",
          "a": false
        }
      ],
      "exp": "$W_C = 10\\cdot 1\\cdot 45 = 450\\text{ J}$; $v = \\sqrt{20h} = \\sqrt{900} = 30\\text{ m/s}$ (không phụ thuộc khối lượng $m$)."
    },
    {
      "id": "b03_tf03",
      "lessonId": "b03",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét một xe đồ chơi khối lượng $0,5\\text{ kg}$ trượt từ đỉnh máng nghiêng cao $2\\text{ m}$ xuống chân máng có ma sát:",
      "stmts": [
        {
          "t": "Do có ma sát, động năng của xe ở chân máng sẽ nhỏ hơn $10\\text{ J}$.",
          "a": true
        },
        {
          "t": "Toàn bộ cơ năng bị mất đi thực chất đã chuyển hóa thành nhiệt năng làm nóng máng và bánh xe.",
          "a": true
        },
        {
          "t": "Thế năng ban đầu tại đỉnh máng so với chân máng là $10\\text{ J}$.",
          "a": true
        },
        {
          "t": "Năng lượng toàn phần của hệ (cơ năng + nhiệt năng) vẫn tăng lên liên tục.",
          "a": false
        }
      ],
      "exp": "Năng lượng toàn phần được bảo toàn: cơ năng giảm bao nhiêu thì nhiệt năng tăng bấy nhiêu."
    },
    {
      "id": "b03_tf04",
      "lessonId": "b03",
      "type": "tf",
      "lvl": "VD",
      "q": "Một quả bóng khối lượng $0,5\\text{ kg}$ được ném thẳng đứng lên cao từ mặt đất với tốc độ $v_0 = 12\\text{ m/s}$ (bỏ qua sức cản không khí, $P = 10m$):",
      "stmts": [
        {
          "t": "Độ cao cực đại quả bóng đạt được là $7,2\\text{ m}$.",
          "a": true
        },
        {
          "t": "Khi lên tới độ cao cực đại, cơ năng của quả bóng bằng $0\\text{ J}$.",
          "a": false
        },
        {
          "t": "Cơ năng của quả bóng bằng $36\\text{ J}$.",
          "a": true
        },
        {
          "t": "Tại độ cao $3,6\\text{ m}$, động năng của quả bóng đúng bằng thế năng của nó ($18\\text{ J}$).",
          "a": true
        }
      ],
      "exp": "$W_C = 0,5\\cdot 0,5\\cdot 12^2 = 36\\text{ J}$; $h_{\\max} = 36 / (10\\cdot 0,5) = 7,2\\text{ m}$. Tại độ cao cực đại $W_đ = 0$ nhưng $W_t = 36\\text{ J} \\Rightarrow W_C = 36\\text{ J}$."
    },
    {
      "id": "b03_sa01",
      "lessonId": "b03",
      "type": "sa",
      "lvl": "NB",
      "q": "Một vật có động năng $45\\text{ J}$ và thế năng trọng trường $85\\text{ J}$. Tính cơ năng của vật (theo J).",
      "ans": "130",
      "exp": "$W_C = W_đ + W_t = 45 + 85 = 130\\text{ J}$.",
      "unit": "J"
    },
    {
      "id": "b03_sa02",
      "lessonId": "b03",
      "type": "sa",
      "lvl": "TH",
      "q": "Một quả bóng khối lượng $0,5\\text{ kg}$ đang bay ở độ cao $4\\text{ m}$ với tốc độ $6\\text{ m/s}$ (lấy $P = 10m$). Tính cơ năng của quả bóng so với mặt đất (theo J).",
      "ans": "29",
      "exp": "$W_đ = 0,5\\cdot 0,5\\cdot 6^2 = 9\\text{ J}$; $W_t = 10\\cdot 0,5\\cdot 4 = 20\\text{ J} \\Rightarrow W_C = 29\\text{ J}$.",
      "unit": "J"
    },
    {
      "id": "b03_sa03",
      "lessonId": "b03",
      "type": "sa",
      "lvl": "TH",
      "q": "Thả rơi tự do một vật từ độ cao $h = 5\\text{ m}$ (bỏ qua sức cản không khí, $P = 10m$). Tính tốc độ của vật khi vừa chạm đất (theo m/s).",
      "ans": "10",
      "exp": "$v = \\sqrt{20h} = \\sqrt{20 \\cdot 5} = 10\\text{ m/s}$.",
      "unit": "m/s"
    },
    {
      "id": "b03_sa04",
      "lessonId": "b03",
      "type": "sa",
      "lvl": "VD",
      "q": "Ném thẳng đứng một hòn bi từ mặt đất lên cao với tốc độ $v_0 = 14\\text{ m/s}$ (bỏ qua sức cản không khí, $P = 10m$). Tính độ cao cực đại hòn bi đạt được (theo mét).",
      "ans": "9,8",
      "exp": "$h_{\\max} = \\frac{v_0^2}{20} = \\frac{196}{20} = 9,8\\text{ m}$.",
      "unit": "m"
    },
    {
      "id": "b03_sa05",
      "lessonId": "b03",
      "type": "sa",
      "lvl": "VD",
      "q": "Một vật khối lượng $m = 3\\text{ kg}$ trượt không vận tốc đầu từ đỉnh dốc cao $4\\text{ m}$. Đến chân dốc, động năng của vật đo được là $95\\text{ J}$. Tính phần cơ năng đã chuyển hóa thành nhiệt năng (theo J).",
      "ans": "25",
      "exp": "$W_t = 10\\cdot 3\\cdot 4 = 120\\text{ J}$. Nhiệt năng hao phí $Q = 120 - 95 = 25\\text{ J}$.",
      "unit": "J"
    },
    {
      "id": "b03_sa06",
      "lessonId": "b03",
      "type": "sa",
      "lvl": "VD",
      "q": "Thả rơi một vật từ độ cao $h = 12\\text{ m}$ (bỏ qua lực cản). Ở độ cao bao nhiêu mét thì động năng của vật lớn gấp $3$ lần thế năng trọng trường của nó?",
      "ans": "3",
      "exp": "Khi $W_đ = 3W_t$ thì $W_C = W_đ + W_t = 4W_t \\Rightarrow W_t = \\frac{1}{4}W_C \\Rightarrow h' = \\frac{h}{4} = \\frac{12}{4} = 3\\text{ m}$.",
      "unit": "m"
    },
    {
      "id": "b03_es01",
      "lessonId": "b03",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân tích sự chuyển hóa giữa động năng và thế năng của một quả bóng bàn được thả rơi từ độ cao $1,5\\text{ m}$ xuống mặt bàn rồi nảy lên. Giải thích vì sao quả bóng không nảy lên tới đúng độ cao $1,5\\text{ m}$ ban đầu.",
      "rubric": [
        {
          "step": "Khi rơi xuống: độ cao giảm, tốc độ tăng $\\Rightarrow$ thế năng chuyển hóa thành động năng.",
          "pts": 0.3
        },
        {
          "step": "Khi nảy lên: tốc độ giảm, độ cao tăng $\\Rightarrow$ động năng chuyển hóa ngược thành thế năng.",
          "pts": 0.3
        },
        {
          "step": "Không nảy tới $1,5\\text{ m}$ vì có lực cản không khí và biến dạng khi va chạm làm một phần cơ năng hao phí chuyển thành nhiệt năng và âm thanh.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b03_es02",
      "lessonId": "b03",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Một vật khối lượng $m = 2\\text{ kg}$ được thả rơi không vận tốc đầu từ độ cao $h = 20\\text{ m}$ so với mặt đất (bỏ qua sức cản không khí, lấy $P = 10m$).<br/>a) Tính cơ năng của vật.<br/>b) Tính động năng và tốc độ của vật khi nó rơi đến độ cao $h_1 = 7,2\\text{ m}$.",
      "rubric": [
        {
          "step": "a) Tại vị trí thả rơi $v = 0 \\Rightarrow W_C = W_t = 10mh = 10 \\cdot 2 \\cdot 20 = 400\\text{ J}$.",
          "pts": 0.35
        },
        {
          "step": "b) Tại $h_1 = 7,2\\text{ m}$: $W_{t1} = 10\\cdot 2\\cdot 7,2 = 144\\text{ J} \\Rightarrow W_{đ1} = W_C - W_{t1} = 400 - 144 = 256\\text{ J}$.",
          "pts": 0.35
        },
        {
          "step": "Tốc độ $v_1 = \\sqrt{\\frac{2W_{đ1}}{m}} = \\sqrt{\\frac{2\\cdot 256}{2}} = \\sqrt{256} = 16\\text{ m/s}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b03_es03",
      "lessonId": "b03",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trong một khu vui chơi, tàu lượn siêu tốc khối lượng $500\\text{ kg}$ bắt đầu trượt không vận tốc đầu từ đỉnh dốc A cao $30\\text{ m}$ xuống chân dốc B (độ cao $0\\text{ m}$). Biết có $10\\%$ cơ năng ban đầu bị chuyển hóa thành nhiệt năng do ma sát. Tính tốc độ của tàu tại chân dốc B.",
      "rubric": [
        {
          "step": "Tính cơ năng ban đầu tại A: $W_{CA} = 10mh = 10 \\cdot 500 \\cdot 30 = 150\\,000\\text{ J}$.",
          "pts": 0.3
        },
        {
          "step": "Động năng còn lại tại chân dốc B (90% cơ năng): $W_{đB} = 0,9 \\cdot 150\\,000 = 135\\,000\\text{ J}$.",
          "pts": 0.35
        },
        {
          "step": "Tính tốc độ tại B: $v_B = \\sqrt{\\frac{2W_{đB}}{m}} = \\sqrt{\\frac{270\\,000}{500}} = \\sqrt{540} \\approx 23,24\\text{ m/s}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b03_es04",
      "lessonId": "b03",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Chứng minh rằng khi một vật được thả rơi tự do từ độ cao $h$ (bỏ qua sức cản không khí, lấy $P = 10m$), tốc độ chạm đất của vật chỉ phụ thuộc vào độ cao $h$ mà không phụ thuộc vào khối lượng $m$ của vật.",
      "rubric": [
        {
          "step": "Cơ năng tại vị trí thả rơi ($v = 0$): $W_{C1} = W_t = Ph = 10mh$.",
          "pts": 0.3
        },
        {
          "step": "Cơ năng ngay trước khi chạm đất ($h = 0$): $W_{C2} = W_đ = \\frac{1}{2}mv^2$.",
          "pts": 0.3
        },
        {
          "step": "Áp dụng định luật bảo toàn cơ năng ($W_{C1} = W_{C2}$): $\\frac{1}{2}mv^2 = 10mh \\Rightarrow v = \\sqrt{20h}$ (khối lượng $m$ triệt tiêu hai vế nên $v$ không phụ thuộc $m$).",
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
