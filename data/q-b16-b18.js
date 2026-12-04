/**
 * X-Sci 9 Pro — Nhóm 5, Lượt 2 (Gói 5.6): Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 16, Bài 17, Bài 18)
 * Đường dẫn: data/q-b16-b18.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 */
(function () {
  const PACK = {
  "b16": [
    {
      "id": "b16_mc01",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Hầu hết các dạng năng lượng trên Trái Đất (quang hợp, gió, thủy điện, nhiên liệu hóa thạch) đều có nguồn gốc ban đầu từ đâu?",
      "opts": [
        "Từ gió trong khí quyển Sao Hỏa",
        "Từ năng lượng của Mặt Trăng",
        "Từ dòng điện lưới do con người tạo ra",
        "Từ năng lượng của Mặt Trời"
      ],
      "ans": 3,
      "exp": "Năng lượng bức xạ từ Mặt Trời là nguồn gốc khởi phát của vòng năng lượng trên Trái Đất."
    },
    {
      "id": "b16_mc02",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm nhiên liệu nào sau đây là <strong>3 loại năng lượng hóa thạch</strong> phổ biến nhất?",
      "opts": [
        "Gió, ánh sáng Mặt Trời và thủy triều",
        "Than củi, dầu dừa và khí biogas",
        "Nước chảy, địa nhiệt và sinh khối",
        "Than đá, dầu mỏ và khí thiên nhiên"
      ],
      "ans": 3,
      "exp": "Nhiên liệu hóa thạch gồm than đá (rắn), dầu mỏ (lỏng) và khí thiên nhiên (khí)."
    },
    {
      "id": "b16_mc03",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Năng lượng hóa thạch được hình thành trong tự nhiên theo cơ chế nào?",
      "opts": [
        "Từ phản ứng phân hạch hạt nhân trong khí quyển",
        "Từ sự đóng băng của nước biển ở hai cực",
        "Từ việc con người đốt gỗ cây trồng thành than trong vài ngày",
        "Xác sinh vật bị vùi lấp hàng trăm triệu năm"
      ],
      "ans": 3,
      "exp": "Nhiên liệu hóa thạch tích lũy năng lượng Mặt Trời cổ đại từ xác sinh vật phân hủy kị khí qua hàng trăm triệu năm."
    },
    {
      "id": "b16_mc04",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong vòng năng lượng giữa các vật sống, thực vật xanh hấp thụ năng lượng ánh sáng Mặt Trời nhờ quá trình nào để tích trữ thành hóa năng?",
      "opts": [
        "Quá trình quang hợp",
        "Quá trình bay hơi nước",
        "Quá trình lên men rượu",
        "Quá trình hô hấp tế bào"
      ],
      "ans": 0,
      "exp": "Quang hợp chuyển hóa quang năng Mặt Trời thành hóa năng tích trữ trong chất hữu cơ của thực vật."
    },
    {
      "id": "b16_mc05",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Đốt cháy nhiên liệu hóa thạch phát thải lượng lớn khí nào sau đây là nguyên nhân hàng đầu gây <strong>hiệu ứng nhà kính và ấm lên toàn cầu</strong>?",
      "opts": [
        "Khí carbon dioxide ($\\ce{CO2}$)",
        "Khí nitrogen ($\\ce{N2}$)",
        "Khí oxygen ($\\ce{O2}$)",
        "Khí helium ($\\ce{He}$)"
      ],
      "ans": 0,
      "exp": "Đốt than đá, dầu mỏ, khí đốt giải phóng lượng khổng lồ khí $\\ce{CO2}$ gây tăng hiệu ứng nhà kính."
    },
    {
      "id": "b16_mc06",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Ngoài $\\ce{CO2}$, việc đốt cháy than đá và dầu mỏ chứa tạp chất lưu huỳnh, nitrogen còn phát thải các khí $\\ce{SO2, NO_x}$ gây ra hiện tượng môi trường nguy hại nào?",
      "opts": [
        "Sự hình thành cầu vồng",
        "Mưa acid và ô nhiễm không khí",
        "Hiện tượng nhật thực",
        "Hiện tượng thủy triều dâng"
      ],
      "ans": 1,
      "exp": "$\\ce{SO2}$ và $\\ce{NO_x}$ kết hợp với hơi nước và $\\ce{O2}$ trong khí quyển tạo acid $\\ce{H2SO4, HNO3}$ gây mưa acid."
    },
    {
      "id": "b16_mc07",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Ưu điểm nổi bật khiến nhiên liệu hóa thạch vẫn được sử dụng rộng rãi hiện nay là gì?",
      "opts": [
        "Có thể tự tái tạo lại chỉ sau vài ngày sử dụng",
        "Chi phí khai thác bằng 0",
        "Trữ lượng công nghiệp sẵn có, dễ dự trữ và vận chuyển",
        "Hoàn toàn không gây phát thải khí nhà kính khi đốt"
      ],
      "ans": 2,
      "exp": "Nhiên liệu hóa thạch có mật độ năng lượng cao, dễ lưu trữ/vận chuyển và hạ tầng công nghệ đã hoàn thiện."
    },
    {
      "id": "b16_mc08",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Theo SGK KHTN 9, trong cơ cấu giá bán của nhiên liệu hóa thạch, <strong>chi phí khai thác</strong> thường chiếm tới khoảng bao nhiêu phần trăm?",
      "opts": [
        "Đúng $100\\%$",
        "Khoảng $5\\%$",
        "Khoảng $50\\%$",
        "Dưới $1\\%$"
      ],
      "ans": 2,
      "exp": "Chi phí khai thác nhiên liệu hóa thạch (mỏ than, giàn khoan dầu khí) chiếm tỉ trọng rất lớn, khoảng ~50% giá bán."
    },
    {
      "id": "b16_mc09",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "TH",
      "q": "Chuỗi chuyển hóa năng lượng nào mô tả đúng <strong>vòng tuần hoàn nước</strong> dẫn tới hoạt động của nhà máy thủy điện?",
      "opts": [
        "Quang năng $\\to$ Nhiệt $\\to$ Thế năng $\\to$ Động năng $\\to$ Điện",
        "Hóa năng của nước $\\to$ Nhiệt năng $\\to$ Điện năng",
        "Năng lượng hạt nhân $\\to$ Động năng nước $\\to$ Điện năng",
        "Điện năng $\\to$ Quang năng $\\to$ Thế năng nước"
      ],
      "ans": 0,
      "exp": "Nhiệt Mặt Trời làm bốc hơi nước biển tạo mưa tích trữ nước trên hồ cao (thế năng), chảy xuống thành động năng quay tuabin phát điện.",
      "svg": "phy_energy_conv"
    },
    {
      "id": "b16_mc10",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao năng lượng hóa thạch được xếp vào nhóm <strong>năng lượng không tái tạo</strong>?",
      "opts": [
        "Vì chúng không có nguồn gốc từ Mặt Trời",
        "Hình thành hàng trăm triệu năm, rất chậm so với tốc độ dùng",
        "Vì đốt cháy xong không thu lại được nhiệt năng",
        "Vì con người không thể khai thác được nữa"
      ],
      "ans": 1,
      "exp": "Tốc độ tiêu thụ hiện nay nhanh gấp hàng triệu lần tốc độ hình thành địa chất nên trữ lượng sẽ cạn kiệt dần."
    },
    {
      "id": "b16_mc11",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "TH",
      "q": "Loại nhiên liệu nào sau đây <strong>không phải</strong> là nhiên liệu hóa thạch?",
      "opts": [
        "Dầu thô khai thác ngoài khơi",
        "Than đá (than antraxit)",
        "Khí thiên nhiên (chủ yếu $\\ce{CH4}$)",
        "Than củi (đốt từ gỗ cây mới trồng)"
      ],
      "ans": 3,
      "exp": "Than củi làm từ gỗ sinh khối hiện đại (năng lượng sinh khối tái tạo được khi trồng lại rừng), không phải nhiên liệu hóa thạch."
    },
    {
      "id": "b16_mc12",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong một nhà máy <strong>nhiệt điện chạy than</strong>, quá trình chuyển hóa năng lượng chính diễn ra theo trình tự nào?",
      "opts": [
        "Thế năng của than $\\to$ Điện năng",
        "Điện năng $\\to$ Hóa năng của than",
        "Hóa năng $\\to$ Nhiệt năng $\\to$ Cơ năng $\\to$ Điện năng",
        "Quang năng $\\to$ Điện năng trực tiếp"
      ],
      "ans": 2,
      "exp": "Đốt than giải phóng nhiệt năng biến nước thành hơi áp suất cao làm quay tuabin (cơ năng) dẫn động máy phát điện (điện năng)."
    },
    {
      "id": "b16_mc13",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong chuỗi thức ăn: <em>Cỏ $\\to$ Thỏ $\\to$ Cáo</em>, năng lượng hóa học truyền từ mắt xích này sang mắt xích kế tiếp có đặc điểm gì?",
      "opts": [
        "Tăng dần gấp đôi sau mỗi mắt xích",
        "Giảm dần qua mỗi bậc do tiêu hao nhiệt và hô hấp",
        "Giữ nguyên $100\\%$ không bị thất thoát chút nào",
        "Không liên quan đến năng lượng Mặt Trời"
      ],
      "ans": 1,
      "exp": "Ở mỗi bậc sinh vật, phần lớn năng lượng chuyển thành nhiệt năng tỏa ra môi trường qua hô hấp và hoạt động sống."
    },
    {
      "id": "b16_mc14",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "VD",
      "q": "Một nhà máy nhiệt điện than có hiệu suất chuyển hóa năng lượng đạt $35\\%$. Biết năng suất tỏa nhiệt của than đá là $28\\text{ MJ/kg}$. Để sản xuất ra $1\\text{ kWh}$ điện năng ($3,6\\text{ MJ}$), nhà máy cần đốt khoảng bao nhiêu kg than đá?",
      "opts": [
        "Khoảng $0,13\\text{ kg}$",
        "Khoảng $1,25\\text{ kg}$",
        "Khoảng $2,80\\text{ kg}$",
        "Khoảng $0,37\\text{ kg}$"
      ],
      "ans": 3,
      "exp": "Nhiệt lượng toàn phần cần cung cấp: $Q = \\frac{3,6}{0,35} \\approx 10,29\\text{ MJ} \\Rightarrow m = \\frac{10,29}{28} \\approx 0,367 \\approx 0,37\\text{ kg}$."
    },
    {
      "id": "b16_mc15",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "VD",
      "q": "Một chiếc xe ô tô chạy xăng tiêu thụ hết $6\\text{ lít}$ xăng trên quãng đường $100\\text{ km}$. Biết đốt cháy hoàn toàn $1\\text{ lít}$ xăng phát thải khoảng $2,3\\text{ kg}$ khí $\\ce{CO2}$. Lượng $\\ce{CO2}$ xe thải ra trên quãng đường đó là bao nhiêu?",
      "opts": [
        "$6,0\\text{ kg}$",
        "$13,8\\text{ kg}$",
        "$23,0\\text{ kg}$",
        "$2,3\\text{ kg}$"
      ],
      "ans": 1,
      "exp": "Lượng khí thải $m_{\\ce{CO2}} = 6 \\times 2,3 = 13,8\\text{ kg}$."
    },
    {
      "id": "b16_mc16",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "VD",
      "q": "Giá bán lẻ xăng dầu trên thị trường thế giới thường biến động mạnh <strong>không phải</strong> do yếu tố nào sau đây?",
      "opts": [
        "Sự thay đổi màu sắc của bầu trời theo mùa",
        "Biến động cung – cầu toàn cầu và tình hình địa chính trị",
        "Chính sách thuế, phí bảo vệ môi trường của từng quốc gia",
        "Chi phí khai thác, lọc hóa dầu và vận chuyển biển"
      ],
      "ans": 0,
      "exp": "Giá nhiên liệu hóa thạch chịu tác động trực tiếp từ chi phí khai thác (~50%), vận chuyển, chế biến, thuế phí và cung – cầu thị trường."
    },
    {
      "id": "b16_mc17",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Dạng nhiên liệu hóa thạch nào tồn tại ở <strong>thể khí</strong> trong điều kiện thường?",
      "opts": [
        "Nhựa đường",
        "Than đá",
        "Khí thiên nhiên",
        "Dầu thô"
      ],
      "ans": 2,
      "exp": "Ba nhiên liệu hóa thạch tương ứng 3 thể: than đá (rắn), dầu mỏ (lỏng), khí thiên nhiên (khí)."
    },
    {
      "id": "b16_mc18",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "NB",
      "q": "Quá trình đốt cháy nhiên liệu hóa thạch giải phóng trực tiếp dạng năng lượng nào từ hóa năng tích trữ bên trong?",
      "opts": [
        "Thế năng trọng trường",
        "Nhiệt năng",
        "Năng lượng hạt nhân",
        "Năng lượng gió"
      ],
      "ans": 1,
      "exp": "Phản ứng cháy chuyển hóa năng của nhiên liệu hóa thạch thành nhiệt năng."
    },
    {
      "id": "b16_mc19",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong vòng năng lượng trên Trái Đất, gió thổi trong khí quyển có nguồn gốc trực tiếp từ hiện tượng nào do Mặt Trời gây ra?",
      "opts": [
        "Mặt Trời đốt nóng không đều gây chênh lệch khí áp",
        "Sức hút của Mặt Trăng kéo không khí",
        "Sự đốt cháy than đá trong lòng đất",
        "Cây xanh thổi ra gió khi quang hợp"
      ],
      "ans": 0,
      "exp": "Sự hấp thụ nhiệt Mặt Trời không đều giữa các vùng tạo chênh lệch nhiệt độ và khí áp sinh ra gió."
    },
    {
      "id": "b16_mc20",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "TH",
      "q": "So với đốt than đá, việc đốt <strong>khí thiên nhiên</strong> trong các nhà máy điện khí có ưu điểm môi trường nào nổi bật hơn?",
      "opts": [
        "Không cần oxygen để cháy",
        "Hoàn toàn không phát thải khí $\\ce{CO2}$",
        "Cháy sạch hơn, ít bụi mịn và khí $\\ce{SO2}$ hơn",
        "Là nguồn năng lượng tái tạo vô tận"
      ],
      "ans": 2,
      "exp": "Khí thiên nhiên vẫn là nhiên liệu hóa thạch và vẫn sinh $\\ce{CO2}$, nhưng sạch hơn than đá vì rất ít tạp chất S và tro bụi."
    },
    {
      "id": "b16_mc21",
      "lessonId": "b16",
      "type": "mc",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $2\\text{ kg}$ than đá có năng suất tỏa nhiệt $27\\text{ MJ/kg}$ trong một lò hơi có hiệu suất $50\\%$. Nhiệt lượng có ích mà lò hơi thu được bằng bao nhiêu MJ?",
      "opts": [
        "$54\\text{ MJ}$",
        "$108\\text{ MJ}$",
        "$27\\text{ MJ}$",
        "$13,5\\text{ MJ}$"
      ],
      "ans": 2,
      "exp": "$Q_{\\text{tp}} = 2 \\cdot 27 = 54\\text{ MJ} \\Rightarrow Q_{\\text{ci}} = 54 \\cdot 50\\% = 27\\text{ MJ}$."
    },
    {
      "id": "b16_tf01",
      "lessonId": "b16",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét vòng năng lượng trên Trái Đất giữa Mặt Trời, sinh vật và môi trường tự nhiên:",
      "stmts": [
        {
          "t": "Ánh sáng Mặt Trời cung cấp năng lượng cho cây xanh quang hợp tổng hợp chất hữu cơ.",
          "a": true
        },
        {
          "t": "Năng lượng Mặt Trời không đóng vai trò gì trong quá trình hình thành than đá và dầu mỏ.",
          "a": false
        },
        {
          "t": "Xác sinh vật bị phân hủy trả lại vật chất cho đất, còn nhiệt năng tỏa ra môi trường không quay ngược lại Mặt Trời.",
          "a": true
        },
        {
          "t": "Năng lượng của gió và dòng chảy sông suối cũng có nguồn gốc gián tiếp từ nhiệt năng Mặt Trời.",
          "a": true
        }
      ],
      "exp": "Than đá và dầu mỏ chính là hóa năng tích lũy từ quá trình quang hợp ánh sáng Mặt Trời của sinh vật cổ đại."
    },
    {
      "id": "b16_tf02",
      "lessonId": "b16",
      "type": "tf",
      "lvl": "TH",
      "q": "Đánh giá ưu điểm và nhược điểm của việc sử dụng năng lượng hóa thạch hiện nay:",
      "stmts": [
        {
          "t": "Ưu điểm: Khai thác than đá và dầu mỏ không tốn chi phí vận chuyển và không bao giờ gây sự cố môi trường.",
          "a": false
        },
        {
          "t": "Ưu điểm: Công nghệ khai thác và sử dụng đã rất phổ biến, dễ lưu trữ và cung cấp công suất ổn định không phụ thuộc thời tiết.",
          "a": true
        },
        {
          "t": "Nhược điểm: Đốt cháy phát thải lượng lớn $\\ce{CO2, SO2, NO_x}$ và bụi mịn gây biến đổi khí hậu, mưa acid và bệnh hô hấp.",
          "a": true
        },
        {
          "t": "Nhược điểm: Trữ lượng có hạn, không tái tạo trong quy mô đời người.",
          "a": true
        }
      ],
      "exp": "Khai thác và vận chuyển dầu mỏ tiềm ẩn nguy cơ tràn dầu trên biển, sụt lún đất và tốn chi phí khai thác rất cao."
    },
    {
      "id": "b16_tf03",
      "lessonId": "b16",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét quá trình chuyển hóa năng lượng trong nhà máy thủy điện (tham khảo sơ đồ chuyển hóa thế năng ↔ động năng):",
      "stmts": [
        {
          "t": "Khi xả nước qua đường ống áp lực xuống tuabin, thế năng chuyển hóa thành động năng của dòng nước.",
          "a": true
        },
        {
          "t": "Nước tích trữ trong hồ chứa trên cao có thế năng trọng trường lớn.",
          "a": true
        },
        {
          "t": "Toàn bộ $100\\%$ thế năng của nước đều chuyển hóa thành điện năng mà không có bất kì hao phí nào.",
          "a": false
        },
        {
          "t": "Dòng nước làm quay tuabin nối với máy phát điện, chuyển cơ năng thành điện năng.",
          "a": true
        }
      ],
      "exp": "Luôn có một phần năng lượng hao phí thành nhiệt năng do ma sát đường ống, ma sát ổ trục và điện trở cuộn dây.",
      "svg": "phy_energy_conv"
    },
    {
      "id": "b16_tf04",
      "lessonId": "b16",
      "type": "tf",
      "lvl": "VD",
      "q": "Xét cơ cấu chi phí và xu hướng sử dụng nhiên liệu hóa thạch trong tương lai:",
      "stmts": [
        {
          "t": "Nên tăng cường đốt than đá trong sinh hoạt gia đình vì rẻ và hoàn toàn sạch sẽ.",
          "a": false
        },
        {
          "t": "Chi phí khai thác thường chiếm tới khoảng $50\\%$ giá bán nhiên liệu hóa thạch.",
          "a": true
        },
        {
          "t": "Khi các mỏ dầu, mỏ than dễ khai thác dần cạn kiệt, con người phải khoan sâu hơn khiến chi phí khai thác ngày càng tăng.",
          "a": true
        },
        {
          "t": "Việc cắt giảm dần nhiệt điện than và chuyển sang xe điện, năng lượng tái tạo giúp giảm mạnh phát thải $\\ce{CO2}$.",
          "a": true
        }
      ],
      "exp": "Đốt than trong sinh hoạt phát thải bụi mịn, $\\ce{SO2}$ và khí độc $\\ce{CO}$ rất nguy hại cho sức khỏe."
    },
    {
      "id": "b16_sa01",
      "lessonId": "b16",
      "type": "sa",
      "lvl": "NB",
      "q": "Có mấy loại nhiên liệu hóa thạch chính được đề cập trong SGK KHTN 9 (than đá, dầu mỏ, khí thiên nhiên)?",
      "ans": "3",
      "exp": "Gồm 3 loại chính: than đá, dầu mỏ và khí thiên nhiên.",
      "unit": "loại"
    },
    {
      "id": "b16_sa02",
      "lessonId": "b16",
      "type": "sa",
      "lvl": "NB",
      "q": "Theo SGK KHTN 9, chi phí khai thác chiếm khoảng bao nhiêu phần trăm (%) giá bán của nhiên liệu hóa thạch?",
      "ans": "50",
      "exp": "Chi phí khai thác chiếm tới khoảng 50% giá bán nhiên liệu.",
      "unit": "%"
    },
    {
      "id": "b16_sa03",
      "lessonId": "b16",
      "type": "sa",
      "lvl": "TH",
      "q": "Một ô tô tiêu thụ $5\\text{ lít}$ xăng (mỗi lít xăng khi cháy tỏa $32\\text{ MJ}$). Tính tổng nhiệt lượng tỏa ra từ lượng xăng đó (theo MJ).",
      "ans": "160",
      "exp": "$Q = 5 \\times 32 = 160\\text{ MJ}$.",
      "unit": "MJ"
    },
    {
      "id": "b16_sa04",
      "lessonId": "b16",
      "type": "sa",
      "lvl": "TH",
      "q": "Nếu động cơ ô tô ở câu trên có hiệu suất $25\\%$, phần năng lượng có ích chuyển thành cơ năng kéo xe chạy là bao nhiêu MJ?",
      "ans": "40",
      "exp": "$A_{\\text{có ích}} = 160 \\times 25\\% = 40\\text{ MJ}$.",
      "unit": "MJ"
    },
    {
      "id": "b16_sa05",
      "lessonId": "b16",
      "type": "sa",
      "lvl": "VD",
      "q": "Một nhà máy nhiệt điện đốt $10\\text{ tấn}$ than đá (năng suất tỏa nhiệt $27\\text{ MJ/kg}$) với hiệu suất $40\\%$. Tính điện năng sản xuất được theo đơn vị MWh (biết $1\\text{ MWh} = 3600\\text{ MJ}$).",
      "ans": "30",
      "exp": "$Q = 10\\,000 \\cdot 27 = 270\\,000\\text{ MJ} \\Rightarrow W = 270\\,000 \\cdot 0,4 = 108\\,000\\text{ MJ} = \\frac{108\\,000}{3600} = 30\\text{ MWh}$.",
      "unit": "MWh"
    },
    {
      "id": "b16_sa06",
      "lessonId": "b16",
      "type": "sa",
      "lvl": "VD",
      "q": "Biết đốt $1\\text{ kg}$ than đá thải ra khoảng $2,5\\text{ kg}$ khí $\\ce{CO2}$. Nếu một lò đốt tiêu thụ $400\\text{ kg}$ than đá mỗi ngày thì lượng $\\ce{CO2}$ thải ra trong $1\\text{ ngày}$ là bao nhiêu tấn?",
      "ans": "1",
      "exp": "$m_{\\ce{CO2}} = 400 \\times 2,5 = 1000\\text{ kg} = 1\\text{ tấn}$.",
      "unit": "tấn"
    },
    {
      "id": "b16_es01",
      "lessonId": "b16",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Chứng tỏ rằng năng lượng trong <strong>thức ăn của con người</strong> và năng lượng của <strong>nhà máy thủy điện</strong> đều bắt nguồn từ Mặt Trời.",
      "rubric": [
        {
          "step": "Thức ăn: Ánh sáng Mặt Trời $\\xrightarrow{\\text{quang hợp}}$ hóa năng trong cây trồng $\\to$ động vật ăn cỏ $\\to$ cung cấp hóa năng cho cơ thể người.",
          "pts": 0.5
        },
        {
          "step": "Thủy điện: Nhiệt Mặt Trời làm bốc hơi nước biển $\\to$ mây $\\to$ mưa rơi xuống vùng núi cao tích trữ thế năng hồ chứa $\\to$ động năng nước chảy quay tuabin phát điện.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b16_es02",
      "lessonId": "b16",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân tích ngắn gọn 2 ưu điểm và 2 nhược điểm lớn nhất của nguồn <strong>năng lượng hóa thạch</strong>.",
      "rubric": [
        {
          "step": "2 ưu điểm: (1) Sẵn có trữ lượng công nghiệp, mật độ năng lượng cao, dễ vận chuyển và dự trữ; (2) Công nghệ khai thác và sử dụng phổ biến, cung cấp điện ổn định không phụ thuộc thời tiết.",
          "pts": 0.5
        },
        {
          "step": "2 nhược điểm: (1) Là tài nguyên không tái tạo, đang cạn kiệt dần; (2) Đốt cháy thải khí nhà kính ($\\ce{CO2}$) và khí độc ($\\ce{SO2, NO_x}$) gây biến đổi khí hậu, mưa acid và ô nhiễm không khí.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b16_es03",
      "lessonId": "b16",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Nêu các yếu tố chính quyết định giá bán nhiên liệu hóa thạch trên thị trường. Giải thích vì sao việc giảm phụ thuộc vào nhiên liệu hóa thạch vừa giúp bảo vệ môi trường vừa đảm bảo an ninh năng lượng quốc gia.",
      "rubric": [
        {
          "step": "Các yếu tố giá: Chi phí khai thác (~50%), chi phí vận chuyển – chế biến, thuế phí và biến động cung – cầu toàn cầu.",
          "pts": 0.5
        },
        {
          "step": "Giảm phụ thuộc giúp cắt giảm phát thải $\\ce{CO2}$/mưa acid, đồng thời tránh rủi ro cạn kiệt mỏ và biến động giá nhập khẩu năng lượng từ nước ngoài.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b16_es04",
      "lessonId": "b16",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một nhà máy nhiệt điện chạy than có công suất phát điện ổn định $\\mathcal{P} = 600\\text{ MW}$ và hiệu suất toàn phần $H = 36\\%$. Biết năng suất tỏa nhiệt của than là $q = 25\\text{ MJ/kg}$. Tính khối lượng than đá (theo tấn) mà nhà máy phải đốt trong <strong>1 giờ</strong> hoạt động.",
      "rubric": [
        {
          "step": "Điện năng sản xuất trong 1 giờ ($3600\\text{ s}$): $W = \\mathcal{P}t = 600 \\cdot 3600 = 2\\,160\\,000\\text{ MJ}$.",
          "pts": 0.35
        },
        {
          "step": "Nhiệt lượng toàn phần từ than cần cung cấp: $Q = \\frac{W}{H} = \\frac{2\\,160\\,000}{0,36} = 6\\,000\\,000\\text{ MJ}$.",
          "pts": 0.35
        },
        {
          "step": "Khối lượng than cần đốt: $m = \\frac{Q}{q} = \\frac{6\\,000\\,000}{25} = 240\\,000\\text{ kg} = 240\\text{ tấn/giờ}$.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b17": [
    {
      "id": "b17_mc01",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "<strong>Năng lượng tái tạo</strong> là nguồn năng lượng có đặc điểm cốt lõi nào sau đây?",
      "opts": [
        "Chỉ sử dụng được duy nhất một lần rồi hết vĩnh viễn",
        "Tự bổ sung liên tục trong thời gian ngắn",
        "Luôn phát thải rất nhiều khí $\\ce{CO2}$ khi vận hành",
        "Chỉ khai thác được bằng cách đốt cháy than đá"
      ],
      "ans": 1,
      "exp": "Năng lượng tái tạo (Mặt Trời, gió, nước chảy, sóng biển, địa nhiệt, sinh khối) được thiên nhiên bổ sung liên tục."
    },
    {
      "id": "b17_mc02",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhóm nào sau đây chỉ gồm các nguồn <strong>năng lượng tái tạo</strong>?",
      "opts": [
        "Điện gió, than đá, khí đốt",
        "Pin Mặt Trời, xăng dầu, khí gas LPG",
        "Mặt Trời, gió, sóng biển, thủy điện",
        "Than đá, dầu mỏ, khí thiên nhiên"
      ],
      "ans": 2,
      "exp": "Mặt Trời, gió, sóng biển, thủy điện đều là các nguồn năng lượng tái tạo sạch.",
      "svg": "phy_ac_energy"
    },
    {
      "id": "b17_mc03",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Pin quang điện (tấm pin Mặt Trời) chuyển hóa trực tiếp dạng năng lượng nào thành điện năng?",
      "opts": [
        "Thế năng trọng trường $\\to$ Điện năng",
        "Năng lượng gió $\\to$ Điện năng",
        "Quang năng $\\to$ Điện năng",
        "Hóa năng $\\to$ Điện năng"
      ],
      "ans": 2,
      "exp": "Pin quang điện (vật liệu bán dẫn silicon) chuyển trực tiếp năng lượng ánh sáng Mặt Trời thành điện năng."
    },
    {
      "id": "b17_mc04",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Tuổi thọ trung bình của các tấm pin Mặt Trời thương mại hiện nay (theo SGK KHTN 9) vào khoảng bao nhiêu năm?",
      "opts": [
        "Khoảng $3\\text{ năm}$",
        "Khoảng $500\\text{ năm}$",
        "Khoảng $25\\text{ năm}$",
        "Khoảng $1\\text{ năm}$"
      ],
      "ans": 2,
      "exp": "Các tấm pin Mặt Trời hiện đại có tuổi thọ vận hành trung bình khoảng 25 năm."
    },
    {
      "id": "b17_mc05",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong nhà máy điện gió, tuabin gió thực hiện sự chuyển hóa năng lượng chính nào?",
      "opts": [
        "Quang năng $\\to$ Điện năng",
        "Hóa năng của gió $\\to$ Nhiệt năng",
        "Thế năng $\\to$ Quang năng",
        "Động năng của gió $\\to$ Cơ năng $\\to$ Điện năng"
      ],
      "ans": 3,
      "exp": "Gió thổi làm quay cánh tuabin dẫn động máy phát điện: Động năng gió $\\to$ Điện năng."
    },
    {
      "id": "b17_mc06",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Thiết bị phao nổi có khớp nối (<strong>Attenuator</strong>) thường được lắp đặt trên mặt đại dương để khai thác dạng năng lượng tái tạo nào?",
      "opts": [
        "Năng lượng hạt nhân",
        "Năng lượng địa nhiệt",
        "Năng lượng sinh khối",
        "Năng lượng sóng biển"
      ],
      "ans": 3,
      "exp": "Thiết bị Attenuator chuyển động uốn lượn theo nhịp sóng biển làm nén dầu thủy lực quay máy phát điện."
    },
    {
      "id": "b17_mc07",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Biện pháp nào sau đây giúp <strong>tiết kiệm điện năng</strong> hiệu quả khi sử dụng máy điều hòa nhiệt độ trong gia đình vào mùa hè?",
      "opts": [
        "Đặt cục nóng điều hòa trong phòng kín không thoát khí",
        "Bật điều hòa liên tục $24/24\\text{ giờ}$ kể cả khi không có người trong phòng",
        "Đặt nhiệt độ từ $26^\\circ\\text{C}$ trở lên kết hợp bật thêm quạt gió nhẹ và đóng kín cửa",
        "Đặt nhiệt độ ở mức thấp nhất $16^\\circ\\text{C}$ và mở rộng cửa sổ cho thoáng"
      ],
      "ans": 2,
      "exp": "Để điều hòa ở $26\\text{–}28^\\circ\\text{C}$ kết hợp quạt và đóng kín phòng giúp giảm đáng kể công suất tiêu thụ của máy nén."
    },
    {
      "id": "b17_mc08",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Để chiếu sáng tiết kiệm điện nhất trong gia đình hiện nay, ta nên ưu tiên thay thế bóng đèn sợi đốt bằng loại đèn nào?",
      "opts": [
        "Đèn dầu hỏa",
        "Đèn sợi đốt công suất lớn hơn",
        "Đèn halogen tỏa nhiệt mạnh",
        "Đèn LED"
      ],
      "ans": 3,
      "exp": "Đèn LED có hiệu suất phát sáng rất cao, tuổi thọ dài và tiêu thụ điện ít hơn nhiều lần so với đèn sợi đốt."
    },
    {
      "id": "b17_mc09",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao các trang trại <strong>điện gió ngoài khơi</strong> thường cho sản lượng điện cao và ổn định hơn điện gió trên đất liền?",
      "opts": [
        "Vì ngoài khơi không bao giờ có bão",
        "Vì tuabin ngoài khơi không cần máy phát điện",
        "Vì nước biển dẫn điện trực tiếp vào cánh quạt",
        "Không có vật cản địa hình nên gió mạnh, ổn định"
      ],
      "ans": 3,
      "exp": "Mặt biển trống trải ít ma sát địa hình nên gió mạnh, đều và ổn định hơn nhiều so với đất liền."
    },
    {
      "id": "b17_mc10",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "TH",
      "q": "Nhược điểm lớn nhất cần khắc phục của hai nguồn <strong>điện Mặt Trời</strong> và <strong>điện gió</strong> khi hòa vào lưới điện quốc gia là gì?",
      "opts": [
        "Phát thải nhiều khí $\\ce{CO2}$ hơn nhiệt điện than",
        "Không thể biến đổi thành dòng điện xoay chiều",
        "Nguồn gió và nắng sẽ cạn kiệt hoàn toàn sau 5 năm",
        "Phụ thuộc thời tiết và ngày đêm nên thiếu ổn định"
      ],
      "ans": 3,
      "exp": "Tính gián đoạn theo thời tiết/ngày đêm là thách thức lớn nhất, đòi hỏi kết hợp hệ thống lưu trữ năng lượng (BESS) và lưới điện thông minh."
    },
    {
      "id": "b17_mc11",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh ưu điểm và hạn chế của <strong>thủy điện</strong>: nhận xét nào sau đây là chính xác?",
      "opts": [
        "Chỉ phát điện được vào ban đêm",
        "Sạch, ổn định nhưng xây đập lớn ảnh hưởng hệ sinh thái",
        "Gây mưa acid rất nặng do xả khí $\\ce{SO2}$",
        "Hoàn toàn không tốn chi phí xây dựng ban đầu"
      ],
      "ans": 1,
      "exp": "Thủy điện sạch và ổn định, nhưng xây đập quy mô lớn làm thay đổi dòng chảy, phù sa và hệ sinh thái hạ lưu."
    },
    {
      "id": "b17_mc12",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "TH",
      "q": "Ở các tỉnh duyên hải Nam Trung Bộ Việt Nam (như Bình Định/Gia Lai, Ninh Thuận, Bình Thuận), hai dạng năng lượng tái tạo nào có tiềm năng phát triển mạnh nhất?",
      "opts": [
        "Điện Mặt Trời và điện gió",
        "Điện từ băng tan Bắc Cực",
        "Điện địa nhiệt núi lửa phun trào",
        "Chỉ có điện than đá"
      ],
      "ans": 0,
      "exp": "Khu vực Nam Trung Bộ có số giờ nắng trong năm rất cao và hành lang gió mạnh ven biển/ngoài khơi rất thuận lợi cho điện Mặt Trời và điện gió."
    },
    {
      "id": "b17_mc13",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "TH",
      "q": "Hành động nào sau đây giúp sử dụng năng lượng <strong>tiết kiệm và hiệu quả</strong> trong trường học và gia đình?",
      "opts": [
        "Mở cửa tủ lạnh thật lâu để làm mát phòng",
        "Ủi quần áo từng chiếc một nhiều lần trong ngày thay vì ủi gộp một lượt",
        "Tắt đèn quạt khi ra ngoài, tận dụng ánh sáng tự nhiên",
        "Để máy tính và tivi ở chế độ chờ suốt cả tuần không tắt"
      ],
      "ans": 2,
      "exp": "Tận dụng ánh sáng tự nhiên và tắt thiết bị khi không sử dụng giúp giảm trực tiếp lượng điện tiêu thụ lãng phí."
    },
    {
      "id": "b17_mc14",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "VD",
      "q": "Một hệ thống điện Mặt Trời áp mái gia đình có tổng công suất lắp đặt $3\\text{ kW}$. Trung bình mỗi ngày hệ thống phát tương đương $4\\text{ giờ}$ nắng đỉnh. Trong $30\\text{ ngày}$, hệ thống này tạo ra bao nhiêu kWh điện?",
      "opts": [
        "$360\\text{ kWh}$",
        "$120\\text{ kWh}$",
        "$720\\text{ kWh}$",
        "$90\\text{ kWh}$"
      ],
      "ans": 0,
      "exp": "Mỗi ngày phát: $3 \\times 4 = 12\\text{ kWh}$. Trong 30 ngày: $12 \\times 30 = 360\\text{ kWh}$."
    },
    {
      "id": "b17_mc15",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "VD",
      "q": "Một tuabin điện gió có công suất định mức $2\\text{ MW}$ hoạt động với hệ số công suất trung bình $30\\%$ trong $1\\text{ ngày}$ ($24\\text{ giờ}$). Điện năng mà tuabin tạo ra trong 1 ngày là bao nhiêu MWh?",
      "opts": [
        "$48,0\\text{ MWh}$",
        "$6,0\\text{ MWh}$",
        "$14,4\\text{ MWh}$",
        "$24,0\\text{ MWh}$"
      ],
      "ans": 2,
      "exp": "Công suất trung bình: $2 \\times 0,3 = 0,6\\text{ MW}$. Điện năng 1 ngày: $0,6 \\times 24 = 14,4\\text{ MWh}$ ($14\\,400\\text{ kWh}$)."
    },
    {
      "id": "b17_mc16",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gia đình thay 10 bóng đèn sợi đốt $60\\text{ W}$ bằng 10 bóng đèn LED $10\\text{ W}$ có cùng độ sáng, bật trung bình $4\\text{ giờ/ngày}$. Trong $30\\text{ ngày}$, số tiền điện tiết kiệm được (với giá $2500\\text{ đ/kWh}$) là bao nhiêu?",
      "opts": [
        "$150\\,000\\text{ đồng}$",
        "$30\\,000\\text{ đồng}$",
        "$60\\,000\\text{ đồng}$",
        "$180\\,000\\text{ đồng}$"
      ],
      "ans": 0,
      "exp": "Công suất giảm được: $10 \\cdot (60 - 10) = 500\\text{ W} = 0,5\\text{ kW}$. Điện năng tiết kiệm 30 ngày: $0,5 \\cdot 4 \\cdot 30 = 60\\text{ kWh} \\Rightarrow$ tiết kiệm $60 \\cdot 2500 = 150\\,000\\text{ đồng}$."
    },
    {
      "id": "b17_mc17",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Nguồn năng lượng nào sau đây <strong>không phải</strong> là năng lượng tái tạo?",
      "opts": [
        "Năng lượng Mặt Trời",
        "Năng lượng gió",
        "Khí thiên nhiên hóa lỏng",
        "Năng lượng sóng biển"
      ],
      "ans": 2,
      "exp": "Khí thiên nhiên là nhiên liệu hóa thạch (không tái tạo)."
    },
    {
      "id": "b17_mc18",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "NB",
      "q": "Thiết bị gia đình nào sử dụng trực tiếp <strong>nhiệt năng Mặt Trời</strong> để đun nóng nước sinh hoạt mà không cần tốn điện lưới?",
      "opts": [
        "Bình nước nóng năng lượng Mặt Trời",
        "Ấm đun nước siêu tốc",
        "Bếp điện từ",
        "Bình nóng lạnh dùng dây mayso"
      ],
      "ans": 0,
      "exp": "Bình nước nóng năng lượng Mặt Trời hấp thụ trực tiếp bức xạ nhiệt Mặt Trời để làm nóng nước."
    },
    {
      "id": "b17_mc19",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "TH",
      "q": "Tại sao khi lắp đặt các tấm pin Mặt Trời áp mái ở Việt Nam (thuộc Bắc bán cầu), người ta thường đặt tấm pin nghiêng quay về hướng <strong>Nam</strong>?",
      "opts": [
        "Vì pin chỉ hoạt động khi đặt nghiêng về hướng Nam mới có điện xoay chiều",
        "Vì hướng Nam luôn có nhiệt độ $0^\\circ\\text{C}$",
        "Để đón lượng ánh sáng Mặt Trời chiếu gần vuông góc và nhiều giờ nắng nhất trong cả năm",
        "Để tránh gió thổi từ hướng Bắc"
      ],
      "ans": 2,
      "exp": "Ở Bắc bán cầu, Mặt Trời di chuyển chủ yếu ở nửa bầu trời phía Nam nên hướng Nam đón bức xạ trung bình năm lớn nhất."
    },
    {
      "id": "b17_mc20",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "TH",
      "q": "Biện pháp nào sau đây giúp sử dụng <strong>tủ lạnh</strong> trong gia đình tiết kiệm điện năng nhất?",
      "opts": [
        "Mở hé cửa tủ lạnh cho thoáng khí",
        "Chỉnh độ lạnh ở mức cực đại suốt mùa đông",
        "Đặt thoáng tường, không cất đồ nóng, hạn chế mở lâu",
        "Đặt tủ lạnh sát cạnh bếp gas để tiết kiệm diện tích"
      ],
      "ans": 2,
      "exp": "Giữ tủ lạnh tản nhiệt tốt và hạn chế thất thoát hơi lạnh giúp máy nén chạy ít hơn, giảm đáng kể điện năng tiêu thụ."
    },
    {
      "id": "b17_mc21",
      "lessonId": "b17",
      "type": "mc",
      "lvl": "VD",
      "q": "Một gia đình lắp $6$ tấm pin Mặt Trời công suất mỗi tấm $500\\text{ W}$, trung bình phát tương đương $4\\text{ giờ}$ nắng đỉnh mỗi ngày. Sản lượng điện gia đình tạo ra trong $1\\text{ tuần}$ ($7\\text{ ngày}$) bằng bao nhiêu kWh?",
      "opts": [
        "$42\\text{ kWh}$",
        "$12\\text{ kWh}$",
        "$84\\text{ kWh}$",
        "$168\\text{ kWh}$"
      ],
      "ans": 2,
      "exp": "Tổng công suất $= 6\\cdot 500 = 3000\\text{ W} = 3\\text{ kW}$. Sản lượng 7 ngày $= 3 \\cdot 4 \\cdot 7 = 84\\text{ kWh}$."
    },
    {
      "id": "b17_tf01",
      "lessonId": "b17",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình tổng hợp các nguồn năng lượng tái tạo sạch:",
      "stmts": [
        {
          "t": "Pin Mặt Trời có thể phát điện cực đại vào nửa đêm khi không có ánh sáng.",
          "a": false
        },
        {
          "t": "Điện Mặt Trời, điện gió, thủy điện và năng lượng sóng biển đều là các dạng năng lượng tái tạo.",
          "a": true
        },
        {
          "t": "Phát triển năng lượng tái tạo góp phần giảm biến đổi khí hậu và bảo vệ môi trường bền vững.",
          "a": true
        },
        {
          "t": "Khi vận hành phát điện, tuabin gió và pin Mặt Trời không phát thải khí nhà kính $\\ce{CO2}$.",
          "a": true
        }
      ],
      "exp": "Pin Mặt Trời chỉ phát điện khi có ánh sáng chiếu vào; ban đêm cần dùng điện từ hệ thống pin lưu trữ hoặc lưới điện.",
      "svg": "phy_ac_energy"
    },
    {
      "id": "b17_tf02",
      "lessonId": "b17",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét ưu điểm và thách thức khi đầu tư hệ thống <strong>điện Mặt Trời áp mái</strong> hộ gia đình:",
      "stmts": [
        {
          "t": "Tấm pin có tuổi thọ dài khoảng $25\\text{ năm}$, ít hỏng hóc cơ khí vì không có bộ phận quay.",
          "a": true
        },
        {
          "t": "Giúp giảm hóa đơn tiền điện hằng tháng và giảm nhiệt độ mái nhà vào buổi trưa nắng.",
          "a": true
        },
        {
          "t": "Chi phí đầu tư ban đầu tương đối cao và cần xử lí/tái chế tấm pin đúng quy chuẩn khi hết hạn sử dụng.",
          "a": true
        },
        {
          "t": "Hệ thống pin Mặt Trời hoạt động cho công suất lớn nhất vào những ngày trời mưa bão tối mịt.",
          "a": false
        }
      ],
      "exp": "Công suất pin Mặt Trời phụ thuộc cường độ bức xạ Mặt Trời, nên ngày mưa mù công suất giảm mạnh."
    },
    {
      "id": "b17_tf03",
      "lessonId": "b17",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét công nghệ khai thác <strong>năng lượng gió</strong> và <strong>năng lượng sóng biển</strong>:",
      "stmts": [
        {
          "t": "Thiết bị Attenuator nổi trên mặt biển khai thác động năng và thế năng của sóng biển để phát điện.",
          "a": true
        },
        {
          "t": "Việt Nam có đường bờ biển dài hơn $3260\\text{ km}$ nên rất có tiềm năng phát triển điện gió ngoài khơi và năng lượng biển.",
          "a": true
        },
        {
          "t": "Cánh tuabin gió đặt càng cao và ở vùng trống trải/ngoài khơi thì đón gió càng mạnh và ổn định.",
          "a": true
        },
        {
          "t": "Chi phí lắp đặt, bảo trì và chống ăn mòn nước mặn đối với điện gió ngoài khơi và điện sóng biển thấp hơn trên đất liền.",
          "a": false
        }
      ],
      "exp": "Môi trường nước mặn ăn mòn kim loại mạnh và sóng bão khiến chi phí lắp đặt, bảo trì ngoài khơi cao hơn trên đất liền."
    },
    {
      "id": "b17_tf04",
      "lessonId": "b17",
      "type": "tf",
      "lvl": "VD",
      "q": "Một trường học triển khai chiến dịch <em>'Tiết kiệm năng lượng xanh'</em>:",
      "stmts": [
        {
          "t": "Khuyến khích học sinh để quạt quay suốt giờ ra chơi và giờ nghỉ trưa để phòng luôn mát sẵn.",
          "a": false
        },
        {
          "t": "Trồng nhiều cây xanh quanh sân trường giúp tạo bóng mát tự nhiên, giảm nhu cầu bật quạt và điều hòa.",
          "a": true
        },
        {
          "t": "Kiểm tra và tắt cầu dao điện các phòng học sau khi tan trường giúp tránh thất thoát điện và phòng chống cháy nổ.",
          "a": true
        },
        {
          "t": "Thay toàn bộ đèn huỳnh quang cũ bằng đèn LED giúp giảm công suất tiêu thụ điện cho chiếu sáng.",
          "a": true
        }
      ],
      "exp": "Để quạt chạy khi không có người trong phòng gây lãng phí điện năng và giảm tuổi thọ thiết bị."
    },
    {
      "id": "b17_sa01",
      "lessonId": "b17",
      "type": "sa",
      "lvl": "NB",
      "q": "Tuổi thọ trung bình của các tấm pin Mặt Trời thương mại theo SGK KHTN 9 là khoảng bao nhiêu năm?",
      "ans": "25",
      "exp": "Pin Mặt Trời có tuổi thọ vận hành trung bình khoảng 25 năm.",
      "unit": "năm"
    },
    {
      "id": "b17_sa02",
      "lessonId": "b17",
      "type": "sa",
      "lvl": "NB",
      "q": "Để tiết kiệm điện khi bật điều hòa nhiệt độ vào mùa hè, nên đặt nhiệt độ từ bao nhiêu độ C trở lên (theo khuyến cáo SGK)?",
      "ans": "26",
      "exp": "Nên đặt điều hòa từ $26^\\circ\\text{C}$ trở lên kết hợp quạt gió.",
      "unit": "°C"
    },
    {
      "id": "b17_sa03",
      "lessonId": "b17",
      "type": "sa",
      "lvl": "TH",
      "q": "Một hệ thống điện Mặt Trời $4\\text{ kW}$ hoạt động trung bình $4,5\\text{ giờ}$ nắng đỉnh mỗi ngày. Tính lượng điện sản xuất được trong 1 ngày (theo kWh).",
      "ans": "18",
      "exp": "$W = 4 \\times 4,5 = 18\\text{ kWh}$.",
      "unit": "kWh"
    },
    {
      "id": "b17_sa04",
      "lessonId": "b17",
      "type": "sa",
      "lvl": "TH",
      "q": "Một trang trại điện gió có 15 tuabin giống nhau, mỗi tuabin có công suất $3\\text{ MW}$. Tính tổng công suất lắp đặt của trang trại này (theo MW).",
      "ans": "45",
      "exp": "$\\mathcal{P}_{\\text{tổng}} = 15 \\times 3 = 45\\text{ MW}$.",
      "unit": "MW"
    },
    {
      "id": "b17_sa05",
      "lessonId": "b17",
      "type": "sa",
      "lvl": "VD",
      "q": "Mỗi tấm pin Mặt Trời có diện tích $2\\text{ m}^2$, nhận cường độ bức xạ Mặt Trời $1000\\text{ W/m}^2$ với hiệu suất chuyển hóa thành điện đạt $20\\%$. Tính công suất phát điện của 1 tấm pin đó (theo W).",
      "ans": "400",
      "exp": "Công suất ánh sáng chiếu tới: $2 \\cdot 1000 = 2000\\text{ W} \\Rightarrow \\mathcal{P}_{\\text{điện}} = 2000 \\cdot 20\\% = 400\\text{ W}$.",
      "unit": "W"
    },
    {
      "id": "b17_sa06",
      "lessonId": "b17",
      "type": "sa",
      "lvl": "VD",
      "q": "Một gia đình tiết kiệm được $50\\text{ kWh}$ điện mỗi tháng nhờ dùng đèn LED và năng lượng Mặt Trời. Biết trung bình tiết kiệm $1\\text{ kWh}$ điện lưới giúp giảm phát thải $0,7\\text{ kg}$ khí $\\ce{CO2}$. Trong 1 năm (12 tháng), gia đình đó giảm thải được bao nhiêu kg $\\ce{CO2}$?",
      "ans": "420",
      "exp": "Điện tiết kiệm 1 năm: $50 \\cdot 12 = 600\\text{ kWh} \\Rightarrow m_{\\ce{CO2}} = 600 \\cdot 0,7 = 420\\text{ kg}$.",
      "unit": "kg"
    },
    {
      "id": "b17_es01",
      "lessonId": "b17",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Kể tên 4 dạng năng lượng tái tạo phổ biến và nêu quá trình chuyển hóa năng lượng chính ở mỗi dạng.",
      "rubric": [
        {
          "step": "Điện Mặt Trời: Quang năng Mặt Trời $\\to$ Điện năng (nhờ pin quang điện).",
          "pts": 0.25
        },
        {
          "step": "Điện gió: Động năng của gió $\\to$ Cơ năng quay tuabin $\\to$ Điện năng.",
          "pts": 0.25
        },
        {
          "step": "Thủy điện: Thế năng nước trên cao $\\to$ Động năng nước chảy $\\to$ Cơ năng tuabin $\\to$ Điện năng.",
          "pts": 0.25
        },
        {
          "step": "Năng lượng sóng biển: Cơ năng (động năng & thế năng) sóng biển $\\to$ Điện năng (qua phao Attenuator).",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b17_es02",
      "lessonId": "b17",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân tích 2 ưu điểm và 2 hạn chế lớn của các nguồn năng lượng tái tạo (Mặt Trời, gió).",
      "rubric": [
        {
          "step": "2 ưu điểm: (1) Nguồn cung liên tục, hầu như vô tận; (2) Không phát thải khí nhà kính $\\ce{CO2}$ và khí độc khi vận hành, bảo vệ môi trường.",
          "pts": 0.5
        },
        {
          "step": "2 hạn chế: (1) Phụ thuộc thời tiết, ngày đêm, mùa nên công suất không ổn định; (2) Chi phí đầu tư ban đầu và hệ thống pin lưu trữ còn cao, chiếm diện tích lắp đặt lớn.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b17_es03",
      "lessonId": "b17",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Đề xuất 5 biện pháp cụ thể, dễ thực hiện ngay tại gia đình em để sử dụng năng lượng tiết kiệm và hiệu quả.",
      "rubric": [
        {
          "step": "Biện pháp chiếu sáng & thiết bị: (1) Dùng đèn LED thay đèn sợi đốt; (2) Tắt thiết bị khi ra khỏi phòng, rút sạc khi không dùng.",
          "pts": 0.4
        },
        {
          "step": "Biện pháp làm mát: (3) Đặt điều hòa từ $26^\\circ\\text{C}$ trở lên kết hợp quạt gió; (4) Tận dụng ánh sáng, gió tự nhiên và trồng cây xanh quanh nhà.",
          "pts": 0.4
        },
        {
          "step": "Biện pháp khác: (5) Lắp bình nước nóng năng lượng Mặt Trời hoặc hạn chế mở tủ lạnh lâu, ưu tiên thiết bị dán nhãn tiết kiệm năng lượng 5 sao.",
          "pts": 0.2
        }
      ]
    },
    {
      "id": "b17_es04",
      "lessonId": "b17",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một hộ gia đình lắp hệ thống pin Mặt Trời áp mái gồm $10$ tấm pin, mỗi tấm công suất $450\\text{ W}$. Biết trung bình mỗi ngày hệ thống phát tương đương $4\\text{ giờ}$ ở công suất cực đại.<br/>a) Tính tổng công suất lắp đặt (theo kW) và lượng điện năng sản xuất trong $30\\text{ ngày}$ (theo kWh).<br/>b) Nếu giá điện trung bình là $2500\\text{ đ/kWh}$ và chi phí lắp đặt ban đầu là $54\\text{ triệu đồng}$, hỏi sau khoảng bao nhiêu tháng thì gia đình thu hồi được vốn đầu tư?",
      "rubric": [
        {
          "step": "a) Tổng công suất: $\\mathcal{P} = 10 \\cdot 450 = 4500\\text{ W} = 4,5\\text{ kW}$.",
          "pts": 0.25
        },
        {
          "step": "Điện năng 30 ngày: $W = 4,5 \\cdot 4 \\cdot 30 = 540\\text{ kWh/tháng}$.",
          "pts": 0.35
        },
        {
          "step": "b) Tiền điện tiết kiệm mỗi tháng: $540 \\cdot 2500 = 1\\,350\\,000\\text{ đ} = 1,35\\text{ triệu đồng/tháng}$. Thời gian thu hồi vốn: $\\frac{54}{1,35} = 40\\text{ tháng}$ (~3 năm 4 tháng).",
          "pts": 0.4
        }
      ]
    }
  ],
  "b18": [
    {
      "id": "b18_mc01",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "4 tính chất vật lí chung tiêu biểu của kim loại là gì?",
      "opts": [
        "Tính dẻo, tính dẫn điện, tính dẫn nhiệt và ánh kim",
        "Chỉ dẫn nhiệt tốt nhưng không dẫn điện",
        "Tính giòn, cách điện, cách nhiệt và không tan trong acid",
        "Đều ở thể lỏng, nhẹ hơn nước và có mùi thơm"
      ],
      "ans": 0,
      "exp": "Kim loại có 4 tính chất vật lí chung: tính dẻo, dẫn điện, dẫn nhiệt và có ánh kim."
    },
    {
      "id": "b18_mc02",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại nào sau đây có <strong>tính dẻo lớn nhất</strong> (dễ dát mỏng thành lá siêu mỏng và kéo sợi mảnh nhất)?",
      "opts": [
        "Sắt (Fe)",
        "Vàng (Au)",
        "Nhôm (Al)",
        "Đồng (Cu)"
      ],
      "ans": 1,
      "exp": "Vàng (Au) là kim loại dẻo nhất trong tự nhiên."
    },
    {
      "id": "b18_mc03",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại nào sau đây ở <strong>thể lỏng</strong> ở nhiệt độ thường (có nhiệt độ nóng chảy thấp nhất, $-39^\\circ\\text{C}$)?",
      "opts": [
        "Vonfram (W)",
        "Nhôm (Al)",
        "Sắt (Fe)",
        "Thủy ngân"
      ],
      "ans": 3,
      "exp": "Thủy ngân (Hg) là kim loại duy nhất ở thể lỏng ở nhiệt độ thường (dùng trong nhiệt kế thủy ngân)."
    },
    {
      "id": "b18_mc04",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại nào có <strong>nhiệt độ nóng chảy cao nhất</strong> ($3410^\\circ\\text{C}$) nên được dùng làm dây tóc bóng đèn sợi đốt?",
      "opts": [
        "Bạc (Ag)",
        "Vonfram",
        "Đồng (Cu)",
        "Chì (Pb)"
      ],
      "ans": 1,
      "exp": "Vonfram (W) có $t^\\circ_{nc}$ cao nhất ($3410^\\circ\\text{C}$), chịu được nhiệt độ phát sáng trắng mà không bị chảy."
    },
    {
      "id": "b18_mc05",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Thứ tự <strong>giảm dần tính dẫn điện</strong> của 5 kim loại phổ biến là:",
      "opts": [
        "Fe > Al > Au > Cu > Ag",
        "Al > Cu > Ag > Fe > Au",
        "Ag > Cu > Au > Al > Fe",
        "Cu > Ag > Al > Fe > Au"
      ],
      "ans": 2,
      "exp": "Bạc (Ag) dẫn điện tốt nhất, tiếp theo là Đồng (Cu), Vàng (Au), Nhôm (Al) và Sắt (Fe)."
    },
    {
      "id": "b18_mc06",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi cho kim loại <strong>Sắt (Fe)</strong> tác dụng với dung dịch acid hydrochloric (<strong>HCl</strong>) thu được sản phẩm là gì?",
      "opts": [
        "$\\ce{FeCl3}$ và khí $\\ce{H2}$",
        "$\\ce{FeCl2}$ và $\\ce{H2O}$",
        "$\\ce{FeCl2}$ và khí $\\ce{H2}$",
        "Không xảy ra phản ứng"
      ],
      "ans": 2,
      "exp": "Bẫy hóa trị sắt: $\\ce{Fe + 2HCl -> FeCl2 + H2 ^}$ (tạo muối sắt(II) chloride màu xanh lục nhạt)."
    },
    {
      "id": "b18_mc07",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đốt nóng dây sắt (Fe) trong bình chứa khí <strong>chlorine ($\\ce{Cl2}$)</strong>, sản phẩm tạo thành là muối nào?",
      "opts": [
        "$\\ce{FeCl2}$ (iron(II) chloride)",
        "$\\ce{FeCl3}$ (iron(III) chloride màu nâu đỏ)",
        "$\\ce{Fe(OH)3}$",
        "$\\ce{Fe3O4}$"
      ],
      "ans": 1,
      "exp": "$\\ce{2Fe + 3Cl2 ->[t^\\circ] 2FeCl3}$ — khí chlorine oxi hóa sắt lên thẳng hóa trị III."
    },
    {
      "id": "b18_mc08",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Kim loại nào sau đây <strong>không</strong> tác dụng với dung dịch HCl loãng ở điều kiện thường?",
      "opts": [
        "Đồng (Cu)",
        "Kẽm (Zn)",
        "Magie (Mg)",
        "Sắt (Fe)"
      ],
      "ans": 0,
      "exp": "Đồng (Cu), bạc (Ag), vàng (Au) đứng sau H trong dãy HĐHH nên không tác dụng với dung dịch HCl loãng.",
      "svg": "chem_reactivity_series"
    },
    {
      "id": "b18_mc09",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đốt nóng dây sắt lò xo rồi đưa vào bình chứa khí <strong>oxygen ($\\ce{O2}$)</strong>, sắt cháy sáng tạo thành oxide nào sau đây?",
      "opts": [
        "$\\ce{FeS}$",
        "$\\ce{Fe3O4}$",
        "$\\ce{Fe(OH)2}$",
        "$\\ce{FeO}$"
      ],
      "ans": 1,
      "exp": "PTHH chuẩn SGK: $\\ce{3Fe + 2O2 ->[t^\\circ] Fe3O4}$."
    },
    {
      "id": "b18_mc10",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "TH",
      "q": "Ngâm một chiếc đinh sắt sạch vào ống nghiệm đựng dung dịch <strong>$\\ce{CuSO4}$</strong> màu xanh lam. Sau một thời gian, hiện tượng quan sát được là gì?",
      "opts": [
        "Xuất hiện kết tủa màu trắng không tan",
        "Không có hiện tượng gì xảy ra",
        "Có bọt khí không màu thoát ra mãnh liệt",
        "Lớp đồng đỏ bám ngoài đinh sắt, màu xanh nhạt dần"
      ],
      "ans": 3,
      "exp": "$\\ce{Fe + CuSO4 -> FeSO4 + Cu v}$: đồng màu đỏ nâu bám lên đinh sắt, dung dịch xanh lam nhạt dần chuyển sang lục nhạt."
    },
    {
      "id": "b18_mc11",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho một mẩu nhỏ kim loại <strong>Natri (Na)</strong> vào cốc nước có nhỏ vài giọt phenolphthalein. Hiện tượng đúng là:",
      "opts": [
        "Mẩu Na chìm xuống đáy cốc và không phản ứng",
        "Na chạy trên mặt nước, sủi $\\ce{H2}$, dd hóa hồng",
        "Dung dịch chuyển sang màu xanh tím",
        "Xuất hiện kết tủa màu đỏ nâu"
      ],
      "ans": 1,
      "exp": "$\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$; dung dịch base $\\ce{NaOH}$ làm phenolphthalein hóa hồng."
    },
    {
      "id": "b18_mc12",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong công nghiệp và đời sống, vì sao người ta thường dùng <strong>Đồng (Cu)</strong> làm lõi dây điện dân dụng thay vì dùng Bạc (Ag) dù Bạc dẫn điện tốt hơn?",
      "opts": [
        "Vì Đồng nhẹ hơn Bạc và không dẫn nhiệt",
        "Đồng dẫn điện tốt nhưng rẻ và phổ biến hơn Bạc",
        "Vì Bạc không kéo thành sợi được",
        "Vì Bạc tan ngay trong nước mưa"
      ],
      "ans": 1,
      "exp": "Đồng có độ dẫn điện đứng thứ 2 chỉ sau Bạc nhưng giá thành hợp lí hơn nhiều cho sản xuất đại trà."
    },
    {
      "id": "b18_mc13",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "TH",
      "q": "Cho hơi nước đi qua bột kẽm (Zn) nung nóng ở nhiệt độ cao xảy ra phản ứng hóa học nào sau đây?",
      "opts": [
        "Không xảy ra phản ứng ở mọi nhiệt độ",
        "$\\ce{Zn + H2O -> ZnH2 + O2}$",
        "$\\ce{Zn + H2O ->[t^\\circ] ZnO + H2 ^}$",
        "$\\ce{Zn + 2H2O -> Zn(OH)2 + H2 ^}$"
      ],
      "ans": 2,
      "exp": "Kim loại trung bình (Mg, Zn, Fe) tác dụng với hơi nước ở nhiệt độ cao tạo oxide kim loại và khí $\\ce{H2}$."
    },
    {
      "id": "b18_mc14",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $5,6\\text{ g}$ bột sắt (Fe = 56) tác dụng hoàn toàn với dung dịch HCl dư. Thể tích khí $\\ce{H2}$ thu được ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$, $1\\text{ mol khí} = 24,79\\text{ L}$) là bao nhiêu?",
      "opts": [
        "$2,479\\text{ L}$",
        "$3,7185\\text{ L}$",
        "$2,240\\text{ L}$",
        "$4,958\\text{ L}$"
      ],
      "ans": 0,
      "exp": "$n_{\\ce{Fe}} = \\frac{5,6}{56} = 0,1\\text{ mol}$. PTHH: $\\ce{Fe + 2HCl -> FeCl2 + H2}$. $n_{\\ce{H2}} = 0,1\\text{ mol} \\Rightarrow V = 0,1 \\times 24,79 = 2,479\\text{ L}$."
    },
    {
      "id": "b18_mc15",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "VD",
      "q": "Cho $5,4\\text{ g}$ kim loại Nhôm (Al = 27) tác dụng hoàn toàn với dung dịch HCl dư. Thể tích khí $\\ce{H2}$ thu được ở đkc ($24,79\\text{ L/mol}$) bằng bao nhiêu?",
      "opts": [
        "$2,479\\text{ L}$",
        "$7,437\\text{ L}$",
        "$4,958\\text{ L}$",
        "$3,7185\\text{ L}$"
      ],
      "ans": 1,
      "exp": "$n_{\\ce{Al}} = \\frac{5,4}{27} = 0,2\\text{ mol}$. PTHH: $\\ce{2Al + 6HCl -> 2AlCl3 + 3H2} \\Rightarrow n_{\\ce{H2}} = 1,5 \\cdot 0,2 = 0,3\\text{ mol} \\Rightarrow V = 0,3 \\times 24,79 = 7,437\\text{ L}$."
    },
    {
      "id": "b18_mc16",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "VD",
      "q": "Ngâm một lá kẽm dư vào $200\\text{ mL}$ dung dịch $\\ce{CuSO4}\\; 0,5\\text{ M}$ cho đến khi phản ứng xảy ra hoàn toàn. Khối lượng kim loại đồng (Cu = 64) bám lên lá kẽm là bao nhiêu?",
      "opts": [
        "$12,8\\text{ g}$",
        "$6,4\\text{ g}$",
        "$3,2\\text{ g}$",
        "$6,5\\text{ g}$"
      ],
      "ans": 1,
      "exp": "$n_{\\ce{CuSO4}} = 0,2 \\cdot 0,5 = 0,1\\text{ mol}$. PTHH: $\\ce{Zn + CuSO4 -> ZnSO4 + Cu v} \\Rightarrow n_{\\ce{Cu}} = 0,1\\text{ mol} \\Rightarrow m_{\\ce{Cu}} = 0,1 \\cdot 64 = 6,4\\text{ g}$."
    },
    {
      "id": "b18_mc17",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhờ tính chất vật lí chung nào mà nhôm (Al) và đồng (Cu) được dát thành lá mỏng hoặc kéo thành sợi mảnh dùng trong kĩ thuật?",
      "opts": [
        "Tính từ",
        "Tính ánh kim",
        "Tính giòn",
        "Tính dẻo"
      ],
      "ans": 3,
      "exp": "Kim loại có tính dẻo giúp dễ dàng dát mỏng, uốn cong và kéo sợi."
    },
    {
      "id": "b18_mc18",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "NB",
      "q": "Nhờ tính chất vật lí nổi bật nào mà hợp kim nhôm và inox được sử dụng rộng rãi để chế tạo xoong, nồi, chảo đun nấu?",
      "opts": [
        "Tính dẫn nhiệt tốt và bền",
        "Tính cách nhiệt hoàn toàn",
        "Tính dễ nóng chảy ở $50^\\circ\\text{C}$",
        "Tính tan tốt trong nước sôi"
      ],
      "ans": 0,
      "exp": "Kim loại dẫn nhiệt tốt giúp truyền nhiệt nhanh và đều khi đun nấu."
    },
    {
      "id": "b18_mc19",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi đốt cháy một dải kim loại Magie (Mg) trong khí oxygen ($\\ce{O2}$), hiện tượng quan sát được và sản phẩm tạo thành là:",
      "opts": [
        "Không cháy và tạo khí màu vàng lục",
        "Cháy sáng chói, tạo bột màu trắng $\\ce{MgO}$",
        "Tạo chất lỏng màu xanh lam",
        "Tạo kết tủa đỏ nâu là $\\ce{Mg2O3}$"
      ],
      "ans": 1,
      "exp": "PTHH: $\\ce{2Mg + O2 ->[t^\\circ] 2MgO}$ (chất rắn bột trắng)."
    },
    {
      "id": "b18_mc20",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "TH",
      "q": "Thả một mẩu dây nhôm (Al) đã cạo sạch lớp oxide vào ống nghiệm chứa dung dịch $\\ce{H2SO4}$ loãng. Hiện tượng xảy ra là:",
      "opts": [
        "Dây nhôm tan dần và sủi bọt khí $\\ce{H2}$",
        "Xuất hiện kết tủa màu đỏ gạch",
        "Không có hiện tượng gì",
        "Dung dịch chuyển sang màu tím đậm"
      ],
      "ans": 0,
      "exp": "PTHH: $\\ce{2Al + 3H2SO4 -> Al2(SO4)3 + 3H2 ^}$."
    },
    {
      "id": "b18_mc21",
      "lessonId": "b18",
      "type": "mc",
      "lvl": "VD",
      "q": "Một học sinh dùng giấy nhám đánh sạch bề mặt một mảnh nhôm rồi để ngoài không khí ẩm vài ngày thấy bề mặt mờ đi nhưng lõi nhôm bên trong không bị gỉ nát như sắt. Nguyên nhân là do:",
      "opts": [
        "Nhôm phản ứng với khí nitrogen tạo lớp bọc bằng nhựa",
        "Nhôm đứng sau vàng trong dãy hoạt động hóa học",
        "Màng $\\ce{Al2O3}$ bền chặt phủ kín bảo vệ lõi nhôm",
        "Nhôm hoàn toàn không phản ứng với oxygen ở mọi nhiệt độ"
      ],
      "ans": 2,
      "exp": "Nhôm tác dụng nhanh với $\\ce{O2}$ tạo màng $\\ce{Al2O3}$ rất mỏng, sít đặc bám chặt bảo vệ kim loại bên trong."
    },
    {
      "id": "b18_tf01",
      "lessonId": "b18",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét các tính chất vật lí và ứng dụng tương ứng của kim loại trong đời sống:",
      "stmts": [
        {
          "t": "Nhôm và hợp kim nhôm nhẹ, dẫn nhiệt tốt nên thường dùng làm xoong nồi, tản nhiệt và vỏ máy bay.",
          "a": true
        },
        {
          "t": "Thủy ngân có nhiệt độ nóng chảy cao nhất nên được dùng làm dây tóc bóng đèn.",
          "a": false
        },
        {
          "t": "Vàng và bạc có ánh kim đẹp, bền trong không khí nên được dùng làm đồ trang sức.",
          "a": true
        },
        {
          "t": "Đồng có tính dẻo và độ dẫn điện rất cao nên được kéo sợi làm lõi dây dẫn điện.",
          "a": true
        }
      ],
      "exp": "Vonfram (W) mới có nhiệt độ nóng chảy cao nhất; thủy ngân (Hg) nóng chảy ở $-39^\\circ\\text{C}$ (lỏng ở đkt)."
    },
    {
      "id": "b18_tf02",
      "lessonId": "b18",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét 4 thí nghiệm hóa học của kim loại <strong>Sắt (Fe)</strong>:",
      "stmts": [
        {
          "t": "Đốt cháy sắt trong khí oxygen tạo thành $\\ce{Fe3O4}$.",
          "a": true
        },
        {
          "t": "Đốt cháy sắt trong khí chlorine tạo thành muối iron(III) chloride ($\\ce{FeCl3}$).",
          "a": true
        },
        {
          "t": "Cho đinh sắt vào dung dịch HCl loãng thu được muối iron(III) chloride ($\\ce{FeCl3}$) và khí $\\ce{H2}$.",
          "a": false
        },
        {
          "t": "Ngâm đinh sắt vào dung dịch $\\ce{CuSO4}$ thu được muối iron(II) sulfate ($\\ce{FeSO4}$) và kim loại Cu bám ngoài.",
          "a": true
        }
      ],
      "exp": "Sắt tác dụng với dung dịch HCl chỉ tạo muối sắt(II) chloride ($\\ce{FeCl2}$), KHÔNG tạo $\\ce{FeCl3}$."
    },
    {
      "id": "b18_tf03",
      "lessonId": "b18",
      "type": "tf",
      "lvl": "TH",
      "q": "Quan sát thước màu Dãy hoạt động hóa học của kim loại và dự đoán khả năng phản ứng:",
      "stmts": [
        {
          "t": "K, Na, Ca phản ứng được với nước ngay ở nhiệt độ thường giải phóng khí $\\ce{H2}$.",
          "a": true
        },
        {
          "t": "Mg, Al, Zn, Fe đều tác dụng được với dung dịch HCl giải phóng khí $\\ce{H2}$.",
          "a": true
        },
        {
          "t": "Đồng (Cu) đẩy được bạc (Ag) ra khỏi dung dịch $\\ce{AgNO3}$, đồng thời làm dung dịch không màu chuyển sang màu xanh lam.",
          "a": true
        },
        {
          "t": "Cu, Ag, Au đều tác dụng mạnh với dung dịch HCl loãng giải phóng khí $\\ce{H2}$.",
          "a": false
        }
      ],
      "exp": "Cu, Ag, Au đứng sau H nên không tác dụng với dung dịch HCl loãng.",
      "svg": "chem_reactivity_series"
    },
    {
      "id": "b18_tf04",
      "lessonId": "b18",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho $13\\text{ g}$ bột kẽm (Zn = 65) tác dụng vừa đủ với dung dịch HCl (lấy $1\\text{ mol khí đkc} = 24,79\\text{ L}$, Cl = 35,5):",
      "stmts": [
        {
          "t": "Số mol HCl đã phản ứng là $0,2\\text{ mol}$.",
          "a": false
        },
        {
          "t": "Khối lượng muối $\\ce{ZnCl2}$ ($M = 136$) tạo thành sau phản ứng là $27,2\\text{ g}$.",
          "a": true
        },
        {
          "t": "Thể tích khí $\\ce{H2}$ thu được ở điều kiện chuẩn là $4,958\\text{ L}$.",
          "a": true
        },
        {
          "t": "Số mol kẽm tham gia phản ứng là $0,2\\text{ mol}$.",
          "a": true
        }
      ],
      "exp": "PTHH: $\\ce{Zn + 2HCl -> ZnCl2 + H2}$. Với $n_{\\ce{Zn}} = 0,2\\text{ mol}$ thì $n_{\\ce{HCl}} = 0,4\\text{ mol}$ (không phải $0,2\\text{ mol}$), $V_{\\ce{H2}} = 0,2\\cdot 24,79 = 4,958\\text{ L}$, $m_{\\ce{ZnCl2}} = 0,2\\cdot 136 = 27,2\\text{ g}$."
    },
    {
      "id": "b18_sa01",
      "lessonId": "b18",
      "type": "sa",
      "lvl": "NB",
      "q": "Theo chương trình GDPT 2018, ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$), $1\\text{ mol}$ khí $\\ce{H2}$ chiếm thể tích bằng bao nhiêu lít?",
      "ans": "24,79",
      "exp": "Ở đkc ($25^\\circ\\text{C}, 1\\text{ bar}$), $V_m = 24,79\\text{ L/mol}$.",
      "unit": "L"
    },
    {
      "id": "b18_sa02",
      "lessonId": "b18",
      "type": "sa",
      "lvl": "TH",
      "q": "Tổng hệ số cân bằng (số nguyên tối giản) của tất cả các chất trong phương trình $\\ce{Fe + O2 ->[t^\\circ] Fe3O4}$ bằng bao nhiêu?",
      "ans": "6",
      "exp": "PTHH: $\\ce{3Fe + 2O2 ->[t^\\circ] Fe3O4}$. Tổng hệ số = $3 + 2 + 1 = 6$."
    },
    {
      "id": "b18_sa03",
      "lessonId": "b18",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho $2,4\\text{ g}$ magie (Mg = 24) tác dụng hoàn toàn với dung dịch HCl dư. Tính thể tích khí $\\ce{H2}$ thu được ở đkc (làm tròn 2 chữ số thập phân, đơn vị lít).",
      "ans": "2,48",
      "exp": "$n_{\\ce{Mg}} = 2,4/24 = 0,1\\text{ mol} = n_{\\ce{H2}} \\Rightarrow V = 0,1 \\times 24,79 = 2,479 \\approx 2,48\\text{ L}$.",
      "unit": "L",
      "tol": 0.02
    },
    {
      "id": "b18_sa04",
      "lessonId": "b18",
      "type": "sa",
      "lvl": "TH",
      "q": "Cho $4,6\\text{ g}$ natri (Na = 23) tác dụng hoàn toàn với nước dư. Tính khối lượng base NaOH ($M = 40$) thu được (theo gam).",
      "ans": "8",
      "exp": "$n_{\\ce{Na}} = 4,6/23 = 0,2\\text{ mol}$. PTHH: $\\ce{2Na + 2H2O -> 2NaOH + H2} \\Rightarrow n_{\\ce{NaOH}} = 0,2\\text{ mol} \\Rightarrow m = 0,2 \\cdot 40 = 8\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b18_sa05",
      "lessonId": "b18",
      "type": "sa",
      "lvl": "VD",
      "q": "Đốt cháy hoàn toàn $11,2\\text{ g}$ bột sắt (Fe = 56) trong bình khí chlorine dư. Tính khối lượng muối $\\ce{FeCl3}$ ($M = 162,5$) thu được (theo gam).",
      "ans": "32,5",
      "exp": "$n_{\\ce{Fe}} = 11,2/56 = 0,2\\text{ mol}$. PTHH: $\\ce{2Fe + 3Cl2 -> 2FeCl3} \\Rightarrow n_{\\ce{FeCl3}} = 0,2\\text{ mol} \\Rightarrow m = 0,2 \\cdot 162,5 = 32,5\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b18_sa06",
      "lessonId": "b18",
      "type": "sa",
      "lvl": "VD",
      "q": "Ngâm một lá đồng nặng $10\\text{ g}$ vào dung dịch $\\ce{AgNO3}$. Sau phản ứng lấy lá đồng ra làm khô cân lại thấy nặng $17,6\\text{ g}$ (toàn bộ Ag sinh ra bám hết lên lá đồng; Cu = 64, Ag = 108). Tính số gam Cu đã tham gia phản ứng.",
      "ans": "3,2",
      "exp": "PTHH: $\\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$. Cứ $1\\text{ mol Cu}$ tan làm khối lượng lá tăng $2 \\cdot 108 - 64 = 152\\text{ g}$. Thực tế tăng $7,6\\text{ g} \\Rightarrow n_{\\ce{Cu}} = \\frac{7,6}{152} = 0,05\\text{ mol} \\Rightarrow m_{\\ce{Cu}} = 0,05 \\cdot 64 = 3,2\\text{ g}$.",
      "unit": "g"
    },
    {
      "id": "b18_es01",
      "lessonId": "b18",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Viết phương trình hóa học (ghi rõ điều kiện nếu có) minh họa 4 tính chất hóa học chung của kim loại: (1) Fe + $\\ce{Cl2}$; (2) Na + $\\ce{H2O}$; (3) Al + HCl; (4) Cu + $\\ce{AgNO3}$.",
      "rubric": [
        {
          "step": "(1) $\\ce{2Fe + 3Cl2 ->[t^\\circ] 2FeCl3}$.",
          "pts": 0.25
        },
        {
          "step": "(2) $\\ce{2Na + 2H2O -> 2NaOH + H2 ^}$.",
          "pts": 0.25
        },
        {
          "step": "(3) $\\ce{2Al + 6HCl -> 2AlCl3 + 3H2 ^}$.",
          "pts": 0.25
        },
        {
          "step": "(4) $\\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag v}$.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b18_es02",
      "lessonId": "b18",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Cho $11,2\\text{ g}$ bột sắt tác dụng vừa đủ với $200\\text{ mL}$ dung dịch HCl.<br/>a) Viết PTHH và tính thể tích khí $\\ce{H2}$ thu được ở đkc ($24,79\\text{ L/mol}$).<br/>b) Tính nồng độ mol của dung dịch HCl đã dùng và khối lượng muối tạo thành (Fe = 56, Cl = 35,5).",
      "rubric": [
        {
          "step": "a) $n_{\\ce{Fe}} = 11,2/56 = 0,2\\text{ mol}$. PTHH: $\\ce{Fe + 2HCl -> FeCl2 + H2 ^}$. $V_{\\ce{H2}} = 0,2 \\cdot 24,79 = 4,958\\text{ L}$.",
          "pts": 0.45
        },
        {
          "step": "b) $n_{\\ce{HCl}} = 2 \\cdot 0,2 = 0,4\\text{ mol} \\Rightarrow C_M = \\frac{0,4}{0,2} = 2\\text{ M}$.",
          "pts": 0.25
        },
        {
          "step": "Khối lượng muối $\\ce{FeCl2}$ ($M = 127$): $m = 0,2 \\cdot 127 = 25,4\\text{ g}$.",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b18_es03",
      "lessonId": "b18",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Cho $10,5\\text{ g}$ hỗn hợp bột gồm Mg và Cu tác dụng hoàn toàn với dung dịch HCl dư, thu được $6,1975\\text{ L}$ khí $\\ce{H2}$ ở đkc ($24,79\\text{ L/mol}$). Tính thành phần phần trăm theo khối lượng của mỗi kim loại trong hỗn hợp ban đầu (Mg = 24, Cu = 64).",
      "rubric": [
        {
          "step": "Chỉ có Mg phản ứng với HCl (Cu đứng sau H không phản ứng): $\\ce{Mg + 2HCl -> MgCl2 + H2 ^}$.",
          "pts": 0.25
        },
        {
          "step": "$n_{\\ce{H2}} = \\frac{6,1975}{24,79} = 0,25\\text{ mol} \\Rightarrow n_{\\ce{Mg}} = 0,25\\text{ mol} \\Rightarrow m_{\\ce{Mg}} = 0,25 \\cdot 24 = 6,0\\text{ g}$.",
          "pts": 0.4
        },
        {
          "step": "Tính %: $\\%m_{\\ce{Mg}} = \\frac{6,0}{10,5} \\cdot 100\\% \\approx 57,14\\%$; $\\%m_{\\ce{Cu}} = 100\\% - 57,14\\% = 42,86\\%$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b18_es04",
      "lessonId": "b18",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Cho $1,95\\text{ g}$ một kim loại $M$ (có hóa trị II) tác dụng hoàn toàn với dung dịch HCl dư thu được $0,7437\\text{ L}$ khí $\\ce{H2}$ ở đkc ($24,79\\text{ L/mol}$). Xác định tên kim loại $M$ và tính khối lượng muối chloride tạo thành.",
      "rubric": [
        {
          "step": "PTHH: $\\ce{M + 2HCl -> MCl2 + H2 ^}$.",
          "pts": 0.2
        },
        {
          "step": "$n_{\\ce{H2}} = \\frac{0,7437}{24,79} = 0,03\\text{ mol} \\Rightarrow n_M = 0,03\\text{ mol} \\Rightarrow M = \\frac{1,95}{0,03} = 65\\text{ g/mol} \\Rightarrow$ Kim loại là Kẽm (Zn).",
          "pts": 0.5
        },
        {
          "step": "Khối lượng muối $\\ce{ZnCl2}$ ($M = 136$): $m = 0,03 \\cdot 136 = 4,08\\text{ g}$.",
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
