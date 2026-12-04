/**
 * X-Sci 9 Pro — Nhóm 5, Chặng 5.2: Ngân hàng 105 câu hỏi chuẩn CV 7991 (Bài 4, Bài 5, Bài 6)
 * Đường dẫn: data/q-b04-b06.js
 * Cơ cấu mỗi bài (35 câu): 21 Trắc nghiệm (10 NB, 7 TH, 4 VD) + 4 Đúng/Sai (16 ý) + 6 Trả lời ngắn + 4 Tự luận.
 * Tự động lazy-load khi người dùng mở Drawer Bài tập hoặc Phòng thi Chương I–II.
 */
(function () {
  const PACK = {
  "b04": [
    {
      "id": "b04_mc01",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Biểu thức tính <strong>công cơ học</strong> khi lực không đổi $\\vec{F}$ tác dụng lên vật làm vật dịch chuyển quãng đường $s$ theo đúng hướng của lực là gì?",
      "opts": [
        "$A = F \\cdot s^2$",
        "$A = \\frac{F}{s}$",
        "$A = \\frac{1}{2}Fs$",
        "$A = F \\cdot s$"
      ],
      "ans": 3,
      "exp": "Khi vật dịch chuyển theo hướng của lực thì công cơ học được tính bằng $A = F \\cdot s$ (J)."
    },
    {
      "id": "b04_mc02",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hệ đơn vị đo lường quốc tế SI, đơn vị của <strong>công cơ học</strong> là gì?",
      "opts": [
        "Oát (W)",
        "Niutơn (N)",
        "Mã lực (HP)",
        "Jun (J)"
      ],
      "ans": 3,
      "exp": "Đơn vị SI của công cơ học là Jun (J), với $1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$."
    },
    {
      "id": "b04_mc03",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Đại lượng vật lí nào đặc trưng cho <strong>tốc độ thực hiện công</strong> (công thực hiện được trong một đơn vị thời gian)?",
      "opts": [
        "Công suất",
        "Cơ năng",
        "Trọng lượng",
        "Động năng"
      ],
      "ans": 0,
      "exp": "Công suất $\\mathcal{P} = \\frac{A}{t}$ đặc trưng cho tốc độ thực hiện công nhanh hay chậm."
    },
    {
      "id": "b04_mc04",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hệ đơn vị SI, đơn vị của <strong>công suất</strong> là gì?",
      "opts": [
        "Oát (W)",
        "Jun (J)",
        "Niutơn (N)",
        "Kilôgam (kg)"
      ],
      "ans": 0,
      "exp": "Đơn vị SI của công suất là Oát (W), với $1\\text{ W} = 1\\text{ J/s}$."
    },
    {
      "id": "b04_mc05",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Giá trị quy đổi đúng của <strong>1 mã lực ($1\\text{ HP}$)</strong> sang đơn vị Oát (W) là bao nhiêu?",
      "opts": [
        "$746\\text{ W}$",
        "$1000\\text{ W}$",
        "$4,186\\text{ W}$",
        "$1055\\text{ W}$"
      ],
      "ans": 0,
      "exp": "Theo chuẩn SGK KHTN 9: $1\\text{ HP} = 746\\text{ W}$."
    },
    {
      "id": "b04_mc06",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong các đơn vị sau, đơn vị nào <strong>không phải</strong> là đơn vị của công (năng lượng)?",
      "opts": [
        "Jun (J)",
        "Oát (W)",
        "BTU",
        "Calo (cal)"
      ],
      "ans": 1,
      "exp": "Oát (W) là đơn vị của công suất; còn J, kJ, cal, BTU đều là đơn vị của công và năng lượng."
    },
    {
      "id": "b04_mc07",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Trường hợp nào sau đây có <strong>công cơ học</strong> thực hiện lên vật?",
      "opts": [
        "Người đẩy bức tường kiên cố nhưng tường không nhúc nhích",
        "Vận động viên đứng yên giữ quả tạ nặng trên cao",
        "Đầu tàu hỏa đang kéo đoàn tàu chuyển động trên đường ray",
        "Hòn đá nằm yên trên mặt đất"
      ],
      "ans": 2,
      "exp": "Có công cơ học khi có lực tác dụng vào vật và làm vật dịch chuyển (không vuông góc với phương lực).",
      "svg": "phy_work_power"
    },
    {
      "id": "b04_mc08",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi một lực tác dụng lên vật có phương <strong>vuông góc</strong> với phương dịch chuyển của vật thì công của lực đó bằng bao nhiêu?",
      "opts": [
        "Bằng $\\frac{F}{s}$",
        "Bằng $2F \\cdot s$",
        "Bằng $F \\cdot s$",
        "Bằng 0"
      ],
      "ans": 3,
      "exp": "Khi $\\vec{F} \\perp \\vec{s}$ thì lực không thực hiện công cơ học ($A = 0$).",
      "svg": "phy_work_power"
    },
    {
      "id": "b04_mc09",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "TH",
      "q": "Một người dùng lực kéo ngang $F = 80\\text{ N}$ làm một thùng hàng trượt thẳng đều đi được quãng đường $s = 15\\text{ m}$ theo hướng của lực. Công của lực kéo bằng bao nhiêu?",
      "opts": [
        "$5,33\\text{ J}$",
        "$95\\text{ J}$",
        "$600\\text{ J}$",
        "$1200\\text{ J}$"
      ],
      "ans": 3,
      "exp": "$A = F \\cdot s = 80 \\cdot 15 = 1200\\text{ J}$."
    },
    {
      "id": "b04_mc10",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "TH",
      "q": "Một máy bơm nước thực hiện công $A = 36\\text{ kJ}$ trong thời gian $t = 1\\text{ phút}$. Công suất của máy bơm bằng bao nhiêu?",
      "opts": [
        "$36\\text{ W}$",
        "$600\\text{ W}$",
        "$60\\text{ W}$",
        "$2160\\text{ W}$"
      ],
      "ans": 1,
      "exp": "Đổi $A = 36\\,000\\text{ J}$, $t = 60\\text{ s} \\Rightarrow \\mathcal{P} = \\frac{36\\,000}{60} = 600\\text{ W}$."
    },
    {
      "id": "b04_mc11",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "TH",
      "q": "Một học sinh xách chiếc cặp nặng $40\\text{ N}$ đi đều trên sân trường nằm ngang một đoạn $50\\text{ m}$. Công của <strong>trọng lực</strong> tác dụng lên chiếc cặp bằng bao nhiêu?",
      "opts": [
        "$0\\text{ J}$",
        "$400\\text{ J}$",
        "$2000\\text{ J}$",
        "$90\\text{ J}$"
      ],
      "ans": 0,
      "exp": "Trọng lực có phương thẳng đứng vuông góc với phương dịch chuyển nằm ngang nên công của trọng lực bằng $0\\text{ J}$."
    },
    {
      "id": "b04_mc12",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "TH",
      "q": "Máy A có công suất $500\\text{ W}$, máy B có công suất $1\\text{ kW}$. Để thực hiện <strong>cùng một công</strong> cơ học như nhau thì nhận xét nào đúng?",
      "opts": [
        "Thời gian làm việc của máy B gấp đôi máy A",
        "Hai máy mất thời gian làm việc bằng nhau",
        "Máy A luôn làm việc nhanh hơn máy B",
        "Thời gian máy B bằng một nửa máy A"
      ],
      "ans": 3,
      "exp": "Cùng công $A$, $t = \\frac{A}{\\mathcal{P}}$ tỉ lệ nghịch với công suất. Vì $\\mathcal{P}_B = 1000\\text{ W} = 2\\mathcal{P}_A$ nên $t_B = \\frac{1}{2}t_A$."
    },
    {
      "id": "b04_mc13",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "TH",
      "q": "Một cần cẩu nâng đều một khối bê tông có khối lượng $m = 200\\text{ kg}$ lên cao $h = 8\\text{ m}$ (lấy $P = 10m$). Công tối thiểu mà cần cẩu đã thực hiện là bao nhiêu?",
      "opts": [
        "$25\\text{ kJ}$",
        "$16\\text{ kJ}$",
        "$160\\text{ kJ}$",
        "$1,6\\text{ kJ}$"
      ],
      "ans": 1,
      "exp": "$F = P = 10m = 2000\\text{ N} \\Rightarrow A = F \\cdot h = 2000 \\cdot 8 = 16\\,000\\text{ J} = 16\\text{ kJ}$."
    },
    {
      "id": "b04_mc14",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "VD",
      "q": "Một ô tô chạy đều trên đường nằm ngang với tốc độ $54\\text{ km/h}$ dưới lực kéo của động cơ là $F = 2000\\text{ N}$. Công suất của động cơ ô tô bằng bao nhiêu?",
      "opts": [
        "$15\\text{ kW}$",
        "$3\\text{ kW}$",
        "$30\\text{ kW}$",
        "$108\\text{ kW}$"
      ],
      "ans": 2,
      "exp": "Đổi $v = 54\\text{ km/h} = 15\\text{ m/s}$. Công suất $\\mathcal{P} = F \\cdot v = 2000 \\cdot 15 = 30\\,000\\text{ W} = 30\\text{ kW}$."
    },
    {
      "id": "b04_mc15",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "VD",
      "q": "Một con ngựa kéo xe đi đều với tốc độ $9\\text{ km/h}$. Biết công suất trung bình của con ngựa là $1\\text{ HP}$ ($746\\text{ W}$). Lực kéo của con ngựa gần nhất với giá trị nào?",
      "opts": [
        "$82,9\\text{ N}$",
        "$74,6\\text{ N}$",
        "$298,4\\text{ N}$",
        "$1865\\text{ N}$"
      ],
      "ans": 2,
      "exp": "Đổi $v = 9/3,6 = 2,5\\text{ m/s} \\Rightarrow F = \\frac{\\mathcal{P}}{v} = \\frac{746}{2,5} = 298,4\\text{ N}$."
    },
    {
      "id": "b04_mc16",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "VD",
      "q": "Một máy bơm có công suất $1,5\\text{ kW}$ bơm nước đều lên bồn chứa cao $12\\text{ m}$. Bỏ qua mọi hao phí, trong thời gian $4\\text{ phút}$ máy bơm đưa lên được bao nhiêu mét khối nước? (Biết $1\\text{ m}^3$ nước nặng $1000\\text{ kg}$, $P = 10m$)",
      "opts": [
        "$1,5\\text{ m}^3$",
        "$30\\text{ m}^3$",
        "$3\\text{ m}^3$",
        "$0,5\\text{ m}^3$"
      ],
      "ans": 2,
      "exp": "$A = \\mathcal{P}t = 1500 \\cdot 240 = 360\\,000\\text{ J}$. $P = \\frac{A}{h} = \\frac{360\\,000}{12} = 30\\,000\\text{ N} \\Rightarrow m = 3000\\text{ kg} = 3\\text{ m}^3$."
    },
    {
      "id": "b04_mc17",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Trên một động cơ ghi công suất $1500\\text{ W}$. Con số này có ý nghĩa là gì?",
      "opts": [
        "Động cơ chỉ hoạt động được đúng $1500$ giây",
        "Mỗi giây động cơ thực hiện công bằng $1500\\text{ J}$",
        "Lực kéo của động cơ bằng $1500\\text{ N}$",
        "Động cơ thực hiện $1500\\text{ J}$ trong 1 giờ"
      ],
      "ans": 1,
      "exp": "Công suất $1500\\text{ W} = 1500\\text{ J/s}$ nghĩa là thực hiện công $1500\\text{ J}$ trong mỗi giây."
    },
    {
      "id": "b04_mc18",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "NB",
      "q": "Một người dùng tay đẩy chiếc xe nôi đi được $10\\text{ m}$ với lực đẩy không đổi $30\\text{ N}$ cùng chiều chuyển động. Công cơ học của lực đẩy bằng bao nhiêu?",
      "opts": [
        "$150\\text{ J}$",
        "$40\\text{ J}$",
        "$300\\text{ J}$",
        "$3\\text{ J}$"
      ],
      "ans": 2,
      "exp": "$A = F\\cdot s = 30 \\cdot 10 = 300\\text{ J}$."
    },
    {
      "id": "b04_mc19",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "TH",
      "q": "Một thang máy nâng đều hành khách có tổng trọng lượng $4000\\text{ N}$ lên cao $12\\text{ m}$ trong thời gian $16\\text{ s}$. Công suất của động cơ thang máy là bao nhiêu?",
      "opts": [
        "$3000\\text{ W}$",
        "$2000\\text{ W}$",
        "$6000\\text{ W}$",
        "$48\\,000\\text{ W}$"
      ],
      "ans": 0,
      "exp": "$A = 4000 \\cdot 12 = 48\\,000\\text{ J} \\Rightarrow \\mathcal{P} = 48\\,000 / 16 = 3000\\text{ W}$."
    },
    {
      "id": "b04_mc20",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "TH",
      "q": "Trong các trường hợp sau, trường hợp nào <strong>trọng lực</strong> đang thực hiện công cơ học khác $0$?",
      "opts": [
        "Học sinh xách xô nước đi đều trên sàn phẳng ngang",
        "Quả táo rụng từ trên cành cây rơi xuống mặt đất",
        "Quyển sách nằm yên trên mặt bàn",
        "Xe ô tô chạy đều trên đường thẳng nằm ngang"
      ],
      "ans": 1,
      "exp": "Khi quả táo rơi thẳng đứng, trọng lực cùng hướng dịch chuyển nên sinh công $A = Ph > 0$."
    },
    {
      "id": "b04_mc21",
      "lessonId": "b04",
      "type": "mc",
      "lvl": "VD",
      "q": "Một cần cẩu có công suất $5\\text{ kW}$ nâng đều vật nặng $1\\text{ tấn}$ ($P = 10\\,000\\text{ N}$) lên cao $15\\text{ m}$. Thời gian tối thiểu để hoàn thành công việc là bao nhiêu giây?",
      "opts": [
        "$3\\text{ s}$",
        "$60\\text{ s}$",
        "$30\\text{ s}$",
        "$15\\text{ s}$"
      ],
      "ans": 2,
      "exp": "$A = 10\\,000 \\cdot 15 = 150\\,000\\text{ J} \\Rightarrow t = \\frac{150\\,000}{5000} = 30\\text{ s}$."
    },
    {
      "id": "b04_tf01",
      "lessonId": "b04",
      "type": "tf",
      "lvl": "NB",
      "q": "Xét hình minh họa hai trường hợp lực tác dụng lên vật đang dịch chuyển trên mặt phẳng ngang:",
      "stmts": [
        {
          "t": "Đơn vị Jun có quan hệ $1\\text{ J} = 1\\text{ N} \\cdot 1\\text{ m}$.",
          "a": true
        },
        {
          "t": "Khi lực tác dụng vuông góc với hướng dịch chuyển của vật thì công của lực đó bằng $0$.",
          "a": true
        },
        {
          "t": "Khi lực kéo cùng hướng dịch chuyển của vật thì công cơ học được tính theo $A = F \\cdot s > 0$.",
          "a": true
        },
        {
          "t": "Một người ôm thùng hàng nặng đứng yên chờ xe buýt 10 phút vẫn thực hiện công cơ học rất lớn lên thùng hàng.",
          "a": false
        }
      ],
      "exp": "Vật đứng yên ($s = 0$) nên công cơ học thực hiện lên vật bằng 0.",
      "svg": "phy_work_power"
    },
    {
      "id": "b04_tf02",
      "lessonId": "b04",
      "type": "tf",
      "lvl": "TH",
      "q": "Một máy kéo nông nghiệp có công suất động cơ là $10\\text{ HP}$ ($1\\text{ HP} = 746\\text{ W}$) hoạt động đều trong $20\\text{ giây}$:",
      "stmts": [
        {
          "t": "Tổng công cơ học máy kéo thực hiện trong $20\\text{ giây}$ là $149,2\\text{ kJ}$.",
          "a": true
        },
        {
          "t": "Công suất của máy kéo tính theo đơn vị Oát là $7460\\text{ W}$.",
          "a": true
        },
        {
          "t": "Nếu máy kéo chạy đều với tốc độ $5\\text{ m/s}$ thì lực kéo của máy là $1492\\text{ N}$.",
          "a": true
        },
        {
          "t": "Máy kéo có công suất lớn hơn luôn thực hiện được công lớn hơn máy khác dù thời gian chạy rất ngắn.",
          "a": false
        }
      ],
      "exp": "$\\mathcal{P} = 7460\\text{ W}$, $A = 7460 \\cdot 20 = 149\\,200\\text{ J} = 149,2\\text{ kJ}$, $F = 7460/5 = 1492\\text{ N}$. Công còn phụ thuộc vào thời gian $t$."
    },
    {
      "id": "b04_tf03",
      "lessonId": "b04",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét sự quy đổi giữa các đơn vị công và công suất thường gặp trong đời sống:",
      "stmts": [
        {
          "t": "$1\\text{ BTU} \\approx 1055\\text{ J}$.",
          "a": true
        },
        {
          "t": "$1\\text{ cal} \\approx 4,186\\text{ J}$.",
          "a": true
        },
        {
          "t": "Một máy điều hòa ghi $9000\\text{ BTU/h}$ có nghĩa là công suất làm lạnh của nó là $9000\\text{ W}$.",
          "a": false
        },
        {
          "t": "$1\\text{ kJ} = 1000\\text{ J}$ và $1\\text{ kW} = 1000\\text{ W}$.",
          "a": true
        }
      ],
      "exp": "$9000\\text{ BTU/h} \\approx \\frac{9000 \\cdot 1055}{3600} \\approx 2637,5\\text{ W}$, không phải $9000\\text{ W}$."
    },
    {
      "id": "b04_tf04",
      "lessonId": "b04",
      "type": "tf",
      "lvl": "VD",
      "q": "Hai công nhân An và Bình cùng khuân các bao xi măng giống hệt nhau (mỗi bao $50\\text{ kg}$, $P = 10m$) lên tầng 2 cao $4\\text{ m}$:",
      "stmts": [
        {
          "t": "Bình khuân 2 bao trong $50\\text{ s}$ nên công suất của Bình là $80\\text{ W}$.",
          "a": true
        },
        {
          "t": "Bình làm việc với công suất lớn hơn An vì Bình khuân được nhiều bao hơn.",
          "a": false
        },
        {
          "t": "An khuân 1 bao mất $20\\text{ s}$ nên công suất của An là $100\\text{ W}$.",
          "a": true
        },
        {
          "t": "Công nâng đều mỗi bao xi măng lên độ cao $4\\text{ m}$ là $2000\\text{ J}$.",
          "a": true
        }
      ],
      "exp": "Công mỗi bao $A_1 = 500 \\cdot 4 = 2000\\text{ J}$. $\\mathcal{P}_{\\text{An}} = 2000/20 = 100\\text{ W}$; $\\mathcal{P}_{\\text{Bình}} = 4000/50 = 80\\text{ W} < \\mathcal{P}_{\\text{An}}$."
    },
    {
      "id": "b04_sa01",
      "lessonId": "b04",
      "type": "sa",
      "lvl": "NB",
      "q": "Một lực $F = 45\\text{ N}$ kéo vật dịch chuyển $s = 8\\text{ m}$ theo đúng phương của lực. Tính công cơ học thực hiện (theo J).",
      "ans": "360",
      "exp": "$A = F \\cdot s = 45 \\cdot 8 = 360\\text{ J}$.",
      "unit": "J"
    },
    {
      "id": "b04_sa02",
      "lessonId": "b04",
      "type": "sa",
      "lvl": "NB",
      "q": "Một động cơ thực hiện công $A = 4500\\text{ J}$ trong thời gian $t = 15\\text{ s}$. Tính công suất của động cơ (theo W).",
      "ans": "300",
      "exp": "$\\mathcal{P} = \\frac{A}{t} = \\frac{4500}{15} = 300\\text{ W}$.",
      "unit": "W"
    },
    {
      "id": "b04_sa03",
      "lessonId": "b04",
      "type": "sa",
      "lvl": "TH",
      "q": "Quy đổi công suất $2\\text{ HP}$ ($1\\text{ HP} = 746\\text{ W}$) sang đơn vị Oát (W).",
      "ans": "1492",
      "exp": "$2 \\times 746 = 1492\\text{ W}$.",
      "unit": "W"
    },
    {
      "id": "b04_sa04",
      "lessonId": "b04",
      "type": "sa",
      "lvl": "TH",
      "q": "Một cần trục nâng đều kiện hàng $m = 300\\text{ kg}$ ($P = 10m$) lên cao $10\\text{ m}$ trong $12\\text{ s}$. Tính công suất của cần trục (theo W).",
      "ans": "2500",
      "exp": "$A = 3000 \\cdot 10 = 30\\,000\\text{ J} \\Rightarrow \\mathcal{P} = \\frac{30\\,000}{12} = 2500\\text{ W}$.",
      "unit": "W"
    },
    {
      "id": "b04_sa05",
      "lessonId": "b04",
      "type": "sa",
      "lvl": "VD",
      "q": "Một xe máy chuyển động đều với tốc độ $36\\text{ km/h}$ dưới lực kéo $F = 240\\text{ N}$. Tính công suất của động cơ xe máy (theo kW).",
      "ans": "2,4",
      "exp": "$v = 36/3,6 = 10\\text{ m/s} \\Rightarrow \\mathcal{P} = Fv = 240 \\cdot 10 = 2400\\text{ W} = 2,4\\text{ kW}$.",
      "unit": "kW"
    },
    {
      "id": "b04_sa06",
      "lessonId": "b04",
      "type": "sa",
      "lvl": "VD",
      "q": "Một thang máy chở người tổng khối lượng $600\\text{ kg}$ đi lên đều từ tầng 1 lên tầng 6 (chênh lệch độ cao $15\\text{ m}$) với công suất kéo $4,5\\text{ kW}$. Tính thời gian di chuyển (theo giây).",
      "ans": "20",
      "exp": "$A = 6000 \\cdot 15 = 90\\,000\\text{ J} \\Rightarrow t = \\frac{A}{\\mathcal{P}} = \\frac{90\\,000}{4500} = 20\\text{ s}$.",
      "unit": "s"
    },
    {
      "id": "b04_es01",
      "lessonId": "b04",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phân biệt 2 khái niệm <strong>Công cơ học</strong> và <strong>Công suất</strong> (ý nghĩa, công thức tính và đơn vị chuẩn SI). Chứng minh công thức $\\mathcal{P} = F \\cdot v$ khi vật chuyển động thẳng đều theo hướng lực.",
      "rubric": [
        {
          "step": "Nêu đúng Công cơ học $A = F\\cdot s$ (J) và Công suất $\\mathcal{P} = A/t$ (W, tốc độ thực hiện công).",
          "pts": 0.5
        },
        {
          "step": "Chứng minh: $\\mathcal{P} = \\frac{A}{t} = \\frac{F \\cdot s}{t} = F \\cdot \\frac{s}{t} = F \\cdot v$.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b04_es02",
      "lessonId": "b04",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Một đầu máy xe lửa kéo đoàn tàu chuyển động thẳng đều với lực kéo $F = 40\\,000\\text{ N}$ trên đoạn đường dài $1,8\\text{ km}$ trong thời gian $2\\text{ phút}$. Tính công và công suất của đầu máy (theo kW).",
      "rubric": [
        {
          "step": "Đổi đơn vị: $s = 1800\\text{ m}$, $t = 120\\text{ s}$.",
          "pts": 0.2
        },
        {
          "step": "Tính công cơ học: $A = F\\cdot s = 40\\,000 \\cdot 1800 = 7,2\\cdot 10^7\\text{ J} = 72\\text{ MJ}$.",
          "pts": 0.4
        },
        {
          "step": "Tính công suất: $\\mathcal{P} = \\frac{A}{t} = \\frac{7,2\\cdot 10^7}{120} = 600\\,000\\text{ W} = 600\\text{ kW}$.",
          "pts": 0.4
        }
      ]
    },
    {
      "id": "b04_es03",
      "lessonId": "b04",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một học sinh nặng $48\\text{ kg}$ đeo cặp nặng $2\\text{ kg}$ chạy bộ đều lên cầu thang từ tầng 1 lên tầng 3 (độ cao chênh lệch $7\\text{ m}$) hết $14\\text{ giây}$ (lấy $P = 10m$).<br/>a) Tính công cơ học mà học sinh đã thực hiện để thắng trọng lực.<br/>b) Tính công suất trung bình của học sinh đó.",
      "rubric": [
        {
          "step": "a) Tổng khối lượng $m = 48 + 2 = 50\\text{ kg} \\Rightarrow P = 500\\text{ N}$.",
          "pts": 0.25
        },
        {
          "step": "Công thực hiện: $A = P \\cdot h = 500 \\cdot 7 = 3500\\text{ J}$.",
          "pts": 0.4
        },
        {
          "step": "b) Công suất trung bình: $\\mathcal{P} = \\frac{A}{t} = \\frac{3500}{14} = 250\\text{ W}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b04_es04",
      "lessonId": "b04",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Một ô tô có công suất động cơ không đổi $\\mathcal{P} = 36\\text{ kW}$. Khi chạy đều trên đường bằng với tốc độ $72\\text{ km/h}$ thì lực kéo của động cơ là $F_1$. Khi lên một con dốc, để lực kéo tăng lên $F_2 = 3600\\text{ N}$ mà vẫn giữ nguyên công suất $36\\text{ kW}$ thì tài xế phải giảm tốc độ về bao nhiêu $\\text{km/h}$? Tính $F_1$ và giải thích vì sao khi lên dốc tài xế phải về số thấp.",
      "rubric": [
        {
          "step": "Đổi $v_1 = 72\\text{ km/h} = 20\\text{ m/s} \\Rightarrow F_1 = \\frac{\\mathcal{P}}{v_1} = \\frac{36\\,000}{20} = 1800\\text{ N}$.",
          "pts": 0.35
        },
        {
          "step": "Khi lên dốc: $v_2 = \\frac{\\mathcal{P}}{F_2} = \\frac{36\\,000}{3600} = 10\\text{ m/s} = 36\\text{ km/h}$.",
          "pts": 0.35
        },
        {
          "step": "Giải thích: Do $\\mathcal{P} = F \\cdot v$ không đổi, về số thấp giúp giảm tốc độ $v$ để tăng lực kéo $F$ vượt qua trọng lực kéo xe xuống dốc.",
          "pts": 0.3
        }
      ]
    }
  ],
  "b05": [
    {
      "id": "b05_mc01",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Hiện tượng <strong>khúc xạ ánh sáng</strong> là hiện tượng tia sáng truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác bị:",
      "opts": [
        "Truyền thẳng không đổi phương trong mọi trường hợp",
        "Quay ngược hoàn toàn trở lại môi trường cũ",
        "Gãy khúc tại mặt phân cách giữa hai môi trường",
        "Tắt hẳn ngay tại mặt phân cách"
      ],
      "ans": 2,
      "exp": "Khúc xạ ánh sáng là sự đổi phương (gãy khúc) của tia sáng khi truyền xiên góc qua mặt phân cách hai môi trường trong suốt khác nhau.",
      "svg": "phy_refraction"
    },
    {
      "id": "b05_mc02",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Theo định luật khúc xạ ánh sáng, tia khúc xạ nằm trong mặt phẳng tới và ở vị trí nào so với tia tới?",
      "opts": [
        "Ở bên kia pháp tuyến so với tia tới",
        "Luôn trùng với mặt phân cách",
        "Luôn vuông góc với tia tới",
        "Ở cùng một bên pháp tuyến với tia tới"
      ],
      "ans": 0,
      "exp": "Tia khúc xạ nằm trong mặt phẳng tới và ở bên kia pháp tuyến $NN'$ so với tia tới."
    },
    {
      "id": "b05_mc03",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Hệ thức đúng của <strong>định luật khúc xạ ánh sáng</strong> khi ánh sáng truyền từ môi trường (1) chiết suất $n_1$ sang môi trường (2) chiết suất $n_2$ là gì?",
      "opts": [
        "$\\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1}$",
        "$\\frac{i}{r} = \\frac{n_2}{n_1}$",
        "$\\frac{\\sin i}{\\sin r} = \\frac{n_1}{n_2}$",
        "$\\sin i \\cdot \\sin r = n_1 n_2$"
      ],
      "ans": 0,
      "exp": "Định luật khúc xạ: $\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1}$ hay $n_1 \\sin i = n_2 \\sin r$."
    },
    {
      "id": "b05_mc04",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tính <strong>chiết suất tuyệt đối</strong> $n$ của một môi trường trong suốt (với $c = 3\\cdot 10^8\\text{ m/s}$ là tốc độ ánh sáng trong chân không và $v$ là tốc độ ánh sáng trong môi trường đó) là gì?",
      "opts": [
        "$n = \\frac{c}{v}$",
        "$n = \\frac{v}{c}$",
        "$n = c - v$",
        "$n = c \\cdot v$"
      ],
      "ans": 0,
      "exp": "Chiết suất tuyệt đối $n = \\frac{c}{v}$, luôn có giá trị $n \\ge 1$."
    },
    {
      "id": "b05_mc05",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong hiện tượng khúc xạ ánh sáng, <strong>góc tới $i$</strong> là góc hợp bởi:",
      "opts": [
        "Tia tới và mặt phân cách giữa hai môi trường",
        "Tia tới và tia khúc xạ",
        "Tia khúc xạ và đường pháp tuyến",
        "Tia tới và đường pháp tuyến tại điểm tới"
      ],
      "ans": 3,
      "exp": "Góc tới $i$ là góc giữa tia tới SI và pháp tuyến NN'; góc khúc xạ $r$ là góc giữa tia khúc xạ IR và pháp tuyến NN'."
    },
    {
      "id": "b05_mc06",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Chiết suất tuyệt đối của nước (khoảng $1,333$) và không khí (khoảng $1,000$) cho biết điều gì?",
      "opts": [
        "Ánh sáng truyền trong nước nhanh hơn trong không khí",
        "Ánh sáng truyền trong không khí nhanh hơn trong nước",
        "Ánh sáng không truyền qua được nước",
        "Tốc độ ánh sáng trong hai môi trường bằng nhau"
      ],
      "ans": 1,
      "exp": "Vì $v = c/n$, môi trường có chiết suất $n$ càng nhỏ thì tốc độ truyền ánh sáng $v$ càng lớn."
    },
    {
      "id": "b05_mc07",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi chiếu tia sáng <strong>vuông góc</strong> với mặt phân cách giữa không khí và nước ($i = 0^\\circ$) thì góc khúc xạ $r$ bằng bao nhiêu?",
      "opts": [
        "$0^\\circ$",
        "$30^\\circ$",
        "$90^\\circ$",
        "$45^\\circ$"
      ],
      "ans": 0,
      "exp": "Khi $i = 0^\\circ \\Rightarrow \\sin r = 0 \\Rightarrow r = 0^\\circ$, tia sáng đi thẳng không bị gãy khúc."
    },
    {
      "id": "b05_mc08",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Hiện tượng thực tế nào sau đây là hệ quả trực tiếp của hiện tượng <strong>khúc xạ ánh sáng</strong>?",
      "opts": [
        "Soi gương phẳng thấy ảnh của mình đối xứng qua gương",
        "Bóng của cái cây đổ dài trên sân vào buổi chiều",
        "Ánh sáng đèn pin truyền thẳng trong không khí đồng chất",
        "Cắm chiếc đũa nghiêng vào cốc nước thấy chiếc đũa như bị gãy tại mặt nước"
      ],
      "ans": 3,
      "exp": "Chiếc đũa trông như bị gãy ở mặt nước là do tia sáng từ phần chìm bị khúc xạ khi truyền từ nước ra không khí vào mắt."
    },
    {
      "id": "b05_mc09",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi ánh sáng truyền xiên góc từ <strong>không khí ($n_1 \\approx 1$) sang nước ($n_2 \\approx 1,333$)</strong> thì mối quan hệ giữa góc khúc xạ $r$ và góc tới $i$ là gì?",
      "opts": [
        "$r = 90^\\circ$",
        "$r = i$",
        "$r < i$",
        "$r > i$ (tia khúc xạ lệch ra xa pháp tuyến)"
      ],
      "ans": 2,
      "exp": "Do $n_1 < n_2 \\Rightarrow \\sin r < \\sin i \\Rightarrow r < i$, tia khúc xạ bị lệch lại gần pháp tuyến.",
      "svg": "phy_refraction"
    },
    {
      "id": "b05_mc10",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi ánh sáng truyền xiên góc từ <strong>thủy tinh ($n_1 = 1,5$) ra không khí ($n_2 = 1$)</strong> (chưa xảy ra phản xạ toàn phần) thì tia khúc xạ sẽ như thế nào?",
      "opts": [
        "Lệch ra xa pháp tuyến hơn ($r > i$)",
        "Lệch lại gần pháp tuyến hơn ($r < i$)",
        "Truyền thẳng ($r = i$)",
        "Trùng với pháp tuyến ($r = 0^\\circ$)"
      ],
      "ans": 0,
      "exp": "Truyền từ chiết suất lớn sang nhỏ ($n_1 > n_2$) thì $\\sin r > \\sin i \\Rightarrow r > i$ (lệch xa pháp tuyến)."
    },
    {
      "id": "b05_mc11",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "TH",
      "q": "Tốc độ ánh sáng trong chân không là $c = 3\\cdot 10^8\\text{ m/s}$. Chiết suất của một loại thủy tinh là $n = 1,5$. Tốc độ truyền ánh sáng trong thủy tinh này bằng bao nhiêu?",
      "opts": [
        "$1,5\\cdot 10^8\\text{ m/s}$",
        "$2\\cdot 10^8\\text{ m/s}$",
        "$3\\cdot 10^8\\text{ m/s}$",
        "$4,5\\cdot 10^8\\text{ m/s}$"
      ],
      "ans": 1,
      "exp": "$v = \\frac{c}{n} = \\frac{3\\cdot 10^8}{1,5} = 2\\cdot 10^8\\text{ m/s}$."
    },
    {
      "id": "b05_mc12",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi tăng dần góc tới $i$ của tia sáng truyền từ không khí vào nước thì góc khúc xạ $r$ thay đổi như thế nào?",
      "opts": [
        "Tăng nhanh hơn góc tới $i$ và lớn hơn $i$",
        "Tăng theo nhưng luôn nhỏ hơn góc tới $i$",
        "Không thay đổi",
        "Giảm dần về $0^\\circ$"
      ],
      "ans": 1,
      "exp": "Từ $\\sin r = \\frac{\\sin i}{n}$, khi $i$ tăng thì $r$ tăng nhưng do $n > 1$ nên luôn có $r < i$."
    },
    {
      "id": "b05_mc13",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "TH",
      "q": "Một người đứng trên bờ nhìn xuống đáy hồ nước trong suốt thấy đáy hồ như thế nào so với độ sâu thực tế?",
      "opts": [
        "Không thể nhìn thấy đáy hồ",
        "Đúng bằng độ sâu thực tế",
        "Cạn (nông) hơn so với độ sâu thực tế",
        "Sâu hơn so với độ sâu thực tế"
      ],
      "ans": 2,
      "exp": "Tia sáng từ đáy hồ ra không khí bị khúc xạ lệch xa pháp tuyến nên đường kéo dài cắt nhau tạo ảnh ảo ở vị trí cao hơn (nông hơn) thực tế."
    },
    {
      "id": "b05_mc14",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "VD",
      "q": "Chiếu một tia sáng từ không khí ($n_1 = 1$) vào một chất lỏng trong suốt với góc tới $i = 45^\\circ$ thì đo được góc khúc xạ $r = 30^\\circ$. Chiết suất tuyệt đối của chất lỏng này bằng bao nhiêu?",
      "opts": [
        "$2,000$",
        "$0,707$",
        "$\\sqrt{2} \\approx 1,414$",
        "$1,500$"
      ],
      "ans": 2,
      "exp": "$n_2 = \\frac{\\sin i}{\\sin r} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{\\sqrt{2}/2}{1/2} = \\sqrt{2} \\approx 1,414$."
    },
    {
      "id": "b05_mc15",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "VD",
      "q": "Chiếu tia sáng từ không khí ($n_1 = 1$) vào thủy tinh ($n_2 = 1,5$) sao cho tia tới hợp với <strong>mặt phân cách</strong> một góc $30^\\circ$. Giá trị của $\\sin r$ bằng bao nhiêu?",
      "opts": [
        "$\\frac{\\sqrt{3}}{3} \\approx 0,577$",
        "$\\frac{1}{3} \\approx 0,333$",
        "$0,750$",
        "$0,866$"
      ],
      "ans": 0,
      "exp": "Chú ý bẫy: tia tới hợp mặt phân cách $30^\\circ \\Rightarrow$ góc tới $i = 90^\\circ - 30^\\circ = 60^\\circ$. $\\sin r = \\frac{\\sin 60^\\circ}{1,5} = \\frac{\\sqrt{3}/2}{3/2} = \\frac{\\sqrt{3}}{3} \\approx 0,577$."
    },
    {
      "id": "b05_mc16",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "VD",
      "q": "Biết chiết suất tuyệt đối của nước là $n_1 = \\frac{4}{3}$ và của thủy tinh là $n_2 = \\frac{3}{2}$. Chiết suất tỉ đối $n_{21}$ của thủy tinh đối với nước bằng bao nhiêu?",
      "opts": [
        "$2,000$",
        "$1,125$",
        "$0,889$",
        "$0,167$"
      ],
      "ans": 1,
      "exp": "$n_{21} = \\frac{n_2}{n_1} = \\frac{3/2}{4/3} = \\frac{9}{8} = 1,125$."
    },
    {
      "id": "b05_mc17",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Đại lượng nào sau đây <strong>không có đơn vị</strong> (là số không thứ nguyên) trong quang học?",
      "opts": [
        "Tốc độ ánh sáng $v$",
        "Tiêu cự $f$",
        "Chiết suất tuyệt đối $n$",
        "Góc tới $i$"
      ],
      "ans": 2,
      "exp": "Chiết suất $n = c/v$ là tỉ số giữa hai tốc độ cùng đơn vị nên không có đơn vị."
    },
    {
      "id": "b05_mc18",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi ánh sáng truyền từ chân không vào bất kì môi trường trong suốt nào (nước, thủy tinh, nhựa...), tốc độ truyền ánh sáng thay đổi thế nào?",
      "opts": [
        "Không bao giờ đổi",
        "Luôn giảm đi ($v < c$)",
        "Giảm về $0\\text{ m/s}$",
        "Luôn tăng lên ($v > c$)"
      ],
      "ans": 1,
      "exp": "Vì $n = c/v > 1$ trong mọi môi trường vật chất nên tốc độ ánh sáng $v = c/n$ luôn nhỏ hơn $c$."
    },
    {
      "id": "b05_mc19",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "TH",
      "q": "Chiếu một tia sáng từ không khí ($n_1 = 1$) vào môi trường nước ($n_2 = 1,333$) với góc tới $i = 30^\\circ$. Nhận xét nào sau đây đúng về góc khúc xạ $r$?",
      "opts": [
        "$0^\\circ < r < 30^\\circ$",
        "$r = 30^\\circ$",
        "$r = 0^\\circ$",
        "$30^\\circ < r < 90^\\circ$"
      ],
      "ans": 0,
      "exp": "Đi từ không khí vào nước ($n_1 < n_2$) thì tia khúc xạ lệch gần pháp tuyến nên $0^\\circ < r < i = 30^\\circ$."
    },
    {
      "id": "b05_mc20",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "TH",
      "q": "Chiếu một tia sáng truyền xiên góc từ không khí vào nước, biết góc hợp bởi tia tới và mặt nước bằng $50^\\circ$. Góc tới $i$ bằng bao nhiêu độ?",
      "opts": [
        "$50^\\circ$",
        "$90^\\circ$",
        "$40^\\circ$",
        "$130^\\circ$"
      ],
      "ans": 2,
      "exp": "Góc tới hợp với pháp tuyến (vuông góc mặt nước): $i = 90^\\circ - 50^\\circ = 40^\\circ$."
    },
    {
      "id": "b05_mc21",
      "lessonId": "b05",
      "type": "mc",
      "lvl": "VD",
      "q": "Tốc độ ánh sáng trong một khối đá quý trong suốt đo được là $v = 1,5\\cdot 10^8\\text{ m/s}$ (biết $c = 3\\cdot 10^8\\text{ m/s}$). Chiết suất tuyệt đối của khối đá quý này bằng bao nhiêu?",
      "opts": [
        "$2,0$",
        "$4,5$",
        "$1,5$",
        "$0,5$"
      ],
      "ans": 0,
      "exp": "$n = \\frac{c}{v} = \\frac{3\\cdot 10^8}{1,5\\cdot 10^8} = 2,0$."
    },
    {
      "id": "b05_tf01",
      "lessonId": "b05",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình vẽ đường truyền tia sáng từ không khí ($n_1 \\approx 1$) vào nước ($n_2 \\approx 1,333$):",
      "stmts": [
        {
          "t": "Góc tới $i$ lớn hơn góc khúc xạ $r$.",
          "a": true
        },
        {
          "t": "Đường nét đứt $NN'$ vuông góc với mặt phân cách tại điểm tới $I$ gọi là pháp tuyến.",
          "a": true
        },
        {
          "t": "Tỉ số $\\frac{\\sin i}{\\sin r}$ luôn không đổi và bằng chiết suất tỉ đối $n_{21} = \\frac{n_2}{n_1}$.",
          "a": true
        },
        {
          "t": "Tia khúc xạ $IR$ nằm cùng một bên pháp tuyến với tia tới $SI$.",
          "a": false
        }
      ],
      "exp": "Tia khúc xạ luôn nằm ở BÊN KIA pháp tuyến so với tia tới.",
      "svg": "phy_refraction"
    },
    {
      "id": "b05_tf02",
      "lessonId": "b05",
      "type": "tf",
      "lvl": "TH",
      "q": "Cho chiết suất tuyệt đối của các môi trường: Không khí ($1,000$), Nước ($1,333$), Thủy tinh ($1,500$), Kim cương ($2,417$):",
      "stmts": [
        {
          "t": "Tốc độ ánh sáng truyền trong kim cương là nhỏ nhất trong 4 môi trường trên.",
          "a": true
        },
        {
          "t": "Chiết suất tuyệt đối của mọi môi trường trong suốt đều nhỏ hơn 1.",
          "a": false
        },
        {
          "t": "Khi chiếu cùng một góc tới $i = 45^\\circ$ từ không khí vào nước và vào thủy tinh, góc khúc xạ trong thủy tinh nhỏ hơn góc khúc xạ trong nước.",
          "a": true
        },
        {
          "t": "Tốc độ ánh sáng trong thủy tinh bằng $2\\cdot 10^8\\text{ m/s}$.",
          "a": true
        }
      ],
      "exp": "Chiết suất tuyệt đối $n = c/v$ luôn lớn hơn hoặc bằng 1 (vì $v \\le c$)."
    },
    {
      "id": "b05_tf03",
      "lessonId": "b05",
      "type": "tf",
      "lvl": "TH",
      "q": "Chiếu một tia sáng từ không khí ($n_1 = 1$) vào mặt nước ($n_2 = \\frac{4}{3}$) với góc tới $i = 0^\\circ$ rồi tăng dần $i$ đến $60^\\circ$:",
      "stmts": [
        {
          "t": "Khi góc tới tăng gấp 2 lần thì góc khúc xạ $r$ cũng luôn tăng chính xác gấp 2 lần.",
          "a": false
        },
        {
          "t": "Khi $i = 0^\\circ$, tia sáng đi thẳng vào nước nhưng tốc độ truyền ánh sáng vẫn giảm xuống.",
          "a": true
        },
        {
          "t": "Góc lệch giữa phương tia tới và tia khúc xạ là $D = |i - r|$.",
          "a": true
        },
        {
          "t": "Khi $i = 30^\\circ$, giá trị $\\sin r = 0,375$.",
          "a": true
        }
      ],
      "exp": "Theo định luật khúc xạ, $\\sin i$ tỉ lệ với $\\sin r$ chứ góc $i$ không tỉ lệ bậc nhất với góc $r$."
    },
    {
      "id": "b05_tf04",
      "lessonId": "b05",
      "type": "tf",
      "lvl": "VD",
      "q": "Một người thợ lặn ở dưới nước nhìn lên bầu trời, đồng thời một người trên bờ nhìn xuống con cá dưới nước:",
      "stmts": [
        {
          "t": "Chiết suất tỉ đối của không khí đối với nước lớn hơn 1.",
          "a": false
        },
        {
          "t": "Người trên bờ muốn dùng giáo đâm trúng con cá thì phải ngắm thấp hơn (sâu hơn) vị trí ảnh của con cá nhìn thấy.",
          "a": true
        },
        {
          "t": "Ánh sáng truyền từ con cá ra không khí bị khúc xạ lệch ra xa pháp tuyến.",
          "a": true
        },
        {
          "t": "Bể bơi nước trong luôn tạo cảm giác nông hơn độ sâu thực nên tiềm ẩn nguy cơ đuối nước nếu chủ quan.",
          "a": true
        }
      ],
      "exp": "Chiết suất tỉ đối của không khí đối với nước là $n_{12} = 1 / 1,333 \\approx 0,75 < 1$."
    },
    {
      "id": "b05_sa01",
      "lessonId": "b05",
      "type": "sa",
      "lvl": "NB",
      "q": "Chiếu tia sáng vuông góc với mặt nước ($i = 0^\\circ$). Góc khúc xạ $r$ bằng bao nhiêu độ?",
      "ans": "0",
      "exp": "Khi $i = 0^\\circ$ thì $\\sin r = 0 \\Rightarrow r = 0^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b05_sa02",
      "lessonId": "b05",
      "type": "sa",
      "lvl": "TH",
      "q": "Ánh sáng truyền trong một loại chất lỏng có tốc độ $v = 2,4\\cdot 10^8\\text{ m/s}$ (biết $c = 3\\cdot 10^8\\text{ m/s}$). Tính chiết suất tuyệt đối của chất lỏng đó.",
      "ans": "1,25",
      "exp": "$n = \\frac{c}{v} = \\frac{3\\cdot 10^8}{2,4\\cdot 10^8} = 1,25$."
    },
    {
      "id": "b05_sa03",
      "lessonId": "b05",
      "type": "sa",
      "lvl": "TH",
      "q": "Chiếu tia sáng từ không khí ($n_1 = 1$) vào thủy tinh với góc tới $i = 60^\\circ$, biết $\\sin r = 0,5$. Tính góc khúc xạ $r$ (theo độ).",
      "ans": "30",
      "exp": "$\\sin r = 0,5 \\Rightarrow r = 30^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b05_sa04",
      "lessonId": "b05",
      "type": "sa",
      "lvl": "TH",
      "q": "Chiếu tia sáng từ không khí ($n_1 = 1$) vào bản nhựa trong suốt với góc tới $i = 30^\\circ$ thì thu được góc khúc xạ $r = 19,5^\\circ$ (lấy $\\sin 19,5^\\circ \\approx 0,334$). Tính chiết suất của bản nhựa (làm tròn 1 chữ số thập phân).",
      "ans": "1,5",
      "exp": "$n = \\frac{\\sin 30^\\circ}{\\sin 19,5^\\circ} = \\frac{0,5}{0,334} \\approx 1,5$.",
      "tol": 0.05
    },
    {
      "id": "b05_sa05",
      "lessonId": "b05",
      "type": "sa",
      "lvl": "VD",
      "q": "Chiếu tia sáng từ không khí ($n_1 = 1$) vào thủy tinh ($n_2 = 1,5$) với góc tới $i = 45^\\circ$. Tính góc khúc xạ $r$ (làm tròn 1 chữ số thập phân, đơn vị độ).",
      "ans": "28,1",
      "exp": "$\\sin r = \\frac{\\sin 45^\\circ}{1,5} = \\frac{0,7071}{1,5} \\approx 0,4714 \\Rightarrow r \\approx 28,1^\\circ$.",
      "unit": "độ",
      "tol": 0.2
    },
    {
      "id": "b05_sa06",
      "lessonId": "b05",
      "type": "sa",
      "lvl": "VD",
      "q": "Tia sáng đi từ không khí vào một môi trường trong suốt có chiết suất $n = \\sqrt{3}$ với góc tới $i = 60^\\circ$. Tính góc lệch $D = i - r$ giữa tia tới và tia khúc xạ (theo độ).",
      "ans": "30",
      "exp": "$\\sin r = \\frac{\\sin 60^\\circ}{\\sqrt{3}} = \\frac{\\sqrt{3}/2}{\\sqrt{3}} = 0,5 \\Rightarrow r = 30^\\circ \\Rightarrow D = 60^\\circ - 30^\\circ = 30^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b05_es01",
      "lessonId": "b05",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Phát biểu đầy đủ nội dung Định luật khúc xạ ánh sáng và viết biểu thức liên hệ giữa góc tới $i$, góc khúc xạ $r$ với chiết suất $n_1, n_2$ của hai môi trường.",
      "rubric": [
        {
          "step": "Tia khúc xạ nằm trong mặt phẳng tới và ở bên kia pháp tuyến so với tia tới.",
          "pts": 0.5
        },
        {
          "step": "Với hai môi trường trong suốt nhất định, tỉ số $\\frac{\\sin i}{\\sin r}$ luôn không đổi: $\\frac{\\sin i}{\\sin r} = n_{21} = \\frac{n_2}{n_1}$.",
          "pts": 0.5
        }
      ]
    },
    {
      "id": "b05_es02",
      "lessonId": "b05",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Chiếu một tia sáng từ không khí ($n_1 = 1$) vào nước ($n_2 = 1,333$) với góc tới $i = 40^\\circ$.<br/>a) Tính tốc độ ánh sáng trong nước (biết $c = 3\\cdot 10^8\\text{ m/s}$).<br/>b) Tính góc khúc xạ $r$ (làm tròn 1 chữ số thập phân).",
      "rubric": [
        {
          "step": "a) Tốc độ ánh sáng trong nước: $v = \\frac{c}{n_2} = \\frac{3\\cdot 10^8}{1,333} \\approx 2,25\\cdot 10^8\\text{ m/s}$.",
          "pts": 0.45
        },
        {
          "step": "b) Áp dụng định luật khúc xạ: $\\sin r = \\frac{\\sin 40^\\circ}{1,333} \\approx \\frac{0,6428}{1,333} \\approx 0,4822 \\Rightarrow r \\approx 28,8^\\circ$.",
          "pts": 0.55
        }
      ]
    },
    {
      "id": "b05_es03",
      "lessonId": "b05",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Giải thích ngắn gọn hiện tượng: Khi đặt một đồng xu dưới đáy một chiếc bát sứ đục sao cho mắt vừa khuất không nhìn thấy đồng xu, sau đó đổ từ từ nước vào bát (giữ nguyên vị trí mắt và bát) thì ta lại nhìn thấy đồng xu.",
      "rubric": [
        {
          "step": "Lúc chưa có nước, ánh sáng từ đồng xu truyền thẳng trong không khí bị thành bát chắn nên không tới được mắt.",
          "pts": 0.35
        },
        {
          "step": "Khi đổ nước vào, tia sáng từ đồng xu truyền từ nước ra không khí bị khúc xạ lệch ra xa pháp tuyến (góc $r > i$) nên bẻ cong vượt qua mép thành bát đi tới mắt.",
          "pts": 0.4
        },
        {
          "step": "Mắt nhìn thấy ảnh ảo của đồng xu nằm ở vị trí cao hơn (nông hơn) đáy bát thực tế.",
          "pts": 0.25
        }
      ]
    },
    {
      "id": "b05_es04",
      "lessonId": "b05",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Chiếu một tia sáng từ không khí ($n_1 = 1$) vào một khối thủy tinh có chiết suất $n_2 = \\sqrt{3}$ sao cho <strong>tia phản xạ vuông góc với tia khúc xạ</strong>. Tính góc tới $i$ và góc khúc xạ $r$.",
      "rubric": [
        {
          "step": "Gọi góc phản xạ là $i' = i$. Vì tia phản xạ vuông góc tia khúc xạ nên $i' + r = 90^\\circ \\Rightarrow i + r = 90^\\circ \\Rightarrow \\sin r = \\cos i$.",
          "pts": 0.4
        },
        {
          "step": "Thay vào định luật khúc xạ: $\\frac{\\sin i}{\\sin r} = \\frac{\\sin i}{\\cos i} = \\tan i = n_2 = \\sqrt{3}$.",
          "pts": 0.35
        },
        {
          "step": "Suy ra góc tới $i = 60^\\circ$ và góc khúc xạ $r = 90^\\circ - 60^\\circ = 30^\\circ$.",
          "pts": 0.25
        }
      ]
    }
  ],
  "b06": [
    {
      "id": "b06_mc01",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Hiện tượng <strong>phản xạ toàn phần</strong> là hiện tượng:",
      "opts": [
        "Toàn bộ tia sáng tới truyền thẳng sang môi trường thứ hai",
        "Một nửa tia sáng bị phản xạ, một nửa bị khúc xạ",
        "Ánh sáng bị hấp thụ hoàn toàn tại mặt phân cách",
        "Toàn bộ tia tới phản xạ lại, không còn tia khúc xạ"
      ],
      "ans": 3,
      "exp": "Phản xạ toàn phần xảy ra khi toàn bộ chùm sáng tới bị hắt ngược lại môi trường thứ nhất, không có tia khúc xạ.",
      "svg": "phy_tir"
    },
    {
      "id": "b06_mc02",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Điều kiện về <strong>chiết suất</strong> để có thể xảy ra hiện tượng phản xạ toàn phần khi ánh sáng truyền từ môi trường (1) sang môi trường (2) là gì?",
      "opts": [
        "Không phụ thuộc vào chiết suất hai môi trường",
        "$n_1 > n_2$ (từ môi trường chiết suất lớn sang nhỏ)",
        "$n_1 < n_2$ (từ môi trường chiết suất nhỏ sang lớn)",
        "$n_1 = n_2$"
      ],
      "ans": 1,
      "exp": "Điều kiện 1 bắt buộc của PXTP là ánh sáng đi từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ ($n_1 > n_2$)."
    },
    {
      "id": "b06_mc03",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Công thức tính <strong>góc tới hạn phản xạ toàn phần $i_{th}$</strong> khi ánh sáng truyền từ môi trường chiết suất $n_1$ sang môi trường chiết suất $n_2$ ($n_1 > n_2$) là gì?",
      "opts": [
        "$\\tan i_{th} = \\frac{n_2}{n_1}$",
        "$\\sin i_{th} = \\frac{n_1}{n_2}$",
        "$\\cos i_{th} = \\frac{n_2}{n_1}$",
        "$\\sin i_{th} = \\frac{n_2}{n_1}$"
      ],
      "ans": 3,
      "exp": "Công thức chuẩn SGK: $\\sin i_{th} = \\frac{n_2}{n_1}$ (luôn nhỏ hơn 1 vì $n_1 > n_2$)."
    },
    {
      "id": "b06_mc04",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi đã thỏa mãn $n_1 > n_2$, điều kiện về <strong>góc tới $i$</strong> để xảy ra phản xạ toàn phần là gì?",
      "opts": [
        "$i < i_{th}$",
        "$i \\le 30^\\circ$",
        "$i \\ge i_{th}$",
        "$i = 0^\\circ$"
      ],
      "ans": 2,
      "exp": "Phản xạ toàn phần xảy ra khi góc tới lớn hơn hoặc bằng góc tới hạn ($i \\ge i_{th}$)."
    },
    {
      "id": "b06_mc05",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Ứng dụng công nghệ nổi bật nhất của hiện tượng phản xạ toàn phần trong viễn thông và y học (ống nội soi) là thiết bị nào?",
      "opts": [
        "Sợi cáp quang",
        "Lăng kính tán sắc",
        "Kính lúp",
        "Gương cầu lồi"
      ],
      "ans": 0,
      "exp": "Sợi cáp quang dẫn ánh sáng đi xa hàng chục km hoặc luồn vào cơ thể để nội soi nhờ phản xạ toàn phần liên tiếp trong lõi.",
      "svg": "phy_tir"
    },
    {
      "id": "b06_mc06",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Cấu tạo của một sợi cáp quang gồm hai phần chính là lõi (chiết suất $n_1$) và lớp vỏ bọc (chiết suất $n_2$). Quan hệ nào sau đây là bắt buộc?",
      "opts": [
        "$n_1 > n_2$",
        "$n_1 = 0$",
        "$n_1 < n_2$",
        "$n_1 = n_2$"
      ],
      "ans": 0,
      "exp": "Lõi phải có chiết suất $n_1$ lớn hơn lớp vỏ $n_2$ để tia sáng truyền trong lõi bị phản xạ toàn phần tại mặt tiếp giáp lõi – vỏ."
    },
    {
      "id": "b06_mc07",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Trường hợp nào sau đây <strong>không bao giờ</strong> xảy ra hiện tượng phản xạ toàn phần dù góc tới lớn đến đâu?",
      "opts": [
        "Ánh sáng truyền từ nước ra không khí",
        "Ánh sáng truyền từ thủy tinh sang nước",
        "Ánh sáng truyền từ thủy tinh ra không khí",
        "Ánh sáng truyền từ không khí vào nước"
      ],
      "ans": 3,
      "exp": "Từ không khí ($n_1 \\approx 1$) vào nước ($n_2 \\approx 1,333$) có $n_1 < n_2$ nên không thể xảy ra phản xạ toàn phần."
    },
    {
      "id": "b06_mc08",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Hiện tượng tự nhiên nào sau đây có nguyên nhân gắn liền với khúc xạ và phản xạ toàn phần trong các lớp không khí có nhiệt độ khác nhau?",
      "opts": [
        "Sấm sét khi có giông",
        "Nhật thực toàn phần",
        "Ảo ảnh vũng nước trên đường nhựa nắng nóng",
        "Cầu vồng sau cơn mưa"
      ],
      "ans": 2,
      "exp": "Lớp không khí sát mặt đường nhựa bị nung nóng có chiết suất nhỏ hơn lớp khí phía trên, gây khúc xạ dần rồi phản xạ toàn phần hắt ánh sáng bầu trời lên mắt."
    },
    {
      "id": "b06_mc09",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "TH",
      "q": "Biết chiết suất của thủy tinh là $n_1 = 1,5$ và không khí là $n_2 = 1$. Góc tới hạn phản xạ toàn phần khi ánh sáng đi từ thủy tinh ra không khí xấp xỉ bằng bao nhiêu?",
      "opts": [
        "$41,8^\\circ$",
        "$60,0^\\circ$",
        "$30,0^\\circ$",
        "$48,6^\\circ$"
      ],
      "ans": 0,
      "exp": "$\\sin i_{th} = \\frac{1}{1,5} \\approx 0,6667 \\Rightarrow i_{th} \\approx 41,8^\\circ$."
    },
    {
      "id": "b06_mc10",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "TH",
      "q": "Biết góc tới hạn của cặp môi trường nước ($n_1 = 1,333$) và không khí ($n_2 = 1$) là $i_{th} \\approx 48,6^\\circ$. Nếu chiếu tia sáng từ nước ra không khí với góc tới $i = 55^\\circ$ thì xảy ra hiện tượng gì?",
      "opts": [
        "Tia sáng truyền thẳng ra không khí",
        "Tia sáng đi là là mặt nước với $r = 90^\\circ$",
        "Phản xạ toàn phần, không có tia khúc xạ",
        "Chỉ có tia khúc xạ đi ra không khí"
      ],
      "ans": 2,
      "exp": "Vì đi từ nước ra không khí ($n_1 > n_2$) và $i = 55^\\circ > 48,6^\\circ$ nên xảy ra phản xạ toàn phần."
    },
    {
      "id": "b06_mc11",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "TH",
      "q": "Khi tia sáng đi từ nước ra không khí với góc tới $i = 40^\\circ$ (nhỏ hơn $i_{th} = 48,6^\\circ$) thì sẽ quan sát thấy gì tại mặt nước?",
      "opts": [
        "Có cả tia khúc xạ và tia phản xạ một phần",
        "Không có tia phản xạ nào",
        "Chỉ có tia phản xạ toàn phần",
        "Tia sáng đi thẳng không lệch"
      ],
      "ans": 0,
      "exp": "Khi $i < i_{th}$ vẫn xảy ra khúc xạ bình thường kèm theo một tia phản xạ yếu."
    },
    {
      "id": "b06_mc12",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "TH",
      "q": "Vì sao dây cáp quang có thể uốn cong mềm dẻo mà tín hiệu ánh sáng vẫn truyền dọc theo lõi sợi quang ra tận đầu kia?",
      "opts": [
        "Vì trong lõi sợi quang có chứa chất dẫn điện bằng đồng",
        "Vì ánh sáng tự uốn cong theo từ trường Trái Đất",
        "Vì ánh sáng không thể đi qua lớp vỏ nhựa màu đen",
        "Ánh sáng phản xạ toàn phần liên tiếp trong lõi"
      ],
      "ans": 3,
      "exp": "Tia sáng gặp mặt phân cách lõi – vỏ dưới góc tới lớn hơn $i_{th}$ nên liên tục phản xạ toàn phần dọc theo chiều dài sợi cáp."
    },
    {
      "id": "b06_mc13",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "TH",
      "q": "Một viên kim cương lấp lánh rực rỡ hơn rất nhiều so với mảnh thủy tinh cùng hình dạng chủ yếu là do đâu?",
      "opts": [
        "Kim cương có chiết suất nhỏ hơn nước",
        "Chiết suất lớn, góc tới hạn nhỏ nên dễ PXTP nhiều lần",
        "Kim cương hấp thụ toàn bộ ánh sáng Mặt Trời",
        "Kim cương tự phát ra ánh sáng như bóng đèn"
      ],
      "ans": 1,
      "exp": "Với $n = 2,417$, $\\sin i_{th} = 1/2,417 \\Rightarrow i_{th} \\approx 24,4^\\circ$ rất nhỏ, giúp ánh sáng vào viên kim cương bị phản xạ toàn phần nhiều lần rồi ló ra tạo độ lấp lánh."
    },
    {
      "id": "b06_mc14",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "VD",
      "q": "Chiếu tia sáng từ một khối nhựa trong suốt ra không khí ($n_2 = 1$). Người ta đo được góc tới hạn phản xạ toàn phần là $i_{th} = 30^\\circ$. Chiết suất của khối nhựa này bằng bao nhiêu?",
      "opts": [
        "$1,73$",
        "$0,5$",
        "$1,5$",
        "$2,0$"
      ],
      "ans": 3,
      "exp": "$\\sin 30^\\circ = \\frac{1}{n_1} \\Rightarrow n_1 = \\frac{1}{0,5} = 2,0$."
    },
    {
      "id": "b06_mc15",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "VD",
      "q": "Một sợi cáp quang có lõi chiết suất $n_1 = 1,50$ và lớp vỏ chiết suất $n_2 = 1,41$. Góc tới hạn tại mặt phân cách giữa lõi và vỏ xấp xỉ bằng bao nhiêu?",
      "opts": [
        "$70,1^\\circ$",
        "$19,9^\\circ$",
        "$41,8^\\circ$",
        "$48,6^\\circ$"
      ],
      "ans": 0,
      "exp": "$\\sin i_{th} = \\frac{n_2}{n_1} = \\frac{1,41}{1,50} = 0,94 \\Rightarrow i_{th} \\approx 70,1^\\circ$."
    },
    {
      "id": "b06_mc16",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "VD",
      "q": "Chiếu tia sáng từ thủy tinh ($n_1 = 1,5$) sang nước ($n_2 = 1,333$). Với góc tới nào sau đây sẽ xảy ra hiện tượng phản xạ toàn phần?",
      "opts": [
        "$i = 50^\\circ$",
        "$i = 65^\\circ$",
        "$i = 60^\\circ$",
        "$i = 45^\\circ$"
      ],
      "ans": 1,
      "exp": "$\\sin i_{th} = \\frac{1,333}{1,5} \\approx 0,8887 \\Rightarrow i_{th} \\approx 62,7^\\circ$. Do đó chỉ $i = 65^\\circ > 62,7^\\circ$ mới xảy ra phản xạ toàn phần."
    },
    {
      "id": "b06_mc17",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Khi xảy ra hiện tượng phản xạ toàn phần tại mặt phân cách giữa hai môi trường trong suốt thì cường độ của tia khúc xạ bằng bao nhiêu?",
      "opts": [
        "Bằng $50\\%$ tia tới",
        "Lớn gấp đôi tia tới",
        "Bằng $100\\%$ tia tới",
        "Bằng $0$"
      ],
      "ans": 3,
      "exp": "Toàn bộ năng lượng chùm sáng tới bị phản xạ trở lại môi trường ban đầu nên không còn tia khúc xạ."
    },
    {
      "id": "b06_mc18",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "NB",
      "q": "Trong y học hiện đại, thiết bị nào sử dụng bó sợi cáp quang dựa trên hiện tượng phản xạ toàn phần để quan sát bên trong dạ dày, đại tràng?",
      "opts": [
        "Ống nội soi y học",
        "Máy đo huyết áp cơ",
        "Ống nghe tim phổi",
        "Nhiệt kế thủy ngân"
      ],
      "ans": 0,
      "exp": "Ống nội soi dùng bó sợi quang mềm dẫn ánh sáng chiếu sáng và truyền hình ảnh bên trong cơ thể ra ngoài."
    },
    {
      "id": "b06_mc19",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "TH",
      "q": "So sánh hai môi trường nước ($n = 1,333$) và thủy tinh ($n = 1,50$) khi ánh sáng truyền ra không khí ($n_2 = 1$), môi trường nào có góc tới hạn $i_{th}$ nhỏ hơn?",
      "opts": [
        "Thủy tinh",
        "Hai môi trường có $i_{th}$ bằng nhau",
        "Cả hai đều có $i_{th} = 90^\\circ$",
        "Nước có $i_{th}$ nhỏ hơn"
      ],
      "ans": 0,
      "exp": "Từ $\\sin i_{th} = 1/n_1$, chiết suất $n_1$ càng lớn thì $i_{th}$ càng nhỏ."
    },
    {
      "id": "b06_mc20",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "TH",
      "q": "Chiếu tia sáng từ thủy tinh ($i_{th} \\approx 41,8^\\circ$) ra không khí với góc tới $i = 45^\\circ$. Góc phản xạ $i'$ bằng bao nhiêu?",
      "opts": [
        "$41,8^\\circ$",
        "$0^\\circ$",
        "$45^\\circ$",
        "$90^\\circ$"
      ],
      "ans": 2,
      "exp": "Vì $i = 45^\\circ > i_{th}$ nên xảy ra phản xạ toàn phần tuân theo định luật phản xạ ánh sáng: $i' = i = 45^\\circ$."
    },
    {
      "id": "b06_mc21",
      "lessonId": "b06",
      "type": "mc",
      "lvl": "VD",
      "q": "Chiếu tia sáng từ một chất lỏng trong suốt ra không khí ($n_2 = 1$). Để góc tới hạn phản xạ toàn phần đúng bằng $60^\\circ$ thì chiết suất $n_1$ của chất lỏng phải gần nhất với giá trị nào?",
      "opts": [
        "$2,000$",
        "$1,732$",
        "$1,155$",
        "$0,866$"
      ],
      "ans": 2,
      "exp": "$n_1 = \\frac{1}{\\sin 60^\\circ} = \\frac{2}{\\sqrt{3}} \\approx 1,155$."
    },
    {
      "id": "b06_tf01",
      "lessonId": "b06",
      "type": "tf",
      "lvl": "NB",
      "q": "Quan sát hình minh họa hiện tượng phản xạ toàn phần và cấu tạo sợi cáp quang:",
      "stmts": [
        {
          "t": "Khi xảy ra phản xạ toàn phần, góc phản xạ bằng góc tới ($i' = i$) và không có tia khúc xạ.",
          "a": true
        },
        {
          "t": "Cáp quang được ứng dụng rộng rãi trong truyền dữ liệu Internet tốc độ cao và ống nội soi y học.",
          "a": true
        },
        {
          "t": "Trong sợi cáp quang, lớp vỏ phải có chiết suất lớn hơn lớp lõi.",
          "a": false
        },
        {
          "t": "Phản xạ toàn phần chỉ xảy ra khi ánh sáng đi từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ ($n_1 > n_2$).",
          "a": true
        }
      ],
      "exp": "Trong sợi cáp quang, lõi phải có chiết suất $n_1 > n_2$ của lớp vỏ.",
      "svg": "phy_tir"
    },
    {
      "id": "b06_tf02",
      "lessonId": "b06",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét chùm tia sáng truyền từ thủy tinh ($n_1 = 1,5$) ra không khí ($n_2 = 1$):",
      "stmts": [
        {
          "t": "Góc tới hạn phản xạ toàn phần là $i_{th} \\approx 41,8^\\circ$.",
          "a": true
        },
        {
          "t": "Nếu đổi chiều chiếu từ không khí vào thủy tinh với góc tới $i = 60^\\circ$ thì cũng xảy ra phản xạ toàn phần.",
          "a": false
        },
        {
          "t": "Nếu chiếu với góc tới $i = 40^\\circ$ thì vẫn có tia khúc xạ đi ra không khí.",
          "a": true
        },
        {
          "t": "Nếu chiếu với góc tới $i = 45^\\circ$ thì xảy ra phản xạ toàn phần.",
          "a": true
        }
      ],
      "exp": "Đổi chiều từ không khí vào thủy tinh ($n_1 < n_2$) thì không bao giờ xảy ra phản xạ toàn phần."
    },
    {
      "id": "b06_tf03",
      "lessonId": "b06",
      "type": "tf",
      "lvl": "TH",
      "q": "Xét hiện tượng ảo ảnh thường thấy trên mặt đường nhựa vào trưa hè nắng gắt:",
      "stmts": [
        {
          "t": "Lớp không khí sát mặt đường bị nung nóng hơn nên có chiết suất nhỏ hơn lớp không khí phía trên.",
          "a": true
        },
        {
          "t": "Ảo ảnh xuất hiện là do trên mặt đường nhựa thực sự có một lớp nước đọng.",
          "a": false
        },
        {
          "t": "Tia sáng từ bầu trời đi xuống qua các lớp không khí bị khúc xạ lệch dần ra xa pháp tuyến rồi bị phản xạ toàn phần hắt lên mắt.",
          "a": true
        },
        {
          "t": "Hiện tượng ảo ảnh cũng thường gặp trên các vùng sa mạc nắng nóng.",
          "a": true
        }
      ],
      "exp": "Mặt đường hoàn toàn khô ráo; cảm giác vũng nước là ảnh ảo của bầu trời do phản xạ toàn phần tạo ra."
    },
    {
      "id": "b06_tf04",
      "lessonId": "b06",
      "type": "tf",
      "lvl": "VD",
      "q": "Cho 3 môi trường trong suốt: Không khí ($n_0 = 1$), Nước ($n_1 = 1,333$), Thủy tinh ($n_2 = 1,5$):",
      "stmts": [
        {
          "t": "Trong lăng kính phản xạ toàn phần bằng thủy tinh ($n = 1,5$, góc $45^\\circ - 90^\\circ - 45^\\circ$), tia sáng gặp mặt huyền với $i = 45^\\circ$ sẽ bị phản xạ toàn phần đổi hướng $90^\\circ$.",
          "a": true
        },
        {
          "t": "Góc tới hạn từ thủy tinh sang nước là $i_{th} \\approx 62,7^\\circ$.",
          "a": true
        },
        {
          "t": "Có thể xảy ra phản xạ toàn phần khi tia sáng truyền từ nước sang thủy tinh.",
          "a": false
        },
        {
          "t": "Góc tới hạn từ thủy tinh ra không khí nhỏ hơn góc tới hạn từ nước ra không khí.",
          "a": true
        }
      ],
      "exp": "Nước ($1,333$) sang thủy tinh ($1,5$) là đi từ chiết suất nhỏ sang lớn nên không thể phản xạ toàn phần."
    },
    {
      "id": "b06_sa01",
      "lessonId": "b06",
      "type": "sa",
      "lvl": "NB",
      "q": "Chiếu tia sáng từ môi trường chiết suất $n_1 = 2$ ra không khí ($n_2 = 1$). Tính góc tới hạn phản xạ toàn phần $i_{th}$ (theo độ).",
      "ans": "30",
      "exp": "$\\sin i_{th} = \\frac{1}{2} = 0,5 \\Rightarrow i_{th} = 30^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b06_sa02",
      "lessonId": "b06",
      "type": "sa",
      "lvl": "TH",
      "q": "Chiếu tia sáng từ nước ($n_1 = 1,333$) ra không khí ($n_2 = 1$). Tính góc tới hạn phản xạ toàn phần (làm tròn 1 chữ số thập phân, đơn vị độ).",
      "ans": "48,6",
      "exp": "$\\sin i_{th} = \\frac{1}{1,333} \\approx 0,7502 \\Rightarrow i_{th} \\approx 48,6^\\circ$.",
      "unit": "độ",
      "tol": 0.2
    },
    {
      "id": "b06_sa03",
      "lessonId": "b06",
      "type": "sa",
      "lvl": "TH",
      "q": "Ánh sáng truyền từ kim cương ($n_1 = 2,417$) ra không khí ($n_2 = 1$). Tính góc tới hạn phản xạ toàn phần (làm tròn 1 chữ số thập phân, đơn vị độ).",
      "ans": "24,4",
      "exp": "$\\sin i_{th} = \\frac{1}{2,417} \\approx 0,4137 \\Rightarrow i_{th} \\approx 24,4^\\circ$.",
      "unit": "độ",
      "tol": 0.2
    },
    {
      "id": "b06_sa04",
      "lessonId": "b06",
      "type": "sa",
      "lvl": "TH",
      "q": "Chiếu tia sáng từ thủy tinh ($n_1 = 1,5$) ra không khí ($n_2 = 1$) với góc tới $i = 50^\\circ$. Góc hợp bởi tia tới và tia phản xạ toàn phần bằng bao nhiêu độ?",
      "ans": "100",
      "exp": "Vì $i = 50^\\circ > 41,8^\\circ$ nên xảy ra PXTP với $i' = i = 50^\\circ$. Góc giữa tia tới và tia phản xạ là $i + i' = 100^\\circ$.",
      "unit": "độ"
    },
    {
      "id": "b06_sa05",
      "lessonId": "b06",
      "type": "sa",
      "lvl": "VD",
      "q": "Ánh sáng đi từ một chất lỏng trong suốt ra không khí có góc tới hạn $i_{th} = 45^\\circ$. Tính chiết suất tuyệt đối của chất lỏng đó (làm tròn 2 chữ số thập phân).",
      "ans": "1,41",
      "exp": "$n_1 = \\frac{1}{\\sin 45^\\circ} = \\sqrt{2} \\approx 1,41$.",
      "tol": 0.02
    },
    {
      "id": "b06_sa06",
      "lessonId": "b06",
      "type": "sa",
      "lvl": "VD",
      "q": "Một sợi cáp quang có lõi chiết suất $n_1 = 1,6$ và vỏ chiết suất $n_2 = 1,2$. Tính góc tới hạn phản xạ toàn phần tại mặt phân cách lõi – vỏ (làm tròn 1 chữ số thập phân, đơn vị độ).",
      "ans": "48,6",
      "exp": "$\\sin i_{th} = \\frac{1,2}{1,6} = 0,75 \\Rightarrow i_{th} \\approx 48,6^\\circ$.",
      "unit": "độ",
      "tol": 0.2
    },
    {
      "id": "b06_es01",
      "lessonId": "b06",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Nêu khái niệm hiện tượng phản xạ toàn phần và phát biểu đầy đủ 2 điều kiện cần và đủ để xảy ra hiện tượng này.",
      "rubric": [
        {
          "step": "Khái niệm: Toàn bộ tia sáng tới bị phản xạ trở lại môi trường ban đầu tại mặt phân cách, không còn tia khúc xạ.",
          "pts": 0.3
        },
        {
          "step": "Điều kiện 1: Ánh sáng truyền từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ hơn ($n_1 > n_2$).",
          "pts": 0.35
        },
        {
          "step": "Điều kiện 2: Góc tới lớn hơn hoặc bằng góc tới hạn ($i \\ge i_{th}$), với $\\sin i_{th} = \\frac{n_2}{n_1}$.",
          "pts": 0.35
        }
      ]
    },
    {
      "id": "b06_es02",
      "lessonId": "b06",
      "type": "essay",
      "lvl": "TH",
      "maxPts": 1.0,
      "q": "Trình bày cấu tạo cơ bản của sợi cáp quang và giải thích vì sao cáp quang có thể truyền tín hiệu ánh sáng đi rất xa ngay cả khi dây bị uốn cong. Nêu 2 ứng dụng thực tế của cáp quang.",
      "rubric": [
        {
          "step": "Cấu tạo: Gồm phần lõi trong suốt (chiết suất $n_1$) và lớp vỏ bọc bao quanh (chiết suất $n_2$) thỏa mãn $n_1 > n_2$.",
          "pts": 0.35
        },
        {
          "step": "Giải thích: Tia sáng đi vào lõi gặp mặt phân cách lõi – vỏ với góc tới $i \\ge i_{th}$ nên bị phản xạ toàn phần liên tiếp dọc theo sợi quang kể cả đoạn uốn cong.",
          "pts": 0.35
        },
        {
          "step": "Nêu 2 ứng dụng: Truyền dữ liệu Internet/viễn thông tốc độ cao; chế tạo ống nội soi trong y học (hoặc đèn trang trí).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b06_es03",
      "lessonId": "b06",
      "type": "essay",
      "lvl": "VD",
      "maxPts": 1.0,
      "q": "Một bản bán trụ thủy tinh có chiết suất $n_1 = 1,5$ đặt trong không khí ($n_2 = 1$). Chiếu một tia sáng đơn sắc từ phía mặt cong đi qua tâm $O$ tới mặt phẳng phân cách thủy tinh – không khí.<br/>a) Tính góc tới hạn $i_{th}$.<br/>b) Điều gì xảy ra khi góc tới lần lượt là $i_1 = 30^\\circ$ và $i_2 = 45^\\circ$? Tính góc khúc xạ (nếu có).",
      "rubric": [
        {
          "step": "a) $\\sin i_{th} = \\frac{1}{1,5} \\approx 0,6667 \\Rightarrow i_{th} \\approx 41,8^\\circ$.",
          "pts": 0.3
        },
        {
          "step": "b) Với $i_1 = 30^\\circ < 41,8^\\circ$: xảy ra khúc xạ ra không khí với $\\sin r = 1,5 \\cdot \\sin 30^\\circ = 0,75 \\Rightarrow r \\approx 48,6^\\circ$.",
          "pts": 0.4
        },
        {
          "step": "Với $i_2 = 45^\\circ > 41,8^\\circ$: xảy ra phản xạ toàn phần, không có tia khúc xạ (góc phản xạ $i' = 45^\\circ$).",
          "pts": 0.3
        }
      ]
    },
    {
      "id": "b06_es04",
      "lessonId": "b06",
      "type": "essay",
      "lvl": "VDC",
      "maxPts": 1.0,
      "q": "Dưới đáy một hồ nước sâu $h = 1,2\\text{ m}$ (chiết suất $n = \\frac{4}{3}$) có một nguồn sáng điểm $S$. Để tia sáng từ $S$ không lọt ra được không khí phía trên mặt nước, người ta thả một tấm gỗ tròn chắn sáng nổi trên mặt nước có tâm nằm thẳng đứng phía trên $S$. Tính bán kính tối thiểu $R$ của tấm gỗ tròn đó (làm tròn 2 chữ số thập phân).",
      "rubric": [
        {
          "step": "Tia sáng bắt đầu bị phản xạ toàn phần (không lọt ra không khí) khi góc tới tại mép tấm gỗ đạt $i = i_{th}$ với $\\sin i_{th} = \\frac{1}{n} = \\frac{3}{4} = 0,75$.",
          "pts": 0.35
        },
        {
          "step": "Tính $\\tan i_{th} = \\frac{\\sin i_{th}}{\\sqrt{1 - \\sin^2 i_{th}}} = \\frac{0,75}{\\sqrt{1 - 0,5625}} = \\frac{3}{\\sqrt{7}} \\approx 1,1339$.",
          "pts": 0.35
        },
        {
          "step": "Bán kính tối thiểu tấm gỗ: $R = h \\cdot \\tan i_{th} = 1,2 \\cdot \\frac{3}{\\sqrt{7}} \\approx 1,36\\text{ m}$.",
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
