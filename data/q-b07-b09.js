/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 1 (Gói 5.3): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 7, Bài 8, Bài 9)
 * Đường dẫn: data/q-b07-b09.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b07": [
    {
      "id": "b07_mc01",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Lăng kính quang học thường được cấu tạo từ vật liệu nào và có tiết diện thẳng phổ biến là hình gì?",
      "opts": [
        "Khối gỗ rỗng hình hộp chữ nhật",
        "Khối trong suốt đồng chất, tiết diện tam giác",
        "Khối kim loại mờ đục hình trụ tròn",
        "Tấm gương phẳng mạ bạc hai mặt"
      ],
      "ans": 1,
      "exp": "Lăng kính là khối chất trong suốt, đồng chất (thủy tinh, nhựa...), thường có dạng lăng trụ tam giác."
    },
    {
      "id": "b07_mc02",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi chiếu một tia sáng đơn sắc từ không khí qua một lăng kính thủy tinh đặt trong không khí, tia ló luôn bị lệch về phía nào của lăng kính?",
      "opts": [
        "Lệch về phía đỉnh (cạnh) của lăng kính",
        "Truyền thẳng không bao giờ bị lệch",
        "Quay ngược lại nguồn sáng theo đúng đường cũ",
        "Lệch về phía đáy của lăng kính"
      ],
      "ans": 3,
      "exp": "Vì chiết suất lăng kính lớn hơn không khí ($n > 1$), sau hai lần khúc xạ tia ló luôn lệch về phía đáy lăng kính."
    },
    {
      "id": "b07_mc03",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Hiện tượng chùm ánh sáng trắng hẹp đi qua lăng kính bị tách thành dải nhiều màu biến thiên liên tục từ đỏ đến tím gọi là hiện tượng gì?",
      "opts": [
        "Hiện tượng phản xạ toàn phần",
        "Hiện tượng phát quang",
        "Hiện tượng tán sắc ánh sáng",
        "Hiện tượng giao thoa ánh sáng"
      ],
      "ans": 2,
      "exp": "Sự phân tách chùm ánh sáng trắng thành các ánh sáng màu khác nhau khi qua lăng kính gọi là tán sắc ánh sáng.",
      "svg": "phy_prism"
    },
    {
      "id": "b07_mc04",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Thứ tự 7 màu chính trong dải quang phổ của ánh sáng trắng từ phía <strong>lệch ít nhất đến lệch nhiều nhất</strong> qua lăng kính là gì?",
      "opts": [
        "Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím",
        "Lục – Lam – Chàm – Tím – Đỏ – Cam – Vàng",
        "Tím – Chàm – Lam – Lục – Vàng – Cam – Đỏ",
        "Đỏ – Vàng – Cam – Lam – Lục – Tím – Chàm"
      ],
      "ans": 0,
      "exp": "Tia đỏ lệch ít nhất, tia tím lệch nhiều nhất về phía đáy: Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím.",
      "svg": "phy_prism"
    },
    {
      "id": "b07_mc05",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Ánh sáng <strong>đơn sắc</strong> là ánh sáng có đặc điểm nào sau đây khi đi qua lăng kính?",
      "opts": [
        "Có một màu nhất định, không bị tán sắc",
        "Bị tách thành 7 màu cầu vồng",
        "Không bị khúc xạ khi qua lăng kính",
        "Luôn bị lăng kính hấp thụ hoàn toàn"
      ],
      "ans": 0,
      "exp": "Ánh sáng đơn sắc vẫn bị khúc xạ (lệch về phía đáy) nhưng không bị tách thành các màu khác."
    },
    {
      "id": "b07_mc06",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong dải màu thu được khi chiếu ánh sáng trắng qua lăng kính, tia sáng màu nào bị lệch <strong>nhiều nhất</strong> về phía đáy?",
      "opts": [
        "Tia màu vàng",
        "Tia màu lục",
        "Tia màu đỏ",
        "Tia màu tím"
      ],
      "ans": 3,
      "exp": "Chiết suất của lăng kính lớn nhất đối với ánh sáng tím ($n_{\\text{tím}} > \\dots > n_{\\text{đỏ}}$) nên tia tím lệch nhiều nhất."
    },
    {
      "id": "b07_mc07",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Dưới ánh sáng trắng, ta nhìn thấy một bông hoa có <strong>màu đỏ</strong> là vì:",
      "opts": [
        "Cánh hoa tự phát ra ánh sáng đỏ trong bóng tối",
        "Cánh hoa phản xạ đều tất cả 7 màu cầu vồng",
        "Cánh hoa hấp thụ ánh sáng màu đỏ và phản xạ các màu khác",
        "Phản xạ tốt ánh sáng đỏ, hấp thụ các màu khác"
      ],
      "ans": 3,
      "exp": "Vật có màu nào là do phản xạ tốt ánh sáng màu đó tới mắt và hấp thụ các ánh sáng màu khác."
    },
    {
      "id": "b07_mc08",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Vật có <strong>màu đen</strong> dưới ánh sáng trắng là do đặc tính quang học nào của bề mặt vật?",
      "opts": [
        "Phản xạ mạnh tất cả các ánh sáng màu chiếu tới nó",
        "Chỉ phản xạ ánh sáng màu tím",
        "Cho toàn bộ ánh sáng trắng đi xuyên qua",
        "Hấp thụ hầu hết tất cả các ánh sáng màu chiếu tới nó"
      ],
      "ans": 3,
      "exp": "Vật màu đen hấp thụ gần như toàn bộ ánh sáng màu chiếu vào nó, hầu như không phản xạ ánh sáng tới mắt."
    },
    {
      "id": "b07_mc09",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "TH",
      "q": "Nguyên nhân vật lí sâu xa gây ra hiện tượng tán sắc ánh sáng trắng qua lăng kính là gì?",
      "opts": [
        "Lăng kính tự nhuộm màu cho ánh sáng trắng đi qua nó",
        "Không khí xung quanh lăng kính có 7 lớp màu khác nhau",
        "Ánh sáng trắng gồm nhiều màu có chiết suất khác nhau",
        "Lăng kính làm thay đổi tần số của ánh sáng trắng"
      ],
      "ans": 2,
      "exp": "Chiết suất thủy tinh biến thiên theo màu sắc ($n_{\\text{đỏ}} < \\dots < n_{\\text{tím}}$) nên mỗi thành phần màu trong ánh sáng trắng bị lệch một góc khác nhau."
    },
    {
      "id": "b07_mc10",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "TH",
      "q": "Chiếu một chùm sáng <strong>màu đỏ</strong> đơn sắc vào một chiếc lá cây màu <strong>lục</strong> trong phòng tối. Mắt ta nhìn thấy chiếc lá có màu gì?",
      "opts": [
        "Màu đỏ",
        "Màu đen",
        "Màu lục",
        "Màu vàng"
      ],
      "ans": 1,
      "exp": "Lá màu lục chỉ phản xạ ánh sáng lục và hấp thụ các màu khác; khi chiếu ánh sáng đỏ, lá hấp thụ hết ánh sáng đỏ nên không có ánh sáng phản xạ vào mắt → thấy màu đen."
    },
    {
      "id": "b07_mc11",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "TH",
      "q": "Chiếu ánh sáng trắng qua một tấm kính lọc màu <strong>lam</strong> rồi cho chùm sáng ló ra đi qua lăng kính. Trên màn chắn sau lăng kính ta thu được gì?",
      "opts": [
        "Vệt sáng màu lam bị lệch về phía đáy lăng kính",
        "Không có ánh sáng nào trên màn",
        "Dải sáng 7 màu từ đỏ đến tím",
        "Vệt sáng trắng truyền thẳng"
      ],
      "ans": 0,
      "exp": "Tấm kính lọc màu lam chủ yếu cho ánh sáng màu lam đi qua; ánh sáng lam qua lăng kính bị lệch về phía đáy nhưng không tách thành 7 màu."
    },
    {
      "id": "b07_mc12",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "TH",
      "q": "Một tờ giấy <strong>màu trắng</strong> đặt trong phòng tối, nếu chiếu lên đó ánh sáng đơn sắc màu <strong>vàng</strong> thì mắt ta nhìn thấy tờ giấy có màu gì?",
      "opts": [
        "Màu trắng",
        "Màu đen",
        "Màu đỏ",
        "Màu vàng"
      ],
      "ans": 3,
      "exp": "Vật màu trắng có khả năng phản xạ tốt mọi ánh sáng màu chiếu tới nó, nên chiếu ánh sáng vàng sẽ phản xạ ánh sáng vàng → thấy màu vàng."
    },
    {
      "id": "b07_mc13",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "TH",
      "q": "Mùa hè nắng gắt, người ta thường thích mặc áo quần màu <strong>sáng (trắng)</strong> hơn màu <strong>đen</strong> vì lí do nào?",
      "opts": [
        "Áo trắng phản xạ nhiều ánh sáng, hấp thụ ít nhiệt hơn",
        "Áo màu trắng nặng hơn áo màu đen",
        "Áo màu đen phản xạ mạnh ánh sáng Mặt Trời gây nóng",
        "Áo màu trắng hấp thụ toàn bộ ánh sáng giúp làm mát cơ thể"
      ],
      "ans": 0,
      "exp": "Bề mặt màu trắng phản xạ hầu hết bức xạ ánh sáng, còn màu đen hấp thụ mạnh bức xạ chuyển thành nhiệt năng làm cơ thể nóng nhanh."
    },
    {
      "id": "b07_mc14",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "VD",
      "q": "Một chiếc xe ô tô sơn màu <strong>đỏ</strong> chạy ban đêm dưới ánh đèn cao áp phát ra ánh sáng đơn sắc màu <strong>vàng</strong>. Người đứng bên đường nhìn thấy thân xe có màu gần với màu nào nhất?",
      "opts": [
        "Màu trắng sáng",
        "Màu lục",
        "Màu đen (rất tối)",
        "Màu đỏ tươi rực rỡ"
      ],
      "ans": 2,
      "exp": "Sơn màu đỏ chỉ phản xạ tốt ánh sáng đỏ và hấp thụ ánh sáng vàng, nên dưới đèn đơn sắc vàng thân xe hầu như không phản xạ ánh sáng → trông rất tối/đen."
    },
    {
      "id": "b07_mc15",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "VD",
      "q": "Trên một tờ bìa trắng có viết chữ bằng mực <strong>đỏ</strong>. Nếu đặt tờ bìa trong phòng tối và chiếu vào đó ánh sáng đơn sắc màu <strong>đỏ</strong> thì hiện tượng gì xảy ra?",
      "opts": [
        "Cả nền bìa và chữ đều biến thành màu đen",
        "Chữ hiện màu xanh trên nền trắng",
        "Chữ hiện màu đen nổi bật trên nền đỏ",
        "Khó đọc vì nền trắng và chữ đỏ đều phản xạ ánh sáng đỏ"
      ],
      "ans": 3,
      "exp": "Nền trắng phản xạ ánh sáng đỏ (thành màu đỏ) và mực đỏ cũng phản xạ ánh sáng đỏ nên chữ bị hòa lẫn vào nền."
    },
    {
      "id": "b07_mc16",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "VD",
      "q": "Chiếu đồng thời một tia đỏ và một tia tím song song nhau vào cùng một mặt bên của lăng kính thủy tinh. Biết góc lệch của tia đỏ là $32^\\circ$ và của tia tím là $35,5^\\circ$. Góc tạo bởi hai tia ló đỏ và tím sau khi ra khỏi lăng kính bằng bao nhiêu?",
      "opts": [
        "$67,5^\\circ$",
        "$3,5^\\circ$",
        "$32^\\circ$",
        "$1,75^\\circ$"
      ],
      "ans": 1,
      "exp": "Hai tia tới song song nên góc giữa hai tia ló bằng hiệu hai góc lệch: $\\Delta D = D_{\\text{tím}} - D_{\\text{đỏ}} = 35,5^\\circ - 32^\\circ = 3,5^\\circ$."
    },
    {
      "id": "b07_mc17",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguồn sáng nào sau đây phát ra <strong>ánh sáng trắng</strong>?",
      "opts": [
        "Đèn LED đơn sắc màu lam",
        "Đèn laser bút chỉ bảng màu đỏ",
        "Mặt Trời và bóng đèn LED trắng",
        "Đèn laser màu xanh lục"
      ],
      "ans": 2,
      "exp": "Ánh sáng Mặt Trời và bóng đèn sợi đốt/LED trắng là ánh sáng trắng (hỗn hợp nhiều màu)."
    },
    {
      "id": "b07_mc18",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong thí nghiệm tạo cầu vồng nhân tạo bằng vòi phun nước mịn ngược hướng nắng Mặt Trời, các hạt nước nhỏ đóng vai trò giống dụng cụ quang học nào?",
      "opts": [
        "Tấm kính lọc chỉ cho ánh sáng màu đỏ đi qua",
        "Tấm gương phẳng phản xạ toàn bộ ánh sáng trắng",
        "Thấu kính phân kì làm ánh sáng hội tụ một điểm",
        "Hàng nghìn lăng kính nhỏ làm tán sắc ánh sáng"
      ],
      "ans": 3,
      "exp": "Các giọt nước li ti khúc xạ, phản xạ bên trong và tán sắc ánh sáng Mặt Trời thành dải 7 màu tương tự lăng kính."
    },
    {
      "id": "b07_mc19",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "TH",
      "q": "Một tấm bảng màu <strong>đen</strong> đặt dưới ánh sáng trắng rồi đặt dưới ánh sáng đơn sắc màu vàng. Trong cả hai trường hợp, mắt ta nhìn thấy tấm bảng có màu gì?",
      "opts": [
        "Vàng rồi trắng",
        "Đều có màu đen",
        "Đen rồi vàng",
        "Trắng rồi vàng"
      ],
      "ans": 1,
      "exp": "Vật màu đen hấp thụ hầu hết mọi ánh sáng màu chiếu tới nó nên dưới ánh sáng nào cũng thấy màu đen."
    },
    {
      "id": "b07_mc20",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "TH",
      "q": "Chiếu một chùm sáng trắng đi qua <strong>tấm lọc màu đỏ</strong> rồi chiếu tiếp qua <strong>tấm lọc màu lục</strong>. Phía sau tấm lọc màu lục ta quan sát được gì?",
      "opts": [
        "Chùm sáng màu trắng",
        "Hầu như tối đen",
        "Chùm sáng màu vàng tươi",
        "Chùm sáng màu đỏ rực"
      ],
      "ans": 1,
      "exp": "Tấm lọc đỏ chỉ cho ánh sáng đỏ đi qua; tấm lọc lục hấp thụ ánh sáng đỏ nên hầu như không có ánh sáng lọt qua."
    },
    {
      "id": "b07_mc21",
      "lessonId": "b07",
      "type": "mc",
      "lvl": "VD",
      "q": "Một học sinh mặc áo phông trắng in dòng chữ màu <strong>lam</strong> đứng trong phòng tối chỉ bật đèn đơn sắc màu <strong>đỏ</strong>. Người khác nhìn vào áo sẽ thấy màu nền áo và màu chữ lần lượt là:",
      "opts": [
        "Cả áo và chữ đều màu đỏ",
        "Nền áo màu đen, dòng chữ màu đỏ",
        "Nền áo màu trắng, dòng chữ màu lam",
        "Nền áo màu đỏ, dòng chữ màu đen"
      ],
      "ans": 3,
      "exp": "Nền trắng phản xạ ánh sáng đỏ (thấy đỏ); mực chữ lam hấp thụ ánh sáng đỏ (thấy đen)."
    },
    {
      "id": "b07_tf01",
      "lessonId": "b07",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình ảnh tán sắc ánh sáng trắng qua lăng kính thủy tinh:",
      "stmts": [
        {
          "t": "Giữa các màu Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím có ranh giới chuyển màu liên tục.",
          "a": true
        },
        {
          "t": "Trong dải màu thu được trên màn, tia đỏ nằm gần đỉnh lăng kính hơn (lệch ít nhất) và tia tím nằm gần đáy hơn (lệch nhiều nhất).",
          "a": true
        },
        {
          "t": "Tia sáng trắng khi đi qua lăng kính bị lệch về phía đỉnh của lăng kính.",
          "a": false
        },
        {
          "t": "Ánh sáng trắng là hỗn hợp của nhiều ánh sáng màu khác nhau.",
          "a": true
        }
      ],
      "exp": "Tia sáng qua lăng kính đặt trong không khí luôn bị lệch về phía ĐÁY lăng kính.",
      "svg": "phy_prism"
    },
    {
      "id": "b07_tf02",
      "lessonId": "b07",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét tính chất của ánh sáng đơn sắc và chiết suất của thủy tinh đối với các ánh sáng màu:",
      "stmts": [
        {
          "t": "Khi chiếu tia laser đỏ qua lăng kính, tia ló vẫn có màu đỏ và bị lệch về phía đáy.",
          "a": true
        },
        {
          "t": "Ánh sáng phát ra từ bút chiếu laser màu đỏ là ánh sáng gần như đơn sắc.",
          "a": true
        },
        {
          "t": "Tốc độ truyền của ánh sáng đỏ trong thủy tinh lớn hơn tốc độ của ánh sáng tím trong thủy tinh.",
          "a": true
        },
        {
          "t": "Chiết suất của thủy tinh đối với ánh sáng đỏ lớn hơn đối với ánh sáng tím.",
          "a": false
        }
      ],
      "exp": "Trong thủy tinh $n_{\\text{đỏ}} < n_{\\text{tím}}$, mà $v = c/n$ nên $v_{\\text{đỏ}} > v_{\\text{tím}}$."
    },
    {
      "id": "b07_tf03",
      "lessonId": "b07",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét màu sắc của một tấm vải màu <strong>lam</strong> và một tấm vải màu <strong>trắng</strong> khi chiếu các nguồn sáng khác nhau trong phòng tối:",
      "stmts": [
        {
          "t": "Dưới ánh sáng trắng, tấm vải lam phản xạ ánh sáng lam và hấp thụ các ánh sáng màu khác.",
          "a": true
        },
        {
          "t": "Dưới ánh sáng đơn sắc đỏ, tấm vải lam trông có màu đen.",
          "a": true
        },
        {
          "t": "Dưới ánh sáng đơn sắc đỏ, tấm vải trắng trông có màu đỏ.",
          "a": true
        },
        {
          "t": "Dưới ánh sáng đơn sắc lam, tấm vải lam trông có màu đen.",
          "a": false
        }
      ],
      "exp": "Chiếu ánh sáng lam vào vải màu lam thì vải phản xạ mạnh ánh sáng lam nên vẫn thấy màu lam."
    },
    {
      "id": "b07_tf04",
      "lessonId": "b07",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét hiện tượng <strong>cầu vồng</strong> thường xuất hiện trên bầu trời sau cơn mưa rào khi có nắng:",
      "stmts": [
        {
          "t": "Ánh sáng Mặt Trời bị khúc xạ, phản xạ bên trong giọt nước rồi khúc xạ ra ngoài tách thành dải 7 màu.",
          "a": true
        },
        {
          "t": "Cầu vồng chứng tỏ ánh sáng Mặt Trời là ánh sáng đơn sắc.",
          "a": false
        },
        {
          "t": "Quan sát cầu vồng chính thường thấy viền ngoài cùng có màu đỏ và viền trong cùng có màu tím.",
          "a": true
        },
        {
          "t": "Các giọt nước mưa nhỏ lơ lửng trong không khí đóng vai trò như vô số lăng kính siêu nhỏ làm tán sắc ánh sáng Mặt Trời.",
          "a": true
        }
      ],
      "exp": "Cầu vồng là minh chứng tự nhiên rõ nhất cho thấy ánh sáng Mặt Trời là ánh sáng trắng gồm nhiều ánh sáng màu."
    },
    {
      "id": "b07_sa01",
      "lessonId": "b07",
      "type": "sa",
      "lvl": "NB",
      "q": "Quang phổ ánh sáng trắng qua lăng kính thường được kể gồm mấy màu chính tiêu biểu (từ Đỏ đến Tím)?",
      "ans": "7",
      "exp": "Gồm 7 màu chính: Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím.",
      "unit": "màu"
    },
    {
      "id": "b07_sa02",
      "lessonId": "b07",
      "type": "sa",
      "lvl": "TH",
      "q": "Một chùm sáng trắng đi qua lăng kính bị tách thành dải màu, trong đó góc lệch của tia đỏ là $30^\\circ$ và của tia tím là $34^\\circ$. Góc mở giữa tia ló đỏ và tia ló tím bằng bao nhiêu độ?",
      "ans": "4",
      "exp": "Góc mở $\\Delta D = 34^\\circ - 30^\\circ = 4^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b07_sa03",
      "lessonId": "b07",
      "type": "sa",
      "lvl": "TH",
      "q": "Chiết suất của một lăng kính thủy tinh đối với ánh sáng đỏ là $n_đ = 1,50$. Tính tốc độ truyền của ánh sáng đỏ trong lăng kính này theo đơn vị $10^8\\text{ m/s}$ (biết $c = 3\\cdot 10^8\\text{ m/s}$).",
      "ans": "2",
      "exp": "$v_đ = \\frac{c}{n_đ} = \\frac{3\\cdot 10^8}{1,50} = 2\\cdot 10^8\\text{ m/s}$.",
      "unit": "×10⁸ m/s"
    },
    {
      "id": "b07_sa04",
      "lessonId": "b07",
      "type": "sa",
      "lvl": "TH",
      "q": "Chiếu ánh sáng đơn sắc màu lục lần lượt vào 4 tấm bìa màu: trắng, lục, đỏ, đen. Có bao nhiêu tấm bìa ta nhìn thấy có <strong>màu đen</strong>?",
      "ans": "2",
      "exp": "Tấm bìa trắng và lục đều phản xạ ánh sáng lục (thấy màu lục); tấm bìa đỏ và đen hấp thụ ánh sáng lục (thấy màu đen) $\\Rightarrow$ có 2 tấm.",
      "unit": "tấm"
    },
    {
      "id": "b07_sa05",
      "lessonId": "b07",
      "type": "sa",
      "lvl": "VD",
      "q": "Chiết suất của thủy tinh đối với tia tím là $n_t = 1,60$ (biết $c = 3\\cdot 10^8\\text{ m/s}$). Tính tốc độ của tia tím trong thủy tinh theo đơn vị $10^8\\text{ m/s}$ (làm tròn 2 chữ số thập phân).",
      "ans": "1,88",
      "exp": "$v_t = \\frac{3\\cdot 10^8}{1,60} = 1,875\\cdot 10^8 \\approx 1,88\\cdot 10^8\\text{ m/s}$.",
      "unit": "×10⁸ m/s",
      "tol": 0.02
    },
    {
      "id": "b07_sa06",
      "lessonId": "b07",
      "type": "sa",
      "lvl": "VD",
      "q": "Chiếu một tia sáng đơn sắc vào mặt bên của lăng kính có góc chiết quang $A = 60^\\circ$. Biết góc tới ở mặt thứ nhất là $i_1 = 45^\\circ$, góc ló ở mặt thứ hai là $i_2 = 50^\\circ$. Tính góc lệch $D = i_1 + i_2 - A$ của tia sáng qua lăng kính (theo độ).",
      "ans": "35",
      "exp": "$D = 45^\\circ + 50^\\circ - 60^\\circ = 35^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b07_es01",
      "lessonId": "b07",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày hiện tượng tán sắc ánh sáng trắng qua lăng kính và giải thích nguyên nhân tạo ra dải màu liên tục từ đỏ đến tím.",
      "rubric": [
        {
          "step": "Mô tả hiện tượng: Chùm sáng trắng hẹp qua lăng kính bị tách thành dải 7 màu liên tục Đỏ–Cam–Vàng–Lục–Lam–Chàm–Tím lệch về phía đáy.",
          "pts": 0.4
        },
        {
          "step": "Nêu tia đỏ lệch ít nhất, tia tím lệch nhiều nhất.",
          "pts": 0.2
        },
        {
          "step": "Giải thích nguyên nhân: Ánh sáng trắng gồm nhiều ánh sáng màu khác nhau và chiết suất của chất làm lăng kính tăng dần từ đỏ đến tím ($n_{\\text{đỏ}} < \\dots < n_{\\text{tím}}$).",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b07_es02",
      "lessonId": "b07",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích vì sao dưới ánh sáng Mặt Trời (ánh sáng trắng), ta nhìn thấy lá cây có màu lục, hoa hồng có màu đỏ, trang vở có màu trắng và chữ mực in có màu đen.",
      "rubric": [
        {
          "step": "Ánh sáng trắng là hỗn hợp nhiều màu; màu của vật phụ thuộc vào ánh sáng màu mà vật phản xạ tới mắt.",
          "pts": 0.25
        },
        {
          "step": "Lá cây phản xạ tốt ánh sáng lục, hấp thụ các màu khác; hoa hồng phản xạ tốt ánh sáng đỏ, hấp thụ các màu khác.",
          "pts": 0.35
        },
        {
          "step": "Trang vở trắng phản xạ hầu hết mọi ánh sáng màu; chữ đen hấp thụ hầu hết mọi ánh sáng màu chiếu tới nó.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b07_es03",
      "lessonId": "b07",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trên một tấm biển báo có nền màu <strong>vàng</strong> và chữ màu <strong>đỏ</strong>. Hãy mô tả và giải thích màu sắc quan sát được của tấm biển trong 2 trường hợp:<br/>a) Chiếu ánh sáng đơn sắc màu vàng.<br/>b) Chiếu ánh sáng đơn sắc màu lam.",
      "rubric": [
        {
          "step": "a) Khi chiếu ánh sáng vàng: Nền vàng phản xạ ánh sáng vàng (thấy nền vàng); chữ đỏ hấp thụ ánh sáng vàng (thấy chữ đen) $\\Rightarrow$ đọc rõ chữ đen trên nền vàng.",
          "pts": 0.5
        },
        {
          "step": "b) Khi chiếu ánh sáng lam: Cả nền vàng và chữ đỏ đều hấp thụ ánh sáng lam $\\Rightarrow$ cả biển báo tối đen, không đọc được chữ.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b07_es04",
      "lessonId": "b07",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "So sánh đường đi của một tia sáng <strong>trắng</strong> khi truyền từ không khí vào nước ($i = 45^\\circ$) và khi đi qua một lăng kính thủy tinh. Vì sao khi đi qua một tấm kính cửa sổ phẳng hai mặt song song, ta hầu như không nhìn thấy cầu vồng tán sắc rõ rệt như qua lăng kính?",
      "rubric": [
        {
          "step": "Khi vào nước, các tia màu bị khúc xạ lệch góc khác nhau nhẹ (tím lệch gần pháp tuyến hơn đỏ); qua lăng kính hai mặt nghiêng nhau nên độ lệch được cộng dồn về phía đáy làm các tia màu tách xa hẳn nhau.",
          "pts": 0.5
        },
        {
          "step": "Qua tấm kính phẳng hai mặt song song, lần khúc xạ thứ hai làm các tia màu ló ra song song với nhau và song song tia tới, chồng khít gần nhau nên mắt lại tổng hợp thành ánh sáng trắng.",
          "pts": 0.5
        }
      ]
    }
  ],
  "b08": [
    {
      "id": "b08_mc01",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Đặc điểm hình dạng giúp nhận biết nhanh <strong>thấu kính hội tụ (TKHT)</strong> đặt trong không khí là gì?",
      "opts": [
        "Hai mặt hoàn toàn song song phẳng đều",
        "Có bề mặt tráng bạc phản xạ ánh sáng",
        "Phần rìa dày hơn phần giữa",
        "Phần rìa mỏng hơn phần giữa"
      ],
      "ans": 3,
      "exp": "Thấu kính hội tụ (rìa mỏng) có phần giữa dày hơn phần rìa; thấu kính phân kì (rìa dày) có phần rìa dày hơn phần giữa."
    },
    {
      "id": "b08_mc02",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi chiếu một chùm tia tới song song với trục chính của một <strong>thấu kính hội tụ</strong>, chùm tia ló có đặc điểm gì?",
      "opts": [
        "Hội tụ tại tiêu điểm ảnh chính $F'$ của thấu kính",
        "Truyền song song tiếp tục với trục chính",
        "Loé rộng ra với đường kéo dài đi qua tiêu điểm $F$",
        "Phản xạ ngược trở lại nguồn sáng"
      ],
      "ans": 0,
      "exp": "Chùm tới song song trục chính qua TKHT cho chùm ló hội tụ tại tiêu điểm $F'$."
    },
    {
      "id": "b08_mc03",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Tia sáng đi qua <strong>quang tâm $O$</strong> của mọi thấu kính (cả hội tụ và phân kì) thì tia ló có đặc điểm gì?",
      "opts": [
        "Song song với trục chính",
        "Đi qua tiêu điểm $F'$",
        "Bị phản xạ toàn phần",
        "Truyền thẳng không đổi hướng"
      ],
      "ans": 3,
      "exp": "Mọi tia sáng đi qua quang tâm $O$ đều truyền thẳng không bị đổi hướng."
    },
    {
      "id": "b08_mc04",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Đặc điểm ảnh của một vật sáng đặt ở <strong>mọi vị trí</strong> trước một <strong>thấu kính phân kì</strong> là gì?",
      "opts": [
        "Luôn là ảnh thật, ngược chiều và nhỏ hơn vật",
        "Luôn là ảnh ảo, cùng chiều và nhỏ hơn vật",
        "Luôn là ảnh ảo, cùng chiều và lớn hơn vật",
        "Có thể là ảnh thật hoặc ảnh ảo tùy vị trí vật"
      ],
      "ans": 1,
      "exp": "Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự $OF$.",
      "svg": "phy_lens_div"
    },
    {
      "id": "b08_mc05",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Khoảng cách từ quang tâm $O$ đến mỗi tiêu điểm chính $F$ (hoặc $F'$) của thấu kính được gọi là gì?",
      "opts": [
        "Đường kính rìa của thấu kính",
        "Độ phóng đại của thấu kính",
        "Trục chính của thấu kính",
        "Tiêu cự $f$ của thấu kính"
      ],
      "ans": 3,
      "exp": "Đoạn $OF = OF' = f$ gọi là tiêu cự của thấu kính."
    },
    {
      "id": "b08_mc06",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đặt vật sáng nằm <strong>trong khoảng tiêu cự ($d < f$)</strong> của một thấu kính hội tụ, ảnh thu được có tính chất gì?",
      "opts": [
        "Ảnh ảo, cùng chiều và nhỏ hơn vật",
        "Ảnh ảo, cùng chiều và lớn hơn vật",
        "Ảnh thật, ngược chiều và lớn hơn vật",
        "Ảnh thật, ngược chiều và bằng vật"
      ],
      "ans": 1,
      "exp": "Với TKHT, khi $d < f$ luôn thu được ảnh ảo, cùng chiều, lớn hơn vật.",
      "svg": "phy_lens_conv_virt"
    },
    {
      "id": "b08_mc07",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đặt vật sáng ngoài khoảng tiêu cự ($d > f$) của một thấu kính hội tụ, ảnh thu được luôn có tính chất chung nào?",
      "opts": [
        "Ảnh ảo, cùng chiều với vật",
        "Ảnh ảo, ngược chiều với vật",
        "Ảnh thật, ngược chiều với vật",
        "Ảnh thật, cùng chiều với vật"
      ],
      "ans": 2,
      "exp": "Mọi vị trí $d > f$ trước TKHT đều cho ảnh thật, ngược chiều với vật.",
      "svg": "phy_lens_conv_real"
    },
    {
      "id": "b08_mc08",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Điểm khác biệt cơ bản nhất giữa <strong>ảnh thật</strong> và <strong>ảnh ảo</strong> tạo bởi thấu kính là gì?",
      "opts": [
        "Ảnh ảo chỉ tạo ra bởi thấu kính phân kì",
        "Ảnh thật luôn lớn hơn vật, ảnh ảo luôn nhỏ hơn vật",
        "Ảnh thật luôn cùng chiều vật, ảnh ảo luôn ngược chiều vật",
        "Ảnh thật hứng được trên màn chắn, còn ảnh ảo không hứng được trên màn chắn"
      ],
      "ans": 3,
      "exp": "Ảnh thật do các tia ló hội tụ thực sự nên hứng được trên màn; ảnh ảo do đường kéo dài các tia ló cắt nhau nên không hứng được trên màn."
    },
    {
      "id": "b08_mc09",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "TH",
      "q": "Để phân biệt nhanh thấu kính hội tụ và thấu kính phân kì mà <strong>không chạm tay vào mặt kính</strong>, ta đưa kính lại gần dòng chữ trên trang sách ($d < f$). Kết luận nào đúng?",
      "opts": [
        "Kính làm dòng chữ nhỏ đi là TKHT; kính làm dòng chữ to lên là TKPK",
        "Cả hai kính đều làm dòng chữ lộn ngược",
        "Cả hai kính đều làm dòng chữ to lên",
        "Kính làm dòng chữ to lên là TKHT; kính làm dòng chữ nhỏ đi là TKPK"
      ],
      "ans": 3,
      "exp": "Khi $d < f$: TKHT cho ảnh ảo lớn hơn vật (chữ to lên); TKPK cho ảnh ảo nhỏ hơn vật (chữ nhỏ đi)."
    },
    {
      "id": "b08_mc10",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "TH",
      "q": "Một vật sáng đặt trước thấu kính hội tụ có tiêu cự $f = 15\\text{ cm}$. Muốn thu được trên màn một <strong>ảnh thật có kích thước đúng bằng vật</strong> thì phải đặt vật cách thấu kính bao nhiêu?",
      "opts": [
        "$30\\text{ cm}$",
        "$15\\text{ cm}$",
        "$45\\text{ cm}$",
        "$10\\text{ cm}$"
      ],
      "ans": 0,
      "exp": "Ảnh thật cao bằng vật xảy ra đúng tại $d = 2f = 2 \\cdot 15 = 30\\text{ cm}$."
    },
    {
      "id": "b08_mc11",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "TH",
      "q": "Vật sáng đặt trước TKHT tiêu cự $f = 12\\text{ cm}$ ở vị trí $d = 18\\text{ cm}$. Ảnh thu được có tính chất nào sau đây?",
      "opts": [
        "Ảnh thật, ngược chiều và lớn hơn vật",
        "Ảnh thật, ngược chiều và bằng vật",
        "Ảnh thật, ngược chiều và nhỏ hơn vật",
        "Ảnh ảo, cùng chiều và lớn hơn vật"
      ],
      "ans": 0,
      "exp": "Vì $f < d < 2f$ ($12 < 18 < 24\\text{ cm}$) nên ảnh là ảnh thật, ngược chiều và lớn hơn vật."
    },
    {
      "id": "b08_mc12",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "TH",
      "q": "Vật sáng đặt trước TKHT tiêu cự $f = 10\\text{ cm}$ ở vị trí $d = 30\\text{ cm}$. Ảnh thu được có tính chất gì?",
      "opts": [
        "Ảnh thật, ngược chiều và nhỏ hơn vật",
        "Ảnh thật, ngược chiều và lớn hơn vật",
        "Ảnh ảo, cùng chiều và nhỏ hơn vật",
        "Ảnh thật, ngược chiều và bằng vật"
      ],
      "ans": 0,
      "exp": "Vì $d > 2f$ ($30 > 20\\text{ cm}$) nên TKHT cho ảnh thật, ngược chiều và nhỏ hơn vật."
    },
    {
      "id": "b08_mc13",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu đặt vật sáng tại đúng tiêu điểm $F$ ($d = f$) của một thấu kính hội tụ thì chùm tia ló xuất phát từ một điểm trên vật có đặc điểm gì?",
      "opts": [
        "Cho ảnh ảo bằng vật tại $O$",
        "Bị phản xạ trở lại",
        "Là chùm tia song song",
        "Hội tụ tại $2F'$"
      ],
      "ans": 2,
      "exp": "Khi $d = f$, các tia ló song song nhau (ứng dụng trong đèn pha, đèn pin để tạo chùm sáng song song chiếu xa)."
    },
    {
      "id": "b08_mc14",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "VD",
      "q": "Một vật sáng $AB$ cao $2\\text{ cm}$ đặt vuông góc trục chính của TKHT tiêu cự $f = 12\\text{ cm}$, cách thấu kính $d = 24\\text{ cm}$. Khoảng cách từ ảnh đến thấu kính ($d'$) và chiều cao ảnh ($h'$) lần lượt là:",
      "opts": [
        "$d' = 36\\text{ cm}$ và $h' = 3\\text{ cm}$",
        "$d' = 12\\text{ cm}$ và $h' = 1\\text{ cm}$",
        "$d' = 24\\text{ cm}$ và $h' = 2\\text{ cm}$",
        "$d' = 24\\text{ cm}$ và $h' = 4\\text{ cm}$"
      ],
      "ans": 2,
      "exp": "Vì $d = 2f = 24\\text{ cm}$ nên ảnh thật nằm đối xứng ở $d' = 2f = 24\\text{ cm}$ và cao bằng vật $h' = h = 2\\text{ cm}$."
    },
    {
      "id": "b08_mc15",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "VD",
      "q": "Vật sáng $AB$ đặt vuông góc trục chính trước TKHT tiêu cự $f = 10\\text{ cm}$ tại vị trí $d = 15\\text{ cm}$. Khoảng cách từ ảnh thật $A'B'$ đến thấu kính bằng bao nhiêu?",
      "opts": [
        "$15\\text{ cm}$",
        "$30\\text{ cm}$",
        "$6\\text{ cm}$",
        "$20\\text{ cm}$"
      ],
      "ans": 1,
      "exp": "Áp dụng $\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'} \\Rightarrow \\frac{1}{d'} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\Rightarrow d' = 30\\text{ cm}$."
    },
    {
      "id": "b08_mc16",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "VD",
      "q": "Vật sáng $AB$ cao $6\\text{ cm}$ đặt trước một <strong>thấu kính phân kì</strong> có tiêu cự $f = 12\\text{ cm}$, cách thấu kính $d = 12\\text{ cm}$. Ảnh ảo $A'B'$ cách thấu kính bao nhiêu và cao bao nhiêu?",
      "opts": [
        "$d' = 12\\text{ cm}$ và $h' = 6\\text{ cm}$",
        "$d' = 4\\text{ cm}$ và $h' = 2\\text{ cm}$",
        "$d' = 6\\text{ cm}$ và $h' = 3\\text{ cm}$",
        "$d' = 24\\text{ cm}$ và $h' = 12\\text{ cm}$"
      ],
      "ans": 2,
      "exp": "Với TKPK: $\\frac{1}{f} = \\frac{1}{d'} - \\frac{1}{d} \\Rightarrow \\frac{1}{d'} = \\frac{1}{12} + \\frac{1}{12} = \\frac{1}{6} \\Rightarrow d' = 6\\text{ cm}$; $h' = h \\cdot \\frac{d'}{d} = 6 \\cdot \\frac{6}{12} = 3\\text{ cm}$."
    },
    {
      "id": "b08_mc17",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Đặc điểm hình dạng của <strong>thấu kính phân kì (TKPK)</strong> đặt trong không khí là gì?",
      "opts": [
        "Phần rìa mỏng hơn phần giữa",
        "Phần rìa dày hơn phần giữa",
        "Hai mặt phẳng song song nhau",
        "Phủ lớp bạc phản xạ toàn bộ"
      ],
      "ans": 1,
      "exp": "Thấu kính phân kì còn gọi là thấu kính rìa dày (phần rìa dày hơn phần giữa)."
    },
    {
      "id": "b08_mc18",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "NB",
      "q": "Đường thẳng đi qua quang tâm $O$ và vuông góc với mặt của thấu kính được gọi là gì?",
      "opts": [
        "Tia khúc xạ",
        "Đường pháp tuyến đáy",
        "Trục chính của thấu kính",
        "Tiêu điểm chính"
      ],
      "ans": 2,
      "exp": "Trục chính ($\\Delta$) đi qua quang tâm $O$ và vuông góc với tiết diện thấu kính."
    },
    {
      "id": "b08_mc19",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "TH",
      "q": "Đặt một vật sáng nhỏ ở rất xa một thấu kính hội tụ (ví dụ hứng ảnh Mặt Trời hoặc cửa sổ xa). Ảnh thật rõ nét hiện trên màn sẽ cách thấu kính một khoảng xấp xỉ bằng bao nhiêu?",
      "opts": [
        "Bằng $2f$",
        "Đúng bằng tiêu cự $f$",
        "Bằng $0$",
        "Bằng $4f$"
      ],
      "ans": 1,
      "exp": "Chùm sáng từ vật ở rất xa coi như song song trục chính nên hội tụ ngay tại tiêu điểm $F'$ ($d' = f$)."
    },
    {
      "id": "b08_mc20",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "TH",
      "q": "Đặt một vật sáng vuông góc trục chính trước một thấu kính hội tụ có tiêu cự $f = 16\\text{ cm}$ ở vị trí $d = 40\\text{ cm}$. Tính chất ảnh thu được là gì?",
      "opts": [
        "Ảnh thật, ngược chiều và lớn hơn vật",
        "Ảnh thật, ngược chiều và nhỏ hơn vật",
        "Ảnh thật, ngược chiều và bằng vật",
        "Ảnh ảo, cùng chiều và lớn hơn vật"
      ],
      "ans": 1,
      "exp": "Vì $d = 40\\text{ cm} > 2f = 32\\text{ cm}$ nên ảnh thật, ngược chiều, nhỏ hơn vật."
    },
    {
      "id": "b08_mc21",
      "lessonId": "b08",
      "type": "mc",
      "lvl": "VD",
      "q": "Một học sinh dùng thấu kính hội tụ hứng ảnh rõ nét của khung cửa sổ phía xa lên màn chắn rồi di chuyển màn ra xa kính thêm $5\\text{ cm}$. Hiện tượng xảy ra trên màn là:",
      "opts": [
        "Ảnh trở nên to gấp đôi và sắc nét hơn trước",
        "Ảnh bị nhòe mờ vì màn rời khỏi tiêu diện",
        "Ảnh lộn ngược chiều thành ảnh cùng chiều với vật",
        "Ảnh chuyển từ ảnh thật sang ảnh ảo hứng trên màn"
      ],
      "ans": 1,
      "exp": "Chùm tia từ vật ở xa hội tụ đúng tại mặt phẳng tiêu diện ($d' = f$); dịch màn khỏi vị trí này khiến ảnh bị mờ nhòe."
    },
    {
      "id": "b08_tf01",
      "lessonId": "b08",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình dựng ảnh thật $A'B'$ của vật $AB$ đặt ngoài khoảng tiêu cự ($d > f$) của thấu kính hội tụ:",
      "stmts": [
        {
          "t": "Tia sáng song song với trục chính cho tia ló đi qua tiêu điểm ảnh $F'$.",
          "a": true
        },
        {
          "t": "Tia sáng đi qua quang tâm $O$ tiếp tục truyền thẳng.",
          "a": true
        },
        {
          "t": "Nếu dịch vật lại gần tiêu điểm $F$ (vẫn giữ $d > f$) thì ảnh thật nhỏ dần và dịch lại gần thấu kính.",
          "a": false
        },
        {
          "t": "Ảnh $A'B'$ là ảnh thật, ngược chiều với vật và có thể hứng được trên màn chắn.",
          "a": true
        }
      ],
      "exp": "Khi dịch vật lại gần $F$ (vẫn $d > f$), ảnh thật dịch ra xa thấu kính và lớn dần lên.",
      "svg": "phy_lens_conv_real"
    },
    {
      "id": "b08_tf02",
      "lessonId": "b08",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát hình dựng ảnh của vật sáng $AB$ qua thấu kính phân kì:",
      "stmts": [
        {
          "t": "Ảnh $A'B'$ luôn nằm trong khoảng $OF$ (tức là luôn có $d' < f$).",
          "a": true
        },
        {
          "t": "Nếu đưa vật ra rất xa thấu kính phân kì ($d > 2f$) thì ảnh chuyển thành ảnh thật ngược chiều.",
          "a": false
        },
        {
          "t": "Thấu kính phân kì có phần rìa dày hơn phần giữa (kí hiệu hai mũi tên chĩa vào trong).",
          "a": true
        },
        {
          "t": "Tia tới song song trục chính cho tia ló có đường kéo dài đi qua tiêu điểm $F$ ở cùng phía với vật.",
          "a": true
        }
      ],
      "exp": "Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật ở mọi vị trí đặt vật.",
      "svg": "phy_lens_div"
    },
    {
      "id": "b08_tf03",
      "lessonId": "b08",
      "type": "tf",
      "lvl": "TH",
      "q": "Đặt vật sáng $AB$ cao $3\\text{ cm}$ trước một thấu kính hội tụ có tiêu cự $f = 10\\text{ cm}$ tại hai vị trí $d_1 = 6\\text{ cm}$ và $d_2 = 25\\text{ cm}$:",
      "stmts": [
        {
          "t": "Cả hai vị trí $d_1$ và $d_2$ đều cho ảnh nằm ở cùng một phía với vật so với thấu kính.",
          "a": false
        },
        {
          "t": "Tại vị trí $d_2 = 25\\text{ cm}$, ảnh thu được là ảnh thật, ngược chiều và nhỏ hơn vật.",
          "a": true
        },
        {
          "t": "Tại vị trí $d_1 = 6\\text{ cm}$, ảnh thu được là ảnh ảo, cùng chiều, lớn hơn vật.",
          "a": true
        },
        {
          "t": "Tại vị trí $d_1 = 6\\text{ cm}$, ảnh ảo cách thấu kính $15\\text{ cm}$ và cao $7,5\\text{ cm}$.",
          "a": true
        }
      ],
      "exp": "Tại $d_1 = 6\\text{ cm}$: $\\frac{1}{d'} = \\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15} \\Rightarrow d' = 15\\text{ cm}$, $h' = 3\\cdot 15/6 = 7,5\\text{ cm}$ (cùng phía vật). Tại $d_2 = 25\\text{ cm}$: ảnh thật nằm khác phía vật.",
      "svg": "phy_lens_conv_virt"
    },
    {
      "id": "b08_tf04",
      "lessonId": "b08",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét một thấu kính (chưa rõ hội tụ hay phân kì) tạo ra ảnh $A'B'$ của một vật sáng $AB$ đặt vuông góc trục chính:",
      "stmts": [
        {
          "t": "Nếu ảnh thu được cùng chiều với vật thì chắc chắn đó là ảnh thật.",
          "a": false
        },
        {
          "t": "Nếu ảnh thu được là ảnh ảo nhỏ hơn vật thì chắc chắn đó là thấu kính phân kì.",
          "a": true
        },
        {
          "t": "Nếu ảnh thu được là ảnh ảo lớn hơn vật thì chắc chắn đó là thấu kính hội tụ.",
          "a": true
        },
        {
          "t": "Nếu ảnh thu được là ảnh thật thì chắc chắn đó là thấu kính hội tụ.",
          "a": true
        }
      ],
      "exp": "Ảnh tạo bởi 1 thấu kính đơn cùng chiều với vật luôn là ẢNH ẢO; ảnh ngược chiều với vật là ẢNH THẬT."
    },
    {
      "id": "b08_sa01",
      "lessonId": "b08",
      "type": "sa",
      "lvl": "NB",
      "q": "Để dựng ảnh của một điểm sáng $B$ nằm ngoài trục chính qua thấu kính, ta cần vẽ tối thiểu bao nhiêu tia sáng đặc biệt cắt nhau?",
      "ans": "2",
      "exp": "Chỉ cần 2 tia sáng đặc biệt (tia qua quang tâm $O$ và tia song song trục chính) là xác định được giao điểm $B'$.",
      "unit": "tia"
    },
    {
      "id": "b08_sa02",
      "lessonId": "b08",
      "type": "sa",
      "lvl": "TH",
      "q": "Một thấu kính hội tụ có tiêu cự $f = 18\\text{ cm}$. Phải đặt vật cách thấu kính bao nhiêu cm để thu được ảnh thật cao bằng vật?",
      "ans": "36",
      "exp": "Ảnh thật cao bằng vật khi $d = 2f = 2 \\cdot 18 = 36\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b08_sa03",
      "lessonId": "b08",
      "type": "sa",
      "lvl": "TH",
      "q": "Đặt vật sáng cách TKHT tiêu cự $f = 12\\text{ cm}$ một khoảng $d = 36\\text{ cm}$. Tính khoảng cách từ ảnh thật đến thấu kính (theo cm).",
      "ans": "18",
      "exp": "$\\frac{1}{d'} = \\frac{1}{f} - \\frac{1}{d} = \\frac{1}{12} - \\frac{1}{36} = \\frac{2}{36} = \\frac{1}{18} \\Rightarrow d' = 18\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b08_sa04",
      "lessonId": "b08",
      "type": "sa",
      "lvl": "TH",
      "q": "Ở câu trên ($f = 12\\text{ cm}, d = 36\\text{ cm}, d' = 18\\text{ cm}$), nếu vật cao $h = 4\\text{ cm}$ thì chiều cao ảnh thật $h'$ bằng bao nhiêu cm?",
      "ans": "2",
      "exp": "$h' = h \\cdot \\frac{d'}{d} = 4 \\cdot \\frac{18}{36} = 2\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b08_sa05",
      "lessonId": "b08",
      "type": "sa",
      "lvl": "VD",
      "q": "Đặt vật sáng $AB$ cách TKHT tiêu cự $f = 15\\text{ cm}$ một khoảng $d = 10\\text{ cm}$. Tính khoảng cách từ ảnh ảo đến thấu kính (theo cm).",
      "ans": "30",
      "exp": "Ảnh ảo TKHT: $\\frac{1}{d'} = \\frac{1}{d} - \\frac{1}{f} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\Rightarrow d' = 30\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b08_sa06",
      "lessonId": "b08",
      "type": "sa",
      "lvl": "VD",
      "q": "Đặt vật sáng $AB$ cách một thấu kính phân kì tiêu cự $f = 20\\text{ cm}$ một khoảng $d = 30\\text{ cm}$. Tính khoảng cách từ ảnh ảo đến thấu kính (theo cm).",
      "ans": "12",
      "exp": "TKPK: $\\frac{1}{d'} = \\frac{1}{f} + \\frac{1}{d} = \\frac{1}{20} + \\frac{1}{30} = \\frac{5}{60} = \\frac{1}{12} \\Rightarrow d' = 12\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b08_es01",
      "lessonId": "b08",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "So sánh điểm giống và khác nhau giữa <strong>ảnh ảo</strong> tạo bởi Thấu kính hội tụ ($d < f$) và <strong>ảnh ảo</strong> tạo bởi Thấu kính phân kì. Nêu cách nhận biết nhanh 2 loại thấu kính này.",
      "rubric": [
        {
          "step": "Giống nhau: Đều là ảnh ảo, cùng chiều với vật, nằm cùng phía vật và không hứng được trên màn chắn.",
          "pts": 0.35
        },
        {
          "step": "Khác nhau: Ảnh ảo TKHT luôn LỚN HƠN vật (xa kính hơn vật); ảnh ảo TKPK luôn NHỎ HƠN vật (nằm trong khoảng tiêu cự $OF$).",
          "pts": 0.35
        },
        {
          "step": "Cách nhận biết: Sờ rìa (TKHT rìa mỏng, TKPK rìa dày) hoặc nhìn chữ gần trang sách (chữ to lên là TKHT, nhỏ đi là TKPK).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b08_es02",
      "lessonId": "b08",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Vật sáng $AB$ cao $2\\text{ cm}$ đặt vuông góc trục chính của một thấu kính hội tụ có tiêu cự $f = 10\\text{ cm}$, điểm $A$ nằm trên trục chính cách $O$ một đoạn $d = 15\\text{ cm}$.<br/>a) Nêu cách vẽ ảnh $A'B'$ bằng 2 tia sáng đặc biệt.<br/>b) Tính khoảng cách $d'$ từ ảnh đến thấu kính và chiều cao $h'$ của ảnh.",
      "rubric": [
        {
          "step": "a) Vẽ tia $BI \\parallel$ trục chính $\\to$ tia ló qua $F'$; tia $BO$ truyền thẳng; hai tia ló cắt nhau tại $B'$, hạ $B'A' \\perp$ trục chính.",
          "pts": 0.3
        },
        {
          "step": "b) Xét tam giác đồng dạng (hoặc công thức $\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'}$): $\\frac{1}{d'} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\Rightarrow d' = 30\\text{ cm}$.",
          "pts": 0.4
        },
        {
          "step": "Chiều cao ảnh: $h' = h \\cdot \\frac{d'}{d} = 2 \\cdot \\frac{30}{15} = 4\\text{ cm}$ (ảnh thật, ngược chiều, lớn gấp đôi vật).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b08_es03",
      "lessonId": "b08",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một vật sáng $AB$ cao $4\\text{ cm}$ đặt vuông góc trục chính của một thấu kính phân kì có tiêu cự $f = 15\\text{ cm}$, cách thấu kính $d = 30\\text{ cm}$. Tính khoảng cách từ ảnh đến thấu kính và chiều cao ảnh $A'B'$.",
      "rubric": [
        {
          "step": "Nêu tính chất ảnh: ảnh ảo, cùng chiều, nhỏ hơn vật, nằm trong khoảng $OF$.",
          "pts": 0.2
        },
        {
          "step": "Áp dụng tam giác đồng dạng / công thức TKPK $\\frac{1}{f} = \\frac{1}{d'} - \\frac{1}{d} \\Rightarrow \\frac{1}{d'} = \\frac{1}{15} + \\frac{1}{30} = \\frac{1}{10} \\Rightarrow d' = 10\\text{ cm}$.",
          "pts": 0.45
        },
        {
          "step": "Chiều cao ảnh: $h' = h \\cdot \\frac{d'}{d} = 4 \\cdot \\frac{10}{30} \\approx 1,33\\text{ cm}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b08_es04",
      "lessonId": "b08",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Vật sáng $AB$ đặt trước một thấu kính hội tụ cho ảnh thật $A'B'$ cao gấp $2$ lần vật và cách vật một khoảng $L = 45\\text{ cm}$. Tính khoảng cách từ vật đến thấu kính ($d$), từ ảnh đến thấu kính ($d'$) và tiêu cự $f$ của thấu kính.",
      "rubric": [
        {
          "step": "Vì ảnh thật cao gấp 2 lần vật nên $\\frac{h'}{h} = \\frac{d'}{d} = 2 \\Rightarrow d' = 2d$.",
          "pts": 0.35
        },
        {
          "step": "Khoảng cách vật – ảnh thật: $d + d' = 45\\text{ cm} \\Rightarrow 3d = 45 \\Rightarrow d = 15\\text{ cm},\\; d' = 30\\text{ cm}$.",
          "pts": 0.35
        },
        {
          "step": "Tiêu cự thấu kính: $\\frac{1}{f} = \\frac{1}{15} + \\frac{1}{30} = \\frac{1}{10} \\Rightarrow f = 10\\text{ cm}$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b09": [
    {
      "id": "b09_mc01",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong bài thực hành đo tiêu cự thấu kính hội tụ theo <strong>phương pháp Silbermann</strong>, cần điều chỉnh sao cho ảnh thu được trên màn có đặc điểm gì?",
      "opts": [
        "Ảnh thật, ngược chiều, rõ nét và có chiều cao đúng bằng vật",
        "Ảnh ảo, cùng chiều và lớn gấp đôi vật",
        "Ảnh thật, ngược chiều và nhỏ bằng nửa vật",
        "Ảnh mờ nhòe nhưng cách thấu kính $100\\text{ cm}$"
      ],
      "ans": 0,
      "exp": "Phương pháp Silbermann dựa vào vị trí đặc biệt $d = d' = 2f$ khi ảnh thật cao đúng bằng vật ($h' = h$).",
      "svg": "phy_silbermann"
    },
    {
      "id": "b09_mc02",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tính tiêu cự $f$ của thấu kính hội tụ trong <strong>phương pháp Silbermann</strong> (với $d$ là khoảng cách vật–kính, $d'$ là khoảng cách kính–màn khi $d = d' = 2f$) là gì?",
      "opts": [
        "$f = \\frac{d \\cdot d'}{4}$",
        "$f = \\frac{d + d'}{2}$",
        "$f = d + d'$",
        "$f = \\frac{d + d'}{4}$"
      ],
      "ans": 3,
      "exp": "Vì $d = 2f$ và $d' = 2f$ nên $d + d' = 4f \\Rightarrow f = \\frac{d + d'}{4}$.",
      "svg": "phy_silbermann"
    },
    {
      "id": "b09_mc03",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Bộ dụng cụ chính để thực hành đo tiêu cự thấu kính hội tụ trên giá quang học gồm những gì?",
      "opts": [
        "Lăng kính tam giác và tấm lọc màu",
        "Nguồn sáng chữ F, TKHT, màn chắn và giá quang học",
        "Bản bán trụ thủy tinh, đèn laser và thước đo góc",
        "Ampe kế, vôn kế và biến trở"
      ],
      "ans": 1,
      "exp": "Cần nguồn sáng có khe hình chữ F (hoặc chữ L), TKHT cần đo, màn hứng ảnh và giá quang học có vạch chia cm."
    },
    {
      "id": "b09_mc04",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong quá trình lắp đặt dụng cụ trên giá quang học, yêu cầu bắt buộc về vị trí tâm vật sáng, quang tâm $O$ và tâm màn chắn là gì?",
      "opts": [
        "Thấu kính đặt nằm ngang song song với mặt bàn",
        "Phải cùng độ cao và nằm trên cùng một đường thẳng",
        "Màn chắn phải đặt cao hơn thấu kính 10 cm",
        "Vật sáng đặt lệch sang mép trái của giá quang học"
      ],
      "ans": 1,
      "exp": "Lắp đồng trục giúp trục chính đi qua tâm vật và tâm màn, ảnh thu được rõ nét, không bị lệch mép màn."
    },
    {
      "id": "b09_mc05",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong phương pháp Silbermann, tại sao ta nên lặp lại phép đo ít nhất <strong>3 lần</strong> rồi lấy giá trị trung bình?",
      "opts": [
        "Để làm tăng nhiệt độ của thấu kính",
        "Vì tiêu cự của thấu kính thay đổi sau mỗi lần đo",
        "Để giảm sai số ngẫu nhiên của phép đo, tăng độ tin cậy của kết quả",
        "Vì lần đo đầu tiên luôn sai hoàn toàn"
      ],
      "ans": 2,
      "exp": "Lặp lại phép đo nhiều lần và lấy giá trị trung bình $\\bar{f}$ là nguyên tắc chuẩn thực hành vật lí giúp giảm sai số ngẫu nhiên."
    },
    {
      "id": "b09_mc06",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Thao tác dịch chuyển vật và màn trong phương pháp Silbermann được tiến hành như thế nào?",
      "opts": [
        "Giữ cố định màn, chỉ dịch chuyển vật lại gần thấu kính",
        "Dịch đều vật và màn giữ $d = d'$ tới khi $h' = h$",
        "Giữ cố định vật ở sát thấu kính, chỉ dịch chuyển màn ra xa",
        "Tháo thấu kính ra khỏi giá quang học rồi đo bằng thước kẹp"
      ],
      "ans": 1,
      "exp": "Dịch đều vật và màn về 2 phía sao cho luôn giữ $d = d'$ để tìm đúng vị trí $d = d' = 2f$."
    },
    {
      "id": "b09_mc07",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong phương pháp Silbermann, khi đã thu được ảnh rõ nét cao bằng vật ($h' = h$), khoảng cách từ <strong>vật đến màn chắn</strong> ($L = d + d'$) bằng bao nhiêu lần tiêu cự $f$?",
      "opts": [
        "Bằng $8f$",
        "Bằng $2f$",
        "Bằng $4f$",
        "Bằng $f$"
      ],
      "ans": 2,
      "exp": "Vì $d = 2f$ và $d' = 2f$ nên khoảng cách vật – màn là $L = d + d' = 4f$."
    },
    {
      "id": "b09_mc08",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Vì sao có thể đo tiêu cự thấu kính hội tụ bằng cách hứng ảnh Mặt Trời (hoặc vật ở rất xa) lên màn chắn?",
      "opts": [
        "Vì ánh sáng Mặt Trời không bị khúc xạ qua thấu kính",
        "Chùm tia song song hội tụ tại tiêu điểm $F'$",
        "Vì Mặt Trời cách thấu kính đúng $2f$",
        "Vì ảnh Mặt Trời là ảnh ảo"
      ],
      "ans": 1,
      "exp": "Vật ở vô cực ($d \\to \\infty$) cho ảnh thật rõ nét nằm đúng tại mặt phẳng tiêu diện ($d' = f$)."
    },
    {
      "id": "b09_mc09",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong thí nghiệm đo tiêu cự TKHT theo Silbermann, học sinh đo được khoảng cách từ vật đến màn khi ảnh rõ nét và cao bằng vật là $L = d + d' = 48\\text{ cm}$. Tiêu cự $f$ của thấu kính bằng bao nhiêu?",
      "opts": [
        "$24\\text{ cm}$",
        "$12\\text{ cm}$",
        "$48\\text{ cm}$",
        "$6\\text{ cm}$"
      ],
      "ans": 1,
      "exp": "$f = \\frac{d + d'}{4} = \\frac{48}{4} = 12\\text{ cm}$."
    },
    {
      "id": "b09_mc10",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu sử dụng một thấu kính hội tụ có tiêu cự khoảng $f = 20\\text{ cm}$ để thực hành theo phương pháp Silbermann thì giá quang học cần có chiều dài <strong>tối thiểu</strong> lớn hơn bao nhiêu?",
      "opts": [
        "Lớn hơn $80\\text{ cm}$",
        "Chỉ cần $50\\text{ cm}$",
        "Chỉ cần $20\\text{ cm}$",
        "Chỉ cần $40\\text{ cm}$"
      ],
      "ans": 0,
      "exp": "Vì cần khoảng cách vật – màn đạt $L = 4f = 4 \\cdot 20 = 80\\text{ cm}$ nên giá quang học phải dài hơn $80\\text{ cm}$."
    },
    {
      "id": "b09_mc11",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong thí nghiệm đo tiêu cự, một nhóm học sinh ghi kết quả 3 lần đo khoảng cách $L = d + d'$ lần lượt là $40,2\\text{ cm}$; $39,8\\text{ cm}$; $40,0\\text{ cm}$. Giá trị tiêu cự trung bình $\\bar{f}$ là bao nhiêu?",
      "opts": [
        "$20,0\\text{ cm}$",
        "$10,0\\text{ cm}$",
        "$13,3\\text{ cm}$",
        "$40,0\\text{ cm}$"
      ],
      "ans": 1,
      "exp": "$\\bar{L} = \\frac{40,2 + 39,8 + 40,0}{3} = 40,0\\text{ cm} \\Rightarrow \\bar{f} = \\frac{40,0}{4} = 10,0\\text{ cm}$."
    },
    {
      "id": "b09_mc12",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi làm thí nghiệm Silbermann, nếu màn hứng được ảnh thật rõ nét nhưng đo thấy chiều cao ảnh <strong>lớn hơn</strong> chiều cao vật ($h' > h$) thì chứng tỏ vị trí vật đang ở đâu?",
      "opts": [
        "Vật đang nằm trong khoảng $f < d < 2f$",
        "Vật đang nằm trong khoảng $d < f$",
        "Vật đang nằm ở $d > 2f$",
        "Vật đang ở đúng $d = 2f$"
      ],
      "ans": 0,
      "exp": "Ảnh thật lớn hơn vật ứng với $f < d < 2f$, nên cần tăng $d$ (dịch vật ra xa kính) và điều chỉnh lại màn để đạt $d = d' = 2f$."
    },
    {
      "id": "b09_mc13",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "TH",
      "q": "Công thức tính tiêu cự TKHT theo <strong>phương pháp Bessel</strong> (cố định vật và màn cách nhau $L > 4f$, dịch kính tìm 2 vị trí cho ảnh rõ nét cách nhau đoạn $l$) là gì?",
      "opts": [
        "$f = \\frac{L \\cdot l}{4}$",
        "$f = \\frac{L^2 - l^2}{4L}$",
        "$f = \\frac{L - l}{4}$",
        "$f = \\frac{L^2 + l^2}{4L}$"
      ],
      "ans": 1,
      "exp": "Phương pháp Bessel (mở rộng SGK): $f = \\frac{L^2 - l^2}{4L}$."
    },
    {
      "id": "b09_mc14",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong thí nghiệm đo tiêu cự theo phương pháp Bessel, vật và màn cố định cách nhau $L = 90\\text{ cm}$. Dịch chuyển TKHT trong khoảng giữa vật và màn, người ta tìm được 2 vị trí cho ảnh rõ nét trên màn cách nhau $l = 30\\text{ cm}$. Tiêu cự $f$ bằng bao nhiêu?",
      "opts": [
        "$30\\text{ cm}$",
        "$22,5\\text{ cm}$",
        "$20\\text{ cm}$",
        "$15\\text{ cm}$"
      ],
      "ans": 2,
      "exp": "$f = \\frac{L^2 - l^2}{4L} = \\frac{90^2 - 30^2}{4 \\cdot 90} = \\frac{8100 - 900}{360} = \\frac{7200}{360} = 20\\text{ cm}$."
    },
    {
      "id": "b09_mc15",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "VD",
      "q": "Một học sinh dùng đèn sáng hình chữ F cao $h = 30\\text{ mm}$ đo tiêu cự theo Silbermann. Khi ảnh rõ nét trên màn, vạch chia trên giá quang học ghi: Vật ở vạch $10,0\\text{ cm}$, Thấu kính ở vạch $35,0\\text{ cm}$, Màn ở vạch $60,0\\text{ cm}$. Tiêu cự đo được là bao nhiêu?",
      "opts": [
        "$15,0\\text{ cm}$",
        "$25,0\\text{ cm}$",
        "$12,5\\text{ cm}$",
        "$17,5\\text{ cm}$"
      ],
      "ans": 2,
      "exp": "$d = 35 - 10 = 25\\text{ cm}$, $d' = 60 - 35 = 25\\text{ cm} \\Rightarrow f = \\frac{25 + 25}{4} = 12,5\\text{ cm}$."
    },
    {
      "id": "b09_mc16",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "VD",
      "q": "Vì sao trong thực tế, việc đo trực tiếp khoảng cách $L = d + d'$ (từ vật đến màn) trong phương pháp Silbermann rồi chia 4 lại cho kết quả ít sai số hơn so với đo riêng $d$ từ vật đến tâm thấu kính?",
      "opts": [
        "Vì thước đo không đo được khoảng cách ngắn",
        "Vì $d$ luôn lớn gấp đôi $d'$",
        "Vì thấu kính không có tâm đối xứng",
        "Khó xác định đúng quang tâm $O$ nằm trong khối kính dày"
      ],
      "ans": 3,
      "exp": "Đo tổng $L = d + d'$ loại bỏ được sai số hệ thống khi ước lượng vị trí mặt phẳng chính (quang tâm $O$) bên trong thấu kính."
    },
    {
      "id": "b09_mc17",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong bài thực hành đo tiêu cự TKHT, tại sao vật sáng thường có dạng khe hình <strong>chữ F</strong> (hoặc chữ L) bất đối xứng?",
      "opts": [
        "Dễ nhận biết ảnh ngược chiều và đo $h' = h$",
        "Vì đèn không thể tạo ra hình tròn",
        "Để biến thấu kính hội tụ thành phân kì",
        "Để tăng công suất bóng đèn"
      ],
      "ans": 0,
      "exp": "Khe hình chữ F bất đối xứng giúp quan sát rõ sự đảo chiều (trên–dưới, trái–phải) và đo chính xác $h' = h$."
    },
    {
      "id": "b09_mc18",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi thực hành đo tiêu cự TKHT theo Silbermann, nếu đo được khoảng cách từ vật tới thấu kính $d = 24\\text{ cm}$ và từ thấu kính tới màn $d' = 24\\text{ cm}$ (với $h' = h$), tiêu cự $f$ bằng bao nhiêu?",
      "opts": [
        "$24\\text{ cm}$",
        "$6\\text{ cm}$",
        "$48\\text{ cm}$",
        "$12\\text{ cm}$"
      ],
      "ans": 3,
      "exp": "$f = \\frac{d + d'}{4} = \\frac{24 + 24}{4} = 12\\text{ cm}$."
    },
    {
      "id": "b09_mc19",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong quá trình dịch chuyển vật và màn (giữ $d = d'$) theo phương pháp Silbermann, nếu màn hứng được ảnh thật rõ nét nhưng đo thấy chiều cao ảnh <strong>nhỏ hơn</strong> chiều cao vật ($h' < h$) thì cần điều chỉnh thế nào?",
      "opts": [
        "Thay màn chắn bằng gương phẳng",
        "Dịch vật và màn ra xa thấu kính hơn nữa",
        "Giữ nguyên vị trí rồi chia $L$ cho $2$",
        "Dịch cả vật và màn lại gần thấu kính hơn"
      ],
      "ans": 3,
      "exp": "Ảnh thật nhỏ hơn vật ứng với $d > 2f$, nên cần giảm khoảng cách để về đúng $d = d' = 2f$."
    },
    {
      "id": "b09_mc20",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "TH",
      "q": "Một học sinh đo tiêu cự TKHT bằng cách hứng ảnh rõ nét của một tòa nhà ở rất xa lên tờ giấy trắng và đo được khoảng cách từ thấu kính đến giấy là $15,2\\text{ cm}$. Tiêu cự thấu kính này xấp xỉ bằng bao nhiêu?",
      "opts": [
        "$3,8\\text{ cm}$",
        "$30,4\\text{ cm}$",
        "$7,6\\text{ cm}$",
        "$15,2\\text{ cm}$"
      ],
      "ans": 3,
      "exp": "Vật ở rất xa ($d \\gg f$) tạo ảnh rõ nét ngay tại tiêu diện nên $f \\approx d' = 15,2\\text{ cm}$."
    },
    {
      "id": "b09_mc21",
      "lessonId": "b09",
      "type": "mc",
      "lvl": "VD",
      "q": "Kết quả 3 lần đo khoảng cách $L = d + d'$ (tại vị trí $h' = h$) của một nhóm học sinh lần lượt là $35,8\\text{ cm}$; $36,2\\text{ cm}$; $36,0\\text{ cm}$. Tiêu cự trung bình $\\bar{f}$ đo được bằng bao nhiêu?",
      "opts": [
        "$18,0\\text{ cm}$",
        "$9,0\\text{ cm}$",
        "$36,0\\text{ cm}$",
        "$12,0\\text{ cm}$"
      ],
      "ans": 1,
      "exp": "$\\bar{L} = \\frac{35,8 + 36,2 + 36,0}{3} = 36,0\\text{ cm} \\Rightarrow \\bar{f} = \\frac{36,0}{4} = 9,0\\text{ cm}$."
    },
    {
      "id": "b09_tf01",
      "lessonId": "b09",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ bố trí thí nghiệm đo tiêu cự TKHT theo phương pháp Silbermann:",
      "stmts": [
        {
          "t": "Khi thu được ảnh thật rõ nét và cao bằng vật ($h' = h$) thì $d = d' = 2f$.",
          "a": true
        },
        {
          "t": "Vật sáng (chữ F), thấu kính hội tụ và màn chắn được đặt đồng trục trên giá quang học.",
          "a": true
        },
        {
          "t": "Ảnh chữ F hứng được trên màn bị lộn ngược so với vật sáng chữ F.",
          "a": true
        },
        {
          "t": "Tiêu cự được tính bằng công thức $f = \\frac{d + d'}{2}$.",
          "a": false
        }
      ],
      "exp": "Công thức đúng là $f = \\frac{d + d'}{4}$ (vì $d + d' = 4f$).",
      "svg": "phy_silbermann"
    },
    {
      "id": "b09_tf02",
      "lessonId": "b09",
      "type": "tf",
      "lvl": "TH",
      "q": "Một nhóm học sinh thực hành đo tiêu cự TKHT với bảng số liệu 3 lần đo khoảng cách $L = d + d'$ như sau: Lần 1: $60,4\\text{ cm}$; Lần 2: $59,6\\text{ cm}$; Lần 3: $60,0\\text{ cm}$:",
      "stmts": [
        {
          "t": "Giá trị tiêu cự lần đo 1 là $15,1\\text{ cm}$.",
          "a": true
        },
        {
          "t": "Giá trị tiêu cự trung bình của 3 lần đo là $\\bar{f} = 15,0\\text{ cm}$.",
          "a": true
        },
        {
          "t": "Nếu trên vành thấu kính nhà sản xuất ghi $f = 15\\text{ cm}$ thì phép đo của nhóm có độ chính xác rất cao.",
          "a": true
        },
        {
          "t": "Cả 3 lần đo đều cho thấy chiều cao ảnh nhỏ hơn một nửa chiều cao vật.",
          "a": false
        }
      ],
      "exp": "Trong phương pháp Silbermann, tại vị trí đo $L = 4f$ thì chiều cao ảnh đúng bằng chiều cao vật ($h' = h$)."
    },
    {
      "id": "b09_tf03",
      "lessonId": "b09",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh 2 phương pháp đo tiêu cự TKHT là phương pháp <strong>hứng ảnh vật ở rất xa</strong> và phương pháp <strong>Silbermann</strong>:",
      "stmts": [
        {
          "t": "Không được nhìn trực tiếp vào ảnh Mặt Trời hoặc để ảnh Mặt Trời hội tụ lâu trên giấy dễ gây cháy.",
          "a": true
        },
        {
          "t": "Phương pháp hứng ảnh vật ở rất xa (như cửa sổ xa, Mặt Trời) đo nhanh vì $d' \\approx f$, nhưng khó đảm bảo ánh sáng đủ ổn định trong phòng kín.",
          "a": true
        },
        {
          "t": "Phương pháp Silbermann thực hiện được ngay trong phòng thí nghiệm với nguồn đèn 12V và thước chia độ chính xác.",
          "a": true
        },
        {
          "t": "Phương pháp Silbermann có thể dùng trực tiếp để đo tiêu cự của thấu kính phân kì.",
          "a": false
        }
      ],
      "exp": "Thấu kính phân kì không tạo được ảnh thật trên màn chắn nên không áp dụng trực tiếp được phương pháp Silbermann."
    },
    {
      "id": "b09_tf04",
      "lessonId": "b09",
      "type": "tf",
      "lvl": "VD",
      "q": "Trong phương pháp Bessel, đặt vật sáng và màn chắn cố định cách nhau một khoảng $L$:",
      "stmts": [
        {
          "t": "Ở hai vị trí của phương pháp Bessel, một vị trí cho ảnh thật phóng đại ($h_1 > h$) và vị trí kia cho ảnh thật thu nhỏ ($h_2 < h$).",
          "a": true
        },
        {
          "t": "Nếu $L = 4f$ thì chỉ có duy nhất 1 vị trí đặt thấu kính ở chính giữa ($l = 0$), đó chính là phương pháp Silbermann.",
          "a": true
        },
        {
          "t": "Điều kiện để tìm được 2 vị trí thấu kính cho ảnh rõ nét trên màn là $L > 4f$.",
          "a": true
        },
        {
          "t": "Nếu $L < 4f$ thì dù đặt thấu kính ở đâu giữa vật và màn vẫn luôn thu được 2 ảnh rõ nét.",
          "a": false
        }
      ],
      "exp": "Với TKHT, khoảng cách nhỏ nhất giữa vật và ảnh thật là $4f$; nếu $L < 4f$ sẽ không bao giờ hứng được ảnh thật trên màn."
    },
    {
      "id": "b09_sa01",
      "lessonId": "b09",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong thí nghiệm Silbermann, đo được $d = 20\\text{ cm}$ và $d' = 20\\text{ cm}$ khi ảnh rõ nét cao bằng vật. Tính tiêu cự $f$ (theo cm).",
      "ans": "10",
      "exp": "$f = \\frac{20 + 20}{4} = 10\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b09_sa02",
      "lessonId": "b09",
      "type": "sa",
      "lvl": "TH",
      "q": "Đo khoảng cách từ vật đến màn trong thí nghiệm Silbermann thu được $L = d + d' = 56\\text{ cm}$. Tính tiêu cự $f$ của thấu kính (theo cm).",
      "ans": "14",
      "exp": "$f = \\frac{56}{4} = 14\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b09_sa03",
      "lessonId": "b09",
      "type": "sa",
      "lvl": "TH",
      "q": "Ba lần đo tiêu cự của một TKHT cho các giá trị: $11,8\\text{ cm}$; $12,1\\text{ cm}$; $12,1\\text{ cm}$. Tính giá trị tiêu cự trung bình $\\bar{f}$ (theo cm).",
      "ans": "12",
      "exp": "$\\bar{f} = \\frac{11,8 + 12,1 + 12,1}{3} = \\frac{36,0}{3} = 12\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b09_sa04",
      "lessonId": "b09",
      "type": "sa",
      "lvl": "TH",
      "q": "Trên giá quang học, vật đặt tại vạch $5\\text{ cm}$, màn đặt tại vạch $65\\text{ cm}$ thì thu được ảnh thật rõ nét cao bằng vật khi đặt thấu kính ở chính giữa. Tính tiêu cự $f$ (theo cm).",
      "ans": "15",
      "exp": "$L = 65 - 5 = 60\\text{ cm} \\Rightarrow f = \\frac{60}{4} = 15\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b09_sa05",
      "lessonId": "b09",
      "type": "sa",
      "lvl": "VD",
      "q": "Áp dụng phương pháp Bessel với $L = 100\\text{ cm}$, khoảng cách giữa 2 vị trí thấu kính cho ảnh rõ nét trên màn là $l = 60\\text{ cm}$. Tính tiêu cự $f$ (theo cm).",
      "ans": "16",
      "exp": "$f = \\frac{L^2 - l^2}{4L} = \\frac{100^2 - 60^2}{4 \\cdot 100} = \\frac{6400}{400} = 16\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b09_sa06",
      "lessonId": "b09",
      "type": "sa",
      "lvl": "VD",
      "q": "Một TKHT có tiêu cự $f = 12,5\\text{ cm}$. Để thực hiện được phép đo theo phương pháp Bessel (có 2 vị trí cho ảnh rõ nét), khoảng cách $L$ giữa vật và màn phải lớn hơn bao nhiêu cm?",
      "ans": "50",
      "exp": "Điều kiện $L > 4f = 4 \\cdot 12,5 = 50\\text{ cm}$.",
      "unit": "cm"
    },
    {
      "id": "b09_es01",
      "lessonId": "b09",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày cơ sở lí thuyết và 4 bước tiến hành thí nghiệm đo tiêu cự thấu kính hội tụ theo phương pháp Silbermann.",
      "rubric": [
        {
          "step": "Cơ sở lí thuyết: Khi đặt vật tại $d = 2f$ thì ảnh thật hứng trên màn nằm ở $d' = 2f$ và cao bằng vật ($h' = h$) $\\Rightarrow f = \\frac{d + d'}{4}$.",
          "pts": 0.4
        },
        {
          "step": "Các bước: (1) Lắp đèn chữ F, TKHT, màn chắn đồng trục; (2) Đặt sát rồi dịch đều vật và màn ra hai phía giữ $d = d'$; (3) Dừng khi ảnh rõ nét và $h' = h$, đo $d + d'$ lặp lại 3 lần; (4) Tính trung bình $\\bar{f} = \\frac{\\overline{d+d'}}{4}$.",
          "pts": 0.6
        }
      ]
    },
    {
      "id": "b09_es02",
      "lessonId": "b09",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu 3 nguyên nhân phổ biến gây sai số khi thực hành đo tiêu cự TKHT theo phương pháp Silbermann và cách khắc phục tương ứng.",
      "rubric": [
        {
          "step": "Nguyên nhân 1: Vật, kính, màn không đồng trục $\\to$ Khắc phục: Căn chỉnh cùng độ cao, thẳng hàng trên giá quang học.",
          "pts": 0.35
        },
        {
          "step": "Nguyên nhân 2: Nhận định độ rõ nét và so sánh $h' = h$ bằng mắt thường có sai số $\\to$ Khắc phục: Đo trực tiếp kích thước ảnh trên màn có chia vạch mm và đo lặp lại nhiều lần.",
          "pts": 0.35
        },
        {
          "step": "Nguyên nhân 3: Đo riêng $d$ khó xác định đúng quang tâm $O$ $\\to$ Khắc phục: Đo trực tiếp khoảng cách $L = d + d'$ giữa vật và màn rồi chia 4.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b09_es03",
      "lessonId": "b09",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Trong một buổi thực hành, kết quả đo khoảng cách vật – màn ($L = d + d'$) ở 3 lần đo là $47,6\\text{ cm}$; $48,4\\text{ cm}$; $48,0\\text{ cm}$.<br/>a) Tính tiêu cự $f_1, f_2, f_3$ của từng lần đo.<br/>b) Tính giá trị tiêu cự trung bình $\\bar{f}$ và sai số tuyệt đối trung bình $\\overline{\\Delta f}$.",
      "rubric": [
        {
          "step": "a) $f_1 = 47,6/4 = 11,9\\text{ cm}$; $f_2 = 48,4/4 = 12,1\\text{ cm}$; $f_3 = 48,0/4 = 12,0\\text{ cm}$.",
          "pts": 0.4
        },
        {
          "step": "b) Tiêu cự trung bình: $\\bar{f} = \\frac{11,9 + 12,1 + 12,0}{3} = 12,0\\text{ cm}$.",
          "pts": 0.3
        },
        {
          "step": "Sai số tuyệt đối trung bình: $\\overline{\\Delta f} = \\frac{|12,0-11,9| + |12,0-12,1| + |12,0-12,0|}{3} \\approx 0,07\\text{ cm}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b09_es04",
      "lessonId": "b09",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Giải thích vì sao khi giữ cố định khoảng cách $L > 4f$ giữa vật sáng và màn chắn (phương pháp Bessel), lại tồn tại đúng 2 vị trí đặt TKHT cho ảnh rõ nét trên màn, và hai vị trí này đối xứng nhau qua trung điểm của đoạn vật – màn.",
      "rubric": [
        {
          "step": "Từ phương trình $\\frac{1}{d} + \\frac{1}{d'} = \\frac{1}{f}$ với $d + d' = L$, rút ra phương trình bậc hai $d^2 - Ld + Lf = 0$.",
          "pts": 0.4
        },
        {
          "step": "Do $L > 4f$ nên $\\Delta = L^2 - 4Lf > 0$, phương trình có 2 nghiệm phân biệt $d_1, d_2$ thỏa mãn $d_1 + d_2 = L$ (vì tính thuận nghịch của ánh sáng: $d_2 = d_1'$).",
          "pts": 0.35
        },
        {
          "step": "Suy ra 2 vị trí đối xứng nhau qua trung điểm đoạn $L$, khoảng cách giữa chúng là $l = |d_1 - d_2| = \\sqrt{L^2 - 4Lf} \\Rightarrow f = \\frac{L^2 - l^2}{4L}$.",
          "pts": 0.25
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
