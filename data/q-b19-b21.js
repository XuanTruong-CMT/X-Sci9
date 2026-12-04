/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 3 (Gói 5.7): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 19, Bài 20, Bài 21)
 * Đường dẫn: data/q-b19-b21.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b19": [
    {
      "id": "b19_mc01",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Dãy kim loại nào sau đây được sắp xếp đúng theo chiều <strong>giảm dần mức độ hoạt động hóa học</strong> (theo SGK KHTN 9 KNTT)?",
      "opts": [
        "$\\ce{Na, K, Ca, Al, Mg, Zn, Fe, Cu, (H), Pb, Ag, Au}$",
        "$\\ce{K, Na, Mg, Ca, Al, Fe, Zn, Pb, (H), Cu, Ag, Au}$",
        "$\\ce{Au, Ag, Cu, (H), Pb, Fe, Zn, Al, Mg, Ca, Na, K}$",
        "$\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$"
      ],
      "ans": 3,
      "exp": "Thứ tự chuẩn SGK: $\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$.",
      "svg": "chem_reactivity_series"
    },
    {
      "id": "b19_mc02",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong dãy hoạt động hóa học của kim loại, nhóm kim loại nào tác dụng trực tiếp với <strong>nước ở nhiệt độ thường</strong> tạo dung dịch kiềm và giải phóng khí $\\ce{H2}$?",
      "opts": [
        "Cu, Ag, Au",
        "Fe, Pb, Cu",
        "Mg, Al, Zn",
        "K, Na, Ca"
      ],
      "ans": 3,
      "exp": "Các kim loại đứng trước Mg trong dãy (K, Na, Ca) phản ứng mạnh với nước ngay ở nhiệt độ thường."
    },
    {
      "id": "b19_mc03",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại nào sau đây đứng <strong>sau Hydrogen (H)</strong> trong dãy hoạt động hóa học nên không phản ứng với dung dịch HCl loãng?",
      "opts": [
        "Sắt (Fe)",
        "Kẽm (Zn)",
        "Bạc (Ag)",
        "Nhôm (Al)"
      ],
      "ans": 2,
      "exp": "Cu, Ag, Au đứng sau H nên không tác dụng với dung dịch HCl, $\\ce{H2SO4}$ loãng."
    },
    {
      "id": "b19_mc04",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Dãy kim loại nào sau đây gồm các kim loại <strong>đều tác dụng được</strong> với dung dịch $\\ce{H2SO4}$ loãng giải phóng khí $\\ce{H2}$?",
      "opts": [
        "Zn, Fe, Cu, Pb",
        "Cu, Ag, Au, Fe",
        "Al, Mg, Ag, Na",
        "Mg, Al, Zn, Fe"
      ],
      "ans": 3,
      "exp": "Mg, Al, Zn, Fe đều đứng trước H trong dãy hoạt động hóa học."
    },
    {
      "id": "b19_mc05",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Từ Mg trở đi trong dãy hoạt động hóa học, điều kiện để kim loại $M_1$ đẩy được kim loại $M_2$ ra khỏi dung dịch muối của $M_2$ là gì?",
      "opts": [
        "$M_1$ đứng trước $M_2$ trong dãy hoạt động hóa học",
        "$M_1$ phải có màu sắc giống $M_2$",
        "$M_1$ phải có khối lượng mol lớn hơn $M_2$",
        "$M_1$ đứng sau $M_2$ trong dãy hoạt động hóa học"
      ],
      "ans": 0,
      "exp": "Từ Mg trở đi, kim loại đứng trước đẩy được kim loại đứng sau ra khỏi dung dịch muối."
    },
    {
      "id": "b19_mc06",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Cặp chất nào sau đây <strong>xảy ra phản ứng đẩy kim loại</strong> trong dung dịch?",
      "opts": [
        "$\\ce{Zn}$ và dung dịch $\\ce{FeSO4}$",
        "$\\ce{Cu}$ và dung dịch $\\ce{FeSO4}$",
        "$\\ce{Ag}$ và dung dịch $\\ce{Cu(NO3)2}$",
        "$\\ce{Fe}$ và dung dịch $\\ce{MgCl2}$"
      ],
      "ans": 0,
      "exp": "Zn đứng trước Fe nên $\\ce{Zn + FeSO4 -> ZnSO4 + Fe v}$; các cặp còn lại kim loại đều đứng sau kim loại trong muối."
    },
    {
      "id": "b19_mc07",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại nào sau đây hoạt động hóa học <strong>mạnh nhất</strong> trong 4 kim loại: Al, Fe, Cu, Mg?",
      "opts": [
        "Magie",
        "Sắt (Fe)",
        "Đồng (Cu)",
        "Nhôm (Al)"
      ],
      "ans": 0,
      "exp": "Theo thứ tự $\\ce{Mg > Al > Fe > Cu}$ thì Mg hoạt động mạnh nhất."
    },
    {
      "id": "b19_mc08",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Mức độ hoạt động hóa học của các kim loại trong dãy $\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$ biến đổi như thế nào từ trái sang phải?",
      "opts": [
        "Không đổi",
        "Tăng rồi giảm",
        "Giảm dần",
        "Tăng dần"
      ],
      "ans": 2,
      "exp": "Từ trái sang phải, mức độ hoạt động hóa học của kim loại giảm dần."
    },
    {
      "id": "b19_mc09",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi thả một mẩu kim loại <strong>Natri (Na)</strong> vào dung dịch <strong>$\\ce{CuSO4}$</strong>, hiện tượng đúng quan sát được là gì?",
      "opts": [
        "Có lớp đồng màu đỏ bám ngoài mẩu Na, không có khí thoát ra",
        "Mẩu Na không tan và không có hiện tượng gì",
        "Sủi khí $\\ce{H2}$ và kết tủa xanh lam $\\ce{Cu(OH)2}$",
        "Xuất hiện kết tủa màu trắng và khí có mùi hắc"
      ],
      "ans": 2,
      "exp": "Bẫy kinh điển: Na phản ứng với nước trước ($\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$), sau đó $\\ce{2NaOH + CuSO4 -> Cu(OH)2 v + Na2SO4}$."
    },
    {
      "id": "b19_mc10",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho các thí nghiệm: (1) Thanh X đẩy được Cu khỏi dd $\\ce{CuSO4}$; (2) Thanh Y không phản ứng với dd HCl; (3) Thanh X không đẩy được Zn khỏi dd $\\ce{ZnSO4}$. Thứ tự giảm dần mức độ hoạt động hóa học là:",
      "opts": [
        "$\\ce{Y > Zn > X}$",
        "$\\ce{X > Zn > Cu}$",
        "$\\ce{Cu > X > Zn}$",
        "$\\ce{Zn > X > Cu}$"
      ],
      "ans": 3,
      "exp": "X đẩy được Cu ($\\ce{X > Cu}$) nhưng không đẩy được Zn ($\\ce{Zn > X}$); Y không tác dụng HCl nên Y đứng sau H."
    },
    {
      "id": "b19_mc11",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "TH",
      "q": "Để làm sạch dung dịch $\\ce{FeSO4}$ có lẫn tạp chất là $\\ce{CuSO4}$, người ta dùng lượng dư kim loại nào sau đây rồi lọc bỏ chất rắn?",
      "opts": [
        "Bột đồng (Cu) dư",
        "Mẩu natri (Na) dư",
        "Bột sắt (Fe) dư",
        "Bột kẽm (Zn) dư"
      ],
      "ans": 2,
      "exp": "Dùng Fe dư: $\\ce{Fe + CuSO4 -> FeSO4 + Cu v}$ vừa loại hết $\\ce{CuSO4}$ vừa không đưa tạp chất muối lạ vào dung dịch (dùng Zn sẽ tạo thêm $\\ce{ZnSO4}$)."
    },
    {
      "id": "b19_mc12",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhúng một thanh đồng (Cu) sạch vào 4 ống nghiệm chứa riêng biệt các dung dịch: $\\ce{HCl, ZnSO4, FeSO4, AgNO3}$. Số ống nghiệm xảy ra phản ứng hóa học là:",
      "opts": [
        "4 ống nghiệm",
        "3 ống nghiệm",
        "1 ống nghiệm",
        "2 ống nghiệm"
      ],
      "ans": 2,
      "exp": "Cu đứng sau H, Zn, Fe nhưng đứng trước Ag nên chỉ phản ứng với $\\ce{AgNO3}$: $\\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag v}$."
    },
    {
      "id": "b19_mc13",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao không nên dùng xô, chậu làm bằng <strong>nhôm (Al)</strong> hoặc <strong>sắt (Fe)</strong> để pha thuốc trừ sâu có chứa muối đồng $\\ce{CuSO4}$ (thuốc Bordeaux)?",
      "opts": [
        "Vì $\\ce{CuSO4}$ chỉ hòa tan trong chậu sắt",
        "Vì $\\ce{CuSO4}$ làm đông đặc nhôm và sắt",
        "Vì Al và Fe không dẫn điện trong dung dịch muối",
        "Al, Fe đẩy Cu khỏi $\\ce{CuSO4}$ làm hỏng dụng cụ"
      ],
      "ans": 3,
      "exp": "Al và Fe đẩy Cu ra khỏi $\\ce{CuSO4}$, làm ăn mòn thủng xô chậu và biến đổi thành phần hóa học của dung dịch thuốc."
    },
    {
      "id": "b19_mc14",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "VD",
      "q": "Ngâm một đinh sắt sạch vào dung dịch $\\ce{CuSO4}$ dư. Sau khi phản ứng hoàn toàn, lấy đinh sắt ra làm khô cân lại thấy khối lượng đinh sắt <strong>tăng thêm $0,8\\text{ g}$</strong> (toàn bộ Cu bám hết lên đinh; Fe = 56, Cu = 64). Khối lượng sắt đã phản ứng là:",
      "opts": [
        "$6,4\\text{ g}$",
        "$5,6\\text{ g}$",
        "$2,8\\text{ g}$",
        "$11,2\\text{ g}$"
      ],
      "ans": 1,
      "exp": "PTHH: $\\ce{Fe + CuSO4 -> FeSO4 + Cu}$. Cứ $1\\text{ mol Fe}$ phản ứng, khối lượng tăng $64 - 56 = 8\\text{ g}$. Tăng $0,8\\text{ g} \\Rightarrow n_{\\ce{Fe}} = 0,8/8 = 0,1\\text{ mol} \\Rightarrow m_{\\ce{Fe}} = 5,6\\text{ g}$."
    },
    {
      "id": "b19_mc15",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $2,3\\text{ g}$ kim loại Natri (Na = 23) vào dung dịch $\\ce{CuSO4}$ dư. Sau khi các phản ứng kết thúc, khối lượng kết tủa $\\ce{Cu(OH)2}$ ($M = 98$) thu được là bao nhiêu?",
      "opts": [
        "$6,4\\text{ g}$",
        "$9,8\\text{ g}$",
        "$3,2\\text{ g}$",
        "$4,9\\text{ g}$"
      ],
      "ans": 3,
      "exp": "$n_{\\ce{Na}} = 0,1\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0,1\\text{ mol}$. $\\ce{2NaOH + CuSO4 -> Cu(OH)2 v + Na2SO4} \\Rightarrow n_{\\ce{Cu(OH)2}} = 0,05\\text{ mol} \\Rightarrow m = 0,05 \\cdot 98 = 4,9\\text{ g}$."
    },
    {
      "id": "b19_mc16",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho hỗn hợp gồm $0,1\\text{ mol Mg}$ và $0,1\\text{ mol Fe}$ vào dung dịch chứa $0,15\\text{ mol }\\ce{CuSO4}$. Thứ tự phản ứng và chất rắn thu được sau khi phản ứng hoàn toàn là gì?",
      "opts": [
        "Chỉ có Mg phản ứng, tạo $0,1\\text{ mol Cu}$",
        "Fe phản ứng hết trước, Mg không phản ứng",
        "Cả Mg và Fe đều tan hết, không còn kim loại dư",
        "Mg hết trước, Fe dư; rắn gồm $0,15\\text{ mol Cu}$ và Fe dư"
      ],
      "ans": 3,
      "exp": "Mg mạnh hơn Fe nên phản ứng hết trước với $0,1\\text{ mol }\\ce{CuSO4}$; còn lại $0,05\\text{ mol }\\ce{CuSO4}$ phản ứng với $0,05\\text{ mol Fe}$ $\\Rightarrow$ dư $0,05\\text{ mol Fe}$ và tạo $0,15\\text{ mol Cu}$."
    },
    {
      "id": "b19_mc17",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong dãy hoạt động hóa học của kim loại, nguyên tố <strong>Hydrogen (H)</strong> được đặt vào vị trí nào?",
      "opts": [
        "Giữa Magie (Mg) và Nhôm (Al)",
        "Đứng cuối cùng sau Vàng (Au)",
        "Đứng đầu tiên trước Kali (K)",
        "Giữa Chì (Pb) và Đồng (Cu)"
      ],
      "ans": 3,
      "exp": "Thứ tự chuẩn SGK KNTT: $\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$."
    },
    {
      "id": "b19_mc18",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại nào sau đây <strong>đẩy được đồng (Cu)</strong> ra khỏi dung dịch $\\ce{CuCl2}$?",
      "opts": [
        "Sắt (Fe)",
        "Vàng (Au)",
        "Đồng (Cu)",
        "Bạc (Ag)"
      ],
      "ans": 0,
      "exp": "Fe đứng trước Cu (từ Mg trở đi) nên $\\ce{Fe + CuCl2 -> FeCl2 + Cu v}$."
    },
    {
      "id": "b19_mc19",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho 3 kim loại Mg, Fe, Cu vào 3 ống nghiệm riêng biệt đều chứa dung dịch HCl loãng cùng nồng độ. Sắp xếp theo thứ tự <strong>tốc độ sủi bọt khí $\\ce{H2}$ giảm dần</strong>:",
      "opts": [
        "Mg > Fe > Cu",
        "Cả 3 sủi bọt khí mạnh như nhau",
        "Fe > Mg > Cu",
        "Cu > Fe > Mg"
      ],
      "ans": 0,
      "exp": "Mg hoạt động mạnh hơn Fe nên sủi bọt khí nhanh hơn; Cu đứng sau H nên không phản ứng."
    },
    {
      "id": "b19_mc20",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "TH",
      "q": "Để chứng minh kim loại kẽm (Zn) hoạt động hóa học mạnh hơn sắt (Fe), cách làm thực nghiệm đơn giản nhất là:",
      "opts": [
        "Nhúng thanh kẽm vào dd $\\ce{FeSO4}$ thấy sắt bám ngoài",
        "Thả cả hai vào cốc nước cất lạnh",
        "Đặt thanh kẽm cạnh thanh sắt trên bàn khô",
        "Cho cả hai tác dụng với khí nitrogen"
      ],
      "ans": 0,
      "exp": "Zn đẩy được Fe ra khỏi dung dịch $\\ce{FeSO4}$ ($\\ce{Zn + FeSO4 -> ZnSO4 + Fe v}$) chứng tỏ Zn mạnh hơn Fe."
    },
    {
      "id": "b19_mc21",
      "lessonId": "b19",
      "type": "mc",
      "lvl": "VD",
      "q": "Nhúng một thanh đồng sạch vào dung dịch $\\ce{AgNO3}$ dư. Sau phản ứng thu được $21,6\\text{ g}$ bạc (Ag = 108) bám lên thanh đồng (Cu = 64). Khối lượng đồng đã tan vào dung dịch là bao nhiêu?",
      "opts": [
        "$3,2\\text{ g}$",
        "$12,8\\text{ g}$",
        "$10,8\\text{ g}$",
        "$6,4\\text{ g}$"
      ],
      "ans": 3,
      "exp": "$n_{\\ce{Ag}} = 21,6/108 = 0,2\\text{ mol}$. PTHH: $\\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag} \\Rightarrow n_{\\ce{Cu}} = 0,1\\text{ mol} \\Rightarrow m_{\\ce{Cu}} = 6,4\\text{ g}$."
    },
    {
      "id": "b19_tf01",
      "lessonId": "b19",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát thước màu Dãy hoạt động hóa học của kim loại trong SGK KHTN 9:",
      "stmts": [
        {
          "t": "Chỉ có K, Na, Ca tác dụng với nước ở nhiệt độ thường tạo dung dịch base và khí $\\ce{H2}$.",
          "a": true
        },
        {
          "t": "Mức độ hoạt động hóa học của kim loại giảm dần từ K đến Au.",
          "a": true
        },
        {
          "t": "Kim loại đứng trước H đẩy được H ra khỏi dung dịch HCl và $\\ce{H2SO4}$ loãng.",
          "a": true
        },
        {
          "t": "Kim loại Na có thể đẩy trực tiếp kim loại Cu ra khỏi dung dịch $\\ce{CuSO4}$.",
          "a": false
        }
      ],
      "exp": "K, Na, Ca tác dụng với nước trước tạo kiềm + $\\ce{H2}$, không đẩy trực tiếp kim loại từ dung dịch muối.",
      "svg": "chem_reactivity_series"
    },
    {
      "id": "b19_tf02",
      "lessonId": "b19",
      "type": "tf",
      "lvl": "TH",
      "q": "Cho 4 kim loại: Mg, Fe, Cu, Ag tác dụng riêng biệt với dung dịch HCl loãng và dung dịch $\\ce{CuSO4}$:",
      "stmts": [
        {
          "t": "Thanh Ag đẩy được đồng ra khỏi dung dịch $\\ce{CuSO4}$ tạo dung dịch màu xanh đậm hơn.",
          "a": false
        },
        {
          "t": "Cả Mg và Fe đều đẩy được đồng ra khỏi dung dịch $\\ce{CuSO4}$.",
          "a": true
        },
        {
          "t": "Chỉ có Mg và Fe phản ứng với dung dịch HCl loãng tạo bọt khí $\\ce{H2}$.",
          "a": true
        },
        {
          "t": "Trong dung dịch HCl cùng nồng độ, dây Mg sủi bọt khí nhanh và mạnh hơn đinh sắt Fe.",
          "a": true
        }
      ],
      "exp": "Ag đứng sau Cu trong dãy HĐHH nên Ag không phản ứng với dung dịch $\\ce{CuSO4}$."
    },
    {
      "id": "b19_tf03",
      "lessonId": "b19",
      "type": "tf",
      "lvl": "TH",
      "q": "Cho 3 kim loại X, Y, Z có các tính chất: X tác dụng với nước ở $t^\\circ$ thường; Y không tác dụng nước thường nhưng tác dụng với HCl tạo $\\ce{H2}$; Z không tác dụng với HCl:",
      "stmts": [
        {
          "t": "Nếu thả thanh Z vào dung dịch muối của Y thì Z đẩy được Y ra khỏi dung dịch muối.",
          "a": false
        },
        {
          "t": "X có thể là Na, K hoặc Ca.",
          "a": true
        },
        {
          "t": "Z có thể là Cu, Ag hoặc Au.",
          "a": true
        },
        {
          "t": "Thứ tự giảm dần mức độ hoạt động hóa học là X > Y > Z.",
          "a": true
        }
      ],
      "exp": "Vì Z yếu hơn Y nên Z không thể đẩy Y ra khỏi dung dịch muối."
    },
    {
      "id": "b19_tf04",
      "lessonId": "b19",
      "type": "tf",
      "lvl": "VD",
      "q": "Nhúng một thanh kẽm nặng $10\\text{ g}$ vào dung dịch chứa $0,1\\text{ mol }\\ce{AgNO3}$ (Zn = 65, Ag = 108) đến khi phản ứng hoàn toàn:",
      "stmts": [
        {
          "t": "Khối lượng thanh kẽm sau phản ứng giảm đi so với ban đầu.",
          "a": false
        },
        {
          "t": "Số mol kẽm bị hòa tan là $0,05\\text{ mol}$ (tương ứng $3,25\\text{ g}$).",
          "a": true
        },
        {
          "t": "Phương trình phản ứng là $\\ce{Zn + 2AgNO3 -> Zn(NO3)2 + 2Ag v}$.",
          "a": true
        },
        {
          "t": "Khối lượng bạc sinh ra bám lên thanh kẽm là $10,8\\text{ g}$.",
          "a": true
        }
      ],
      "exp": "Khối lượng thanh tăng thêm $10,8 - 3,25 = 7,55\\text{ g}$ (khối lượng sau phản ứng là $17,55\\text{ g} > 10\\text{ g}$)."
    },
    {
      "id": "b19_sa01",
      "lessonId": "b19",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong dãy hoạt động hóa học chuẩn SGK KHTN 9 ($\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au}$), có bao nhiêu kim loại đứng <strong>sau Hydrogen (H)</strong>?",
      "ans": "3",
      "exp": "Có 3 kim loại đứng sau H là Cu, Ag, Au.",
      "unit": "kim loại"
    },
    {
      "id": "b19_sa02",
      "lessonId": "b19",
      "type": "sa",
      "lvl": "NB",
      "q": "Trong dãy hoạt động hóa học chuẩn SGK KHTN 9, có bao nhiêu kim loại tác dụng với <strong>nước ở nhiệt độ thường</strong>?",
      "ans": "3",
      "exp": "Có 3 kim loại là K, Na, Ca.",
      "unit": "kim loại"
    },
    {
      "id": "b19_sa03",
      "lessonId": "b19",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho 4 cặp chất: (1) $\\ce{Fe + HCl}$; (2) $\\ce{Cu + HCl}$; (3) $\\ce{Zn + CuSO4}$; (4) $\\ce{Ag + FeSO4}$. Có bao nhiêu cặp xảy ra phản ứng hóa học?",
      "ans": "2",
      "exp": "Chỉ cặp (1) và (3) xảy ra phản ứng.",
      "unit": "cặp"
    },
    {
      "id": "b19_sa04",
      "lessonId": "b19",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho thanh sắt vào dung dịch $\\ce{CuSO4}$ dư, sau phản ứng thu được $12,8\\text{ g}$ đồng bám vào (Fe = 56, Cu = 64). Khối lượng thanh sắt đã <strong>tăng thêm</strong> bao nhiêu gam?",
      "ans": "1,6",
      "exp": "$n_{\\ce{Cu}} = 12,8/64 = 0,2\\text{ mol} = n_{\\ce{Fe}}$. Khối lượng tăng $= 0,2 \\cdot (64 - 56) = 1,6\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b19_sa05",
      "lessonId": "b19",
      "type": "sa",
      "lvl": "VD",
      "q": "Cho $4,8\\text{ g}$ Mg (Mg = 24) tác dụng hoàn toàn với dung dịch HCl dư. Tính thể tích khí $\\ce{H2}$ thu được ở đkc (làm tròn 2 chữ số thập phân, đơn vị L).",
      "ans": "4,96",
      "exp": "$n_{\\ce{Mg}} = 0,2\\text{ mol} = n_{\\ce{H2}} \\Rightarrow V = 0,2 \\cdot 24,79 = 4,958 \\approx 4,96\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b19_sa06",
      "lessonId": "b19",
      "type": "sa",
      "lvl": "VD",
      "q": "Cho $5,6\\text{ g}$ bột sắt (Fe = 56) vào $200\\text{ mL}$ dung dịch $\\ce{CuSO4}\\; 0,4\\text{ M}$. Sau phản ứng hoàn toàn, tổng khối lượng chất rắn (kim loại) thu được bằng bao nhiêu gam? (Cu = 64)",
      "ans": "6,24",
      "exp": "$n_{\\ce{Fe}} = 0,1\\text{ mol}$; $n_{\\ce{CuSO4}} = 0,08\\text{ mol}$ (hết). Fe phản ứng $0,08\\text{ mol}$, dư $0,02\\text{ mol}$ ($1,12\\text{ g}$); tạo $0,08\\text{ mol Cu}$ ($5,12\\text{ g}$). Tổng rắn $= 1,12 + 5,12 = 6,24\\text{ g}$.",
      "unit": "g",
      "tol": 0.02
    },
    {
      "id": "b19_es01",
      "lessonId": "b19",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết đúng thứ tự Dãy hoạt động hóa học của kim loại theo SGK KHTN 9 và nêu đầy đủ 4 ý nghĩa của dãy.",
      "rubric": [
        {
          "step": "Viết đúng thứ tự: $\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$.",
          "pts": 0.4
        },
        {
          "step": "Nêu 4 ý nghĩa: (1) Mức độ hoạt động giảm dần từ trái sang phải; (2) K, Na, Ca + $\\ce{H2O}$ thường tạo kiềm + $\\ce{H2}$; (3) KL trước H + dd acid loãng giải phóng $\\ce{H2}$; (4) Từ Mg trở đi, KL đứng trước đẩy KL đứng sau ra khỏi dd muối.",
          "pts": 0.6
        }
      ]
    },
    {
      "id": "b19_es02",
      "lessonId": "b19",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Giải thích vì sao khi cho mẩu Natri (Na) vào dung dịch $\\ce{CuSO4}$ lại <strong>không</strong> thu được kim loại đồng màu đỏ bám vào mà lại thấy sủi bọt khí và kết tủa xanh lam. Viết đầy đủ 2 phương trình hóa học xảy ra.",
      "rubric": [
        {
          "step": "Giải thích: Na là kim loại kiềm hoạt động rất mạnh nên phản ứng với nước trong dung dịch trước tạo dung dịch kiềm NaOH và khí $\\ce{H2}$, sau đó NaOH mới tác dụng với $\\ce{CuSO4}$ tạo kết tủa xanh lam $\\ce{Cu(OH)2}$.",
          "pts": 0.4
        },
        {
          "step": "PTHH 1: $\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$.",
          "pts": 0.3
        },
        {
          "step": "PTHH 2: $\\ce{2NaOH + CuSO4 -> Cu(OH)2 v + Na2SO4}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b19_es03",
      "lessonId": "b19",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Có 3 lọ mất nhãn đựng riêng biệt 3 bột kim loại màu xám/trắng xám: <strong>Fe, Cu, Ag</strong> (lưu ý Cu màu đỏ nâu nhưng nếu giả sử chỉ dùng hóa chất để nhận biết cả 3 kim loại <strong>Al, Fe, Cu</strong>). Hãy trình bày phương pháp hóa học nhận biết 3 bột kim loại <strong>Mg, Fe, Cu</strong> chỉ dùng thêm dung dịch HCl và dung dịch NaOH (hoặc $\\ce{CuSO4}$), viết PTHH minh họa.",
      "rubric": [
        {
          "step": "Cho từng mẫu vào dung dịch HCl dư: mẫu không tan, không sủi bọt khí là <strong>Cu</strong>; hai mẫu tan, sủi bọt khí là Mg và Fe.",
          "pts": 0.35
        },
        {
          "step": "Viết PTHH: $\\ce{Mg + 2HCl -> MgCl2 + H2 ^}$ và $\\ce{Fe + 2HCl -> FeCl2 + H2 ^}$.",
          "pts": 0.3
        },
        {
          "step": "Nhỏ dung dịch NaOH dư vào 2 dung dịch muối thu được: mẫu tạo kết tủa trắng bền là $\\ce{Mg(OH)2}$ (nhận ra <strong>Mg</strong>); mẫu tạo kết tủa trắng xanh hóa nâu đỏ ngoài không khí là $\\ce{Fe(OH)2}$ (nhận ra <strong>Fe</strong>).",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b19_es04",
      "lessonId": "b19",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Ngâm một thanh sắt nặng $20\\text{ g}$ vào $250\\text{ mL}$ dung dịch $\\ce{CuSO4}$ chưa rõ nồng độ. Sau khi phản ứng kết thúc, lấy thanh sắt ra rửa nhẹ, làm khô cân lại thấy nặng $21,2\\text{ g}$ (biết toàn bộ Cu sinh ra bám hết lên thanh sắt; Fe = 56, Cu = 64). Tính khối lượng đồng bám lên thanh sắt và nồng độ mol của dung dịch $\\ce{CuSO4}$ ban đầu.",
      "rubric": [
        {
          "step": "PTHH: $\\ce{Fe + CuSO4 -> FeSO4 + Cu v}$.",
          "pts": 0.2
        },
        {
          "step": "Độ tăng khối lượng thanh sắt: $\\Delta m = 21,2 - 20 = 1,2\\text{ g}$. Gọi $n_{\\ce{CuSO4}} = x\\text{ mol} \\Rightarrow 64x - 56x = 1,2 \\Rightarrow 8x = 1,2 \\Rightarrow x = 0,15\\text{ mol}$.",
          "pts": 0.45
        },
        {
          "step": "Khối lượng Cu bám lên: $m_{\\ce{Cu}} = 0,15 \\cdot 64 = 9,6\\text{ g}$. Nồng độ mol: $C_M = \\frac{0,15}{0,25} = 0,6\\text{ M}$.",
          "pts": 0.35
        }
      ]
    }
  ],
  "b20": [
    {
      "id": "b20_mc01",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong công nghiệp, kim loại <strong>nhôm (Al)</strong> được tách từ quặng bauxite (thành phần chính $\\ce{Al2O3}$) bằng phương pháp nào?",
      "opts": [
        "Thủy luyện bằng cách cho Fe đẩy Al",
        "Điện phân nóng chảy $\\ce{Al2O3}$ có mặt cryolite",
        "Nhiệt luyện bằng khí CO ở nhiệt độ cao",
        "Đốt trực tiếp quặng trong không khí"
      ],
      "ans": 1,
      "exp": "Kim loại hoạt động hóa học mạnh (K, Na, Ca, Mg, Al) phải tách bằng phương pháp điện phân nóng chảy.",
      "svg": "chem_al_electrolysis"
    },
    {
      "id": "b20_mc02",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Phương pháp công nghiệp phổ biến để tách các kim loại hoạt động trung bình như <strong>sắt (Fe), kẽm (Zn)</strong> từ oxide của chúng là gì?",
      "opts": [
        "Chưng cất phân đoạn",
        "Phương pháp điện phân nóng chảy",
        "Hòa tan trực tiếp quặng vào nước lạnh",
        "Phương pháp nhiệt luyện"
      ],
      "ans": 3,
      "exp": "Nhiệt luyện dùng chất khử C, CO khử oxide kim loại trung bình ở nhiệt độ cao: $\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2}$, $\\ce{ZnO + C ->[t^\\circ] Zn + CO}$.",
      "svg": "chem_blast_furnace"
    },
    {
      "id": "b20_mc03",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Thành phần chính của quặng <strong>hematite</strong> dùng để sản xuất gang thép trong lò cao là hợp chất nào?",
      "opts": [
        "$\\ce{Fe2O3}$",
        "$\\ce{Al2O3}$",
        "$\\ce{ZnS}$",
        "$\\ce{CaCO3}$"
      ],
      "ans": 0,
      "exp": "Quặng hematite chứa chủ yếu iron(III) oxide ($\\ce{Fe2O3}$)."
    },
    {
      "id": "b20_mc04",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Hợp kim</strong> được định nghĩa là vật liệu kim loại có chứa:",
      "opts": [
        "Một kim loại cơ bản và một số kim loại khác hoặc phi kim",
        "Hỗn hợp chất dẻo và cao su",
        "Chỉ gồm các phi kim trộn lẫn với nhau",
        "Chỉ duy nhất một kim loại nguyên chất 100%"
      ],
      "ans": 0,
      "exp": "Hợp kim chứa kim loại cơ bản kết hợp với kim loại khác hoặc phi kim nhằm cải thiện độ cứng, độ bền, khả năng chống ăn mòn."
    },
    {
      "id": "b20_mc05",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Sự khác biệt chính về hàm lượng <strong>carbon (C)</strong> giữa <strong>gang</strong> và <strong>thép</strong> là gì?",
      "opts": [
        "Gang và thép có hàm lượng carbon hoàn toàn giống nhau",
        "Gang không chứa carbon, thép chứa $10\\%$ C",
        "Gang chứa $2\\%\\text{–}5\\%$ C, còn thép chứa dưới $2\\%$ C",
        "Thép chứa $2\\%\\text{–}5\\%$ C, còn gang chứa dưới $2\\%$ C"
      ],
      "ans": 2,
      "exp": "Gang chứa 2–5% C (cứng nhưng giòn); thép chứa dưới 2% C (cứng, dẻo dai, đàn hồi, chịu lực tốt)."
    },
    {
      "id": "b20_mc06",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Hợp kim <strong>Duralumin</strong> (nhẹ, bền, dùng chế tạo vỏ máy bay, tên lửa, khung ô tô) có kim loại cơ bản là kim loại nào?",
      "opts": [
        "Sắt (Fe)",
        "Nhôm (Al)",
        "Chì (Pb)",
        "Đồng (Cu)"
      ],
      "ans": 1,
      "exp": "Duralumin là hợp kim của nhôm (Al) với Cu, Mg, Mn... vừa nhẹ vừa có độ bền cơ học rất cao."
    },
    {
      "id": "b20_mc07",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Thép không gỉ (<strong>Inox</strong>) có khả năng chống ăn mòn rất tốt thường được bổ sung thêm hai kim loại chính nào vào sắt và carbon?",
      "opts": [
        "Bạc (Ag) và Vàng (Au)",
        "Chì (Pb) và Thủy ngân (Hg)",
        "Chromium (Cr) và Nickel",
        "Natri (Na) và Kali (K)"
      ],
      "ans": 2,
      "exp": "Inox là hợp kim của Fe–C với Cr và Ni giúp tạo lớp màng thụ động chống gỉ sét vượt trội."
    },
    {
      "id": "b20_mc08",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tự nhiên, kim loại nào sau đây thường tồn tại chủ yếu ở dạng <strong>đơn chất tự do</strong> nhờ tính trơ hóa học rất cao?",
      "opts": [
        "Nhôm (Al)",
        "Sắt (Fe)",
        "Vàng (Au)",
        "Natri (Na)"
      ],
      "ans": 2,
      "exp": "Vàng (Au) và Bạch kim (Pt) rất kém hoạt động nên thường gặp ở dạng đơn chất trong tự nhiên."
    },
    {
      "id": "b20_mc09",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong bể điện phân nóng chảy $\\ce{Al2O3}$ sản xuất nhôm, chất <strong>cryolite ($\\ce{Na3AlF6}$)</strong> được trộn thêm nhằm mục đích chính nào?",
      "opts": [
        "Tạo hợp kim với nhôm ở đáy bể",
        "Làm tăng nhiệt độ nóng chảy của $\\ce{Al2O3}$ lên $3000^\\circ\\text{C}$",
        "Hạ $t^\\circ_{nc}$ của $\\ce{Al2O3}$ từ $2050^\\circ\\text{C}$ xuống $950^\\circ\\text{C}$",
        "Đóng vai trò chất khử trực tiếp thay cho dòng điện"
      ],
      "ans": 2,
      "exp": "Cryolite hạ $t^\\circ_{nc}$ giúp tiết kiệm năng lượng, tăng độ dẫn điện và nổi lên trên ngăn Al nóng chảy bị oxi hóa.",
      "svg": "chem_al_electrolysis"
    },
    {
      "id": "b20_mc10",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong lò cao luyện gang, <strong>đá vôi ($\\ce{CaCO3}$)</strong> được nạp cùng quặng sắt và than cốc có vai trò chính gì?",
      "opts": [
        "Làm giảm nhiệt độ trong lò cao xuống $100^\\circ\\text{C}$",
        "Tạo ra khí HCl làm sạch quặng sắt",
        "Tạo CaO kết hợp $\\ce{SiO2}$ thành xỉ $\\ce{CaSiO3}$",
        "Cung cấp khí oxygen để đốt cháy sắt"
      ],
      "ans": 2,
      "exp": "$\\ce{CaCO3 ->[t^\\circ] CaO + CO2}$; $\\ce{CaO + SiO2 ->[t^\\circ] CaSiO3}$ (xỉ nhẹ hơn nổi lên ngăn gang lỏng bị oxi hóa lại).",
      "svg": "chem_blast_furnace"
    },
    {
      "id": "b20_mc11",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "TH",
      "q": "Nguyên tắc cơ bản của quá trình <strong>luyện thép từ gang lỏng</strong> trong lò thổi oxygen là gì?",
      "opts": [
        "Đun gang lỏng với nước đá để làm giòn",
        "Điện phân dung dịch muối sắt",
        "Thổi $\\ce{O2}$ vào gang lỏng giảm C xuống dưới $2\\%$",
        "Trộn thêm thật nhiều than cốc vào gang để tăng hàm lượng carbon lên $10\\%$"
      ],
      "ans": 2,
      "exp": "Luyện thép là oxi hóa bớt C (thành $\\ce{CO2}$) và các tạp chất Si, Mn, S, P ra khỏi gang lỏng."
    },
    {
      "id": "b20_mc12",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "TH",
      "q": "Để tách kim loại kẽm (Zn) từ quặng <strong>sphalerite</strong> (chứa chủ yếu $\\ce{ZnS}$), công nghiệp thực hiện lần lượt 2 giai đoạn phản ứng nào?",
      "opts": [
        "(1) Điện phân nóng chảy $\\ce{ZnS}$; (2) Nung với đá vôi",
        "(1) Hòa tan $\\ce{ZnS}$ vào nước; (2) Lọc lấy Zn",
        "(1) Cho $\\ce{ZnS}$ tác dụng với Cu; (2) Chưng cất",
        "(1) Đốt $\\ce{ZnS}$ tạo $\\ce{ZnO}$; (2) Khử $\\ce{ZnO}$ bằng C"
      ],
      "ans": 3,
      "exp": "Chuyển muối sulfide thành oxide ZnO bằng cách đốt trong không khí, sau đó nhiệt luyện ZnO bằng carbon."
    },
    {
      "id": "b20_mc13",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong lò cao luyện gang, chất khử trực tiếp khử $\\ce{Fe2O3}$ thành sắt lỏng ở vùng nhiệt độ $400\\text{–}800^\\circ\\text{C}$ chủ yếu là khí nào?",
      "opts": [
        "Khí carbon dioxide ($\\ce{CO2}$)",
        "Khí oxygen ($\\ce{O2}$)",
        "Khí nitrogen ($\\ce{N2}$)",
        "Khí carbon monoxide ($\\ce{CO}$)"
      ],
      "ans": 3,
      "exp": "Than cốc cháy tạo $\\ce{CO2}$, sau đó $\\ce{CO2 + C ->[t^\\circ] 2CO}$; chính khí CO khử $\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2}$."
    },
    {
      "id": "b20_mc14",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "VD",
      "q": "Khử hoàn toàn $16\\text{ g}$ $\\ce{Fe2O3}$ ($M = 160$) bằng khí CO dư ở nhiệt độ cao. Khối lượng kim loại sắt (Fe = 56) thu được là bao nhiêu?",
      "opts": [
        "$22,4\\text{ g}$",
        "$5,6\\text{ g}$",
        "$16,8\\text{ g}$",
        "$11,2\\text{ g}$"
      ],
      "ans": 3,
      "exp": "$n_{\\ce{Fe2O3}} = 16/160 = 0,1\\text{ mol}$. PTHH: $\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2} \\Rightarrow n_{\\ce{Fe}} = 0,2\\text{ mol} \\Rightarrow m_{\\ce{Fe}} = 0,2 \\cdot 56 = 11,2\\text{ g}$."
    },
    {
      "id": "b20_mc15",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "VD",
      "q": "Điện phân nóng chảy hoàn toàn $102\\text{ tấn}$ $\\ce{Al2O3}$ ($M = 102$) với hiệu suất đạt $80\\%$. Khối lượng nhôm (Al = 27) thu được là bao nhiêu tấn?",
      "opts": [
        "$54,0\\text{ tấn}$",
        "$43,2\\text{ tấn}$",
        "$67,5\\text{ tấn}$",
        "$21,6\\text{ tấn}$"
      ],
      "ans": 1,
      "exp": "$\\ce{2Al2O3 -> 4Al + 3O2}$. Lí thuyết $102\\text{ tấn }\\ce{Al2O3}$ cho $54\\text{ tấn Al}$. Với $H = 80\\%$: $m_{\\ce{Al}} = 54 \\cdot 0,8 = 43,2\\text{ tấn}$."
    },
    {
      "id": "b20_mc16",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "VD",
      "q": "Từ $1\\text{ tấn}$ quặng hematite chứa $80\\%$ $\\ce{Fe2O3}$ (còn lại là tạp chất không chứa sắt), với hiệu suất cả quá trình luyện sắt đạt $90\\%$, khối lượng sắt nguyên chất thu được là bao nhiêu kg?",
      "opts": [
        "$560\\text{ kg}$",
        "$700\\text{ kg}$",
        "$504\\text{ kg}$",
        "$448\\text{ kg}$"
      ],
      "ans": 2,
      "exp": "$m_{\\ce{Fe2O3}} = 800\\text{ kg}$. Theo lí thuyết $m_{\\ce{Fe}} = 800 \\cdot \\frac{112}{160} = 560\\text{ kg}$. Với $H = 90\\%$: $m_{\\ce{Fe}} = 560 \\cdot 0,9 = 504\\text{ kg}$."
    },
    {
      "id": "b20_mc17",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Quặng <strong>bauxite</strong> có thành phần hóa học chính là hợp chất nào, dùng làm nguyên liệu tách nhôm?",
      "opts": [
        "Calcium carbonate ($\\ce{CaCO3}$)",
        "Iron(III) oxide ($\\ce{Fe2O3}$)",
        "Aluminium oxide ($\\ce{Al2O3}$)",
        "Zinc sulfide ($\\ce{ZnS}$)"
      ],
      "ans": 2,
      "exp": "Quặng bauxite giàu $\\ce{Al2O3}$, dùng để điện phân nóng chảy tách Al."
    },
    {
      "id": "b20_mc18",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "NB",
      "q": "Hợp kim nào sau đây có thành phần chính là sắt và carbon ($< 2\\%$ C) kết hợp thêm <strong>Cr và Ni</strong> giúp chống gỉ rất tốt?",
      "opts": [
        "Gang trắng",
        "Đồng thau",
        "Thép không gỉ",
        "Duralumin"
      ],
      "ans": 2,
      "exp": "Inox (thép không gỉ) chứa Fe–C cùng Cr và Ni tạo lớp màng thụ động chống ăn mòn."
    },
    {
      "id": "b20_mc19",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong phương pháp nhiệt luyện tách sắt từ $\\ce{Fe2O3}$ bằng khí CO ($\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2}$), chất đóng vai trò <strong>chất khử</strong> (chiếm oxygen) là chất nào?",
      "opts": [
        "Khí $\\ce{CO2}$",
        "Đá vôi ($\\ce{CaCO3}$)",
        "Sắt (Fe)",
        "Khí carbon monoxide"
      ],
      "ans": 3,
      "exp": "Khí CO chiếm oxygen của $\\ce{Fe2O3}$ chuyển thành $\\ce{CO2}$ nên CO là chất khử."
    },
    {
      "id": "b20_mc20",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao hợp kim <strong>Duralumin</strong> (hợp kim của nhôm) lại được ưu tiên dùng chế tạo vỏ máy bay và khung tàu cao tốc thay vì dùng nhôm nguyên chất?",
      "opts": [
        "Vì nhôm nguyên chất không dẫn điện",
        "Nhẹ tương đương nhôm nhưng cứng và bền hơn rất nhiều",
        "Vì Duralumin nặng gấp 5 lần sắt",
        "Vì Duralumin rẻ hơn cát xây dựng"
      ],
      "ans": 1,
      "exp": "Nhôm nguyên chất khá mềm; pha thêm Cu, Mg, Mn tạo Duralumin tăng vượt trội độ bền cơ học mà vẫn giữ được đặc tính siêu nhẹ."
    },
    {
      "id": "b20_mc21",
      "lessonId": "b20",
      "type": "mc",
      "lvl": "VD",
      "q": "Khử hoàn toàn $8,1\\text{ g}$ $\\ce{ZnO}$ ($M = 81$) bằng bột carbon dư ở nhiệt độ cao ($\\ce{ZnO + C ->[t^\\circ] Zn + CO ^}$). Thể tích khí CO thu được ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$1,240\\text{ L}$",
        "$7,437\\text{ L}$",
        "$4,958\\text{ L}$",
        "$2,479\\text{ L}$"
      ],
      "ans": 3,
      "exp": "$n_{\\ce{ZnO}} = 8,1/81 = 0,1\\text{ mol} = n_{\\ce{CO}} \\Rightarrow V_{\\ce{CO}} = 0,1 \\cdot 24,79 = 2,479\\text{ L}$."
    },
    {
      "id": "b20_tf01",
      "lessonId": "b20",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát sơ đồ Lò cao luyện gang từ quặng hematite ($\\ce{Fe2O3}$):",
      "stmts": [
        {
          "t": "Lớp xỉ $\\ce{CaSiO3}$ nặng hơn gang lỏng nên chìm xuống dưới đáy lò cao.",
          "a": false
        },
        {
          "t": "Nguyên liệu nạp vào đỉnh lò cao gồm quặng sắt ($\\ce{Fe2O3}$), than cốc (C) và đá vôi ($\\ce{CaCO3}$).",
          "a": true
        },
        {
          "t": "Gang lỏng thu được có chứa từ $2\\%$ đến $5\\%$ carbon và một ít tạp chất Si, Mn, S, P.",
          "a": true
        },
        {
          "t": "Khí CO sinh ra trong lò đóng vai trò chất khử chuyển $\\ce{Fe2O3}$ thành Fe.",
          "a": true
        }
      ],
      "exp": "Xỉ $\\ce{CaSiO3}$ NHẸ hơn gang lỏng nên nổi lên phía trên bảo vệ gang lỏng không bị oxi hóa lại.",
      "svg": "chem_blast_furnace"
    },
    {
      "id": "b20_tf02",
      "lessonId": "b20",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát sơ đồ bể điện phân nóng chảy $\\ce{Al2O3}$ sản xuất nhôm trong công nghiệp:",
      "stmts": [
        {
          "t": "Nhôm lỏng nặng hơn hỗn hợp điện phân nên chìm xuống đáy bể (cực âm).",
          "a": true
        },
        {
          "t": "Có thể thay phương pháp điện phân nóng chảy bằng cách dùng khí CO khử $\\ce{Al2O3}$ ở nhiệt độ cao để tiết kiệm chi phí.",
          "a": false
        },
        {
          "t": "Ở cực dương (điện cực than chì) thoát ra khí oxygen $\\ce{O2}$ (làm ăn mòn dần cực dương thành $\\ce{CO, CO2}$).",
          "a": true
        },
        {
          "t": "Phương trình phản ứng là $\\ce{2Al2O3 ->[\\text{đpnc, cryolite}] 4Al + 3O2 ^}$.",
          "a": true
        }
      ],
      "exp": "Al là kim loại hoạt động mạnh, $\\ce{Al2O3}$ rất bền nhiệt nên CO không thể khử được $\\ce{Al2O3}$ thành Al.",
      "svg": "chem_al_electrolysis"
    },
    {
      "id": "b20_tf03",
      "lessonId": "b20",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh tính chất và ứng dụng của các hợp kim thông dụng:",
      "stmts": [
        {
          "t": "Hợp kim thường có độ cứng, độ bền cơ học và khả năng chống ăn mòn vượt trội hơn kim loại nguyên chất.",
          "a": true
        },
        {
          "t": "Inox có thành phần chính là nhôm và đồng nên hoàn toàn không bị nam châm hút và nhẹ hơn gỗ.",
          "a": false
        },
        {
          "t": "Thép dẻo, đàn hồi và chịu lực tốt nên dùng làm cốt thép xây dựng, đường ray, vỏ tàu, khung cầu.",
          "a": true
        },
        {
          "t": "Gang cứng và giòn, dễ đúc nên thường dùng đúc bệ máy, nắp cống, ống dẫn nước lớn.",
          "a": true
        }
      ],
      "exp": "Inox là hợp kim thép không gỉ có kim loại cơ bản là sắt (Fe) pha Cr và Ni."
    },
    {
      "id": "b20_tf04",
      "lessonId": "b20",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét tác động môi trường và giải pháp bền vững trong công nghiệp luyện kim:",
      "stmts": [
        {
          "t": "Lò cao luyện gang phát thải lượng lớn khí $\\ce{CO2}$ góp phần gây hiệu ứng nhà kính.",
          "a": true
        },
        {
          "t": "Hợp kim sau khi hư hỏng hoàn toàn không thể tái chế nấu chảy lại thành vật liệu mới.",
          "a": false
        },
        {
          "t": "Tái chế phế liệu nhôm giúp tiết kiệm tới ~$95\\%$ điện năng so với điện phân nóng chảy quặng bauxite mới.",
          "a": true
        },
        {
          "t": "Đốt quặng sphalerite ($\\ce{ZnS}$) giải phóng khí $\\ce{SO2}$ cần được thu hồi xử lí (VD: sản xuất $\\ce{H2SO4}$) để tránh gây mưa acid.",
          "a": true
        }
      ],
      "exp": "Phế liệu thép, nhôm, đồng đều có thể thu gom, phân loại và nấu chảy tái chế rất hiệu quả."
    },
    {
      "id": "b20_sa01",
      "lessonId": "b20",
      "type": "sa",
      "lvl": "NB",
      "q": "Hàm lượng phần trăm tối đa của nguyên tố Carbon (C) trong hợp kim <strong>thép</strong> là nhỏ hơn bao nhiêu phần trăm (%)?",
      "ans": "2",
      "exp": "Thép chứa dưới 2% C; gang chứa từ 2% đến 5% C.",
      "unit": "%"
    },
    {
      "id": "b20_sa02",
      "lessonId": "b20",
      "type": "sa",
      "lvl": "TH",
      "q": "Tổng hệ số cân bằng tối giản của các chất trong phương trình điện phân $\\ce{2Al2O3 -> 4Al + 3O2}$ bằng bao nhiêu?",
      "ans": "9",
      "exp": "Tổng hệ số $= 2 + 4 + 3 = 9$."
    },
    {
      "id": "b20_sa03",
      "lessonId": "b20",
      "type": "sa",
      "lvl": "TH",
      "q": "Khử hoàn toàn $16,2\\text{ g}$ $\\ce{ZnO}$ ($M = 81$) bằng carbon dư ở nhiệt độ cao thu được bao nhiêu gam kim loại kẽm (Zn = 65)?",
      "ans": "13",
      "exp": "$n_{\\ce{ZnO}} = 16,2/81 = 0,2\\text{ mol} = n_{\\ce{Zn}} \\Rightarrow m_{\\ce{Zn}} = 0,2 \\cdot 65 = 13\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b20_sa04",
      "lessonId": "b20",
      "type": "sa",
      "lvl": "TH",
      "q": "Khử hoàn toàn $16\\text{ g}$ $\\ce{Fe2O3}$ ($M = 160$) bằng khí CO dư, thể tích khí $\\ce{CO2}$ thoát ra ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu lít (làm tròn 2 chữ số thập phân)?",
      "ans": "7,44",
      "exp": "$n_{\\ce{Fe2O3}} = 0,1\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 0,3\\text{ mol} \\Rightarrow V = 0,3 \\cdot 24,79 = 7,437 \\approx 7,44\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b20_sa05",
      "lessonId": "b20",
      "type": "sa",
      "lvl": "VD",
      "q": "Điện phân nóng chảy hoàn toàn $20,4\\text{ tấn}$ $\\ce{Al2O3}$ ($M = 102$, hiệu suất $100\\%$) thu được bao nhiêu tấn nhôm (Al = 27)?",
      "ans": "10,8",
      "exp": "$m_{\\ce{Al}} = 20,4 \\cdot \\frac{54}{102} = 10,8\\text{ tấn}$.",
      "unit": "tấn"
    },
    {
      "id": "b20_sa06",
      "lessonId": "b20",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $19,4\\text{ g}$ $\\ce{ZnS}$ ($M = 97$) trong không khí dư. Tính thể tích khí $\\ce{SO2}$ thu được ở đkc ($24,79\\text{ L/mol}$, làm tròn 2 chữ số thập phân, đơn vị L).",
      "ans": "4,96",
      "exp": "$n_{\\ce{ZnS}} = 19,4/97 = 0,2\\text{ mol} = n_{\\ce{SO2}} \\Rightarrow V = 0,2 \\cdot 24,79 = 4,958 \\approx 4,96\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b20_es01",
      "lessonId": "b20",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu phương pháp tách kim loại trong công nghiệp đối với Nhôm (từ $\\ce{Al2O3}$), Sắt (từ $\\ce{Fe2O3}$) và Kẽm (từ $\\ce{ZnS}$). Viết đầy đủ các phương trình hóa học minh họa.",
      "rubric": [
        {
          "step": "Tách Al (điện phân nóng chảy): $\\ce{2Al2O3 ->[\\text{đpnc, cryolite}] 4Al + 3O2 ^}$.",
          "pts": 0.35
        },
        {
          "step": "Tách Fe (nhiệt luyện): $\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2}$.",
          "pts": 0.3
        },
        {
          "step": "Tách Zn (đốt quặng rồi nhiệt luyện): $\\ce{2ZnS + 3O2 ->[t^\\circ] 2ZnO + 2SO2 ^}$; $\\ce{ZnO + C ->[t^\\circ] Zn + CO ^}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b20_es02",
      "lessonId": "b20",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt <strong>gang</strong> và <strong>thép</strong> về thành phần carbon, tính chất cơ học và ứng dụng. Nêu ngắn gọn nguyên tắc luyện thép từ gang.",
      "rubric": [
        {
          "step": "Gang: chứa 2–5% C, cứng nhưng giòn, dễ đúc (làm bệ máy, nắp cống).",
          "pts": 0.35
        },
        {
          "step": "Thép: chứa dưới 2% C, cứng, dẻo dai, đàn hồi, chịu lực tốt (xây dựng, cầu đường, cơ khí).",
          "pts": 0.35
        },
        {
          "step": "Nguyên tắc luyện thép: Thổi khí $\\ce{O2}$ vào gang lỏng ở nhiệt độ cao để oxi hóa giảm hàm lượng C xuống dưới 2% và loại bỏ tạp chất Si, Mn, S, P.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b20_es03",
      "lessonId": "b20",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Giải thích 2 vai trò quan trọng trong sản xuất kim loại:<br/>a) Vai trò của <strong>cryolite</strong> trong bể điện phân nóng chảy $\\ce{Al2O3}$.<br/>b) Vai trò của <strong>đá vôi ($\\ce{CaCO3}$)</strong> trong lò cao luyện gang.",
      "rubric": [
        {
          "step": "a) Cryolite giúp hạ nhiệt độ nóng chảy của $\\ce{Al2O3}$ từ ~$2050^\\circ\\text{C}$ xuống ~$950^\\circ\\text{C}$ (tiết kiệm điện), tăng độ dẫn điện và tạo lớp nổi bảo vệ nhôm lỏng.",
          "pts": 0.5
        },
        {
          "step": "b) Đá vôi phân hủy tạo $\\ce{CaO}$ ($\\ce{CaCO3 -> CaO + CO2}$), sau đó $\\ce{CaO + SiO2 -> CaSiO3}$ (xỉ) nổi lên mặt gang lỏng để tách tạp chất đất đá và ngăn gang bị oxi hóa lại.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b20_es04",
      "lessonId": "b20",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một nhà máy luyện gang sử dụng $200\\text{ tấn}$ quặng hematite chứa $80\\%$ $\\ce{Fe2O3}$ để sản xuất gang loại chứa $96\\%$ sắt nguyên chất. Biết hiệu suất của cả quá trình sản xuất đạt $90\\%$. Tính khối lượng gang (theo tấn) thu được.",
      "rubric": [
        {
          "step": "Khối lượng $\\ce{Fe2O3}$ có trong quặng: $m_{\\ce{Fe2O3}} = 200 \\cdot 80\\% = 160\\text{ tấn}$.",
          "pts": 0.3
        },
        {
          "step": "Khối lượng Fe thực tế thu được ($H = 90\\%$): $m_{\\ce{Fe}} = 160 \\cdot \\frac{112}{160} \\cdot 90\\% = 100,8\\text{ tấn}$.",
          "pts": 0.4
        },
        {
          "step": "Khối lượng gang (chứa $96\\%$ Fe): $m_{\\text{gang}} = \\frac{100,8}{0,96} = 105\\text{ tấn}$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b21": [
    {
      "id": "b21_mc01",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Dạng thù hình nào của <strong>Carbon (C)</strong> có bề mặt xốp, khả năng hấp phụ mạnh nên được dùng làm lõi lọc nước, khử mùi và mặt nạ phòng độc?",
      "opts": [
        "Khí carbonic",
        "Kim cương",
        "Đá vôi",
        "Than hoạt tính"
      ],
      "ans": 3,
      "exp": "Than hoạt tính có cấu trúc vi xốp diện tích bề mặt cực lớn, hấp phụ tốt chất màu, chất mùi và khí độc."
    },
    {
      "id": "b21_mc02",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Dạng thù hình nào của Carbon có <strong>độ cứng lớn nhất</strong> trong tự nhiên nên được dùng làm đầu mũi khoan, dao cắt kính và trang sức quý?",
      "opts": [
        "Than củi",
        "Than đá",
        "Than chì (graphite)",
        "Kim cương"
      ],
      "ans": 3,
      "exp": "Kim cương có cấu trúc tinh thể tứ diện cực bền, độ cứng cao nhất (10/10 thang Mohs)."
    },
    {
      "id": "b21_mc03",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Phi kim nào sau đây (ở dạng thù hình đặc biệt) có khả năng <strong>dẫn điện tốt</strong> nên được dùng làm điện cực và lõi pin?",
      "opts": [
        "Khí oxygen ($\\ce{O2}$)",
        "Photpho trắng (P)",
        "Lưu huỳnh (S)",
        "Than chì"
      ],
      "ans": 3,
      "exp": "Ngoại lệ quan trọng: Hầu hết phi kim không dẫn điện, trừ than chì dẫn điện tốt."
    },
    {
      "id": "b21_mc04",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Ứng dụng công nghiệp quan trọng nhất của đơn chất <strong>Lưu huỳnh (S)</strong> là gì?",
      "opts": [
        "Làm dây dẫn điện cao áp",
        "Chế tạo vi mạch bán dẫn",
        "Khử trùng nước máy sinh hoạt",
        "Sản xuất $\\ce{H2SO4}$ và lưu hóa cao su"
      ],
      "ans": 3,
      "exp": "Phần lớn lưu huỳnh dùng sản xuất $\\ce{H2SO4}$, lưu hóa cao su (tăng độ bền đàn hồi) và làm diêm/thuốc trừ nấm."
    },
    {
      "id": "b21_mc05",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Đơn chất phi kim nào sau đây được dùng rộng rãi để <strong>khử trùng nước sinh hoạt</strong>, tẩy trắng vải sợi và sản xuất nhựa PVC, nước Javel?",
      "opts": [
        "Chlorine ($\\ce{Cl2}$)",
        "Lưu huỳnh (S)",
        "Carbon (C)",
        "Nitrogen ($\\ce{N2}$)"
      ],
      "ans": 0,
      "exp": "Chlorine ($\\ce{Cl2}$) có tính oxi hóa mạnh, diệt khuẩn tốt, dùng xử lí nước sạch, sản xuất Javel ($\\ce{NaClO}$) và nhựa PVC."
    },
    {
      "id": "b21_mc06",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở điều kiện thường, đơn chất phi kim duy nhất tồn tại ở <strong>thể lỏng</strong> (màu nâu đỏ) là chất nào?",
      "opts": [
        "Lưu huỳnh (S)",
        "Chlorine ($\\ce{Cl2}$)",
        "Bromine ($\\ce{Br2}$)",
        "Iodine ($\\ce{I2}$)"
      ],
      "ans": 2,
      "exp": "Phi kim tồn tại đủ 3 thể: rắn (C, S, P, $\\ce{I2}$), lỏng ($\\ce{Br2}$), khí ($\\ce{O2, N2, Cl2, H2}$)."
    },
    {
      "id": "b21_mc07",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi tham gia phản ứng hóa học giữa kim loại và phi kim (tạo hợp chất ion), xu hướng trao đổi electron cơ bản là gì?",
      "opts": [
        "Cả hai đều chỉ nhường electron",
        "Cả hai đều không trao đổi electron",
        "Kim loại nhường electron tạo ion dương; phi kim nhận electron tạo ion âm",
        "Kim loại nhận electron tạo ion âm; phi kim nhường electron tạo ion dương"
      ],
      "ans": 2,
      "exp": "VD: $\\ce{Na -> Na+ + 1e}$ (ion dương) và $\\ce{Cl + 1e -> Cl-}$ (ion âm) tạo muối $\\ce{NaCl}$.",
      "svg": "chem_metal_nonmetal"
    },
    {
      "id": "b21_mc08",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi tác dụng với khí oxygen ($\\ce{O2}$), phi kim (như C, S, P) thường tạo ra loại oxide nào sau đây?",
      "opts": [
        "Dung dịch kiềm",
        "Oxide base (VD: $\\ce{Na2O, CuO}$)",
        "Kim loại nguyên chất",
        "Oxide acid"
      ],
      "ans": 3,
      "exp": "Phi kim + $\\ce{O2}$ thường tạo oxide acid; kim loại + $\\ce{O2}$ thường tạo oxide base.",
      "svg": "chem_metal_nonmetal"
    },
    {
      "id": "b21_mc09",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh tính chất vật lí chung giữa <strong>phi kim</strong> và <strong>kim loại</strong>, nhận xét nào sau đây là đúng?",
      "opts": [
        "Phi kim luôn dẫn điện và dẫn nhiệt tốt hơn kim loại",
        "Thường cách điện, không ánh kim, $t^\\circ_{nc}$ thấp hơn",
        "Phi kim luôn có tính dẻo rất cao, dễ kéo sợi",
        "Tất cả các phi kim đều có nhiệt độ nóng chảy cao hơn sắt"
      ],
      "ans": 1,
      "exp": "Phi kim rắn thường giòn, hầu hết cách điện (trừ than chì), $t^\\circ_{nc}$ và khối lượng riêng nhỏ hơn đa số kim loại."
    },
    {
      "id": "b21_mc10",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi cho khí chlorine ($\\ce{Cl2}$) tác dụng với dung dịch NaOH ở nhiệt độ thường tạo ra <strong>nước Javel</strong> dùng tẩy rửa và sát khuẩn. Thành phần hóa học của nước Javel là dung dịch chứa:",
      "opts": [
        "$\\ce{Na2CO3}$ và $\\ce{NaCl}$",
        "$\\ce{NaCl}$ và $\\ce{HCl}$",
        "$\\ce{NaCl}$ và $\\ce{NaClO}$",
        "$\\ce{Na2SO4}$ và $\\ce{NaOH}$"
      ],
      "ans": 2,
      "exp": "PTHH: $\\ce{Cl2 + 2NaOH -> NaCl + NaClO + H2O}$ (muối $\\ce{NaClO}$ có tính oxi hóa mạnh giúp tẩy màu, diệt khuẩn)."
    },
    {
      "id": "b21_mc11",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "TH",
      "q": "Dãy các oxide nào sau đây gồm toàn <strong>oxide acid</strong> (tạo thành từ phi kim)?",
      "opts": [
        "$\\ce{CO2, SO2, SO3, P2O5}$",
        "$\\ce{CO2, CaO, SO2, MgO}$",
        "$\\ce{CaO, Na2O, CuO, Fe2O3}$",
        "$\\ce{Na2O, K2O, SO3, BaO}$"
      ],
      "ans": 0,
      "exp": "$\\ce{CO2, SO2, SO3, P2O5}$ đều là oxide acid tạo bởi các phi kim C, S, P."
    },
    {
      "id": "b21_mc12",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đốt cháy một mẫu chất rắn X màu vàng trong bình khí oxygen thấy ngọn lửa màu xanh mờ và sinh ra khí Y có mùi hắc, làm đổi màu giấy quỳ tím ẩm sang đỏ. X và Y lần lượt là:",
      "opts": [
        "Lưu huỳnh (S) và sulfur dioxide ($\\ce{SO2}$)",
        "Sắt (Fe) và $\\ce{Fe3O4}$",
        "Đồng (Cu) và $\\ce{CuO}$",
        "Carbon (C) và carbon monoxide (CO)"
      ],
      "ans": 0,
      "exp": "$\\ce{S + O2 ->[t^\\circ] SO2}$; khí $\\ce{SO2}$ tan trong nước tạo $\\ce{H2SO3}$ làm đỏ quỳ tím ẩm."
    },
    {
      "id": "b21_mc13",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong mặt nạ phòng độc hoặc máy lọc không khí gia đình thường có một lớp màng chứa <strong>than hoạt tính</strong>?",
      "opts": [
        "Vì than hoạt tính tỏa ra khí chlorine diệt mùi",
        "Vì than hoạt tính có độ cứng như kim cương",
        "Cấu trúc xốp giúp hấp phụ giữ lại khí độc và mùi",
        "Vì than hoạt tính phản ứng nổ với mọi khí độc"
      ],
      "ans": 2,
      "exp": "Cơ chế vật lí của than hoạt tính là sự hấp phụ bề mặt nhờ hệ thống mao quản siêu nhỏ."
    },
    {
      "id": "b21_mc14",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $6,4\\text{ g}$ bột lưu huỳnh (S = 32) trong bình khí oxygen dư. Thể tích khí $\\ce{SO2}$ thu được ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$2,479\\text{ L}$",
        "$4,480\\text{ L}$",
        "$4,958\\text{ L}$",
        "$7,437\\text{ L}$"
      ],
      "ans": 2,
      "exp": "$n_{\\ce{S}} = 6,4/32 = 0,2\\text{ mol}$. $\\ce{S + O2 ->[t^\\circ] SO2} \\Rightarrow n_{\\ce{SO2}} = 0,2\\text{ mol} \\Rightarrow V = 0,2 \\cdot 24,79 = 4,958\\text{ L}$."
    },
    {
      "id": "b21_mc15",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $2,479\\text{ L}$ khí chlorine ($\\ce{Cl2}$, ở đkc) tác dụng hoàn toàn với kim loại Natri (Na) dư. Khối lượng muối ăn $\\ce{NaCl}$ ($M = 58,5$) tạo thành là bao nhiêu?",
      "opts": [
        "$11,7\\text{ g}$",
        "$5,85\\text{ g}$",
        "$23,4\\text{ g}$",
        "$17,55\\text{ g}$"
      ],
      "ans": 0,
      "exp": "$n_{\\ce{Cl2}} = 2,479/24,79 = 0,1\\text{ mol}$. $\\ce{2Na + Cl2 ->[t^\\circ] 2NaCl} \\Rightarrow n_{\\ce{NaCl}} = 0,2\\text{ mol} \\Rightarrow m = 0,2 \\cdot 58,5 = 11,7\\text{ g}$."
    },
    {
      "id": "b21_mc16",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "VD",
      "q": "Hấp thụ hoàn toàn khí $\\ce{CO2}$ sinh ra khi đốt cháy $3,6\\text{ g}$ carbon (C = 12) vào dung dịch nước vôi trong $\\ce{Ca(OH)2}$ dư. Khối lượng kết tủa trắng $\\ce{CaCO3}$ ($M = 100$) thu được là bao nhiêu?",
      "opts": [
        "$15\\text{ g}$",
        "$12\\text{ g}$",
        "$60\\text{ g}$",
        "$30\\text{ g}$"
      ],
      "ans": 3,
      "exp": "$n_{\\ce{C}} = 3,6/12 = 0,3\\text{ mol} = n_{\\ce{CO2}} = n_{\\ce{CaCO3}} \\Rightarrow m_{\\ce{CaCO3}} = 0,3 \\cdot 100 = 30\\text{ g}$."
    },
    {
      "id": "b21_mc17",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở điều kiện thường, đơn chất phi kim <strong>Lưu huỳnh (S)</strong> tồn tại ở trạng thái và màu sắc nào?",
      "opts": [
        "Chất khí, màu vàng lục, rất độc",
        "Chất lỏng, màu nâu đỏ",
        "Chất rắn, màu vàng, không tan trong nước",
        "Chất rắn, trong suốt cứng nhất tự nhiên"
      ],
      "ans": 2,
      "exp": "Lưu huỳnh là chất rắn màu vàng, không tan trong nước."
    },
    {
      "id": "b21_mc18",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "NB",
      "q": "Dạng đơn chất nào của Carbon mềm, màu đen xám và để lại vết đen trên giấy nên được dùng làm <strong>ruột bút chì</strong>?",
      "opts": [
        "Than chì",
        "Than hoạt tính",
        "Kim cương",
        "Khí $\\ce{CO2}$"
      ],
      "ans": 0,
      "exp": "Than chì có cấu trúc lớp dễ trượt lên nhau tạo vết đen trên giấy và dẫn điện tốt."
    },
    {
      "id": "b21_mc19",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đốt cháy một mẫu <strong>Carbon (C)</strong> trong khí oxygen dư rồi dẫn khí thu được vào nước vôi trong $\\ce{Ca(OH)2}$, hiện tượng xảy ra là:",
      "opts": [
        "Xuất hiện kết tủa màu nâu đỏ",
        "Không có hiện tượng gì",
        "Nước vôi trong chuyển sang màu xanh lam",
        "Nước vôi trong bị vẩn đục trắng"
      ],
      "ans": 3,
      "exp": "$\\ce{C + O2 ->[t^\\circ] CO2}$; $\\ce{CO2 + Ca(OH)2 -> CaCO3 v + H2O}$ làm đục nước vôi trong."
    },
    {
      "id": "b21_mc20",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong sản xuất cao su làm lốp xe ô tô, người ta thường cho thêm một lượng nhỏ <strong>lưu huỳnh (S)</strong> nung nóng (quá trình lưu hóa cao su) nhằm mục đích gì?",
      "opts": [
        "Làm cao su chuyển thành chất khí",
        "Làm cao su mất hoàn toàn tính đàn hồi",
        "Làm cao su tan nhanh trong nước",
        "Tăng độ đàn hồi, độ bền cơ học và chịu nhiệt"
      ],
      "ans": 3,
      "exp": "Lưu hóa cao su bằng lưu huỳnh tạo cầu nối giúp cao su bền chắc, chịu nhiệt tốt hơn nhiều."
    },
    {
      "id": "b21_mc21",
      "lessonId": "b21",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $0,2\\text{ mol}$ khí chlorine ($\\ce{Cl2}$) tác dụng hoàn toàn với dung dịch NaOH dư ở nhiệt độ thường để điều chế nước Javel ($\\ce{Cl2 + 2NaOH -> NaCl + NaClO + H2O}$). Số mol muối $\\ce{NaClO}$ tạo thành là bao nhiêu?",
      "opts": [
        "$0,6\\text{ mol}$",
        "$0,4\\text{ mol}$",
        "$0,1\\text{ mol}$",
        "$0,2\\text{ mol}$"
      ],
      "ans": 3,
      "exp": "Theo tỉ lệ phương trình $1 : 1$, $n_{\\ce{NaClO}} = n_{\\ce{Cl2}} = 0,2\\text{ mol}$."
    },
    {
      "id": "b21_tf01",
      "lessonId": "b21",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát bảng đối chiếu sự khác nhau giữa Kim loại và Phi kim:",
      "stmts": [
        {
          "t": "Tất cả các phi kim đều dẫn điện tốt hơn đồng và nhôm.",
          "a": false
        },
        {
          "t": "Ở điều kiện thường, phần lớn kim loại ở thể rắn (trừ Hg lỏng), còn phi kim tồn tại ở cả 3 thể rắn, lỏng, khí.",
          "a": true
        },
        {
          "t": "Oxide của kim loại thường là oxide base, còn oxide của phi kim thường là oxide acid.",
          "a": true
        },
        {
          "t": "Kim loại có xu hướng nhường electron tạo ion dương; phi kim có xu hướng nhận electron tạo ion âm.",
          "a": true
        }
      ],
      "exp": "Hầu hết phi kim không dẫn điện (ngoại lệ tiêu biểu dẫn điện được là than chì).",
      "svg": "chem_metal_nonmetal"
    },
    {
      "id": "b21_tf02",
      "lessonId": "b21",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét 3 dạng đơn chất của nguyên tố Carbon (Kim cương, Than chì, Than hoạt tính):",
      "stmts": [
        {
          "t": "Than chì mềm, màu đen xám, dẫn điện tốt nên dùng làm ruột bút chì và điện cực.",
          "a": true
        },
        {
          "t": "Kim cương rất cứng, trong suốt, không dẫn điện nên dùng làm mũi khoan, dao cắt kính, đồ trang sức.",
          "a": true
        },
        {
          "t": "Kim cương và than chì được cấu tạo từ hai nguyên tố hóa học hoàn toàn khác nhau.",
          "a": false
        },
        {
          "t": "Than hoạt tính có khả năng hấp phụ cao nên dùng khử mùi, lọc nước, làm mặt nạ phòng độc.",
          "a": true
        }
      ],
      "exp": "Kim cương và than chì đều là dạng thù hình của cùng một nguyên tố Carbon (C), chỉ khác nhau về cấu trúc mạng tinh thể."
    },
    {
      "id": "b21_tf03",
      "lessonId": "b21",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét ứng dụng và tính chất của Lưu huỳnh (S) và Chlorine ($\\ce{Cl2}$):",
      "stmts": [
        {
          "t": "Lưu huỳnh là chất rắn màu vàng, không tan trong nước, dùng để lưu hóa cao su và sản xuất $\\ce{H2SO4}$.",
          "a": true
        },
        {
          "t": "Chlorine là khí màu vàng lục, mùi xốc, rất độc, nặng hơn không khí ($M = 71 > 29$).",
          "a": true
        },
        {
          "t": "Trong nhà máy xử lí nước sạch, người ta dùng một lượng nhỏ khí chlorine (hoặc hợp chất chứa clo) để diệt khuẩn.",
          "a": true
        },
        {
          "t": "Có thể hít thở trực tiếp khí chlorine nguyên chất vì chlorine hoàn toàn vô hại với phổi người.",
          "a": false
        }
      ],
      "exp": "Khí chlorine rất độc, gây tổn thương nặng đường hô hấp nếu hít phải."
    },
    {
      "id": "b21_tf04",
      "lessonId": "b21",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét hai phản ứng: (1) $\\ce{4Na + O2 -> 2Na2O}$ rồi hòa tan $\\ce{Na2O}$ vào nước; (2) $\\ce{S + O2 ->[t^\\circ] SO2}$ rồi hòa tan $\\ce{SO2}$ vào nước:",
      "stmts": [
        {
          "t": "Dung dịch thu được ở thí nghiệm (2) chứa acid $\\ce{H2SO3}$, làm giấy quỳ tím chuyển màu đỏ.",
          "a": true
        },
        {
          "t": "Cả hai dung dịch sau phản ứng đều trung tính và không làm đổi màu quỳ tím.",
          "a": false
        },
        {
          "t": "Dung dịch thu được ở thí nghiệm (1) chứa base NaOH, làm giấy quỳ tím chuyển màu xanh.",
          "a": true
        },
        {
          "t": "Hai thí nghiệm trên minh họa rõ sự khác biệt về tính chất hóa học giữa oxide kim loại và oxide phi kim.",
          "a": true
        }
      ],
      "exp": "Oxide base tan tạo dung dịch kiềm (xanh quỳ); oxide acid tan tạo dung dịch acid (đỏ quỳ)."
    },
    {
      "id": "b21_sa01",
      "lessonId": "b21",
      "type": "sa",
      "lvl": "NB",
      "q": "Ở điều kiện thường, đơn chất phi kim tồn tại ở mấy trạng thái vật lí (rắn, lỏng, khí)?",
      "ans": "3",
      "exp": "Phi kim tồn tại ở cả 3 thể: rắn (C, S, P), lỏng ($\\ce{Br2}$) và khí ($\\ce{O2, N2, Cl2, H2}$).",
      "unit": "trạng thái"
    },
    {
      "id": "b21_sa02",
      "lessonId": "b21",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của khí chlorine ($\\ce{Cl2}$, biết Cl = 35,5) bằng bao nhiêu g/mol?",
      "ans": "71",
      "exp": "$M_{\\ce{Cl2}} = 35,5 \\times 2 = 71\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b21_sa03",
      "lessonId": "b21",
      "type": "sa",
      "lvl": "TH",
      "q": "Trong danh sách 5 chất: <em>kim cương, than chì, đồng, lưu huỳnh, nhôm</em> — có bao nhiêu chất <strong>dẫn điện tốt</strong>?",
      "ans": "3",
      "exp": "Đồng, nhôm (kim loại) và than chì (phi kim ngoại lệ) dẫn điện tốt $\\Rightarrow$ 3 chất.",
      "unit": "chất"
    },
    {
      "id": "b21_sa04",
      "lessonId": "b21",
      "type": "sa",
      "lvl": "TH",
      "q": "Đốt cháy hoàn toàn $3,2\\text{ g}$ lưu huỳnh (S = 32) trong bình khí oxygen dư thu được bao nhiêu gam khí $\\ce{SO2}$ ($M = 64$)?",
      "ans": "6,4",
      "exp": "$n_{\\ce{S}} = 0,1\\text{ mol} = n_{\\ce{SO2}} \\Rightarrow m_{\\ce{SO2}} = 0,1 \\cdot 64 = 6,4\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b21_sa05",
      "lessonId": "b21",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $3,7185\\text{ L}$ khí $\\ce{Cl2}$ (đkc, $24,79\\text{ L/mol}$) với bột sắt dư thu được bao nhiêu gam muối $\\ce{FeCl3}$ ($M = 162,5$)?",
      "ans": "16,25",
      "exp": "$n_{\\ce{Cl2}} = 3,7185/24,79 = 0,15\\text{ mol}$. $\\ce{2Fe + 3Cl2 -> 2FeCl3} \\Rightarrow n_{\\ce{FeCl3}} = 0,1\\text{ mol} \\Rightarrow m = 0,1 \\cdot 162,5 = 16,25\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b21_sa06",
      "lessonId": "b21",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $2,4\\text{ g}$ carbon (C = 12) trong không khí dư. Tính thể tích khí $\\ce{CO2}$ thu được ở đkc ($24,79\\text{ L/mol}$, làm tròn 2 chữ số thập phân, đơn vị L).",
      "ans": "4,96",
      "exp": "$n_{\\ce{C}} = 0,2\\text{ mol} = n_{\\ce{CO2}} \\Rightarrow V = 0,2 \\cdot 24,79 = 4,958 \\approx 4,96\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b21_es01",
      "lessonId": "b21",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu 2 ứng dụng thực tiễn tiêu biểu của mỗi phi kim sau: (a) Carbon (C), (b) Lưu huỳnh (S), (c) Chlorine ($\\ce{Cl2}$).",
      "rubric": [
        {
          "step": "(a) Carbon: than hoạt tính lọc nước/khử mùi/mặt nạ phòng độc; kim cương cắt kính/mũi khoan (hoặc than chì làm điện cực, ruột bút chì).",
          "pts": 0.35
        },
        {
          "step": "(b) Lưu huỳnh: sản xuất sulfuric acid ($\\ce{H2SO4}$), lưu hóa cao su (hoặc sản xuất diêm, thuốc trừ nấm).",
          "pts": 0.3
        },
        {
          "step": "(c) Chlorine: khử trùng nước sinh hoạt, sản xuất nước Javel / nhựa PVC / tẩy trắng bột giấy.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b21_es02",
      "lessonId": "b21",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày 4 điểm khác nhau cơ bản giữa <strong>kim loại</strong> và <strong>phi kim</strong> (2 điểm về tính chất vật lí và 2 điểm về tính chất hóa học).",
      "rubric": [
        {
          "step": "Vật lí 1: Kim loại dẫn điện/nhiệt tốt, có ánh kim, dẻo; phi kim hầu hết cách điện (trừ than chì), giòn, không ánh kim.",
          "pts": 0.25
        },
        {
          "step": "Vật lí 2: Kim loại chủ yếu thể rắn (trừ Hg), $t^\\circ_{nc}$ và khối lượng riêng lớn; phi kim đủ 3 thể rắn–lỏng–khí, $t^\\circ_{nc}$ và D thường nhỏ hơn.",
          "pts": 0.25
        },
        {
          "step": "Hóa học 1: Kim loại dễ nhường electron tạo ion dương; phi kim dễ nhận electron tạo ion âm.",
          "pts": 0.25
        },
        {
          "step": "Hóa học 2: Kim loại + $\\ce{O2}$ thường tạo oxide base; phi kim + $\\ce{O2}$ thường tạo oxide acid.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b21_es03",
      "lessonId": "b21",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Viết phương trình hóa học giải thích thí nghiệm phân biệt tính chất oxide kim loại và oxide phi kim: (1) Đốt cháy Mg trong $\\ce{O2}$ rồi cho sản phẩm vào nước có quỳ tím; (2) Đốt cháy S trong $\\ce{O2}$ rồi dẫn khí vào nước có quỳ tím.",
      "rubric": [
        {
          "step": "(1) $\\ce{2Mg + O2 ->[t^\\circ] 2MgO}$; MgO là oxide base (tác dụng nước rất ít hoặc dùng $\\ce{CaO + H2O -> Ca(OH)2}$ làm quỳ tím hóa xanh).",
          "pts": 0.5
        },
        {
          "step": "(2) $\\ce{S + O2 ->[t^\\circ] SO2}$; $\\ce{SO2 + H2O <=> H2SO3}$ là acid yếu làm quỳ tím hóa đỏ.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b21_es04",
      "lessonId": "b21",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Đốt cháy hoàn toàn $5,6\\text{ g}$ hỗn hợp bột gồm Carbon (C = 12) và Lưu huỳnh (S = 32) trong bình khí oxygen dư, thu được $7,437\\text{ L}$ hỗn hợp khí $\\ce{CO2}$ và $\\ce{SO2}$ ở đkc ($24,79\\text{ L/mol}$). Tính khối lượng mỗi phi kim trong hỗn hợp ban đầu.",
      "rubric": [
        {
          "step": "Đặt $n_{\\ce{C}} = x\\text{ mol}$, $n_{\\ce{S}} = y\\text{ mol}$. Các PTHH: $\\ce{C + O2 -> CO2}$ và $\\ce{S + O2 -> SO2}$.",
          "pts": 0.25
        },
        {
          "step": "Lập hệ phương trình: $12x + 32y = 5,6$ và $x + y = \\frac{7,437}{24,79} = 0,3$.",
          "pts": 0.4
        },
        {
          "step": "Giải hệ được $x = 0,2\\text{ mol}$ ($m_{\\ce{C}} = 2,4\\text{ g}$) và $y = 0,1\\text{ mol}$ ($m_{\\ce{S}} = 3,2\\text{ g}$).",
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
