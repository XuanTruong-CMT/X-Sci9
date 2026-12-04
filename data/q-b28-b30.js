/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 4 (Gói 5.10): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 28, Bài 29, Bài 30)
 * Đường dẫn: data/q-b28-b30.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b28": [
    {
      "id": "b28_mc01",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Về mặt hóa học, <strong>chất béo</strong> là hỗn hợp nhiều triester của các acid béo với chất nào sau đây?",
      "opts": [
        "Ethylic alcohol ($\\ce{C2H5OH}$)",
        "Glucose ($\\ce{C6H12O6}$)",
        "Acetic acid ($\\ce{CH3COOH}$)",
        "Glycerol ($\\ce{C3H5(OH)3}$)"
      ],
      "ans": 3,
      "exp": "Chất béo là triester của glycerol và các acid béo, có công thức chung $\\ce{(RCOO)3C3H5}$."
    },
    {
      "id": "b28_mc02",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tổng quát đơn giản của <strong>chất béo</strong> trong chương trình KHTN 9 là gì?",
      "opts": [
        "$\\ce{(C6H10O5)_n}$",
        "$\\ce{R-OH}$",
        "$\\ce{(RCOO)3C3H5}$",
        "$\\ce{RCOOC2H5}$"
      ],
      "ans": 2,
      "exp": "Chất béo có công thức tổng quát $\\ce{(RCOO)3C3H5}$ (với R là gốc hydrocarbon mạch dài của acid béo).",
      "svg": "chem_saponification"
    },
    {
      "id": "b28_mc03",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Tính chất vật lí chung nào sau đây là <strong>đúng</strong> đối với chất béo (dầu ăn, mỡ lợn)?",
      "opts": [
        "Nặng hơn nước nên chìm xuống đáy cốc nước",
        "Không tan trong nước, nhẹ hơn nước, tan xăng dầu",
        "Tan vô hạn trong nước lạnh",
        "Đều là chất khí không màu ở điều kiện thường"
      ],
      "ans": 1,
      "exp": "Chất béo không tan trong nước và nhẹ hơn nước (nổi thành váng trên mặt nước), tan được trong dung môi hữu cơ."
    },
    {
      "id": "b28_mc04",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở điều kiện thường, trạng thái phổ biến của <strong>dầu thực vật</strong> (dầu lạc, dầu đậu nành, dầu ô liu) và <strong>mỡ động vật</strong> (mỡ lợn, mỡ bò) lần lượt là:",
      "opts": [
        "Dầu thực vật ở thể rắn; mỡ động vật ở thể lỏng",
        "Cả hai đều ở thể khí",
        "Cả hai đều ở thể rắn",
        "Dầu thực vật thường ở thể lỏng; mỡ động vật thường ở thể rắn"
      ],
      "ans": 3,
      "exp": "Dầu thực vật chứa nhiều gốc acid béo không no nên ở thể lỏng; mỡ động vật chứa nhiều gốc acid béo no nên ở thể rắn."
    },
    {
      "id": "b28_mc05",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đun nóng chất béo với dung dịch kiềm (NaOH hoặc KOH), phản ứng thủy phân tạo ra muối của acid béo và glycerol được gọi là phản ứng gì?",
      "opts": [
        "Phản ứng xà phòng hóa",
        "Phản ứng ester hóa",
        "Phản ứng lên men",
        "Phản ứng trùng hợp"
      ],
      "ans": 0,
      "exp": "$\\ce{(RCOO)3C3H5 + 3NaOH ->[t^\\circ] 3RCOONa + C3H5(OH)3}$ là phản ứng xà phòng hóa.",
      "svg": "chem_saponification"
    },
    {
      "id": "b28_mc06",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Sản phẩm của phản ứng xà phòng hóa chất béo bằng dung dịch NaOH gồm hai chất nào?",
      "opts": [
        "Khí $\\ce{CO2}$ và nước",
        "Acetic acid và ethylic alcohol",
        "Muối sodium của acid béo và glycerol",
        "Glucose và fructose"
      ],
      "ans": 2,
      "exp": "Xà phòng hóa tạo muối $\\ce{RCOONa}$ (xà phòng) và glycerol $\\ce{C3H5(OH)3}$."
    },
    {
      "id": "b28_mc07",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong cơ thể người, ngoài vai trò cung cấp và dự trữ năng lượng, chất béo còn có vai trò sinh học quan trọng nào sau đây?",
      "opts": [
        "Trực tiếp vận chuyển khí oxygen thay hồng cầu",
        "Thay thế hoàn toàn nước trong cơ thể",
        "Tạo ra enzyme amylase tiêu hóa tinh bột",
        "Cấu tạo màng tế bào, hòa tan vitamin A, D, E, K"
      ],
      "ans": 3,
      "exp": "Lipid cấu tạo màng tế bào, dự trữ năng lượng và là dung môi hòa tan vitamin A, D, E, K."
    },
    {
      "id": "b28_mc08",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Thói quen ăn uống nào sau đây giúp <strong>phòng tránh béo phì và bệnh tim mạch</strong> liên quan đến chất béo?",
      "opts": [
        "Ăn thật nhiều mỡ động vật và thức ăn nhanh chiên ngập dầu mỗi ngày",
        "Cắt bỏ hoàn toàn 100% mọi loại lipid khỏi khẩu phần ăn",
        "Dùng dầu ăn đã chiên đi chiên lại nhiều lần cho tiết kiệm",
        "Ưu tiên dầu thực vật, cá béo; hạn chế mỡ động vật"
      ],
      "ans": 3,
      "exp": "Cần cân đối lipid lành mạnh (chất béo không bão hòa) và hạn chế chất béo bão hòa, đồ chiên rán tái sử dụng dầu."
    },
    {
      "id": "b28_mc09",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "TH",
      "q": "Để tẩy sạch một vết <strong>dầu ăn hoặc mỡ bò</strong> dính trên quần áo, cách làm nào sau đây hiệu quả nhất?",
      "opts": [
        "Phơi trực tiếp ngoài nắng gắt",
        "Giặt bằng xà phòng hoặc chấm dung môi hữu cơ",
        "Ngâm trong dung dịch nước muối ăn loãng",
        "Chỉ ngâm trong nước lạnh sạch vài phút"
      ],
      "ans": 1,
      "exp": "Chất béo không tan trong nước nhưng bị nhũ tương hóa bởi xà phòng (đuôi kị nước bám dầu, đầu ưa nước kéo vào nước) hoặc hòa tan trong dung môi hữu cơ."
    },
    {
      "id": "b28_mc10",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao phân tử xà phòng ($\\ce{R-COO^-Na^+}$) có khả năng làm sạch vết dầu mỡ bám trên vải sợi?",
      "opts": [
        "Vì xà phòng đốt cháy vết dầu mỡ thành khí $\\ce{CO2}$",
        "Vì xà phòng làm đông cứng dầu mỡ thành đá",
        "Vì xà phòng làm vải không thấm nước",
        "Đuôi $R-$ kị nước bám dầu, đầu $\\ce{-COO^-}$ ưa nước"
      ],
      "ans": 3,
      "exp": "Cấu tạo lưỡng cực (đầu ưa nước – đuôi kị nước) giúp xà phòng chia nhỏ vết dầu mỡ thành các hạt mịn (nhũ tương) trôi theo nước.",
      "svg": "chem_saponification"
    },
    {
      "id": "b28_mc11",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "TH",
      "q": "Tại sao dầu ăn để lâu ngày ngoài không khí hoặc chiên đi chiên lại nhiều lần ở nhiệt độ cao lại có mùi ôi khét và gây hại cho sức khỏe?",
      "opts": [
        "Do dầu ăn tự biến thành đường glucose",
        "Do dầu ăn hút khí nitrogen biến thành muối",
        "Do dầu ăn chuyển hóa thành nước tinh khiết",
        "Acid béo không no bị oxi hóa và phân hủy tạo chất độc"
      ],
      "ans": 3,
      "exp": "Quá trình oxi hóa và phân hủy nhiệt ở nhiệt độ cao tạo ra peroxide, aldehyde và chất béo chuyển hóa (trans fat) có hại cho gan và tim mạch."
    },
    {
      "id": "b28_mc12",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh chất béo (dầu ăn) và dầu hỏa (dầu mỏ) về bản chất hóa học:",
      "opts": [
        "Dầu ăn là chất béo; dầu hỏa là hỗn hợp hydrocarbon",
        "Cả hai đều là hydrocarbon mạch thẳng",
        "Cả hai đều là chất béo và đều ăn được",
        "Dầu hỏa tham gia phản ứng xà phòng hóa với NaOH tạo xà phòng"
      ],
      "ans": 0,
      "exp": "Bẫy hay gặp: Dầu ăn thuộc nhóm chất béo (lipid, có phản ứng xà phòng hóa), còn dầu hỏa/dầu diesel thuộc nhóm hydrocarbon (không xà phòng hóa)."
    },
    {
      "id": "b28_mc13",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong phản ứng xà phòng hóa hoàn toàn $1\\text{ mol}$ chất béo $\\ce{(RCOO)3C3H5}$ cần dùng tối thiểu bao nhiêu mol NaOH và thu được bao nhiêu mol glycerol?",
      "opts": [
        "$3\\text{ mol NaOH}$ và $1\\text{ mol}$ glycerol",
        "$3\\text{ mol NaOH}$ và $3\\text{ mol}$ glycerol",
        "$1\\text{ mol NaOH}$ và $3\\text{ mol}$ glycerol",
        "$2\\text{ mol NaOH}$ và $1\\text{ mol}$ glycerol"
      ],
      "ans": 0,
      "exp": "Theo PTHH $\\ce{(RCOO)3C3H5 + 3NaOH ->[t^\\circ] 3RCOONa + C3H5(OH)3}$: tỉ lệ mol luôn là $1 : 3 : 3 : 1$."
    },
    {
      "id": "b28_mc14",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "VD",
      "q": "Đun nóng $0,1\\text{ mol}$ một loại chất béo với dung dịch NaOH vừa đủ. Khối lượng NaOH ($M = 40$) cần dùng và khối lượng glycerol ($M = 92$) thu được lần lượt là:",
      "opts": [
        "$4\\text{ g}$ NaOH và $9,2\\text{ g}$ glycerol",
        "$12\\text{ g}$ NaOH và $9,2\\text{ g}$ glycerol",
        "$12\\text{ g}$ NaOH và $27,6\\text{ g}$ glycerol",
        "$8\\text{ g}$ NaOH và $4,6\\text{ g}$ glycerol"
      ],
      "ans": 1,
      "exp": "$n_{\\ce{NaOH}} = 3 \\cdot 0,1 = 0,3\\text{ mol} \\Rightarrow m_{\\ce{NaOH}} = 12\\text{ g}$; $n_{\\text{gly}} = 0,1\\text{ mol} \\Rightarrow m_{\\text{gly}} = 9,2\\text{ g}$."
    },
    {
      "id": "b28_mc15",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "VD",
      "q": "Xà phòng hóa hoàn toàn $89\\text{ g}$ chất béo tristearin ($\\ce{(C17H35COO)3C3H5}$, $M = 890$) bằng dung dịch NaOH vừa đủ. Áp dụng định luật bảo toàn khối lượng, khối lượng muối sodium stearate (xà phòng) thu được là bao nhiêu?",
      "opts": [
        "$95,0\\text{ g}$",
        "$89,0\\text{ g}$",
        "$91,8\\text{ g}$",
        "$85,2\\text{ g}$"
      ],
      "ans": 2,
      "exp": "$n_{\\text{cb}} = 89/890 = 0,1\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0,3\\text{ mol}$ ($12\\text{ g}$), $n_{\\text{gly}} = 0,1\\text{ mol}$ ($9,2\\text{ g}$). Bảo toàn khối lượng: $m_{\\text{muối}} = 89 + 12 - 9,2 = 91,8\\text{ g}$."
    },
    {
      "id": "b28_mc16",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "VD",
      "q": "Xà phòng hóa hoàn toàn $17,24\\text{ g}$ một chất béo cần vừa đủ $0,06\\text{ mol NaOH}$. Khối lượng muối xà phòng thu được sau phản ứng là bao nhiêu gam?",
      "opts": [
        "$15,40\\text{ g}$",
        "$17,80\\text{ g}$",
        "$18,20\\text{ g}$",
        "$19,64\\text{ g}$"
      ],
      "ans": 1,
      "exp": "$n_{\\text{gly}} = \\frac{1}{3}n_{\\ce{NaOH}} = 0,02\\text{ mol}$ ($m_{\\text{gly}} = 0,02 \\cdot 92 = 1,84\\text{ g}$). $m_{\\ce{NaOH}} = 0,06 \\cdot 40 = 2,4\\text{ g}$. BTKL: $m_{\\text{muối}} = 17,24 + 2,4 - 1,84 = 17,80\\text{ g}$."
    },
    {
      "id": "b28_mc17",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong các loại thực phẩm sau đây, loại nào chứa hàm lượng <strong>chất béo thực vật</strong> cao nhất?",
      "opts": [
        "Hạt lạc, hạt vừng (mè), hạt đậu nành, quả bơ",
        "Gạo trắng và củ khoai lang",
        "Lòng trắng trứng gà",
        "Thân cây mía"
      ],
      "ans": 0,
      "exp": "Lạc, vừng, đậu nành, ô liu, bơ là nguồn giàu dầu thực vật (chất béo không bão hòa)."
    },
    {
      "id": "b28_mc18",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "NB",
      "q": "Sản phẩm rượu đa chức (alcohol) luôn thu được khi xà phòng hóa bất kì loại chất béo nào bằng dung dịch NaOH là:",
      "opts": [
        "Glycerol ($\\ce{C3H5(OH)3}$)",
        "Glucose ($\\ce{C6H12O6}$)",
        "Acetic acid ($\\ce{CH3COOH}$)",
        "Ethylic alcohol ($\\ce{C2H5OH}$)"
      ],
      "ans": 0,
      "exp": "Mọi chất béo đều là triester của glycerol nên xà phòng hóa luôn sinh ra glycerol $\\ce{C3H5(OH)3}$."
    },
    {
      "id": "b28_mc19",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao khi ăn cà rốt hoặc gấc (giàu tiền vitamin A — tan trong dầu), chế biến bằng cách xào/nấu kèm một ít dầu thực vật giúp cơ thể hấp thụ dinh dưỡng tốt hơn ăn luộc không dầu?",
      "opts": [
        "Chất béo hòa tan giúp hấp thụ vitamin tan trong dầu",
        "Vì dầu thực vật biến cà rốt thành tinh bột",
        "Vì nước lạnh phá hủy hoàn toàn chất béo",
        "Vì vitamin A chỉ tồn tại ở nhiệt độ $300^\\circ\\text{C}$"
      ],
      "ans": 0,
      "exp": "Lipid giúp hòa tan và vận chuyển nhóm vitamin tan trong dầu (A, D, E, K) qua thành ruột."
    },
    {
      "id": "b28_mc20",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi nhỏ một giọt dầu ăn vào cốc nước lạnh rồi khuấy mạnh và để yên vài phút, hiện tượng quan sát được là:",
      "opts": [
        "Dầu ăn phản ứng với nước tạo bọt khí $\\ce{H2}$",
        "Dầu ăn chìm xuống đáy cốc thành lớp rắn",
        "Dầu ăn không tan, tách lớp nổi thành váng lên trên mặt nước",
        "Dầu ăn tan hoàn toàn tạo dung dịch trong suốt"
      ],
      "ans": 2,
      "exp": "Chất béo không tan trong nước và có khối lượng riêng nhỏ hơn nước nên nổi trên mặt nước."
    },
    {
      "id": "b28_mc21",
      "lessonId": "b28",
      "type": "mc",
      "lvl": "VD",
      "q": "Khi mở nắp chai dầu ăn thực vật để lâu ngày ở nơi nắng nóng, dầu xuất hiện mùi ôi khét khó chịu. Cách bảo quản nào sau đây giúp hạn chế tốt nhất hiện tượng này?",
      "opts": [
        "Trộn thêm dung dịch NaOH loãng vào chai dầu giữ mùi",
        "Đổ thêm nước lạnh vào chai dầu rồi mở nắp cho thoáng",
        "Đun sôi chai dầu mỗi ngày rồi đổ vào lọ không nắp",
        "Đậy kín nắp, tránh ánh nắng và tránh gần bếp lửa"
      ],
      "ans": 3,
      "exp": "Tránh nhiệt độ cao, ánh sáng và tiếp xúc không khí giúp hạn chế phản ứng oxi hóa các gốc acid béo không no trong dầu ăn."
    },
    {
      "id": "b28_tf01",
      "lessonId": "b28",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét khái niệm và phân loại Lipid – Chất béo:",
      "stmts": [
        {
          "t": "Chất béo nhẹ hơn nước nên luôn nổi lên tạo thành váng trên mặt nước canh.",
          "a": true
        },
        {
          "t": "Chất béo là một loại lipid phổ biến, là triester của glycerol và các acid béo.",
          "a": true
        },
        {
          "t": "Dầu mỡ bôi trơn động cơ xe máy cũng là chất béo giống như dầu đậu nành.",
          "a": false
        },
        {
          "t": "Lipid là nhóm hợp chất hữu cơ không tan trong nước nhưng tan trong dung môi hữu cơ (gồm chất béo, sáp, steroid, phospholipid).",
          "a": true
        }
      ],
      "exp": "Dầu mỡ bôi trơn máy móc có nguồn gốc từ dầu mỏ (hỗn hợp hydrocarbon), KHÔNG phải chất béo (lipid)."
    },
    {
      "id": "b28_tf02",
      "lessonId": "b28",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát sơ đồ phản ứng xà phòng hóa chất béo và cấu tạo phân tử xà phòng:",
      "stmts": [
        {
          "t": "Trong phản ứng xà phòng hóa, tỉ lệ số mol Chất béo : NaOH : Glycerol luôn là $1 : 3 : 1$.",
          "a": true
        },
        {
          "t": "Đun chất béo với dung dịch NaOH thu được muối $\\ce{RCOONa}$ (xà phòng) và glycerol $\\ce{C3H5(OH)3}$.",
          "a": true
        },
        {
          "t": "Đuôi hydrocarbon ($R-$) của phân tử xà phòng có tính ưa nước, còn đầu $\\ce{-COO^-}$ có tính kị nước.",
          "a": false
        },
        {
          "t": "Áp dụng định luật bảo toàn khối lượng: $m_{\\text{chất béo}} + m_{\\ce{NaOH}} = m_{\\text{muối}} + m_{\\text{glycerol}}$.",
          "a": true
        }
      ],
      "exp": "Ngược lại: đuôi $R-$ là phần KỊ NƯỚC (bám vết dầu mỡ), đầu $\\ce{-COO^-}$ là phần ƯA NƯỚC.",
      "svg": "chem_saponification"
    },
    {
      "id": "b28_tf03",
      "lessonId": "b28",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét vai trò của chất béo và chế độ dinh dưỡng khoa học đối với học sinh THCS:",
      "stmts": [
        {
          "t": "Để giảm cân nhanh, học sinh nên nhịn ăn hoàn toàn và tuyệt đối không ăn bất kì loại dầu thực vật hay cá béo nào.",
          "a": false
        },
        {
          "t": "Ăn dư thừa chất béo kéo dài kết hợp ít vận động dễ gây thừa cân, béo phì và bệnh tim mạch.",
          "a": true
        },
        {
          "t": "Chất béo cung cấp năng lượng cao (~9 kcal/g, hơn gấp đôi carbohydrate và protein).",
          "a": true
        },
        {
          "t": "Thiếu hoàn toàn chất béo trong bữa ăn làm cơ thể kém hấp thụ các vitamin A, D, E, K.",
          "a": true
        }
      ],
      "exp": "Giảm cân lành mạnh cần ăn đủ chất béo không bão hòa hợp lí kết hợp tăng cường vận động thể dục, không nhịn ăn cực đoan."
    },
    {
      "id": "b28_tf04",
      "lessonId": "b28",
      "type": "tf",
      "lvl": "VD",
      "q": "Xà phòng hóa hoàn toàn $88,4\\text{ g}$ chất béo triolein ($\\ce{(C17H33COO)3C3H5}$, $M = 884$) bằng dung dịch NaOH vừa đủ:",
      "stmts": [
        {
          "t": "Khối lượng muối sodium oleate thu được là $80,0\\text{ g}$.",
          "a": false
        },
        {
          "t": "Số mol NaOH cần dùng là $0,3\\text{ mol}$ (tương ứng $12\\text{ g}$).",
          "a": true
        },
        {
          "t": "Số mol chất béo tham gia phản ứng là $0,1\\text{ mol}$.",
          "a": true
        },
        {
          "t": "Khối lượng glycerol ($M = 92$) thu được là $9,2\\text{ g}$.",
          "a": true
        }
      ],
      "exp": "Theo BTKL: $m_{\\text{muối}} = 88,4 + 12 - 9,2 = 91,2\\text{ g}$."
    },
    {
      "id": "b28_sa01",
      "lessonId": "b28",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của glycerol ($\\ce{C3H5(OH)3}$, C = 12, H = 1, O = 16) bằng bao nhiêu g/mol?",
      "ans": "92",
      "exp": "$M = 12\\cdot 3 + 1\\cdot 8 + 16\\cdot 3 = 92\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b28_sa02",
      "lessonId": "b28",
      "type": "sa",
      "lvl": "NB",
      "q": "Để xà phòng hóa hoàn toàn $1\\text{ mol}$ chất béo $\\ce{(RCOO)3C3H5}$ cần dùng tối thiểu bao nhiêu mol NaOH?",
      "ans": "3",
      "exp": "Theo PTHH $\\ce{(RCOO)3C3H5 + 3NaOH -> 3RCOONa + C3H5(OH)3}$ cần $3\\text{ mol NaOH}$.",
      "unit": "mol"
    },
    {
      "id": "b28_sa03",
      "lessonId": "b28",
      "type": "sa",
      "lvl": "TH",
      "q": "Xà phòng hóa hoàn toàn $0,2\\text{ mol}$ chất béo bằng dung dịch NaOH vừa đủ thu được bao nhiêu gam glycerol ($M = 92$)?",
      "ans": "18,4",
      "exp": "$n_{\\text{gly}} = 0,2\\text{ mol} \\Rightarrow m_{\\text{gly}} = 0,2 \\cdot 92 = 18,4\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b28_sa04",
      "lessonId": "b28",
      "type": "sa",
      "lvl": "TH",
      "q": "Cần bao nhiêu gam NaOH ($M = 40$) để xà phòng hóa hoàn toàn $0,25\\text{ mol}$ một loại chất béo?",
      "ans": "30",
      "exp": "$n_{\\ce{NaOH}} = 3 \\cdot 0,25 = 0,75\\text{ mol} \\Rightarrow m_{\\ce{NaOH}} = 0,75 \\cdot 40 = 30\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b28_sa05",
      "lessonId": "b28",
      "type": "sa",
      "lvl": "VD",
      "q": "Xà phòng hóa hoàn toàn $44,5\\text{ g}$ tristearin ($M = 890$) bằng dung dịch NaOH vừa đủ. Tính khối lượng xà phòng (muối sodium stearate) thu được (theo gam).",
      "ans": "45,9",
      "exp": "$n = 0,05\\text{ mol} \\Rightarrow m_{\\ce{NaOH}} = 0,15 \\cdot 40 = 6\\text{ g}$, $m_{\\text{gly}} = 0,05 \\cdot 92 = 4,6\\text{ g}$. BTKL: $m_{\\text{muối}} = 44,5 + 6 - 4,6 = 45,9\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b28_sa06",
      "lessonId": "b28",
      "type": "sa",
      "lvl": "VD",
      "q": "Xà phòng hóa hoàn toàn $m\\text{ gam}$ chất béo X cần vừa đủ $12\\text{ g}$ NaOH ($M = 40$), thu được $91,2\\text{ g}$ muối xà phòng và $9,2\\text{ g}$ glycerol. Tính giá trị $m$ (theo gam).",
      "ans": "88,4",
      "exp": "BTKL: $m = m_{\\text{muối}} + m_{\\text{gly}} - m_{\\ce{NaOH}} = 91,2 + 9,2 - 12 = 88,4\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b28_es01",
      "lessonId": "b28",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu khái niệm chất béo, viết công thức tổng quát và phương trình phản ứng xà phòng hóa chất béo bằng dung dịch NaOH. Giải thích ngắn gọn cơ chế tẩy rửa vết dầu mỡ của xà phòng.",
      "rubric": [
        {
          "step": "Chất béo là triester của glycerol và acid béo, CTTQ $\\ce{(RCOO)3C3H5}$.",
          "pts": 0.3
        },
        {
          "step": "PTHH xà phòng hóa: $\\ce{(RCOO)3C3H5 + 3NaOH ->[t^\\circ] 3RCOONa + C3H5(OH)3}$.",
          "pts": 0.35
        },
        {
          "step": "Cơ chế giặt rửa: Đuôi $R-$ kị nước bám vào vết dầu mỡ, đầu $\\ce{-COO^-}$ ưa nước kéo vết bẩn phân tán thành hạt nhỏ trôi theo nước.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b28_es02",
      "lessonId": "b28",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt <strong>dầu thực vật</strong> (dầu lạc, dầu đậu nành) và <strong>dầu khoáng</strong> (dầu hỏa, dầu diesel) bằng phương pháp hóa học. Giải thích vì sao nước lạnh không rửa sạch được chảo dính dầu mỡ.",
      "rubric": [
        {
          "step": "Nhận biết: Đun nóng từng mẫu với dung dịch NaOH dư — mẫu nào phản ứng tạo dung dịch đồng nhất có bọt xà phòng là <strong>dầu thực vật</strong> (chất béo); mẫu không phản ứng, vẫn tách lớp là <strong>dầu khoáng</strong> (hydrocarbon).",
          "pts": 0.55
        },
        {
          "step": "Nước lạnh không rửa sạch chảo dầu mỡ vì chất béo không tan trong nước và nhẹ hơn nước (cần dùng nước rửa chén/xà phòng).",
          "pts": 0.45
        }
      ]
    },
    {
      "id": "b28_es03",
      "lessonId": "b28",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Đun nóng $178\\text{ g}$ chất béo tristearin ($\\ce{(C17H35COO)3C3H5}$, $M = 890$) với dung dịch NaOH vừa đủ cho đến khi phản ứng hoàn toàn.<br/>a) Tính khối lượng NaOH đã dùng và khối lượng glycerol thu được.<br/>b) Tính khối lượng bánh xà phòng loại chứa $72\\%$ muối sodium stearate sản xuất được từ lượng muối trên.",
      "rubric": [
        {
          "step": "a) $n_{\\text{cb}} = 178/890 = 0,2\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0,6\\text{ mol}$ ($24\\text{ g}$); $n_{\\text{gly}} = 0,2\\text{ mol}$ ($18,4\\text{ g}$).",
          "pts": 0.4
        },
        {
          "step": "b) BTKL: $m_{\\text{muối}} = 178 + 24 - 18,4 = 183,6\\text{ g}$.",
          "pts": 0.3
        },
        {
          "step": "Khối lượng xà phòng (chứa $72\\%$ muối): $m_{\\text{xp}} = \\frac{183,6}{0,72} = 255\\text{ g}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b28_es04",
      "lessonId": "b28",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một bạn học sinh lớp 9 có thói quen ăn nhiều gà rán, khoai tây chiên, uống trà sữa hằng ngày và ít vận động nên bị thừa cân. Dựa vào kiến thức về Lipid và dinh dưỡng, hãy giải thích nguyên nhân và đề xuất 3 điều chỉnh cụ thể, khoa học trong chế độ ăn uống – sinh hoạt để giúp bạn cải thiện sức khỏe.",
      "rubric": [
        {
          "step": "Nguyên nhân: Đồ chiên rán chứa lượng lớn chất béo bão hòa/chất béo chuyển hóa và năng lượng dư thừa; năng lượng nạp vào vượt xa năng lượng tiêu hao nên tích tụ thành mô mỡ gây béo phì.",
          "pts": 0.4
        },
        {
          "step": "3 điều chỉnh: (1) Giảm tối đa đồ chiên ngập dầu, mỡ động vật, đồ uống nhiều đường; (2) Bổ sung chất béo lành mạnh vừa đủ (cá béo, dầu thực vật, hạt) kèm nhiều rau xanh giàu chất xơ; (3) Duy trì vận động thể thao đều đặn mỗi ngày ít nhất 30–45 phút.",
          "pts": 0.6
        }
      ]
    }
  ],
  "b29": [
    {
      "id": "b29_mc01",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức phân tử của <strong>glucose</strong> và <strong>saccharose</strong> lần lượt là:",
      "opts": [
        "$\\ce{C2H5OH}$ và $\\ce{CH3COOH}$",
        "$\\ce{C6H12O6}$ và $\\ce{(C6H10O5)_n}$",
        "$\\ce{C6H12O6}$ và $\\ce{C12H22O11}$",
        "$\\ce{C12H22O11}$ và $\\ce{C6H12O6}$"
      ],
      "ans": 2,
      "exp": "Glucose có CTPT $\\ce{C6H12O6}$ ($M = 180$); Saccharose có CTPT $\\ce{C12H22O11}$ ($M = 342$)."
    },
    {
      "id": "b29_mc02",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tự nhiên, <strong>glucose</strong> có nhiều nhất trong loại quả chín nào sau đây (nên còn gọi là đường nho)?",
      "opts": [
        "Sợi bông vải",
        "Thân cây mía",
        "Củ cải đường",
        "Quả nho chín"
      ],
      "ans": 3,
      "exp": "Glucose có hàm lượng cao trong quả nho chín, mật ong và trong máu người (~0,1%)."
    },
    {
      "id": "b29_mc03",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Loại đường ăn hằng ngày được sản xuất phổ biến từ <strong>cây mía</strong> và <strong>củ cải đường</strong> có thành phần chính là chất nào?",
      "opts": [
        "Cellulose",
        "Saccharose ($\\ce{C12H22O11}$)",
        "Tinh bột ($\\ce{(C6H10O5)_n}$)",
        "Glucose ($\\ce{C6H12O6}$)"
      ],
      "ans": 1,
      "exp": "Saccharose là thành phần chính của đường mía, đường củ cải, đường thốt nốt."
    },
    {
      "id": "b29_mc04",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đun nóng nhẹ dung dịch <strong>glucose</strong> với dung dịch <strong>$\\ce{AgNO3}$ trong $\\ce{NH3}$</strong>, hiện tượng đặc trưng quan sát được là gì?",
      "opts": [
        "Sủi bọt khí màu vàng lục",
        "Xuất hiện lớp kim loại bạc sáng bóng bám ống nghiệm",
        "Xuất hiện màu xanh tím đặc trưng",
        "Không có hiện tượng gì xảy ra"
      ],
      "ans": 1,
      "exp": "$\\ce{C6H12O6 + Ag2O ->[\\text{dd } NH3, t^\\circ] C6H12O7 + 2Ag v}$ (tráng gương/tráng bạc).",
      "svg": "chem_silver_mirror"
    },
    {
      "id": "b29_mc05",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi <strong>lên men rượu</strong> dung dịch glucose nhờ enzyme thích hợp, hai sản phẩm tạo thành là:",
      "opts": [
        "Tinh bột và khí oxygen",
        "Saccharose và nước",
        "Ethylic alcohol và khí $\\ce{CO2}$",
        "Acetic acid và khí hydrogen"
      ],
      "ans": 2,
      "exp": "PTHH lên men rượu: $\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$."
    },
    {
      "id": "b29_mc06",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi <strong>thủy phân saccharose</strong> trong môi trường acid đun nóng (hoặc nhờ enzyme), sản phẩm thu được là gì?",
      "opts": [
        "Chỉ thu được ethylic alcohol",
        "Hỗn hợp gồm glucose và fructose",
        "Không xảy ra phản ứng thủy phân",
        "Thu được tinh bột và cellulose"
      ],
      "ans": 1,
      "exp": "$\\ce{C12H22O11 + H2O ->[\\text{acid/enzyme, } t^\\circ] C6H12O6\\text{ (glucose)} + C6H12O6\\text{ (fructose)}}$."
    },
    {
      "id": "b29_mc07",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Thuốc thử nào sau đây dùng để <strong>phân biệt trực tiếp</strong> dung dịch glucose và dung dịch saccharose?",
      "opts": [
        "Dung dịch NaCl",
        "Giấy quỳ tím",
        "Dung dịch iodine ($\\ce{I2}$)",
        "Dung dịch $\\ce{AgNO3}$ trong $\\ce{NH3}$"
      ],
      "ans": 3,
      "exp": "Glucose có phản ứng tráng bạc tạo lớp Ag sáng bóng; saccharose KHÔNG tráng bạc trực tiếp.",
      "svg": "chem_silver_mirror"
    },
    {
      "id": "b29_mc08",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong y học, dung dịch chất nào sau đây thường được truyền trực tiếp vào tĩnh mạch để cung cấp năng lượng nhanh cho bệnh nhân suy nhược?",
      "opts": [
        "Dung dịch acetic acid $5\\%$",
        "Dung dịch saccharose $50\\%$",
        "Hồ tinh bột",
        "Dung dịch glucose $5\\%$"
      ],
      "ans": 3,
      "exp": "Glucose là đường đơn có thể hấp thụ trực tiếp vào máu để tế bào oxi hóa giải phóng năng lượng ngay lập tức."
    },
    {
      "id": "b29_mc09",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao trong công nghiệp sản xuất gương soi và ruột phích giữ nhiệt, người ta thường dùng <strong>glucose</strong> chứ không dùng saccharose trực tiếp?",
      "opts": [
        "Glucose tráng bạc tạo lớp Ag, còn saccharose thì không",
        "Vì saccharose không tan trong nước",
        "Vì glucose rẻ hơn nước cất",
        "Vì glucose không có vị ngọt"
      ],
      "ans": 0,
      "exp": "Glucose tráng bạc trực tiếp cho lớp gương mịn, sáng bóng bám đều lên mặt thủy tinh."
    },
    {
      "id": "b29_mc10",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "TH",
      "q": "Một học sinh đun nóng dung dịch <strong>saccharose</strong> với vài giọt dung dịch $\\ce{H2SO4}$ loãng, sau đó trung hòa acid dư rồi cho tác dụng với $\\ce{AgNO3/NH3}$ đun nóng. Hiện tượng xảy ra là gì?",
      "opts": [
        "Có bọt khí $\\ce{H2}$ thoát ra mạnh",
        "Có xuất hiện lớp bạc sáng bóng bám thành ống nghiệm",
        "Xuất hiện kết tủa màu xanh tím",
        "Không có hiện tượng gì vì saccharose không bao giờ tráng bạc"
      ],
      "ans": 1,
      "exp": "Bẫy kinh điển: Saccharose không tráng bạc trực tiếp, nhưng SAU KHI thủy phân tạo glucose + fructose thì cả hai sản phẩm đều tráng bạc được!"
    },
    {
      "id": "b29_mc11",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "TH",
      "q": "Nồng độ glucose trong máu người bình thường lúc đói ổn định ở khoảng bao nhiêu phần trăm (theo SGK KHTN 9)?",
      "opts": [
        "Khoảng $0,1\\%$",
        "Khoảng $10\\%$",
        "Khoảng $5\\%$",
        "Khoảng $50\\%$"
      ],
      "ans": 0,
      "exp": "Hàm lượng glucose trong máu người khỏe mạnh luôn duy trì ổn định quanh mức $0,1\\%$ (tương đương ~$4,4\\text{–}5,6\\text{ mmol/L}$)."
    },
    {
      "id": "b29_mc12",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhận xét nào sau đây là <strong>đúng</strong> khi so sánh tính chất vật lí của glucose và saccharose?",
      "opts": [
        "Đều rắn kết tinh không màu, vị ngọt, tan trong nước",
        "Saccharose không tan trong nước lạnh",
        "Glucose là chất lỏng, saccharose là chất rắn",
        "Glucose ngọt hơn saccharose gấp 10 lần"
      ],
      "ans": 0,
      "exp": "Cả hai đều là chất rắn kết tinh không màu, vị ngọt, tan tốt trong nước (độ ngọt: fructose > saccharose > glucose)."
    },
    {
      "id": "b29_mc13",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao các chuyên gia dinh dưỡng khuyến cáo hạn chế uống quá nhiều nước ngọt có gas, trà sữa chứa nhiều đường saccharose tinh luyện?",
      "opts": [
        "Vì đường saccharose là chất độc cấm sử dụng trong thực phẩm",
        "Vì đường saccharose làm giảm nhiệt độ cơ thể",
        "Vì đường saccharose không tan được trong dạ dày",
        "Tăng nguy cơ sâu răng, béo phì và tiểu đường"
      ],
      "ans": 3,
      "exp": "Dư thừa đường tinh luyện chuyển hóa thành mỡ dự trữ, gây rối loạn chuyển hóa insulin và sâu răng."
    },
    {
      "id": "b29_mc14",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $9\\text{ g}$ glucose ($M = 180$) tác dụng hoàn toàn với lượng dư dung dịch $\\ce{AgNO3}$ trong $\\ce{NH3}$ đun nóng. Khối lượng kim loại bạc (Ag = 108) thu được là bao nhiêu?",
      "opts": [
        "$10,8\\text{ g}$",
        "$21,6\\text{ g}$",
        "$16,2\\text{ g}$",
        "$5,4\\text{ g}$"
      ],
      "ans": 0,
      "exp": "$n_{\\text{glu}} = 9/180 = 0,05\\text{ mol}$. $1\\text{ mol}$ glucose tạo $2\\text{ mol Ag} \\Rightarrow n_{\\ce{Ag}} = 0,1\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0,1 \\cdot 108 = 10,8\\text{ g}$."
    },
    {
      "id": "b29_mc15",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "VD",
      "q": "Lên men hoàn toàn $36\\text{ g}$ glucose ($M = 180$) thành ethylic alcohol và khí $\\ce{CO2}$ (hiệu suất $100\\%$). Thể tích khí $\\ce{CO2}$ thu được ở đkc ($24,79\\text{ L/mol}$) là bao nhiêu?",
      "opts": [
        "$9,916\\text{ L}$",
        "$2,479\\text{ L}$",
        "$4,958\\text{ L}$",
        "$14,874\\text{ L}$"
      ],
      "ans": 0,
      "exp": "$n_{\\text{glu}} = 36/180 = 0,2\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 2 \\cdot 0,2 = 0,4\\text{ mol} \\Rightarrow V = 0,4 \\cdot 24,79 = 9,916\\text{ L}$."
    },
    {
      "id": "b29_mc16",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "VD",
      "q": "Thủy phân hoàn toàn $34,2\\text{ g}$ saccharose ($M = 342$) trong môi trường acid. Khối lượng glucose ($M = 180$) tạo thành sau phản ứng là bao nhiêu?",
      "opts": [
        "$9\\text{ g}$",
        "$34,2\\text{ g}$",
        "$18\\text{ g}$",
        "$36\\text{ g}$"
      ],
      "ans": 2,
      "exp": "$n_{\\text{sac}} = 34,2/342 = 0,1\\text{ mol}$. $\\ce{C12H22O11 + H2O -> C6H12O6 (glu) + C6H12O6 (fru)} \\Rightarrow n_{\\text{glu}} = 0,1\\text{ mol} \\Rightarrow m_{\\text{glu}} = 18\\text{ g}$."
    },
    {
      "id": "b29_mc17",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm hợp chất nào sau đây thuộc nhóm <strong>Carbohydrate</strong>?",
      "opts": [
        "Chất béo và xà phòng",
        "Ethylic alcohol và acetic acid",
        "Glucose, saccharose, tinh bột và cellulose",
        "Methane, ethylene và nhựa PE"
      ],
      "ans": 2,
      "exp": "Carbohydrate (chất đường bột) gồm glucose, saccharose, tinh bột và cellulose."
    },
    {
      "id": "b29_mc18",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong quá trình sản xuất rượu nho truyền thống từ nước ép quả nho chín (chứa nhiều glucose), phản ứng hóa học chính xảy ra là:",
      "opts": [
        "Phản ứng lên men rượu",
        "Phản ứng ester hóa",
        "Phản ứng xà phòng hóa",
        "Phản ứng trùng hợp"
      ],
      "ans": 0,
      "exp": "Enzyme của nấm men chuyển hóa glucose trong nước nho thành ethylic alcohol và khí $\\ce{CO2}$."
    },
    {
      "id": "b29_mc19",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi pha nước chanh đường bằng nước nóng so với nước đá lạnh, đường saccharose tan nhanh hơn hẳn trong nước nóng vì:",
      "opts": [
        "Đường saccharose chỉ tan khi có phản ứng với nước nóng",
        "Độ tan saccharose tăng nhanh theo nhiệt độ nước",
        "Nước nóng làm đường biến thành khí",
        "Đường saccharose hoàn toàn không tan trong nước lạnh"
      ],
      "ans": 1,
      "exp": "Saccharose tan tốt trong nước lạnh và tan cực nhanh, độ tan rất lớn trong nước nóng."
    },
    {
      "id": "b29_mc20",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "TH",
      "q": "Chất nào sau đây <strong>không bị thủy phân</strong> trong môi trường acid đun nóng?",
      "opts": [
        "Cellulose ($\\ce{(C6H10O5)_n}$)",
        "Glucose ($\\ce{C6H12O6}$)",
        "Tinh bột ($\\ce{(C6H10O5)_n}$)",
        "Saccharose ($\\ce{C12H22O11}$)"
      ],
      "ans": 1,
      "exp": "Glucose là đường đơn nên không tham gia phản ứng thủy phân."
    },
    {
      "id": "b29_mc21",
      "lessonId": "b29",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong thực tế sản xuất kẹo kéo hoặc mứt dừa từ đường saccharose, người làm thường vắt thêm một ít nước cốt chanh khi đun nước đường để kẹo dẻo, không bị lại đường cứng là nhờ:",
      "opts": [
        "Acid chuyển toàn bộ đường mía thành hồ tinh bột dẻo",
        "Acid tạo phản ứng tráng bạc giúp viên kẹo sáng bóng",
        "Acid thủy phân một phần saccharose thành glucose, fructose",
        "Nước chanh làm bay hơi toàn bộ nguyên tố carbon trong đường"
      ],
      "ans": 2,
      "exp": "Acid hữu cơ trong nước chanh xúc tác thủy phân một phần saccharose thành hỗn hợp glucose + fructose (đường nghịch đảo) khó kết tinh lại."
    },
    {
      "id": "b29_tf01",
      "lessonId": "b29",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát thí nghiệm đun nóng dung dịch Glucose và dung dịch Saccharose với $\\ce{AgNO3/NH3}$:",
      "stmts": [
        {
          "t": "Phản ứng tráng bạc chứng tỏ cả glucose và saccharose đều có tính chất hóa học hoàn toàn giống nhau.",
          "a": false
        },
        {
          "t": "Cứ $1\\text{ mol}$ glucose tham gia phản ứng tráng bạc tạo ra $2\\text{ mol}$ Ag.",
          "a": true
        },
        {
          "t": "Ống nghiệm chứa glucose xuất hiện lớp bạc sáng bóng bám trên thành ống nghiệm.",
          "a": true
        },
        {
          "t": "Ống nghiệm chứa saccharose không xảy ra phản ứng tráng bạc trực tiếp.",
          "a": true
        }
      ],
      "exp": "Phản ứng tráng bạc là dấu hiệu đặc trưng để PHÂN BIỆT glucose (có tráng bạc) với saccharose (không tráng bạc trực tiếp).",
      "svg": "chem_silver_mirror"
    },
    {
      "id": "b29_tf02",
      "lessonId": "b29",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét phản ứng lên men rượu từ $90\\text{ g}$ glucose ($M = 180$) với hiệu suất đạt $80\\%$ (đkc $24,79\\text{ L/mol}$):",
      "stmts": [
        {
          "t": "Thể tích khí $\\ce{CO2}$ thực tế thoát ra ở đkc là $24,79\\text{ L}$.",
          "a": false
        },
        {
          "t": "Với hiệu suất $80\\%$, khối lượng ethylic alcohol ($M = 46$) thực tế thu được là $36,8\\text{ g}$.",
          "a": true
        },
        {
          "t": "Theo lí thuyết, $0,5\\text{ mol}$ glucose lên men tạo ra $1,0\\text{ mol }\\ce{C2H5OH}$ và $1,0\\text{ mol }\\ce{CO2}$.",
          "a": true
        },
        {
          "t": "Số mol glucose ban đầu là $0,5\\text{ mol}$.",
          "a": true
        }
      ],
      "exp": "Với hiệu suất $80\\%$: $n_{\\ce{CO2}} = 1,0 \\cdot 0,8 = 0,8\\text{ mol} \\Rightarrow V = 0,8 \\cdot 24,79 = 19,832\\text{ L}$ (không phải $24,79\\text{ L}$)."
    },
    {
      "id": "b29_tf03",
      "lessonId": "b29",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét tính chất của <strong>Saccharose ($\\ce{C12H22O11}$)</strong>:",
      "stmts": [
        {
          "t": "Saccharose là chất rắn kết tinh, không màu, vị ngọt, tan rất tốt trong nước nóng.",
          "a": true
        },
        {
          "t": "Saccharose làm dung dịch iodine ($\\ce{I2}$) chuyển sang màu xanh tím đậm.",
          "a": false
        },
        {
          "t": "Saccharose bị thủy phân trong môi trường acid đun nóng tạo ra hỗn hợp glucose và fructose.",
          "a": true
        },
        {
          "t": "Glucose và fructose có cùng công thức phân tử $\\ce{C6H12O6}$ nhưng khác nhau về công thức cấu tạo.",
          "a": true
        }
      ],
      "exp": "Chỉ hồ tinh bột mới làm dung dịch iodine chuyển sang màu xanh tím; saccharose không phản ứng màu với $\\ce{I2}$."
    },
    {
      "id": "b29_tf04",
      "lessonId": "b29",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét 4 dung dịch riêng biệt: <em>Glucose, Saccharose, Acetic acid, Ethylic alcohol</em>:",
      "stmts": [
        {
          "t": "Dùng giấy quỳ tím nhận biết ngay được acetic acid (làm đỏ quỳ tím).",
          "a": true
        },
        {
          "t": "Không thể phân biệt được glucose và saccharose bằng bất kì phản ứng hóa học nào.",
          "a": false
        },
        {
          "t": "Dùng dung dịch $\\ce{AgNO3/NH3}$ đun nóng nhận biết ngay được glucose (tráng bạc).",
          "a": true
        },
        {
          "t": "Đốt cháy hai chất còn lại hoặc dùng mùi đặc trưng phân biệt được ethylic alcohol (dễ cháy, mùi rượu) và dung dịch saccharose (không cháy, vị ngọt).",
          "a": true
        }
      ],
      "exp": "Dùng $\\ce{AgNO3/NH3}$ đun nóng phân biệt rất rõ glucose (tráng bạc) với saccharose (không hiện tượng)."
    },
    {
      "id": "b29_sa01",
      "lessonId": "b29",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của glucose ($\\ce{C6H12O6}$, C = 12, H = 1, O = 16) bằng bao nhiêu g/mol?",
      "ans": "180",
      "exp": "$M = 12\\cdot 6 + 1\\cdot 12 + 16\\cdot 6 = 180\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b29_sa02",
      "lessonId": "b29",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol phân tử của saccharose ($\\ce{C12H22O11}$) bằng bao nhiêu g/mol?",
      "ans": "342",
      "exp": "$M = 12\\cdot 12 + 1\\cdot 22 + 16\\cdot 11 = 342\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b29_sa03",
      "lessonId": "b29",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho $18\\text{ g}$ glucose ($M = 180$) tráng bạc hoàn toàn với $\\ce{AgNO3/NH3}$ dư thu được bao nhiêu gam bạc (Ag = 108)?",
      "ans": "21,6",
      "exp": "$n_{\\text{glu}} = 0,1\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 0,2\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0,2 \\cdot 108 = 21,6\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b29_sa04",
      "lessonId": "b29",
      "type": "sa",
      "lvl": "TH",
      "q": "Thủy phân hoàn toàn $68,4\\text{ g}$ saccharose ($M = 342$) thu được tổng khối lượng hỗn hợp (glucose + fructose) bằng bao nhiêu gam?",
      "ans": "72",
      "exp": "$n_{\\text{sac}} = 0,2\\text{ mol} \\Rightarrow n_{\\ce{H2O}} = 0,2\\text{ mol}$ ($3,6\\text{ g}$). BTKL: $m_{\\text{hh}} = 68,4 + 3,6 = 72\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b29_sa05",
      "lessonId": "b29",
      "type": "sa",
      "lvl": "VD",
      "q": "Lên men hoàn toàn $45\\text{ g}$ glucose ($M = 180$, hiệu suất $80\\%$). Tính khối lượng ethylic alcohol ($M = 46$) thu được (theo gam).",
      "ans": "18,4",
      "exp": "$n_{\\text{glu}} = 0,25\\text{ mol} \\Rightarrow n_{\\ce{C2H5OH}} = 0,5 \\cdot 0,8 = 0,4\\text{ mol} \\Rightarrow m = 0,4 \\cdot 46 = 18,4\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b29_sa06",
      "lessonId": "b29",
      "type": "sa",
      "lvl": "VD",
      "q": "Để tráng một lớp bạc lên ruột phích cần $5,4\\text{ g}$ bạc (Ag = 108). Nếu hiệu suất phản ứng tráng bạc đạt $75\\%$ thì cần dùng tối thiểu bao nhiêu gam glucose ($M = 180$)?",
      "ans": "6",
      "exp": "$n_{\\ce{Ag}} = 5,4/108 = 0,05\\text{ mol} \\Rightarrow n_{\\text{glu lí thuyết}} = 0,025\\text{ mol} \\Rightarrow n_{\\text{glu thực tế}} = \\frac{0,025}{0,75} = \\frac{1}{30}\\text{ mol} \\Rightarrow m = \\frac{180}{30} = 6\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b29_es01",
      "lessonId": "b29",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "So sánh điểm giống và khác nhau giữa <strong>Glucose ($\\ce{C6H12O6}$)</strong> và <strong>Saccharose ($\\ce{C12H22O11}$)</strong> về trạng thái tự nhiên, tính chất vật lí và tính chất hóa học. Viết PTHH tráng bạc của glucose và thủy phân của saccharose.",
      "rubric": [
        {
          "step": "Giống nhau: Đều là carbohydrate, chất rắn kết tinh không màu, vị ngọt, tan tốt trong nước.",
          "pts": 0.3
        },
        {
          "step": "Khác nhau: Glucose có trong nho chín/máu, tham gia phản ứng tráng bạc và lên men rượu, không bị thủy phân; Saccharose có trong mía/củ cải đường, ngọt hơn, không tráng bạc trực tiếp nhưng bị thủy phân tạo glucose + fructose.",
          "pts": 0.35
        },
        {
          "step": "Viết đúng 2 PTHH: $\\ce{C6H12O6 + Ag2O ->[NH3, t^\\circ] C6H12O7 + 2Ag v}$ và $\\ce{C12H22O11 + H2O ->[\\text{acid, } t^\\circ] C6H12O6 (glu) + C6H12O6 (fru)}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b29_es02",
      "lessonId": "b29",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết sơ đồ và phương trình hóa học cho chuỗi chuyển hóa sau: $$\\text{Saccharose} \\xrightarrow{(1)} \\text{Glucose} \\xrightarrow{(2)} \\text{Ethylic alcohol} \\xrightarrow{(3)} \\text{Acetic acid}$$",
      "rubric": [
        {
          "step": "(1) $\\ce{C12H22O11 + H2O ->[\\text{acid/enzyme, } t^\\circ] C6H12O6 (glu) + C6H12O6 (fru)}$.",
          "pts": 0.35
        },
        {
          "step": "(2) $\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$.",
          "pts": 0.35
        },
        {
          "step": "(3) $\\ce{C2H5OH + O2 ->[\\text{men giấm}] CH3COOH + H2O}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b29_es03",
      "lessonId": "b29",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Lên men $54\\text{ g}$ glucose ($M = 180$) thu được khí $\\ce{CO2}$ và ethylic alcohol với hiệu suất $90\\%$.<br/>a) Tính khối lượng ethylic alcohol ($M = 46$) thu được.<br/>b) Dẫn toàn bộ khí $\\ce{CO2}$ sinh ra vào dung dịch $\\ce{Ca(OH)2}$ dư, tính khối lượng kết tủa trắng $\\ce{CaCO3}$ ($M = 100$) thu được.",
      "rubric": [
        {
          "step": "a) $n_{\\text{glu}} = 54/180 = 0,3\\text{ mol}$. PTHH: $\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$.",
          "pts": 0.3
        },
        {
          "step": "Với $H = 90\\%$: $n_{\\ce{C2H5OH}} = n_{\\ce{CO2}} = 0,6 \\cdot 0,9 = 0,54\\text{ mol} \\Rightarrow m_{\\ce{C2H5OH}} = 0,54 \\cdot 46 = 24,84\\text{ g}$.",
          "pts": 0.4
        },
        {
          "step": "b) $n_{\\ce{CaCO3}} = n_{\\ce{CO2}} = 0,54\\text{ mol} \\Rightarrow m_{\\ce{CaCO3}} = 54\\text{ g}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b29_es04",
      "lessonId": "b29",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Hòa tan $28,08\\text{ g}$ hỗn hợp rắn gồm glucose ($M = 180$) và saccharose ($M = 342$) vào nước thành dung dịch X rồi chia làm 2 phần bằng nhau:<br/>• Phần 1 cho tác dụng với lượng dư $\\ce{AgNO3/NH3}$ đun nóng thu được $8,64\\text{ g}$ bạc (Ag = 108).<br/>• Phần 2 đem thủy phân hoàn toàn (acid, $t^\\circ$), trung hòa acid dư rồi cho tráng bạc dư.<br/>Tính khối lượng mỗi loại đường trong $28,08\\text{ g}$ ban đầu và khối lượng bạc thu được ở Phần 2.",
      "rubric": [
        {
          "step": "Phần 1 ($14,04\\text{ g}$): chỉ glucose tráng bạc $\\Rightarrow n_{\\ce{Ag}} = 8,64/108 = 0,08\\text{ mol} \\Rightarrow n_{\\text{glu/phần}} = 0,04\\text{ mol}$ ($7,2\\text{ g}$).",
          "pts": 0.35
        },
        {
          "step": "Suy ra trong 1 phần có $m_{\\text{sac}} = 14,04 - 7,2 = 6,84\\text{ g}$ ($0,02\\text{ mol}$). Vậy trong $28,08\\text{ g}$ ban đầu có $14,4\\text{ g}$ glucose và $13,68\\text{ g}$ saccharose.",
          "pts": 0.35
        },
        {
          "step": "Phần 2: $0,02\\text{ mol}$ saccharose thủy phân cho $0,02\\text{ mol}$ glu + $0,02\\text{ mol}$ fru $\\to$ tạo $4 \\cdot 0,02 = 0,08\\text{ mol Ag}$. Tổng $n_{\\ce{Ag}} = 0,08 + 0,08 = 0,16\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0,16 \\cdot 108 = 17,28\\text{ g}$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b30": [
    {
      "id": "b30_mc01",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức phân tử tổng quát dạng polymer của cả <strong>tinh bột</strong> và <strong>cellulose</strong> là gì?",
      "opts": [
        "$\\ce{(-CH2-CH2-)_n}$",
        "$\\ce{C6H12O6}$",
        "$\\ce{C12H22O11}$",
        "$\\ce{(C6H10O5)_n}$"
      ],
      "ans": 3,
      "exp": "Cả tinh bột và cellulose đều là polymer thiên nhiên có công thức dạng $\\ce{(C6H10O5)_n}$ (nhưng hệ số $n$ của cellulose lớn hơn rất nhiều)."
    },
    {
      "id": "b30_mc02",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong tự nhiên, <strong>tinh bột</strong> có hàm lượng cao nhất trong nhóm thực phẩm nào sau đây?",
      "opts": [
        "Thịt nạc, lòng trắng trứng",
        "Mỡ lợn, dầu đậu nành",
        "Sợi bông vải, thân gỗ, tre nứa",
        "Gạo, ngô, khoai, sắn, lúa mì"
      ],
      "ans": 3,
      "exp": "Tinh bột là chất dự trữ năng lượng có nhiều trong hạt ngũ cốc (gạo, ngô) và củ (khoai, sắn)."
    },
    {
      "id": "b30_mc03",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Cellulose</strong> là thành phần chính tạo nên bộ phận nào của thực vật (và có gần $98\\%$ trong sợi bông khô)?",
      "opts": [
        "Thành tế bào thực vật",
        "Hạt dự trữ tinh bột trong củ khoai",
        "Nhựa cây cao su",
        "Sắc tố diệp lục màu xanh"
      ],
      "ans": 0,
      "exp": "Cellulose tạo lớp vỏ khung vững chắc cho thành tế bào thực vật (bông ~98%, gỗ 40–50%)."
    },
    {
      "id": "b30_mc04",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Thuốc thử đặc trưng nhất dùng để nhận biết <strong>hồ tinh bột</strong> (hoặc kiểm tra tinh bột trong lát khoai, cơm) là gì?",
      "opts": [
        "Nước bromine — mất màu da cam",
        "Giấy quỳ tím — hóa đỏ",
        "Dung dịch iodine ($\\ce{I2}$) — xuất hiện màu xanh tím",
        "Dung dịch $\\ce{AgNO3/NH3}$ — tráng bạc"
      ],
      "ans": 2,
      "exp": "Hồ tinh bột tác dụng với dung dịch iodine tạo hợp chất có màu xanh tím đặc trưng.",
      "svg": "chem_starch_iodine"
    },
    {
      "id": "b30_mc05",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi <strong>thủy phân hoàn toàn</strong> tinh bột hoặc cellulose trong môi trường acid đun nóng đều thu được duy nhất một sản phẩm là chất nào?",
      "opts": [
        "Saccharose ($\\ce{C12H22O11}$)",
        "Ethylic alcohol ($\\ce{C2H5OH}$)",
        "Glycerol ($\\ce{C3H5(OH)3}$)",
        "Glucose ($\\ce{C6H12O6}$)"
      ],
      "ans": 3,
      "exp": "$\\ce{(C6H10O5)_n + nH2O ->[\\text{acid, } t^\\circ] nC6H12O6}$."
    },
    {
      "id": "b30_mc06",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Tính tan của tinh bột và cellulose trong nước có đặc điểm nào sau đây?",
      "opts": [
        "Cellulose tan tốt trong nước nóng, tinh bột không tan",
        "Tinh bột tạo hồ trong nước nóng; cellulose không tan",
        "Cả hai đều là chất lỏng trộn lẫn với nước",
        "Cả hai đều tan vô hạn trong nước lạnh"
      ],
      "ans": 1,
      "exp": "Tinh bột trương phồng trong nước nóng tạo hồ tinh bột; cellulose dạng sợi hoàn toàn không tan trong nước."
    },
    {
      "id": "b30_mc07",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong cây xanh, tinh bột và cellulose được tổng hợp từ khí $\\ce{CO2}$ và nước nhờ quá trình nào?",
      "opts": [
        "Quá trình quang hợp",
        "Quá trình lên men giấm",
        "Quá trình hô hấp kị khí",
        "Quá trình xà phòng hóa"
      ],
      "ans": 0,
      "exp": "Quang hợp: $\\ce{6nCO2 + 5nH2O ->[\\text{ánh sáng, diệp lục}] (C6H10O5)_n + 6nO2 ^}$."
    },
    {
      "id": "b30_mc08",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Ứng dụng công nghiệp chủ yếu của <strong>cellulose</strong> (từ gỗ, tre, nứa, sợi bông) là sản xuất những sản phẩm nào?",
      "opts": [
        "Giấy viết, vải sợi bông, đồ gỗ xây dựng",
        "Dầu ăn và xà phòng thơm",
        "Xăng dầu và nhựa đường",
        "Rượu vang và giấm ăn trực tiếp bằng lên men"
      ],
      "ans": 0,
      "exp": "Cellulose là nguyên liệu cốt lõi của ngành công nghiệp giấy, dệt may (vải cotton) và chế biến gỗ."
    },
    {
      "id": "b30_mc09",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "TH",
      "q": "Khẳng định nào sau đây là <strong>đúng</strong> khi so sánh Tinh bột $\\ce{(C6H10O5)_n}$ và Cellulose $\\ce{(C6H10O5)_m}$?",
      "opts": [
        "Chúng là đồng phân của nhau vì viết cùng công thức $\\ce{(C6H10O5)_n}$",
        "Chúng KHÔNG phải là đồng phân của nhau vì số mắt xích của cellulose lớn hơn rất nhiều",
        "Cả hai đều làm dung dịch iodine chuyển sang màu xanh tím",
        "Cơ thể người có enzyme tiêu hóa được cả hai thành glucose"
      ],
      "ans": 1,
      "exp": "Bẫy kinh điển: Tuy cùng dạng công thức $\\ce{(C6H10O5)_n}$, hệ số $m \\gg n$ nên khối lượng phân tử khác nhau rất xa $\\Rightarrow$ KHÔNG phải đồng phân.",
      "svg": "chem_starch_iodine"
    },
    {
      "id": "b30_mc10",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi nhai kĩ một miếng cơm trắng (không có đường) trong miệng một lúc lâu, ta cảm thấy có <strong>vị ngọt nhẹ</strong> là do đâu?",
      "opts": [
        "Enzyme amylase thủy phân một phần tinh bột thành đường",
        "Do răng nghiền nát cellulose thành đường saccharose",
        "Do cơm phản ứng với khí oxygen trong miệng tạo muối ngọt",
        "Do nước bọt có sẵn đường mía"
      ],
      "ans": 0,
      "exp": "Enzyme amylase trong tuyến nước bọt xúc tác quá trình thủy phân một phần tinh bột ngay trong khoang miệng."
    },
    {
      "id": "b30_mc11",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao cơ thể người không tiêu hóa được cellulose thành chất dinh dưỡng (glucose) như trâu, bò nhưng các bác sĩ vẫn khuyên phải ăn nhiều rau xanh giàu <strong>chất xơ (cellulose)</strong>?",
      "opts": [
        "Vì chất xơ cung cấp năng lượng gấp 5 lần chất béo",
        "Vì chất xơ có vị ngọt giúp ăn ngon miệng hơn",
        "Kích thích nhu động ruột, hỗ trợ tiêu hóa tốt",
        "Vì chất xơ hòa tan trực tiếp vào máu làm tăng đường huyết"
      ],
      "ans": 2,
      "exp": "Người không có enzyme cellulase nhưng chất xơ đóng vai trò thiết yếu giúp làm sạch đường ruột và hỗ trợ hệ tiêu hóa khỏe mạnh."
    },
    {
      "id": "b30_mc12",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "TH",
      "q": "Nếu đun nóng ống nghiệm đang chứa dung dịch hỗn hợp <strong>hồ tinh bột + iodine (màu xanh tím)</strong> đến gần sôi rồi để nguội trở lại thì hiện tượng xảy ra là:",
      "opts": [
        "Đun nóng mất màu xanh tím; để nguội hiện màu lại",
        "Không có sự thay đổi màu sắc nào",
        "Màu xanh tím đậm dần lên thành màu đen đặc",
        "Xuất hiện kết tủa bạc sáng bóng"
      ],
      "ans": 0,
      "exp": "Khi đun nóng, mạch xoắn tinh bột duỗi ra giải phóng phân tử $\\ce{I2}$ làm mất màu; để nguội mạch xoắn lại giữ $\\ce{I2}$ nên hiện lại màu xanh tím."
    },
    {
      "id": "b30_mc13",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "TH",
      "q": "Để phân biệt 3 dung dịch không màu mất nhãn: <strong>Glucose, Saccharose và Hồ tinh bột</strong>, thứ tự dùng thuốc thử hợp lí nhất là:",
      "opts": [
        "Chỉ cần dùng nước lạnh",
        "Dùng dung dịch NaOH $\\to$ Dùng dung dịch HCl",
        "Dùng giấy quỳ tím $\\to$ Dùng đá vôi $\\ce{CaCO3}$",
        "Dùng dd $\\ce{I2}$ rồi dùng $\\ce{AgNO3/NH3}$ đun nóng"
      ],
      "ans": 3,
      "exp": "Hồ tinh bột + $\\ce{I2} \\to$ xanh tím; Glucose + $\\ce{AgNO3/NH3} \\to$ tráng bạc; Saccharose không hiện tượng với cả hai."
    },
    {
      "id": "b30_mc14",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "VD",
      "q": "Thủy phân hoàn toàn $16,2\\text{ g}$ tinh bột (mắt xích $\\ce{C6H10O5}$ có $M = 162$) trong môi trường acid đun nóng. Khối lượng glucose ($M = 180$) thu được là bao nhiêu?",
      "opts": [
        "$9\\text{ g}$",
        "$18\\text{ g}$",
        "$36\\text{ g}$",
        "$16,2\\text{ g}$"
      ],
      "ans": 1,
      "exp": "Số mol mắt xích $= 16,2/162 = 0,1\\text{ mol} = n_{\\text{glu}} \\Rightarrow m_{\\text{glu}} = 0,1 \\cdot 180 = 18\\text{ g}$."
    },
    {
      "id": "b30_mc15",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "VD",
      "q": "Thủy phân hoàn toàn $32,4\\text{ g}$ tinh bột với hiệu suất đạt $75\\%$, sau đó cho toàn bộ lượng glucose tạo thành tham gia phản ứng tráng bạc dư. Khối lượng kim loại bạc (Ag = 108) thu được là bao nhiêu?",
      "opts": [
        "$43,2\\text{ g}$",
        "$16,2\\text{ g}$",
        "$32,4\\text{ g}$",
        "$21,6\\text{ g}$"
      ],
      "ans": 2,
      "exp": "$n_{\\text{mắt xích}} = 32,4/162 = 0,2\\text{ mol} \\Rightarrow n_{\\text{glu}} = 0,2 \\cdot 0,75 = 0,15\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 0,3\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0,3 \\cdot 108 = 32,4\\text{ g}$."
    },
    {
      "id": "b30_mc16",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "VD",
      "q": "Trong quá trình quang hợp của cây xanh, để tổng hợp được $162\\text{ g}$ tinh bột ($1\\text{ mol}$ mắt xích $\\ce{C6H10O5}$), cây xanh đã hấp thụ bao nhiêu lít khí $\\ce{CO2}$ (ở đkc $24,79\\text{ L/mol}$)?",
      "opts": [
        "$74,37\\text{ L}$",
        "$24,79\\text{ L}$",
        "$148,74\\text{ L}$",
        "$123,95\\text{ L}$"
      ],
      "ans": 2,
      "exp": "Theo $\\ce{6nCO2 + 5nH2O -> (C6H10O5)_n + 6nO2}$: $1\\text{ mol}$ mắt xích cần $6\\text{ mol }\\ce{CO2} \\Rightarrow V = 6 \\cdot 24,79 = 148,74\\text{ L}$."
    },
    {
      "id": "b30_mc17",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Ở điều kiện thường, trạng thái và màu sắc của <strong>tinh bột</strong> là gì?",
      "opts": [
        "Chất lỏng trong suốt có vị ngọt",
        "Chất rắn dạng bột màu trắng, không mùi, không vị",
        "Chất rắn dạng sợi dai màu xanh",
        "Chất khí không màu"
      ],
      "ans": 1,
      "exp": "Tinh bột là chất rắn vô định hình, dạng bột màu trắng, không tan trong nước lạnh."
    },
    {
      "id": "b30_mc18",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong các vật liệu/nguyên liệu sau, vật liệu nào có hàm lượng <strong>cellulose</strong> cao nhất (gần $98\\%$)?",
      "opts": [
        "Sợi bông khô",
        "Củ khoai tây",
        "Quả nho chín",
        "Hạt gạo trắng"
      ],
      "ans": 0,
      "exp": "Sợi bông gần như là cellulose tinh khiết (~98%); gỗ khô chứa 40–50% cellulose."
    },
    {
      "id": "b30_mc19",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi nhỏ một giọt dung dịch iodine ($\\ce{I2}$) lên mặt cắt củ khoai lang sống (hoặc cơm trắng), hiện tượng quan sát được là:",
      "opts": [
        "Bề mặt lập tức chuyển sang màu xanh tím đậm",
        "Xuất hiện bọt khí không màu",
        "Bề mặt chuyển sang màu đỏ tươi",
        "Không có sự đổi màu nào"
      ],
      "ans": 0,
      "exp": "Khoai lang và cơm chứa rất nhiều tinh bột nên tạo phức màu xanh tím đặc trưng với iodine."
    },
    {
      "id": "b30_mc20",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong hệ tiêu hóa của người, tinh bột từ cơm, bánh mì cuối cùng bị enzyme thủy phân hoàn toàn thành chất nào để hấp thụ vào máu?",
      "opts": [
        "Glycerol",
        "Ethylic alcohol",
        "Saccharose ($\\ce{C12H22O11}$)",
        "Glucose ($\\ce{C6H12O6}$)"
      ],
      "ans": 3,
      "exp": "Thủy phân hoàn toàn tinh bột tạo sản phẩm duy nhất là glucose cung cấp năng lượng cho tế bào."
    },
    {
      "id": "b30_mc21",
      "lessonId": "b30",
      "type": "mc",
      "lvl": "VD",
      "q": "Thủy phân hoàn toàn $48,6\\text{ g}$ tinh bột (mắt xích $\\ce{C6H10O5}$ có $M = 162$, hiệu suất $100\\%$) thu được bao nhiêu gam glucose ($M = 180$)?",
      "opts": [
        "$27\\text{ g}$",
        "$36\\text{ g}$",
        "$48,6\\text{ g}$",
        "$54\\text{ g}$"
      ],
      "ans": 3,
      "exp": "$n_{\\text{mắt xích}} = 48,6/162 = 0,3\\text{ mol} = n_{\\text{glu}} \\Rightarrow m_{\\text{glu}} = 0,3 \\cdot 180 = 54\\text{ g}$."
    },
    {
      "id": "b30_tf01",
      "lessonId": "b30",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát thí nghiệm nhỏ dung dịch Iodine ($\\ce{I2}$) vào ống nghiệm chứa hồ tinh bột và ống nghiệm chứa mẫu bông (cellulose):",
      "stmts": [
        {
          "t": "Cả tinh bột và cellulose đều là đồng phân cấu tạo của nhau.",
          "a": false
        },
        {
          "t": "Ống nghiệm chứa hồ tinh bột lập tức xuất hiện màu xanh tím đặc trưng.",
          "a": true
        },
        {
          "t": "Ống nghiệm chứa mẫu bông cellulose không xuất hiện màu xanh tím.",
          "a": true
        },
        {
          "t": "Phản ứng màu với iodine thường dùng để kiểm tra sự có mặt của tinh bột trong khoai, gạo, bột mì.",
          "a": true
        }
      ],
      "exp": "Tinh bột và cellulose có hệ số polymer hóa khác nhau rất lớn ($m \\gg n$) nên KHÔNG phải đồng phân.",
      "svg": "chem_starch_iodine"
    },
    {
      "id": "b30_tf02",
      "lessonId": "b30",
      "type": "tf",
      "lvl": "TH",
      "q": "So sánh điểm giống và khác nhau giữa Tinh bột và Cellulose:",
      "stmts": [
        {
          "t": "Cả hai đều là polymer thiên nhiên thuộc nhóm carbohydrate, công thức chung dạng $\\ce{(C6H10O5)_n}$.",
          "a": true
        },
        {
          "t": "Khi thủy phân hoàn toàn bằng dung dịch acid đun nóng, cả hai đều chỉ tạo ra một sản phẩm là glucose.",
          "a": true
        },
        {
          "t": "Cellulose tan rất tốt trong nước nóng tạo thành hồ cellulose dùng làm keo dán.",
          "a": false
        },
        {
          "t": "Tinh bột là thức ăn giàu năng lượng cho người, còn cellulose cung cấp chất xơ hỗ trợ tiêu hóa.",
          "a": true
        }
      ],
      "exp": "Cellulose không tan trong cả nước lạnh và nước nóng; chỉ có tinh bột mới tạo hồ tinh bột trong nước nóng."
    },
    {
      "id": "b30_tf03",
      "lessonId": "b30",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét quá trình quang hợp tổng hợp tinh bột và cellulose trong cây xanh ($\\ce{6nCO2 + 5nH2O ->[\\text{as, diệp lục}] (C6H10O5)_n + 6nO2}$):",
      "stmts": [
        {
          "t": "Cây xanh hấp thụ khí nhà kính $\\ce{CO2}$ và giải phóng khí $\\ce{O2}$ duy trì sự sống trên Trái Đất.",
          "a": true
        },
        {
          "t": "Quá trình quang hợp tổng hợp tinh bột diễn ra mạnh nhất vào ban đêm khi không có ánh sáng.",
          "a": false
        },
        {
          "t": "Quá trình quang hợp chuyển hóa quang năng Mặt Trời thành hóa năng tích trữ trong tinh bột và cellulose.",
          "a": true
        },
        {
          "t": "Cứ tổng hợp được $162\\text{ g}$ tinh bột thì cây xanh thải ra môi trường $6\\text{ mol}$ khí $\\ce{O2}$ ($192\\text{ g}$).",
          "a": true
        }
      ],
      "exp": "Quang hợp bắt buộc cần năng lượng ánh sáng Mặt Trời (và diệp lục) nên diễn ra vào ban ngày."
    },
    {
      "id": "b30_tf04",
      "lessonId": "b30",
      "type": "tf",
      "lvl": "VD",
      "q": "Từ $1\\text{ tấn}$ gạo chứa $81\\%$ tinh bột nguyên chất, người ta thủy phân hoàn toàn tinh bột thành glucose với hiệu suất $80\\%$:",
      "stmts": [
        {
          "t": "Với hiệu suất $80\\%$, khối lượng glucose thực tế thu được là $720\\text{ kg}$.",
          "a": true
        },
        {
          "t": "Khối lượng glucose thu được theo lí thuyết (hiệu suất $100\\%$) là $900\\text{ kg}$.",
          "a": true
        },
        {
          "t": "Khối lượng tinh bột nguyên chất có trong $1\\text{ tấn}$ gạo là $810\\text{ kg}$.",
          "a": true
        },
        {
          "t": "Nếu lấy $720\\text{ kg}$ glucose đó cho phản ứng với dung dịch $\\ce{I2}$ sẽ tạo màu xanh tím đậm.",
          "a": false
        }
      ],
      "exp": "Glucose không phản ứng tạo màu xanh tím với dung dịch $\\ce{I2}$ (chỉ hồ tinh bột mới tạo màu xanh tím)."
    },
    {
      "id": "b30_sa01",
      "lessonId": "b30",
      "type": "sa",
      "lvl": "NB",
      "q": "Khối lượng mol của một mắt xích $\\ce{C6H10O5}$ trong phân tử tinh bột hoặc cellulose bằng bao nhiêu g/mol?",
      "ans": "162",
      "exp": "$M_{\\text{mắt xích}} = 12\\cdot 6 + 1\\cdot 10 + 16\\cdot 5 = 162\\text{ g/mol}$.",
      "unit": "g/mol"
    },
    {
      "id": "b30_sa02",
      "lessonId": "b30",
      "type": "sa",
      "lvl": "TH",
      "q": "Một phân tử tinh bột có khối lượng phân tử trung bình bằng $162\\,000\\text{ amu}$. Phân tử tinh bột đó gồm bao nhiêu mắt xích $\\ce{C6H10O5}$?",
      "ans": "1000",
      "exp": "$n = \\frac{162\\,000}{162} = 1000$ mắt xích.",
      "unit": "mắt xích"
    },
    {
      "id": "b30_sa03",
      "lessonId": "b30",
      "type": "sa",
      "lvl": "TH",
      "q": "Thủy phân hoàn toàn $81\\text{ g}$ tinh bột (hiệu suất $100\\%$) thu được bao nhiêu gam glucose ($M = 180$)?",
      "ans": "90",
      "exp": "$n = 81/162 = 0,5\\text{ mol} \\Rightarrow m_{\\text{glu}} = 0,5 \\cdot 180 = 90\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b30_sa04",
      "lessonId": "b30",
      "type": "sa",
      "lvl": "TH",
      "q": "Thủy phân hoàn toàn $32,4\\text{ g}$ cellulose ($M_{\\text{mắt xích}} = 162$) cần dùng tối thiểu bao nhiêu gam nước ($M = 18$)?",
      "ans": "3,6",
      "exp": "$n_{\\text{mắt xích}} = 0,2\\text{ mol} = n_{\\ce{H2O}} \\Rightarrow m_{\\ce{H2O}} = 0,2 \\cdot 18 = 3,6\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b30_sa05",
      "lessonId": "b30",
      "type": "sa",
      "lvl": "VD",
      "q": "Thủy phân $162\\text{ g}$ tinh bột với hiệu suất $85\\%$ thu được bao nhiêu gam glucose?",
      "ans": "153",
      "exp": "$m_{\\text{glu}} = 1 \\cdot 180 \\cdot 0,85 = 153\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b30_sa06",
      "lessonId": "b30",
      "type": "sa",
      "lvl": "VD",
      "q": "Lên men $324\\text{ g}$ tinh bột thành ethylic alcohol ($M = 46$) với hiệu suất cả quá trình đạt $50\\%$. Tính khối lượng ethylic alcohol thu được (theo gam).",
      "ans": "92",
      "exp": "$n_{\\text{mắt xích}} = 2\\text{ mol} \\Rightarrow n_{\\ce{C2H5OH}} = 4 \\cdot 0,5 = 2\\text{ mol} \\Rightarrow m = 2 \\cdot 46 = 92\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b30_es01",
      "lessonId": "b30",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "So sánh điểm giống và khác nhau giữa <strong>Tinh bột</strong> và <strong>Cellulose</strong> về trạng thái tự nhiên, tính tan, phản ứng thủy phân và phản ứng với dung dịch iodine ($\\ce{I2}$).",
      "rubric": [
        {
          "step": "Giống nhau: Đều là polymer thiên nhiên dạng $\\ce{(C6H10O5)_n}$; đều bị thủy phân hoàn toàn trong môi trường acid đun nóng tạo glucose.",
          "pts": 0.4
        },
        {
          "step": "Khác nhau vật lí: Tinh bột dạng bột trắng, tạo hồ tinh bột trong nước nóng; cellulose dạng sợi trắng, hoàn toàn không tan trong nước.",
          "pts": 0.3
        },
        {
          "step": "Khác nhau hóa học & cấu trúc: Hồ tinh bột + $\\ce{I2}$ cho màu xanh tím (cellulose không); hệ số mắt xích cellulose lớn hơn nhiều ($m \\gg n$) nên không phải đồng phân.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b30_es02",
      "lessonId": "b30",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày cách nhận biết bằng phương pháp hóa học 3 lọ dung dịch mất nhãn: <strong>Hồ tinh bột, Glucose và Saccharose</strong>. Viết PTHH minh họa (nếu có).",
      "rubric": [
        {
          "step": "Bước 1: Nhỏ dung dịch iodine ($\\ce{I2}$) vào 3 mẫu — mẫu chuyển màu <strong>xanh tím</strong> là <strong>Hồ tinh bột</strong>.",
          "pts": 0.35
        },
        {
          "step": "Bước 2: Đun nóng nhẹ 2 mẫu còn lại với dung dịch $\\ce{AgNO3/NH3}$ — mẫu tạo lớp <strong>bạc sáng bóng</strong> bám thành ống nghiệm là <strong>Glucose</strong> ($\\ce{C6H12O6 + Ag2O ->[NH3, t^\\circ] C6H12O7 + 2Ag v}$).",
          "pts": 0.45
        },
        {
          "step": "Mẫu không có hiện tượng với cả hai thuốc thử là <strong>Saccharose</strong>.",
          "pts": 0.2
        }
      ]
    },
    {
      "id": "b30_es03",
      "lessonId": "b30",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Viết phương trình hóa học của quá trình quang hợp tạo tinh bột trong cây xanh và giải thích 2 lợi ích lớn của việc trồng nhiều cây xanh đối với bầu khí quyển và đời sống con người.",
      "rubric": [
        {
          "step": "PTHH quang hợp: $\\ce{6nCO2 + 5nH2O ->[\\text{ánh sáng, diệp lục}] (C6H10O5)_n + 6nO2 ^}$.",
          "pts": 0.4
        },
        {
          "step": "Lợi ích 1: Hấp thụ khí nhà kính $\\ce{CO2}$ giúp giảm hiệu ứng nhà kính và làm dịu biến đổi khí hậu, đồng thời giải phóng $\\ce{O2}$ cho hô hấp.",
          "pts": 0.3
        },
        {
          "step": "Lợi ích 2: Tổng hợp tinh bột (lương thực) và cellulose (gỗ, giấy, sợi bông, chất xơ) phục vụ trực tiếp đời sống con người.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b30_es04",
      "lessonId": "b30",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Để sản xuất $180\\text{ kg}$ glucose từ khoai mì (sắn) tươi chứa $27\\%$ tinh bột nguyên chất với hiệu suất phản ứng thủy phân đạt $75\\%$, cần dùng bao nhiêu kilôgam khoai mì tươi?",
      "rubric": [
        {
          "step": "Sơ đồ: $\\ce{(C6H10O5)_n ->[+H2O] nC6H12O6}$ ($162\\text{ kg}$ tinh bột cho lí thuyết $180\\text{ kg}$ glucose).",
          "pts": 0.3
        },
        {
          "step": "Khối lượng tinh bột nguyên chất thực tế cần dùng ($H = 75\\%$): $m_{\\text{tb}} = \\frac{162}{0,75} = 216\\text{ kg}$.",
          "pts": 0.35
        },
        {
          "step": "Khối lượng khoai mì tươi (chứa $27\\%$ tinh bột): $m_{\\text{khoai mì}} = \\frac{216}{0,27} = 800\\text{ kg}$.",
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
